import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const registerShema = Joi.object({
  name: Joi.string().required().messages(generalJoiMessage),
  email: Joi.string().required().messages(generalJoiMessage),
  password: Joi.string().min(6).required().messages(generalJoiMessage),
  companyName: Joi.string().min(6).required().messages(generalJoiMessage),
});

const loginShema = Joi.object({
  email: Joi.string().required().messages(generalJoiMessage),
  password: Joi.string().min(6).required().messages(generalJoiMessage),
});

const refreshTokenSchema = Joi.object({
  email: Joi.string().required().messages(generalJoiMessage),
  password: Joi.string().min(6).required().messages(generalJoiMessage),
});

export const validateRegister = validateRequest(registerShema);
export const validateLogin = validateRequest(loginShema);
export const validateRefreshToken = validateRequest(refreshTokenSchema);
