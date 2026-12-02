import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Find Kaveri Cafe’s configured contact details and prepare an enquiry. Confirm the cafe address and opening hours before visiting.",
  "/contact"
);

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
