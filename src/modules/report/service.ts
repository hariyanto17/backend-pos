import { Prisma } from "../../generated/prisma";
import { prisma } from "../../shared";

export const getDailySalesReport = async (companyId: string, date: Date) => {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const dailyTransactions = await prisma.transaction.findMany({
    where: {
      companyId,
      createdAt: {
        gte: startOfDay,
        lte: endOfDay,
      },
      paymentStatus: "SUCCESS",
      deletedAt: null,
    },
    select: {
      totalAmount: true,
    },
  });

  const totalRevenue = dailyTransactions.reduce(
    (sum, transaction) => sum.plus(transaction.totalAmount),
    new Prisma.Decimal(0)
  );

  const totalOrders = dailyTransactions.length;

  return {
    date: startOfDay.toISOString().split("T")[0],
    totalRevenue: totalRevenue.toNumber(),
    totalOrders,
  };
};

export const getBestSellingProducts = async (
  companyId: string,
  startDate: Date,
  endDate: Date
) => {
  const bestSellingProducts = await prisma.transactionItem.groupBy({
    by: ["productId"],
    where: {
      transaction: {
        companyId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
        paymentStatus: "SUCCESS",
        deletedAt: null,
      },
      deletedAt: null,
    },
    _sum: {
      quantity: true,
    },
    orderBy: {
      _sum: {
        quantity: "desc",
      },
    },
  });

  // Ambil detail produk
  const productIds = bestSellingProducts.map((p) => p.productId);
  const products = await prisma.product.findMany({
    where: {
      id: {
        in: productIds,
      },
    },
    select: {
      id: true,
      name: true,
    },
  });

  return bestSellingProducts.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return {
      productId: item.productId,
      productName: product ? product.name : "Produk Tidak Dikenal",
      totalQuantitySold: item._sum.quantity,
    };
  });
};

export const getRawMaterialUsageReport = async (
  companyId: string,
  startDate: Date,
  endDate: Date
) => {
  const transactionItems = await prisma.transactionItem.findMany({
    where: {
      transaction: {
        companyId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
        paymentStatus: "SUCCESS",
      },
      deletedAt: null,
    },
    include: {
      product: {
        include: {
          recipes: {
            include: {
              rawMaterial: true,
            },
          },
        },
      },
    },
  });

  const usageMap = new Map<
    string,
    { name: string; totalQuantityUsed: number }
  >();

  for (const item of transactionItems) {
    if (item.product?.recipes) {
      for (const recipe of item.product.recipes) {
        const rawMaterialId = recipe.rawMaterial.id;
        const totalUsed = recipe.quantity.times(item.quantity).toNumber();

        if (usageMap.has(rawMaterialId)) {
          const current = usageMap.get(rawMaterialId)!;
          current.totalQuantityUsed += totalUsed;
        } else {
          usageMap.set(rawMaterialId, {
            name: recipe.rawMaterial.name,
            totalQuantityUsed: totalUsed,
          });
        }
      }
    }
  }

  return Array.from(usageMap.values());
};

export const getMonthlySalesReport = async (
  companyId: string,
  year: number
) => {
  const monthlySalesMap = new Map<string, Prisma.Decimal>();
  for (let i = 1; i <= 12; i++) {
    const month = i.toString().padStart(2, "0");
    monthlySalesMap.set(`${year}-${month}`, new Prisma.Decimal(0));
  }

  const startOfYear = new Date(year, 0, 1);
  const endOfYear = new Date(year, 11, 31, 23, 59, 59, 999);

  const transactions = await prisma.transaction.findMany({
    where: {
      companyId,
      createdAt: {
        gte: startOfYear,
        lte: endOfYear,
      },
      paymentStatus: "SUCCESS",
      deletedAt: null,
    },
    select: {
      createdAt: true,
      totalAmount: true,
    },
  });

  transactions.forEach((tx) => {
    const monthStr = tx.createdAt.toISOString().substring(0, 7);
    if (monthlySalesMap.has(monthStr)) {
      monthlySalesMap.set(
        monthStr,
        monthlySalesMap.get(monthStr)!.plus(tx.totalAmount)
      );
    }
  });

  return Array.from(monthlySalesMap.entries()).map(([month, totalRevenue]) => ({
    month,
    totalRevenue: totalRevenue.toNumber(),
  }));
};

export const getAnnualSalesReport = async (companyId: string) => {
  const annualSalesMap = new Map<string, Prisma.Decimal>();

  const transactions = await prisma.transaction.findMany({
    where: {
      companyId,
      paymentStatus: "SUCCESS",
      deletedAt: null,
    },
    select: {
      createdAt: true,
      totalAmount: true,
    },
  });

  transactions.forEach((tx) => {
    const year = tx.createdAt.getFullYear().toString();
    const currentRevenue = annualSalesMap.get(year) || new Prisma.Decimal(0);
    annualSalesMap.set(year, currentRevenue.plus(tx.totalAmount));
  });

  return Array.from(annualSalesMap.entries()).map(([year, totalRevenue]) => ({
    year,
    totalRevenue: totalRevenue.toNumber(),
  }));
};
