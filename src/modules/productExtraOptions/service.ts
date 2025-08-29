import { Prisma } from "../../generated/prisma";
import { prisma } from "../../shared";

export const createProductExtraOption = async (
  companyId: string,
  extraGroupId: string,
  name: string,
  priceAdjustment: Prisma.Decimal
) => {
  const group = await prisma.productExtraGroup.findUnique({
    where: { id: extraGroupId, deletedAt: null },
    include: { product: true },
  });
  if (!group || group.product.companyId !== companyId) {
    throw new Error("Grup extra tidak ditemukan atau tidak memiliki izin.");
  }

  const existingOption = await prisma.productExtraOption.findUnique({
    where: {
      extraGroupId_name: { extraGroupId, name },
      deletedAt: null,
    },
  });
  if (existingOption) {
    throw new Error(`Opsi extra dengan nama '${name}' sudah ada di grup ini.`);
  }

  return prisma.productExtraOption.create({
    data: { extraGroupId, name, priceAdjustment },
  });
};

export const updateProductExtraOption = async (
  companyId: string,
  optionId: string,
  name?: string,
  priceAdjustment?: Prisma.Decimal
) => {
  const option = await prisma.productExtraOption.findUnique({
    where: { id: optionId, deletedAt: null },
    include: { extraGroup: { include: { product: true } } },
  });
  if (!option || option.extraGroup.product.companyId !== companyId) {
    throw new Error("Opsi extra tidak ditemukan atau tidak memiliki izin.");
  }

  if (name && name !== option.name) {
    const existingOption = await prisma.productExtraOption.findUnique({
      where: {
        extraGroupId_name: { extraGroupId: option.extraGroupId, name },
        deletedAt: null,
      },
    });
    if (existingOption) {
      throw new Error(
        `Opsi extra dengan nama '${name}' sudah ada di grup ini.`
      );
    }
  }

  return prisma.productExtraOption.update({
    where: { id: optionId },
    data: { name, priceAdjustment },
  });
};

export const deleteProductExtraOption = async (
  companyId: string,
  optionId: string
) => {
  const option = await prisma.productExtraOption.findUnique({
    where: { id: optionId, deletedAt: null },
    include: { extraGroup: { include: { product: true } } },
  });
  if (!option || option.extraGroup.product.companyId !== companyId) {
    throw new Error("Opsi extra tidak ditemukan atau tidak memiliki izin.");
  }

  return prisma.productExtraOption.update({
    where: { id: optionId },
    data: { deletedAt: new Date() },
  });
};
