import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const createKitchen = Joi.object({
  name: Joi.string().required().messages(generalJoiMessage),
});

const updateKitchen = Joi.object({
  name: Joi.string().messages(generalJoiMessage),
});

export const validateCreateKitchen = validateRequest(createKitchen);
export const validateUpdateKitchen = validateRequest(updateKitchen);
