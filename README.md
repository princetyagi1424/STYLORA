# STYLORA

STYLORA is a simple customer ordering and fulfilment website. Customers browse genuine product-listing photos, place orders on STYLORA, choose a payment method and follow fulfilment updates from their account. A private admin portal manages supplier purchases and delivery statuses.

## Customer features

- Responsive shopping home, search and category navigation.
- 107 seeded image-backed products sourced from public product listings.
- Actual listing photo URLs; no AI-generated or unrelated stock images are substituted.
- Online price and COD price shown separately.
- Search, category/audience/budget filters, sorting and rating filters.
- Persistent browser cart, wishlist and four-product comparison.
- Email/password customer registration and sign-in.
- Delivery-address checkout.
- My Orders page with order status timeline and refresh polling.
- COD order placement and customer cancellation while an order is still pending and unpaid.

## Private admin portal

- Route: `/prince/admin`.
- Admin ID/password are checked server-side against a salted PBKDF2-SHA256 hash; the password is not embedded in the frontend.
- Rate-limited login and 8-hour admin sessions.
- Orders grouped by pending purchase, awaiting payment, supplier ordered, on the way, nearby hub, delivered and cancelled.
- Admin-only supplier store name, supplier product link and stored supplier price.
- Admin can add tracking details, private notes, mark fulfilment statuses and mark COD collected.
- Customer-facing order events are written to the database after admin status updates.

## Price rules

- Online price: supplier-price snapshot + 7%.
- COD price: supplier-price snapshot + 10%.
- Prices are rounded to the nearest rupee and recalculated by the server from the current stored catalogue snapshot. The customer cannot submit their own price.
- The admin must verify the live supplier listing, exact variant and stock before making a manual purchase. The catalogue is not a live marketplace price API.

## Backend

- Supabase project: `stylora-commerce`, region `ap-south-1`.
- Supabase Auth for customers.
- PostgreSQL tables with Row Level Security enabled; direct browser access to supplier/order tables is revoked.
- Edge Functions: `public-catalog`, `commerce-api`, `admin-api`, `razorpay-webhook`.
- Vercel environment: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`.

## Payment readiness

- COD orders can be placed and appear in the admin queue. COD collection and delivery are currently manual; no courier/COD collection provider is integrated.
- Online payment UI remains disabled until Razorpay credentials are added as Supabase Edge Function secrets:
  - `RAZORPAY_KEY_ID`
  - `RAZORPAY_KEY_SECRET`
  - `RAZORPAY_WEBHOOK_SECRET`
- Razorpay webhook endpoint:
  `https://mpyjqzlicxvzaewiriiq.supabase.co/functions/v1/razorpay-webhook`
- Subscribe the webhook to `order.paid` and `payment.captured`.
- Never put Razorpay secrets, Supabase secret keys or service-role keys in the frontend or GitHub.

## Not yet integrated

- Live inventory/price feeds and automatic supplier purchase.
- Courier partner booking, shipping fees, COD collection, shipment tracking API and returns/refunds automation.
- Business legal identity, GST/tax invoice setup, grievance officer/support contact details and published customer policies. These must be configured before accepting public live orders.
- SMTP/custom email delivery for customer account confirmations and transactional emails should be set up before launch.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

## Production build

```bash
npm run build
```

Use the Supabase Dashboard to configure the secrets above. Keep all `.env` files out of source control.
