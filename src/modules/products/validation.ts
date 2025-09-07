import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const rawMaterialSchema = Joi.object({
  rawMaterialId: Joi.string().required().messages(generalJoiMessage),
  quantity: Joi.number().min(0.01).required().messages(generalJoiMessage),
});

const createProduct = Joi.object({
  name: Joi.string().trim().required().messages(generalJoiMessage),
  price: Joi.number().min(0).required().messages(generalJoiMessage),

  description: Joi.string().trim().optional().messages(generalJoiMessage),
  categoryId: Joi.string().optional(),
  stock: Joi.number().integer().min(0).optional().messages(generalJoiMessage),
  closeOrder: Joi.boolean().optional(),
  recipes: Joi.array().items(rawMaterialSchema).optional(),
  image: Joi.string().optional().messages(generalJoiMessage),
}).oxor("stock", "recipes");

const updateProduct = Joi.object({
  name: Joi.string().trim().optional().messages(generalJoiMessage),
  price: Joi.number().min(0).optional().messages(generalJoiMessage),
  description: Joi.string().trim().optional().messages(generalJoiMessage),
  categoryId: Joi.string().optional(),
  stock: Joi.number().integer().min(0).optional().messages(generalJoiMessage),
  closeOrder: Joi.boolean().optional(),
  recipes: Joi.array().items(rawMaterialSchema).optional(),
  image: Joi.string().optional().messages(generalJoiMessage),
}).oxor("stock", "recipes");

export const validateCreateProduct = validateRequest(createProduct);
export const validateUpdateProduct = validateRequest(updateProduct);
