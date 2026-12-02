import Image from "next/image";
import { PageHeading } from "@/components/page-heading";
import { galleryImages, imageUrl, siteConfig } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Food Gallery",
  "View menu photographs and illustrative cafe imagery from Kaveri Cafe’s South Indian food collection.",
  "/gallery"
);

export default function GalleryPage() {
  return (
    <div className="inner-page gallery-page">
      <PageHeading eyebrow="A FEAST FOR THE EYES" title="A little look around." description="Food imagery from the menu supplied by Kaveri Cafe, paired with a palette inspired by its logo." />
      <div className="gallery-grid">
        {galleryImages.map((photo, index) => (
          <figure className={`gallery-figure gallery-figure-${index + 1}`} key={photo.id}>
            <div className="gallery-large-image"><Image src={imageUrl(photo.id, 1000)} alt={photo.alt} fill sizes="(max-width: 700px) 100vw, 50vw" /></div>
            <figcaption><span>0{index + 1} / 06</span><span>{photo.alt}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="gallery-disclaimer"><span>✳</span><p>Food images are from the supplied menu and are shown as menu references.</p></div>
      <div className="social-callout"><span className="eyebrow"><i /> KEEP IN TOUCH</span><h2>A little more <em>Kaveri.</em></h2>{siteConfig.instagramUrl ? <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="button button-dark">Follow along <span aria-hidden="true">↗</span></a> : <p>Instagram link coming soon.</p>}</div>
    </div>
  );
}
