import midtransClient from "midtrans-client";
import { Product, Transaction } from "../../generated/prisma";
import { envConfig } from "../../config";
import { number } from "joi";

interface MidtransItemDetails {
  id: string;
  price: number;
  quantity: number;
  name: string;
}

const isProduction = process.env.MIDTRANS_IS_PRODUCTION === "true";

const snap = new midtransClient.Snap({
  isProduction: isProduction,
  serverKey: envConfig.midtrans.serverKey,
  clientKey: envConfig.midtrans.clientKey,
});

export const createMidtransTransaction = async (
  transaction: Transaction,
  products: MidtransItemDetails[]
) => {
  const parameter = {
    transaction_details: {
      order_id: `INV-${transaction.id}`,
      gross_amount: Number(transaction.totalAmount),
    },
    credit_card: {
      secure: true,
    },
    item_details: products.map((p) => ({
      id: p.id,
      price: p.price,
      quantity: p.quantity,
      name: p.name,
    })),
    customer_details: {},
  };

  const transactionToken = await snap.createTransaction(parameter);
  return transactionToken;
};
