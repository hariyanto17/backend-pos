import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { envConfig } from "../../config";
import { UserRole } from "../../generated/prisma";
import { prisma } from "../../shared";
import { AppError, ERROR_CODE, hashPassword } from "../../utils";
import { userDataDto } from "./dto";
import { LoginRequest, RegisterRequest } from "./interface";
import { generateAccessToken, generateRefreshToken } from "./token";

export const registerUser = async (user: RegisterRequest["body"]) => {
  const { email, companyName, name } = user;
  const existingUser = await prisma.user.findUnique({
    where: { email: email, deletedAt: null },
  });

  if (existingUser) {
    return new AppError(ERROR_CODE.CONFLICT.code, "Email sudah di gunakan");
  }

  const password = await hashPassword(user.password);
  const result = await prisma.$transaction(async (tx) => {
    const newCompany = await tx.company.create({
      data: {
        name: companyName,
      },
    });

    const newUser = await tx.user.create({
      data: {
        name,
        email,
        password,
      },
    });

    await tx.companyUser.create({
      data: {
        userId: newUser.id,
        companyId: newCompany.id,
        role: UserRole.OWNER,
      },
    });

    return { newUser: { ...newUser, password: undefined }, newCompany };
  });

  return result;
};

export const loginUser = async ({ email, password }: LoginRequest["body"]) => {
  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      CompanyUsers: {
        select: {
          role: true,
          company: {
            select: { id: true, name: true, isPro: true },
          },
        },
      },
    },
  });

  if (!user) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "user tidak ditemukan");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return new AppError(ERROR_CODE.UNAUTHORIZED.code, "password salah");
  }

  const payload = userDataDto(user);

  const accessToken = generateAccessToken(payload);

  const refreshToken = generateRefreshToken(
    payload,
    envConfig.jwt.refreshTokenExpired
  );

  const expiryDate = new Date(Date.now() + 1000 * 60 * 60 * 24);
  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: expiryDate,
    },
  });

  return {
    user: payload,
    accessToken,
    refreshToken,
  };
};

export const refreshAccessToken = async (refreshToken: string) => {
  const storedToken = await prisma.refreshToken.findUnique({
    where: { token: refreshToken },
    include: {
      user: {
        include: {
          CompanyUsers: {
            include: {
              company: true,
            },
          },
        },
      },
    },
  });

  if (!storedToken) {
    return new AppError(
      ERROR_CODE.UNAUTHORIZED.code,
      "Refresh token tidak ditemukan"
    );
  }

  if (new Date() > storedToken.expiresAt) {
    await prisma.refreshToken.delete({ where: { id: storedToken.id } });
    return new AppError(
      ERROR_CODE.UNAUTHORIZED.code,
      "Refresh token sudah kedaluwarsa"
    );
  }

  const newAccessTokenPayload = {
    userId: storedToken.user.id,
    email: storedToken.user.email,
    roles: storedToken.user.CompanyUsers.map((cu) => ({
      companyId: cu.company.id,
      role: cu.role,
      isPro: cu.company.isPro,
    })),
  };

  const newAccessToken = jwt.sign(
    newAccessTokenPayload,
    process.env.JWT_SECRET as string,
    {
      expiresIn: envConfig.jwt.refreshTokenExpired as any,
    }
  );

  return { newAccessToken };
};

export const me = async (userId?: string) => {
  if (!userId) {
    return new AppError(ERROR_CODE.UNAUTHORIZED.code, "User belum Login");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId, deletedAt: null },
    include: {
      CompanyUsers: {
        select: {
          role: true,
          company: {
            select: { id: true, name: true, isPro: true },
          },
        },
      },
    },
  });

  if (!user) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "User tidak di temukan");
  }
  const payload = userDataDto(user);

  return payload;
};
