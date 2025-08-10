# Aurelia Luxe — Luxurious Cosmetics Store (Starter)

A ready-to-deploy static storefront with:
- Elegant Tailwind styling
- Product grid + detail page
- Working cart (localStorage)
- SEO files (robots.txt, sitemap.xml)
- PWA (manifest + service worker)

## Quick Start
1. Deploy to Netlify or Vercel, or serve locally with any static server.
2. Edit `assets/data/products.json` to add real products and images.
3. Replace placeholder images in `assets/img/`.
4. Update copy across `about.html`, `privacy.html`.

*Note:* On `file://` the fetch for JSON may be blocked. Use a local server (e.g. `npx serve`).

## Structure
- index.html — Hero + Featured
- shop.html — Filters + Sort
- product.html — Product details via `?id=`
- cart.html — Cart management
- checkout.html — Demo checkout form
- assets/css/styles.css — Custom tweaks
- assets/js/*.js — Core scripts
- assets/data/products.json — Product catalog
- manifest.json, service-worker.js — PWA
- robots.txt, sitemap.xml — SEO helpers