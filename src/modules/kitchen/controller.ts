import { Request, Response, NextFunction } from "express";
import { AppError, responseHandler } from "../../utils";
import {
  createKitchen,
  getAllKitchens,
  getKitchenById,
  softDeleteKitchen,
  updateKitchen,
} from "./service";

export const handleCreateKitchen = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { name } = request.body;
  const { companyId } = request.user.company;
  const resault = await createKitchen({ name, companyId });

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault, "berhasil membuat dapur");
};

export const handleGetKitchens = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await getAllKitchens(companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil mendapatkan daftar dapur");
};

export const handleGetKitchenById = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { kitchenId } = request.params;
  const { companyId } = request.user.company;
  const resault = await getKitchenById(kitchenId, companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil mendapatkan daftar dapur");
};

export const handleUpdateKitchen = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { kitchenId } = request.params;
  const { name } = request.body;
  const { companyId } = request.user.company;
  const resault = await updateKitchen(kitchenId, { name, companyId });

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil memperbarui dapur");
};

export const handleDeleteKitchen = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { kitchenId } = request.params;
  const { companyId } = request.user.company;
  const resault = await softDeleteKitchen(kitchenId, companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil menghapus dapur");
};
