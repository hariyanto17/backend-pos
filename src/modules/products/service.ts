import { Prisma } from "../../generated/prisma";
import { prisma } from "../../shared";
import { AppError, ERROR_CODE } from "../../utils";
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

const getProducts = async (companyId: string, categoryId?: string) => {
  const products = await prisma.product.findMany({
    where: {
      companyId,
      deletedAt: null,
      categoryId: categoryId,
    },
    include: {
      category: true,
      recipes: { include: { rawMaterial: true } },
      productExtraGroups: {
        where: {
          deletedAt: null,
          extraGroup: {
            deletedAt: null,
          },
        },
        include: {
          extraGroup: {
            include: {
              options: {
                where: {
                  deletedAt: null,
                },
                orderBy: {
                  name: "asc",
                },
              },
            },
          },
        },
      },
    },
  });
  return products;
};

const getProductById = async (companyId: string, productId: string) => {
  const product = await prisma.product.findFirst({
    where: {
      id: productId,
      companyId,
      deletedAt: null,
    },
    include: {
      category: true,
      recipes: {
        include: {
          rawMaterial: true,
        },
      },
      productExtraGroups: {
        where: {
          deletedAt: null,
          extraGroup: {
            deletedAt: null,
          },
        },
        include: {
          extraGroup: {
            include: {
              options: {
                where: {
                  deletedAt: null,
                },
                orderBy: {
                  name: "asc",
                },
              },
            },
          },
        },
      },
    },
  });

  if (!product) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Product not found");
  }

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
