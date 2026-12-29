import type { Metadata } from "next";
import type { ReactNode } from "react";
import { preconnect } from "react-dom";
import "@fontsource-variable/vazirmatn";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: { default: "نازنین هستم | آموزش زبان ترکی استانبولی", template: "%s | ترکی با نازنین" },
  description: "میخوای زبان ترکی رو یاد بگیری؟ اینجا ترکی استانبولی رو با ویدیو فان یادبگیر؛ با نازنین، دارای مدارک تومر و TTC. ثبت‌نام کلاس‌ها از دایرکت اینستاگرام.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  preconnect("https://www.instagram.com");
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LanguageProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
