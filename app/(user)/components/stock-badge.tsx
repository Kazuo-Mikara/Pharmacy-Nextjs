import type { StockStatus } from "@/lib/medicine/stock";

const STOCK_STYLES: Record<StockStatus, string> = {
  in_stock:
    "bg-on-secondary-container text-on-secondary",
  low_stock:
    "bg-tertiary-container text-on-tertiary-container",
  out_of_stock: "bg-error-container text-on-error-container",
};

export function StockBadge({
  status,
  label,
  size = "sm",
}: {
  status: StockStatus;
  label: string;
  size?: "sm" | "md";
}) {
  const sizeClass =
    size === "md"
      ? "text-label-md px-3 py-1"
      : "text-[10px] px-2.5 py-1";

  return (
    <span
      className={`font-bold uppercase tracking-wider rounded-full flex items-center gap-1 shadow-sm ${sizeClass} ${STOCK_STYLES[status]}`}
    >
      {status === "in_stock" && (
        <span className="w-1 h-1 rounded-full bg-current animate-pulse" />
      )}
      {label}
    </span>
  );
}
