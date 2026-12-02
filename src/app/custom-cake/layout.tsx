import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Custom Cake Enquiry",
  description: "Share your custom cake preferences with Kaveri Cafe; final availability and pricing are confirmed by the café."
};

export default function CustomCakeLayout({ children }: { children: ReactNode }) {
  return children;
}
