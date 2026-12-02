export type MenuLanguage = "en" | "kn" | "hi" | "te";

export const menuLanguageOptions: Array<{ value: MenuLanguage; label: string }> = [
  { value: "en", label: "English" },
  { value: "kn", label: "ಕನ್ನಡ" },
  { value: "hi", label: "हिन्दी" },
  { value: "te", label: "తెలుగు" }
];

export type MenuCategory = {
  slug: string;
  name: string;
  nameKannada: string;
  nameHindi: string;
  nameTelugu: string;
  description: string;
  descriptionKannada: string;
  descriptionHindi: string;
  descriptionTelugu: string;
};

export type MenuProduct = {
  slug: string;
  name: string;
  nameKannada: string;
  description: string;
  descriptionKannada: string;
  category: string;
  priceRupees: number;
  image: string;
  vegetarian: boolean | null;
  available: boolean | null;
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
    cateringEnabled: true,
    deliveryMarkupPerItemRupees: 20,
    handlingFeeRupees: 20,
    taxPercent: null as number | null,
    paymentMethods: [] as string[]
  }
} as const;

export const menuCategories: MenuCategory[] = [
  { slug: "morning-tiffins", name: "Steamed & morning tiffins", nameKannada: "ಬೆಳಗಿನ ತಿಂಡಿಗಳು", nameHindi: "सुबह के पारंपरिक नाश्ते", nameTelugu: "ఉదయపు సంప్రదాయ అల్పాహారాలు", description: "Traditional South Indian tiffin favourites", descriptionKannada: "ಸಾಂಪ್ರದಾಯಿಕ ದಕ್ಷಿಣ ಭಾರತೀಯ ತಿಂಡಿಗಳು", descriptionHindi: "दक्षिण भारतीय नाश्ते के पसंदीदा व्यंजन", descriptionTelugu: "దక్షిణ భారత అల్పాహార ఇష్టమైన వంటకాలు" },
  { slug: "dosas", name: "Crispy dosas", nameKannada: "ಗರಿಗರಿಯಾದ ದೋಸೆಗಳು", nameHindi: "कुरकुरे डोसे", nameTelugu: "కరకరలాడే దోసెలు", description: "South Indian dosa favourites", descriptionKannada: "ದಕ್ಷಿಣ ಭಾರತದ ದೋಸೆಗಳ ಮೆಚ್ಚಿನ ಆಯ್ಕೆಗಳು", descriptionHindi: "दक्षिण भारतीय डोसे के पसंदीदा विकल्प", descriptionTelugu: "దక్షిణ భారత దోసెల ఇష్టమైన ఎంపికలు" },
  { slug: "meals", name: "Traditional platters · meals", nameKannada: "ಸಾಂಪ್ರದಾಯಿಕ ಊಟಗಳು", nameHindi: "पारंपरिक भोजन की थालियाँ", nameTelugu: "సంప్రదాయ భోజనాలు", description: "Mini meals and Kaveri full meals", descriptionKannada: "ಮಿನಿ ಊಟ ಮತ್ತು ಕಾವೇರಿ ಪೂರ್ಣ ಊಟ", descriptionHindi: "मिनी मील्स और कावेरी फुल मील्स", descriptionTelugu: "మినీ భోజనం మరియు కావేరి పూర్తి భోజనం" },
  { slug: "rice-specialties", name: "Rice specialties", nameKannada: "ಅನ್ನದ ವಿಶೇಷಗಳು", nameHindi: "चावल के विशेष व्यंजन", nameTelugu: "అన్నం ప్రత్యేక వంటకాలు", description: "Rice dishes, half or full portion", descriptionKannada: "ಅರ್ಧ ಅಥವಾ ಪೂರ್ಣ ಪ್ರಮಾಣದ ಅನ್ನದ ತಿನಿಸುಗಳು", descriptionHindi: "आधा या पूरा हिस्सा चुनें", descriptionTelugu: "సగం లేదా పూర్తి పరిమాణంలో అన్నం వంటకాలు" },
  { slug: "savory-snacks", name: "Savoury snacks", nameKannada: "ಖಾರದ ತಿಂಡಿಗಳು", nameHindi: "नमकीन स्नैक्स", nameTelugu: "కారం రుచుల అల్పాహారాలు", description: "A little something savoury", descriptionKannada: "ರುಚಿಕರವಾದ ಖಾರದ ತಿಂಡಿಗಳು", descriptionHindi: "कुछ चटपटा और स्वादिष्ट", descriptionTelugu: "కొంచెం కారం రుచిగల చిరుతిండి" },
  { slug: "hot-beverages", name: "Hot beverages", nameKannada: "ಬಿಸಿ ಪಾನೀಯಗಳು", nameHindi: "गर्म पेय", nameTelugu: "వేడి పానీయాలు", description: "Filter coffee, tea and more", descriptionKannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ, ಚಹಾ ಮತ್ತು ಇತರೆ ಪಾನೀಯಗಳು", descriptionHindi: "फ़िल्टर कॉफ़ी, चाय और अन्य पेय", descriptionTelugu: "ఫిల్టర్ కాఫీ, టీ మరియు ఇతర పానీయాలు" },
  { slug: "chinese", name: "Chinese", nameKannada: "ಚೈನೀಸ್", nameHindi: "शाकाहारी चाइनीज़", nameTelugu: "శాకాహార చైనీస్", description: "Vegetarian Chinese dishes", descriptionKannada: "ಸಸ್ಯಾಹಾರಿ ಚೈನೀಸ್ ತಿನಿಸುಗಳು", descriptionHindi: "शाकाहारी चाइनीज़ व्यंजन", descriptionTelugu: "శాకాహార చైనీస్ వంటకాలు" },
];

type MenuProductEntry = Pick<MenuProduct, "slug" | "name" | "nameKannada" | "priceRupees"> & {
  description?: string;
  descriptionKannada?: string;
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
    descriptionKannada: entry.descriptionKannada ?? "ಕಾವೇರಿ ಕೆಫೆಯ ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಮೆಚ್ಚಿನ ಆಯ್ಕೆ.",
    category,
    image: entry.image ?? image,
    vegetarian: true,
    available: null
  }));
}

