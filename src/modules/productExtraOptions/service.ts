import { Prisma } from "../../generated/prisma";
import { prisma } from "../../shared";

export const createProductExtraOption = async (
  extraGroupId: string,
  name: string,
  priceAdjustment: Prisma.Decimal
) => {
  console.log("create");
  const group = await prisma.productExtraGroup.findUnique({
    where: { id: extraGroupId, deletedAt: null },
  });

  if (!group) {
    throw new Error("Grup extra tidak ditemukan.");
  }

  console.log({ extraGroupId, name });

  const existingOption = await prisma.productExtraOption.findFirst({
    where: {
      name,
      extraGroupId,
      deletedAt: null,
    },
  });

  if (existingOption) {
    if (existingOption.deletedAt !== null) {
      return prisma.productExtraOption.update({
        where: { id: existingOption.id },
        data: { deletedAt: null },
      });
    }
    throw new Error(`Opsi extra dengan nama '${name}' sudah ada di grup ini.`);
  }

  return prisma.productExtraOption.create({
    data: { extraGroupId, name, priceAdjustment },
  });
};

export const updateProductExtraOption = async (
  optionId: string,
  name?: string,
  priceAdjustment?: Prisma.Decimal
) => {
  console.log("update");
  const option = await prisma.productExtraOption.findFirst({
    where: { id: optionId, deletedAt: null },
  });

  if (!option) {
    throw new Error("Opsi extra tidak ditemukan.");
  }

  if (name && name !== option?.name) {
    const existingOption = await prisma.productExtraOption.findFirst({
      where: {
        extraGroupId: option.extraGroupId,
        name,
        deletedAt: null,
        NOT: {
          id: optionId,
        },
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

export const deleteProductExtraOption = async (optionId: string) => {
  const option = await prisma.productExtraOption.findFirst({
    where: { id: optionId, deletedAt: null },
  });

  if (!option) {
    throw new Error("Opsi extra tidak ditemukan.");
  }

  return prisma.productExtraOption.update({
    where: { id: optionId },
    data: { deletedAt: new Date() },
  });
};
