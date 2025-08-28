import { NextFunction, Request, Response } from "express";
import Joi from "joi";
import { cleanJoiErrorMesage, responseHandler } from "../../utils";

type validateRequestType = "body" | "query";

export const validateRequest =
  (shema: Joi.ObjectSchema, type: validateRequestType = "body") =>
  (request: Request, response: Response, next: NextFunction) => {
    const value = type === "body" ? request.body : request.query;
    const { error } = shema.validate(value);
    if (error) {
      console.log(error.message);
      responseHandler.badRequest(next, cleanJoiErrorMesage(error));
      return;
    }

    next();
  };
