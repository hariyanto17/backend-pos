import { PrismaClient } from "@prisma/client";
import { AppError, ERROR_CODE } from "../../utils";
import { CreateOutletRequest } from "./interface";

export const getOutletsService = async (
  prisma: PrismaClient,
  companyId: string
) => {
  return prisma.outlet.findMany({
    where: { companyId },
    orderBy: { createdAt: "asc" },
  });
};

export const getOutletDetailService = async (
  prisma: PrismaClient,
  companyId: string,
  outletId: string
) => {
  return prisma.outlet.findFirst({
    where: {
      id: outletId,
      companyId,
    },
  });
};

export const createOutletService = async (
  prisma: PrismaClient,
  companyId: string,
  data: CreateOutletRequest["body"]
) => {
  const exists = await prisma.outlet.findUnique({
    where: { code: data.code },
  });

  if (exists) {
    return new AppError(
      ERROR_CODE.CONFLICT.code,
      "Kode outlet sudah digunakan"
    );
  }

  return prisma.outlet.create({
    data: {
      ...data,
      companyId,
    },
  });
};

export const updateOutletService = async (
  prisma: PrismaClient,
  companyId: string,
  outletId: string,
  data: {
    name?: string;
    address?: string;
    phone?: string;
  }
) => {
  const outlet = await prisma.outlet.findFirst({
    where: { id: outletId, companyId },
  });

  if (!outlet) {
    throw new AppError(ERROR_CODE.NOT_FOUND.code, "Outlet tidak ditemukan");
  }

  return prisma.outlet.update({
    where: { id: outletId },
    data,
  });
};
