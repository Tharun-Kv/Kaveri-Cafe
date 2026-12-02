"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, whatsappHref } from "@/lib/site-data";

type CateringForm = {
  name: string;
  phone: string;
  eventType: string;
  servings: string;
  date: string;
  fulfilment: string;
  address: string;
  menuRequest: string;
  notes: string;
};

const initialForm: CateringForm = {
  name: "",
  phone: "",
  eventType: "",
  servings: "",
  date: "",
  fulfilment: "",
  address: "",
  menuRequest: "",
  notes: ""
};

export function CateringEnquiryForm() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function update(key: keyof CateringForm, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const requestedDate = new Date(`${form.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const servings = Number(form.servings);
    const validPhone = /^[+()\d\s-]{7,20}$/.test(form.phone.trim());

    if (
      !form.name.trim() ||
      !validPhone ||
      !form.eventType ||
      !Number.isInteger(servings) ||
      servings < 1 ||
      !form.date ||
      Number.isNaN(requestedDate.getTime()) ||
      requestedDate < today ||
      !form.fulfilment ||
      !form.menuRequest.trim() ||
      (form.fulfilment === "Delivery" && !form.address.trim())
    ) {
      setError("Please enter your contact details, event, servings, date, menu request, and fulfilment details.");
      return;
    }

    if (!siteConfig.ordering.cateringEnabled) {
      setError("Catering enquiries are not enabled. Your request has not been sent.");
      return;
    }

    const message = [
      "Hello Kaveri Cafe! I would like to enquire about catering / a bulk order.",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Event: ${form.eventType}`,
      `Approximate servings: ${servings}`,
      `Requested date: ${form.date}`,
      `Fulfilment: ${form.fulfilment}`,
      form.fulfilment === "Delivery" ? `Delivery address: ${form.address.trim()}` : "",
      `Menu request: ${form.menuRequest.trim()}`,
      form.notes.trim() ? `Additional notes: ${form.notes.trim()}` : "",
      "Please confirm availability, final pricing and fulfilment details."
    ].filter(Boolean).join("\n");
    const href = whatsappHref(message);

    if (!href) {
      setError("WhatsApp is not configured yet. Your catering enquiry has not been sent.");
      return;
    }

    window.open(href, "_blank", "noopener,noreferrer");
    setSuccess("Review the WhatsApp draft and send it to enquire. The café will confirm your order details.");
  }

  return (
    <form className="form-card catering-form" onSubmit={submit} noValidate>
      <span className="eyebrow"><i /> TELL US WHAT YOU’RE PLANNING</span>
      <div className="form-section-heading"><span>01</span><h3>Your gathering</h3></div>
      <div className="form-row">
        <label>Occasion
          <select required value={form.eventType} onChange={(event) => update("eventType", event.target.value)}>
            <option value="">Choose an occasion</option>
            <option>Family gathering</option>
            <option>Office or team event</option>
            <option>Celebration</option>
            <option>Community gathering</option>
            <option>Other</option>
          </select>
        </label>
        <label>Approximate servings
          <input required type="number" min="1" step="1" inputMode="numeric" value={form.servings} onChange={(event) => update("servings", event.target.value)} placeholder="For example, 25" />
        </label>
      </div>
      <div className="form-row">
        <label>Requested date<input required type="date" value={form.date} onChange={(event) => update("date", event.target.value)} /></label>
        <label>Pickup or delivery
          <select required value={form.fulfilment} onChange={(event) => update("fulfilment", event.target.value)}>
            <option value="">Choose one</option>
            {siteConfig.ordering.takeoutEnabled && <option>Pickup</option>}
            {siteConfig.ordering.deliveryEnabled && <option>Delivery</option>}
          </select>
        </label>
      </div>
      {form.fulfilment === "Delivery" && (
        <label>Delivery address<input required autoComplete="street-address" value={form.address} onChange={(event) => update("address", event.target.value)} /></label>
      )}
      <label>Menu and quantity request
        <textarea required rows={4} value={form.menuRequest} onChange={(event) => update("menuRequest", event.target.value)} placeholder="List dishes, portions and quantities you are interested in..." />
      </label>
      <label>Additional notes (optional)
        <textarea rows={3} value={form.notes} onChange={(event) => update("notes", event.target.value)} placeholder="Timing or other details for the café..." />
      </label>
      <div className="form-section-heading"><span>02</span><h3>Your contact details</h3></div>
      <div className="form-row">
        <label>Your name<input required autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label>Phone number<input required autoComplete="tel" type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="+91 ..." /></label>
      </div>
      {error && <p className="form-message form-error" role="alert">{error}</p>}
      {success && <p className="form-message form-success" role="status">{success}</p>}
      <button type="submit" className="button button-dark form-submit">Prepare catering enquiry <ArrowUpRight size={15} /></button>
      <p className="small-note">This is an enquiry only. No order is placed until the café confirms your request.</p>
    </form>
  );
}
