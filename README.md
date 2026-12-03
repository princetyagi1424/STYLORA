# STYLORA

STYLORA is a simple shopping-discovery website that brings selected marketplace product listings into one searchable catalogue.

## Current catalogue

- 121 curated product records in the catalogue.
- 107 product records have a direct product photo URL and are eligible to appear in the shopping catalogue.
- 102 recently added Amazon India listings include the real photo URL displayed on the corresponding product listing, a product title, a listing price snapshot and a canonical product link.
- Existing photo-backed entries also link to their source marketplace pages.
- Listings without a verified source photo are not shown in the main catalogue. STYLORA does not substitute AI-generated or unrelated stock photos.

## Shopping features

- Responsive home page, category browsing and mobile navigation.
- Search by product name, brand, category, audience or marketplace.
- Filters for category, audience, marketplace, budget and minimum rating.
- Sort by price or rating, and load products in smaller batches.
- Product detail pages with original-source photos, ratings when available, price notes and direct store links.
- Persistent local cart, wishlist and side-by-side comparison for up to four items.
- Budget deals and the three-step Smart Stylist.

## Marketplace boundaries

STYLORA is a product-discovery and comparison layer. Its cart is a saved shopping list, not a shared checkout across marketplaces. Payment, order confirmation, delivery, order tracking, returns, refunds, customer reviews and seller operations remain on the original marketplace.

Prices, ratings, availability and seller details are listing snapshots and can change. The catalogue is not connected to live marketplace APIs. Sustainable automatic updates, checkout or order services require approved marketplace APIs/feeds and any required commercial permissions.

## Product image policy

Product-card images come from the product listing's own image URL. If an image fails to load, the interface shows an unavailable-photo placeholder; it never replaces it with an AI image or unrelated generic photo. The marketplaces and sellers retain ownership of their product imagery; use approved feeds or permissions for commercial scaling.

## Tech stack

- React 19
- Vite 6
- React Router
- Tailwind CSS v4
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```
