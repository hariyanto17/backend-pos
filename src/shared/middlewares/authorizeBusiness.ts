import { Role } from "@prisma/client";
import { Request, Response, NextFunction } from "express";

export const authorizeBusiness =
  (...allowedRoles: Role[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        code: "UNAUTHORIZED",
        message: "Token tidak valid",
      });
    }

    // Cegah Global User masuk ke Business API
    if (req.user.scope !== "BUSINESS") {
      return res.status(403).json({
        code: "FORBIDDEN",
        message: "Akses business tidak diizinkan",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        code: "FORBIDDEN",
        message: "Role tidak memiliki izin",
      });
    }

    next();
  };
