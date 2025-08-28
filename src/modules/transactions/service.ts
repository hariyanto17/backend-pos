import {
  PaymentMethodType,
  PaymentStatus,
  Prisma,
} from "../../generated/prisma";
import { createMidtransTransaction, prisma } from "../../shared";

interface ProductItemInput {
  productId: string;
  quantity: number;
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
    const transactionItemsData: Prisma.TransactionItemCreateManyTransactionInput[] =
      [];
    const midtransItemDetails: any[] = [];

    for (const item of productsInput) {
      const product = await tx.product.findUnique({
        where: { id: item.productId, companyId },
        include: {
          recipes: {
            include: {
              rawMaterial: true,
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
      const itemPrice = product.price.times(itemQuantity);
      totalAmount = totalAmount.plus(itemPrice);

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

      transactionItemsData.push({
        productId: product.id,
        quantity: item.quantity,
      });

      midtransItemDetails.push({
        id: product.id,
        price: product.price,
        quantity: item.quantity,
        name: product.name,
      });
    }

    const isCashOrOnHold =
      paymentMethodType === "CASH" || paymentMethodType === "ON_HOLD";
    const paymentStatus =
      paymentMethodType === "CASH"
        ? PaymentStatus.SUCCESS
        : PaymentStatus.PENDING;

    const newTransaction = await tx.transaction.create({
      data: {
        companyId,
        userId,
        customerName,
        tableId,
        totalAmount,
        paymentMethodType,
        paymentStatus,
        items: { createMany: { data: transactionItemsData } },
      },
      include: { items: true },
    });

    if (!isCashOrOnHold) {
      const midtransResponse = await createMidtransTransaction(
        newTransaction,
        midtransItemDetails
      );
      const updatedTransaction = await tx.transaction.update({
        where: { id: newTransaction.id },
        data: {
          midtransOrderId: midtransResponse.token,
          midtransPaymentData: midtransResponse as any,
        },
        include: { items: { include: { product: true } } },
      });
      return { ...updatedTransaction, midtrans: midtransResponse };
    }

    return newTransaction;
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
    const newTransactionItems: Prisma.TransactionItemCreateManyTransactionInput[] =
      [];

    for (const item of productsInput) {
      const product = await tx.product.findUnique({
        where: {
          id: item.productId,
          companyId,
        },
        include: {
          recipes: {
            include: {
              rawMaterial: true,
            },
          },
        },
      });

      if (!product) {
        throw new Error(`Produk dengan ID ${item.productId} tidak ditemukan.`);
      }

      const itemQuantity = new Prisma.Decimal(item.quantity);
      additionalAmount = additionalAmount.plus(
        product.price.times(itemQuantity)
      );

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

      newTransactionItems.push({
        productId: product.id,
        quantity: item.quantity,
      });
    }

    await tx.transactionItem.createMany({
      data: newTransactionItems.map((item) => ({ ...item, transactionId })),
    });

    const updatedTransaction = await tx.transaction.update({
      where: { id: transactionId },
      data: {
        totalAmount: transaction.totalAmount.plus(additionalAmount),
      },
      include: { items: true },
    });

    return updatedTransaction;
  });
};

export const getAllTransactions = async (
  companyId: string,
  paymentMethodType?: string,
  customerName?: string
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

  const transactions = await prisma.transaction.findMany({
    where: whereClause,
    include: {
      items: {
        include: {
          product: true,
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
        },
      },
    },
  });

  return transaction;
};
