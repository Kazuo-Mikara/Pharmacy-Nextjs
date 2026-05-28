"use client";

import { StockBadge } from "@/app/(user)/components/stock-badge";
import { useGetMedicineById } from "@/lib/hooks/medicineHook";
import { useCartStore } from "@/lib/cart/store";
import {
  validateOrderQuantity,
  type MedicineWithStock,
} from "@/lib/medicine/stock";
import { ShoppingCart, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import toast from "react-hot-toast";

function toCartPayload(product: MedicineWithStock) {
  return {
    medicineId: product.id,
    brandName: product.brandName,
    packingSize: product.packingSize,
    price: product.price,
    imageName: product.imageName,
    category: product.category,
    maxOrderQty: product.maxOrderQty,
    stockAvailable: product.quantity,
  };
}

const Page = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const router = useRouter();
  const { data: medicine, isLoading, error } = useGetMedicineById(id);
  const addItem = useCartStore((s) => s.addItem);
  const [orderQty, setOrderQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "specs">(
    "description",
  );

  const product = medicine as MedicineWithStock | undefined;

  useEffect(() => {
    if (product?.isAvailable) setOrderQty(1);
    else setOrderQty(0);
  }, [product?.id, product?.isAvailable]);

  const maxQty = product?.maxOrderQty ?? 0;
  const isAvailable = product?.isAvailable ?? false;

  const clampQty = (qty: number) => {
    if (maxQty <= 0) return 0;
    return Math.min(Math.max(1, qty), maxQty);
  };

  const handleQtyChange = (next: number) => {
    setOrderQty(clampQty(next));
  };

  const validateAndAdd = (): boolean => {
    if (!product) return false;
    const check = validateOrderQuantity(product.quantity, orderQty);
    if (!check.ok) {
      toast.error(check.message);
      return false;
    }
    addItem(toCartPayload(product), orderQty);
    return true;
  };

  const handleAddToCart = () => {
    if (!validateAndAdd() || !product) return;
    toast.success(`Added ${orderQty} × ${product.brandName} to cart`);
  };

  const handleBuyNow = () => {
    if (!validateAndAdd()) return;
    router.push("/checkout/review");
  };

  if (isLoading)
    return (
      <div className="p-xl text-center font-label-md max-w-container-max mx-auto">
        Loading medicine details...
      </div>
    );
  if (error || !product)
    return (
      <div className="p-xl text-center text-error font-label-md max-w-container-max mx-auto">
        Medicine not found.{" "}
        <Link href="/shop" className="text-primary underline">
          Back to shop
        </Link>
      </div>
    );

  return (
    <main className="max-w-container-max mx-auto px-margin-desktop py-xl">
      <nav className="flex flex-wrap items-center gap-xs text-on-surface-variant font-label-md mb-lg">
        <Link className="hover:text-primary" href="/">
          Home
        </Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <Link className="hover:text-primary" href="/shop">
          Shop
        </Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-on-surface-variant">{product.category}</span>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-on-surface font-semibold">{product.brandName}</span>
      </nav>

      <div className="grid grid-cols-12 gap-gutter">
        <div className="col-span-12 lg:col-span-8 space-y-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
            <div className="space-y-md">
              <div className="aspect-square bg-white border border-outline-variant rounded-2xl overflow-hidden relative shadow-sm">
                <img
                  alt={product.brandName}
                  className="w-full h-full object-cover"
                  src={`/images/category${product.imageName}`}
                />
                <div className="absolute top-4 left-4">
                  <StockBadge
                    status={product.stockStatus}
                    label={product.stockLabel}
                    size="md"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-secondary font-label-md tracking-wider uppercase mb-sm">
                {product.category}
              </span>
              <h1 className="font-headline-lg text-headline-lg text-on-background mb-base">
                {product.brandName}
              </h1>
              <p className="text-on-surface-variant font-body-md mb-xs">
                {product.packingSize}
              </p>
              {product.manufacturer && (
                <p className="text-on-surface-variant font-body-sm mb-lg">
                  {product.manufacturer}
                </p>
              )}

              <div className="bg-surface-container-low p-lg rounded-2xl border border-outline-variant">
                <div className="flex items-baseline gap-sm mb-sm">
                  <span className="font-price-lg text-price-lg text-primary">
                    {product.price.toLocaleString("en-US")} MMK
                  </span>
                </div>
                <p className="font-body-sm text-on-surface-variant mb-lg">
                  {product.quantity > 0
                    ? `${product.quantity} units in stock`
                    : "Out of stock"}
                  {product.stockStatus === "low_stock" && " — order soon"}
                </p>

                <div className="flex items-center gap-md mb-lg">
                  <div className="flex items-center border border-outline-variant rounded-full bg-surface">
                    <button
                      type="button"
                      disabled={!isAvailable || orderQty <= 1}
                      onClick={() => handleQtyChange(orderQty - 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-surface-variant rounded-l-full disabled:opacity-40"
                    >
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <input
                      className="w-12 text-center bg-transparent border-none focus:ring-0 font-label-md"
                      min={isAvailable ? 1 : 0}
                      max={maxQty}
                      type="number"
                      value={isAvailable ? orderQty : 0}
                      disabled={!isAvailable}
                      onChange={(e) =>
                        handleQtyChange(parseInt(e.target.value, 10) || 1)
                      }
                    />
                    <button
                      type="button"
                      disabled={!isAvailable || orderQty >= maxQty}
                      onClick={() => handleQtyChange(orderQty + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-surface-variant rounded-r-full disabled:opacity-40"
                    >
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <span className="text-on-surface-variant font-label-md text-body-sm">
                    {isAvailable ? `Max ${maxQty} per order` : "Unavailable"}
                  </span>
                </div>

                <div className="flex flex-col gap-sm">
                  <button
                    type="button"
                    disabled={!isAvailable}
                    onClick={handleBuyNow}
                    className="w-full bg-primary-brand text-on-primary font-label-md py-4 rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-sm disabled:opacity-50"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Buy Now
                  </button>
                  <button
                    type="button"
                    disabled={!isAvailable}
                    onClick={handleAddToCart}
                    className="w-full bg-inverse-surface text-on-primary font-label-md py-4 rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-sm disabled:opacity-50"
                  >
                    <ShoppingBasket className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <Link
                    href="/cart"
                    className="text-center font-label-md text-primary hover:underline py-2"
                  >
                    View cart
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-outline-variant flex gap-xl">
            <button
              type="button"
              onClick={() => setActiveTab("description")}
              className={`pb-4 font-label-md whitespace-nowrap border-b-2 transition-colors ${
                activeTab === "description"
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-primary"
              }`}
            >
              Description
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("specs")}
              className={`pb-4 font-label-md whitespace-nowrap border-b-2 transition-colors ${
                activeTab === "specs"
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-primary"
              }`}
            >
              Specifications
            </button>
          </div>

          {activeTab === "description" ? (
            <div className="space-y-md">
              <h2 className="font-headline-md text-headline-md">About this product</h2>
              <p className="text-on-surface-variant font-body-md leading-relaxed">
                {product.indication || "No description available."}
              </p>
            </div>
          ) : (
            <div className="bg-surface-container-high p-lg rounded-xl max-w-xl">
              <dl className="space-y-sm">
                <div className="flex justify-between border-b border-outline-variant pb-2">
                  <dt className="text-on-surface-variant font-body-sm">Stock</dt>
                  <dd className="font-label-md">
                    {product.quantity} units ({product.stockLabel})
                  </dd>
                </div>
                <div className="flex justify-between border-b border-outline-variant pb-2">
                  <dt className="text-on-surface-variant font-body-sm">Country</dt>
                  <dd className="font-label-md">{product.country || "—"}</dd>
                </div>
                <div className="flex justify-between border-b border-outline-variant pb-2">
                  <dt className="text-on-surface-variant font-body-sm">Expiry</dt>
                  <dd className="font-label-md">{product.expiryDate || "—"}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-on-surface-variant font-body-sm">Bonus</dt>
                  <dd className="font-label-md">{product.bonus || "—"}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        <aside className="col-span-12 lg:col-span-4 space-y-md">
          <div className="bg-primary-brand text-on-primary p-lg rounded-2xl space-y-md">
            <h3 className="font-headline-md">Why buy from YZL?</h3>
            <ul className="space-y-sm font-body-sm">
              <li className="flex gap-sm items-start">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                  verified_user
                </span>
                Genuine pharmaceutical-grade medicines
              </li>
              <li className="flex gap-sm items-start">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                  local_shipping
                </span>
                Free delivery on qualifying orders
              </li>
              <li className="flex gap-sm items-start">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                  support_agent
                </span>
                Pharmacist support available
              </li>
            </ul>
          </div>
          <div className="bg-surface-container border border-outline-variant p-md rounded-xl">
            <h4 className="font-label-md mb-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-[18px]">info</span>
              Ordering
            </h4>
            <p className="font-body-sm text-on-surface-variant">
              Add items to your cart, review your order, then complete checkout.
              Stock is reserved when you place your order.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Page;
