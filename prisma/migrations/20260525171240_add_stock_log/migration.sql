-- CreateEnum
CREATE TYPE "StockChangeType" AS ENUM ('RESTOCK', 'SALE', 'ADJUSTMENT', 'RETURN');

-- CreateTable
CREATE TABLE "stock_log" (
    "id" TEXT NOT NULL,
    "medicineId" TEXT NOT NULL,
    "changeAmount" INTEGER NOT NULL,
    "previousQty" INTEGER NOT NULL,
    "newQty" INTEGER NOT NULL,
    "type" "StockChangeType" NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "stock_log_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "stock_log_medicineId_idx" ON "stock_log"("medicineId");

-- AddForeignKey
ALTER TABLE "stock_log" ADD CONSTRAINT "stock_log_medicineId_fkey" FOREIGN KEY ("medicineId") REFERENCES "medicine"("id") ON DELETE CASCADE ON UPDATE CASCADE;
