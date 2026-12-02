"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { cartLinePrice, useCart } from "@/components/cart-provider";
import { formatRupees, imageUrl, siteConfig, whatsappHref } from "@/lib/site-data";

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem, isReady, error: cartError } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fulfilment, setFulfilment] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [orderDetails, setOrderDetails] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fulfilmentOptions = [
    ...(siteConfig.ordering.dineInEnabled ? ["Dine-in"] : []),
    ...(siteConfig.ordering.takeoutEnabled ? ["Takeout"] : []),
    ...(siteConfig.ordering.deliveryEnabled ? ["Delivery"] : [])
  ];
  const isDelivery = fulfilment === "Delivery";
  const deliveryMarkup = isDelivery ? siteConfig.ordering.deliveryMarkupPerItemRupees : 0;
  const deliverySurcharge = deliveryMarkup * items.reduce((count, item) => count + item.quantity, 0);
  const handlingFee = isDelivery ? siteConfig.ordering.handlingFeeRupees : 0;
  const taxRate = siteConfig.ordering.taxPercent;
  const totalIsConfigured = taxRate !== null;
  const total = useMemo(
    () => subtotal + deliverySurcharge + handlingFee + (subtotal * (taxRate ?? 0)) / 100,
    [subtotal, deliverySurcharge, handlingFee, taxRate]
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!items.length) return setError("Your bag is empty. Add something from the menu first.");
    if (!name.trim() || !/^[+()\d\s-]{7,20}$/.test(phone.trim()) || (isDelivery && !deliveryAddress.trim())) {
      return setError("Please enter your name, a valid phone number, and a delivery address when delivery is selected.");
    }
    if (!fulfilmentOptions.length) {
      return setError("Dine-in, takeout and delivery have not been configured by the café yet. Please check back soon.");
    }
    if (!fulfilment) return setError("Please choose an available fulfilment option.");

    const lines = items.map((line) => {
      const { product, quantity, portion } = line;
      const itemPrice = cartLinePrice(line) + deliveryMarkup;
      const itemName = portion ? `${product.name} (${portion.label})` : product.name;
      return `${quantity} × ${itemName} — ${formatRupees(itemPrice * quantity)} (${formatRupees(itemPrice)} each${isDelivery ? ", including delivery surcharge" : ""})`;
    });
    const orderMessage = [
      "Hello Kaveri Cafe! I'd like to enquire about this order:",
      ...lines,
      `Subtotal: ${formatRupees(subtotal)}`,
      ...(isDelivery ? [
        `Delivery surcharge: ${items.reduce((count, item) => count + item.quantity, 0)} items × ${formatRupees(deliveryMarkup)} = ${formatRupees(deliverySurcharge)}`,
        `Delivery handling fee: ${formatRupees(handlingFee)}`
      ] : []),
      ...(taxRate === null ? ["Taxes: To be confirmed by the café"] : []),
      `Estimated total: ${totalIsConfigured ? formatRupees(total) : "To be confirmed by the café"}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred ${fulfilment.toLowerCase()}`,
      isDelivery ? `Delivery address: ${deliveryAddress.trim()}` : "",
      orderDetails.trim() ? `Additional details: ${orderDetails.trim()}` : ""
    ].join("\n");
    const href = whatsappHref(orderMessage);
    if (!href) return setError("WhatsApp ordering is not set up yet. This order has not been sent.");
    window.open(href, "_blank", "noopener,noreferrer");
    setMessage("If WhatsApp opened, review and send the draft to place your order. If it didn’t, allow pop-ups and try again. Nothing is sent until you send it.");
  }

  return (
    <div className="inner-page cart-page">
      <PageHeading eyebrow="YOUR LITTLE LINE-UP" title="Your bag" description="Take a look at your selections before sending an order enquiry." />
      {items.length ? (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((line) => {
              const { product, quantity, portion } = line;
              const unitPrice = cartLinePrice(line);
              const itemName = portion ? `${product.name} (${portion.label} portion)` : product.name;
              return (
              <article className="cart-item" key={line.id}>
                <div className="cart-item-image"><Image src={imageUrl(product.image, 260)} alt={`Illustrative photograph of ${product.name}`} fill sizes="100px" /></div>
                <div className="cart-item-info"><h2>{itemName}</h2><p>{formatRupees(unitPrice)} each</p><div className="quantity-control"><button type="button" aria-label={`Decrease ${itemName} quantity`} onClick={() => setQuantity(line.id, quantity - 1)}><Minus size={13} /></button><span>{quantity}</span><button type="button" aria-label={`Increase ${itemName} quantity`} onClick={() => setQuantity(line.id, quantity + 1)}><Plus size={13} /></button></div></div>
                <strong className="cart-line-price">{formatRupees(unitPrice * quantity)}</strong>
                <button className="remove-item" type="button" aria-label={`Remove ${itemName}`} onClick={() => removeItem(line.id)}><Trash2 size={16} /></button>
              </article>
            );})}
            <Link href="/menu" className="back-link"><ArrowLeft size={15} /> Keep browsing</Link>
          </div>
          <form className="order-summary" onSubmit={handleSubmit} noValidate>
            <span className="eyebrow"><i /> ORDER ENQUIRY</span><h2>A few details<br />and you’re <em>away.</em></h2>
            <label>Your name<input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required /></label>
            <label>Phone number<input autoComplete="tel" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required /></label>
            <label>Additional details (optional)<textarea rows={3} value={orderDetails} onChange={(event) => setOrderDetails(event.target.value)} placeholder="Anything else the café should know?" /></label>
            <label>Dine-in, takeout or delivery
              <select value={fulfilment} onChange={(event) => setFulfilment(event.target.value)} disabled={!fulfilmentOptions.length}>
                <option value="">{fulfilmentOptions.length ? "Choose an option" : "Options coming soon"}</option>
                {fulfilmentOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
            {isDelivery && <label>Delivery address<input autoComplete="street-address" value={deliveryAddress} onChange={(event) => setDeliveryAddress(event.target.value)} required /></label>}
            <div className="totals"><div><span>Subtotal</span><span>{formatRupees(subtotal)}</span></div>{isDelivery && <><div><span>Delivery surcharge ({items.reduce((count, item) => count + item.quantity, 0)} items × {formatRupees(deliveryMarkup)})</span><span>{formatRupees(deliverySurcharge)}</span></div><div><span>Delivery handling fee</span><span>{formatRupees(handlingFee)}</span></div></>}{taxRate === null ? <div><span>Taxes</span><span>To be confirmed</span></div> : taxRate > 0 && <div><span>Tax</span><span>{formatRupees((subtotal * taxRate) / 100)}</span></div>}<div className="total-line"><strong>{totalIsConfigured ? "Estimated total" : "Total (confirmation pending)"}</strong><strong>{totalIsConfigured ? formatRupees(total) : "To be confirmed"}</strong></div></div>
            <p className="small-note">Dine-in, takeout and delivery available. Charges and applicable taxes will be confirmed by the café.</p>
            {siteConfig.ordering.paymentMethods.length > 0 && <p className="small-note">Payment options shared by the café: {siteConfig.ordering.paymentMethods.join(", ")}. No payment is collected here.</p>}
            {error && <p className="form-message form-error" role="alert">{error}</p>}
            {cartError && <p className="form-message form-error" role="alert">{cartError}</p>}
            {message && <p className="form-message form-success" role="status">{message}</p>}
            <button type="submit" className="button button-dark checkout-button">Continue with WhatsApp <ArrowUpRight size={15} /></button>
            <p className="small-note order-note">Your order isn’t placed until you review and send the WhatsApp message.</p>
          </form>
        </div>
      ) : !isReady ? (
        <div className="menu-empty cart-empty" role="status"><span className="loading-mark">✳</span><h2>Getting your bag ready...</h2><p>Your saved selections will be right here.</p></div>
      ) : (
        <div className="menu-empty cart-empty"><ShoppingBag size={26} strokeWidth={1.3} /><h2>Your bag is taking a little breather.</h2><p>When you find something you love, it’ll be waiting here.</p><Link href="/menu" className="button button-dark">Explore the menu <ArrowUpRight size={15} /></Link>{cartError && <p className="form-message form-error" role="alert">{cartError}</p>}</div>
      )}
    </div>
  );
}
