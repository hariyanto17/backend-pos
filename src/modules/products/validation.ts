import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const validateCreateProduct = Joi.object({
  name: Joi.string().min(2).required().messages(generalJoiMessage),
  price: Joi.number().positive().required().messages(generalJoiMessage),
  categoryId: Joi.string().required().messages(generalJoiMessage),
  isFnb: Joi.boolean().required().messages(generalJoiMessage),
});

const validateUpdateProduct = Joi.object({
  name: Joi.string().optional().messages(generalJoiMessage),
  price: Joi.number().positive().optional().messages(generalJoiMessage),
  categoryId: Joi.string().optional().messages(generalJoiMessage),
});

export const validateCreateproduct = validateRequest(validateCreateProduct);
export const validateUpdateproduct = validateRequest(validateUpdateProduct);
