import { prisma } from "../../shared";
import { AppError, ERROR_CODE } from "../../utils";

export const linkProductToKitchen = async (
  companyId: string,
  productId: string,
  kitchenId: string
) => {
  const [product, kitchen] = await prisma.$transaction([
    prisma.product.findUnique({
      where: { id: productId, companyId, deletedAt: null },
    }),
    prisma.kitchen.findUnique({
      where: { id: kitchenId, companyId, deletedAt: null },
    }),
  ]);

  if (!product) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Produk tidak ditemukan.");
  }
  if (!kitchen) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Dapur tidak ditemukan.");
  }

  const newLink = await prisma.productKitchen.create({
    data: {
      productId,
      kitchenId,
    },
    include: {
      product: true,
      kitchen: true,
    },
  });

  return newLink;
};

export const unlinkProductFromKitchen = async (
  productId: string,
  kitchenId: string
) => {
  const existingLink = await prisma.productKitchen.findUnique({
    where: {
      productId_kitchenId: {
        productId,
        kitchenId,
      },
    },
  });

  if (!existingLink) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Relasi produk-dapur tidak ditemukan."
    );
  }

  const deletedLink = await prisma.productKitchen.delete({
    where: {
      productId_kitchenId: {
        productId,
        kitchenId,
      },
    },
    include: {
      product: true,
      kitchen: true,
    },
  });

  return deletedLink;
};

export const getKitchensForProduct = async (
  companyId: string,
  productId: string
) => {
  const product = await prisma.product.findUnique({
    where: { id: productId, companyId, deletedAt: null },
    include: {
      kitchens: {
        where: {
          deletedAt: null,
        },
        include: {
          kitchen: true,
        },
      },
    },
  });

  if (!product) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Produk tidak ditemukan.");
  }

  return product.kitchens.map((pk) => pk.kitchen);
};

export const getProductsForKitchen = async (
  companyId: string,
  kitchenId: string
) => {
  const kitchen = await prisma.kitchen.findUnique({
    where: { id: kitchenId, companyId, deletedAt: null },
    include: {
      products: {
        where: {
          deletedAt: null,
        },
        include: {
          product: true,
        },
      },
    },
  });

  if (!kitchen) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Dapur tidak ditemukan.");
  }

  return kitchen.products.map((pk) => pk.product);
};
