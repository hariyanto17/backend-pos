/*
  Warnings:

  - The values [IN_PROGRESS,READY_FOR_DELIVERY,DELIVERED,CANCELLED] on the enum `OrderStatus` will be removed. If these variants are still used in the database, this will fail.
  - The primary key for the `product_kitchens` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `product_kitchens` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[company_id,name]` on the table `kitchens` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `status` to the `transactions` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."TransactionStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CANCELED');

-- AlterEnum
BEGIN;
CREATE TYPE "public"."OrderStatus_new" AS ENUM ('IN_QUEUE', 'PREPARING', 'READY', 'SERVED', 'CANCELED');
ALTER TABLE "public"."transaction_items" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "public"."transaction_items" ALTER COLUMN "status" TYPE "public"."OrderStatus_new" USING ("status"::text::"public"."OrderStatus_new");
ALTER TYPE "public"."OrderStatus" RENAME TO "OrderStatus_old";
ALTER TYPE "public"."OrderStatus_new" RENAME TO "OrderStatus";
DROP TYPE "public"."OrderStatus_old";
ALTER TABLE "public"."transaction_items" ALTER COLUMN "status" SET DEFAULT 'IN_QUEUE';
COMMIT;

-- DropIndex
DROP INDEX "public"."kitchens_name_key";

-- DropIndex
DROP INDEX "public"."product_kitchens_id_key";

-- DropIndex
DROP INDEX "public"."product_kitchens_product_id_kitchen_id_key";

-- AlterTable
ALTER TABLE "public"."product_kitchens" DROP CONSTRAINT "product_kitchens_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "product_kitchens_pkey" PRIMARY KEY ("product_id", "kitchen_id");

-- AlterTable
ALTER TABLE "public"."transaction_items" ADD COLUMN     "instructions" TEXT,
ADD COLUMN     "kitchen_id" TEXT;

-- AlterTable
ALTER TABLE "public"."transactions" ADD COLUMN     "status" "public"."TransactionStatus" NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "kitchens_company_id_name_key" ON "public"."kitchens"("company_id", "name");

-- AddForeignKey
ALTER TABLE "public"."transaction_items" ADD CONSTRAINT "transaction_items_kitchen_id_fkey" FOREIGN KEY ("kitchen_id") REFERENCES "public"."kitchens"("id") ON DELETE SET NULL ON UPDATE CASCADE;
