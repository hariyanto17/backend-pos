import Joi from "joi";
import { validateRequest } from "../../shared";

export const validateRecipeSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        ingredientId: Joi.string().uuid().required(),
        quantity: Joi.number().positive().required(),
      })
    )
    .min(1)
    .required(),
});

export const validateRecipe = validateRequest(validateRecipeSchema);
