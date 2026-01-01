import { PrismaClient } from "@prisma/client";

const prismaMap = new Map<string, PrismaClient>();

export const getTenantPrisma = (databaseUrl: string): PrismaClient => {
  let prisma = prismaMap.get(databaseUrl);

  if (!prisma) {
    prisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl },
      },
    });

    prismaMap.set(databaseUrl, prisma);

    if (process.env.NODE_ENV !== "production") {
      console.log(`[Prisma] Connected to tenant DB: ${databaseUrl}`);
    }
  }

  return prisma;
};

// Graceful shutdown (IMPORTANT)
const shutdown = async () => {
  for (const prisma of prismaMap.values()) {
    await prisma.$disconnect();
  }
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
