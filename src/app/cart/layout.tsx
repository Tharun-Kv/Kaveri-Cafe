import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata(
    "Your Bag",
    "Review your selected Kaveri Cafe menu items and prepare an order enquiry.",
    "/cart"
  ),
  robots: { index: false, follow: true }
};

export default function CartLayout({ children }: { children: ReactNode }) {
  return children;
}
