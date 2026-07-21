"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllMedicines, fetchMedicineById, getMedicineCategoryCount } from "../useAPI/medicineAPI";

export const useGetAllMedicines = ({ sortBy, orderBy, Category }: { sortBy: string; orderBy: string, Category: string }) =>
  useQuery({
    queryKey: ["getAllMedicines", { sortBy, orderBy, Category }],
    queryFn: () => getAllMedicines({ sortBy, orderBy, Category }),
  });

export const useGetMedicineById = (id: string | number) =>
  useQuery({
    queryKey: ["getMedicineById", id],
    queryFn: () => fetchMedicineById(id),
    enabled: !!id,
  });

export const useGetMedicineCategoryCount = () =>
  useQuery({
    queryKey: ["getMedicineCategoryCount"],
    queryFn: getMedicineCategoryCount, // This one is correct because it's a direct reference!
  });