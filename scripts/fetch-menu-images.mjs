import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const items = [
  ["idli-one-piece", "Idli (1 Pc)", "idli", ["idli"]],
  ["idli-two-pieces", "Idli (2 Pcs)", "idli plate", ["idli"]],
  ["uddina-vada", "Uddina Vada (1 Pc)", "medu vada", ["vada"]],
  ["idli-vada-combo", "Idli Vada Combo", "idli vada", ["idli", "vada"]],
  ["rava-idli", "Rava Idli (1 Pc)", "rava idli", ["rava", "idli"]],
  ["tatte-idli-one-piece", "Tatte Idli (1 Pc)", "tatte idli", ["idli"]],
  ["tatte-idli-two-pieces", "Tatte Idli (2 Pcs)", "tatte idli plate", ["idli"]],
  ["ghee-pudi-tatte-idli", "Ghee Pudi Tatte Idli", "podi idli", ["idli"]],
  ["ghee-pudi-idli-two-pieces", "Ghee Podi Idli (2 Pcs)", "ghee podi idli", ["idli"]],
  ["khara-bath", "Khara Bath", "khara bath Karnataka", ["bath"]],
  ["kesari-bath", "Kesari Bath", "kesari bath", ["kesari"]],
  ["chow-chow-bath", "Chow-Chow Bath", "chow chow bath South Indian", ["bath"]],
  ["shavige-bath", "Shavige Bath", "vermicelli bath South Indian", ["vermicelli", "upma"]],
  ["poori-saagu", "Poori Saagu", "poori sagu", ["poori", "sagu"]],
  ["plain-dosa", "Plain Dosa", "plain dosa", ["dosa"]],
  ["kali-dosa", "Kali Dosa", "kali dosa", ["dosa"]],
  ["set-dosa", "Set Dosa", "set dosa", ["dosa"]],
  ["masala-dosa", "Masala Dosa", "masala dosa vegetarian", ["dosa"]],
  ["paper-dosa", "Paper Dosa", "paper dosa", ["dosa"]],
  ["onion-dosa", "Onion Dosa", "onion dosa", ["dosa"]],
  ["ghee-pudi-dosa", "Ghee Pudi Dosa", "podi dosa", ["dosa"]],
  ["paper-masala-dosa", "Paper Masala Dosa", "paper masala dosa", ["dosa"]],
  ["butter-dosa", "Butter Dosa", "butter dosa", ["dosa"]],
  ["kaveri-special-dosa", "Kaveri Special Dosa", "South Indian special dosa", ["dosa"]],
  ["kaveri-full-meals", "Kaveri Full Meals", "South Indian vegetarian thali banana leaf", ["thali", "meal"]],
  ["mini-meals", "Mini Meals", "South Indian mini meals", ["meal", "rice"]],
  ["veg-palav", "Veg Palav", "vegetable pulao", ["pulao", "palav"]],
  ["rice-bath", "Rice Bath", "South Indian rice bath", ["rice", "bath"]],
  ["puliyogare", "Puliyogare", "puliyogare tamarind rice", ["puliyogare", "tamarind rice"]],
  ["chitranna-lemon-rice", "Chitranna (Lemon Rice)", "South Indian lemon rice", ["lemon rice", "chitranna"]],
  ["bisibele-bath", "Bisibele Bath", "bisi bele bath", ["bisi", "bath"]],
  ["pongal", "Pongal", "South Indian pongal", ["pongal"]],
  ["vangi-bath", "Vangi Bath", "vangi bath brinjal rice", ["vangi", "brinjal", "bath"]],
  ["curd-rice", "Curd Rice", "South Indian curd rice", ["curd rice"]],
  ["bajji-two-pieces", "Bajji (2 Pcs)", "Indian bajji", ["bajji"]],
  ["maddur-vada", "Maddur Vada", "Maddur vada", ["maddur", "vada"]],
  ["special-maddur-vada", "Special Maddur Vada", "Maddur vada snack", ["maddur", "vada"]],
  ["masala-vada-four-pieces", "Masala Vada (4 Pcs)", "masala vada", ["vada"]],
  ["mangalore-buns", "Mangalore Buns", "Mangalore buns", ["buns"]],
  ["bonda-soup", "Bonda Soup", "bonda soup South Indian", ["bonda", "soup"]],
  ["goli-bajji-four-pieces", "Goli Bajji (4 Pcs)", "goli bajji", ["bajji"]],
  ["mangalore-bonda-two-pieces", "Mangalore Bonda (2 Pcs)", "Mangalore bonda", ["bonda"]],
  ["chapati", "Chapati", "Indian chapati flatbread", ["chapati"]],
  ["ragi-mudde", "Ragi Mudde", "ragi mudde", ["ragi", "mudde"]],
  ["poori", "Poori", "Indian poori puri", ["poori"]],
  ["filter-coffee", "Filter Coffee", "South Indian filter coffee davara", ["coffee"]],
  ["black-coffee", "Black Coffee", "black coffee cup", ["coffee"]],
  ["tea", "Tea", "Indian chai tea", ["tea"]],
  ["special-tea", "Special Tea", "masala chai tea", ["chai", "tea"]],
  ["badam-milk", "Badam Milk", "badam milk almond drink", ["badam", "almond", "milk"]],
  ["horlicks", "Horlicks", "Horlicks malt drink", ["horlicks"]],
  ["boost", "Boost", "Boost malt drink India", ["boost"]]
];

