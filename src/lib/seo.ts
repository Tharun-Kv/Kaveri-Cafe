import type { Metadata } from "next";
import { menuCategories, menuProducts, siteConfig } from "@/lib/site-data";

export const publicSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/+$/, "");
export const verifiedServiceArea = [siteConfig.locality, siteConfig.city].filter(Boolean).join(", ");

function brandedTitle(title: string) {
  return title.toLowerCase().includes(siteConfig.name.toLowerCase())
    ? title
    : `${title} | ${siteConfig.name}`;
}

export function withVerifiedServiceArea(text: string) {
  return verifiedServiceArea ? `${text} in ${verifiedServiceArea}` : text;
}

export function absoluteSiteUrl(path: string) {
  if (!publicSiteUrl) return undefined;
  return new URL(path, `${publicSiteUrl}/`).toString();
}

export function pageMetadata(title: string, description: string, path: string, image?: string): Metadata {
  const canonical = absoluteSiteUrl(path);
  const socialImage = image?.startsWith("https://")
    ? image
    : image
      ? absoluteSiteUrl(image)
      : undefined;

  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      title: brandedTitle(title),
      description,
      type: "website",
      siteName: siteConfig.name,
      ...(canonical ? { url: canonical } : {}),
      ...(socialImage ? { images: [{ url: socialImage, alt: `${siteConfig.name} menu` }] } : {})
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(socialImage ? { images: [socialImage] } : {})
    }
  };
}

export const seoMenuCategories = [
  {
    slug: "south-indian-breakfast",
    category: "morning-tiffins",
    title: "South Indian Breakfast & Tiffins",
    description: "Explore Kaveri Cafe’s official breakfast and tiffin menu, including idli, vada, Karnataka bath dishes and poori saagu, with listed prices.",
    introduction: "Browse the official Kaveri Cafe selection of steamed and morning tiffins. Prices are shown as listed; check with the cafe to confirm current availability."
  },
  {
    slug: "dosa",
    category: "dosas",
    title: "South Indian Dosa Menu",
    description: "See Kaveri Cafe’s official dosa menu, from Plain Dosa and Set Dosa to Masala Dosa and Kaveri Special Dosa, with listed prices.",
    introduction: "Compare the dosa varieties on Kaveri Cafe’s current menu. The listed menu price is shown for each item; availability should be confirmed with the cafe."
  },
  {
    slug: "karnataka-meals",
    category: "meals",
    title: "Traditional Karnataka Meals",
    description: "Explore Kaveri Cafe’s Kaveri Full Meals and Mini Meals, with the supplied menu descriptions and prices.",
    introduction: "The meals section presents the two platters listed on Kaveri Cafe’s official menu, including their supplied descriptions and prices."
  },
  {
    slug: "rice-specialties",
    category: "rice-specialties",
    title: "South Indian Rice Specialties",
    description: "Browse Kaveri Cafe rice specialties, including Veg Palav, Puliyogare, Bisibele Bath and Curd Rice. Choose Half or Full portions.",
    introduction: "Each rice specialty on the official menu can be selected as Half for ₹50 or Full for ₹70. Confirm current item availability with the cafe."
  },
  {
    slug: "snacks",
    category: "savory-snacks",
    title: "South Indian Savoury Snacks",
    description: "Explore Kaveri Cafe’s savoury snack menu, including Maddur Vada, Mangalore Buns, Bonda Soup and other listed favourites.",
    introduction: "Browse the savoury snacks currently listed on the Kaveri Cafe menu. Prices shown match the supplied menu; availability is to be confirmed."
  },
  {
    slug: "filter-coffee",
    category: "hot-beverages",
    title: "Filter Coffee & Hot Beverages",
    description: "See Kaveri Cafe’s hot beverage menu, including Filter Coffee, Tea, Badam Milk and other listed drinks with prices.",
    introduction: "Find the hot beverages listed on the official Kaveri Cafe menu. The list includes Filter Coffee, tea and other drinks; confirm current availability with the cafe."
  }
] as const;

export function getSeoMenuCategory(slug: string) {
  return seoMenuCategories.find((category) => category.slug === slug);
}

export function createRestaurantSchema() {
  const addressFields = {
    ...(siteConfig.address ? { streetAddress: siteConfig.address } : {}),
    ...(siteConfig.locality || siteConfig.city ? { addressLocality: siteConfig.locality || siteConfig.city } : {}),
    ...(siteConfig.region ? { addressRegion: siteConfig.region } : {}),
    ...(siteConfig.postalCode ? { postalCode: siteConfig.postalCode } : {}),
    ...(siteConfig.addressCountry ? { addressCountry: siteConfig.addressCountry } : {})
  };
  const menuUrl = absoluteSiteUrl("/menu");
  const logoUrl = absoluteSiteUrl("/images/kaveri-menu/kaveri-cafe-mark-hd.png");
  const sameAs = [siteConfig.instagramUrl].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.description,
    servesCuisine: ["South Indian", "Karnataka cuisine"],
    ...(absoluteSiteUrl("/") ? { url: absoluteSiteUrl("/") } : {}),
    ...(logoUrl ? { logo: logoUrl, image: logoUrl } : {}),
    ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
    ...(siteConfig.openingHours ? { openingHours: siteConfig.openingHours } : {}),
    ...(siteConfig.priceRange ? { priceRange: siteConfig.priceRange } : {}),
    ...(Object.keys(addressFields).length
      ? { address: { "@type": "PostalAddress", ...addressFields } }
      : {}),
    ...(siteConfig.latitude !== null && siteConfig.longitude !== null
      ? { geo: { "@type": "GeoCoordinates", latitude: siteConfig.latitude, longitude: siteConfig.longitude } }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(menuUrl ? { hasMenu: menuUrl } : {})
  };
}

export function createMenuSchema(categoryFilter?: string, menuPath = "/menu") {
  const categories = menuCategories
    .filter((category) => !categoryFilter || category.slug === categoryFilter)
    .map((category) => ({
      "@type": "MenuSection",
      name: category.name,
      hasMenuItem: menuProducts
        .filter((product) => product.category === category.slug)
        .map((product) => ({
          "@type": "MenuItem",
          name: product.name,
          description: product.description,
          ...(product.image.startsWith("https://")
            ? { image: product.image }
            : absoluteSiteUrl(product.image)
              ? { image: absoluteSiteUrl(product.image) }
              : {}),
          offers: product.portionOptions?.length
            ? product.portionOptions.map((option) => ({
                "@type": "Offer",
                name: option.label,
                price: option.priceRupees,
                priceCurrency: "INR"
              }))
            : {
                "@type": "Offer",
                price: product.priceRupees,
                priceCurrency: "INR"
              }
        }))
    }));

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${siteConfig.name} Official Menu`,
    ...(absoluteSiteUrl(menuPath) ? { url: absoluteSiteUrl(menuPath) } : {}),
    hasMenuSection: categories
  };
}

export function JsonLd({ data }: { data: object }) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}
