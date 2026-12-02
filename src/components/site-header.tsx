"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/cart-provider";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Our menu" },
  { href: "/catering", label: "Catering" },
  { href: "/about", label: "About us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/custom-cake", label: "Custom cakes" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header${pathname === "/" ? " site-header-home" : ""}`}>
      <div className="announcement">
        <span>A warm little corner for everyday moments</span>
        <span className="announcement-dot">✳</span>
        <span>Thoughtfully made, always welcoming</span>
      </div>
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="Kaveri Cafe home" onClick={() => setOpen(false)}>
          <Image className="brand-mark" src="/images/kaveri-menu/kaveri-cafe-mark-hd.png" alt="" aria-hidden="true" width={768} height={769} unoptimized />
          <span className="brand-copy"><strong>Kaveri</strong><small>CAFE</small></span>
        </Link>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link className="nav-cart-mobile" href="/cart" onClick={() => setOpen(false)}>
            Your bag <span>{count}</span>
          </Link>
        </nav>
        <div className="nav-actions">
          <Link href="/cart" className="cart-link" aria-label={`Cart, ${count} items`}>
            <ShoppingBag size={18} strokeWidth={1.7} /><span className="cart-count">{count}</span>
          </Link>
          <Link href="/cart" className="button button-dark nav-order">Start an order <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </header>
  );
}
