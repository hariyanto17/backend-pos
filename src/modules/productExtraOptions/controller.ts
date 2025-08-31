import { NextFunction, Request, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import { Prisma } from "../../generated/prisma";
import {
  createProductExtraOption,
  deleteProductExtraOption,
  updateProductExtraOption,
} from "./service";

export const handleCreateProductExtraOption = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { name, priceAdjustment } = request.body;
  const { extraGroupId } = request.params;
  const resault = await createProductExtraOption(
    extraGroupId,
    name,
    new Prisma.Decimal(priceAdjustment)
  );

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault, "berhasil membuat produk");
};

export const handleUpdateProductExtraOption = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { optionId } = request.params;
  const { name, priceAdjustment } = request.body;
  const resault = await updateProductExtraOption(
    optionId,
    name,
    priceAdjustment !== undefined
      ? new Prisma.Decimal(priceAdjustment)
      : undefined
  );
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "memperbarui produk");
};

export const handleDeleteProductExtraOption = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { optionId } = request.params;
  const resault = await deleteProductExtraOption(optionId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil menhapus data produk option");
};
