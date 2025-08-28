import { NextFunction, Request, Response } from "express";
import { AppError, responseHandler } from "../../utils";
import { handleMidtransWebhook } from "./service";

export const handleWebhook = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  const payload = request.body;
  const resault = await handleMidtransWebhook(payload);

  if (resault instanceof AppError) {
    next(resault);
    return;
  }

  responseHandler.ok(response, resault, "Webhook berhasil diproses.");
};
