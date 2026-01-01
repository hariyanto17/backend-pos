import { metaPrisma } from "../services/prisma/meta";
import { NextFunction, Request, Response } from "express";
import { getTenantPrisma } from "../services/prisma/tenant";

export const tenantResolver = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        code: "UNAUTHORIZED",
        message: "User belum terautentikasi",
      });
    }

    let companyId: string | undefined;

    /**
     * ===============================
     * GLOBAL USER (ADMIN IT)
     * ===============================
     */
    if (req.user.scope === "GLOBAL") {
      companyId =
        (req.params.companyId as string) ||
        (req.query.companyId as string) ||
        (req.headers["x-company-id"] as string);

      if (!companyId) {
        return res.status(400).json({
          code: "COMPANY_ID_REQUIRED",
          message: "companyId wajib untuk global user",
        });
      }
    }

    /**
     * ===============================
     * BUSINESS USER
     * ===============================
     */
    if (req.user.scope === "BUSINESS") {
      companyId = req.user.companyId;
    }

    if (!companyId) {
      return res.status(400).json({
        code: "TENANT_NOT_RESOLVED",
        message: "Tenant tidak dapat ditentukan",
      });
    }

    /**
     * ===============================
     * RESOLVE COMPANY (META DB)
     * ===============================
     */
    const company = await metaPrisma.company.findUnique({
      where: { id: companyId },
    });

    if (!company) {
      return res.status(404).json({
        code: "COMPANY_NOT_FOUND",
        message: "Company tidak ditemukan",
      });
    }

    /**
     * ===============================
     * RESOLVE BUSINESS DB
     * ===============================
     */
    req.prisma = getTenantPrisma(company.databaseUrl);
    req.company = company;

    next();
  } catch (err) {
    console.error("Tenant Resolver Error:", err);
    return res.status(500).json({
      code: "TENANT_RESOLVER_ERROR",
      message: "Gagal resolve tenant",
    });
  }
};
