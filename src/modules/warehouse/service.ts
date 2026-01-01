import { PrismaClient } from "@prisma/client";

export const findWarehouseByOutleId = (
  prisma: PrismaClient,
  outletId: string
) => {
  return prisma.warehouse.findFirst({
    where: { outletId },
  });
};
