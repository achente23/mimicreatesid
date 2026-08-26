# MimiCreatesID — shop website

A small, fast website for the Etsy shop
[MimiCreatesID](https://www.etsy.com/shop/MimiCreatesID). Every product card
carries a **Buy on Etsy** button that opens the listing on Etsy, where checkout,
instant downloads and buyer protection are handled.

Plain HTML, CSS and JavaScript — no build step, no dependencies, no framework.
Open `index.html` in a browser and it works.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home — hero, why-buy strip, featured products, how it works, about teaser |
| `shop.html` | Full catalogue with category filters, search and sorting |
| `about.html` | The story behind the shop |
| `faq.html` | Downloads, printing, licence and returns |

## Adding your real products

Everything on the site is generated from one file: **`assets/js/products.js`**.
Edit the `PRODUCTS` array and both grids update.

```js
{
  id:          'busy-book',                    // any unique string
  title:       'Toddler Busy Book Printable',  // listing title
  category:    'Activity Packs',               // must match a CATEGORIES entry
  price:       'US$3.00',                      // shown as-is
  compareAt:   'US$4.00',                      // optional crossed-out price
  badge:       'Instant download',             // optional ribbon
  description: 'Quiet-time pages for shapes and colours.',
  tags:        ['ages 2–4', 'PDF'],            // optional pills
  image:       'assets/img/busy-book.jpg',     // optional (see below)
  url:         'https://www.etsy.com/listing/1234567890/toddler-busy-book'
}
```

Only `title` and `url` are really required. `url` is where **Buy on Etsy**
sends the shopper — paste the full listing URL from your Etsy dashboard.

**Categories** live in the `CATEGORIES` array at the top of the same file. The
filter chips on the shop page only show categories that at least one product
uses, so you can rename or add to them freely.

**Images**: save your Etsy listing photos into `assets/img/` and point `image`
at them (e.g. `assets/img/busy-book.jpg`). Anything left empty gets a soft
branded placeholder drawn automatically, so the site never looks broken while
you work through the catalogue. Around 1000×800px, saved as JPEG or WebP, keeps
pages quick to load.

**The amber "sample catalogue" notice** on the home and shop pages appears only
while entries flagged `placeholder: true` are present. Replace the six samples
with your real listings and the notice disappears on its own.

## Shop link

The Etsy shop URL is set once, as `SHOP_URL` at the top of
`assets/js/products.js`. Every "Visit the Etsy shop" button on the site reads
from it.

## Design notes

The palette is deliberately not pink: deep pine green, warm sand and terracotta
on a cream background. It reads as calm and grown-up, which suits a shopper who
is a parent first, and it doesn't skew the products towards one child's
bedroom.

Type is Fraunces for headings and Inter for body text, loaded from Google
Fonts, with system serif and sans-serif fallbacks so nothing breaks offline.

Other details worth keeping if you edit the CSS: cards and buttons keep a
minimum 44px touch target, focus outlines are visible for keyboard users, the
whole layout works down to 320px wide, and `prefers-reduced-motion` disables
the transitions.

## Running it locally

Just open `index.html`. If you would rather use a server:

```bash
npx serve .          # or: python3 -m http.server 8000
```

## Publishing

The site is static, so any host works:

- **GitHub Pages** — repository *Settings → Pages*, deploy from this branch,
  root folder. The `.nojekyll` file is already there so `assets/` is served
  as-is.
- **Netlify / Vercel / Cloudflare Pages** — drag the folder in, or connect the
  repository. No build command, publish directory `.`.

Once it is live, add the URL to your Etsy shop's "About" section so shoppers
can find it.
