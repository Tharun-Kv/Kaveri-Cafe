export type MenuCategory = {
  slug: string;
  name: string;
  description: string;
};

export type MenuProduct = {
  slug: string;
  name: string;
  description: string;
  category: string;
  priceRupees: number;
  image: string;
  vegetarian: boolean | null;
  available: boolean;
};

export type CafeOffer = {
  id: string;
  title: string;
  description: string;
  validUntil?: string;
};

export type CustomerStory = {
  name: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

export const siteConfig = {
  name: "Kaveri Cafe",
  tagline: "Authentic South Indian tiffins, meals & filter coffee.",
  description:
    "A pure vegetarian café serving South Indian tiffin and meals, Chinese dishes, tea and coffee.",
  // Replace these empty values with verified business details before launch.
  phone: "",
  whatsappNumber: "",
  email: "",
  address: "",
  mapsUrl: "https://share.google/VQDNgV93PSCRmhUpo",
  instagramUrl: "",
  openingHours: "",
  weeklyClosingDay: "",
  ordering: {
    dineInEnabled: true,
    takeoutEnabled: true,
    deliveryEnabled: true,
    deliveryMarkupPerItemRupees: 20,
    handlingFeeRupees: 20,
    taxPercent: null as number | null,
    paymentMethods: [] as string[]
  }
} as const;

export const menuCategories: MenuCategory[] = [
  { slug: "morning-tiffins", name: "Steamed & morning tiffins", description: "Traditional South Indian tiffin favourites" },
  { slug: "dosas", name: "Crispy dosas", description: "South Indian dosa favourites" },
  { slug: "meals", name: "Traditional platters · meals", description: "Mini meals and Kaveri full meals" },
  { slug: "rice-specialties", name: "Rice specialties", description: "Rice dishes, half or full portion" },
  { slug: "savory-snacks", name: "Savoury snacks", description: "A little something savoury" },
  { slug: "hot-beverages", name: "Hot beverages", description: "Filter coffee, tea and more" },
  { slug: "chinese", name: "Chinese", description: "Vegetarian Chinese dishes" },
];

type MenuProductEntry = Pick<MenuProduct, "slug" | "name" | "priceRupees"> & {
  description?: string;
  image?: string;
};

function makeProducts(
  category: string,
  image: string,
  entries: MenuProductEntry[]
): MenuProduct[] {
  return entries.map((entry) => ({
    ...entry,
    description: entry.description ?? "A pure vegetarian Kaveri Cafe favourite.",
    category,
    image: entry.image ?? image,
    vegetarian: true,
    available: true
  }));
}

const riceSpecialties = [
  { slug: "veg-palav", name: "Veg Palav" },
  { slug: "rice-bath", name: "Rice Bath" },
  { slug: "puliyogare", name: "Puliyogare" },
  { slug: "chitranna-lemon-rice", name: "Chitranna (Lemon Rice)" },
  { slug: "bisibele-bath", name: "Bisibele Bath" },
  { slug: "pongal", name: "Pongal" },
  { slug: "vangi-bath", name: "Vangi Bath" },
  { slug: "curd-rice", name: "Curd Rice" }
].flatMap(({ slug, name }): MenuProductEntry[] => [
  {
    slug: `${slug}-half`,
    name: `${name} · Half Portion`,
    priceRupees: 50,
    description: "Half portion."
  },
  {
    slug: `${slug}-full`,
    name: `${name} · Full Portion`,
    priceRupees: 70,
    description: "Full portion."
  }
]);

export const menuProducts: MenuProduct[] = [
  ...makeProducts("morning-tiffins", "photo-1589301760014-d929f3979dbc", [
    { slug: "idli-one-piece", name: "Idli (1 Pc)", priceRupees: 20 },
    { slug: "idli-two-pieces", name: "Idli (2 Pcs)", priceRupees: 40 },
    { slug: "uddina-vada", name: "Uddina Vada (1 Pc)", priceRupees: 30 },
    { slug: "idli-vada-combo", name: "Idli Vada Combo", priceRupees: 60 },
    { slug: "rava-idli", name: "Rava Idli (1 Pc)", priceRupees: 60 },
    { slug: "tatte-idli-one-piece", name: "Tatte Idli (1 Pc)", priceRupees: 30 },
    { slug: "tatte-idli-two-pieces", name: "Tatte Idli (2 Pcs)", priceRupees: 50 },
    { slug: "ghee-pudi-tatte-idli", name: "Ghee Pudi Tatte Idli", priceRupees: 50 },
    { slug: "ghee-pudi-idli-two-pieces", name: "Ghee Pudi Idli (2 Pcs)", priceRupees: 50 },
    { slug: "khara-bath", name: "Khara Bath", priceRupees: 30 },
    { slug: "kesari-bath", name: "Kesari Bath", priceRupees: 35 },
    { slug: "chow-chow-bath", name: "Chow-Chow Bath", priceRupees: 60 },
    { slug: "shavige-bath", name: "Shavige Bath", priceRupees: 50 },
    { slug: "poori-saagu", name: "Poori Saagu", priceRupees: 70 }
  ]),
  ...makeProducts("dosas", "photo-1668236543090-82eba5ee5976", [
    { slug: "plain-dosa", name: "Plain Dosa", priceRupees: 40 },
    { slug: "kali-dosa", name: "Kali Dosa", priceRupees: 50 },
    { slug: "set-dosa", name: "Set Dosa", priceRupees: 70 },
    { slug: "masala-dosa", name: "Masala Dosa", priceRupees: 70 },
    { slug: "paper-dosa", name: "Paper Dosa", priceRupees: 70 },
    { slug: "onion-dosa", name: "Onion Dosa", priceRupees: 80 },
    { slug: "ghee-pudi-dosa", name: "Ghee Pudi Dosa", priceRupees: 80 },
    { slug: "paper-masala-dosa", name: "Paper Masala Dosa", priceRupees: 80 },
    { slug: "butter-dosa", name: "Butter Dosa", priceRupees: 90 },
    { slug: "kaveri-special-dosa", name: "Kaveri Special Dosa", priceRupees: 100 }
  ]),
  ...makeProducts("meals", "photo-1546833999-b9f581a1996d", [
    {
      slug: "kaveri-full-meals",
      name: "Kaveri Full Meals",
      priceRupees: 90,
      description: "1 chapati, 1 ragi mudde, 2 poori, white rice, sambar, rasam, majjige (buttermilk), papad, uppinakai (pickle), and 1 sweet."
    },
    {
      slug: "mini-meals",
      name: "Mini Meals",
      priceRupees: 50,
      description: "White rice, sambar, papad, and uppinakai (pickle)."
    }
  ]),
  ...makeProducts("rice-specialties", "photo-1546833999-b9f581a1996d", riceSpecialties),
  ...makeProducts("savory-snacks", "photo-1601050690597-df0568f70950", [
    { slug: "bajji-two-pieces", name: "Bajji (2 Pcs)", priceRupees: 20 },
    { slug: "maddur-vada", name: "Maddur Vada", priceRupees: 25 },
    { slug: "special-maddur-vada", name: "Special Maddur Vada", priceRupees: 40 },
    { slug: "masala-vada-four-pieces", name: "Masala Vada (4 Pcs)", priceRupees: 30 },
    { slug: "mangalore-buns", name: "Mangalore Buns", priceRupees: 50 },
    { slug: "bonda-soup", name: "Bonda Soup", priceRupees: 50 },
    { slug: "goli-bajji-four-pieces", name: "Goli Bajji (4 Pcs)", priceRupees: 50 },
    { slug: "mangalore-bonda-two-pieces", name: "Mangalore Bonda (2 Pcs)", priceRupees: 50 },
    { slug: "chapati", name: "Chapati", priceRupees: 40 },
    { slug: "ragi-mudde", name: "Ragi Mudde", priceRupees: 40 },
    { slug: "poori", name: "Poori", priceRupees: 40 }
  ]),
  ...makeProducts("hot-beverages", "photo-1544787219-7f47ccb76574", [
    { slug: "filter-coffee", name: "Filter Coffee", priceRupees: 20, image: "photo-1509042239860-f550ce710b93" },
    { slug: "black-coffee", name: "Black Coffee", priceRupees: 20, image: "photo-1509042239860-f550ce710b93" },
    { slug: "tea", name: "Tea", priceRupees: 20 },
    { slug: "special-tea", name: "Special Tea", priceRupees: 25 },
    { slug: "badam-milk", name: "Badam Milk", priceRupees: 25 },
    { slug: "horlicks", name: "Horlicks", priceRupees: 25 },
    { slug: "boost", name: "Boost", priceRupees: 25 }
  ])
];
export const specialOffers: CafeOffer[] = [];
// Add only genuine reviews that customers have shared and the café has verified.
export const customerStories: CustomerStory[] = [];

export const categoryCards = [
  {
    slug: "morning-tiffins",
    title: "Steamed & morning tiffins",
    copy: "Idli, vada, bath and traditional favourites.",
    image: "photo-1589301760014-d929f3979dbc",
    imageAlt: "An illustrative South Indian tiffin dish"
  },
  {
    slug: "dosas",
    title: "Crispy dosas",
    copy: "Choose from a variety of dosa favourites.",
    image: "photo-1668236543090-82eba5ee5976",
    imageAlt: "An illustrative South Indian dosa"
  },
  {
    slug: "meals",
    title: "Traditional platters",
    copy: "Mini Meals and Kaveri Full Meals.",
    image: "photo-1546833999-b9f581a1996d",
    imageAlt: "An illustrative South Indian meal"
  },
  {
    slug: "rice-specialties",
    title: "Rice specialties",
    copy: "Choose a half or full portion of rice favourites.",
    image: "photo-1546833999-b9f581a1996d",
    imageAlt: "An illustrative South Indian rice meal"
  },
  {
    slug: "savory-snacks",
    title: "Savoury snacks",
    copy: "South Indian savouries for a little snack break.",
    image: "photo-1601050690597-df0568f70950",
    imageAlt: "An illustrative savoury snack"
  },
  {
    slug: "hot-beverages",
    title: "Tea & hot beverages",
    copy: "Filter coffee, tea and other hot drinks.",
    image: "photo-1544787219-7f47ccb76574",
    imageAlt: "An illustrative cup of tea"
  },
  {
    slug: "chinese",
    title: "Vegetarian Chinese",
    copy: "Chinese dishes are part of the Kaveri Cafe menu.",
    image: "photo-1603133872878-684f208fb84b",
    imageAlt: "An illustrative vegetarian Chinese dish"
  }
];

export const galleryImages = [
  { id: "photo-1668236543090-82eba5ee5976", alt: "An illustrative South Indian dosa" },
  { id: "photo-1589301760014-d929f3979dbc", alt: "An illustrative South Indian tiffin dish" },
  { id: "photo-1546833999-b9f581a1996d", alt: "An illustrative South Indian meal" },
  { id: "photo-1603133872878-684f208fb84b", alt: "An illustrative vegetarian Chinese dish" },
  { id: "photo-1544787219-7f47ccb76574", alt: "An illustrative cup of tea" },
  { id: "photo-1509042239860-f550ce710b93", alt: "An illustrative cup of coffee" }
];

export function imageUrl(id: string, width = 1000) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
}

export function formatRupees(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

export function whatsappHref(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}
