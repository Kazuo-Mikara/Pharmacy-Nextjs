"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchOrderByNumber, fetchOrders } from "../useAPI/orderAPI";

export const useGetAllOrders = () =>
    useQuery({
        queryKey: ["getAllOrders"],
        queryFn:fetchOrders ,
    });
export const useGetOrder = (orderNumber:string) =>
    useQuery({
        queryKey: ["getOrder",orderNumber],
        queryFn:()=>fetchOrderByNumber(orderNumber),
    })
    