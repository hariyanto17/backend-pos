import { NextFunction, Request, Response } from "express";
import { ProductService } from "./service";
import { AppError, responseHandler } from "../../utils";

export const createProduct = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await ProductService.createProduct(request.body, companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault, "berhasil membuat produk");
};

export const getProducts = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await ProductService.getProducts(companyId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil membuat produk");
};

export const getProductById = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { productId } = request.params;
  const resault = await ProductService.getProductById(companyId, productId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil mengambil data produk");
};

export const updateProduct = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { productId } = request.params;
  const resault = await ProductService.updateProduct(
    companyId,
    productId,
    request.body
  );
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil memperbarui data produk");
};

export const deleteProduct = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { productId } = request.params;
  const resault = await ProductService.deleteProduct(companyId, productId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil menghapus data produk");
};
