import crypto from "crypto";
import { PaymentStatus } from "../../generated/prisma";
import { prisma } from "../../shared";
import { envConfig } from "../../config";

export const handleMidtransWebhook = async (notificationPayload: any) => {
  const serverKey = envConfig.midtrans.serverKey;
  const { order_id, transaction_status, gross_amount, signature_key } =
    notificationPayload;

  const hash = crypto
    .createHash("sha512")
    .update(`${order_id}${transaction_status}${gross_amount}${serverKey}`)
    .digest("hex");

  if (hash !== signature_key) {
    throw new Error(
      "Signature key tidak valid. Permintaan bukan dari Midtrans."
    );
  }

  const transaction = await prisma.transaction.findUnique({
    where: { midtransOrderId: order_id },
  });

  if (!transaction) {
    throw new Error(
      `Transaksi dengan Midtrans Order ID ${order_id} tidak ditemukan.`
    );
  }

  switch (transaction_status) {
    case "settlement":
      await prisma.transaction.update({
        where: { id: transaction.id },
        data: {
          paymentStatus: PaymentStatus.SUCCESS,
          midtransPaymentData: notificationPayload as any,
        },
      });
      break;
    case "pending":
      break;
    case "expire":
    case "cancel":
      await prisma.transaction.update({
        where: { id: transaction.id },
        data: {
          paymentStatus: PaymentStatus.FAILED,
          midtransPaymentData: notificationPayload as any,
        },
      });
      break;
    default:
      console.log(`Status transaksi ${transaction_status} tidak ditangani.`);
      break;
  }
  return {};
};
