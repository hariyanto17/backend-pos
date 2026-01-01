import { PrismaClient } from "@prisma/client";
import { AppError, ERROR_CODE } from "../../utils";

export const createCategoryService = async (
  prisma: PrismaClient,
  companyId: string,
  data: { name: string }
) => {
  const exists = await prisma.category.findFirst({
    where: {
      name: data.name,
      companyId,
    },
  });

  if (exists) {
    return new AppError(ERROR_CODE.CONFLICT.code, "Kategori sudah ada");
  }

  return prisma.category.create({
    data: {
      name: data.name,
      companyId,
    },
  });
};

export const getCategoryListService = (
  prisma: PrismaClient,
  companyId: string
) => {
  return prisma.category.findMany({
    where: { companyId },
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { products: true },
      },
    },
  });
};

export const updateCategoryService = async (
  prisma: PrismaClient,
  categoryId: string,
  companyId: string,
  data: { name: string }
) => {
  const category = await prisma.category.findFirst({
    where: { id: categoryId, companyId },
  });

  if (!category) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Kategori tidak ditemukan");
  }

  return prisma.category.update({
    where: { id: categoryId },
    data,
  });
};

export const deleteCategoryService = async (
  prisma: PrismaClient,
  categoryId: string,
  companyId: string
) => {
  const category = await prisma.category.findFirst({
    where: { id: categoryId, companyId },
    include: { products: true },
  });

  if (!category) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Kategori tidak ditemukan");
  }

  if (category.products.length > 0) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Kategori masih digunakan oleh produk"
    );
  }

  await prisma.category.delete({
    where: { id: categoryId },
  });

  return null;
};
