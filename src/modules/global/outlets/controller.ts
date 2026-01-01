import { NextFunction, Request, Response } from "express";
import { getTenantPrisma } from "../../../shared";
import { AppError, ERROR_CODE, responseHandler } from "../../../utils";
import { getCompanyById } from "../../company/service";
import {
  getOutletDetailService,
  getOutletsService,
} from "../../outlets/service";

export const getCompanyOutlets = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { companyId } = req.params;

  const company = await getCompanyById(companyId);
  if (!company) {
    return next(
      new AppError(ERROR_CODE.NOT_FOUND.code, "Company tidak ditemukan")
    );
  }

  const tenantPrisma = getTenantPrisma(company.databaseUrl);

  const result = await getOutletsService(tenantPrisma, companyId);

  responseHandler.ok(res, result);
};

export const getOutletDetailGlobal = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { companyId, outletId } = req.params;

  const company = await getCompanyById(companyId);

  if (!company) {
    return next(
      new AppError(ERROR_CODE.NOT_FOUND.code, "Company tidak ditemukan")
    );
  }

  const tenantPrisma = getTenantPrisma(company.databaseUrl);

  const outlet = await getOutletDetailService(
    tenantPrisma,
    outletId,
    companyId
  );

  if (!outlet) {
    return next(
      new AppError(ERROR_CODE.NOT_FOUND.code, "Outlet tidak ditemukan")
    );
  }

  responseHandler.ok(res, outlet);
};
