"use client";
import {
  useGetAllMedicines,
  useGetMedicineCategoryCount,

} from "@/lib/hooks/medicineHook";
import Link from "next/link";
import { Grid2x2, List, ShoppingCart } from "lucide-react";
import {
  UserIcon,
  CreditCardIcon,
  SettingsIcon,
  LogOutIcon,
} from "lucide-react";
import { DynamicDropdown } from "@/app/(user)/components/dropdownmenu";
import { StockBadge } from "@/app/(user)/components/stock-badge";
import { enrichMedicineWithStock, type MedicineWithStock } from "@/lib/medicine/stock";
import { useMemo, useState } from "react";
import { useQuery } from "@apollo/client/react";
import { GET_MEDICINE_FOR_SHOP_PAGE } from "@/lib/graphql/queries/medicine";
const SORT_CONFIGS = {
  relevance: { label: "Relevance", orderBy: "id", sortBy: "asc" },
  alphabetical: { label: "Alphabetical", orderBy: "brandName", sortBy: "asc" },
  priceAsc: { label: "Price: Low to High", orderBy: "price", sortBy: "asc" },
  priceDesc: { label: "Price: High to Low", orderBy: "price", sortBy: "desc" },
};

const Shop = () => {
  const { data: categoryCount } = useGetMedicineCategoryCount();
  const [activeSortKey, setActiveSortKey] =
    useState<keyof typeof SORT_CONFIGS>("relevance");
  const currentSort = SORT_CONFIGS[activeSortKey];
  const { loading, error, data } = useQuery(GET_MEDICINE_FOR_SHOP_PAGE);
  const medicine_new: MedicineWithStock[] = data?.medicines?.map(enrichMedicineWithStock) || [];
  // console.log(medicine_new);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { data: medicines } = useGetAllMedicines({
    sortBy: currentSort.sortBy,
    orderBy: currentSort.orderBy,
    Category: activeCategory || "",
  });
  // console.log(medicines);
  const totalProductsCount = useMemo(() => {
    return (
      categoryCount?.reduce((sum: number, item: any) => sum + item.count, 0) ||
      0
    );
  }, [categoryCount]);

  // 4. Clean, unified layout data layer mapping
  const accountMenuConfig = [
    {
      type: "item",
      label: SORT_CONFIGS.relevance.label,
      icon: UserIcon,
      onClick: () => setActiveSortKey("relevance"),
    },
    {
      type: "item",
      label: SORT_CONFIGS.alphabetical.label,
      icon: LogOutIcon,
      onClick: () => setActiveSortKey("alphabetical"),
    },
    {
      type: "item",
      label: SORT_CONFIGS.priceAsc.label,
      icon: CreditCardIcon,
      onClick: () => setActiveSortKey("priceAsc"),
    },
    {
      type: "item",
      label: SORT_CONFIGS.priceDesc.label,
      icon: SettingsIcon,
      onClick: () => setActiveSortKey("priceDesc"),
    },
  ];

  return (
    <main className="max-w-container-max mx-auto px-margin-desktop py-xl min-h-screen">
      <div className="flex flex-col md:flex-row gap-xl">
        {/* */}
        <aside className="w-full md:w-72 flex-shrink-0 space-y-xl">
          <div className="space-y-md">
            <div className="flex items-center justify-between">
              <h3 className="font-label-md text-[13px] tracking-widest text-primary uppercase flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">
                  category
                </span>
                Categories
              </h3>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl overflow-hidden product-card-shadow">
              <ul className="divide-y divide-outline-variant/40">
                {/* All Products Trigger Button */}
                <li>
                  <button
                    onClick={() => setActiveCategory(null)} // Reset category filter to view everything
                    className={`w-full flex items-center justify-between px-md py-3.5 font-body-md transition-all ${activeCategory === null
                      ? "bg-primary-brand text-white font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                      }`}
                  >
                    <span>All Products</span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${activeCategory === null
                        ? "bg-white/20 text-white"
                        : "bg-surface-container-high text-outline"
                        }`}
                    >
                      {totalProductsCount}
                    </span>
                  </button>
                </li>

                {categoryCount?.map((category: any) => {
                  const isSelected = activeCategory === category.name;

                  return (
                    <li key={category.name}>
                      <button
                        onClick={() => setActiveCategory(category.name)} // Set the active category payload string
                        className={`w-full flex items-center justify-between px-md py-3.5 font-body-md transition-all ${isSelected
                          ? "bg-primary/10 text-primary font-bold" // Active item state styling
                          : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                          }`}
                      >
                        <span className="text-xs">{category.name}</span>
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded-full ${isSelected
                            ? "bg-primary-brand text-surface"
                            : "bg-surface-container-high text-outline"
                            }`}
                        >
                          {category.count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Manufacturers Container */}
          <div className="space-y-md">
            <h3 className="font-label-md text-[13px] tracking-widest text-primary uppercase flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                factory
              </span>
              Manufacturers
            </h3>
            <div className="space-y-3 px-1">
              {[
                "Pfizer Pharmaceuticals",
                "GlaxoSmithKline",
                "Bayer Healthcare",
              ].map((vendor) => (
                <label
                  key={vendor}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <div className="relative flex items-center">
                    <input
                      className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-outline-variant transition-all checked:border-primary checked:bg-primary focus:ring-0"
                      type="checkbox"
                    />
                    <span className="material-symbols-outlined pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-on-primary text-[14px] opacity-0 peer-checked:opacity-100">
                      check
                    </span>
                  </div>
                  <span className="font-body-sm text-on-surface-variant group-hover:text-primary transition-colors">
                    {vendor}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-lg bg-surface-container-lowest rounded-2xl border border-secondary/20 relative overflow-hidden product-card-shadow">
            <div className="absolute top-0 right-0 p-2 opacity-10">
              <span className="material-symbols-outlined text-[64px] text-secondary">
                verified_user
              </span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-secondary">
                verified_user
              </span>
              <span className="font-label-md text-secondary text-sm">
                NHS Verified Pharmacy
              </span>
            </div>
            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              Our pharmacy is fully regulated. All medications are verified by
              licensed professional pharmacists.
            </p>
          </div>
        </aside>

        {/* */}
        <section className="flex-1">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-md mb-xl pb-md border-b border-outline-variant/30">
            <div>
              <h1 className="font-headline-lg text-display-lg text-primary">
                Pain Relief
              </h1>
              <p className="font-body-sm text-on-surface-variant mt-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                Showing 1–12 of {medicines?.length || 0} products
              </p>
            </div>
            <div className="flex items-center gap-md">
              <div className="flex items-center gap-3 bg-surface-container-low px-4 py-1.5 rounded-full border border-outline-variant/40">
                <span className="font-label-md text-on-surface-variant text-xs uppercase tracking-wider">
                  Sort:
                </span>
                <DynamicDropdown
                  triggerLabel={currentSort.label}
                  items={accountMenuConfig}
                />
              </div>
              <div className="flex bg-surface-container-low p-1 rounded-full border border-outline-variant/40">
                <button className="p-2 rounded-full bg-primary text-on-primary transition-all shadow-sm">
                  <Grid2x2 className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-full text-on-surface-variant hover:text-primary transition-all">
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-lg">
            {medicines?.map((medicine: MedicineWithStock) => (
              <div
                key={medicine?.id}
                className="bg-surface-container-lowest border border-outline-variant/40 rounded-2xl p-4 group transition-all product-card-shadow flex flex-col"
              >
                <div className="aspect-[4/3] bg-surface-container-low rounded-xl mb-4 overflow-hidden relative">
                  <img
                    alt={medicine?.brandName || "Medicine Image"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src={`/images/category${medicine?.imageName}`}
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <StockBadge
                      status={medicine.stockStatus}
                      label={medicine.stockLabel}
                    />
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="mb-3">
                    <span className="font-label-md text-[11px] text-primary/60 uppercase tracking-widest font-bold line-clamp-1">
                      {medicine?.category}
                    </span>
                    <Link
                      href={`/shop/${medicine?.id}`}
                      className="font-headline-md text-lg text-on-surface group-hover:text-primary transition-colors line-clamp-1 mt-0.5"
                    >
                      {medicine?.brandName}
                    </Link>
                    <p className="font-body-sm text-on-surface-variant/80 mt-1">
                      {medicine?.packingSize}
                    </p>
                    <p className="font-body-sm text-on-surface-variant mt-1">
                      {medicine?.quantity > 0
                        ? `${medicine?.quantity} in stock`
                        : "Unavailable"}
                    </p>
                  </div>
                  <div className="mt-1 flex flex-col">
                    <span className="font-price-lg text-2xl text-primary">
                      {medicine?.price} MMK
                    </span>
                    <div className="flex justify-between items-center mt-4">
                      <Link
                        href={medicine.isAvailable ? `/shop/${medicine.id}` : "#"}
                        className={`bg-primary-brand text-on-primary h-11 px-4 rounded-xl font-label-md hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-95 flex items-center gap-2 ${!medicine.isAvailable
                          ? "pointer-events-none opacity-50"
                          : ""
                          }`}
                      >
                        <span>
                          {medicine.isAvailable ? "Buy Now" : "Out of Stock"}
                        </span>
                      </Link>
                      <Link
                        href={medicine.isAvailable ? `/shop/${medicine.id}` : "#"}
                        className={`bg-slate-700 text-white h-11 w-11 rounded-xl flex items-center justify-center hover:bg-slate-600 transition-all active:scale-95 ${!medicine.isAvailable
                          ? "pointer-events-none opacity-50"
                          : ""
                          }`}
                        aria-label="View product"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* */}
          <div className="mt-3xl flex items-center justify-center gap-2">
            <button className="w-11 h-11 flex items-center justify-center rounded-xl border border-outline-variant/50 hover:bg-surface-container-low transition-all text-outline hover:text-primary">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-11 h-11 flex items-center justify-center rounded-xl bg-primary text-on-primary font-bold shadow-md">
              1
            </button>
            <button className="w-11 h-11 flex items-center justify-center rounded-xl border border-outline-variant/50 hover:bg-surface-container-low transition-all font-semibold hover:text-primary">
              2
            </button>
            <button className="w-11 h-11 flex items-center justify-center rounded-xl border border-outline-variant/50 hover:bg-surface-container-low transition-all font-semibold hover:text-primary">
              3
            </button>
            <span className="px-2 text-outline/50">•••</span>
            <button className="w-11 h-11 flex items-center justify-center rounded-xl border border-outline-variant/50 hover:bg-surface-container-low transition-all font-semibold hover:text-primary">
              12
            </button>
            <button className="w-11 h-11 flex items-center justify-center rounded-xl border border-outline-variant/50 hover:bg-surface-container-low transition-all text-outline hover:text-primary">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Shop;
