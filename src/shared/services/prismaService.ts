import { Prisma, PrismaClient } from "../../generated/prisma";

const prismaClient = new PrismaClient();

export const prisma = prismaClient.$extends({});
