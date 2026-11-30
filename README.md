# Yuwan Internationals website

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Editing content

Almost all text lives in **`src/data/site.ts`**:

- `site` — company name, taglines, founder, phone numbers, email, and the **WhatsApp number** (`whatsapp`, digits only with country code). Change it once and every WhatsApp button updates.
- `products` — the three featured products (Rice, G9 Cavendish Banana, Terry Towels): text, highlights, banana spec sheet, towel "ideal for" list, photos.
- `categories`, `industries`, `reasons`, `values`, `about` — the other sections.

Photos are in `public/images/` (free Unsplash photos, resized). The logo trident is `public/logo-mark.png`; the favicon is `src/app/icon.png`.

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero, featured products, categories, industries, about, contact |
| `/products` | All products and categories |
| `/products/rice`, `/products/banana`, `/products/terry-towels` | Featured product detail pages |
| `/about` | About, why choose Yuwan, founder |
| `/contact` | WhatsApp, phone, email, quick quote links |

## Deploy

Easiest: push to GitHub and import the repo in [Vercel](https://vercel.com) (free tier), then add the domain `yuwaninternationals.com` in the Vercel project settings.
