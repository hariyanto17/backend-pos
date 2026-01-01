import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

export const CreateCategorySchema = Joi.object({
  name: Joi.string().min(2).required().messages(generalJoiMessage),
});

export const UpdateCategorySchema = Joi.object({
  name: Joi.string().min(2).required().messages(generalJoiMessage),
});

export const validateCreateCategory = validateRequest(CreateCategorySchema);
export const validateUpdateCategory = validateRequest(UpdateCategorySchema);
