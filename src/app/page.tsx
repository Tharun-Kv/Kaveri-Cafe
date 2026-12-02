import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Heart, Leaf, Sparkles } from "lucide-react";
import { categoryCards, customerStories, galleryImages, imageUrl, specialOffers } from "@/lib/site-data";
import { pageMetadata, seoMenuCategories, withVerifiedServiceArea } from "@/lib/seo";

export const metadata = pageMetadata(
  withVerifiedServiceArea("South Indian Breakfast, Dosa & Filter Coffee"),
  withVerifiedServiceArea("Explore Kaveri Cafe’s official menu of South Indian tiffins, idli, dosa, Karnataka meals, rice specialties, savoury snacks and filter coffee, with listed prices"),
  "/",
  "/images/kaveri-menu/meals.webp"
);

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> TIFFINS · MEALS · FILTER COFFEE</span>
          <h1 className="hero-seo-title">Authentic South Indian<br /><em>Tiffins, Meals &</em><br />Filter Coffee at<br />Kaveri Cafe</h1>
          <p>Explore Kaveri Cafe’s official menu of South Indian tiffins, meals, rice specialties, savoury snacks and filter coffee.</p>
          <p className="kannada-copy hero-kannada">ದಕ್ಷಿಣ ಭಾರತದ ತಿಂಡಿ, ಊಟ, ಅನ್ನದ ವಿಶೇಷಗಳು, ಖಾರದ ತಿಂಡಿಗಳು ಮತ್ತು ಫಿಲ್ಟರ್ ಕಾಫಿಗಾಗಿ ನಿಮ್ಮ ಆತ್ಮೀಯ ತಾಣ.</p>
          <div className="hero-actions">
            <Link href="/menu" className="button button-dark">Explore our menu <ArrowUpRight size={16} /></Link>
            <Link href="/cart" className="button button-light">Start an order <ArrowRight size={16} /></Link>
          </div>
          <div className="hero-footnote"><span className="hero-squiggle">〰</span><span>Made for the moments that matter.</span></div>
        </div>
        <div className="hero-visual">
          <Image
            src={imageUrl("/images/kaveri-menu/meals.webp", 1500)}
            alt="A traditional South Indian meal from the Kaveri Cafe menu"
            fill priority sizes="(max-width: 800px) 100vw, 55vw"
            className="hero-image"
          />
          <div className="hero-stamp"><span>GOOD FOOD</span><b>✳</b><span>GOOD MOOD</span></div>
          <div className="image-caption"><span>01 / A moment to yourself</span><span>☼</span></div>
          <div className="hero-image-credit">FROM OUR MENU</div>
        </div>
        <a className="hero-scroll" href="#welcome"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <section className="welcome-section section-pad" id="welcome">
        <div className="welcome-top">
          <span className="eyebrow"><i /> A PLACE TO PAUSE</span>
          <span className="section-index">01 — 06</span>
        </div>
        <div className="welcome-content">
          <h2>Some days call for<br />a little <em>something</em><br />special.</h2>
          <div className="welcome-note">
            <span className="decor-flower">✳</span>
            <p>At Kaveri Cafe, we believe the best moments are often the simplest: a familiar face, a fresh bite, and one more cup before you go.</p>
            <Link href="/about" className="text-link">A little about us <ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <div className="welcome-ribbon"><span>FRESHLY MADE MOMENTS</span><span>FRESHLY MADE MOMENTS</span><span>FRESHLY MADE MOMENTS</span></div>
      </section>

      <section className="categories-section section-pad">
        <div className="section-heading">
          <div><span className="eyebrow"><i /> PURE VEGETARIAN COMFORT FOOD</span>          <h2>Explore Our<br /><em>South Indian Menu.</em></h2></div>
          <Link href="/menu" className="text-link">See the menu <ArrowUpRight size={15} /></Link>
        </div>
        <div className="category-grid">
          {categoryCards.map((category, index) => {
            const seoCategory = seoMenuCategories.find((item) => item.category === category.slug);
            return (
            <Link className={`category-card category-card-${index + 1}`} href={seoCategory ? `/menu/category/${seoCategory.slug}` : "/menu"} key={category.slug}>
              <div className="category-image-wrap">
                <Image src={imageUrl(category.image, 850)} alt={category.imageAlt} fill sizes="(max-width: 700px) 90vw, 33vw" />
                <span className="category-number">0{index + 1}</span>
                <span className="category-arrow"><ArrowUpRight size={18} /></span>
              </div>
              <div className="category-copy"><h3>{category.title}</h3><p className="category-copy-kn kannada-copy">{category.titleKannada}</p><p>{category.copy}</p><p className="category-copy-kn kannada-copy">{category.copyKannada}</p></div>
            </Link>
            );
          })}
        </div>
        <p className="small-note">Availability and any changes to the menu will be confirmed by the café.</p>
      </section>

      <section className="bestsellers-section">
        <div className="bestseller-image">
          <Image src={imageUrl("/images/kaveri-menu/dosa.webp", 1200)} alt="Dosa from the Kaveri Cafe menu" fill sizes="(max-width: 800px) 100vw, 50vw" />
          <span className="photo-tag">SOUTH INDIAN TIFFIN FAVOURITES</span>
        </div>
        <div className="bestseller-copy">
          <span className="eyebrow"><i /> A TASTE OF SOUTH INDIA</span>
          <h2>Crispy South Indian<br /><em>Dosas.</em></h2>
          <p>Come by for South Indian tiffin, traditional meals, savoury snacks and a cup of filter coffee.</p>
          <div className="bestseller-note"><span>✳</span><p>Try Idli (1 Pc) for ₹20 or a Plain Dosa for ₹40. Filter Coffee is ₹20.</p></div>
          <Link href="/menu" className="button button-outline">Browse the menu <ArrowRight size={15} /></Link>
          <span className="bestseller-side-note">A LITTLE SOMETHING FOR EVERYONE</span>
        </div>
      </section>

      <section className="values-section section-pad">
        <div className="values-heading">
          <span className="eyebrow"><i /> THE KAVERI FEELING</span>
          <h2>Comfort is<br />always <em>on the menu.</em></h2>
        </div>
        <div className="values-grid">
          <article><span className="value-icon"><Leaf size={19} /></span><span className="value-number">01</span><h3>Made with care</h3><p>Thoughtful food, a welcoming space, and the little details that make a visit feel good.</p></article>
          <article><span className="value-icon"><Heart size={19} /></span><span className="value-number">02</span><h3>Room for everyone</h3><p>A comfortable place to catch up, take a breather, or simply enjoy your own company.</p></article>
          <article><span className="value-icon"><Sparkles size={19} /></span><span className="value-number">03</span><h3>Everyday occasions</h3><p>A welcoming stop for a quick bite, a shared meal, or your favourite cup of coffee.</p></article>
        </div>
        <p className="small-note">Our specific ingredient and preparation details will be shared once confirmed by the café.</p>
      </section>

      <section className="offer-section">
        <div className="offer-decor offer-decor-one">✳</div><div className="offer-decor offer-decor-two">✳</div>
        <span className="eyebrow eyebrow-light"><i /> A LITTLE SOMETHING TO LOOK FORWARD TO</span>
        <h2>Good things are<br />always <em>brewing.</em></h2>
        {specialOffers.length ? (
          <div className="offer-list">
            {specialOffers.map((offer) => <article className="offer-card" key={offer.id}><h3>{offer.title}</h3><p>{offer.description}</p>{offer.validUntil && <span>Available until {offer.validUntil}</span>}</article>)}
          </div>
        ) : <p>Seasonal treats and café specials are on their way. Check back soon for the latest from Kaveri.</p>}
        <Link href="/menu" className="button button-cream">Explore the menu <ArrowUpRight size={15} /></Link>
        <span className="offer-small-print">Offers and availability will be updated by the café.</span>
      </section>

      <section className="testimonials-section section-pad">
        <div className="testimonial-ornament">“</div>
        <span className="eyebrow"><i /> WORDS FROM OUR TABLE</span>
        <h2>Good company.<br /><em>Great memories.</em></h2>
        {customerStories.length ? (
          <div className="story-grid">
            {customerStories.map((story) => <article className="story-card" key={`${story.name}-${story.quote}`}><span className="story-stars" aria-label={`${story.rating} out of 5 stars`}>{"★".repeat(story.rating)}{"☆".repeat(5 - story.rating)}</span><blockquote>“{story.quote}”</blockquote><span className="story-name">{story.name}</span></article>)}
          </div>
        ) : (
          <>
            <p>We’re saving a seat for your story. Genuine customer notes will appear here once they’re shared with us.</p>
            <span className="testimonial-sample-note">CUSTOMER STORIES COMING SOON</span>
          </>
        )}
      </section>

      <section className="gallery-preview section-pad">
        <div className="section-heading">
          <div><span className="eyebrow"><i /> A GLIMPSE OF THE GOOD STUFF</span><h2>Little moments, <em>beautifully kept.</em></h2></div>
          <Link href="/gallery" className="text-link">Visit the gallery <ArrowUpRight size={15} /></Link>
        </div>
        <div className="gallery-strip">
          {galleryImages.slice(0, 4).map((photo, index) => (
            <Link href="/gallery" className={`gallery-tile gallery-tile-${index + 1}`} key={photo.id}>
              <Image src={imageUrl(photo.id, 700)} alt={photo.alt} fill sizes="(max-width: 700px) 65vw, 25vw" />
              <span className="gallery-tile-mark">✳</span>
            </Link>
          ))}
        </div>
        <p className="small-note">Food imagery shown here is from the menu PDF supplied by the café.</p>
      </section>

      <section className="final-cta">
        <div><span className="eyebrow eyebrow-light"><i /> YOUR NEXT LITTLE HAPPY MOMENT</span><h2>Come as you are.<br /><em>Leave a little happier.</em></h2></div>
        <div className="final-cta-actions"><p>We can’t wait to welcome you in.</p><Link href="/contact" className="button button-cream">Plan your visit <ArrowUpRight size={16} /></Link><Link href="/catering" className="text-link catering-cta-link">Catering & bulk orders <ArrowUpRight size={14} /></Link></div>
        <span className="cta-flower">✳</span>
      </section>
    </>
  );
}
