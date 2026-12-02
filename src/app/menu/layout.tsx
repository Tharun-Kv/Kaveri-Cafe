import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Our Menu",
  description: "Explore Kaveri Cafe's menu categories and discover something for every mood."
};

export default function MenuLayout({ children }: { children: ReactNode }) {
  return children;
}
