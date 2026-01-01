import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const loginShema = Joi.object({
  email: Joi.string().required().messages(generalJoiMessage),
  password: Joi.string().min(6).required().messages(generalJoiMessage),
  companyCode: Joi.string().optional().messages(generalJoiMessage),
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required().messages(generalJoiMessage),
});

export const validateLogin = validateRequest(loginShema);
export const validateRefreshToken = validateRequest(refreshTokenSchema);
