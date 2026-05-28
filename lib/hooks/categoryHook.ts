"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllCategories } from "../useAPI/categoryAPI";

export const useGetAllCategories = () =>
    useQuery({
        queryKey: ["getAllCategories"],
        queryFn: getAllCategories,
    });

    