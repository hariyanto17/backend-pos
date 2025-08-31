import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const createProductExtraOption = Joi.object({
  name: Joi.string().required().messages(generalJoiMessage),
  priceAdjustment: Joi.number().required().messages(generalJoiMessage),
});

const updateProductExtraOption = Joi.object({
  name: Joi.string().messages(generalJoiMessage),
  priceAdjustment: Joi.number().messages(generalJoiMessage),
});

export const validateCreateProductExtraOption = validateRequest(
  createProductExtraOption
);
export const validateUpdateProductExtraOption = validateRequest(
  updateProductExtraOption
);
