import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import {
  getStockByOutlet,
  adjustStock,
  getIngredientStockByWarehouse,
  adjustIngredientStock,
} from "./service";
import { AppError, responseHandler } from "../../utils";

export const listOutletStock = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const prisma: PrismaClient = req.prisma;
  const outletId = req.params.outletId;
  const resault = await getStockByOutlet(prisma, outletId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(res, resault);
};

export const updateOutletStock = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const prisma: PrismaClient = req.prisma;
  const { productId, quantity, type, reference } = req.body;
  const outletId = req.params.outletId;

  const resault = await adjustStock(
    prisma,
    outletId,
    productId,
    quantity,
    type,
    reference
  );

  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(res, resault, "Stock berhasil diperbarui");
};

export const listIngredientStock = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const prisma: PrismaClient = req.prisma;
  const warehouseId = req.params.warehouseId;

  const resault = await getIngredientStockByWarehouse(prisma, warehouseId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(res, resault);
};

export const updateIngredientStock = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const prisma: PrismaClient = req.prisma;
  const { ingredientId, quantity, type, reference } = req.body;
  const warehouseId = req.params.warehouseId;

  const resault = await adjustIngredientStock(
    prisma,
    warehouseId,
    ingredientId,
    quantity,
    type,
    reference
  );

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(res, resault, "Stock bahan berhasil diperbarui");
};
