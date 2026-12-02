import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  DM_Sans,
  Lora,
  Noto_Sans_Devanagari,
  Noto_Sans_Kannada,
  Noto_Sans_Telugu
} from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Providers } from "@/app/providers";
import { siteConfig } from "@/lib/site-data";
import "./globals.css";

const display = Lora({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], variable: "--font-kannada", weight: ["400", "500", "600", "700"] });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", weight: ["400", "500", "600", "700"] });
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], variable: "--font-telugu", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: { default: "Kaveri Cafe | A Little Taste of Happiness", template: "%s | Kaveri Cafe" },
  description: "Explore pure vegetarian South Indian tiffin and meals, Chinese dishes, tea and coffee at Kaveri Cafe.",
  openGraph: {
    title: "Kaveri Cafe | A Little Taste of Happiness",
    description: "Explore pure vegetarian South Indian tiffin and meals, Chinese dishes, tea and coffee at Kaveri Cafe.",
    type: "website",
    images: [{ url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=82", width: 1200, height: 800, alt: "A cup of coffee and a café treat" }]
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const businessJsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: siteConfig.name
  };

  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${kannada.variable} ${devanagari.variable} ${telugu.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
        <Providers>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
