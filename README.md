# ShikaDeal

ShikaDeal is a small curated storefront based in Kilifi, Kenya. The public site presents pre-loved items, new finds and handmade/3D-printed crafts in one collection.

## Project structure

- `index.html` — product-led homepage: short introduction, then the full collection with category filters (no separate shop page)
- `product.html` — shared product detail page (image lightbox with swipe on mobile)
- `guides.html` — Guides listing (reads `data/guides.json`)
- `journal.html` — Journal listing (reads `data/blog.json`)
- `journal-post.html` — Journal article page (`journal-post.html?id=…`)
- `about.html` — About page and contact (WhatsApp)
- `shop.html`, `bench.html`, `blog.html` — small redirect pages kept so old links still work (→ homepage collection, `journal.html`, `journal-post.html`; query strings are preserved)
- `deals.html`, `deal.html`, `prints.html` — earlier Deal Desk and 3D Prints pages, still in the previous style and not linked from the main navigation
- `data/` — public catalogue content
- `admin/` — existing administration interface
- `css/` — shared public styles
- `docs/operations/` — Deal Engine and Worker operational notes
- `docs/history/` — dated historical change notes

The Cloudflare Worker and Admin interface are maintained separately from the public-facing redesign. Keep their existing deployment settings and secrets in their respective environments.
