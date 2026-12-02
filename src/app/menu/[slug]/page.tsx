import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductPurchase } from "@/components/product-purchase";
import { formatRupees, imageUrl, isMenuLanguage, localizedMenuProduct, menuProducts } from "@/lib/site-data";

export default function ProductDetailPage({ params, searchParams }: { params: { slug: string }; searchParams: { lang?: string } }) {
  const { slug } = params;
  const product = menuProducts.find((item) => item.slug === slug);
  if (!product) notFound();
  const requestedLanguage = searchParams.lang ?? "";
  const language = isMenuLanguage(requestedLanguage) ? requestedLanguage : "en";
  const copy = localizedMenuProduct(product, language);
  const secondaryFont = language === "en" ? "kannada-copy" : "menu-secondary";

  return (
    <div className="inner-page product-detail-page">
      <Link href={`/menu?lang=${language}`} className="back-link"><ArrowLeft size={15} /> Back to menu</Link>
      <div className="product-detail">
        <div className="product-detail-image"><Image src={imageUrl(product.image, 1100)} alt={`Menu reference image for ${product.name}`} fill sizes="(max-width: 800px) 100vw, 50vw" /><span className="product-photo-note">Menu reference</span></div>
        <div className="product-detail-copy"><span className="eyebrow"><i /> {product.available === true ? "AVAILABLE" : product.available === false ? "CURRENTLY UNAVAILABLE" : "AVAILABILITY TO CONFIRM"}</span><h1 className={`menu-localized-copy lang-${language}`}>{copy.name}</h1><p className={`product-detail-name-kn ${secondaryFont}`}>{copy.secondaryName}</p><p className={`menu-localized-copy lang-${language}`}>{copy.description}</p><p className={secondaryFont}>{copy.secondaryDescription}</p><strong>{formatRupees(product.priceRupees)}</strong><ProductPurchase product={product} language={language} /></div>
      </div>
    </div>
  );
}
