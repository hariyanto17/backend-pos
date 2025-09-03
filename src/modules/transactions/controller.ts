import { NextFunction, Request, Response } from "express";
import { AppError, ERROR_CODE, responseHandler } from "../../utils";
import {
  addItemsToTransaction,
  createTransaction,
  getAllTransactions,
  getTransactionById,
  updateOrderStatus,
} from "./service";
import { OrderStatus, TransactionType } from "../../generated/prisma";

export const handleCreateTransaction = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { products, paymentMethodType, customerName, tableId } = request.body;
  const user = request.user;

  if (!user || !user.company.role) {
    next(
      new AppError(
        ERROR_CODE.UNAUTHORIZED.code,
        "User tidak terautentikasi atau tidak terkait dengan perusahaan."
      )
    );
    return;
  }
  const { userId, company } = user;
  const { companyId } = company;

  const resault = await createTransaction(
    companyId,
    userId,
    products,
    paymentMethodType,
    customerName,
    tableId
  );

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault, "berhasil membuat transaksi");
};

export const handleAddItemsToTransaction = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { products, transactionId } = request.body;
  const { companyId } = request.user.company;
  const resault = await addItemsToTransaction(
    transactionId,
    companyId,
    products
  );

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.created(response, resault, "berhasil membuat transaksi");
};

export const handleGetAllTransactions = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { companyId } = request.user.company;
  const { paymentMethodType, customerName, transactionType } = request.query;
  const resault = await getAllTransactions(
    companyId,
    paymentMethodType as string,
    customerName as string,
    transactionType as TransactionType
  );

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil mendapatkan transaksi");
};

export const handleGetTransactionById = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { id } = request.params;
  const { companyId } = request.user.company;
  const resault = await getTransactionById(id, companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil mendapatkan mendapatkan");
};

export const handleUpdateOrderStatus = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const { id } = request.params;
  const { status } = request.body;
  const { companyId } = request.user.company;
  const resault = await updateOrderStatus(id, status as OrderStatus, companyId);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "berhasil mendapatkan mendapatkan");
};
