import { PrismaClient } from "@prisma/client";
import { AppError, ERROR_CODE } from "../../utils";
import { CreateProductDTO, UpdateProductDTO } from "./interface";

export const createProductService = async (
  prisma: PrismaClient,
  companyId: string,
  data: CreateProductDTO
) => {
  const exists = await prisma.product.findFirst({
    where: {
      name: data.name,
      companyId,
    },
  });

  if (exists) {
    return new AppError(ERROR_CODE.CONFLICT.code, "Produk sudah ada");
  }

  return prisma.product.create({
    data: {
      ...data,
      companyId,
    },
  });
};

export const getProductListService = (prisma: PrismaClient, query: any) => {
  const where: any = {};

  if (query.categoryId) where.categoryId = query.categoryId;
  if (query.isFnb !== undefined) where.isFnb = query.isFnb === "true";

  return prisma.product.findMany({
    where,
    include: {
      category: true,
      stocks: true,
      recipe: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const getProductDetailService = (
  prisma: PrismaClient,
  productId: string
) => {
  return prisma.product.findUnique({
    where: { id: productId },
    include: {
      category: true,
      stocks: true,
      recipe: {
        include: {
          items: {
            include: { ingredient: true },
          },
        },
      },
    },
  });
};

export const updateProductService = async (
  prisma: PrismaClient,
  productId: string,
  data: UpdateProductDTO
) => {
  return prisma.product.update({
    where: { id: productId },
    data,
  });
};

export const updateProductStatusService = (
  prisma: PrismaClient,
  productId: string,
  isActive: boolean
) => {
  return prisma.product.update({
    where: { id: productId },
    data: { isActive },
  });
};
