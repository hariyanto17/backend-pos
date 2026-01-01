import { NextFunction, Request, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import { createTransactionService, voidTransactionService } from "./service";

export const checkout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { outletId } = req.user.outletId;
  const companyId = req.company?.id;

  const result = await createTransactionService(req.prisma, {
    ...req.body,
    outletId,
    companyId,
  });

  if (result instanceof AppError) return next(result);

  responseHandler.created(res, result, "Checkout berhasil");
};

export const voidTransaction = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { transactionId } = req.params;

  const result = await voidTransactionService(req.prisma, transactionId);

  responseHandler.ok(res, result, "Transaksi berhasil dibatalkan");
};
