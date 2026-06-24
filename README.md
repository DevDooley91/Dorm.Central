# Dorm Central

The one-stop shop for dorm essentials — entertainment, lifestyle, and
quality-of-life upgrades, bundled and priced for the meal-plan budget.

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## What's included

- **Homepage** (`/`) — hero, featured products, bundles, guarantee section
- **Products** (`/products`) — all 8 individual items
- **Product detail** (`/products/[slug]`) — dynamic page per product, add to cart
- **Bundles** (`/bundles`) — Starter Pack / Setup Kit / Ultimate Dorm
- **Cart** (`/cart`) — client-side cart with quantity controls, persisted to `localStorage`

All product and bundle data lives in one place: `src/lib/data.ts`. Edit prices,
descriptions, or add new products there — every page pulls from it.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/
    layout.tsx          # root layout — fonts, nav, footer, cart provider
    page.tsx             # homepage
    globals.css
    products/
      page.tsx            # product listing
      [slug]/page.tsx      # individual product page
    bundles/
      page.tsx             # bundle listing
    cart/
      page.tsx              # cart page
  components/
    Nav.tsx
    Footer.tsx
    ProductCard.tsx
    BundleCard.tsx
    AddToCartButton.tsx
  context/
    CartContext.tsx        # cart state + localStorage persistence
  lib/
    data.ts                 # products + bundles — single source of truth
```

## Cart — current state and next steps

The cart is fully functional client-side: add, remove, update quantity,
persists across page reloads via `localStorage`. It does **not** yet talk to
a real payment processor. The checkout button on `/cart` is a placeholder.

To wire up real checkout, the cleanest options are:

1. **Stripe Checkout** — create an API route at `src/app/api/checkout/route.ts`
   that takes `lines` from the cart, creates a Stripe Checkout Session, and
   redirects. Stripe's Node SDK works natively in Next.js API routes.
2. **TikTok Shop** — if you're driving traffic from TikTok content, you may
   not need a custom checkout at all. Link directly to your TikTok Shop
   product/bundle listings instead, and use this site as the
   brand/marketing layer.
3. **Shopify** — point the "Checkout" button at a Shopify cart permalink if
   you migrate fulfillment to Shopify later.

## Brand tokens

Colors and fonts are defined in `tailwind.config.js`:

| Token | Value | Use |
|---|---|---|
| `accent` | `#FF4D00` | Primary CTA, highlights |
| `accent2` | `#0031FF` | Secondary accent |
| `ink` | `#0E0E0E` | Dark backgrounds, primary text |
| `bg` | `#F5F2EB` | Page background |
| `muted` | `#7A7870` | Secondary text |

Display font is Bebas Neue (`font-display`), body font is Outfit
(`font-body`), both loaded via `next/font/google` in `layout.tsx`.

## Deploying

This is a standard Next.js app — deploys cleanly to Vercel, Netlify, or any
Node host.

**Vercel (recommended, zero config):**
```bash
npm install -g vercel
vercel
```

**Or push to GitHub and import the repo at vercel.com/new** — it auto-detects
Next.js and deploys on every push to main.
