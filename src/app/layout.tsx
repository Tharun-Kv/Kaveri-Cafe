import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  DM_Sans,
  Fraunces,
  Noto_Sans_Devanagari,
  Noto_Sans_Kannada,
  Noto_Sans_Telugu
} from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ChatAssistant } from "@/components/chat-assistant";
import { Providers } from "@/app/providers";
import { createRestaurantSchema, JsonLd, pageMetadata, publicSiteUrl } from "@/lib/seo";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});
const kannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  variable: "--font-kannada",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});
const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-telugu",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  ...(publicSiteUrl ? { metadataBase: new URL(publicSiteUrl) } : {}),
  ...pageMetadata(
    "South Indian Breakfast, Dosa & Filter Coffee",
    "Explore Kaveri Cafe’s official menu of South Indian tiffins, idli, dosa, Karnataka meals, rice specialties, savoury snacks and filter coffee, with listed prices.",
    "/",
    "/images/kaveri-menu/meals.webp"
  ),
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  title: { default: "Kaveri Cafe | South Indian Breakfast, Dosa & Filter Coffee", template: "%s | Kaveri Cafe" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" }
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${kannada.variable} ${devanagari.variable} ${telugu.variable}`}>
        <JsonLd data={createRestaurantSchema()} />
        <Providers>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </Providers>
        <ChatAssistant />
      </body>
    </html>
  );
}
