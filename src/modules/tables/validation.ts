import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const createTable = Joi.object({
  number: Joi.string().required().messages(generalJoiMessage),
});

export const validateCreateTable = validateRequest(createTable);
