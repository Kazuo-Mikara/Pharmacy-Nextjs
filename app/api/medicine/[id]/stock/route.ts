import { NextRequest, NextResponse } from "next/server";
import type { StockChangeType } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import {
  adjustMedicineStock,
  enrichMedicineWithStock,
  reserveMedicineStock,
} from "@/lib/medicine/stock";

const ALLOWED_TYPES: StockChangeType[] = [
  "RESTOCK",
  "SALE",
  "ADJUSTMENT",
  "RETURN",
];

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const medicine = await prisma.medicine.findUnique({ where: { id } });
    if (!medicine) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const logs = await prisma.stockLog.findMany({
      where: { medicineId: id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({
      medicine: enrichMedicineWithStock(medicine),
      logs,
    });
  } catch (error) {
    console.error("Stock log fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stock logs" },
      { status: 500 },
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const action = body.action as string | undefined;

    if (action === "reserve") {
      const quantity = Number(body.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        return NextResponse.json(
          { error: "Invalid quantity" },
          { status: 400 },
        );
      }

      const medicine = await prisma.$transaction((tx) =>
        reserveMedicineStock(
          tx,
          id,
          quantity,
          body.note as string | undefined,
        ),
      );

      return NextResponse.json({ medicine });
    }

    const changeAmount = Number(body.changeAmount);
    const type = body.type as StockChangeType;

    if (!Number.isInteger(changeAmount) || changeAmount === 0) {
      return NextResponse.json(
        { error: "changeAmount must be a non-zero integer" },
        { status: 400 },
      );
    }

    if (!type || !ALLOWED_TYPES.includes(type)) {
      return NextResponse.json(
        { error: "Invalid stock change type" },
        { status: 400 },
      );
    }

    if (type === "SALE" && changeAmount > 0) {
      return NextResponse.json(
        { error: "SALE changes must be negative" },
        { status: 400 },
      );
    }

    if ((type === "RESTOCK" || type === "RETURN") && changeAmount < 0) {
      return NextResponse.json(
        { error: "RESTOCK and RETURN must increase stock" },
        { status: 400 },
      );
    }

    const medicine = await prisma.$transaction((tx) =>
      adjustMedicineStock(
        tx,
        id,
        changeAmount,
        type,
        body.note as string | undefined,
      ),
    );

    return NextResponse.json({ medicine });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update stock";
    const status = message.includes("not found")
      ? 404
      : message.includes("Insufficient") || message.includes("Only")
        ? 400
        : 500;
    console.error("Stock update error:", error);
    return NextResponse.json({ error: message }, { status });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const quantity = Number(body.quantity);

    if (!Number.isInteger(quantity) || quantity < 0) {
      return NextResponse.json(
        { error: "quantity must be a non-negative integer" },
        { status: 400 },
      );
    }

    const medicine = await prisma.medicine.findUnique({ where: { id } });
    if (!medicine) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const changeAmount = quantity - medicine.quantity;
    if (changeAmount === 0) {
      return NextResponse.json({ medicine: enrichMedicineWithStock(medicine) });
    }

    const updated = await prisma.$transaction((tx) =>
      adjustMedicineStock(
        tx,
        id,
        changeAmount,
        "ADJUSTMENT",
        body.note ?? `Set quantity to ${quantity}`,
      ),
    );

    return NextResponse.json({ medicine: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to set stock";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
