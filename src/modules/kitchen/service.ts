import { prisma } from "../../shared";
import { AppError, ERROR_CODE } from "../../utils";

interface CreateKitchenPayload {
  name: string;
  companyId: string;
}

interface UpdateKitchenPayload {
  name: string;
  companyId: string;
}

export const createKitchen = async (payload: CreateKitchenPayload) => {
  const { name, companyId } = payload;
  const existingKitchen = await prisma.kitchen.findUnique({
    where: {
      companyId_name: {
        companyId,
        name,
      },
      deletedAt: null,
    },
  });

  if (existingKitchen) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Dapur dengan nama ini sudah ada."
    );
  }

  return await prisma.kitchen.create({
    data: {
      name,
      companyId,
    },
  });
};

export const updateKitchen = async (
  kitchenId: string,
  payload: UpdateKitchenPayload
) => {
  const { name, companyId } = payload;
  const existingKitchen = await prisma.kitchen.findUnique({
    where: {
      id: kitchenId,
      companyId,
      deletedAt: null,
    },
  });

  if (!existingKitchen) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Dapur tidak ditemukan.");
  }

  const nameExists = await prisma.kitchen.findUnique({
    where: {
      companyId_name: {
        companyId,
        name,
      },
      deletedAt: null,
    },
  });

  if (nameExists && nameExists.id !== kitchenId) {
    return new AppError(
      ERROR_CODE.BAD_REQUEST.code,
      "Dapur dengan nama ini sudah ada."
    );
  }

  return await prisma.kitchen.update({
    where: { id: kitchenId },
    data: { name },
  });
};

export const softDeleteKitchen = async (
  kitchenId: string,
  companyId: string
) => {
  const existingKitchen = await prisma.kitchen.findUnique({
    where: {
      id: kitchenId,
      companyId,
      deletedAt: null,
    },
  });

  if (!existingKitchen) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Dapur tidak ditemukan atau sudah dihapus."
    );
  }

  return await prisma.kitchen.update({
    where: { id: kitchenId },
    data: { deletedAt: new Date() },
  });
};

export const getAllKitchens = async (companyId: string) => {
  return await prisma.kitchen.findMany({
    where: {
      companyId,
      deletedAt: null,
    },
  });
};

export const getKitchenById = async (kitchenId: string, companyId: string) => {
  const kitchen = await prisma.kitchen.findUnique({
    where: {
      id: kitchenId,
      companyId,
      deletedAt: null,
    },
  });

  if (!kitchen) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Dapur tidak ditemukan.");
  }

  return kitchen;
};
