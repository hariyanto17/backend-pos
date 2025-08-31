import { UserRole } from "../../generated/prisma";
import { prisma } from "../../shared";
import { AppError, ERROR_CODE, hashPassword } from "../../utils";
import { RegisterRequest } from "./interface";

interface Employe {
  userId: string;
  companyId: string;
}

interface UpdateRole extends Employe {
  role: UserRole;
}

export const registerEmployee = async (
  body: RegisterRequest["body"],
  companyId: string
) => {
  const { email, password, name, role } = body;
  let user = await prisma.user.findFirst({
    where: { email },
  });
  console.log("user", user, companyId);

  if (!user) {
    const hashedPassword = await hashPassword(password);
    user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });
  }

  const existingCompanyUser = await prisma.companyUser.findUnique({
    where: {
      userId_companyId: {
        userId: user.id,
        companyId,
      },
    },
  });

  console.log("existingCompanyUser", existingCompanyUser);

  if (existingCompanyUser) {
    return new AppError(
      ERROR_CODE.CONFLICT.code,
      "Pengguna ini sudah terdaftar di perusahaan ini."
    );
  }

  const newCompanyUser = await prisma.companyUser.create({
    data: {
      userId: user.id,
      companyId,
      role,
    },
  });

  return newCompanyUser;
};

export const getUsersInCompany = async (companyId: string) => {
  return prisma.companyUser.findMany({
    where: { companyId },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const updateUserRole = async ({
  companyId,
  role,
  userId,
}: UpdateRole) => {
  const companyUser = await prisma.companyUser.update({
    where: {
      userId_companyId: {
        userId,
        companyId,
      },
    },
    data: { role },
  });

  return companyUser;
};

export const deleteEmployee = async ({ companyId, userId }: Employe) => {
  const companyUser = await prisma.companyUser.delete({
    where: {
      userId_companyId: {
        userId,
        companyId,
      },
    },
  });

  return companyUser;
};
