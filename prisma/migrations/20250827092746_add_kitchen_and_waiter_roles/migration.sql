-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "public"."UserRole" ADD VALUE 'WAITER';
ALTER TYPE "public"."UserRole" ADD VALUE 'KITCHEN';

-- AlterTable
ALTER TABLE "public"."products" ADD COLUMN     "close_order" BOOLEAN NOT NULL DEFAULT false;
