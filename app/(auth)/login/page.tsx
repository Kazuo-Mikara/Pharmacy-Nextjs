"use client";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import toast from "react-hot-toast";
import { signIn } from "@/lib/auth/auth-client";

const LoginForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";
  const [isLoading, setIsLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      toast.error("Please fill in all input fields.");
      return;
    }

    try {
      setIsLoading(true);

      await toast.promise(
        signIn
          .email({
            email,
            password,
          })
          .then(({ data, error }) => {
            if (error) {
              throw new Error(error.message || "Login failed.");
            }
            return data;
          }),
        {
          loading: "Signing you in...",
          success: (data) => {
            const name = data?.user?.name || "there";
            setTimeout(() => router.push(redirectTo), 1200);
            return `Welcome back, ${name}!`;
          },
          error: (err) => err.message || "Login failed.",
        },
      );
    } catch (err) {
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center">
      <div className="w-full max-w-[480px] bg-white border border-outline-variant shadow-[0px_4px_12px_rgba(15,76,129,0.08)] rounded-lg overflow-hidden flex flex-col">
        <section className="flex flex-col p-lg justify-center border-b md:border-b-0 md:border-r border-outline-variant">
          <div className="mb-xl">
            <p className="font-headline-lg text-[32px] text-primary-brand mb-2">
              Welcome Back
            </p>
            <p className="font-body-md text-on-surface-variant">
              Sign in to manage your prescriptions and health records.
            </p>
          </div>
          <form className="space-y-md" onSubmit={onSubmit}>
            <div className="space-y-xs">
              <label
                className="font-label-md text-on-surface"
                htmlFor="login-email"
              >
                Email Address
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline"
                  data-icon="mail"
                >
                  mail
                </span>
                <input
                  className="w-full pl-10 pr-4 py-3 rounded border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface outline-none transition-all font-body-md"
                  id="login-email"
                  name="email"
                  autoComplete="email"
                  placeholder="name@email.com"
                  type="email"
                  disabled={isLoading}
                />
              </div>
            </div>
            <div className="space-y-xs">
              <div className="flex justify-between items-center">
                <label
                  className="font-label-md text-on-surface"
                  htmlFor="login-password"
                >
                  Password
                </label>
                <a
                  className="text-primary font-label-md hover:underline"
                  href="#"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <span
                  className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline"
                  data-icon="lock"
                >
                  lock
                </span>
                <input
                  className="w-full pl-10 pr-10 py-3 rounded border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface outline-none transition-all font-body-md"
                  id="login-password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  type={passwordVisible ? "text" : "password"}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline cursor-pointer hover:text-primary transition-colors"
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                >
                  {passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button
              className="w-full py-3 px-6 bg-primary-brand text-on-primary font-label-md rounded-lg hover:bg-primary-container transition-colors active:scale-[0.98] duration-150 flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Login"}
              {!isLoading && (
                <span className="material-symbols-outlined" data-icon="login">
                  login
                </span>
              )}
            </button>
            <div className="text-center">
              <span>
                Don&apos;t have account?{" "}
                <Link
                  className="text-primary font-label-md hover:underline"
                  href="/register"
                >
                  Register
                </Link>
              </span>
            </div>
            <div className="flex items-center gap-4 py-2">
              <div className="h-px bg-outline-variant flex-grow"></div>
              <span className="text-on-surface-variant font-label-md">OR</span>
              <div className="h-px bg-outline-variant flex-grow"></div>
            </div>
            <button
              className="w-full py-3 px-6 bg-surface border border-outline text-primary font-label-md rounded-lg hover:bg-surface-container transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              type="button"
              disabled={isLoading}
            >
              <img
                alt="Google"
                className="w-5 h-5"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSGpVKSrU1EQpkGAeanNvIHPoqCuGGet-qp2fW808jsP-7B_kDtveLv9KT6NHYsrrD1X0okyRuYXY4-NG6XJ1bSPYX28H3RfRz07K06gAfXZ2gtD32Y3aOTNlzTYuCIHjbhlvrfbjMaTaaBdNFb3jV0x9vUvLsmaCrEK1d3HTZLXkr3Z_95dtUawlO4aRiKAs-WH_zasE-d1L3v3UjDji04qEb30BHc84_wRP9QMxAocJRL3HB9SkTexEtc4hTKCEbkRODVp04QZE"
              />
              Continue with HealthID
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

const Page = () => (
  <Suspense fallback={<main className="p-xl text-center">Loading…</main>}>
    <LoginForm />
  </Suspense>
);

export default Page;
