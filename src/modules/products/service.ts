import { Prisma } from "../../generated/prisma";
import { prisma } from "../../shared";
import { UpdateProduct } from "./interface";

interface ProductData {
  name: string;
  price: number;
  categoryId: string;
  stock?: number;
  closeOrder?: boolean;
  recipes?: { rawMaterialId: string; quantity: number }[];
}

export const createProduct = async (data: ProductData, companyId: string) => {
  const { recipes, ...productData } = data;

  return prisma.$transaction(async (tx) => {
    const newProduct = await tx.product.create({
      data: {
        ...productData,
        companyId,
      },
    });

    if (recipes && recipes.length > 0) {
      const recipeData = recipes.map((r) => ({
        productId: newProduct.id,
        rawMaterialId: r.rawMaterialId,
        quantity: new Prisma.Decimal(r.quantity),
      }));
      await tx.recipe.createMany({ data: recipeData });
    }

    return newProduct;
  });
};

const getProducts = async (companyId: string) => {
  const products = await prisma.product.findMany({
    where: {
      companyId,
    },
    include: {
      category: true,
      recipes: { include: { rawMaterial: true } },
    },
  });
  return products;
};

const getProductById = async (companyId: string, productId: string) => {
  const product = await prisma.product.findFirst({
    where: {
      id: productId,
      companyId,
    },
  });
  return product;
};

const updateProduct = async (
  companyId: string,
  productId: string,
  productData: UpdateProduct
) => {
  const product = await prisma.product.update({
    where: {
      id: productId,
      companyId,
    },
    data: productData,
  });
  return product;
};

const deleteProduct = async (companyId: string, productId: string) => {
  const product = await prisma.product.update({
    where: {
      id: productId,
      companyId,
    },
    data: {
      deletedAt: new Date(),
    },
  });
  return product;
};

export const ProductService = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
