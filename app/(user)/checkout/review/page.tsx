"use client";

import { CheckoutSteps } from "@/app/(user)/components/checkout-steps";
import { OrderSummary } from "@/app/(user)/components/order-summary";
import { formatMMK, useCartStore } from "@/lib/cart/store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ReviewPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);

  useEffect(() => {
    if (items.length === 0) {
      router.replace("/cart");
    }
  }, [items.length, router]);

  if (items.length === 0) {
    return (
      <main className="max-w-container-max mx-auto px-margin-desktop py-xl text-center">
        Redirecting to cart…
      </main>
    );
  }

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-desktop py-xl">
      <CheckoutSteps current="review" />
      <div className="flex flex-col gap-lg">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Final Review
          </h1>
          <p className="font-body-md text-on-surface-variant">
            Confirm your items before entering delivery and payment details.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-md">
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-md flex items-start gap-md">
              <span className="material-symbols-outlined text-primary">fact_check</span>
              <p className="font-body-sm text-on-surface-variant">
                Review quantities and prices below. Stock is checked again at
                checkout. You can{" "}
                <Link href="/cart" className="text-primary font-label-md hover:underline">
                  edit your cart
                </Link>{" "}
                before continuing.
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
              <div className="px-md py-sm bg-surface-container border-b border-outline-variant grid grid-cols-12 gap-md font-label-md text-on-surface-variant">
                <span className="col-span-6">Product</span>
                <span className="col-span-2 text-center">Qty</span>
                <span className="col-span-2 text-right">Unit</span>
                <span className="col-span-2 text-right">Total</span>
              </div>
              {items.map((item) => (
                <div
                  key={item.medicineId}
                  className="px-md py-md border-b border-outline-variant last:border-0 grid grid-cols-12 gap-md items-center"
                >
                  <div className="col-span-12 sm:col-span-6 flex items-center gap-md">
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-surface-container shrink-0">
                      <img
                        alt={item.brandName}
                        className="w-full h-full object-cover"
                        src={`/images/category${item.imageName}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-md text-on-surface line-clamp-1">
                        {item.brandName}
                      </p>
                      <p className="font-body-sm text-on-surface-variant">
                        {item.packingSize}
                      </p>
                    </div>
                  </div>
                  <p className="col-span-4 sm:col-span-2 text-center font-label-md">
                    {item.quantity}
                  </p>
                  <p className="col-span-4 sm:col-span-2 text-right font-body-sm text-on-surface-variant">
                    {formatMMK(item.price)}
                  </p>
                  <p className="col-span-4 sm:col-span-2 text-right font-price-lg text-primary">
                    {formatMMK(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/cart"
              className="self-start font-label-md text-primary hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[18px]">edit</span>
              Edit cart
            </Link>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <OrderSummary
              actionLabel="Continue to Checkout"
              actionHref="/checkout"
              showItems
            />
          </div>
        </div>
      </div>
    </main>
  );
}
