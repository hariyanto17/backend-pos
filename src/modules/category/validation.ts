import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

export const createCategory = Joi.object({
  name: Joi.string().required().messages(generalJoiMessage),
});

export const updateCategory = Joi.object({
  name: Joi.string().messages(generalJoiMessage),
});

export const validateCreateCategory = validateRequest(createCategory);
export const validateUpdateCategory = validateRequest(updateCategory);
