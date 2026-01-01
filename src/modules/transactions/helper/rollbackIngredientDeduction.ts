import { PrismaClient } from "@prisma/client";

export const rollbackIngredientDeduction = async (
  prisma: PrismaClient,
  reference: string
) => {
  const movements = await prisma.ingredientStockMovement.findMany({
    where: {
      reference,
      type: "WASTE",
    },
  });

  for (const movement of movements) {
    await prisma.ingredientStockMovement.create({
      data: {
        ingredientId: movement.ingredientId,
        warehouseId: movement.warehouseId,
        quantity: movement.quantity,
        type: "IN",
        reference: `${reference}-ROLLBACK`,
      },
    });
  }
};
