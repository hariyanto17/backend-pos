import { PrismaClient, Role } from "@prisma/client";
import { AppError, ERROR_CODE, hashPassword } from "../../utils";
import { RegisterRequest } from "./interface";

export const createUserService = async (
  prisma: PrismaClient,
  body: RegisterRequest["body"],
  outletId: string,
  companyId: string
) => {
  const { email, password, name, role } = body;
  const exists = await prisma.user.findUnique({
    where: {
      companyId_email: {
        companyId,
        email,
      },
    },
  });

  if (exists) {
    return new AppError(
      ERROR_CODE.CONFLICT.code,
      "Pengguna dengan email ini sudah ada."
    );
  }

  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role,
      companyId,
      outletId,
    },
  });

  return { id: user.id, name: user.name, email: user.email, role: user.role };
};

export const getUsers = (prisma: PrismaClient, outletId: string) => {
  return prisma.user.findMany({
    where: { outletId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });
};

export const updateUserStatus = (
  prisma: PrismaClient,
  userId: string,
  isActive: boolean
) => {
  return prisma.user.update({
    where: { id: userId },
    data: { isActive },
  });
};

export const updateUserRole = (
  prisma: PrismaClient,
  userId: string,
  role: Role
) => {
  return prisma.user.update({
    where: { id: userId },
    data: { role },
  });
};
