import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductPurchase } from "@/components/product-purchase";
import { menuProducts, imageUrl, formatRupees } from "@/lib/site-data";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const product = menuProducts.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <div className="inner-page product-detail-page">
      <Link href="/menu" className="back-link"><ArrowLeft size={15} /> Back to menu</Link>
      <div className="product-detail">
        <div className="product-detail-image"><Image src={imageUrl(product.image, 1100)} alt={`Illustrative photo for ${product.name}`} fill sizes="(max-width: 800px) 100vw, 50vw" /><span className="product-photo-note">Illustrative photo</span></div>
        <div className="product-detail-copy"><span className="eyebrow"><i /> {product.available ? "AVAILABLE" : "CURRENTLY UNAVAILABLE"}</span><h1>{product.name}</h1><p>{product.description}</p><strong>{formatRupees(product.priceRupees)}</strong><ProductPurchase product={product} /></div>
      </div>
    </div>
  );
}
