import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Your Bag",
  description: "Review your Kaveri Cafe selections and prepare an order enquiry."
};

export default function CartLayout({ children }: { children: ReactNode }) {
  return children;
}
