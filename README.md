# nexwave-website

Source for **www.nexwavesolutions.net**, the company portal of NexWave Solutions.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed as a static site on Cloudflare Pages.

## Branches

| Branch | Purpose | Deploys to |
| --- | --- | --- |
| `dev` | Day-to-day work. Default branch. | Preview: `https://dev.<project>.pages.dev` |
| `prod` | Live site. Protected; changes only via pull request from `dev`. | `https://www.nexwavesolutions.net` (also `nexwave-website.pages.dev`) |

## Deploys (Cloudflare Pages)

- Project: `nexwave-website`. Build command `npm run build`, output `dist`, Node 22 (from `.nvmrc`).
- Production branch: `prod`. Every push to `prod` deploys to the live site.
- Every push to `dev` deploys a preview at `https://dev.nexwave-website.pages.dev`.
- Environment variable: `PUBLIC_WEB3FORMS_KEY` (contact form).
- Custom domain: `www.nexwavesolutions.net`. DNS stays at Hostinger: `www` is a CNAME to `nexwave-website.pages.dev`, and the bare domain redirects to `www` from Hostinger. Email (MX records) stays on Hostinger.

## Run it locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + build into dist/
npm run preview   # serve dist/ locally
```

## Where things live

```
public/              Static files copied as-is: logos, favicons, robots.txt,
                     _redirects (old WordPress URLs), _headers (security/cache)
src/data/site.ts     Site name, contact email, header and footer links
src/data/products.ts Product list, "coming soon" cards, Pegboard's tool shelves
src/content/updates/ Updates posts (Markdown). Add a .md file to publish one.
src/components/      Header, Footer, SEO head, cards, CTA band
src/layouts/         BaseLayout (every page), LegalLayout (Privacy, Terms)
src/pages/           One file per route
src/styles/global.css Design tokens (colors, fonts) and shared styles
```

### Add an update post

Create `src/content/updates/my-post.md`:

```md
---
title: Pegboard adds a PDF compressor
description: One sentence, used on the list page and in search results.
date: 2027-01-15
---

Post body in Markdown.
```

### Add a product

Add an entry to `products` in `src/data/products.ts`. It appears on Home and Products automatically.

## Contact form

The form on `/contact` is sent by [Web3Forms](https://web3forms.com) to the inbox the access key was created for. Set the key as an environment variable named `PUBLIC_WEB3FORMS_KEY` in Cloudflare Pages (and in a local `.env` file to test locally; see `.env.example`).

## Design system

Palette "Ink and wave": Ink `#0B1220`, Slate `#475569`, Wave Blue `#1D4ED8`, Mist `#F3F5F9`, Line `#E2E8F0`. Headings in Space Grotesk, body in Inter (both self-hosted). Tokens are in `src/styles/global.css`.
