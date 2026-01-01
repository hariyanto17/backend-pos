import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

export const stockMovementShema = Joi.object({
  ingredientId: Joi.string().uuid().required().messages(generalJoiMessage),
  warehouseId: Joi.string().uuid().required().messages(generalJoiMessage),
  quantity: Joi.number().positive().required().messages(generalJoiMessage),
  type: Joi.string()
    .valid("IN", "WASTE", "ADJUST")
    .required()
    .messages(generalJoiMessage),
  reference: Joi.string().optional().messages(generalJoiMessage),
});

export const validateStockMovement = validateRequest(stockMovementShema);