const allowedLicenses = new Set(["cc0", "pdm", "by", "by-sa"]);
const excludedTerms = /\b(chicken|beef|pork|lamb|fish|seafood|meat|non.?veg)\b/i;
const fallbackQueries = {
  "idli-vada-combo": "idli vada plate",
  "tatte-idli-one-piece": "idli Karnataka",
  "tatte-idli-two-pieces": "idli plate",
  "ghee-pudi-tatte-idli": "idli podi",
  "ghee-pudi-idli-two-pieces": "idli podi",
  "kali-dosa": "South Indian dosa",
  "kaveri-special-dosa": "masala dosa",
  "khara-bath": "upma South Indian",
  "chow-chow-bath": "khara bath kesari bath",
  "poori-saagu": "poori potato curry",
  "mini-meals": "South Indian thali rice",
  "rice-bath": "South Indian rice dish",
  "maddur-vada": "Indian vada snack",
  "special-maddur-vada": "Indian vada snack",
  "horlicks": "malted milk drink",
  "boost": "malted drink"
};
const usedImages = new Set();
const manifest = [];
const imageMap = {};
const imageDirectory = path.resolve("public", "images", "menu");

await mkdir(imageDirectory, { recursive: true });

for (const [slug, name, query, keywords] of items) {
  let saved = false;
  for (const searchQuery of [query, fallbackQueries[slug]].filter(Boolean)) {
    const searchUrl = new URL("https://api.openverse.org/v1/images/");
    searchUrl.searchParams.set("q", searchQuery);
    searchUrl.searchParams.set("page_size", "30");
    searchUrl.searchParams.set("mature", "false");

    const searchResponse = await fetch(searchUrl);
    if (!searchResponse.ok) throw new Error(`Openverse search failed for ${name}: ${searchResponse.status}`);
    const { results } = await searchResponse.json();
    const candidates = results
      .filter((result) => allowedLicenses.has(result.license))
      .filter((result) => !excludedTerms.test(`${result.title} ${result.description ?? ""}`))
      .filter((result) => !usedImages.has(result.id) && !usedImages.has(result.url))
      .map((result) => {
        const text = `${result.title} ${result.description ?? ""} ${(result.tags ?? []).map((tag) => tag.name).join(" ")}`.toLowerCase();
        const score = keywords.reduce((total, word) => total + (text.includes(word.toLowerCase()) ? 1 : 0), 0);
        return { result, score };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score);

    for (const { result } of candidates) {
      const imageResponse = await fetch(result.url);
      if (!imageResponse.ok) continue;
      const contentType = imageResponse.headers.get("content-type")?.split(";")[0];
      const extension = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[contentType];
      if (!extension) continue;

      const imagePath = `/images/menu/${slug}.${extension}`;
      await writeFile(path.join(imageDirectory, `${slug}.${extension}`), Buffer.from(await imageResponse.arrayBuffer()));
      imageMap[slug] = imagePath;
      usedImages.add(result.id);
      usedImages.add(result.url);
      manifest.push({
        slug,
        menuItem: name,
        imagePath,
        title: result.title,
        creator: result.creator,
        source: result.foreign_landing_url,
        imageUrl: result.url,
        license: result.license,
        licenseVersion: result.license_version,
        licenseUrl: result.license_url,
        attribution: result.attribution
      });
      console.log(`Saved ${slug}: ${result.title} (${result.license})`);
      saved = true;
      break;
    }
    if (saved) break;
  }
  if (!saved) console.error(`No unique commercial-use image found for ${slug} (${query})`);
}

if (Object.keys(imageMap).length === items.length) {
  const mapSource = `export const menuProductImages: Record<string, string> = ${JSON.stringify(imageMap, null, 2)};\n`;
  await writeFile(path.resolve("src", "lib", "menu-image-map.ts"), mapSource, "utf8");
  await writeFile(path.join(imageDirectory, "attributions.json"), `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
}

console.log(`Downloaded ${Object.keys(imageMap).length} unique product images for ${items.length} menu entries.`);
if (Object.keys(imageMap).length !== items.length) {
  process.exitCode = 1;
} else {
  console.log("Generated the product image mapping and attribution manifest.");
}
