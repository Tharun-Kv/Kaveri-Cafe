import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Leaf, Sparkles } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { imageUrl } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About Us",
  "Learn about Kaveri Cafe’s welcoming South Indian food experience, inspired by River Kaveri.",
  "/about"
);

export default function AboutPage() {
  return (
    <div className="inner-page">
      <PageHeading eyebrow="INSPIRED BY RIVER KAVERI" title="A place to feel at home." description="Kaveri Cafe brings together South Indian tiffins, meals, rice specialties, savoury snacks and filter coffee." />
      <section className="about-story">
        <div className="about-photo"><Image src={imageUrl("photo-1493857671505-72967e2e2760", 1200)} alt="A sunlit café table set for a relaxed visit" fill sizes="(max-width: 800px) 100vw, 55vw" /><span className="photo-tag">A PLACE FOR EVERYDAY JOY</span></div>
        <div className="about-copy"><span className="eyebrow"><i /> INSPIRED BY RIVER KAVERI</span><h2>Make room<br />for <em>the good stuff.</em></h2><p>Inspired by River Kaveri, the café brings together South Indian tiffins, meals, rice specialties, savoury snacks and hot beverages.</p><p>Come by for an everyday favourite, a meal with family, or a relaxed cup of filter coffee.</p><span className="small-note">Food photos are illustrative and are being replaced with the café’s own photography.</span></div>
      </section>
      <section className="about-values">
        <span className="eyebrow"><i /> WHAT WE HOPE YOU FEEL</span><h2>The little things<br />make a <em>big difference.</em></h2>
        <div className="about-value-grid"><article><Leaf /><h3>Pure vegetarian</h3><p>A vegetarian menu of South Indian tiffins, meals and savoury favourites.</p></article><article><Heart /><h3>Warm hospitality</h3><p>Dine in, take away, or choose delivery for a meal at home.</p></article><article><Sparkles /><h3>A taste of Kaveri</h3><p>Stay for a plate of tiffin favourites or take a moment with filter coffee.</p></article></div>
      </section>
      <section className="about-visit"><div><span className="eyebrow eyebrow-light"><i /> WE’D LOVE TO WELCOME YOU</span><h2>Come by for<br /><em>a little moment.</em></h2></div><Link href="/contact" className="button button-cream">Plan your visit <ArrowUpRight size={15} /></Link><span className="cta-flower">✳</span></section>
    </div>
  );
}
