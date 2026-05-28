"use client";

import { CheckoutSteps } from "@/app/(user)/components/checkout-steps";
import { OrderSummary } from "@/app/(user)/components/order-summary";
import type { CheckoutCustomer, OrderLineItem } from "@/lib/cart/types";
import { useCartStore } from "@/lib/cart/store";
import axios from "axios";
import { placeOrder } from "@/lib/useAPI/orderAPI";
import { useSession } from "@/lib/auth/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const PAYMENT_METHODS = [
  { id: "kbz_pay", label: "KBZ Pay" },
  { id: "wave_money", label: "Wave Money" },
  { id: "bank_transfer", label: "Bank Transfer" },
  { id: "cash_on_delivery", label: "Cash on Delivery" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<CheckoutCustomer>({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerAddress: "",
    orderNotes: "",
    paymentMethod: "kbz_pay",
  });

  useEffect(() => {
    if (items.length === 0) {
      router.replace("/cart");
    }
  }, [items.length, router]);

  useEffect(() => {
    if (session?.user) {
      setForm((prev) => ({
        ...prev,
        customerName: prev.customerName || session.user.name || "",
        customerEmail: prev.customerEmail || session.user.email || "",
      }));
    }
  }, [session?.user]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = async () => {
    if (!session?.user) {
      toast.error("Please sign in to complete your order.");
      router.push(`/login?redirect=${encodeURIComponent("/checkout")}`);
      return;
    }

    if (!form.customerName.trim() || !form.customerEmail.trim() || !form.customerAddress.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const orderItems: OrderLineItem[] = items.map((item) => ({
      medicineId: item.medicineId,
      brandName: item.brandName,
      packingSize: item.packingSize,
      price: item.price,
      quantity: item.quantity,
      lineTotal: item.price * item.quantity,
      imageName: item.imageName,
    }));

    try {
      setIsSubmitting(true);
      const order = await toast.promise(
        placeOrder(orderItems, form),
        {
          loading: "Placing your order…",
          success: "Order placed successfully!",
          error: (err) => {
            if (axios.isAxiosError(err) && err.response?.data?.error) {
              return String(err.response.data.error);
            }
            return err instanceof Error ? err.message : "Order failed";
          },
        },
      );
      clearCart();
      sessionStorage.setItem("lastOrder", JSON.stringify(order));
      router.push(
        `/checkout/confirmation?orderNumber=${encodeURIComponent(order.orderNumber)}`,
      );
    } catch {
      // toast handles error
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="max-w-container-max mx-auto px-margin-desktop py-xl text-center">
        Redirecting…
      </main>
    );
  }

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-desktop py-xl">
      <CheckoutSteps current="checkout" />
      <div className="flex flex-col gap-lg">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Checkout
          </h1>
          <p className="font-body-md text-on-surface-variant">
            Delivery details and payment method
          </p>
        </div>

        {!isPending && !session?.user && (
          <div className="bg-tertiary-container/30 border border-outline-variant rounded-xl p-md flex flex-wrap items-center justify-between gap-md">
            <p className="font-body-sm text-on-surface">
              Sign in to save your order to your account.
            </p>
            <Link
              href={`/login?redirect=${encodeURIComponent("/checkout")}`}
              className="bg-primary-brand text-on-primary px-lg py-2 rounded-lg font-label-md"
            >
              Sign In
            </Link>
          </div>
        )}

        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 lg:col-span-8">
            <form
              className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col gap-lg"
              onSubmit={(e) => {
                e.preventDefault();
                handlePlaceOrder();
              }}
            >
              <h2 className="font-headline-md text-headline-md">
                Delivery Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="flex flex-col gap-xs md:col-span-2">
                  <label className="font-label-md" htmlFor="customerName">
                    Full Name *
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    required
                    value={form.customerName}
                    onChange={handleChange}
                    className="border border-outline-variant rounded-lg px-md py-3 bg-surface-container-low focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md" htmlFor="customerEmail">
                    Email *
                  </label>
                  <input
                    id="customerEmail"
                    name="customerEmail"
                    type="email"
                    required
                    value={form.customerEmail}
                    onChange={handleChange}
                    className="border border-outline-variant rounded-lg px-md py-3 bg-surface-container-low focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md" htmlFor="customerPhone">
                    Phone
                  </label>
                  <input
                    id="customerPhone"
                    name="customerPhone"
                    value={form.customerPhone}
                    onChange={handleChange}
                    className="border border-outline-variant rounded-lg px-md py-3 bg-surface-container-low focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div className="flex flex-col gap-xs md:col-span-2">
                  <label className="font-label-md" htmlFor="customerAddress">
                    Delivery Address *
                  </label>
                  <textarea
                    id="customerAddress"
                    name="customerAddress"
                    required
                    rows={3}
                    value={form.customerAddress}
                    onChange={handleChange}
                    className="border border-outline-variant rounded-lg px-md py-3 bg-surface-container-low focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                  />
                </div>
                <div className="flex flex-col gap-xs md:col-span-2">
                  <label className="font-label-md" htmlFor="orderNotes">
                    Order Notes
                  </label>
                  <textarea
                    id="orderNotes"
                    name="orderNotes"
                    rows={2}
                    value={form.orderNotes}
                    onChange={handleChange}
                    placeholder="Delivery instructions, prescription reference, etc."
                    className="border border-outline-variant rounded-lg px-md py-3 bg-surface-container-low focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                  />
                </div>
              </div>

              <h2 className="font-headline-md text-headline-md pt-md border-t border-outline-variant">
                Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-md p-md rounded-xl border cursor-pointer transition-colors ${
                      form.paymentMethod === method.id
                        ? "border-primary bg-primary/5"
                        : "border-outline-variant hover:border-primary/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={form.paymentMethod === method.id}
                      onChange={handleChange}
                      className="text-primary"
                    />
                    <span className="font-label-md">{method.label}</span>
                  </label>
                ))}
              </div>

              <div className="flex flex-wrap gap-md pt-md">
                <Link
                  href="/checkout/review"
                  className="px-lg py-3 rounded-xl border border-outline-variant font-label-md hover:bg-surface-container transition-colors"
                >
                  Back to Review
                </Link>
              </div>
            </form>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <OrderSummary
              actionLabel={isSubmitting ? "Placing Order…" : "Place Order"}
              onAction={handlePlaceOrder}
              disabled={isSubmitting}
              showItems
            />
          </div>
        </div>
      </div>
    </main>
  );
}
