import {
  Prisma,
  PrismaClient,
  PaymentType,
  TransactionStatus,
  CreditStatus,
} from "@prisma/client";
import { AppError, ERROR_CODE } from "../../utils";
import { CreateTransactionPayload } from "./interface";
import { resolveWarehouse } from "./helper/resolveWarehouse";
import { deductIngredient } from "./helper/deductIngredient";
import { rollbackIngredientDeduction } from "./helper/rollbackIngredientDeduction";

export const createTransactionService = async (
  prisma: PrismaClient,
  payload: CreateTransactionPayload
) => {
  const { outletId, companyId, items, payment, customer } = payload;

  return prisma.$transaction(async (tx) => {
    // 1️⃣ Resolve warehouse
    const warehouse = await resolveWarehouse(tx as PrismaClient, outletId);

    // 2️⃣ Customer upsert (optional)
    let customerData = null;

    if (customer?.phone) {
      customerData = await tx.customer.upsert({
        where: {
          companyId_phone: {
            companyId,
            phone: customer.phone,
          },
        },
        update: {
          name: customer.name,
          email: customer.email,
          isMember: true,
        },
        create: {
          companyId,
          name: customer.name,
          phone: customer.phone,
          email: customer.email,
          isMember: true,
        },
      });
    }

    // 3️⃣ Hitung total
    const totalAmount = items.reduce(
      (sum, item) => sum.plus(item.price.mul(item.qty)),
      new Prisma.Decimal(0)
    );

    // 4️⃣ Validasi kasbon
    if (payment.type === PaymentType.KASBON && !payment.dueDate) {
      throw new AppError(
        ERROR_CODE.BAD_REQUEST.code,
        "Kasbon wajib memiliki jatuh tempo"
      );
    }

    // 5️⃣ Create transaction
    const transaction = await tx.transaction.create({
      data: {
        outletId,
        customerId: customerData?.id,
        totalAmount,
        paymentType: payment.type,
        paidAmount: payment.paidAmount ?? new Prisma.Decimal(0),
        status:
          payment.type === PaymentType.CASH
            ? TransactionStatus.PAID
            : TransactionStatus.PENDING,
        creditStatus:
          payment.type === PaymentType.KASBON ? CreditStatus.UNPAID : null,
        dueDate:
          payment.type === PaymentType.KASBON
            ? new Date(payment.dueDate!)
            : null,
      },
    });

    // 6️⃣ Transaction Items + Deduct Ingredient
    for (const item of items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
        include: { recipe: { include: { items: true } } },
      });

      if (!product) {
        throw new AppError(ERROR_CODE.NOT_FOUND.code, "Produk tidak ditemukan");
      }

      await tx.transactionItem.create({
        data: {
          transactionId: transaction.id,
          productId: item.productId,
          quantity: item.qty,
          price: item.price,
        },
      });

      // 🔥 F&B auto deduct ingredient
      if (product.isFnb && product.recipe) {
        for (const recipeItem of product.recipe.items) {
          await deductIngredient(tx as PrismaClient, {
            ingredientId: recipeItem.ingredientId,
            warehouseId: warehouse.id,
            quantity: recipeItem.quantity.mul(item.qty),
            reference: `TX-${transaction.id}`,
          });
        }
      }
    }

    return transaction;
  });
};

export const voidTransactionService = async (
  prisma: PrismaClient,
  transactionId: string
) => {
  return prisma.$transaction(async (tx) => {
    const transaction = await tx.transaction.findUnique({
      where: { id: transactionId },
      include: {
        items: {
          include: {
            product: {
              include: {
                recipe: {
                  include: { items: true },
                },
              },
            },
          },
        },
      },
    });

    if (!transaction) {
      throw new AppError(
        ERROR_CODE.NOT_FOUND.code,
        "Transaksi tidak ditemukan"
      );
    }

    if (transaction.status === TransactionStatus.VOID) {
      throw new AppError(
        ERROR_CODE.BAD_REQUEST.code,
        "Transaksi sudah dibatalkan"
      );
    }

    // ❌ Tidak boleh void jika Xendit sudah PAID
    if (
      transaction.paymentType === PaymentType.XENDIT &&
      transaction.status === TransactionStatus.PAID
    ) {
      throw new AppError(
        ERROR_CODE.BAD_REQUEST.code,
        "Transaksi Xendit yang sudah dibayar tidak dapat di-void"
      );
    }

    // 🔄 Rollback ingredient
    await rollbackIngredientDeduction(
      tx as PrismaClient,
      `TX-${transaction.id}`
    );

    // ❌ Update transaction
    await tx.transaction.update({
      where: { id: transactionId },
      data: {
        status: TransactionStatus.VOID,
        creditStatus:
          transaction.paymentType === PaymentType.KASBON
            ? CreditStatus.CANCELLED
            : null,
      },
    });

    return { success: true };
  });
};
