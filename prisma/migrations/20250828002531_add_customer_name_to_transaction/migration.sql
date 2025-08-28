/*
  Warnings:

  - You are about to drop the column `midtrans_status` on the `transactions` table. All the data in the column will be lost.
  - You are about to drop the column `payment_method_type` on the `transactions` table. All the data in the column will be lost.
  - You are about to drop the column `payment_status` on the `transactions` table. All the data in the column will be lost.
  - You are about to drop the column `total_amount` on the `transactions` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[number]` on the table `tables` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[token]` on the table `tables` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updated_at` to the `transaction_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `paymentMethodType` to the `transactions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalAmount` to the `transactions` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."OrderStatus" AS ENUM ('IN_QUEUE', 'IN_PROGRESS', 'READY_FOR_DELIVERY', 'DELIVERED', 'CANCELLED');

-- AlterEnum
ALTER TYPE "public"."UserRole" ADD VALUE 'DEVELOPER';

-- AlterTable
ALTER TABLE "public"."tables" ADD COLUMN     "token" TEXT;

-- AlterTable
ALTER TABLE "public"."transaction_items" ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "status" "public"."OrderStatus" NOT NULL DEFAULT 'IN_QUEUE',
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "public"."transactions" DROP COLUMN "midtrans_status",
DROP COLUMN "payment_method_type",
DROP COLUMN "payment_status",
DROP COLUMN "total_amount",
ADD COLUMN     "customer_name" TEXT,
ADD COLUMN     "paymentMethodType" "public"."PaymentMethodType" NOT NULL,
ADD COLUMN     "paymentStatus" "public"."PaymentStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "totalAmount" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "waiter_id" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "tables_number_key" ON "public"."tables"("number");

-- CreateIndex
CREATE UNIQUE INDEX "tables_token_key" ON "public"."tables"("token");

-- AddForeignKey
ALTER TABLE "public"."transactions" ADD CONSTRAINT "transactions_waiter_id_fkey" FOREIGN KEY ("waiter_id") REFERENCES "public"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
