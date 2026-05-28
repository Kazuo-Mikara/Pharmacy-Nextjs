"use client";

import { CheckoutSteps } from "@/app/(user)/components/checkout-steps";
import type { PlacedOrder } from "@/lib/cart/types";
import { formatMMK } from "@/lib/cart/store";
import { fetchOrderByNumber } from "@/lib/useAPI/orderAPI";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const PAYMENT_LABELS: Record<string, string> = {
  kbz_pay: "KBZ Pay",
  wave_money: "Wave Money",
  bank_transfer: "Bank Transfer",
  cash_on_delivery: "Cash on Delivery",
};

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderNumber");
  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!orderNumber) {
        const cached = sessionStorage.getItem("lastOrder");
        if (cached) {
          try {
            setOrder(JSON.parse(cached) as PlacedOrder);
          } catch {
            /* ignore */
          }
        }
        setLoading(false);
        return;
      }

      try {
        const cached = sessionStorage.getItem("lastOrder");
        if (cached) {
          const parsed = JSON.parse(cached) as PlacedOrder;
          if (parsed.orderNumber === orderNumber) {
            setOrder(parsed);
            setLoading(false);
            return;
          }
        }
        const fetched = await fetchOrderByNumber(orderNumber);
        setOrder(fetched);
      } catch {
        const cached = sessionStorage.getItem("lastOrder");
        if (cached) {
          try {
            setOrder(JSON.parse(cached) as PlacedOrder);
          } catch {
            /* ignore */
          }
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [orderNumber]);

  if (loading) {
    return (
      <main className="max-w-container-max mx-auto px-margin-desktop py-xl text-center font-label-md">
        Loading order confirmation…
      </main>
    );
  }

  if (!order) {
    return (
      <main className="max-w-container-max mx-auto px-margin-desktop py-xl text-center">
        <CheckoutSteps current="confirmation" />
        <p className="font-body-md text-on-surface-variant mb-lg">
          Order not found. If you just placed an order, check your email for
          confirmation.
        </p>
        <Link
          href="/shop"
          className="inline-flex bg-primary-brand text-on-primary px-lg py-3 rounded-xl font-label-md"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  const items = order.items ?? [];
  const placedAt = new Date(order.createdAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-desktop py-xl">
      <CheckoutSteps current="confirmation" />
      <div className="max-w-2xl mx-auto flex flex-col gap-xl">
        <div className="text-center flex flex-col items-center gap-md">
          <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl text-on-secondary-container">
              check_circle
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Order Confirmed
          </h1>
          <p className="font-body-md text-on-surface-variant">
            Thank you, {order.customerName}. Your order has been received.
          </p>
        </div>

        <div className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col gap-md">
          <div className="flex flex-wrap justify-between gap-md pb-md border-b border-outline-variant">
            <div>
              <p className="font-label-md text-on-surface-variant">
                Order Number
              </p>
              <p className="font-headline-md text-primary">
                {order.orderNumber}
              </p>
            </div>
            <div className="text-right">
              <p className="font-label-md text-on-surface-variant">Placed</p>
              <p className="font-label-md">{placedAt}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md font-body-sm">
            <div>
              <p className="text-on-surface-variant mb-xs">Delivery to</p>
              <p className="font-label-md">{order.customerAddress}</p>
            </div>
            <div>
              <p className="text-on-surface-variant mb-xs">Contact</p>
              <p>{order.customerEmail}</p>
              {order.customerPhone && <p>{order.customerPhone}</p>}
            </div>
            <div>
              <p className="text-on-surface-variant mb-xs">Payment</p>
              <p className="font-label-md">
                {PAYMENT_LABELS[order.paymentMethod ?? ""] ??
                  order.paymentMethod ??
                  "—"}
              </p>
            </div>
            <div>
              <p className="text-on-surface-variant mb-xs">Status</p>
              <span className="inline-flex px-3 py-1 rounded-full bg-secondary-container/20 text-secondary font-label-md capitalize">
                {order.orderStatus}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
          <h2 className="font-headline-md px-lg py-md border-b border-outline-variant">
            Order Items
          </h2>
          <ul className="divide-y divide-outline-variant">
            {items.map((item) => (
              <li
                key={`${item.medicineId}-${item.quantity}`}
                className="px-lg py-md flex justify-between gap-md"
              >
                <div>
                  <p className="font-label-md">{item.brandName}</p>
                  <p className="font-body-sm text-on-surface-variant">
                    {item.packingSize} × {item.quantity}
                  </p>
                </div>
                <p className="font-label-md text-primary shrink-0">
                  {formatMMK(item.lineTotal ?? item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>
          <div className="px-lg py-md bg-surface-container flex justify-between items-center">
            <span className="font-headline-md">Total Paid</span>
            <span className="font-price-lg text-primary">
              {formatMMK(order.totalPrice)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-md justify-center">
          <Link
            href="/shop"
            className="bg-primary-brand text-on-primary px-xl py-3 rounded-xl font-label-md hover:bg-primary-container transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="px-xl py-3 rounded-xl border border-outline-variant font-label-md hover:bg-surface-container transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
