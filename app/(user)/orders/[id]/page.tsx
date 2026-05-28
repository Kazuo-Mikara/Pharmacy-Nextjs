"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchOrderByNumber } from "@/lib/useAPI/orderAPI";
import type { PlacedOrder } from "@/lib/cart/types";
import { useGetOrder } from "@/lib/hooks/ordersHook";
const Page = () => {
  const router = useRouter();
  const params = useParams();
  const orderNumberString = Array.isArray(params.orderNumber)
    ? params.orderNumber[0]
    : (params.id as string);

  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    async function loadOrder() {
      if (!orderNumberString) return;
      try {
        const fetched = await fetchOrderByNumber(orderNumberString);
        setOrder(fetched);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    loadOrder();
  }, [orderNumberString]);
  if (loading) {
    return (
      <div className="p-12 text-center text-body-lg">
        Verifying your secure order catalog...
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="p-12 text-center flex flex-col gap-md items-center">
        <p className="text-destructive font-bold text-headline-sm">
          Order Not Found
        </p>
        <p className="text-on-surface-variant">
          We couldn't retrieve an invoice matching reference:{" "}
          {orderNumberString}
        </p>
        <button
          onClick={() => router.push("/orders")}
          className="text-primary font-bold hover:underline"
        >
          Return to History
        </button>
      </div>
    );
  }

  const itemsList = order.items || [];
  const formattedDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-xl lg:py-3xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Left Side: Progress Tracker Metrics */}
        <div className="lg:col-span-7 flex flex-col gap-xl">
          <section className="flex flex-col gap-md">
            <div className="flex items-center gap-sm text-secondary">
              <span className="material-symbols-outlined !text-4xl">
                check_circle
              </span>
              <span className="font-label-md text-label-md uppercase tracking-wider font-semibold">
                Order {order.orderStatus}
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary">
              Thank you for your trust, {order.customerName}.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Your order{" "}
              <span className="font-bold text-on-surface">
                #{order.orderNumber}
              </span>{" "}
              has been processed successfully. A summary confirmation invoice
              was routed to{" "}
              <span className="font-semibold text-on-surface">
                {order.customerEmail}
              </span>
              .
            </p>

            <div className="mt-sm p-lg bg-surface-container-low border border-outline-variant rounded-xl flex items-center gap-lg">
              <span className="material-symbols-outlined text-primary-container !text-3xl">
                local_shipping
              </span>
              <div>
                <p className="font-label-md text-label-md text-on-surface-variant">
                  Placed On Date
                </p>
                <p className="font-headline-md text-headline-md text-primary">
                  {formattedDate}
                </p>
              </div>
            </div>
          </section>

          {/* Dynamic Workflow Progression Tracker */}
          <section className="bg-white border border-outline-variant rounded-xl p-lg flex flex-col gap-lg">
            <h2 className="font-headline-md text-headline-md text-primary font-bold">
              What happens next?
            </h2>
            <div className="flex flex-col gap-md">
              <div className="relative flex gap-lg order-step-line">
                <div className="z-10 bg-secondary-container text-on-secondary-container w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined !text-xl">
                    clinical_notes
                  </span>
                </div>
                <div>
                  <h3 className="font-label-md text-label-md text-on-surface font-semibold">
                    Pharmacist Review
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Our clinical team is currently reviewing your prescription
                    items to ensure dosage accuracy and safety.
                  </p>
                </div>
              </div>
              <div className="relative flex gap-lg order-step-line">
                <div className="z-10 bg-surface-container-highest text-on-surface-variant w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined !text-xl">
                    inventory_2
                  </span>
                </div>
                <div>
                  <h3 className="font-label-md text-label-md text-on-surface font-semibold">
                    Packaging & Quality Control
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Your items will be securely packed in temperature-controlled
                    pharmacy-grade tracking boxes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="flex flex-col sm:flex-row gap-md">
            <button
              onClick={() => router.push("/orders")}
              className="bg-primary-brand text-white px-xl py-md rounded-xl font-label-md text-label-md flex items-center justify-center gap-sm hover:opacity-90 transition-all active:scale-95"
            >
              Back to Orders History
            </button>
            <button
              onClick={() => router.push("/shop")}
              className="border border-outline text-on-surface px-xl py-md rounded-xl font-label-md text-label-md flex items-center justify-center gap-sm hover:bg-surface-container-low transition-all active:scale-95"
            >
              Continue Shopping
            </button>
          </div>
        </div>

        {/* Right Side: Dynamic Order Invoice Summary */}
        <aside className="lg:col-span-5 flex flex-col gap-lg">
          <div className="bg-white border border-outline-variant rounded-xl overflow-hidden">
            <div className="p-lg border-b border-outline-variant bg-surface-container-lowest">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                Items Summary
              </h2>
            </div>

            <div className="p-lg flex flex-col gap-md max-h-[380px] overflow-y-auto divide-y divide-outline-variant/30">
              {itemsList.map((item: any, idx: number) => (
                <div
                  key={item.medicineId || idx}
                  className="flex gap-md pt-md first:pt-0"
                >
                  <div className="w-16 h-16 bg-surface-container-low rounded-lg border flex items-center justify-center overflow-hidden shrink-0">
                    <img
                      alt={item.brandName}
                      className="w-full h-full object-cover"
                      src={
                        item.productImage ||
                        "https://lh3.googleusercontent.com/aida-public/AB6AXuAMcvfpwwbCBEfzxtNwaxboSxrzCFpQkD0vbQhW6ontuun-bdCJwL_m8hBYOqAnuc-fGoV7XmJJlkcHtsYHthmL5rxF4k2WAEcIjZUO-VmiZ_B1xHZgDNsL_IreeddJM4i3m185DlBwvIeZq73qOtIuYE2qTDb6o547PsEEb2zeXBdgM4P8ztxmn1ePO9LUbM6y1WngeqaRFtvQDbcaHwCGlNSiRQf7w5ttFwh8Mn2VyWoo-EXaiDeU7EBt-rPYz9AvS_lldA8JJOg"
                      }
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-xs">
                      <h4 className="font-label-md text-label-md text-on-surface font-bold">
                        {item.brandName}
                      </h4>
                      <span className="font-label-md text-label-md text-on-surface font-semibold shrink-0">
                        {(item.price * item.quantity).toLocaleString()} MMK
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Quantity: {item.quantity} •{" "}
                      {item.packingSize || "Standard Pack"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-lg bg-surface-container-lowest border-t border-outline-variant flex flex-col gap-sm">
              <div className="flex justify-between text-body-sm text-on-surface-variant">
                <span>Items Subtotal</span>
                <span>{order.totalPrice.toLocaleString()} MMK</span>
              </div>
              <div className="flex justify-between text-body-sm text-on-surface-variant">
                <span>Shipping & Handling</span>
                <span className="text-secondary font-bold">FREE</span>
              </div>
              <div className="flex justify-between font-headline-md text-headline-md text-primary mt-sm pt-sm border-t border-outline-variant">
                <span>Grand Total</span>
                <span className="font-bold text-xl text-primary-brand">
                  {order.totalPrice.toLocaleString()} MMK
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-lg">
            <div className="bg-white border border-outline-variant rounded-xl p-lg flex flex-col gap-sm">
              <div className="flex items-center gap-sm text-primary">
                <span className="material-symbols-outlined !text-xl">
                  location_on
                </span>
                <h3 className="font-label-md text-label-md font-bold">
                  Shipping Destination
                </h3>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed whitespace-pre-line">
                {order.customerAddress}
                {order.customerPhone && `\nPhone: ${order.customerPhone}`}
              </p>
            </div>

            <div className="bg-white border border-outline-variant rounded-xl p-lg flex flex-col gap-sm">
              <div className="flex items-center gap-sm text-primary">
                <span className="material-symbols-outlined !text-xl">
                  credit_card
                </span>
                <h3 className="font-label-md text-label-md font-bold">
                  Payment Profile
                </h3>
              </div>
              <div className="flex items-center gap-sm">
                <div className="w-8 h-5 bg-surface-container-highest rounded-sm flex items-center justify-center">
                  <span className="material-symbols-outlined !text-sm text-on-surface-variant">
                    account_balance_wallet
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant capitalize">
                  {order.paymentMethod || "Cash on Delivery"}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Page;
