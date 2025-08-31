import { Prisma } from "../../generated/prisma";
import { prisma } from "../../shared";
import { AppError, ERROR_CODE } from "../../utils";

export const createProductExtraOption = async (
  extraGroupId: string,
  name: string,
  priceAdjustment: Prisma.Decimal
) => {
  const group = await prisma.productExtraGroup.findUnique({
    where: { id: extraGroupId, deletedAt: null },
  });

  if (!group) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Grup extra tidak ditemukan."
    );
  }
  console.log({ name, extraGroupId });

  const existingOption = await prisma.productExtraOption.findUnique({
    where: {
      extraGroupId_name: {
        extraGroupId,
        name,
      },
    },
  });
  console.log("existingOption", existingOption);
  if (existingOption) {
    if (existingOption.deletedAt !== null) {
      return prisma.productExtraOption.update({
        where: { id: existingOption.id },
        data: { deletedAt: null },
      });
    }
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      `Opsi extra dengan nama '${name}' sudah ada di grup ini.`
    );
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
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      `Opsi extra tidak ditemukan.`
    );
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
      return new AppError(
        ERROR_CODE.NOT_FOUND.code,
        `Opsi extra tidak ditemukan.`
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
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Opsi extra tidak ditemukan."
    );
  }

  return prisma.productExtraOption.update({
    where: { id: optionId },
    data: { deletedAt: new Date() },
  });
};
