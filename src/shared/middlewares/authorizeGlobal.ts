import { Request, Response, NextFunction } from "express";

type GlobalRole = "SUPER_ADMIN" | "ADMIN_IT" | "SUPPORT";

export const authorizeGlobal =
  (...allowedRoles: GlobalRole[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        code: "UNAUTHORIZED",
        message: "Token tidak valid",
      });
    }

    if (req.user.scope !== "GLOBAL") {
      return res.status(403).json({
        code: "FORBIDDEN",
        message: "Akses global tidak diizinkan",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        code: "FORBIDDEN",
        message: "Role global tidak memiliki izin",
      });
    }

    next();
  };
