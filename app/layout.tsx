
import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope, Inter } from "next/font/google";
import "./globals.css";
import QueryClientProviderWrapper from "@/providers/queryClientProvider";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

import { ApolloProviderWrapper } from "@/providers/apolloProvider"
// Primary Body and System Tracking Font
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Code blocks/Technical data elements layout
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Your Main Brand Display/Headline Font Accent
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "YZL Pharmacy | Your Health, Our Priority",
  description:
    "Certified medical care, swift delivery, and expert pharmaceutical advice tailored to your needs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ApolloProviderWrapper>
      <QueryClientProviderWrapper>
        <html
          lang="en"
          className={cn("h-full", "scroll-smooth", geistSans.variable, geistMono.variable, manrope.variable, "font-sans", inter.variable)}
        >
          <body className="h-full bg-surface text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed">
            <div className="flex flex-col min-h-screen relative">
              <div className="grow w-full">{children}</div>
            </div>
          </body>
        </html>
      </QueryClientProviderWrapper>
    </ApolloProviderWrapper>
  );
}
