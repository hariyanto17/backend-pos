import { PaymentType, Prisma } from "@prisma/client";

export interface CreateTransactionItem {
  productId: string;
  qty: number;
  price: Prisma.Decimal;
}

export interface CreateTransactionPayment {
  type: PaymentType;
  paidAmount?: Prisma.Decimal;
  dueDate?: string;
}

export interface CreateTransactionPayload {
  outletId: string;
  companyId: string;
  customer?: {
    name: string;
    phone: string;
    email?: string;
  };
  items: CreateTransactionItem[];
  payment: CreateTransactionPayment;
}

export interface DeductIngredientPayload {
  ingredientId: string;
  warehouseId: string;
  quantity: Prisma.Decimal;
  reference?: string;
}
