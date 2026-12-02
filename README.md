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
- Configure accepted payment methods in the same `siteConfig.ordering` object if the café wants to publish them; this site does not collect payment.
- `menuProducts` contains the café-provided tiffin, dosa, meals, rice-specialty, savoury snack and hot-beverage menu. Chinese dishes are listed as a category but await item and price details.
- Add current promotions to `specialOffers` and genuine, verified customer feedback to `customerStories`; both start empty by design.
- Replace illustrative Unsplash images with approved Kaveri Cafe photography and adjust the image IDs in `categoryCards` and `galleryImages`.
- Confirm the exact Google Maps pin; the supplied share link resolves to a general search, not a confirmed café listing.
- Add authentic reviews only after customers provide permission and the café verifies their content.

WhatsApp, email and ordering actions remain clearly unavailable until the relevant business contact details are configured. The site does not store or submit customer enquiries to a server.
