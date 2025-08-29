import {
  PaymentMethodType,
  PaymentStatus,
  Prisma,
  TransactionType,
} from "../../generated/prisma";
import { createMidtransTransaction, prisma } from "../../shared";

interface ProductItemInput {
  productId: string;
  quantity: number;
  selectedExtraOptionIds?: string[];
}

export const createTransaction = async (
  companyId: string,
  userId: string,
  productsInput: ProductItemInput[],
  paymentMethodType: PaymentMethodType,
  type: TransactionType,
  customerName?: string,
  tableId?: string
) => {
  const transactionResult = await prisma.$transaction(async (tx) => {
    let totalAmount = new Prisma.Decimal(0);
    // transactionItemsData tidak lagi diperlukan untuk createMany
    const midtransItemDetails: any[] = [];

    // ✅ Buat transaksi utama terlebih dahulu tanpa item
    const newTransaction = await tx.transaction.create({
      data: {
        companyId,
        userId,
        customerName,
        tableId,
        paymentMethodType,
        paymentStatus: PaymentStatus.PENDING, // Awalnya selalu PENDING
        type,
        totalAmount: new Prisma.Decimal(0), // Akan diupdate setelah item dibuat
      },
    });

    for (const item of productsInput) {
      const product = await tx.product.findUnique({
        where: { id: item.productId, companyId, deletedAt: null },
        include: {
          recipes: {
            include: { rawMaterial: true },
          },
          productExtraGroups: {
            where: {
              deletedAt: null,
              extraGroup: {
                deletedAt: null,
              },
            },
            include: {
              extraGroup: {
                include: {
                  options: {
                    where: { deletedAt: null },
                  },
                },
              },
            },
          },
        },
      });

      if (!product) {
        throw new Error(`Produk dengan ID ${item.productId} tidak ditemukan.`);
      }

      if (product.closeOrder) {
        throw new Error(
          `Produk ${product.name} tidak dapat dipesan (close order).`
        );
      }

      const itemQuantity = new Prisma.Decimal(item.quantity);
      let itemBasePrice = product.price.times(itemQuantity);

      const selectedExtraOptionsData: {
        productExtraOptionId: string;
        priceAdjustmentAtTime: Prisma.Decimal;
        groupName: string;
        optionName: string;
      }[] = [];

      if (
        item.selectedExtraOptionIds &&
        item.selectedExtraOptionIds.length > 0
      ) {
        for (const optionId of item.selectedExtraOptionIds) {
          let foundOption: Prisma.ProductExtraOptionGetPayload<{}> | null =
            null;
          let foundGroupName: string = "";

          for (const productOnExtraGroup of product.productExtraGroups) {
            const extraGroup = productOnExtraGroup.extraGroup;
            const option = extraGroup.options.find(
              (opt) => opt.id === optionId
            );
            if (option) {
              foundOption = option;
              foundGroupName = extraGroup.name;
              break;
            }
          }

          if (!foundOption) {
            throw new Error(
              `Opsi extra dengan ID ${optionId} tidak valid untuk produk ${product.name}.`
            );
          }

          itemBasePrice = itemBasePrice.plus(
            foundOption.priceAdjustment.times(itemQuantity)
          );
          selectedExtraOptionsData.push({
            productExtraOptionId: foundOption.id,
            priceAdjustmentAtTime: foundOption.priceAdjustment,
            groupName: foundGroupName,
            optionName: foundOption.name,
          });
        }
      }

      totalAmount = totalAmount.plus(itemBasePrice);

      // --- Logika Pengurangan Stok ---
      if (product.recipes && product.recipes.length > 0) {
        for (const recipe of product.recipes) {
          const requiredRawMaterialQuantity =
            recipe.quantity.times(itemQuantity);
          if (recipe.rawMaterial.stock.lessThan(requiredRawMaterialQuantity)) {
            throw new Error(
              `Stok bahan baku '${recipe.rawMaterial.name}' tidak mencukupi untuk produk ${product.name}.`
            );
          }
          await tx.rawMaterial.update({
            where: { id: recipe.rawMaterial.id },
            data: { stock: { decrement: requiredRawMaterialQuantity } },
          });
        }
      } else if (product.stock !== null) {
        const currentProductStock = new Prisma.Decimal(product.stock);
        if (currentProductStock.lessThan(itemQuantity)) {
          throw new Error(`Stok produk ${product.name} tidak mencukupi.`);
        }
        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.quantity } },
        });
      } else {
        console.warn(
          `Produk ${product.name} tidak memiliki resep atau stok produk, tidak ada pengurangan stok.`
        );
      }
      // --- Akhir Logika Pengurangan Stok ---

      // ✅ Buat TransactionItem satu per satu, ini memungkinkan nested createMany untuk selectedExtras
      await tx.transactionItem.create({
        data: {
          transactionId: newTransaction.id,
          productId: product.id,
          quantity: item.quantity,
          selectedExtras: {
            createMany: {
              data: selectedExtraOptionsData.map((extra) => ({
                productExtraOptionId: extra.productExtraOptionId,
                priceAdjustmentAtTime: extra.priceAdjustmentAtTime,
              })),
            },
          },
        },
      });

      // Data untuk Midtrans, harus akurat termasuk harga extra
      midtransItemDetails.push({
        id: product.id,
        price: product.price.toNumber(),
        quantity: item.quantity,
        name: product.name,
      });
      selectedExtraOptionsData.forEach((extra) => {
        midtransItemDetails.push({
          id: extra.productExtraOptionId,
          price: extra.priceAdjustmentAtTime.toNumber(),
          quantity: item.quantity,
          name: `${product.name} - ${extra.groupName}: ${extra.optionName}`,
        });
      });
    }

    // ✅ Update totalAmount dan paymentStatus di transaksi utama
    const isCashOrOnHold =
      paymentMethodType === "CASH" || paymentMethodType === "ON_HOLD";
    const paymentStatus =
      paymentMethodType === "CASH"
        ? PaymentStatus.SUCCESS
        : PaymentStatus.PENDING;

    let updatedTransaction = await tx.transaction.update({
      where: { id: newTransaction.id },
      data: {
        totalAmount,
        paymentMethodType,
        paymentStatus,
      },
      include: {
        items: {
          include: {
            product: true,
            selectedExtras: {
              include: {
                productExtraOption: true,
              },
            },
          },
        },
      },
    });

    if (!isCashOrOnHold) {
      const midtransResponse = await createMidtransTransaction(
        updatedTransaction, // Gunakan updatedTransaction
        midtransItemDetails
      );
      updatedTransaction = await tx.transaction.update({
        where: { id: updatedTransaction.id },
        data: {
          midtransOrderId: midtransResponse.token,
          midtransPaymentData: midtransResponse as any,
        },
        include: {
          items: {
            include: {
              product: true,
              selectedExtras: {
                include: {
                  productExtraOption: true,
                },
              },
            },
          },
        },
      });
      return { ...updatedTransaction, midtrans: midtransResponse };
    }

    return updatedTransaction;
  });

  return transactionResult;
};

