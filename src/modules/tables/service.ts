import { prisma } from "../../shared";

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
    throw new Error("Nomor meja sudah ada di perusahaan ini.");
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
    throw new Error("Meja tidak ditemukan atau sudah dihapus.");
  }

  return table;
};
