"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, ChevronDown, LoaderCircle, MessageCircle, Send, Trash2, X } from "lucide-react";
import { formatRupees, imageUrl, menuProducts } from "@/lib/site-data";

type ChatSource = {
  slug: string;
  product: string;
  category: string;
  price: number;
  portionOptions?: Array<{ label: string; price: number }>;
  available: boolean | null;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
};

function isChatSource(value: unknown): value is ChatSource {
  if (!value || typeof value !== "object") return false;
  return "slug" in value &&
    typeof value.slug === "string" &&
    "product" in value &&
    typeof value.product === "string" &&
    "category" in value &&
    typeof value.category === "string" &&
    "price" in value &&
    typeof value.price === "number" &&
    "available" in value &&
    (typeof value.available === "boolean" || value.available === null) &&
    "portionOptions" in value &&
    Array.isArray(value.portionOptions) &&
    value.portionOptions.every((option: unknown) =>
      !!option &&
      typeof option === "object" &&
      "label" in option &&
      typeof option.label === "string" &&
      "price" in option &&
      typeof option.price === "number"
    );
}

const welcomeMessage = `Namaskara! Welcome to Kaveri Cafe ☕🌿

I'm your Kaveri Cafe assistant. I can help you explore our menu, check prices, discover popular South Indian dishes, and understand our food options.

What would you like to have today?`;

const suggestions = [
  { label: "Explore Menu", question: "Show me the categories and dishes in the current official menu." },
  { label: "Dosa Recommendations", question: "Recommend a few dosa dishes from the official menu and their prices." },
  { label: "Breakfast Under ₹100", question: "Suggest breakfast combinations under ₹100 using the menu prices." },
  { label: "Rice Specialties", question: "What rice specialties are on the menu, and how much are half and full portions?" },
  { label: "Filter Coffee", question: "Do you have filter coffee? What is its price?" },
  { label: "Today's Menu", question: "Show me the current official menu. Is today's item availability confirmed?" }
];

const chatApiUrl = process.env.NEXT_PUBLIC_CHAT_API_URL ?? "http://127.0.0.1:8000/api/chat";

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", content: welcomeMessage }]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const messageListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messageListRef.current?.scrollTo({ top: messageListRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(message = draft.trim()) {
    if (!message || isLoading) return;
    const previousUserMessages = messages
      .filter((entry) => entry.role === "user")
      .slice(-6)
      .map((entry) => ({ role: entry.role, content: entry.content }));
    setMessages((current) => [...current, { role: "user", content: message }]);
    setDraft("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(chatApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history: previousUserMessages })
      });
      const result: unknown = await response.json();
      if (!response.ok) {
        const detail = result && typeof result === "object" && "detail" in result && typeof result.detail === "string"
          ? result.detail
          : `The menu assistant returned an error (${response.status}).`;
        throw new Error(detail);
      }
      if (!result || typeof result !== "object" || !("answer" in result) || typeof result.answer !== "string") {
        throw new Error("The menu assistant returned an invalid response.");
      }
      const sources = "sources" in result && Array.isArray(result.sources) ? result.sources.filter(isChatSource) : [];
      setMessages((current) => [...current, { role: "assistant", content: result.answer, sources }]);
    } catch (requestError) {
      const detail = requestError instanceof Error ? requestError.message : "The request could not be completed.";
      console.error("Kaveri Cafe assistant request failed:", detail);
      setError(`The menu assistant is unavailable: ${detail} Please view the menu or try again later. No order has been placed.`);
    } finally {
      setIsLoading(false);
    }
  }

  function clearConversation() {
    setMessages([{ role: "assistant", content: welcomeMessage }]);
    setError("");
    setDraft("");
  }

  return (
    <div className="cafe-assistant">
      {isOpen && (
        <section id="assistant-panel" className="assistant-panel" aria-label="Kaveri Cafe AI Assistant" aria-live="polite">
          <header className="assistant-header">
            <span className="assistant-avatar"><Bot size={19} aria-hidden="true" /></span>
            <div className="assistant-heading">
              <strong>Kaveri Cafe AI Assistant</strong>
              <span>Menu answers, grounded in our official menu</span>
            </div>
            <button type="button" className="assistant-icon-button" onClick={clearConversation} aria-label="Clear conversation" title="Clear conversation"><Trash2 size={16} /></button>
            <button type="button" className="assistant-icon-button" onClick={() => setIsOpen(false)} aria-label="Close assistant"><X size={18} /></button>
          </header>

          <div className="assistant-messages" ref={messageListRef} role="log" aria-label="Conversation" aria-live="polite">
            {messages.map((entry, index) => (
              <article className={`assistant-message assistant-message-${entry.role}`} key={`${entry.role}-${index}`}>
                <p>{entry.content}</p>
                {entry.sources?.length ? (
                  <div className="assistant-sources" aria-label="Menu items referenced">
                    {entry.sources.slice(0, 4).map((source) => {
                      const product = menuProducts.find((item) => item.slug === source.slug);
                      if (!product) return null;
                      const portionText = product.portionOptions?.map((option) => `${option.label} ${formatRupees(option.priceRupees)}`).join(" · ");
                      return (
                        <article className="assistant-source-card" key={source.slug}>
                          <div className="assistant-source-image"><Image src={imageUrl(product.image, 180)} alt={`Illustrative photo of ${product.name}`} fill sizes="64px" /></div>
                          <div className="assistant-source-copy">
                            <strong>{product.name}</strong>
                            <span>{portionText ?? formatRupees(product.priceRupees)}</span>
                            <span className="assistant-source-status">{product.available === true ? "Availability confirmed" : "Availability to confirm"}</span>
                          </div>
                          <Link href={`/menu/${product.slug}`} aria-label={`View ${product.name} in the menu`}><ArrowUpRight size={15} /></Link>
                        </article>
                      );
                    })}
                    <Link href="/menu" className="assistant-menu-link">View the full menu <ArrowUpRight size={13} /></Link>
                  </div>
                ) : null}
              </article>
            ))}
            {isLoading && <div className="assistant-typing" role="status"><LoaderCircle size={15} className="assistant-spinner" /> Looking through the menu…</div>}
            {error && <p className="assistant-error" role="alert">{error}</p>}
          </div>

          {messages.length === 1 && (
            <div className="assistant-suggestions" aria-label="Suggested questions">
              {suggestions.map((suggestion) => (
                <button key={suggestion.label} type="button" disabled={isLoading} onClick={() => void sendMessage(suggestion.question)}>{suggestion.label}</button>
              ))}
            </div>
          )}

          <form className="assistant-form" onSubmit={(event) => { event.preventDefault(); void sendMessage(); }}>
            <label className="sr-only" htmlFor="assistant-message">Ask Kaveri Cafe AI Assistant</label>
            <input id="assistant-message" ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about dishes or prices…" maxLength={1000} disabled={isLoading} />
            <button type="submit" aria-label="Send message" disabled={isLoading || !draft.trim()}><Send size={16} /></button>
          </form>
          <p className="assistant-disclaimer">Prices reflect the menu. Availability and dietary details need café confirmation.</p>
        </section>
      )}
      <button
        className={`assistant-launcher ${isOpen ? "assistant-launcher-open" : ""}`}
        type="button"
        aria-label={isOpen ? "Close Kaveri Cafe AI Assistant" : "Open Kaveri Cafe AI Assistant"}
        aria-expanded={isOpen}
        aria-controls="assistant-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <ChevronDown size={23} aria-hidden="true" /> : <MessageCircle size={24} aria-hidden="true" />}
      </button>
    </div>
  );
}
