import type { CheckoutCustomer, OrderLineItem, PlacedOrder } from "@/lib/cart/types";
import axiosInstance from "../axiosinstance";
import { NextResponse } from "next/server";

export async function placeOrder(
  items: OrderLineItem[],
  customer: CheckoutCustomer,
) {
  const response = await axiosInstance.post("/order", {
    items,
    ...customer,
  });
  return response.data.order as PlacedOrder;
}

export async function fetchOrderByNumber(orderNumber: string) {
  const response = await axiosInstance.get(`/order/${orderNumber}`);
  return response.data.order as PlacedOrder;
}


export async function fetchOrders() {
  const response = await axiosInstance.get(`/order`);
  return response.data;
}