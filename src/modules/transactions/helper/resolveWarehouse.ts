import { PrismaClient } from "@prisma/client";
import { AppError, ERROR_CODE } from "../../../utils";

export const resolveWarehouse = async (
  prisma: PrismaClient,
  outletId: string
) => {
  const warehouse = await prisma.warehouse.findFirst({
    where: { outletId },
  });

  if (!warehouse) {
    throw new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Warehouse outlet tidak ditemukan"
    );
  }

  return warehouse;
};
