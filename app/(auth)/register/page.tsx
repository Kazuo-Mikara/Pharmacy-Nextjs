"use client";
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp, useSession } from "@/lib/auth/auth-client";
import toast from "react-hot-toast";

const Page = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false); // Lock click spamming
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const handlePasswordVisibility = () => setPasswordVisible(!passwordVisible);
  const handleConfirmPasswordVisibility = () =>
    setConfirmPasswordVisible(!confirmPasswordVisible);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    const form = e.currentTarget;
    const targetFormData = new FormData(form);

    const fullName = targetFormData.get("fullName") as string;
    const email = targetFormData.get("email") as string;
    const password = targetFormData.get("password") as string;
    const confirmPassword = targetFormData.get("confirmPassword") as string;
    const tosCheck = targetFormData.get("tos") as string;

    // 1. Validation Guards with React Hot Toast
    if (!fullName || !email || !password || !confirmPassword) {
      toast.error("Please fill in all input fields.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (!tosCheck) {
      toast.error("You must agree to the Terms of Service.");
      return;
    }

    try {
      setIsLoading(true);

      // 2. Initialize Toast Loading Promise Instance
      await toast.promise(
        signUp
          .email({
            email: email,
            password: password,
            name: fullName,
          })
          .then(({ data, error }) => {
            if (error) {
              throw new Error(error.message || "Registration failed.");
            }
            return data;
          }),
        {
          loading: "Creating secure account catalog...",
          success: () => {
            // 3. Navigate home on complete success pass
            setTimeout(() => router.push("/"), 1200);
            return `Welcome aboard, ${fullName}!`;
          },
          error: (err) => err.message || "Registration broken.",
        },
      );
    } catch (err) {
      console.error("Network Exception:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center px-margin-mobile py-xl md:py-3xl">
      <div className="w-full max-w-[480px] bg-white border border-outline-variant shadow-[0px_4px_12px_rgba(15,76,129,0.08)] rounded-lg overflow-hidden flex flex-col">
        {/* Hero Graphic */}
        <div className="h-24 w-full bg-primary-brand relative flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute top-0 left-0 w-full h-full"
              style={{
                background:
                  "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 40px)",
              }}
            ></div>
          </div>
          <div className="relative z-10 flex flex-col items-center">
            <h1 className="font-headline-md text-headline-md text-on-primary font-bold">
              Create Account
            </h1>
          </div>
        </div>

        {/* Form Container */}
        <div className="p-lg md:p-xl flex flex-col gap-lg">
          <div className="flex flex-col gap-base">
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Join YZL Pharmacy for personalized healthcare management and
              prescriptions tracking.
            </p>
          </div>
          <form className="flex flex-col gap-md" onSubmit={onSubmit}>
            {/* Full Name */}
            <div className="flex flex-col gap-xs">
              <label
                className="font-label-md text-label-md text-on-surface"
                htmlFor="full_name"
              >
                Full Name
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                  person
                </span>
                <input
                  className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-body-md text-on-surface"
                  id="full_name"
                  autoComplete="name"
                  placeholder="Johnathan Doe"
                  name="fullName"
                  type="text"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-xs">
              <label
                className="font-label-md text-label-md text-on-surface"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                  mail
                </span>
                <input
                  className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-body-md text-on-surface"
                  id="email"
                  autoComplete="email"
                  placeholder="email@healthcare.com"
                  name="email"
                  type="email"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {/* Password */}
              <div className="flex flex-col gap-xs">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="password"
                >
                  Password
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                    lock
                  </span>
                  <input
                    className="w-full pl-10 pr-10 py-2 bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-body-md text-on-surface"
                    id="password"
                    name="password"
                    autoComplete="new-password"
                    type={passwordVisible ? "text" : "password"}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={handlePasswordVisibility}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-outline text-[20px] cursor-pointer hover:text-primary transition-colors"
                  >
                    {passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="flex flex-col gap-xs">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="confirm_password"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                    verified_user
                  </span>
                  <input
                    className="w-full pl-10 pr-10 py-2 bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-body-md text-on-surface"
                    id="confirm_password"
                    name="confirmPassword"
                    autoComplete="new-password"
                    type={confirmPasswordVisible ? "text" : "password"}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={handleConfirmPasswordVisibility}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-outline text-[20px] cursor-pointer hover:text-primary transition-colors"
                  >
                    {confirmPasswordVisible ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* TOS Checkbox */}
            <div className="flex items-start gap-sm pt-base">
              <input
                className="mt-1 w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary cursor-pointer"
                id="tos"
                name="tos"
                type="checkbox"
                disabled={isLoading}
              />
              <label
                className="font-body-sm text-body-sm text-on-surface-variant cursor-pointer select-none"
                htmlFor="tos"
              >
                I agree to the{" "}
                <a
                  className="text-primary hover:underline transition-all"
                  href="#"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  className="text-primary hover:underline transition-all"
                  href="#"
                >
                  Privacy Policy
                </a>{" "}
                regarding my medical data.
              </label>
            </div>

            {/* CTA Button */}
            <button
              disabled={isLoading}
              className="mt-md w-full bg-primary-brand text-on-primary py-3 rounded-lg font-label-md text-label-md flex items-center justify-center gap-sm hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all duration-150 shadow-sm"
              type="submit"
            >
              {isLoading ? "Creating Account..." : "Create Account"}
              {!isLoading && (
                <span className="material-symbols-outlined text-[20px]">
                  arrow_forward
                </span>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="flex flex-col items-center gap-sm pt-md border-t border-outline-variant">
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Already have an account?{" "}
              <Link
                className="text-primary font-bold hover:underline transition-all"
                href="/login"
              >
                Login Here
              </Link>
            </p>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="bg-surface-container py-sm px-lg flex items-center justify-center gap-base">
          <span className="material-symbols-outlined text-secondary text-[16px]">
            verified
          </span>
          <span className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-wider">
            HIPAA Compliant Secure Server
          </span>
        </div>
      </div>
    </main>
  );
};

export default Page;
