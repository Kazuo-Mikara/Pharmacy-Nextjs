"use client";

import {
  formatMMK,
  getCartSubtotal,
  useCartStore,
} from "@/lib/cart/store";
import Link from "next/link";

const SHIPPING_FEE = 0;

export function OrderSummary({
  actionLabel,
  actionHref,
  onAction,
  disabled = false,
  showItems = false,
}: {
  actionLabel: string;
  actionHref?: string;
  onAction?: () => void;
  disabled?: boolean;
  showItems?: boolean;
}) {
  const items = useCartStore((s) => s.items);
  const subtotal = getCartSubtotal(items);

  const actionClass =
    "w-full bg-primary-brand text-on-primary py-4 rounded-xl font-label-md text-label-md flex justify-center items-center gap-2 hover:bg-primary-container transition-colors shadow-sm active:scale-[0.98] duration-150 disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <aside className="bg-surface border border-outline-variant p-xl rounded-xl sticky top-24">
      <h2 className="font-headline-md text-headline-md text-on-surface mb-lg">
        Order Summary
      </h2>
      {showItems && items.length > 0 && (
        <ul className="flex flex-col gap-sm mb-lg pb-lg border-b border-outline-variant">
          {items.map((item) => (
            <li
              key={item.medicineId}
              className="flex justify-between gap-md font-body-sm text-on-surface-variant"
            >
              <span className="line-clamp-1 flex-1">
                {item.brandName} × {item.quantity}
              </span>
              <span className="text-on-surface shrink-0">
                {formatMMK(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-col gap-md mb-xl">
        <div className="flex justify-between items-center">
          <span className="font-body-md text-on-surface-variant">Subtotal</span>
          <span className="font-body-md text-on-surface font-semibold">
            {formatMMK(subtotal)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-body-md text-on-surface-variant">Shipping</span>
          <span className="font-body-md text-secondary font-semibold">
            {SHIPPING_FEE === 0 ? "FREE" : formatMMK(SHIPPING_FEE)}
          </span>
        </div>
        <div className="h-px bg-outline-variant my-xs" />
        <div className="flex justify-between items-center">
          <span className="font-headline-md text-on-surface font-bold">Total</span>
          <span className="font-price-lg text-price-lg text-primary">
            {formatMMK(subtotal + SHIPPING_FEE)}
          </span>
        </div>
      </div>
      {onAction ? (
        <button
          type="button"
          onClick={onAction}
          disabled={disabled || items.length === 0}
          className={actionClass}
        >
          {actionLabel}
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      ) : (
        <Link
          href={actionHref ?? "#"}
          className={`${actionClass} ${disabled || items.length === 0 ? "pointer-events-none opacity-50" : ""}`}
        >
          {actionLabel}
          <span className="material-symbols-outlined">arrow_forward</span>
        </Link>
      )}
      <div className="flex items-center gap-2 justify-center py-2 px-md border border-outline-variant rounded-lg bg-surface-container-lowest mt-md">
        <span className="material-symbols-outlined text-secondary text-[18px]">
          verified_user
        </span>
        <p className="text-[12px] font-body-sm text-on-surface-variant">
          Secure checkout · Stock reserved on place order
        </p>
      </div>
    </aside>
  );
}
