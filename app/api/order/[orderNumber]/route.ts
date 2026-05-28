import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { OrderLineItem } from "@/lib/cart/types";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ orderNumber: string }> },
) {
  try {
    const { orderNumber } = await params;
    console.log(orderNumber)
    const order = await prisma.order.findUnique({
      where: { orderNumber },
    });

    if (!order) {
      return NextResponse.json({ error: `Order not found for ${orderNumber}` }, { status: 404 });
    }

    let items: OrderLineItem[] = [];
    try {
      items = JSON.parse(order.totalProducts) as OrderLineItem[];
    } catch {
      items = [];
    }

    return NextResponse.json({
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        orderStatus: order.orderStatus,
        totalPrice: order.totalPrice,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
        customerPhone: order.customerPhone,
        customerAddress: order.customerAddress,
        paymentMethod: order.paymentMethod,
        orderNotes: order.orderNotes,
        createdAt: order.createdAt.toISOString(),
        items,
      },
    });
  } catch (error) {
    console.error("Order fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch order" },
      { status: 500 },
    );
  }
}