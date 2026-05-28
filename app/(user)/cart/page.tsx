"use client";

import { CheckoutSteps } from "@/app/(user)/components/checkout-steps";
import { OrderSummary } from "@/app/(user)/components/order-summary";
import { StockBadge } from "@/app/(user)/components/stock-badge";
import {
  formatMMK,
  getCartItemCount,
  useCartStore,
} from "@/lib/cart/store";
import { getStockStatus, getStockLabel } from "@/lib/medicine/stock";
import Link from "next/link";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const itemCount = getCartItemCount(items);

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-margin-desktop py-xl">
      <CheckoutSteps current="cart" />
      <div className="flex flex-col gap-lg">
        <div className="flex items-end justify-between flex-wrap gap-md">
          <div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">
              Your Shopping Cart
            </h1>
            <p className="font-body-md text-on-surface-variant">
              {itemCount > 0
                ? `${itemCount} item${itemCount === 1 ? "" : "s"} ready for review`
                : "Your cart is empty"}
            </p>
          </div>
          <Link
            className="font-label-md text-label-md text-primary hover:underline flex items-center gap-1 group"
            href="/shop"
          >
            <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-md">
            {items.length === 0 ? (
              <div className="bg-surface border border-outline-variant p-xl rounded-xl text-center">
                <span className="material-symbols-outlined text-5xl text-outline mb-md">
                  shopping_cart
                </span>
                <p className="font-body-md text-on-surface-variant mb-lg">
                  No items in your cart yet.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex bg-primary-brand text-on-primary px-lg py-3 rounded-xl font-label-md"
                >
                  Browse Medicines
                </Link>
              </div>
            ) : (
              items.map((item) => {
                const status = getStockStatus(item.stockAvailable);
                return (
                  <div
                    key={item.medicineId}
                    className="bg-surface border border-outline-variant p-md rounded-lg flex flex-col sm:flex-row items-start sm:items-center gap-lg hover:border-primary transition-colors"
                  >
                    <div className="w-24 h-24 bg-surface-container rounded overflow-hidden shrink-0">
                      <img
                        alt={item.brandName}
                        className="w-full h-full object-cover"
                        src={`/images/category${item.imageName}`}
                      />
                    </div>
                    <div className="flex-grow flex flex-col gap-xs min-w-0">
                      <span className="font-label-md text-label-md text-secondary bg-secondary-container/10 px-2 py-0.5 rounded-full self-start">
                        {item.category ?? "Medicine"}
                      </span>
                      <Link
                        href={`/shop/${item.medicineId}`}
                        className="font-headline-md text-body-md font-bold text-on-surface hover:text-primary"
                      >
                        {item.brandName}
                      </Link>
                      <p className="font-body-sm text-on-surface-variant">
                        {item.packingSize}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-lg">
                        <div className="flex items-center border border-outline rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.medicineId, item.quantity - 1)
                            }
                            className="px-3 py-1 hover:bg-surface-container transition-colors"
                          >
                            -
                          </button>
                          <span className="px-4 py-1 font-label-md border-x border-outline min-w-[2.5rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={item.quantity >= item.maxOrderQty}
                            onClick={() =>
                              updateQuantity(item.medicineId, item.quantity + 1)
                            }
                            className="px-3 py-1 hover:bg-surface-container transition-colors disabled:opacity-40"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.medicineId)}
                          className="text-error font-label-md hover:underline flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            delete
                          </span>
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right sm:text-right w-full sm:w-auto">
                      <p className="font-price-lg text-price-lg text-on-surface">
                        {formatMMK(item.price * item.quantity)}
                      </p>
                      <p className="font-body-sm text-on-surface-variant">
                        {formatMMK(item.price)} each
                      </p>
                      <div className="mt-1 flex justify-end">
                        <StockBadge
                          status={status}
                          label={getStockLabel(status)}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
          <div className="col-span-12 lg:col-span-4">
            <OrderSummary
              actionLabel="Review Order"
              actionHref="/checkout/review"
              disabled={items.length === 0}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
