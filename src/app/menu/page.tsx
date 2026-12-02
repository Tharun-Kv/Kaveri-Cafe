"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { menuCategories, menuProducts, imageUrl, formatRupees } from "@/lib/site-data";
import { useCart } from "@/components/cart-provider";

export default function MenuPage() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const { addItem } = useCart();

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("category");
    if (slug && menuCategories.some((item) => item.slug === slug)) setCategory(slug);
  }, []);

  const products = useMemo(() => {
    const filtered = menuProducts.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const matchesSearch = `${product.name} ${product.description}`.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    if (sort === "low") return [...filtered].sort((a, b) => a.priceRupees - b.priceRupees);
    if (sort === "high") return [...filtered].sort((a, b) => b.priceRupees - a.priceRupees);
    return filtered;
  }, [category, search, sort]);

  return (
    <div className="inner-page">
      <PageHeading eyebrow="PURE VEGETARIAN FAVOURITES" title="The Kaveri menu" description="South Indian tiffin and meals, Chinese dishes, tea and coffee. Start with a few of our priced tiffin favourites." />
      <div className="menu-toolbar">
        <label className="search-field"><Search size={17} /><span className="sr-only">Search menu</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find something lovely..." /></label>
        <label className="sort-field"><SlidersHorizontal size={15} /><span className="sr-only">Sort menu items</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select></label>
      </div>
      <div className="menu-categories" aria-label="Filter by category">
        <button aria-pressed={category === "all"} className={category === "all" ? "active" : ""} onClick={() => setCategory("all")} type="button">Everything</button>
        {menuCategories.map((item) => <button aria-pressed={category === item.slug} key={item.slug} type="button" className={category === item.slug ? "active" : ""} onClick={() => setCategory(item.slug)}>{item.name}</button>)}
      </div>

      {products.length ? (
        <div className="product-grid">
          {products.map((product) => (
            <article className={`product-card ${!product.available ? "unavailable" : ""}`} key={product.slug}>
              <Link href={`/menu/${product.slug}`} className="product-photo">
                <Image src={imageUrl(product.image, 700)} alt={`Illustrative photo for ${product.name}`} fill sizes="(max-width: 700px) 90vw, 33vw" />
                <span className="product-photo-note">Illustrative photo</span>
                <span className="product-status">{product.available ? "Available" : "Currently unavailable"}</span>
              </Link>
              <div className="product-info">
                <div className="product-title-row"><h2><Link href={`/menu/${product.slug}`}>{product.name}</Link></h2><span>{formatRupees(product.priceRupees)}</span></div>
                <p>{product.description}</p>
                <div className="product-meta"><span>{menuCategories.find((item) => item.slug === product.category)?.name}</span><span>{product.vegetarian === null ? "Dietary details to confirm" : product.vegetarian ? "Vegetarian" : "Non-vegetarian"}</span></div>
                <button className="button button-dark product-add" disabled={!product.available} onClick={() => addItem(product)} type="button">{product.available ? "Add to bag" : "Unavailable"} <ArrowUpRight size={14} /></button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="menu-empty">
          <span className="empty-flower">✳</span>
          <h2>{search ? "Nothing found just yet." : "A lovely menu is on its way."}</h2>
          <p>{search ? "Try another search, or choose a different category." : "More South Indian meals, Chinese dishes, tea and coffee will be added as their menu details are confirmed."}</p>
          {search && <button className="text-link" type="button" onClick={() => setSearch("")}>Clear search <ArrowUpRight size={14} /></button>}
        </div>
      )}
      <div className="menu-footnote"><span>✳</span><p>Dietary information, ingredients and availability will be confirmed by Kaveri Cafe. Please contact the café with allergy questions.</p></div>
    </div>
  );
}
