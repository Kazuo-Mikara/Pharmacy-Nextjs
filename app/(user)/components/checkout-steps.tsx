"use client";

import Link from "next/link";

const STEPS = [
  { id: "cart", label: "Cart", href: "/cart" },
  { id: "review", label: "Review", href: "/checkout/review" },
  { id: "checkout", label: "Checkout", href: "/checkout" },
  { id: "confirmation", label: "Confirmation", href: "/checkout/confirmation" },
] as const;

export type CheckoutStepId = (typeof STEPS)[number]["id"];

export function CheckoutSteps({ current }: { current: CheckoutStepId }) {
  const currentIndex = STEPS.findIndex((s) => s.id === current);

  return (
    <nav
      aria-label="Checkout progress"
      className="flex flex-wrap items-center justify-center gap-2 sm:gap-0 mb-xl"
    >
      {STEPS.map((step, index) => {
        const isComplete = index < currentIndex;
        const isCurrent = step.id === current;
        const isUpcoming = index > currentIndex;

        return (
          <div key={step.id} className="flex items-center">
            {index > 0 && (
              <span
                className={`hidden sm:block w-8 md:w-16 h-px mx-2 ${
                  isComplete ? "bg-primary" : "bg-outline-variant"
                }`}
              />
            )}
            {isUpcoming && current !== "confirmation" ? (
              <span className="flex items-center gap-2 px-3 py-2 rounded-full text-on-surface-variant font-label-md opacity-50">
                <span className="w-7 h-7 rounded-full border border-outline-variant flex items-center justify-center text-body-sm">
                  {index + 1}
                </span>
                <span className="hidden md:inline">{step.label}</span>
              </span>
            ) : (
              <Link
                href={step.href}
                className={`flex items-center gap-2 px-3 py-2 rounded-full font-label-md transition-colors ${
                  isCurrent
                    ? "bg-primary-brand text-on-primary"
                    : isComplete
                      ? "text-primary hover:bg-surface-container"
                      : "text-on-surface-variant"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-body-sm ${
                    isCurrent
                      ? "bg-on-primary/20"
                      : isComplete
                        ? "bg-primary/10"
                        : "border border-outline-variant"
                  }`}
                >
                  {isComplete ? (
                    <span className="material-symbols-outlined text-[16px]">
                      check
                    </span>
                  ) : (
                    index + 1
                  )}
                </span>
                <span className="hidden md:inline">{step.label}</span>
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
