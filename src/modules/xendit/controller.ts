import { Request, Response } from "express";
import { responseHandler, AppError, ERROR_CODE } from "../../utils";
import { xenditWebhookService } from "./service";

export const xenditWebhookController = async (req: Request, res: Response) => {
  const event = req.body;

  try {
    await xenditWebhookService(req.prisma, event);
    responseHandler.ok(res, null, "Webhook processed successfully");
  } catch (error) {
    if (error instanceof AppError) {
      responseHandler.error(res, error);
    } else {
      responseHandler.error(
        res,
        new AppError(ERROR_CODE.INTERNAL_SERVER.code, "Internal Server Error")
      );
    }
  }
};
