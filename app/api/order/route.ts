import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { validateOrderQuantity } from "@/lib/medicine/stock";
import type { OrderLineItem } from "@/lib/cart/types";

function generateOrderNumber() {
  const date = new Date();
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `YZL-${y}${m}${d}-${rand}`;
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user) {
      return NextResponse.json(
        { error: "Please sign in to place an order." },
        { status: 401 },
      );
    }

    const body = await request.json();
    const items = body.items as OrderLineItem[];

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    const customerName = String(body.customerName ?? "").trim();
    const customerEmail = String(body.customerEmail ?? "").trim();
    const customerAddress = String(body.customerAddress ?? "").trim();
    const customerPhone = String(body.customerPhone ?? "").trim() || null;
    const orderNotes = String(body.orderNotes ?? "").trim() || null;
    const paymentMethod = String(body.paymentMethod ?? "").trim() || null;

    if (!customerName || !customerEmail || !customerAddress) {
      return NextResponse.json(
        { error: "Name, email, and delivery address are required." },
        { status: 400 },
      );
    }

    for (const item of items) {
      const medicine = await prisma.medicine.findUnique({
        where: { id: item.medicineId },
      });
      if (!medicine) {
        return NextResponse.json(
          { error: `Product not found: ${item.brandName}` },
          { status: 400 },
        );
      }
      const check = validateOrderQuantity(medicine.quantity, item.quantity);
      if (!check.ok) {
        return NextResponse.json(
          { error: `${item.brandName}: ${check.message}` },
          { status: 400 },
        );
      }
    }

    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const orderNumber = generateOrderNumber();

    const stockAdjustments: {
      medicineId: string;
      changeAmount: number;
      previousQty: number;
      newQty: number;
    }[] = [];

    const order = await prisma.$transaction(async (tx) => {
      for (const item of items) {
        const medicine = await tx.medicine.findUnique({
          where: { id: item.medicineId },
        });
        if (!medicine) {
          throw new Error(`Product not found: ${item.brandName}`);
        }

        const check = validateOrderQuantity(medicine.quantity, item.quantity);
        if (!check.ok) {
          throw new Error(`${item.brandName}: ${check.message}`);
        }

        const newQty = medicine.quantity - item.quantity;
        await tx.medicine.update({
          where: { id: item.medicineId },
          data: { quantity: newQty },
        });

        stockAdjustments.push({
          medicineId: item.medicineId,
          changeAmount: -item.quantity,
          previousQty: medicine.quantity,
          newQty,
        });
      }

      return tx.order.create({
        data: {
          orderNumber,
          userId: session.user.id,
          totalPrice,
          totalProducts: JSON.stringify(items),
          orderStatus: "confirmed",
          paymentMethod,
          customerName,
          customerEmail,
          customerPhone,
          customerAddress,
          orderNotes,
        },
      });
    });

    if (prisma.stockLog) {
      await prisma.stockLog.createMany({
        data: stockAdjustments.map((adj) => ({
          medicineId: adj.medicineId,
          changeAmount: adj.changeAmount,
          previousQty: adj.previousQty,
          newQty: adj.newQty,
          type: "SALE" as const,
          note: `Order ${orderNumber}`,
        })),
      });
    }

    return NextResponse.json({
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        orderStatus: order.orderStatus,
        totalPrice: order.totalPrice,
        totalProducts: order.totalProducts,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        customerAddress: order.customerAddress,
        paymentMethod: order.paymentMethod,
        createdAt: order.createdAt.toISOString(),
        items,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to place order";
    console.error("Order creation error:", error);
    const status =
      message.includes("not found") ||
      message.includes("Insufficient") ||
      message.includes("Only") ||
      message.includes("Maximum") ||
      message.includes("out of stock")
        ? 400
        : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function GET(request: NextRequest) {
  try {
    // 1. Verify User Session Authenticity
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user) {
      return NextResponse.json(
        { error: "Please sign in to view your order history." },
        { status: 401 },
      );
    }

    // 2. Fetch Orders matching the authenticated User ID
    const orders = await prisma.order.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        createdAt: "desc", // 🕒 Newest historical purchases display first
      },
    });

    // 3. Process records to automatically parse the JSON line item payload strings
    const processedOrders = orders.map((order) => {
      let parsedItems = [];
      try {
        // Since totalProducts is saved as a JSON string string, we parse it safely back to an object array
        parsedItems = order.totalProducts ? JSON.parse(order.totalProducts) : [];
      } catch (parseError) {
        console.error(`Malformed item payload string on Order reference ${order.orderNumber}:`, parseError);
      }

      return {
        id: order.id,
        orderNumber: order.orderNumber,
        orderStatus: order.orderStatus,
        totalPrice: order.totalPrice,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        customerAddress: order.customerAddress,
        paymentMethod: order.paymentMethod,
        paymentImage: order.paymentImage, // Included if you track manual transfers
        orderNotes: order.orderNotes,
        createdAt: order.createdAt.toISOString(),
        updatedAt: order.updatedAt.toISOString(),
        items: parsedItems, // Clean Javascript Object array matching your frontend structures
      };
    });

    return NextResponse.json({ orders: processedOrders }, { status: 200 });

  } catch (error) {
    console.error("Failed to read user history archive logs:", error);
    return NextResponse.json(
      { error: "An unexpected database exception occurred while reading orders." },
      { status: 500 },
    );
  }
}
