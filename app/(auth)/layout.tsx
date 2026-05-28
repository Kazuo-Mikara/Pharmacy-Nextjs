import React from "react";
import { Toaster } from "react-hot-toast";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="font-body-md text-on-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
      <header className="bg-surface w-full docked full-width top-0 border-b border-outline-variant z-50">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="flex items-center gap-base">
            <span className="material-symbols-outlined text-primary text-headline-md">
              medical_services
            </span>
            <span className="text-headline-md font-headline-md font-bold text-primary">
              YZL Pharmacy
            </span>
          </div>
          <div className="hidden md:flex items-center gap-md">
            <span className="text-on-surface-variant font-label-md text-label-md">
              Clinical Precision. Professional Care.
            </span>
          </div>
        </div>
      </header>
      <div className="bg-surface-container-low">
        <div className="min-h-screen flex items-center justify-center p-margin-mobile md:p-0">
          <Toaster position="top-center" reverseOrder={false} />
          {children}
        </div>
      </div>
      <footer className="w-full py-xl px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between border-t border-outline-variant">
        <div className="flex flex-col gap-base mb-md md:mb-0">
          <span className="text-primary font-bold font-headline-md">
            YZL Pharmacy
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            © 2024 YZL Pharmacy. All medical rights reserved. Licensed
            pharmaceutical provider.
          </p>
        </div>
        <div className="flex flex-wrap gap-lg items-center">
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Terms of Service
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Contact Us
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            FAQs
          </a>
        </div>
      </footer>
    </div>
  );
};

export default layout;
