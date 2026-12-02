# Kaveri Cafe website

Responsive Next.js app for Kaveri Cafe. Shared business, ordering and menu content lives in `src/lib/site-data.ts`.

## Run locally

1. Install Node.js 18.17+.
2. Run `npm install`.
3. Run `npm run dev`, then open the local address shown in the terminal.
4. Run `npm run lint` and `npm run build` before deployment.

## Before launch

- Replace the empty phone, WhatsApp number, email, address, opening hours and social link in `siteConfig` with verified details.
- Dine-in, takeout and delivery are enabled. Delivery adds ₹20 per item and a ₹20 handling fee per delivery order. Confirm applicable taxes in `siteConfig.ordering` before publishing a final total.
- Catering and bulk-order enquiries are enabled. Pricing, minimum quantities, delivery details and availability are confirmed by the café; enquiries are not submitted until a configured contact method is available.
- Configure accepted payment methods in the same `siteConfig.ordering` object if the café wants to publish them; this site does not collect payment.
- `menuProducts` contains the official 52-item tiffin, dosa, meals, rice-specialty, savoury snack and hot-beverage menu, with English and Kannada names and descriptions. This is the single source used by the website, cart, menu endpoint and assistant.
- The menu language selector supports English, Kannada, Hindi and Telugu; Hindi and Telugu dish names are transliterated from the supplied English menu. Language copy and menu categories are maintained in `src/lib/site-data.ts`.
- Add current promotions to `specialOffers` and genuine, verified customer feedback to `customerStories`; both start empty by design.
- Menu imagery and the logo mark are taken from the supplied café menu PDF and stored in `public/images/kaveri-menu`. Replace these references with higher-resolution café photography if desired; interior photos remain illustrative.
- Confirm the exact Google Maps pin; the supplied share link resolves to a general search, not a confirmed café listing.
- Add authentic reviews only after customers provide permission and the café verifies their content.

WhatsApp, email and ordering actions remain clearly unavailable until the relevant business contact details are configured. The site does not store or submit customer enquiries to a server.

## Search and local SEO

- Set `NEXT_PUBLIC_SITE_URL` in the deployment environment to the verified canonical HTTPS domain. Until configured, canonical links and the XML sitemap are intentionally omitted rather than pointing to a guessed domain.
- Set `GOOGLE_SITE_VERIFICATION` to the Search Console HTML-tag verification value when provided. Search Console ownership, sitemap submission and indexing must then be completed in Google's account; the site does not claim indexing.
- Add verified locality, city, region, postal code, phone, opening hours, coordinates, price range, Instagram and Google review URL to `siteConfig` in `src/lib/site-data.ts`. Empty values are omitted from structured data and local search copy. The current Maps share URL is a general search, so it is not emitted as a verified map pin.
- The site generates `sitemap.xml` and `robots.txt`; the sitemap includes the homepage, service pages, 52 product pages and six crawlable category pages at `/menu/category/*`. Category routes are nested to avoid colliding with existing `/menu/[product-slug]` URLs (including the `filter-coffee` product page).
- Restaurant and menu JSON-LD uses the official menu records and exact listed prices. Ratings, review counts, coordinates, opening times and contact details are not invented. A review link appears only after a verified URL is configured.
- The homepage and menu category pages contain crawlable menu descriptions, names and prices. Menu photos may be illustrative; confirm image accuracy and licensing before presenting them as exact dish photographs.
- The supplied business address and locality are not present in the project configuration. Add verified details before targeting location-specific queries or completing Google Business Profile/Search Console setup.

## Menu AI assistant (optional)

The floating assistant uses a FastAPI service, OpenAI chat and embeddings, and a persistent ChromaDB index. It does not return scripted answers. Until the backend is configured and the menu has been indexed, it reports that it is unavailable and directs customers to the menu.

1. Start the website with `npm run dev`. The backend reads the official menu from `http://127.0.0.1:3000/api/menu` by default; set `MENU_SOURCE_URL` in `backend/.env` if Next.js is running on another port.
2. Create `backend/.env` from `backend/.env.example` and set `OPENAI_API_KEY`. Keep the key server-side; never add it to a `NEXT_PUBLIC_*` variable or commit it.
3. From the repository root, create and activate a Python virtual environment, then install `backend/requirements.txt`.
4. With Next.js reachable and the backend environment active, run `python -m backend.app.ingest` to generate embeddings and index all official menu products.
5. Run the API with `uvicorn backend.app.main:app --host 127.0.0.1 --port 8000`. Check `/api/health`, then try the assistant from the website.
6. Run focused backend checks with `python -m unittest backend.tests.test_query_processing`; run `npm run lint` and `npm run build` for the website.

Set `NEXT_PUBLIC_CHAT_API_URL` at build time if the browser should call a deployed API host other than the local default. Configure that host's allowed browser origins with `ALLOWED_ORIGINS`. The chat endpoint is rate-limited; exact product and portion prices are selected from structured menu data, while semantic retrieval supplies supporting context. Re-run ingestion after menu updates. The index and local Python environment are excluded from version control.
