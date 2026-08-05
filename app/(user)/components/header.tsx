"use client";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth/auth-client";
import { useState } from "react";
import {
  UserIcon,
  LogOutIcon,
  CreditCardIcon,
  SettingsIcon,
  User,
  PackageSearch,
} from "lucide-react";
import { DynamicDropdown } from "./dropdownmenu";
import { getCartItemCount, useCartStore } from "@/lib/cart/store";
import { Button } from "@/components/ui/button";

const Header = () => {
  const cartCount = useCartStore((s) => getCartItemCount(s.items));
  // 4. Clean, unified layout data layer mapping
  const accountMenuConfig = [
    {
      type: "item",
      label: "Profile",
      icon: UserIcon,
    },

    {
      type: "item",
      label: "Account",
      icon: CreditCardIcon,
    },
    {
      type: "item",
      label: "My Orders",
      icon: PackageSearch,
      href: "/orders",
    },
    {
      type: "item",
      label: "Setting",
      icon: SettingsIcon,
    },
    {
      type: "item",
      label: "Logout",
      icon: LogOutIcon,
    },
  ];

  const path = usePathname();
  const { data } = useSession();
  // console.log(data);
  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const searchInput = e.currentTarget.querySelector("input");
    const query = searchInput?.value.trim();
    if (query) {
      // Redirect to shop with search query
      window.location.href = `/shop?search=${encodeURIComponent(query)}`;
    }
  };
  // console.log(path);
  const activePath = (currentpath: string) => {
    if (currentpath === "/") {
      return path === "/"
        ? "text-primary-brand border-b-2 border-primary-brand"
        : "";
    }
    if (path.includes(currentpath)) {
      return "text-primary-brand border-b-2 border-primary-brand";
    }

    return "";
  };

  return (
    <header className="bg-surface border-b border-outline-variant fixed top-0 w-full z-50">
      <nav className="flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-xl">
          <span className="text-headline-md font-headline-md font-bold text-primary">
            YZL Pharmacy
          </span>
          <div className="hidden md:flex gap-lg items-center">
            <Link
              className={`font-label-md text-label-md ${activePath("/")}  hover:text-primary transition-colors`}
              href="/"
            >
              Home
            </Link>
            <Link
              className={`font-label-md text-label-md ${activePath("/shop")}  hover:text-primary transition-colors`}
              href="/shop"
            >
              Shop
            </Link>
            <Link
              className={`font-label-md text-label-md ${activePath("/prescription")}  hover:text-primary transition-colors`}
              href="/prescription"
            >
              Prescriptions
            </Link>
            <Link
              className={`font-label-md text-label-md ${activePath("/health-advice")}  hover:text-primary transition-colors`}
              href="/health-advice"
            >
              Health Advice
            </Link>
            <Link
              className={`font-label-md text-label-md ${activePath("/services")}  hover:text-primary transition-colors`}
              href="/services"
            >
              Services
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-md">
          <div className="relative hidden lg:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
              search
            </span>
            <input
              className="bg-surface-container-low border border-outline-variant rounded-full pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-body-sm font-body-sm"
              placeholder="Search medicines..."
              type="text"
            />
          </div>
          <Link
            href="/cart"
            className="relative p-2 text-on-surface-variant hover:text-primary transition-colors active:scale-95 duration-150"
            aria-label="Shopping cart"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-error text-on-error text-[10px] font-bold flex items-center justify-center">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
          <div>
            {
              data?.user ? (
                <DynamicDropdown
                  triggerLabel={data?.user.name.charAt(0)}
                  items={accountMenuConfig}
                />
              ) : (
                <Button onClick={() => { window.location.href = "/login" }} variant="outline">Login</Button>
              )
            }
          </div>
          <button className="md:hidden p-2">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
