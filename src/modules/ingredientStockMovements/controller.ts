import { Response, NextFunction } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  createStockMovementService,
  getStockMovementsService,
} from "./service";
import { StockMovementRequest, BusinessRequest } from "./interface";

export const getStockMovements = async (
  req: BusinessRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await getStockMovementsService(
    req.prisma,
    req.user.companyId,
    req.query
  );

  if (result instanceof AppError) return next(result);

  responseHandler.ok(res, result);
};

export const createStockMovement = async (
  req: StockMovementRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await createStockMovementService(
    req.prisma,
    req.user.companyId,
    req.body,
    req.user.id
  );

  if (result instanceof AppError) return next(result);

  responseHandler.created(res, result, "Pergerakan stok berhasil dicatat");
};
