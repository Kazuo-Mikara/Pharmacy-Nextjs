import type { Medicine, Prisma, StockChangeType } from "@/generated/prisma/client";
import type { PrismaClient } from "@/generated/prisma/client";

export const LOW_STOCK_THRESHOLD = 10;
export const MAX_PER_ORDER = 10;

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export type MedicineWithStock = Medicine & {
  stockStatus: StockStatus;
  stockLabel: string;
  isAvailable: boolean;
  maxOrderQty: number;
};

export function getStockStatus(quantity: number): StockStatus {
  if (quantity <= 0) return "out_of_stock";
  if (quantity <= LOW_STOCK_THRESHOLD) return "low_stock";
  return "in_stock";
}

export function getStockLabel(status: StockStatus): string {
  switch (status) {
    case "out_of_stock":
      return "Out of Stock";
    case "low_stock":
      return "Low Stock";
    default:
      return "In Stock";
  }
}

export function getMaxOrderQty(quantity: number): number {
  if (quantity <= 0) return 0;
  return Math.min(quantity, MAX_PER_ORDER);
}

export function enrichMedicineWithStock<T extends Medicine>(medicine: T): T & MedicineWithStock {
  const stockStatus = getStockStatus(medicine.quantity);
  return {
    ...medicine,
    stockStatus,
    stockLabel: getStockLabel(stockStatus),
    isAvailable: medicine.quantity > 0,
    maxOrderQty: getMaxOrderQty(medicine.quantity),
  };
}

export function validateOrderQuantity(
  available: number,
  requested: number,
): { ok: true } | { ok: false; message: string } {
  if (requested < 1) {
    return { ok: false, message: "Quantity must be at least 1." };
  }
  if (available <= 0) {
    return { ok: false, message: "This product is out of stock." };
  }
  if (requested > available) {
    return {
      ok: false,
      message: `Only ${available} unit${available === 1 ? "" : "s"} available.`,
    };
  }
  const maxOrder = getMaxOrderQty(available);
  if (requested > maxOrder) {
    return {
      ok: false,
      message: `Maximum ${maxOrder} per order.`,
    };
  }
  return { ok: true };
}

type StockClient = PrismaClient | Prisma.TransactionClient;

export async function adjustMedicineStock(
  db: StockClient,
  medicineId: string,
  changeAmount: number,
  type: StockChangeType,
  note?: string,
) {
  if (changeAmount === 0) {
    throw new Error("Stock change amount cannot be zero.");
  }

  const medicine = await db.medicine.findUnique({ where: { id: medicineId } });
  if (!medicine) {
    throw new Error("Medicine not found.");
  }

  const newQty = medicine.quantity + changeAmount;
  if (newQty < 0) {
    throw new Error(
      `Insufficient stock. Available: ${medicine.quantity}, requested change: ${changeAmount}.`,
    );
  }

  const updated = await db.medicine.update({
    where: { id: medicineId },
    data: { quantity: newQty },
  });

  if ("stockLog" in db && db.stockLog) {
    await db.stockLog.create({
      data: {
        medicineId,
        changeAmount,
        previousQty: medicine.quantity,
        newQty,
        type,
        note,
      },
    });
  }

  return enrichMedicineWithStock(updated);
}

export async function reserveMedicineStock(
  db: StockClient,
  medicineId: string,
  quantity: number,
  note?: string,
) {
  const validation = await db.medicine.findUnique({ where: { id: medicineId } });
  if (!validation) throw new Error("Medicine not found.");

  const check = validateOrderQuantity(validation.quantity, quantity);
  if (!check.ok) throw new Error(check.message);

  return adjustMedicineStock(db, medicineId, -quantity, "SALE", note);
}
