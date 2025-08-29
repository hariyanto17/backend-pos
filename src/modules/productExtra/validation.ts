import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const createProductExtraGroup = Joi.object({
  name: Joi.string().required().messages(generalJoiMessage),
});

const updateProductExtraGroup = Joi.object({
  name: Joi.string().messages(generalJoiMessage),
});

export const validateCreateProductExtraGroup = validateRequest(
  createProductExtraGroup
);
export const validateUpdateProductExtraGroup = validateRequest(
  updateProductExtraGroup
);
