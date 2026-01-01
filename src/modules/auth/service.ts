import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { envConfig } from "../../config";
import { getTenantPrisma, metaPrisma } from "../../shared";
import { AppError, ERROR_CODE, RefreshTokenPayload } from "../../utils";
import { generateAccessToken, generateRefreshToken } from "./token";

/**
 * ===============================
 * GLOBAL LOGIN
 * ===============================
 */
export const loginGlobal = async (email: string, password: string) => {
  const user = await metaPrisma.globalUser.findUnique({
    where: { email },
  });

  if (!user) return null;

  if (!user.isActive) {
    return new AppError(ERROR_CODE.FORBIDDEN.code, "User tidak aktif");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return new AppError(ERROR_CODE.UNAUTHORIZED.code, "Password salah");
  }

  const accessToken = generateAccessToken({
    userId: user.id,
    role: user.role,
    scope: "GLOBAL",
  });

  const refreshToken = generateRefreshToken({
    userId: user.id,
    scope: "GLOBAL",
  });

  await metaPrisma.globalSession.create({
    data: {
      userId: user.id,
      refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      scope: "GLOBAL",
    },
    accessToken,
    refreshToken,
  };
};

/**
 * ===============================
 * BUSINESS LOGIN
 * ===============================
 */
export const loginBusiness = async (
  email: string,
  password: string,
  companyCode: string
) => {
  const company = await metaPrisma.company.findUnique({
    where: { code: companyCode },
  });

  if (!company) {
    return new AppError(ERROR_CODE.NOT_FOUND.code, "Company tidak ditemukan");
  }

  const prisma = getTenantPrisma(company.databaseUrl);

  const user = await prisma.user.findFirst({
    where: { email },
    include: { outlet: true },
  });

  if (!user) {
    return new AppError(ERROR_CODE.UNAUTHORIZED.code, "User tidak ditemukan");
  }

  if (!user.isActive) {
    return new AppError(ERROR_CODE.FORBIDDEN.code, "User tidak aktif");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return new AppError(ERROR_CODE.UNAUTHORIZED.code, "Password salah");
  }

  const accessToken = generateAccessToken({
    userId: user.id,
    role: user.role,
    scope: "BUSINESS",
    companyId: company.id,
    outletId: user.outletId,
  });

  const refreshToken = generateRefreshToken({
    userId: user.id,
    scope: "BUSINESS",
    companyId: company.id,
  });

  await prisma.session.create({
    data: {
      userId: user.id,
      refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      scope: "BUSINESS",
      companyId: company.id,
      outletId: user.outletId,
    },
    accessToken,
    refreshToken,
  };
};

export const refreshAccessTokenHybrid = async (refreshToken: string) => {
  let payload: RefreshTokenPayload;

  try {
    payload = jwt.verify(
      refreshToken,
      envConfig.jwt.refreshToken
    ) as RefreshTokenPayload;
  } catch {
    return new AppError(
      ERROR_CODE.UNAUTHORIZED.code,
      "Refresh token tidak valid"
    );
  }

  /**
   * ===============================
   * GLOBAL USER
   * ===============================
   */
  if (payload.scope === "GLOBAL") {
    const session = await metaPrisma.globalSession.findUnique({
      where: { refreshToken },
      include: { user: true },
    });

    if (!session) {
      return new AppError(
        ERROR_CODE.UNAUTHORIZED.code,
        "Session global tidak ditemukan"
      );
    }

    if (session.expiresAt < new Date()) {
      return new AppError(
        ERROR_CODE.UNAUTHORIZED.code,
        "Session global kadaluarsa"
      );
    }

    if (!session.user.isActive) {
      return new AppError(ERROR_CODE.FORBIDDEN.code, "User tidak aktif");
    }

    const newAccessToken = generateAccessToken({
      userId: session.user.id,
      role: session.user.role,
      scope: "GLOBAL",
    });

    const newRefreshToken = generateRefreshToken({
      userId: session.user.id,
      scope: "GLOBAL",
    });

    await metaPrisma.globalSession.update({
      where: { refreshToken },
      data: {
        refreshToken: newRefreshToken,
        expiresAt: new Date(
          Date.now() +
            Number(envConfig.jwt.refreshTokenExpired) * 24 * 60 * 60 * 1000
        ),
      },
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  /**
   * ===============================
   * BUSINESS USER
   * ===============================
   */
  if (payload.scope === "BUSINESS") {
    if (!payload.companyId) {
      return new AppError(
        ERROR_CODE.BAD_REQUEST.code,
        "companyId tidak ditemukan di token"
      );
    }

    const company = await metaPrisma.company.findUnique({
      where: { id: payload.companyId },
    });

    if (!company) {
      return new AppError(ERROR_CODE.NOT_FOUND.code, "Company tidak ditemukan");
    }

    const prisma = getTenantPrisma(company.databaseUrl);

    const session = await prisma.session.findUnique({
      where: { refreshToken },
      include: { user: true },
    });

    if (!session) {
      return new AppError(
        ERROR_CODE.UNAUTHORIZED.code,
        "Session tidak ditemukan"
      );
    }

    if (session.expiresAt < new Date()) {
      return new AppError(ERROR_CODE.UNAUTHORIZED.code, "Session kadaluarsa");
    }

    if (!session.user.isActive) {
      return new AppError(ERROR_CODE.FORBIDDEN.code, "User tidak aktif");
    }

    const newAccessToken = generateAccessToken({
      userId: session.user.id,
      role: session.user.role,
      scope: "BUSINESS",
      companyId: company.id,
      outletId: session.user.outletId,
    });

    const newRefreshToken = generateRefreshToken({
      userId: session.user.id,
      scope: "BUSINESS",
      companyId: company.id,
    });

    await prisma.session.update({
      where: { refreshToken },
      data: {
        refreshToken: newRefreshToken,
        expiresAt: new Date(
          Date.now() +
            Number(envConfig.jwt.refreshTokenExpired) * 24 * 60 * 60 * 1000
        ),
      },
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  return new AppError(ERROR_CODE.UNAUTHORIZED.code, "Scope tidak valid");
};

export const logoutUser = async (refreshToken: string) => {
  let payload: RefreshTokenPayload;

  try {
    payload = jwt.verify(
      refreshToken,
      envConfig.jwt.refreshToken
    ) as RefreshTokenPayload;
  } catch {
    // logout harus idempotent
    return null;
  }

  /**
   * ===============================
   * GLOBAL USER
   * ===============================
   */
  if (payload.scope === "GLOBAL") {
    await metaPrisma.globalSession.deleteMany({
      where: { refreshToken },
    });

    return null;
  }

  /**
   * ===============================
   * BUSINESS USER
   * ===============================
   */
  if (payload.scope === "BUSINESS") {
    if (!payload.companyId) {
      return null;
    }

    const company = await metaPrisma.company.findUnique({
      where: { id: payload.companyId },
    });

    if (!company) {
      return null;
    }

    const prisma = getTenantPrisma(company.databaseUrl);

    await prisma.session.deleteMany({
      where: { refreshToken },
    });

    return null;
  }

  return null;
};
