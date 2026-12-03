# STYLORA — Your Style. Your Aura.

A responsive shopping-discovery and budget outfit-planning web app built with React, Vite and Tailwind CSS v4.

## Features
- Responsive desktop and mobile navigation with quick search.
- Curated product listings from Amazon India, Flipkart, Meesho, Myntra and AJIO.
- Marketplace, audience, style, category and price filters.
- Sorting by price and listing rating.
- Product detail pages with validated direct marketplace links.
- Browser-persisted wishlist.
- Five-step Smart Stylist with budget-based two-piece outfit recommendations.
- Curated outfit combinations, under-₹500 picks, footwear and college backpacks.
- About, privacy, terms and affiliate disclosure pages.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```
Vite generates the production output in `dist/`.

## Vercel
Framework: Vite. Build command: `npm run build`. Output directory: `dist`. Root directory: repository root. No environment variables are required for this frontend release.

## Marketplace prices and listings
Product names, direct merchant URLs, prices, ratings and review counts are curated from marketplace product pages or search-index snapshots. They are not continuously refreshed by an API. Some Meesho and Myntra indexed listings may be several weeks old. Prices may change by size, colour, location, seller, coupon, delivery and stock. Always recheck the merchant page before ordering. Outfit totals are arithmetic sums of displayed listing prices and exclude delivery, taxes and coupons.

Product images are used only when a listing image URL was available. Cards show a branded fallback when an image is absent or fails to load. The product purchase links are direct marketplace links, not affiliate links. This release does not claim or track affiliate commissions.

## Current scope
This is a frontend MVP. It does not include customer accounts, cloud wishlist sync, checkout, payment processing, live inventory, price alerts, community uploads, admin catalogue management or an external AI model. Outfit recommendations are deterministic and run in the browser. Live marketplace feeds or affiliate attribution require approved APIs/programmes and secure server-side integration. Do not scrape marketplaces in breach of their terms.

## Security notes
- No private API keys or credentials are included.
- Environment files, Vercel project metadata, dependencies and build output are excluded from Git.
- Product links are restricted to HTTPS URLs on the matching marketplace host allowlist.
- External product links use `nofollow noopener noreferrer`.
- Wishlist storage contains only product IDs and validates stored values.
- No untrusted HTML is rendered.
- Vercel adds `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` headers.

A static frontend cannot guarantee zero bugs. Run the production build and test important user flows on desktop and mobile before public launch.
