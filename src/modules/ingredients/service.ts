import { PrismaClient } from "@prisma/client";
import { AppError, ERROR_CODE } from "../../utils";

export const createIngredientService = async (
  prisma: PrismaClient,
  companyId: string,
  data: { name: string; unit: string }
) => {
  const exists = await prisma.ingredient.findFirst({
    where: {
      name: data.name,
      companyId,
    },
  });

  if (exists) {
    return new AppError(ERROR_CODE.CONFLICT.code, "Bahan baku sudah ada");
  }

  return prisma.ingredient.create({
    data: {
      name: data.name,
      unit: data.unit,
      companyId,
    },
  });
};

export const getIngredientListService = (
  prisma: PrismaClient,
  companyId: string
) => {
  return prisma.ingredient.findMany({
    where: { companyId },
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: {
          recipeItems: true,
          stockMovements: true,
        },
      },
    },
  });
};

export const updateIngredientService = async (
  prisma: PrismaClient,
  ingredientId: string,
  companyId: string,
  data: { name: string; unit: string }
) => {
  const ingredient = await prisma.ingredient.findFirst({
    where: { id: ingredientId, companyId },
  });

  if (!ingredient) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Bahan baku tidak ditemukan"
    );
  }

  return prisma.ingredient.update({
    where: { id: ingredientId },
    data,
  });
};

export const deleteIngredientService = async (
  prisma: PrismaClient,
  ingredientId: string,
  companyId: string
) => {
  const ingredient = await prisma.ingredient.findFirst({
    where: { id: ingredientId, companyId },
    include: {
      recipeItems: true,
      stockMovements: true,
    },
  });

  if (!ingredient) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Bahan baku tidak ditemukan"
    );
  }

  if (
    ingredient.recipeItems.length > 0 ||
    ingredient.stockMovements.length > 0
  ) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Bahan baku sudah digunakan dan tidak dapat dihapus"
    );
  }

  await prisma.ingredient.delete({
    where: { id: ingredientId },
  });

  return null;
};
