import { NextFunction, Request, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  createProductExtraGroup,
  deleteProductExtraGroup,
  getProductExtraGroups,
  linkExtraGroupToProduct,
  unlinkExtraGroupFromProduct,
  updateProductExtraGroup,
} from "./services";

export const handleCreateProductExtraGroup = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { name } = request.body;
  const resault = await createProductExtraGroup(companyId, name);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(
    response,
    resault,
    "berhasil membuat tambahan produk"
  );
};

export const handleGetProductExtraGroups = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  console.log("companyId controller", companyId);
  const resault = await getProductExtraGroups(companyId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil mendapatkan tambahan produk");
};

export const handleUpdateProductExtraGroup = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { extraGroupId } = request.params;
  const { name } = request.body;
  const resault = await updateProductExtraGroup(companyId, extraGroupId, name);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil memperbarui tambahan produk");
};

export const handleDeleteProductExtraGroup = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { extraGroupId } = request.params;
  const resault = await deleteProductExtraGroup(companyId, extraGroupId);
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil menghapus tambahan produk");
};

export const handleLinkExtraGroupToProduct = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { extraGroupId, productId } = request.body;
  const resault = await linkExtraGroupToProduct(
    companyId,
    productId,
    extraGroupId
  );
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil menghapus tambahan produk");
};

export const handleUnlinkExtraGroupFromProduct = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { extraGroupId, productId } = request.params;
  const resault = await unlinkExtraGroupFromProduct(
    companyId,
    productId,
    extraGroupId
  );
  if (resault instanceof AppError) {
    next(resault);
    return;
  }
  responseHandler.ok(response, resault, "berhasil menghapus tambahan produk");
};
