import Image from "next/image";
import { PageHeading } from "@/components/page-heading";
import { galleryImages, imageUrl, siteConfig } from "@/lib/site-data";

export const metadata = { title: "Gallery", description: "A visual moodboard of café moments, treats and coffee." };

export default function GalleryPage() {
  return (
    <div className="inner-page gallery-page">
      <PageHeading eyebrow="A FEAST FOR THE EYES" title="A little look around." description="The colours, comforts and small moments that make a café day. Our own Kaveri Cafe photos will be added here soon." />
      <div className="gallery-grid">
        {galleryImages.map((photo, index) => (
          <figure className={`gallery-figure gallery-figure-${index + 1}`} key={photo.id}>
            <div className="gallery-large-image"><Image src={imageUrl(photo.id, 1000)} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div>
            <figcaption><span>0{index + 1} / 06</span><span>{photo.alt}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="gallery-disclaimer"><span>✳</span><p>These images are illustrative photography, not photos of Kaveri Cafe or confirmed menu items. Replace them with the café’s own images before launch.</p></div>
      <div className="social-callout"><span className="eyebrow"><i /> KEEP IN TOUCH</span><h2>A little more <em>Kaveri.</em></h2>{siteConfig.instagramUrl ? <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="button button-dark">Follow along <span aria-hidden="true">↗</span></a> : <p>Instagram link coming soon.</p>}</div>
    </div>
  );
}
