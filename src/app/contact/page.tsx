"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { siteConfig, whatsappHref } from "@/lib/site-data";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [enquiry, setEnquiry] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!name.trim() || !enquiry.trim() || !/^[+()\d\s-]{7,20}$/.test(phone.trim()) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      setError("Please enter your name, a valid phone number, and a message. Check your email address if provided.");
      return;
    }
    const body = `Hello Kaveri Cafe,\n\n${enquiry.trim()}\n\nName: ${name.trim()}\nPhone: ${phone.trim()}${email ? `\nEmail: ${email.trim()}` : ""}`;
    if (siteConfig.email) {
      window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Kaveri Cafe enquiry")}&body=${encodeURIComponent(body)}`;
      setSuccess("Your email app should open with a draft. Review and send it to reach the café.");
      return;
    }
    const href = whatsappHref(body);
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
      setSuccess("If WhatsApp opened, review and send the draft to reach the café. If it didn’t, allow pop-ups and try again.");
      return;
    }
    setError("Email and WhatsApp contact details haven’t been configured yet. Your message has not been sent.");
  }

  return (
    <div className="inner-page contact-page">
      <PageHeading eyebrow="WE’RE JUST A HELLO AWAY" title="Let’s talk." description="Planning a visit, asking about a cake, or just saying hello? We’d love to hear from you." />
      <div className="contact-layout">
        <div className="contact-details">
          <span className="eyebrow"><i /> FIND YOUR WAY TO US</span>
          <h2>We’ll save<br />you a <em>seat.</em></h2>
          <div className="contact-info-list">
            <div className="contact-info-item"><span><MapPin size={17} /></span><div><h3>Come find us</h3><p>{siteConfig.address || "Café address will be added once confirmed."}</p><a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer">Open the shared Google result <ArrowUpRight size={13} /></a></div></div>
            <div className="contact-info-item"><span><Phone size={17} /></span><div><h3>Give us a ring</h3>{siteConfig.phone ? <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a> : <p>Phone number coming soon</p>}</div></div>
            <div className="contact-info-item"><span><Mail size={17} /></span><div><h3>Drop us a note</h3>{siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : <p>Email address coming soon</p>}</div></div>
            <div className="contact-info-item"><span><Clock3 size={17} /></span><div><h3>When we’re around</h3><p>{siteConfig.openingHours || "Opening hours coming soon"}</p>{siteConfig.weeklyClosingDay && <p>Closed {siteConfig.weeklyClosingDay}</p>}</div></div>
          </div>
          <div className="maps-card"><div className="map-placeholder"><MapPin size={26} /><span>KAVERI CAFE</span><small>Map pin details to be confirmed</small></div><a href={siteConfig.mapsUrl} target="_blank" rel="noreferrer" className="button button-outline">Open shared result <ArrowUpRight size={15} /></a></div>
          <p className="small-note">The shared Google link opens a Kaveri Cafe search, not a verified café pin. Please confirm the exact location before publishing.</p>
        </div>
        <form className="form-card contact-form" onSubmit={submit} noValidate>
          <span className="eyebrow"><i /> SEND A LITTLE NOTE</span><h2>What’s on<br />your <em>mind?</em></h2>
          <label>Your name<input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} /></label>
          <div className="form-row"><label>Phone number<input required autoComplete="tel" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} /></label><label>Email (optional)<input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label></div>
          <label>Your message<textarea required rows={5} value={enquiry} onChange={(event) => setEnquiry(event.target.value)} placeholder="Tell us how we can help..." /></label>
          {error && <p className="form-message form-error" role="alert">{error}</p>}{success && <p className="form-message form-success" role="status">{success}</p>}
          <button type="submit" className="button button-dark form-submit">Prepare your message <ArrowUpRight size={15} /></button>
          <p className="small-note">This form opens a message draft when a verified contact method is configured. It does not send anything by itself.</p>
          <Link href="/menu" className="text-link">While you’re here, see our menu <ArrowUpRight size={14} /></Link>
        </form>
      </div>
    </div>
  );
}
