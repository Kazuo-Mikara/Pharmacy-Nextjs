/*
  Warnings:

  - You are about to drop the column `createdAt` on the `account` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `account` table. All the data in the column will be lost.
  - The primary key for the `cart` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `pid` on the `cart` table. All the data in the column will be lost.
  - You are about to drop the column `product_image` on the `cart` table. All the data in the column will be lost.
  - You are about to drop the column `product_name` on the `cart` table. All the data in the column will be lost.
  - You are about to drop the column `total_price` on the `cart` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `cart` table. All the data in the column will be lost.
  - The primary key for the `discounts` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `discount_name` on the `discounts` table. All the data in the column will be lost.
  - You are about to drop the column `discount_percent` on the `discounts` table. All the data in the column will be lost.
  - The primary key for the `medicine` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `Bonus` on the `medicine` table. All the data in the column will be lost.
  - You are about to drop the column `Brand_Name` on the `medicine` table. All the data in the column will be lost.
  - You are about to drop the column `Expiry_Date` on the `medicine` table. All the data in the column will be lost.
  - You are about to drop the column `Packing_Size` on the `medicine` table. All the data in the column will be lost.
  - You are about to drop the column `Price` on the `medicine` table. All the data in the column will be lost.
  - You are about to drop the column `image_name` on the `medicine` table. All the data in the column will be lost.
  - The primary key for the `tbl_category` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `CategoryID` on the `tbl_category` table. All the data in the column will be lost.
  - You are about to drop the column `CategoryName` on the `tbl_category` table. All the data in the column will be lost.
  - The primary key for the `tbl_order` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `customer_address` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `customer_contact` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `customer_gmail` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `customer_name` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `order_date` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `order_notes` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `order_number` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `order_status` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `payment_image` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `payment_method` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `quantity` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `total_price` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `total_products` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `tbl_order` table. All the data in the column will be lost.
  - You are about to drop the `price_list` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tbl_admin` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tbl_medicine` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tbl_payment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tbl_user` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[providerId,accountId]` on the table `account` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[brandName,packingSize]` on the table `medicine` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[categoryName]` on the table `tbl_category` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[orderNumber]` on the table `tbl_order` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[identifier,value]` on the table `verification` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `productId` to the `cart` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productName` to the `cart` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalPrice` to the `cart` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `cart` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `cart` table without a default value. This is not possible if the table is not empty.
  - Added the required column `brandName` to the `medicine` table without a default value. This is not possible if the table is not empty.
  - The required column `id` was added to the `medicine` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `packingSize` to the `medicine` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `medicine` table without a default value. This is not possible if the table is not empty.
  - Added the required column `categoryName` to the `tbl_category` table without a default value. This is not possible if the table is not empty.
  - The required column `id` was added to the `tbl_category` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `customerAddress` to the `tbl_order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerEmail` to the `tbl_order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customerName` to the `tbl_order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `orderNumber` to the `tbl_order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalPrice` to the `tbl_order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalProducts` to the `tbl_order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `tbl_order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `tbl_order` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('USER', 'ARTIST', 'ORGANIZER', 'ADMIN');

-- DropIndex
DROP INDEX "account_userId_idx";

-- DropIndex
DROP INDEX "session_userId_idx";

-- DropIndex
DROP INDEX "verification_identifier_idx";

-- AlterTable
ALTER TABLE "account" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "cart" DROP CONSTRAINT "cart_pkey",
DROP COLUMN "pid",
DROP COLUMN "product_image",
DROP COLUMN "product_name",
DROP COLUMN "total_price",
DROP COLUMN "username",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "productId" INTEGER NOT NULL,
ADD COLUMN     "productImage" TEXT,
ADD COLUMN     "productName" TEXT NOT NULL,
ADD COLUMN     "totalPrice" INTEGER NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "cart_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "cart_id_seq";

-- AlterTable
ALTER TABLE "discounts" DROP CONSTRAINT "discounts_pkey",
DROP COLUMN "discount_name",
DROP COLUMN "discount_percent",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "discountName" TEXT,
ADD COLUMN     "discountPercent" DECIMAL(5,2),
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "status" SET DEFAULT 'active',
ALTER COLUMN "status" SET DATA TYPE TEXT,
ADD CONSTRAINT "discounts_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "discounts_id_seq";

-- AlterTable
ALTER TABLE "medicine" DROP CONSTRAINT "medicine_pkey",
DROP COLUMN "Bonus",
DROP COLUMN "Brand_Name",
DROP COLUMN "Expiry_Date",
DROP COLUMN "Packing_Size",
DROP COLUMN "Price",
DROP COLUMN "image_name",
ADD COLUMN     "bonus" TEXT,
ADD COLUMN     "brandName" TEXT NOT NULL,
ADD COLUMN     "category" TEXT,
ADD COLUMN     "expiryDate" TEXT,
ADD COLUMN     "id" TEXT NOT NULL,
ADD COLUMN     "imageName" TEXT,
ADD COLUMN     "packingSize" TEXT NOT NULL,
ADD COLUMN     "price" INTEGER NOT NULL,
ALTER COLUMN "indication" DROP NOT NULL,
ALTER COLUMN "indication" SET DATA TYPE TEXT,
ALTER COLUMN "manufacturer" DROP NOT NULL,
ALTER COLUMN "manufacturer" SET DATA TYPE TEXT,
ALTER COLUMN "country" DROP NOT NULL,
ALTER COLUMN "country" SET DATA TYPE TEXT,
ALTER COLUMN "quantity" SET DEFAULT 0,
ADD CONSTRAINT "medicine_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "tbl_category" DROP CONSTRAINT "tbl_category_pkey",
DROP COLUMN "CategoryID",
DROP COLUMN "CategoryName",
ADD COLUMN     "categoryName" TEXT NOT NULL,
ADD COLUMN     "id" TEXT NOT NULL,
ADD CONSTRAINT "tbl_category_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "tbl_order" DROP CONSTRAINT "tbl_order_pkey",
DROP COLUMN "customer_address",
DROP COLUMN "customer_contact",
DROP COLUMN "customer_gmail",
DROP COLUMN "customer_name",
DROP COLUMN "order_date",
DROP COLUMN "order_notes",
DROP COLUMN "order_number",
DROP COLUMN "order_status",
DROP COLUMN "payment_image",
DROP COLUMN "payment_method",
DROP COLUMN "quantity",
DROP COLUMN "total_price",
DROP COLUMN "total_products",
DROP COLUMN "username",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "customerAddress" TEXT NOT NULL,
ADD COLUMN     "customerEmail" TEXT NOT NULL,
ADD COLUMN     "customerName" TEXT NOT NULL,
ADD COLUMN     "customerPhone" TEXT,
ADD COLUMN     "orderNotes" TEXT,
ADD COLUMN     "orderNumber" TEXT NOT NULL,
ADD COLUMN     "orderStatus" TEXT NOT NULL DEFAULT 'pending',
ADD COLUMN     "paymentImage" TEXT,
ADD COLUMN     "paymentMethod" TEXT,
ADD COLUMN     "totalPrice" INTEGER NOT NULL,
ADD COLUMN     "totalProducts" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "tbl_order_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "tbl_order_id_seq";

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "role" "UserRole" NOT NULL DEFAULT 'USER',
ALTER COLUMN "name" DROP NOT NULL;

-- DropTable
DROP TABLE "price_list";

-- DropTable
DROP TABLE "tbl_admin";

-- DropTable
DROP TABLE "tbl_medicine";

-- DropTable
DROP TABLE "tbl_payment";

-- DropTable
DROP TABLE "tbl_user";

-- CreateTable
CREATE TABLE "artists" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "artistName" TEXT NOT NULL,
    "bio" TEXT,
    "experience" TEXT,
    "phone" TEXT,
    "country" TEXT,
    "city" TEXT,
    "nationality" TEXT,
    "preferenceArt" TEXT[],
    "profileImage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "artists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "organizer" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "orgName" TEXT NOT NULL,
    "orgType" TEXT,
    "description" TEXT,
    "services" TEXT[],
    "countryCode" TEXT,
    "mobile" TEXT,
    "country" TEXT,
    "city" TEXT,
    "address" TEXT,
    "contactEmail" TEXT,
    "website" TEXT,
    "logo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "organizer_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "artists_userId_key" ON "artists"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "organizer_userId_key" ON "organizer"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "account_providerId_accountId_key" ON "account"("providerId", "accountId");

-- CreateIndex
CREATE UNIQUE INDEX "medicine_brandName_packingSize_key" ON "medicine"("brandName", "packingSize");

-- CreateIndex
CREATE UNIQUE INDEX "tbl_category_categoryName_key" ON "tbl_category"("categoryName");

-- CreateIndex
CREATE UNIQUE INDEX "tbl_order_orderNumber_key" ON "tbl_order"("orderNumber");

-- CreateIndex
CREATE UNIQUE INDEX "verification_identifier_value_key" ON "verification"("identifier", "value");

-- AddForeignKey
ALTER TABLE "cart" ADD CONSTRAINT "cart_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tbl_order" ADD CONSTRAINT "tbl_order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "artists" ADD CONSTRAINT "artists_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "organizer" ADD CONSTRAINT "organizer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
