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
- `menuProducts` contains the café-provided tiffin, dosa, meals, rice-specialty, savoury snack and hot-beverage menu, with English and Kannada names and descriptions. Chinese dishes are listed as a category but await item and price details.
- The menu language selector supports English, Kannada, Hindi and Telugu; Hindi and Telugu dish names are transliterated from the supplied English menu. Language copy and menu categories are maintained in `src/lib/site-data.ts`.
- Add current promotions to `specialOffers` and genuine, verified customer feedback to `customerStories`; both start empty by design.
- Menu imagery and the logo mark are taken from the supplied café menu PDF and stored in `public/images/kaveri-menu`. Replace these references with higher-resolution café photography if desired; custom-cake and interior photos remain illustrative.
- Confirm the exact Google Maps pin; the supplied share link resolves to a general search, not a confirmed café listing.
- Add authentic reviews only after customers provide permission and the café verifies their content.

WhatsApp, email and ordering actions remain clearly unavailable until the relevant business contact details are configured. The site does not store or submit customer enquiries to a server.
