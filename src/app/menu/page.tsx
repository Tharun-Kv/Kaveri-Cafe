"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Languages, Search, SlidersHorizontal } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import {
  formatRupees,
  imageUrl,
  isMenuLanguage,
  localizedMenuCategory,
  localizedMenuProduct,
  menuCategories,
  menuLanguageOptions,
  menuProducts,
  type MenuLanguage
} from "@/lib/site-data";
import { useCart } from "@/components/cart-provider";

const menuUi: Record<MenuLanguage, {
  eyebrow: string;
  title: string;
  description: string;
  search: string;
  everything: string;
  everythingSecondary: string;
  filter: string;
  sortFeatured: string;
  sortLow: string;
  sortHigh: string;
  menuReference: string;
  available: string;
  availability: string;
  unavailableStatus: string;
  addToBag: string;
  unavailable: string;
  dietary: string;
  vegetarian: string;
  emptySearchTitle: string;
  emptySearchDescription: string;
  emptyMenuTitle: string;
  emptyMenuDescription: string;
  clearSearch: string;
  menuFootnote: string;
}> = {
  en: {
    eyebrow: "PURE VEGETARIAN FAVOURITES",
    title: "The Kaveri menu",
    description: "Browse Kaveri Cafe’s official selection of South Indian tiffins, meals, rice specialties, snacks and hot beverages.",
    search: "Find something lovely...",
    everything: "Everything",
    everythingSecondary: "ಎಲ್ಲವೂ",
    filter: "Filter by category",
    sortFeatured: "Sort: Featured",
    sortLow: "Price: Low to high",
    sortHigh: "Price: High to low",
    menuReference: "Illustrative photo",
    available: "Available",
    availability: "Availability to confirm",
    unavailableStatus: "Currently unavailable",
    addToBag: "Add to bag",
    unavailable: "Unavailable",
    dietary: "Dietary details to confirm",
    vegetarian: "Vegetarian",
    emptySearchTitle: "Nothing found just yet.",
    emptySearchDescription: "Try another search, or choose a different category.",
    emptyMenuTitle: "A lovely menu is on its way.",
    emptyMenuDescription: "More dishes will be added when their menu details are confirmed.",
    clearSearch: "Clear search",
    menuFootnote: "Dietary information, ingredients and availability will be confirmed by Kaveri Cafe. Please contact the café with allergy questions."
  },
  kn: {
    eyebrow: "ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಮೆಚ್ಚಿನ ತಿನಿಸುಗಳು",
    title: "ಕಾವೇರಿ ಮೆನು",
    description: "ದಕ್ಷಿಣ ಭಾರತದ ತಿಂಡಿ, ಊಟ, ಅನ್ನದ ವಿಶೇಷಗಳು, ತಿಂಡಿಗಳು ಮತ್ತು ಬಿಸಿ ಪಾನೀಯಗಳ ಕಾವೇರಿ ಕೆಫೆಯ ಮೆನುವನ್ನು ನೋಡಿ.",
    search: "ಮೆನುವಿನಲ್ಲಿ ಹುಡುಕಿ...",
    everything: "ಎಲ್ಲವೂ",
    everythingSecondary: "Everything",
    filter: "ವರ್ಗದ ಪ್ರಕಾರ ಆಯ್ಕೆಮಾಡಿ",
    sortFeatured: "ವಿಂಗಡಣೆ: ಮೆಚ್ಚಿನವು",
    sortLow: "ಬೆಲೆ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚಿಗೆ",
    sortHigh: "ಬೆಲೆ: ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆಗೆ",
    menuReference: "ಸೂಚಕ ಛಾಯಾಚಿತ್ರ",
    available: "ಲಭ್ಯವಿದೆ",
    availability: "ಲಭ್ಯತೆ ಖಚಿತಪಡಿಸಬೇಕು",
    unavailableStatus: "ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ",
    addToBag: "ಚೀಲಕ್ಕೆ ಸೇರಿಸಿ",
    unavailable: "ಲಭ್ಯವಿಲ್ಲ",
    dietary: "ಆಹಾರದ ವಿವರಗಳನ್ನು ಖಚಿತಪಡಿಸಬೇಕು",
    vegetarian: "ಸಸ್ಯಾಹಾರಿ",
    emptySearchTitle: "ಯಾವುದೂ ಕಂಡುಬಂದಿಲ್ಲ.",
    emptySearchDescription: "ಬೇರೆ ಪದದಿಂದ ಹುಡುಕಿ ಅಥವಾ ಬೇರೆ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    emptyMenuTitle: "ಮೆನು ವಿವರಗಳು ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿವೆ.",
    emptyMenuDescription: "ಮೆನು ವಿವರಗಳು ಖಚಿತವಾದಂತೆ ಇನ್ನಷ್ಟು ತಿನಿಸುಗಳನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ.",
    clearSearch: "ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ",
    menuFootnote: "ಆಹಾರದ ವಿವರಗಳು, ಪದಾರ್ಥಗಳು ಮತ್ತು ಲಭ್ಯತೆಯನ್ನು ಕಾವೇರಿ ಕೆಫೆ ಖಚಿತಪಡಿಸುತ್ತದೆ. ಅಲರ್ಜಿ ಕುರಿತು ಕೆಫೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ."
  },
  hi: {
    eyebrow: "शुद्ध शाकाहारी पसंदीदा व्यंजन",
    title: "कावेरी मेन्यू",
    description: "दक्षिण भारतीय नाश्ता, भोजन, चावल के विशेष व्यंजन, स्नैक्स और गर्म पेय देखें।",
    search: "मेन्यू में खोजें...",
    everything: "सब कुछ",
    everythingSecondary: "Everything",
    filter: "श्रेणी के अनुसार छाँटें",
    sortFeatured: "क्रम: पसंदीदा",
    sortLow: "कीमत: कम से ज़्यादा",
    sortHigh: "कीमत: ज़्यादा से कम",
    menuReference: "उदाहरणात्मक चित्र",
    available: "उपलब्ध",
    availability: "उपलब्धता की पुष्टि करें",
    unavailableStatus: "अभी उपलब्ध नहीं",
    addToBag: "बैग में जोड़ें",
    unavailable: "उपलब्ध नहीं",
    dietary: "आहार संबंधी जानकारी की पुष्टि करें",
    vegetarian: "शाकाहारी",
    emptySearchTitle: "कोई परिणाम नहीं मिला।",
    emptySearchDescription: "दूसरा शब्द खोजें या कोई अन्य श्रेणी चुनें।",
    emptyMenuTitle: "मेन्यू की जानकारी जल्द आएगी।",
    emptyMenuDescription: "मेन्यू की जानकारी की पुष्टि होने पर और व्यंजन जोड़े जाएँगे।",
    clearSearch: "खोज मिटाएँ",
    menuFootnote: "आहार, सामग्री और उपलब्धता की जानकारी कैफ़े से पुष्टि करें। एलर्जी के बारे में कैफ़े से पूछें।"
  },
  te: {
    eyebrow: "శుద్ధ శాకాహార ఇష్టమైన వంటకాలు",
    title: "కావేరి మెను",
    description: "దక్షిణ భారత అల్పాహారం, భోజనం, అన్నం ప్రత్యేకాలు, చిరుతిళ్లు మరియు వేడి పానీయాలను చూడండి.",
    search: "మెనూలో వెతకండి...",
    everything: "అన్నీ",
    everythingSecondary: "Everything",
    filter: "వర్గం ద్వారా వడపోసి",
    sortFeatured: "క్రమం: ఇష్టమైనవి",
    sortLow: "ధర: తక్కువ నుండి ఎక్కువ",
    sortHigh: "ధర: ఎక్కువ నుండి తక్కువ",
    menuReference: "ఉదాహరణ చిత్రం",
    available: "అందుబాటులో ఉంది",
    availability: "లభ్యతను నిర్ధారించాలి",
    unavailableStatus: "ప్రస్తుతం అందుబాటులో లేదు",
    addToBag: "బ్యాగ్‌లో చేర్చండి",
    unavailable: "అందుబాటులో లేదు",
    dietary: "ఆహార వివరాలను నిర్ధారించాలి",
    vegetarian: "శాకాహారం",
    emptySearchTitle: "ఏమీ కనుగొనబడలేదు.",
    emptySearchDescription: "మరో పదంతో వెతకండి లేదా వేరే వర్గాన్ని ఎంచుకోండి.",
    emptyMenuTitle: "మెను వివరాలు త్వరలో వస్తాయి.",
    emptyMenuDescription: "మెను వివరాలు నిర్ధారించిన తర్వాత మరిన్ని వంటకాలు చేర్చబడతాయి.",
    clearSearch: "శోధనను తొలగించండి",
    menuFootnote: "ఆహార వివరాలు, పదార్థాలు మరియు లభ్యతను కేఫ్‌తో నిర్ధారించండి. అలెర్జీల గురించి కేఫ్‌ను సంప్రదించండి."
  }
};

