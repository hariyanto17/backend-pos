import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const registerShema = Joi.object({
  name: Joi.string().required().messages(generalJoiMessage),
  email: Joi.string().required().messages(generalJoiMessage),
  password: Joi.string().min(6).required().messages(generalJoiMessage),
  role: Joi.string()
    .valid("MANAGER", "CASHIER", "EMPLOYEE", "WAITER", "KITCHEN")
    .required()
    .messages(generalJoiMessage),
});

export const validateRegister = validateRequest(registerShema);
