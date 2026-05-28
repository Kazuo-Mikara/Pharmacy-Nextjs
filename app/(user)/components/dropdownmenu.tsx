"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LucideIcon } from "lucide-react";

// ✅ 1. Make href optional since filtering/actions use onClick instead of links
interface DropdownItemConfig {
  type: "item" | "separator";
  label?: string;
  icon?: LucideIcon;
  onClick?: () => void;
  href?: string; // Made optional
  variant?: "default" | "destructive";
}

interface DynamicDropdownProps {
  triggerLabel?: string;
  triggerIcon?: React.ReactNode;
  items: DropdownItemConfig[];
}

export function DynamicDropdown({
  triggerLabel = "Open",
  triggerIcon,
  items,
}: DynamicDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2 select-none">
          {triggerIcon}
          {triggerLabel}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56 bg-on-primary ">
        {items.map((item, index) => {
          if (item.type === "separator") {
            return <DropdownMenuSeparator key={`sep-${index}`} />;
          }

          const IconComponent = item.icon;

          const itemClasses = ` gap-2 cursor-pointer w-full flex items-center  ${
            item.variant === "destructive"
              ? "text-destructive focus:text-destructive focus:bg-destructive/10"
              : ""
          }`;

          if (item.href) {
            return (
              <DropdownMenuItem
                key={`link-${index}-${item.label}`}
                asChild
                className={itemClasses}
              >
                <Link href={item.href}>
                  {IconComponent && (
                    <IconComponent className="h-4 w-4 shrink-0 " />
                  )}
                  <span>{item.label}</span>
                </Link>
              </DropdownMenuItem>
            );
          }

          return (
            <DropdownMenuItem
              key={`action-${index}-${item.label}`}
              onClick={item.onClick}
              className={itemClasses}
            >
              {IconComponent && <IconComponent className="h-4 w-4 shrink-0" />}
              <span>{item.label}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
