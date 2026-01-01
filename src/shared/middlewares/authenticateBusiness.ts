import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AppError, BusinessJWTPayload, ERROR_CODE } from "../../utils";
import { envConfig } from "../../config";
import { metaPrisma } from "../services/prisma/meta";
import { getTenantPrisma } from "../services/prisma/tenant";

export const authenticateBusiness = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return next(
      new AppError(ERROR_CODE.UNAUTHORIZED.code, "Token tidak ditemukan")
    );
  }

  let payload: BusinessJWTPayload;

  try {
    payload = jwt.verify(
      token,
      envConfig.jwt.accessToken
    ) as BusinessJWTPayload;
  } catch {
    return next(
      new AppError(ERROR_CODE.UNAUTHORIZED.code, "Token tidak valid")
    );
  }

  if (payload.type !== "BUSINESS") {
    return next(
      new AppError(ERROR_CODE.FORBIDDEN.code, "Token bukan business token")
    );
  }

  // 🔎 Resolve company → databaseUrl
  const company = await metaPrisma.company.findUnique({
    where: { id: payload.companyId },
  });

  if (!company || !company.isActive) {
    return next(new AppError(ERROR_CODE.FORBIDDEN.code, "Company tidak aktif"));
  }

  // 🔗 Inject tenant prisma
  const tenantPrisma = getTenantPrisma(company.databaseUrl);

  req.prisma = tenantPrisma;
  req.user = {
    sub: payload.sub,
    role: payload.role,
    companyId: payload.companyId,
    outletId: payload.outletId,
    scope: "BUSINESS",
  };

  next();
};
