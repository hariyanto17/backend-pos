import { NextFunction, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  createProductService,
  getProductListService,
  getProductDetailService,
  updateProductService,
  updateProductStatusService,
} from "./service";
import {
  BusinessRequest,
  CreateProductRequest,
  UpdateProductRequest,
} from "./interface";

export const createProduct = async (
  req: CreateProductRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await createProductService(
    req.prisma,
    req.user.companyId,
    req.body
  );

  if (result instanceof AppError) return next(result);

  responseHandler.created(res, result, "Produk berhasil dibuat");
};

export const getProductList = async (req: BusinessRequest, res: Response) => {
  const products = await getProductListService(req.prisma, req.query);

  responseHandler.ok(res, products);
};

export const getProductDetail = async (
  req: BusinessRequest,
  res: Response,
  next: NextFunction
) => {
  const product = await getProductDetailService(
    req.prisma,
    req.params.productId
  );

  if (!product) {
    return next(new AppError("NOT_FOUND", "Produk tidak ditemukan"));
  }

  responseHandler.ok(res, product);
};

export const updateProduct = async (
  req: UpdateProductRequest,
  res: Response,
  next: NextFunction
) => {
  const result = await updateProductService(
    req.prisma,
    req.params.productId,
    req.body
  );

  if (result instanceof AppError) return next(result);

  responseHandler.ok(res, result, "Produk berhasil diperbarui");
};

export const updateProductStatus = async (
  req: BusinessRequest,
  res: Response
) => {
  const product = await updateProductStatusService(
    req.prisma,
    req.params.productId,
    false
  );

  responseHandler.ok(res, product, "Produk berhasil dinonaktifkan");
};
