import { NextFunction, Request, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  getKitchensForProduct,
  getProductsForKitchen,
  linkProductToKitchen,
  unlinkProductFromKitchen,
} from "./service";

export const handleLinkProductToKitchen = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { productId, kitchenId } = request.params;
  const { companyId } = request.user.company;
  const resault = await linkProductToKitchen(companyId, productId, kitchenId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(
    response,
    resault,
    "berhasil menghubungkan produk dengan dapur"
  );
};

export const handleUnlinkProductFromKitchen = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { productId, kitchenId } = request.params;
  const { companyId } = request.user.company;
  const resault = await unlinkProductFromKitchen(productId, kitchenId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(
    response,
    resault,
    "berhasil menghubungkan produk dengan dapur"
  );
};

export const handleGetKitchensForProduct = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { productId } = request.params;
  const { companyId } = request.user.company;
  const resault = await getKitchensForProduct(companyId, productId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(
    response,
    resault,
    "berhasil mendapatkan daftar dapur untuk produk"
  );
};

export const handleGetProductsForKitchen = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { kitchenId } = request.params;
  const { companyId } = request.user.company;
  const resault = await getProductsForKitchen(companyId, kitchenId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(
    response,
    resault,
    "berhasil mendapatkan daftar dapur untuk produk"
  );
};
