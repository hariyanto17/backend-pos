import {
  OrderStatus,
  PaymentMethodType,
  PaymentStatus,
  Prisma,
  TransactionStatus,
  TransactionType,
} from "../../generated/prisma";
import { createMidtransTransaction, prisma } from "../../shared";
import { AppError, ERROR_CODE } from "../../utils";

interface ProductItemInput {
  productId: string;
  quantity: number;
  instructions?: string;
  selectedExtraOptionIds?: string[];
}

export const createTransaction = async (
  companyId: string,
  userId: string,
  productsInput: ProductItemInput[],
  paymentMethodType: PaymentMethodType,
  customerName?: string,
  tableId?: string
) => {
  const transactionResult = await prisma.$transaction(async (tx) => {
    let totalAmount = new Prisma.Decimal(0);
    const midtransItemDetails: any[] = [];

    const newTransaction = await tx.transaction.create({
      data: {
        companyId,
        userId,
        customerName,
        tableId,
        paymentMethodType,
        paymentStatus: PaymentStatus.PENDING,
        totalAmount: new Prisma.Decimal(0),
        status: TransactionStatus.PENDING,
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
          kitchens: {
            where: {
              deletedAt: null,
            },
            include: {
              kitchen: true,
            },
          },
        },
      });

      if (!product) {
        return new AppError(
          ERROR_CODE.NOT_FOUND.code,
          `Produk dengan ID ${item.productId} tidak ditemukan.`
        );
      }

      if (product.closeOrder) {
        return new AppError(
          ERROR_CODE.BAD_REQUEST.code,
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
            return new AppError(
              ERROR_CODE.BAD_REQUEST.code,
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

      if (product.recipes && product.recipes.length > 0) {
        for (const recipe of product.recipes) {
          const requiredRawMaterialQuantity =
            recipe.quantity.times(itemQuantity);
          if (recipe.rawMaterial.stock.lessThan(requiredRawMaterialQuantity)) {
            return new AppError(
              ERROR_CODE.BAD_REQUEST.code,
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
          return new AppError(
            ERROR_CODE.BAD_REQUEST.code,
            `Stok produk ${product.name} tidak mencukupi.`
          );
        }
        await tx.product.update({
          where: { id: product.id },
          data: {
            stock: { decrement: new Prisma.Decimal(item.quantity).toNumber() },
          },
        });
      } else {
        console.warn(
          `Produk ${product.name} tidak memiliki resep atau stok produk, tidak ada pengurangan stok.`
        );
      }

      const kitchen = product.kitchens?.[0]?.kitchen || null;

      await tx.transactionItem.create({
        data: {
          transactionId: newTransaction.id,
          productId: product.id,
          quantity: item.quantity,
          instructions: item.instructions,
          kitchenId: kitchen?.id,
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
        updatedTransaction,
        midtransItemDetails
      );
      updatedTransaction = await tx.transaction.update({
        where: { id: updatedTransaction.id },
        data: {
          midtransOrderId: midtransResponse.token,
          midtransPaymentData: midtransResponse as any,
          status: TransactionStatus.CONFIRMED,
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
      return new AppError(
        ERROR_CODE.NOT_FOUND.code,
        "Transaksi tidak ditemukan."
      );
    }

    if (transaction.paymentMethodType !== "ON_HOLD") {
      return new AppError(
        ERROR_CODE.BAD_REQUEST.code,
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
        return new AppError(
          ERROR_CODE.NOT_FOUND.code,
          `Produk dengan ID ${item.productId} tidak ditemukan.`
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
            return new AppError(
              ERROR_CODE.BAD_REQUEST.code,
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
            return new AppError(
              ERROR_CODE.BAD_REQUEST.code,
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
          return new AppError(
            ERROR_CODE.BAD_REQUEST.code,
            `Stok produk ${product.name} tidak mencukupi.`
          );
        }
        await tx.product.update({
          where: { id: product.id },
          data: {
            stock: { decrement: new Prisma.Decimal(item.quantity).toNumber() },
          },
        });
      }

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
  transactionType?: TransactionType
) => {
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

  if (transactionType) {
    whereClause.type = transactionType;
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

  if (!transaction) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Transaksi tidak ditemukan."
    );
  }

  return transaction;
};

export const updateOrderStatus = async (
  transactionItemId: string,
  newStatus: OrderStatus,
  companyId: string
) => {
  const existingItem = await prisma.transactionItem.findUnique({
    where: {
      id: transactionItemId,
      transaction: {
        companyId,
      },
    },
  });

  if (!existingItem) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Item transaksi tidak ditemukan."
    );
  }

  if (newStatus === OrderStatus.IN_QUEUE) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Item transaksi tidak ditemukan."
    );
  }

  const updatedItem = await prisma.transactionItem.update({
    where: {
      id: transactionItemId,
    },
    data: {
      status: newStatus,
    },
  });

  return updatedItem;
};

export const cancelTransaction = async (
  transactionId: string,
  companyId: string
) => {
  const transaction = await prisma.transaction.findUnique({
    where: {
      id: transactionId,
      companyId,
    },
  });

  if (!transaction) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Transaksi tidak ditemukan."
    );
  }

  if (transaction.status !== PaymentStatus.PENDING) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Hanya transaksi dengan status PENDING yang dapat dibatalkan."
    );
  }

  const updatedTransaction = await prisma.transaction.update({
    where: {
      id: transactionId,
    },
    data: {
      status: TransactionStatus.CANCELED,
      deletedAt: new Date(),
      totalAmount: 0,
      paymentStatus: PaymentStatus.FAILED,
    },
  });

  return updatedTransaction;
};
