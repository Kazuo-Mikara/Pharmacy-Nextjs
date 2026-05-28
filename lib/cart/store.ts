"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "./types";

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (medicineId: string, quantity: number) => void;
  removeItem: (medicineId: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity = 1) => {
        const qty = Math.min(
          Math.max(1, quantity),
          item.maxOrderQty > 0 ? item.maxOrderQty : quantity,
        );
        const existing = get().items.find((i) => i.medicineId === item.medicineId);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.medicineId === item.medicineId
                ? {
                    ...i,
                    quantity: Math.min(i.quantity + qty, i.maxOrderQty),
                    stockAvailable: item.stockAvailable,
                  }
                : i,
            ),
          });
          return;
        }
        set({ items: [...get().items, { ...item, quantity: qty }] });
      },
      updateQuantity: (medicineId, quantity) => {
        if (quantity < 1) {
          set({ items: get().items.filter((i) => i.medicineId !== medicineId) });
          return;
        }
        set({
          items: get().items.map((i) =>
            i.medicineId === medicineId
              ? {
                  ...i,
                  quantity: Math.min(quantity, i.maxOrderQty),
                }
              : i,
          ),
        });
      },
      removeItem: (medicineId) => {
        set({ items: get().items.filter((i) => i.medicineId !== medicineId) });
      },
      clearCart: () => set({ items: [] }),
    }),
    { name: "yzl-pharmacy-cart" },
  ),
);

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function formatMMK(amount: number): string {
  return `${amount.toLocaleString("en-US")} MMK`;
}
