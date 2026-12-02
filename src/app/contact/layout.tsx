import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Kaveri Cafe, find the shared Google Maps listing, and prepare an enquiry."
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
