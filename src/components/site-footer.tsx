import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-footer">
            <Image className="brand-mark" src="/images/kaveri-menu/kaveri-cafe-mark-hd.png" alt="" aria-hidden="true" width={768} height={769} unoptimized />
            <span className="brand-copy"><strong>Kaveri</strong><small>CAFE</small></span>
          </Link>
          <p>A little taste of happiness,<br />whenever you need it.</p>
        </div>
        <div className="footer-col">
          <span className="footer-label">Find your way</span>
          <Link href="/menu">Our menu</Link><Link href="/about">Our story</Link><Link href="/gallery">Gallery</Link>
        </div>
        <div className="footer-col">
          <span className="footer-label">Let’s connect</span>
          <Link href="/custom-cake">Custom cake orders</Link><Link href="/catering">Catering & bulk orders</Link><Link href="/contact">Contact us</Link>
          {siteConfig.instagramUrl ? <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Instagram <Instagram size={13} /></a> : <span className="muted">Instagram details coming soon</span>}
        </div>
        <div className="footer-note">
          <span className="footer-label">A note before your visit</span>
          <p>Our menu, hours and contact details are being updated. Please check back soon for verified information.</p>
          <Link href="/contact" className="text-link">Get in touch <ArrowUpRight size={14} /></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Kaveri Cafe</span>
        <span>Made for little everyday joys <span className="footer-flower">✳</span></span>
        <a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={13} /> Find us on Google</a>
      </div>
      <p className="image-disclaimer">Menu imagery is from the cafe’s supplied menu. Interior and custom-cake photos are illustrative.</p>
    </footer>
  );
}
