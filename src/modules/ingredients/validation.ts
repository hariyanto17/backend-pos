import Joi from "joi";
import { validateRequest } from "../../shared";
import { generalJoiMessage } from "../../utils";

export const createIngredientSchema = Joi.object({
  name: Joi.string().min(2).required().messages(generalJoiMessage),
  unit: Joi.string().min(1).required().messages(generalJoiMessage),
});

export const updateIngredientSchema = Joi.object({
  name: Joi.string().min(2).required().messages(generalJoiMessage),
  unit: Joi.string().min(1).required().messages(generalJoiMessage),
});

export const validateCreateIngredient = validateRequest(createIngredientSchema);
export const validateUpdateIngredient = validateRequest(updateIngredientSchema);
