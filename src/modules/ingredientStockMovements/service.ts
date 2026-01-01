import { PrismaClient, StockMovementType } from "@prisma/client";
import { AppError, ERROR_CODE } from "../../utils";

interface StockMovementInput {
  ingredientId: string;
  warehouseId: string;
  quantity: number;
  type: StockMovementType;
  reference?: string;
}

export const getStockMovementsService = async (
  prisma: PrismaClient,
  companyId: string,
  query: any
) => {
  return prisma.ingredientStockMovement.findMany({
    where: {
      ingredient: { companyId },
      ...(query.ingredientId && { ingredientId: query.ingredientId }),
      ...(query.warehouseId && { warehouseId: query.warehouseId }),
      ...(query.type && { type: query.type }),
    },
    include: {
      ingredient: true,
      warehouse: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const createStockMovementService = async (
  prisma: PrismaClient,
  companyId: string,
  data: StockMovementInput,
  userId: string
) => {
  const ingredient = await prisma.ingredient.findFirst({
    where: {
      id: data.ingredientId,
      companyId,
    },
  });

  if (!ingredient) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Bahan baku tidak ditemukan"
    );
  }

  const warehouse = await prisma.warehouse.findUnique({
    where: { id: data.warehouseId },
  });

  if (!warehouse) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Gudang tidak ditemukan");
  }

  if (data.quantity <= 0) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Quantity harus lebih dari 0"
    );
  }

  // WASTE & ADJUST → quantity NEGATIVE
  const finalQty =
    data.type === StockMovementType.IN
      ? data.quantity
      : -Math.abs(data.quantity);

  return prisma.ingredientStockMovement.create({
    data: {
      ingredientId: data.ingredientId,
      warehouseId: data.warehouseId,
      quantity: finalQty,
      type: data.type,
      reference: data.reference,
    },
  });
};
