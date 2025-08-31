import { prisma } from "../../shared";
import { AppError, ERROR_CODE } from "../../utils";

export const createNewTable = async (number: string, companyId: string) => {
  const existingTable = await prisma.table.findUnique({
    where: {
      companyId_number: {
        companyId,
        number,
      },
    },
  });

  if (existingTable) {
    return new AppError(
      ERROR_CODE.CONFLICT.code,
      "Nomor meja sudah ada di perusahaan ini."
    );
  }

  return prisma.table.create({
    data: {
      number,
      companyId,
      token: `${companyId}-${number}`,
    },
  });
};

export const getAllTables = async (companyId: string) => {
  const tables = await prisma.table.findMany({
    where: {
      companyId: companyId,
      deletedAt: null,
    },
  });

  return tables;
};

export const getTableById = async (companyId: string, tableId: string) => {
  const table = await prisma.table.findUnique({
    where: {
      id: tableId,
      companyId: companyId,
      deletedAt: null,
    },
    include: {
      transactions: {
        where: {
          paymentStatus: {
            notIn: ["SUCCESS", "FAILED", "EXPIRED"],
          },
        },
      },
    },
  });

  if (!table) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Meja tidak ditemukan atau sudah dihapus."
    );
  }

  return table;
};

export const updateTable = async (
  companyId: string,
  tableId: string,
  number?: string
) => {
  const existingTable = await prisma.table.findUnique({
    where: {
      id: tableId,
      companyId: companyId,
      deletedAt: null,
    },
  });

  console.log("existingTable", existingTable);

  if (!existingTable) {
    return new AppError(
      ERROR_CODE.NOT_FOUND.code,
      "Meja tidak ditemukan atau sudah dihapus."
    );
  }

  if (number && number !== existingTable.number) {
    const tableWithNewNumber = await prisma.table.findUnique({
      where: {
        companyId_number: {
          companyId,
          number: number,
        },
        deletedAt: null,
      },
    });

    if (tableWithNewNumber) {
      return new AppError(
        ERROR_CODE.CONFLICT.code,
        `Nomor meja '${number}' sudah digunakan di perusahaan ini.`
      );
    }
  }

  const updatedTable = await prisma.table.update({
    where: { id: tableId },
    data: {
      number: number,
    },
  });

  return updatedTable;
};

export const deleteTable = (companyId: string, tableId: string) => {
  return prisma.table.update({
    where: { id: tableId, companyId },
    data: {
      deletedAt: new Date(),
    },
  });
};
