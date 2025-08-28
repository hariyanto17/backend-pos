import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWTPayload } from "../../utils";
import { envConfig } from "../../config";
import { UserRole } from "../../generated/prisma";

declare global {
  namespace Express {
    interface Request {
      user: JWTPayload;
    }
  }
}

export const authenticate =
  (...roles: UserRole[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      const response = {
        code: "UNAUTHORIZED",
        message: "Akses ditolak. Token tidak ditemukan.",
      };
      return res.status(401).json(response);
    }

    const decoded = jwt.verify(token, envConfig.jwt.accessToken) as JWTPayload;
    if (!decoded) {
      const response = { code: "FORBIDDEN", message: "Token tidak valid." };
      return res.status(403).json(response);
    }

    if (!roles.includes(decoded.company.role)) {
      return res
        .status(403)
        .json({ code: "FORBIDDEN", message: "Anda tidak memiliki izin." });
    }
    req.user = decoded as JWTPayload;
    next();
  };
