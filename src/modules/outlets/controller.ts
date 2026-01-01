import { NextFunction, Request, Response } from "express";
import { responseHandler, AppError } from "../../utils";
import {
  createOutletService,
  getOutletsService,
  getOutletDetailService,
  updateOutletService,
} from "./service";
import { CreateOutletRequest } from "./interface";

/**
 * GET /outlets
 * OWNER, MANAGER
 */
export const getOutlets = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { companyId } = req.user!;

  const result = await getOutletsService(req.prisma, companyId);
  responseHandler.ok(res, result);
};

/**
 * GET /outlets/:outletId
 * OWNER, MANAGER
 */
export const getOutletDetail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { companyId } = req.user!;
  const { outletId } = req.params;

  const result = await getOutletDetailService(req.prisma, companyId, outletId);

  if (!result) {
    return next(new AppError("NOT_FOUND", "Outlet tidak ditemukan"));
  }

  responseHandler.ok(res, result);
};

/**
 * POST /outlets
 * OWNER only
 */
export const createOutlet = async (
  req: CreateOutletRequest,
  res: Response,
  next: NextFunction
) => {
  const { companyId } = req.user!;
  const body = req.body;

  const result = await createOutletService(req.prisma, companyId, body);

  responseHandler.created(res, result, "Outlet berhasil dibuat");
};

/**
 * PATCH /outlets/:outletId
 * OWNER only
 */
export const updateOutlet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { companyId } = req.user!;
  const { outletId } = req.params;
  const body = req.body;

  const result = await updateOutletService(
    req.prisma,
    companyId,
    outletId,
    body
  );

  responseHandler.ok(res, result, "Outlet berhasil diperbarui");
};
