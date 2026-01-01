import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const createUserSchema = Joi.object({
  name: Joi.string().required().messages(generalJoiMessage),
  email: Joi.string().required().messages(generalJoiMessage),
  password: Joi.string().min(6).required().messages(generalJoiMessage),
  role: Joi.string()
    .valid(
      "OWNER",
      "ADMIN_IT",
      "MANAGER",
      "CASHIER",
      "WAREHOUSE",
      "ACCOUNTING",
      "KITCHEN"
    )
    .required()
    .messages(generalJoiMessage),
});

const updateUserStatusSchema = Joi.object({
  isActive: Joi.boolean().required().messages(generalJoiMessage),
});

const updateUserRoleSchema = Joi.object({
  role: Joi.string()
    .valid(
      "OWNER",
      "ADMIN_IT",
      "MANAGER",
      "CASHIER",
      "WAREHOUSE",
      "ACCOUNTING",
      "KITCHEN"
    )
    .required()
    .messages(generalJoiMessage),
});

export const validateCreateUser = validateRequest(createUserSchema);
export const validateUpdateUserStatus = validateRequest(updateUserStatusSchema);
export const validateUpdateUserRole = validateRequest(updateUserRoleSchema);
