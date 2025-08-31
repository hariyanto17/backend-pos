import { prisma } from "../../shared";
import { AppError, ERROR_CODE } from "../../utils";

export const createProductExtraGroup = async (
  companyId: string,
  name: string
) => {
  return prisma.productExtraGroup.create({
    data: { companyId, name },
  });
};

export const getProductExtraGroups = async (companyId: string) => {
  console.log("companyId", companyId);
  return prisma.productExtraGroup.findMany({
    where: { companyId, deletedAt: null },
    include: {
      options: {
        where: { deletedAt: null },
        orderBy: { name: "asc" },
      },
    },
    orderBy: { name: "asc" },
  });
};

export const updateProductExtraGroup = async (
  companyId: string,
  extraGroupId: string,
  name: string
) => {
  const group = await prisma.productExtraGroup.findUnique({
    where: { id: extraGroupId, deletedAt: null },
  });

  if (name === group?.name) {
    return new AppError(
      ERROR_CODE.CONFLICT.code,
      `Grup extra dengan nama '${name}' sudah ada untuk produk ini.`
    );
  }

  return prisma.productExtraGroup.update({
    where: { id: extraGroupId },
    data: { name },
  });
};

export const deleteProductExtraGroup = async (
  companyId: string,
  extraGroupId: string
) => {
  const group = await prisma.productExtraGroup.findUnique({
    where: { id: extraGroupId, deletedAt: null },
  });

  return prisma.$transaction(async (tx) => {
    await tx.productExtraOption.updateMany({
      where: { extraGroupId: extraGroupId },
      data: { deletedAt: new Date() },
    });
    return tx.productExtraGroup.update({
      where: { id: extraGroupId },
      data: { deletedAt: new Date() },
    });
  });
};

export const linkExtraGroupToProduct = async (
  companyId: string,
  productId: string,
  extraGroupId: string
) => {
  const product = await prisma.product.findUnique({
    where: { id: productId, companyId, deletedAt: null },
  });
  if (!product) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Produk tidak ditemukan atau tidak memiliki izin."
    );
  }

  const extraGroup = await prisma.productExtraGroup.findUnique({
    where: { id: extraGroupId, companyId, deletedAt: null }, // Grup extra juga milik perusahaan
  });
  if (!extraGroup) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Grup extra tidak ditemukan atau tidak memiliki izin."
    );
  }

  const existingLink = await prisma.productOnExtraGroup.findUnique({
    where: {
      productId_extraGroupId: { productId, extraGroupId },
      deletedAt: null,
    },
  });
  if (existingLink) {
    return new AppError(
      ERROR_CODE.CONFLICT.code,
      "Produk sudah ditautkan dengan grup extra ini."
    );
  }

  return prisma.productOnExtraGroup.create({
    data: { productId, extraGroupId },
  });
};

export const unlinkExtraGroupFromProduct = async (
  companyId: string,
  productId: string,
  extraGroupId: string
) => {
  const product = await prisma.product.findUnique({
    where: { id: productId, companyId, deletedAt: null },
  });
  if (!product) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Produk tidak ditemukan atau tidak memiliki izin."
    );
  }

  const extraGroup = await prisma.productExtraGroup.findUnique({
    where: { id: extraGroupId, companyId, deletedAt: null },
  });
  if (!extraGroup) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Grup extra tidak ditemukan atau tidak memiliki izin."
    );
  }

  const existingLink = await prisma.productOnExtraGroup.findUnique({
    where: {
      productId_extraGroupId: { productId, extraGroupId },
      deletedAt: null,
    },
  });
  if (!existingLink) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Produk tidak ditautkan dengan grup extra ini."
    );
  }

  return prisma.productOnExtraGroup.update({
    where: { productId_extraGroupId: { productId, extraGroupId } },
    data: { deletedAt: new Date() },
  });
};
