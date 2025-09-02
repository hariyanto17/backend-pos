import Joi from "joi";
import { generalJoiMessage } from "../../utils";
import { validateRequest } from "../../shared";

const paymentMethodTypeEnum = [
  "CASH",
  "E_WALLET",
  "QRIS",
  "BANK_TRANSFER",
  "ON_HOLD",
];

const productSchema = Joi.object({
  productId: Joi.string().required().messages(generalJoiMessage),
  quantity: Joi.number().positive().required().messages(generalJoiMessage),
  instructions: Joi.string().optional().messages(generalJoiMessage),
  selectedExtraOptionIds: Joi.array().items(Joi.string()).optional(),
});

const createTransaction = Joi.object({
  products: Joi.array()
    .items(productSchema)
    .min(1)
    .required()
    .messages(generalJoiMessage),
  paymentMethodType: Joi.string()
    .valid(...paymentMethodTypeEnum)
    .required()
    .messages(generalJoiMessage),
  customerName: Joi.string()
    .trim()
    .when("paymentMethodType", {
      is: "ON_HOLD",
      then: Joi.string().required().messages(generalJoiMessage),
      otherwise: Joi.optional().messages(generalJoiMessage),
    }),
  tableId: Joi.string().optional().messages(generalJoiMessage),
});

const addItemsToTransaction = Joi.object({
  transactionId: Joi.string().required().messages(generalJoiMessage),
  products: Joi.array()
    .items(productSchema)
    .min(1)
    .required()
    .messages(generalJoiMessage),
});

export const validateCreateTransaction = validateRequest(createTransaction);
export const validateAddItemsToTransaction = validateRequest(
  addItemsToTransaction
);
