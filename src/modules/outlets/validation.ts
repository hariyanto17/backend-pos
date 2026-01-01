import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

export const createOutletSchema = Joi.object({
  name: Joi.string().min(3).required().messages(generalJoiMessage),
  code: Joi.string().uppercase().required().messages(generalJoiMessage),
  address: Joi.string().optional().messages(generalJoiMessage),
  phone: Joi.string().optional().messages(generalJoiMessage),
  timezone: Joi.string().optional().messages(generalJoiMessage),
  currency: Joi.string().optional().messages(generalJoiMessage),
});

export const updateOutletSchema = Joi.object({
  name: Joi.string().optional().messages(generalJoiMessage),
  address: Joi.string().optional().messages(generalJoiMessage),
  phone: Joi.string().optional().messages(generalJoiMessage),
  status: Joi.string()
    .valid("ACTIVE", "INACTIVE", "SUSPENDED")
    .optional()
    .messages(generalJoiMessage),
})
  .min(1)
  .messages(generalJoiMessage);

export const validateCreateOutlet = validateRequest(createOutletSchema);
export const validateUpdateOutlet = validateRequest(updateOutletSchema);