const riceSpecialties = [
  { slug: "veg-palav", name: "Veg Palav", nameKannada: "ವೆಜ್ ಪಲಾವ್" },
  { slug: "rice-bath", name: "Rice Bath", nameKannada: "ರೈಸ್ ಬಾತ್" },
  { slug: "puliyogare", name: "Puliyogare", nameKannada: "ಪುಳಿಯೋಗರೆ" },
  { slug: "chitranna-lemon-rice", name: "Chitranna (Lemon Rice)", nameKannada: "ಚಿತ್ರಾನ್ನ (ನಿಂಬೆ ಅನ್ನ)" },
  { slug: "bisibele-bath", name: "Bisibele Bath", nameKannada: "ಬಿಸಿಬೇಳೆ ಬಾತ್" },
  { slug: "pongal", name: "Pongal", nameKannada: "ಪೊಂಗಲ್" },
  { slug: "vangi-bath", name: "Vangi Bath", nameKannada: "ವಾಂಗಿ ಬಾತ್" },
  { slug: "curd-rice", name: "Curd Rice", nameKannada: "ಮೊಸರು ಅನ್ನ" }
].flatMap(({ slug, name, nameKannada }): MenuProductEntry[] => [
  {
    slug: `${slug}-half`,
    name: `${name} · Half Portion`,
    nameKannada: `${nameKannada} · ಅರ್ಧ ಪ್ರಮಾಣ`,
    priceRupees: 50,
    description: "Half portion.",
    descriptionKannada: "ಅರ್ಧ ಪ್ರಮಾಣ."
  },
  {
    slug: `${slug}-full`,
    name: `${name} · Full Portion`,
    nameKannada: `${nameKannada} · ಪೂರ್ಣ ಪ್ರಮಾಣ`,
    priceRupees: 70,
    description: "Full portion.",
    descriptionKannada: "ಪೂರ್ಣ ಪ್ರಮಾಣ."
  }
]);

