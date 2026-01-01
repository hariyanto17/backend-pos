import { Prisma, PrismaClient } from "@prisma/client";
import { DeductIngredientPayload } from "../interface";
import { AppError, ERROR_CODE } from "../../../utils";

export const deductIngredient = async (
  prisma: PrismaClient,
  payload: DeductIngredientPayload
) => {
  const { ingredientId, warehouseId, quantity, reference } = payload;

  // 1. Hitung stok tersedia
  const totalIn = await prisma.ingredientStockMovement.aggregate({
    where: {
      ingredientId,
      warehouseId,
      type: "IN",
    },
    _sum: { quantity: true },
  });

  const totalOut = await prisma.ingredientStockMovement.aggregate({
    where: {
      ingredientId,
      warehouseId,
      type: { in: ["WASTE", "ADJUST"] },
    },
    _sum: { quantity: true },
  });

  const totalInQty = totalIn._sum.quantity ?? new Prisma.Decimal(0);
  const totalOutQty = totalOut._sum.quantity ?? new Prisma.Decimal(0);

  const available = totalInQty.minus(totalOutQty);

  if (available.lessThan(quantity)) {
    throw new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Stok ingredient tidak mencukupi"
    );
  }

  // 2. Create movement
  await prisma.ingredientStockMovement.create({
    data: {
      ingredientId,
      warehouseId,
      quantity,
      type: "WASTE", // atau OUT kalau kamu mau enum baru
      reference,
    },
  });

  return true;
};
