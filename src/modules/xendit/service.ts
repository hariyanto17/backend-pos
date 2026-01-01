import { PrismaClient, TransactionStatus, PaymentType } from "@prisma/client";
import { AppError, ERROR_CODE } from "../../utils";
import { deductIngredient } from "../transactions/helper/deductIngredient";

interface XenditEvent {
  id: string;
  type: string;
  data: {
    id: string;
    external_id: string; // our transaction id
    status: string; // 'PAID', 'FAILED', etc
    amount: number;
  };
}

export const xenditWebhookService = async (
  prisma: PrismaClient,
  event: XenditEvent
) => {
  if (event.type !== "payment_status") return;

  const transaction = await prisma.transaction.findUnique({
    where: { id: event.data.external_id },
    include: {
      items: {
        include: {
          product: { include: { recipe: { include: { items: true } } } },
        },
      },
    },
  });

  if (!transaction)
    throw new AppError(ERROR_CODE.NOT_FOUND.code, "Transaction not found");

  if (
    transaction.status === TransactionStatus.PAID ||
    transaction.status === TransactionStatus.VOID
  ) {
    return; // already processed
  }

  if (event.data.status === "PAID") {
    // Update transaction
    await prisma.transaction.update({
      where: { id: transaction.id },
      data: { status: TransactionStatus.PAID, paidAmount: event.data.amount },
    });

    // Deduct ingredient if F&B
    for (const item of transaction.items) {
      if (item.product.recipe) {
        for (const recipeItem of item.product.recipe.items) {
          await deductIngredient(prisma, {
            ingredientId: recipeItem.ingredientId,
            warehouseId: item.product.companyId, // pastikan dapat warehouseId
            quantity: recipeItem.quantity.mul(item.quantity),
            reference: `TX-${transaction.id}`,
          });
        }
      }
    }
  }

  // bisa tambahkan log audit di sini
};
