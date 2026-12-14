# UPDATE — 13 DEC 2026

## Homepage
- Shorter introduction: "A curated little online shop with pre-loved pieces, new finds and things made by hand."
- The full collection (all products and crafts) now sits directly under it with the All / Pre-loved / New Finds / Crafts filters. The 8-item limit and the "view all" links were removed.
- `shop.html` is now a redirect to `index.html#collection`. The product page links back to the collection.

## Navigation
- Main navigation is now **Guides · Journal · About** on every page. The current page is underlined.
- Footer links: Guides · Journal · Contact (About page contact section).

## Guides
- `guides.html` restyled to the storefront theme. Cover shown uncropped; "Read free preview" and "Get the full guide" buttons unchanged in behaviour (both open Payhip in a new tab).
- No separate guide detail pages exist; guide cards link straight to Payhip.

## Journal (formerly From the Bench)
- New `journal.html` (listing) and `journal-post.html` (article), restyled to the storefront theme. The first article is shown as a larger lead card.
- Old links keep working: `bench.html` → `journal.html`; `blog.html?id=…` → `journal-post.html?id=…`.
- Article markdown rendering (marked + DOMPurify) unchanged.

## Mobile lightbox (product gallery)
- Close button was invisible (dark icon on a dark circle) — now a light circle with a clear X.
- Swiping left/right moves between images; vertical drags are ignored; pinch-zoom still works, and while zoomed in, swiping is paused so the image can be panned.
- Background is solid white (the page no longer shows through); counter text is readable.

## WhatsApp
- Number changed to `254136116158` in `js/storefront.js`, `about.html` and `prints.html`.

## Not changed
- `admin/`, `data/` and Worker configuration.
