import { PrismaClient } from "@prisma/client";
import { AppError, ERROR_CODE } from "../../utils";

interface RecipeItemInput {
  ingredientId: string;
  quantity: number;
}

export const getRecipeDetailService = async (
  prisma: PrismaClient,
  productId: string,
  companyId: string
) => {
  const product = await prisma.product.findFirst({
    where: {
      id: productId,
      companyId,
      isFnb: true,
    },
    include: {
      recipe: {
        include: {
          items: {
            include: {
              ingredient: true,
            },
          },
        },
      },
    },
  });

  if (!product) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Produk F&B tidak ditemukan"
    );
  }

  return product.recipe;
};

export const createOrUpdateRecipeService = async (
  prisma: PrismaClient,
  productId: string,
  companyId: string,
  items: RecipeItemInput[]
) => {
  const product = await prisma.product.findFirst({
    where: {
      id: productId,
      companyId,
      isFnb: true,
    },
  });

  if (!product) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Produk F&B tidak ditemukan"
    );
  }

  // Validasi ingredient milik company
  const ingredientIds = items.map((i) => i.ingredientId);

  const ingredientCount = await prisma.ingredient.count({
    where: {
      id: { in: ingredientIds },
      companyId,
    },
  });

  if (ingredientCount !== ingredientIds.length) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Terdapat bahan baku tidak valid"
    );
  }

  // Transaksi aman
  return prisma.$transaction(async (tx) => {
    const recipe = await tx.recipe.upsert({
      where: { productId },
      update: {},
      create: { productId },
    });

    // reset items
    await tx.recipeItem.deleteMany({
      where: { recipeId: recipe.id },
    });

    await tx.recipeItem.createMany({
      data: items.map((item) => ({
        recipeId: recipe.id,
        ingredientId: item.ingredientId,
        quantity: item.quantity,
      })),
    });

    return tx.recipe.findUnique({
      where: { id: recipe.id },
      include: {
        items: {
          include: { ingredient: true },
        },
      },
    });
  });
};

export const deleteRecipeService = async (
  prisma: PrismaClient,
  productId: string,
  companyId: string
) => {
  const recipe = await prisma.recipe.findFirst({
    where: {
      productId,
      product: { companyId },
    },
  });

  if (!recipe) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Resep tidak ditemukan");
  }

  await prisma.recipeItem.deleteMany({
    where: { recipeId: recipe.id },
  });

  await prisma.recipe.delete({
    where: { id: recipe.id },
  });

  return null;
};
