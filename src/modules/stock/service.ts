import { PrismaClient, StockMovementType } from "@prisma/client";
import { Decimal } from "@prisma/client/runtime/library";
import { AppError, ERROR_CODE } from "../../utils";

// ------------------
// Retail Stock
// ------------------
export const getStockByOutlet = async (
  prisma: PrismaClient,
  outletId: string
) => {
  return prisma.stock.findMany({
    where: { outletId },
    include: { product: true },
  });
};

export const adjustStock = async (
  prisma: PrismaClient,
  outletId: string,
  productId: string,
  quantity: number,
  type: StockMovementType,
  reference?: string
) => {
  const stock = await prisma.stock.findUnique({
    where: { productId_outletId: { productId, outletId } },
  });

  if (!stock) {
    // create stock if not exists
    return prisma.stock.create({
      data: { productId, outletId, quantity },
    });
  }

  const newQuantity =
    type === "IN" || type === "ADJUST"
      ? stock.quantity + quantity
      : stock.quantity - quantity;

  if (newQuantity < 0)
    throw new AppError(ERROR_CODE.BAD_REQUEST.code, "Stock tidak cukup");

  return prisma.stock.update({
    where: { productId_outletId: { productId, outletId } },
    data: { quantity: newQuantity },
  });
};

// ------------------
// F&B Ingredient Stock Movements
// ------------------
export const getIngredientStockByWarehouse = async (
  prisma: PrismaClient,
  warehouseId: string
) => {
  return prisma.ingredient.findMany({
    where: { stockMovements: { some: { warehouseId } } },
    include: {
      stockMovements: { where: { warehouseId } },
    },
  });
};

export const adjustIngredientStock = async (
  prisma: PrismaClient,
  warehouseId: string,
  ingredientId: string,
  quantity: Decimal,
  type: StockMovementType,
  reference?: string
) => {
  return prisma.ingredientStockMovement.create({
    data: {
      ingredientId,
      warehouseId,
      quantity,
      type,
      reference,
    },
  });
};
