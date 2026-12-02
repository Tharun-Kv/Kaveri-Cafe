import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { formatRupees, imageUrl, menuProducts } from "@/lib/site-data";
import { createMenuSchema, getSeoMenuCategory, JsonLd, pageMetadata, seoMenuCategories, withVerifiedServiceArea } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return seoMenuCategories.map((category) => ({ slug: category.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const category = getSeoMenuCategory(params.slug);
  return category
    ? pageMetadata(
        withVerifiedServiceArea(category.title),
        withVerifiedServiceArea(category.description),
        `/menu/category/${category.slug}`
      )
    : pageMetadata("Menu category", "Explore Kaveri Cafe’s official menu.", `/menu/category/${params.slug}`);
}

export default function MenuCategoryPage({ params }: { params: { slug: string } }) {
  const category = getSeoMenuCategory(params.slug);
  if (!category) notFound();

  const products = menuProducts.filter((product) => product.category === category.category);
  if (products.length === 0) notFound();

  const relatedCategories = seoMenuCategories.filter((item) => item.category !== category.category);

  return (
    <div className="inner-page menu-category-page">
      <JsonLd data={createMenuSchema(category.category, `/menu/category/${category.slug}`)} />
      <PageHeading eyebrow="KAVERI CAFE · OFFICIAL MENU" title={category.title} description={category.description} />
      <section className="menu-category-intro">
        <p>{category.introduction}</p>
        <Link href="/menu" className="text-link">Browse the complete menu <ArrowUpRight size={14} /></Link>
      </section>
      <h2 className="menu-category-list-heading">{category.title} at Kaveri Cafe</h2>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.slug}>
            <Link href={`/menu/${product.slug}`} className="product-photo">
              <Image
                src={imageUrl(product.image, 700)}
                alt={`Illustrative menu photograph associated with ${product.name}`}
                fill
                sizes="(max-width: 700px) 90vw, 33vw"
              />
              <span className="product-photo-note">Illustrative menu photo</span>
              <span className="product-status">Availability to confirm</span>
            </Link>
            <div className="product-info">
              <div className="product-title-row">
                <h2><Link href={`/menu/${product.slug}`}>{product.name}</Link></h2>
                <span>
                  {product.portionOptions?.length
                    ? product.portionOptions.map((option) => `${option.label} ${formatRupees(option.priceRupees)}`).join(" · ")
                    : formatRupees(product.priceRupees)}
                </span>
              </div>
              <p className="product-description-en">{product.description}</p>
              <Link href={`/menu/${product.slug}`} className="text-link">View menu item <ArrowUpRight size={14} /></Link>
            </div>
          </article>
        ))}
      </div>
      <nav className="related-menu-categories" aria-label="Related menu categories">
        <h2>Explore more of the menu</h2>
        <div>
          {relatedCategories.map((item) => (
            <Link href={`/menu/category/${item.slug}`} key={item.slug}>{item.title} <ArrowUpRight size={13} /></Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