export default function MenuPage() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [language, setLanguage] = useState<MenuLanguage>("en");
  const [portionSelections, setPortionSelections] = useState<Record<string, "half" | "full">>({});
  const { addItem } = useCart();
  const ui = menuUi[language];

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("category");
    if (slug && menuCategories.some((item) => item.slug === slug)) setCategory(slug);
    const savedLanguage = window.localStorage.getItem("kaveri-menu-language");
    if (savedLanguage && isMenuLanguage(savedLanguage)) setLanguage(savedLanguage);
  }, []);

  const products = useMemo(() => {
    const filtered = menuProducts.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const localized = localizedMenuProduct(product, language);
      const matchesSearch = `${product.name} ${product.nameKannada} ${localized.name} ${localized.description}`.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    if (sort === "low") return [...filtered].sort((a, b) => a.priceRupees - b.priceRupees);
    if (sort === "high") return [...filtered].sort((a, b) => b.priceRupees - a.priceRupees);
    return filtered;
  }, [category, language, search, sort]);

  return (
    <div className="inner-page menu-page">
      <PageHeading className={`lang-${language}`} eyebrow={ui.eyebrow} title={ui.title} description={ui.description} />
      <div className="menu-toolbar">
        <label className="search-field"><Search size={17} /><span className="sr-only">Search menu</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={ui.search} /></label>
        <div className="menu-toolbar-controls">
          <label className="language-field"><Languages size={15} /><span className="sr-only">Select menu language</span><select value={language} onChange={(event) => {
            const selectedLanguage = event.target.value;
            if (isMenuLanguage(selectedLanguage)) {
              setLanguage(selectedLanguage);
              window.localStorage.setItem("kaveri-menu-language", selectedLanguage);
            }
          }}>{menuLanguageOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}</select></label>
          <label className="sort-field"><SlidersHorizontal size={15} /><span className="sr-only">Sort menu items</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">{ui.sortFeatured}</option><option value="low">{ui.sortLow}</option><option value="high">{ui.sortHigh}</option></select></label>
        </div>
      </div>
      <div className="menu-categories" aria-label={ui.filter}>
        <button aria-pressed={category === "all"} className={category === "all" ? "active" : ""} onClick={() => setCategory("all")} type="button"><span>{ui.everything}</span><span className={language === "en" ? "kannada-copy" : "menu-secondary"}>{ui.everythingSecondary}</span></button>
        {menuCategories.map((item) => {
          const copy = localizedMenuCategory(item, language);
          return <button aria-pressed={category === item.slug} key={item.slug} type="button" className={category === item.slug ? "active" : ""} onClick={() => setCategory(item.slug)}><span className={`menu-localized-copy lang-${language}`}>{copy.name}</span><span className={language === "en" ? "kannada-copy" : "menu-secondary"}>{copy.secondaryName}</span></button>;
        })}
      </div>

      {products.length ? (
        <div className="product-grid">
          {products.map((product) => {
            const copy = localizedMenuProduct(product, language);
            const categoryItem = menuCategories.find((item) => item.slug === product.category);
            const localizedCategory = categoryItem ? localizedMenuCategory(categoryItem, language) : null;
            const selectedPortionId = portionSelections[product.slug] ?? product.portionOptions?.[0]?.id;
            const selectedPortion = product.portionOptions?.find((option) => option.id === selectedPortionId);
            const shownPrice = selectedPortion?.priceRupees ?? product.priceRupees;
            return (
              <article className={`product-card ${product.available === false ? "unavailable" : ""} ${["kaveri-special-dosa", "kaveri-full-meals"].includes(product.slug) ? "featured-product" : ""}`} key={product.slug}>
                <Link href={`/menu/${product.slug}?lang=${language}`} className="product-photo">
                <Image src={imageUrl(product.image, 700)} alt={`Illustrative photograph of ${product.name}`} fill sizes="(max-width: 700px) 90vw, 33vw" />
                  <span className="product-photo-note">{ui.menuReference}</span>
                  <span className="product-status">{product.available === true ? ui.available : product.available === false ? ui.unavailableStatus : ui.availability}</span>
                </Link>
                <div className="product-info">
                  <div className="product-title-row"><h2><Link className={`menu-localized-copy lang-${language}`} href={`/menu/${product.slug}?lang=${language}`}>{copy.name}</Link><span className={`product-name-secondary ${language === "en" ? "kannada-copy" : "menu-secondary"}`}>{copy.secondaryName}</span></h2><span>{formatRupees(shownPrice)}</span></div>
                  <p className={`product-description-en menu-localized-copy lang-${language}`}>{copy.description}</p>
                  <p className={`product-description-secondary ${language === "en" ? "kannada-copy" : "menu-secondary"}`}>{copy.secondaryDescription}</p>
                  {product.portionOptions && <label className="portion-select">Portion<select aria-label={`Choose a portion for ${product.name}`} value={selectedPortionId} onChange={(event) => {
                    const selected = event.target.value;
                    if (selected === "half" || selected === "full") {
                      setPortionSelections((current) => ({ ...current, [product.slug]: selected }));
                    }
                  }}>{product.portionOptions.map((option) => <option value={option.id} key={option.id}>{option.label} — {formatRupees(option.priceRupees)}</option>)}</select></label>}
                  <div className="product-meta"><span className={`menu-localized-copy lang-${language}`}>{localizedCategory?.name}</span><span>{product.vegetarian === null ? ui.dietary : ui.vegetarian}</span></div>
                  <button className="button button-dark product-add" disabled={product.available === false} onClick={() => addItem(product, selectedPortionId)} type="button">{product.available === false ? ui.unavailable : ui.addToBag} <ArrowUpRight size={14} /></button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="menu-empty">
          <span className="empty-flower">✳</span>
          <h2 className={`menu-localized-copy lang-${language}`}>{search ? ui.emptySearchTitle : ui.emptyMenuTitle}</h2>
          <p className={`menu-localized-copy lang-${language}`}>{search ? ui.emptySearchDescription : ui.emptyMenuDescription}</p>
          {search && <button className="text-link" type="button" onClick={() => setSearch("")}>{ui.clearSearch} <ArrowUpRight size={14} /></button>}
        </div>
      )}
      <div className="menu-footnote"><span>✳</span><p className={`menu-localized-copy lang-${language}`}>{ui.menuFootnote}</p></div>
    </div>
  );
}
