"use client";
import React from "react";
import { useGetAllOrders } from "@/lib/hooks/ordersHook";
import Link from "next/link";

const Page = () => {
  const { data, isLoading, error } = useGetAllOrders();

  if (isLoading) {
    return <div className="p-8 text-center">Loading your orders...</div>;
  }
  if (error) {
    return (
      <div className="p-8 text-destructive text-center">
        Failed to load order history.
      </div>
    );
  }

  const orderList = data?.orders || [];

  return (
    <main className="mt-24 mb-3xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <header className="mb-xl">
        <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xs">
          Your Orders
        </h1>
        <p className="font-body-md text-on-surface-variant">
          Track, manage, and reorder your prescriptions and healthcare
          essentials. Access your full medical order history securely.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Filter & Orders Section */}
        <div className="lg:col-span-9 space-y-lg">
          {/* Search & Filters Controls */}
          <section className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl flex flex-wrap gap-md items-center justify-between">
            <div className="flex flex-wrap gap-sm items-center">
              <div className="relative">
                <select className="appearance-none bg-surface-container-low border border-outline-variant rounded-lg px-4 py-2 pr-10 font-label-md text-on-surface focus:outline-none focus:border-primary cursor-pointer">
                  <option>Last 3 months</option>
                  <option>2023</option>
                  <option>2022</option>
                  <option>Older</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-sm">
                  expand_more
                </span>
              </div>
              <div className="relative">
                <select className="appearance-none bg-surface-container-low border border-outline-variant rounded-lg px-4 py-2 pr-10 font-label-md text-on-surface focus:outline-none focus:border-primary cursor-pointer">
                  <option>All Statuses</option>
                  <option>Confirmed</option>
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline text-sm">
                  filter_list
                </span>
              </div>
            </div>
            <span className="font-label-md text-on-surface-variant">
              Showing {orderList.length}{" "}
              {orderList.length === 1 ? "order" : "orders"}
            </span>
          </section>

          {/* Orders List Pipeline */}
          <div className="space-y-md">
            {orderList.length === 0 ? (
              <div className="text-center py-12 border border-dashed rounded-xl text-on-surface-variant">
                You haven't placed any medical orders yet.
              </div>
            ) : (
              orderList.map((order: any) => {
                // Safe evaluation of items inside this specific order record block
                const itemsArray = order.items || [];
                const firstItemName =
                  itemsArray[0]?.brandName || "Medical Items Batch";
                const remainingItemsCount = itemsArray.length - 1;

                // Format timestamp beautifully to a local presentation string
                const formattedDate = new Date(
                  order.createdAt,
                ).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                });

                return (
                  <div
                    key={order.id}
                    className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:border-primary/50 transition-colors group"
                  >
                    {/* Card Header Info Strip */}
                    <div className="bg-surface-container-low p-md border-b border-outline-variant flex flex-wrap justify-between items-center gap-md">
                      <div className="flex gap-xl">
                        <div>
                          <p className="font-label-md text-outline uppercase tracking-wider text-[10px]">
                            Order Date
                          </p>
                          <p className="font-body-md font-bold text-on-surface">
                            {formattedDate}
                          </p>
                        </div>
                        <div>
                          <p className="font-label-md text-outline uppercase tracking-wider text-[10px]">
                            Total
                          </p>
                          <p className="font-body-md font-bold text-on-surface">
                            {order.totalPrice.toLocaleString()} MMK
                          </p>
                        </div>
                        <div>
                          <p className="font-label-md text-outline uppercase tracking-wider text-[10px]">
                            Order ID Reference
                          </p>
                          <p className="font-body-md font-bold text-on-surface">
                            {order.orderNumber}
                          </p>
                        </div>
                      </div>

                      {/* Status Badging */}
                      <span
                        className={`px-3 py-1 rounded-full font-label-md flex items-center gap-1 capitalize text-xs font-semibold ${
                          order.orderStatus === "confirmed"
                            ? "bg-blue-50 text-blue-600"
                            : order.orderStatus === "cancelled"
                              ? "bg-red-50 text-red-600"
                              : "bg-green-50 text-green-600"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            order.orderStatus === "confirmed"
                              ? "bg-blue-500"
                              : order.orderStatus === "cancelled"
                                ? "bg-red-500"
                                : "bg-green-500"
                          }`}
                        ></span>
                        {order.orderStatus}
                      </span>
                    </div>

                    {/* Card Body Products Summary */}
                    <div className="p-md flex flex-col md:flex-row justify-between items-start md:items-center gap-lg">
                      <div className="flex gap-md items-center">
                        <div className="w-16 h-16 bg-surface-container-high rounded-lg flex items-center justify-center overflow-hidden border">
                          <img
                            alt="Medicine Prescription Item Thumbnail"
                            className="w-full h-full object-cover"
                            src={
                              itemsArray[0]?.productImage ||
                              "https://lh3.googleusercontent.com/aida-public/AB6AXuBO40wHLHlIC8h4GYGD10MBmGex_Y4-tntAQAF0vLCH1_LJpxnUpgVXB6d4VtZcT4z9ShNJdJW8sjrL_jk6tr4esShHMsyxcRFyUDeM-2xxdr-mDCZ8F1rb2ORoUW2vfUiQA7EP9O_gO6Bnw9EsPzrfO1Sfi4Fq-zoW_cvvHjW2I1h3_JPjdIqIu1wjRG5PM7rLxQnw9FUXzutkT9qnYcXQsW4IE-BBHoWN706H0WVKG005mvxr8HV9fHqB8yeGmNBM_6DafBOk3aU"
                            }
                          />
                        </div>
                        <div>
                          <p className="font-body-md font-bold text-on-surface">
                            {firstItemName}
                          </p>
                          {remainingItemsCount > 0 && (
                            <p className="font-body-sm text-on-surface-variant">
                              + {remainingItemsCount} other{" "}
                              {remainingItemsCount === 1 ? "item" : "items"}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Interactive Triggers */}
                      <div className="flex gap-sm w-full md:w-auto">
                        <Link
                          href={`/orders/${order.orderNumber}`}
                          className="flex-1 md:flex-none px-md py-2 border border-primary text-primary rounded-lg font-label-md hover:bg-primary/5 transition-all active:scale-95"
                        >
                          View Details
                        </Link>
                        <button className="flex-1 md:flex-none px-md py-2 bg-primary-brand text-white rounded-lg font-label-md hover:opacity-90 transition-all active:scale-95">
                          Reorder
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Sidebar Panel Layout */}
        <aside className="lg:col-span-3 space-y-lg">
          {/* Help & Support Widget */}
          <div className="bg-primary-brand text-white p-lg rounded-xl shadow-lg relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <span className="material-symbols-outlined text-9xl">
                support_agent
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-sm">
              Need Help?
            </h3>
            <p className="font-body-sm mb-lg text-primary-fixed">
              Our pharmacists are available for consultations and order
              assistance.
            </p>
            <div className="space-y-md relative z-10">
              <a
                className="flex items-center gap-sm font-label-md hover:underline"
                href="#"
              >
                <span className="material-symbols-outlined">call</span>{" "}
                1-800-YZL-HELP
              </a>
              <a
                className="flex items-center gap-sm font-label-md hover:underline"
                href="#"
              >
                <span className="material-symbols-outlined">chat</span> Live
                Health Chat
              </a>
              <a
                className="flex items-center gap-sm font-label-md hover:underline"
                href="#"
              >
                <span className="material-symbols-outlined">help</span> FAQs &
                Guides
              </a>
            </div>
            <button className="mt-xl w-full py-2 bg-white text-primary-brand rounded-lg font-label-md font-bold hover:bg-primary-fixed transition-colors">
              Contact Us
            </button>
          </div>

          {/* Quick Actions Actions Card */}
          <div className="bg-surface-container border border-outline-variant p-lg rounded-xl">
            <h3 className="font-label-md text-on-surface uppercase tracking-wider mb-md">
              Quick Actions
            </h3>
            <ul className="space-y-sm">
              <li>
                <a
                  className="flex items-center justify-between p-sm hover:bg-white rounded-lg transition-colors group"
                  href="#"
                >
                  <span className="font-body-md text-on-surface-variant group-hover:text-primary">
                    Download Statements
                  </span>
                  <span className="material-symbols-outlined text-outline">
                    download
                  </span>
                </a>
              </li>
              <li>
                <a
                  className="flex items-center justify-between p-sm hover:bg-white rounded-lg transition-colors group"
                  href="#"
                >
                  <span className="font-body-md text-on-surface-variant group-hover:text-primary">
                    Update Insurance
                  </span>
                  <span className="material-symbols-outlined text-outline">
                    description
                  </span>
                </a>
              </li>
              <li>
                <a
                  className="flex items-center justify-between p-sm hover:bg-white rounded-lg transition-colors group"
                  href="#"
                >
                  <span className="font-body-md text-on-surface-variant group-hover:text-primary">
                    Manage Delivery Address
                  </span>
                  <span className="material-symbols-outlined text-outline">
                    location_on
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Page;
