import React from "react";

const Footer = () => {
  return (
    <footer className="bg-surface-container-highest border-t border-outline-variant">
      <div className="w-full py-xl px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between gap-xl">
        <div className="w-1/2">
          <span className="text-headline-md font-headline-md font-bold text-primary block mb-md">
            YZL Pharmacy
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Your trusted partner in healthcare. Providing quality pharmaceutical
            services and medical advice for over 20 years.
          </p>
          <div className="flex gap-md mt-xl">
            <button className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all">
              <span className="material-symbols-outlined text-lg">
                social_leaderboard
              </span>
            </button>
            <button className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-all">
              <span className="material-symbols-outlined text-lg">share</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-xl">
          <div className="flex flex-col gap-sm">
            <h4 className="font-label-md text-label-md text-primary uppercase tracking-wider mb-xs">
              Services
            </h4>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Prescriptions
            </a>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Lab Tests
            </a>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Vaccinations
            </a>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Consultations
            </a>
          </div>
          <div className="flex flex-col gap-sm">
            <h4 className="font-label-md text-label-md text-primary uppercase tracking-wider mb-xs">
              Support
            </h4>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              FAQs
            </a>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Shipping Info
            </a>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Contact Us
            </a>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Help Center
            </a>
          </div>
          <div className="flex flex-col gap-sm">
            <h4 className="font-label-md text-label-md text-primary uppercase tracking-wider mb-xs">
              Legal
            </h4>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-outline-variant py-md px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-md">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          © 2024 YZL Pharmacy. All medical rights reserved.
        </p>
        <div className="flex gap-md">
          <span className="material-symbols-outlined text-outline text-2xl">
            payments
          </span>
          <span className="material-symbols-outlined text-outline text-2xl">
            credit_card
          </span>
          <span className="material-symbols-outlined text-outline text-2xl">
            account_balance_wallet
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
