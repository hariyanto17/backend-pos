import { NextFunction, Request, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import { createNewTable, getAllTables, getTableById } from "./service";

export const handleCreateTable = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await createNewTable(request.body.number, companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault, "berhasil membuat nomor meja");
};

export const handleGetAllTable = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const resault = await getAllTables(companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil mendapatkan list meja");
};

export const handleGetTableById = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { tableId } = request.params;
  const resault = await getTableById(companyId, tableId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil mendapatkan meja");
};