export const menuProducts: MenuProduct[] = [
  ...makeProducts("morning-tiffins", "/images/kaveri-menu/idli.webp", [
    { slug: "idli-one-piece", name: "Idli (1 Pc)", nameKannada: "ಇಡ್ಲಿ (1 ಪೀಸ್)", priceRupees: 20 },
    { slug: "idli-two-pieces", name: "Idli (2 Pcs)", nameKannada: "ಇಡ್ಲಿ (2 ಪೀಸ್)", priceRupees: 40 },
    { slug: "uddina-vada", name: "Uddina Vada (1 Pc)", nameKannada: "ಉದ್ದಿನ ವಡೆ (1 ಪೀಸ್)", priceRupees: 30, image: "/images/kaveri-menu/vada.webp" },
    { slug: "idli-vada-combo", name: "Idli Vada Combo", nameKannada: "ಇಡ್ಲಿ ವಡೆ ಕಾಂಬೋ", priceRupees: 60, image: "/images/kaveri-menu/vada.webp" },
    { slug: "rava-idli", name: "Rava Idli (1 Pc)", nameKannada: "ರವಾ ಇಡ್ಲಿ (1 ಪೀಸ್)", priceRupees: 60 },
    { slug: "tatte-idli-one-piece", name: "Tatte Idli (1 Pc)", nameKannada: "ತಟ್ಟೆ ಇಡ್ಲಿ (1 ಪೀಸ್)", priceRupees: 30 },
    { slug: "tatte-idli-two-pieces", name: "Tatte Idli (2 Pcs)", nameKannada: "ತಟ್ಟೆ ಇಡ್ಲಿ (2 ಪೀಸ್)", priceRupees: 50 },
    { slug: "ghee-pudi-tatte-idli", name: "Ghee Pudi Tatte Idli", nameKannada: "ತುಪ್ಪದ ಪುಡಿ ತಟ್ಟೆ ಇಡ್ಲಿ", priceRupees: 50 },
    { slug: "ghee-pudi-idli-two-pieces", name: "Ghee Pudi Idli (2 Pcs)", nameKannada: "ತುಪ್ಪದ ಪುಡಿ ಇಡ್ಲಿ (2 ಪೀಸ್)", priceRupees: 50 },
    { slug: "khara-bath", name: "Khara Bath", nameKannada: "ಖಾರಾ ಬಾತ್", priceRupees: 30, image: "/images/kaveri-menu/rice.webp" },
    { slug: "kesari-bath", name: "Kesari Bath", nameKannada: "ಕೇಸರಿ ಬಾತ್", priceRupees: 35, image: "/images/kaveri-menu/rice.webp" },
    { slug: "chow-chow-bath", name: "Chow-Chow Bath", nameKannada: "ಚೌ ಚೌ ಬಾತ್", priceRupees: 60, image: "/images/kaveri-menu/rice.webp" },
    { slug: "shavige-bath", name: "Shavige Bath", nameKannada: "ಶಾವಿಗೆ ಬಾತ್", priceRupees: 50, image: "/images/kaveri-menu/rice.webp" },
    { slug: "poori-saagu", name: "Poori Saagu", nameKannada: "ಪೂರಿ ಸಾಗು", priceRupees: 70, image: "/images/kaveri-menu/meals.webp" }
  ]),
  ...makeProducts("dosas", "/images/kaveri-menu/dosa.webp", [
    { slug: "plain-dosa", name: "Plain Dosa", nameKannada: "ಸರಳ ದೋಸೆ", priceRupees: 40 },
    { slug: "kali-dosa", name: "Kali Dosa", nameKannada: "ಕಾಳಿ ದೋಸೆ", priceRupees: 50 },
    { slug: "set-dosa", name: "Set Dosa", nameKannada: "ಸೆಟ್ ದೋಸೆ", priceRupees: 70 },
    { slug: "masala-dosa", name: "Masala Dosa", nameKannada: "ಮಸಾಲೆ ದೋಸೆ", priceRupees: 70 },
    { slug: "paper-dosa", name: "Paper Dosa", nameKannada: "ಪೇಪರ್ ದೋಸೆ", priceRupees: 70 },
    { slug: "onion-dosa", name: "Onion Dosa", nameKannada: "ಈರುಳ್ಳಿ ದೋಸೆ", priceRupees: 80 },
    { slug: "ghee-pudi-dosa", name: "Ghee Pudi Dosa", nameKannada: "ತುಪ್ಪದ ಪುಡಿ ದೋಸೆ", priceRupees: 80 },
    { slug: "paper-masala-dosa", name: "Paper Masala Dosa", nameKannada: "ಪೇಪರ್ ಮಸಾಲೆ ದೋಸೆ", priceRupees: 80 },
    { slug: "butter-dosa", name: "Butter Dosa", nameKannada: "ಬೆಣ್ಣೆ ದೋಸೆ", priceRupees: 90 },
    { slug: "kaveri-special-dosa", name: "Kaveri Special Dosa", nameKannada: "ಕಾವೇರಿ ಸ್ಪೆಷಲ್ ದೋಸೆ", priceRupees: 100 }
  ]),
  ...makeProducts("meals", "/images/kaveri-menu/meals.webp", [
    {
      slug: "kaveri-full-meals",
      name: "Kaveri Full Meals",
      nameKannada: "ಕಾವೇರಿ ಪೂರ್ಣ ಊಟ",
      priceRupees: 90,
      description: "1 chapati, 1 ragi mudde, 2 poori, white rice, sambar, rasam, majjige (buttermilk), papad, uppinakai (pickle), and 1 sweet.",
      descriptionKannada: "1 ಚಪಾತಿ, 1 ರಾಗಿ ಮುದ್ದೆ, 2 ಪೂರಿ, ಬಿಳಿ ಅನ್ನ, ಸಾಂಬಾರ್, ರಸಂ, ಮಜ್ಜಿಗೆ, ಹಪ್ಪಳ, ಉಪ್ಪಿನಕಾಯಿ ಮತ್ತು 1 ಸಿಹಿತಿಂಡಿ."
    },
    {
      slug: "mini-meals",
      name: "Mini Meals",
      nameKannada: "ಮಿನಿ ಊಟ",
      priceRupees: 50,
      description: "White rice, sambar, papad, and uppinakai (pickle).",
      descriptionKannada: "ಬಿಳಿ ಅನ್ನ, ಸಾಂಬಾರ್, ಹಪ್ಪಳ ಮತ್ತು ಉಪ್ಪಿನಕಾಯಿ."
    }
  ]),
  ...makeProducts("rice-specialties", "/images/kaveri-menu/rice.webp", riceSpecialties),
  ...makeProducts("savory-snacks", "/images/kaveri-menu/vada.webp", [
    { slug: "bajji-two-pieces", name: "Bajji (2 Pcs)", nameKannada: "ಬಜ್ಜಿ (2 ಪೀಸ್)", priceRupees: 20 },
    { slug: "maddur-vada", name: "Maddur Vada", nameKannada: "ಮದ್ದೂರು ವಡೆ", priceRupees: 25 },
    { slug: "special-maddur-vada", name: "Special Maddur Vada", nameKannada: "ವಿಶೇಷ ಮದ್ದೂರು ವಡೆ", priceRupees: 40 },
    { slug: "masala-vada-four-pieces", name: "Masala Vada (4 Pcs)", nameKannada: "ಮಸಾಲೆ ವಡೆ (4 ಪೀಸ್)", priceRupees: 30 },
    { slug: "mangalore-buns", name: "Mangalore Buns", nameKannada: "ಮಂಗಳೂರು ಬನ್ಸ್", priceRupees: 50, image: "/images/kaveri-menu/meals.webp" },
    { slug: "bonda-soup", name: "Bonda Soup", nameKannada: "ಬೋಂಡಾ ಸೂಪ್", priceRupees: 50 },
    { slug: "goli-bajji-four-pieces", name: "Goli Bajji (4 Pcs)", nameKannada: "ಗೋಳಿ ಬಜ್ಜಿ (4 ಪೀಸ್)", priceRupees: 50 },
    { slug: "mangalore-bonda-two-pieces", name: "Mangalore Bonda (2 Pcs)", nameKannada: "ಮಂಗಳೂರು ಬೋಂಡಾ (2 ಪೀಸ್)", priceRupees: 50 },
    { slug: "chapati", name: "Chapati", nameKannada: "ಚಪಾತಿ", priceRupees: 40, image: "/images/kaveri-menu/meals.webp" },
    { slug: "ragi-mudde", name: "Ragi Mudde", nameKannada: "ರಾಗಿ ಮುದ್ದೆ", priceRupees: 40, image: "/images/kaveri-menu/meals.webp" },
    { slug: "poori", name: "Poori", nameKannada: "ಪೂರಿ", priceRupees: 40, image: "/images/kaveri-menu/meals.webp" }
  ]),
  ...makeProducts("hot-beverages", "/images/kaveri-menu/coffee.webp", [
    { slug: "filter-coffee", name: "Filter Coffee", nameKannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ", priceRupees: 20 },
    { slug: "black-coffee", name: "Black Coffee", nameKannada: "ಬ್ಲ್ಯಾಕ್ ಕಾಫಿ", priceRupees: 20 },
    { slug: "tea", name: "Tea", nameKannada: "ಚಹಾ", priceRupees: 20 },
    { slug: "special-tea", name: "Special Tea", nameKannada: "ವಿಶೇಷ ಚಹಾ", priceRupees: 25 },
    { slug: "badam-milk", name: "Badam Milk", nameKannada: "ಬಾದಾಮಿ ಹಾಲು", priceRupees: 25 },
    { slug: "horlicks", name: "Horlicks", nameKannada: "ಹಾರ್ಲಿಕ್ಸ್", priceRupees: 25 },
    { slug: "boost", name: "Boost", nameKannada: "ಬೂಸ್ಟ್", priceRupees: 25 }
  ])
];

const menuProductImages: Record<string, string> = {
  "idli-one-piece": "/images/kaveri-menu/idli.webp",
  "idli-two-pieces": "/images/kaveri-menu/idli-two.webp",
  "uddina-vada": "/images/kaveri-menu/vada.webp",
  "idli-vada-combo": "/images/kaveri-menu/mini-meals.webp",
  "rava-idli": "/images/kaveri-menu/idli-illustration.webp",
  "tatte-idli-one-piece": "/images/kaveri-menu/idli-two.webp",
  "tatte-idli-two-pieces": "/images/kaveri-menu/idli.webp",
  "ghee-pudi-tatte-idli": "/images/kaveri-menu/idli-illustration.webp",
  "ghee-pudi-idli-two-pieces": "/images/kaveri-menu/idli-two.webp",
  "khara-bath": "/images/kaveri-menu/rice-bowl.webp",
  "kesari-bath": "/images/kaveri-menu/chow-chow-bath.webp",
  "chow-chow-bath": "/images/kaveri-menu/chow-chow-bath.webp",
  "shavige-bath": "/images/kaveri-menu/rice-bowl.webp",
  "poori-saagu": "/images/kaveri-menu/meals.webp",
  "plain-dosa": "/images/kaveri-menu/dosa.webp",
  "kali-dosa": "/images/kaveri-menu/dosa-on-leaf.webp",
  "set-dosa": "/images/kaveri-menu/dosa-triangle.webp",
  "masala-dosa": "/images/kaveri-menu/dosa-illustration.webp",
  "paper-dosa": "/images/kaveri-menu/dosa-on-leaf.webp",
  "onion-dosa": "/images/kaveri-menu/dosa.webp",
  "ghee-pudi-dosa": "/images/kaveri-menu/dosa-triangle.webp",
  "paper-masala-dosa": "/images/kaveri-menu/dosa-illustration.webp",
  "butter-dosa": "/images/kaveri-menu/dosa-on-leaf.webp",
  "kaveri-special-dosa": "/images/kaveri-menu/dosa.webp",
  "kaveri-full-meals": "/images/kaveri-menu/meals.webp",
  "mini-meals": "/images/kaveri-menu/mini-meals.webp",
  "veg-palav-half": "/images/kaveri-menu/pulao.webp",
  "veg-palav-full": "/images/kaveri-menu/rice.webp",
  "rice-bath-half": "/images/kaveri-menu/rice-bowl.webp",
  "rice-bath-full": "/images/kaveri-menu/fried-rice.webp",
  "puliyogare-half": "/images/kaveri-menu/fried-rice.webp",
  "puliyogare-full": "/images/kaveri-menu/pulao.webp",
  "chitranna-lemon-rice-half": "/images/kaveri-menu/rice.webp",
  "chitranna-lemon-rice-full": "/images/kaveri-menu/rice-bowl.webp",
  "bisibele-bath-half": "/images/kaveri-menu/bisi-bele-bath.webp",
  "bisibele-bath-full": "/images/kaveri-menu/bisi-bele-bath.webp",
  "pongal-half": "/images/kaveri-menu/rice-bowl.webp",
  "pongal-full": "/images/kaveri-menu/rice.webp",
  "vangi-bath-half": "/images/kaveri-menu/pulao.webp",
  "vangi-bath-full": "/images/kaveri-menu/fried-rice.webp",
  "curd-rice-half": "/images/kaveri-menu/rice.webp",
  "curd-rice-full": "/images/kaveri-menu/rice-bowl.webp",
  "bajji-two-pieces": "/images/kaveri-menu/vada-plate.webp",
  "maddur-vada": "/images/kaveri-menu/vada.webp",
  "special-maddur-vada": "/images/kaveri-menu/vada-plate.webp",
  "masala-vada-four-pieces": "/images/kaveri-menu/vada.webp",
  "mangalore-buns": "/images/kaveri-menu/meals.webp",
  "bonda-soup": "/images/kaveri-menu/vada-plate.webp",
  "goli-bajji-four-pieces": "/images/kaveri-menu/vada.webp",
  "mangalore-bonda-two-pieces": "/images/kaveri-menu/vada-plate.webp",
  chapati: "/images/kaveri-menu/meals.webp",
  "ragi-mudde": "/images/kaveri-menu/meals.webp",
  poori: "/images/kaveri-menu/meals.webp",
  "filter-coffee": "/images/kaveri-menu/coffee.webp",
  "black-coffee": "/images/kaveri-menu/tea-cup.webp",
  tea: "/images/kaveri-menu/tea-cup.webp",
  "special-tea": "/images/kaveri-menu/filter-coffee.webp",
  "badam-milk": "/images/kaveri-menu/coffee.webp",
  horlicks: "/images/kaveri-menu/tea-cup.webp",
  boost: "/images/kaveri-menu/filter-coffee.webp"
};

for (const product of menuProducts) {
  const image = menuProductImages[product.slug];
  if (!image) throw new Error(`Missing menu image for ${product.slug}`);
  product.image = image;
}

const translatedMenuWords: Record<"hi" | "te", Record<string, string>> = {
  hi: {
    idli: "इडली", pc: "पीस", pcs: "पीस", uddina: "उड़द", vada: "वड़ा", combo: "कॉम्बो", rava: "रवा",
    tatte: "तट्टे", ghee: "घी", pudi: "पोड़ी", khara: "खारा", bath: "भात", kesari: "केसरी",
    chow: "चौ", shavige: "सेवई", poori: "पूरी", saagu: "सागू", plain: "सादा", kali: "काली",
    set: "सेट", masala: "मसाला", paper: "पेपर", onion: "प्याज़", butter: "मक्खन", kaveri: "कावेरी",
    special: "स्पेशल", dosa: "डोसा", full: "फुल", meals: "मील्स", mini: "मिनी", veg: "वेज",
    palav: "पुलाव", rice: "चावल", half: "आधा", portion: "हिस्सा", puliyogare: "पुलियोगरे",
    chitranna: "चित्रान्ना", lemon: "नींबू", bisibele: "बिसिबेले", pongal: "पोंगल", vangi: "वांगी",
    curd: "दही", bajji: "बज्जी", maddur: "मड्डूर", mangalore: "मैंगलोर", buns: "बन्स",
    bonda: "बोंडा", soup: "सूप", goli: "गोली", chapati: "चपाती", ragi: "रागी", mudde: "मुड्डे",
    filter: "फ़िल्टर", coffee: "कॉफ़ी", black: "ब्लैक", tea: "चाय", badam: "बादाम", milk: "दूध",
    horlicks: "हॉर्लिक्स", boost: "बूस्ट"
  },
  te: {
    idli: "ఇడ్లీ", pc: "పీస్", pcs: "పీస్", uddina: "మినప", vada: "వడ", combo: "కాంబో", rava: "రవ",
    tatte: "తట్టె", ghee: "నెయ్యి", pudi: "పొడి", khara: "కార", bath: "బాత్", kesari: "కేసరి",
    chow: "చౌ", shavige: "సేమియా", poori: "పూరీ", saagu: "సాగు", plain: "సాదా", kali: "కాళీ",
    set: "సెట్", masala: "మసాలా", paper: "పేపర్", onion: "ఉల్లిపాయ", butter: "వెన్న", kaveri: "కావేరి",
    special: "స్పెషల్", dosa: "దోస", full: "పూర్తి", meals: "భోజనం", mini: "మినీ", veg: "వెజ్",
    palav: "పలావ్", rice: "అన్నం", half: "సగం", portion: "పరిమాణం", puliyogare: "పులియోగరె",
    chitranna: "చిత్రాన్నం", lemon: "నిమ్మ", bisibele: "బిసిబెలె", pongal: "పొంగల్", vangi: "వంకాయ",
    curd: "పెరుగు", bajji: "బజ్జి", maddur: "మద్దూరు", mangalore: "మంగళూరు", buns: "బన్స్",
    bonda: "బోండా", soup: "సూప్", goli: "గోళి", chapati: "చపాతీ", ragi: "రాగి", mudde: "ముద్దె",
    filter: "ఫిల్టర్", coffee: "కాఫీ", black: "బ్లాక్", tea: "టీ", badam: "బాదం", milk: "పాలు",
    horlicks: "హార్లిక్స్", boost: "బూస్ట్"
  }
};

export function isMenuLanguage(value: string): value is MenuLanguage {
  return menuLanguageOptions.some((language) => language.value === value);
}

export function localizedMenuCategory(category: MenuCategory, language: MenuLanguage) {
  if (language === "kn") return { name: category.nameKannada, secondaryName: category.name };
  if (language === "hi") return { name: category.nameHindi, secondaryName: category.name };
  if (language === "te") return { name: category.nameTelugu, secondaryName: category.name };
  return { name: category.name, secondaryName: category.nameKannada };
}

export function localizedMenuProduct(product: MenuProduct, language: MenuLanguage) {
  if (language === "kn") {
    return {
      name: product.nameKannada,
      description: product.descriptionKannada,
      secondaryName: product.name,
      secondaryDescription: product.description
    };
  }

  if (language === "en") {
    return {
      name: product.name,
      description: product.description,
      secondaryName: product.nameKannada,
      secondaryDescription: product.descriptionKannada
    };
  }

  const name = product.name.replace(/[A-Za-z]+/g, (word) => {
    const translated = translatedMenuWords[language][word.toLowerCase()];
    return translated ?? word;
  });
  const portionDescription = product.slug.endsWith("-half")
    ? language === "hi" ? "आधा हिस्सा।" : "సగం పరిమాణం."
    : product.slug.endsWith("-full")
      ? language === "hi" ? "पूरा हिस्सा।" : "పూర్తి పరిమాణం."
      : null;
  const description = language === "hi"
    ? product.slug === "kaveri-full-meals"
      ? "1 चपाती, 1 रागी मुड्डे, 2 पूरी, सफेद चावल, सांभर, रसम, छाछ, पापड़, अचार और 1 मिठाई।"
      : product.slug === "mini-meals"
        ? "सफेद चावल, सांभर, पापड़ और अचार।"
        : portionDescription ?? "कावेरी कैफ़े का शुद्ध शाकाहारी पसंदीदा व्यंजन।"
    : product.slug === "kaveri-full-meals"
      ? "1 చపాతీ, 1 రాగి ముద్దె, 2 పూరీలు, తెల్ల అన్నం, సాంబార్, రసం, మజ్జిగ, అప్పడాలు, ఊరగాయ మరియు 1 స్వీట్."
      : product.slug === "mini-meals"
        ? "తెల్ల అన్నం, సాంబార్, అప్పడాలు మరియు ఊరగాయ."
        : portionDescription ?? "కావేరి కేఫ్‌కు చెందిన శుద్ధ శాకాహార ఇష్టమైన వంటకం.";

  return { name, description, secondaryName: product.name, secondaryDescription: product.description };
}

export const specialOffers: CafeOffer[] = [];
// Add only genuine reviews that customers have shared and the café has verified.
export const customerStories: CustomerStory[] = [];

export const categoryCards = [
  {
    slug: "morning-tiffins",
    title: "Steamed & morning tiffins",
    titleKannada: "ಬೆಳಗಿನ ತಿಂಡಿಗಳು",
    copy: "Idli, vada, bath and traditional favourites.",
    copyKannada: "ಇಡ್ಲಿ, ವಡೆ, ಬಾತ್ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ತಿಂಡಿಗಳು.",
    image: "/images/kaveri-menu/idli.webp",
    imageAlt: "Idli from the Kaveri Cafe menu"
  },
  {
    slug: "dosas",
    title: "Crispy dosas",
    titleKannada: "ಗರಿಗರಿಯಾದ ದೋಸೆಗಳು",
    copy: "Choose from a variety of dosa favourites.",
    copyKannada: "ವಿವಿಧ ದೋಸೆಗಳ ಮೆಚ್ಚಿನ ಆಯ್ಕೆಗಳಿಂದ ಆರಿಸಿ.",
    image: "/images/kaveri-menu/dosa.webp",
    imageAlt: "Dosa from the Kaveri Cafe menu"
  },
  {
    slug: "meals",
    title: "Traditional platters",
    titleKannada: "ಸಾಂಪ್ರದಾಯಿಕ ಊಟಗಳು",
    copy: "Mini Meals and Kaveri Full Meals.",
    copyKannada: "ಮಿನಿ ಊಟ ಮತ್ತು ಕಾವೇರಿ ಪೂರ್ಣ ಊಟ.",
    image: "/images/kaveri-menu/meals.webp",
    imageAlt: "A South Indian meal from the Kaveri Cafe menu"
  },
  {
    slug: "rice-specialties",
    title: "Rice specialties",
    titleKannada: "ಅನ್ನದ ವಿಶೇಷಗಳು",
    copy: "Choose a half or full portion of rice favourites.",
    copyKannada: "ಅರ್ಧ ಅಥವಾ ಪೂರ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ಅನ್ನದ ತಿನಿಸುಗಳನ್ನು ಆರಿಸಿ.",
    image: "/images/kaveri-menu/fried-rice.webp",
    imageAlt: "A traditional South Indian rice specialty from the Kaveri Cafe menu"
  },
  {
    slug: "savory-snacks",
    title: "Savoury snacks",
    titleKannada: "ಖಾರದ ತಿಂಡಿಗಳು",
    copy: "South Indian savouries for a little snack break.",
    copyKannada: "ತಿಂಡಿಯ ವಿರಾಮಕ್ಕೆ ದಕ್ಷಿಣ ಭಾರತದ ಖಾರದ ತಿಂಡಿಗಳು.",
    image: "/images/kaveri-menu/vada.webp",
    imageAlt: "A savoury snack from the Kaveri Cafe menu"
  },
  {
    slug: "hot-beverages",
    title: "Tea & hot beverages",
    titleKannada: "ಚಹಾ ಮತ್ತು ಬಿಸಿ ಪಾನೀಯಗಳು",
    copy: "Filter coffee, tea and other hot drinks.",
    copyKannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ, ಚಹಾ ಮತ್ತು ಇತರ ಬಿಸಿ ಪಾನೀಯಗಳು.",
    image: "/images/kaveri-menu/coffee.webp",
    imageAlt: "Filter coffee from the Kaveri Cafe menu"
  },
  {
    slug: "chinese",
    title: "Vegetarian Chinese",
    titleKannada: "ಸಸ್ಯಾಹಾರಿ ಚೈನೀಸ್",
    copy: "Chinese dishes are part of the Kaveri Cafe menu.",
    copyKannada: "ಚೈನೀಸ್ ತಿನಿಸುಗಳು ಕಾವೇರಿ ಕೆಫೆಯ ಮೆನುವಿನಲ್ಲಿವೆ.",
    image: "/images/kaveri-menu/rice.webp",
    imageAlt: "Vegetarian fried rice shown in the Kaveri Cafe menu"
  }
];

export const galleryImages = [
  { id: "/images/kaveri-menu/dosa.webp", alt: "Dosa from the Kaveri Cafe menu" },
  { id: "/images/kaveri-menu/idli.webp", alt: "Idli from the Kaveri Cafe menu" },
  { id: "/images/kaveri-menu/meals.webp", alt: "A South Indian meal from the Kaveri Cafe menu" },
  { id: "/images/kaveri-menu/rice.webp", alt: "A rice dish from the Kaveri Cafe menu" },
  { id: "/images/kaveri-menu/fried-rice.webp", alt: "Fried rice shown in the Kaveri Cafe menu" },
  { id: "/images/kaveri-menu/coffee.webp", alt: "Filter coffee from the Kaveri Cafe menu" }
];

export const cakeInspirationImages = [
  { id: "photo-1578985545062-69928b1d9587", alt: "A decorated layer cake for design inspiration" },
  { id: "photo-1535141192574-5d4897c12636", alt: "A celebration cake with decorative icing" },
  { id: "photo-1571115177098-24ec42ed204d", alt: "A close-up of a decorated cake" },
  { id: "photo-1602351447937-745cb720612f", alt: "A bakery-style celebration cake" }
];

export function imageUrl(id: string, width = 1000) {
  if (id.startsWith("/")) return id;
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