export const addItemsToTransaction = async (
  transactionId: string,
  companyId: string,
  productsInput: ProductItemInput[]
) => {
  return prisma.$transaction(async (tx) => {
    const transaction = await tx.transaction.findUnique({
      where: { id: transactionId, companyId },
      include: { items: true },
    });

    if (!transaction) {
      throw new Error("Transaksi tidak ditemukan.");
    }

    if (transaction.paymentMethodType !== "ON_HOLD") {
      throw new Error(
        "Tidak dapat menambah item ke transaksi yang sudah dibayar."
      );
    }

    let additionalAmount = new Prisma.Decimal(0);
    // newTransactionItems tidak lagi diperlukan untuk createMany

    for (const item of productsInput) {
      const product = await tx.product.findUnique({
        where: { id: item.productId, companyId, deletedAt: null },
        include: {
          recipes: {
            include: { rawMaterial: true },
          },
          productExtraGroups: {
            where: {
              deletedAt: null,
              extraGroup: {
                deletedAt: null,
              },
            },
            include: {
              extraGroup: {
                include: {
                  options: {
                    where: { deletedAt: null },
                  },
                },
              },
            },
          },
        },
      });

      if (!product) {
        throw new Error(`Produk dengan ID ${item.productId} tidak ditemukan.`);
      }

      const itemQuantity = new Prisma.Decimal(item.quantity);
      let itemBasePrice = product.price.times(itemQuantity);

      const selectedExtraOptionsData: {
        productExtraOptionId: string;
        priceAdjustmentAtTime: Prisma.Decimal;
        groupName: string;
        optionName: string;
      }[] = [];

      if (
        item.selectedExtraOptionIds &&
        item.selectedExtraOptionIds.length > 0
      ) {
        for (const optionId of item.selectedExtraOptionIds) {
          let foundOption: Prisma.ProductExtraOptionGetPayload<{}> | null =
            null;
          let foundGroupName: string = "";

          for (const productOnExtraGroup of product.productExtraGroups) {
            const extraGroup = productOnExtraGroup.extraGroup;
            const option = extraGroup.options.find(
              (opt) => opt.id === optionId
            );
            if (option) {
              foundOption = option;
              foundGroupName = extraGroup.name;
              break;
            }
          }

          if (!foundOption) {
            throw new Error(
              `Opsi extra dengan ID ${optionId} tidak valid untuk produk ${product.name}.`
            );
          }

          itemBasePrice = itemBasePrice.plus(
            foundOption.priceAdjustment.times(itemQuantity)
          );
          selectedExtraOptionsData.push({
            productExtraOptionId: foundOption.id,
            priceAdjustmentAtTime: foundOption.priceAdjustment,
            groupName: foundGroupName,
            optionName: foundOption.name,
          });
        }
      }

      additionalAmount = additionalAmount.plus(itemBasePrice);

      // --- Logika Pengurangan Stok ---
      if (product.recipes && product.recipes.length > 0) {
        for (const recipe of product.recipes) {
          const requiredRawMaterialQuantity =
            recipe.quantity.times(itemQuantity);
          if (recipe.rawMaterial.stock.lessThan(requiredRawMaterialQuantity)) {
            throw new Error(
              `Stok bahan baku '${recipe.rawMaterial.name}' tidak mencukupi.`
            );
          }
          await tx.rawMaterial.update({
            where: { id: recipe.rawMaterial.id },
            data: { stock: { decrement: requiredRawMaterialQuantity } },
          });
        }
      } else if (product.stock !== null) {
        const currentProductStock = new Prisma.Decimal(product.stock);
        if (currentProductStock.lessThan(itemQuantity)) {
          throw new Error(`Stok produk ${product.name} tidak mencukupi.`);
        }
        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.quantity } },
        });
      }
      // --- Akhir Logika Pengurangan Stok ---

      // ✅ Buat TransactionItem satu per satu
      await tx.transactionItem.create({
        data: {
          transactionId: transaction.id,
          productId: product.id,
          quantity: item.quantity,
          selectedExtras: {
            createMany: {
              data: selectedExtraOptionsData.map((extra) => ({
                productExtraOptionId: extra.productExtraOptionId,
                priceAdjustmentAtTime: extra.priceAdjustmentAtTime,
              })),
            },
          },
        },
      });
    }

    // ✅ Update totalAmount transaksi utama
    const updatedTransaction = await tx.transaction.update({
      where: { id: transactionId },
      data: {
        totalAmount: transaction.totalAmount.plus(additionalAmount),
      },
      include: {
        items: {
          include: {
            product: true,
            selectedExtras: {
              include: {
                productExtraOption: true,
              },
            },
          },
        },
      },
    });

    return updatedTransaction;
  });
};

export const getAllTransactions = async (
  companyId: string,
  paymentMethodType?: string,
  customerName?: string,
  type?: TransactionType
) => {
  console.log({ companyId, paymentMethodType, customerName });
  const whereClause: Prisma.TransactionWhereInput = {
    companyId,
  };

  if (paymentMethodType) {
    whereClause.paymentMethodType = paymentMethodType as any;
  }

  if (customerName) {
    whereClause.customerName = {
      contains: customerName,
      mode: "insensitive",
    };
  }

  if (type) {
    whereClause.type = type;
  }

  const transactions = await prisma.transaction.findMany({
    where: whereClause,
    include: {
      items: {
        include: {
          product: true,
          selectedExtras: {
            where: { deletedAt: null },
            include: {
              productExtraOption: true,
            },
          },
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return transactions;
};

export const getTransactionById = async (
  transactionId: string,
  companyId: string
) => {
  const transaction = await prisma.transaction.findUnique({
    where: {
      id: transactionId,
      companyId,
    },
    include: {
      items: {
        include: {
          product: true,
          selectedExtras: {
            where: { deletedAt: null },
            include: {
              productExtraOption: true,
            },
          },
        },
      },
    },
  });

  return transaction;
};
