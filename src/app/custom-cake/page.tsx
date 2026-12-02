"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, CakeSlice, Check, Upload } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { cakeInspirationImages, imageUrl, whatsappHref } from "@/lib/site-data";

const inspirationImages = cakeInspirationImages;

export default function CustomCakePage() {
  const [form, setForm] = useState({ name: "", phone: "", flavour: "", size: "", style: "", preference: "", fulfilment: "", message: "", date: "" });
  const [referenceName, setReferenceName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const requestedDate = new Date(`${form.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (!form.name.trim() || !/^[+()\d\s-]{7,20}$/.test(form.phone.trim()) || !form.date || Number.isNaN(requestedDate.getTime()) || requestedDate < today || !form.flavour || !form.size || !form.preference || !form.fulfilment) {
      setError("Please complete your contact details, flavour, size, preference and requested date.");
      return;
    }
    const lines = [
      "Hello Kaveri Cafe! I'd like to enquire about a custom cake.",
      `Name: ${form.name.trim()}`, `Phone: ${form.phone.trim()}`, `Flavour preference: ${form.flavour}`,
      `Size preference: ${form.size}`, `Egg preference: ${form.preference}`, `Requested date: ${form.date}`,
      `Fulfilment preference: ${form.fulfilment}`,
      form.style ? `Design idea: ${form.style}` : "", form.message ? `Cake message: ${form.message}` : "",
      referenceName ? `Reference image to attach separately: ${referenceName}` : "",
      "Please confirm final pricing, availability and collection/delivery details."
    ].filter(Boolean).join("\n");
    const href = whatsappHref(lines);
    if (!href) {
      setError("WhatsApp enquiries are not set up yet. Your enquiry has not been sent.");
      return;
    }
    window.open(href, "_blank", "noopener,noreferrer");
    setSuccess("If WhatsApp opened, review and send the draft to enquire. Attach your reference image there if needed. If it didn’t, allow pop-ups and try again.");
  }

  return (
    <div className="inner-page cake-page">
      <PageHeading eyebrow="FOR YOUR LITTLE BIG DAY" title="A cake made yours." description="Tell us what you’re dreaming of. We’ll confirm the details, availability and final pricing with you." />
      <section className="cake-inspiration">
        <div className="cake-inspiration-heading"><span className="eyebrow"><i /> A LITTLE CAKE DAYDREAM</span><h2>Bring us your <em>idea.</em></h2><p>Use these illustrative images as inspiration, or bring a reference of your own.</p></div>
        <div className="cake-inspiration-grid">{inspirationImages.map((photo, index) => <div className={`cake-inspiration-image cake-image-${index + 1}`} key={photo.id}><Image src={imageUrl(photo.id, 700)} alt={photo.alt} fill sizes="(max-width: 700px) 45vw, 22vw" /></div>)}</div>
        <p className="small-note">Images are illustrative and do not represent confirmed Kaveri Cafe designs.</p>
      </section>
      <div className="cake-form-layout">
        <div className="cake-form-aside"><span className="cake-icon"><CakeSlice size={22} /></span><h2>Let’s make<br />a little <em>magic.</em></h2><p>Share your preferences below. They’re a starting point for an enquiry, not a confirmed menu or quote.</p><div className="cake-confirm-note"><Check size={16} /><span>Final pricing and availability will be confirmed by the café.</span></div></div>
        <form className="form-card cake-form" onSubmit={submit} noValidate>
          <div className="form-section-heading"><span>01</span><h3>Your celebration</h3></div>
          <div className="form-row">
            <label>Flavour preference <select required value={form.flavour} onChange={(event) => update("flavour", event.target.value)}><option value="">Choose a preference</option><option>Chocolate</option><option>Vanilla</option><option>Red velvet</option><option>Fruit-based</option><option>Other / discuss with café</option></select></label>
            <label>Size preference <select required value={form.size} onChange={(event) => update("size", event.target.value)}><option value="">Choose a preference</option><option>Small (about ½ kg)</option><option>Medium (about 1 kg)</option><option>Large (about 2 kg)</option><option>Other / discuss with café</option></select></label>
          </div>
          <fieldset className="radio-fieldset"><legend>Egg preference</legend><label><input type="radio" name="preference" required checked={form.preference === "Eggless"} onChange={() => update("preference", "Eggless")} /> Eggless preference</label><label><input type="radio" name="preference" checked={form.preference === "Regular"} onChange={() => update("preference", "Regular")} /> Regular preference</label></fieldset>
          <label>Takeout or delivery preference <select required value={form.fulfilment} onChange={(event) => update("fulfilment", event.target.value)}><option value="">Choose a preference</option><option>Takeout</option><option>Delivery</option></select><small className="field-note">The café will confirm scheduling and availability.</small></label>
          <label>Design or theme idea<textarea rows={3} value={form.style} onChange={(event) => update("style", event.target.value)} placeholder="Tell us a little about the look you have in mind..." /></label>
          <label>Message on the cake<input value={form.message} onChange={(event) => update("message", event.target.value)} maxLength={60} placeholder="Optional" /></label>
          <div className="form-row">
            <label>Requested date<input required type="date" value={form.date} onChange={(event) => update("date", event.target.value)} /></label>
            <label className="upload-field">Reference image <span className="upload-button"><Upload size={15} /> {referenceName || "Choose an image"}<input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file && file.size > 5 * 1024 * 1024) { setReferenceName(""); setError("Please choose an image smaller than 5 MB."); event.target.value = ""; return; } setError(""); setReferenceName(file?.name || ""); }} /></span><small>Optional · up to 5 MB · attach in WhatsApp</small></label>
          </div>
          <div className="form-section-heading"><span>02</span><h3>How can we reach you?</h3></div>
          <div className="form-row"><label>Your name<input required autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} /></label><label>Phone number<input required autoComplete="tel" type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="+91 ..." /></label></div>
          {error && <p className="form-message form-error" role="alert">{error}</p>}{success && <p className="form-message form-success" role="status">{success}</p>}
          <button type="submit" className="button button-dark form-submit">Send cake enquiry on WhatsApp <ArrowUpRight size={15} /></button>
          <p className="small-note">Your request is an enquiry only. We’ll need to confirm design, pricing, date and availability.</p>
        </form>
      </div>
    </div>
  );
}
