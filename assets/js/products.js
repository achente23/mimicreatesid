/* ---------------------------------------------------------------------------
   MimiCreatesID — product catalogue
   ---------------------------------------------------------------------------
   This is the ONLY file you need to edit to add, remove or update products.
   Every page reads from it: the featured grid on the home page and the full
   shop grid on shop.html are both generated from the array below.

   One product looks like this:

   {
     id:          'unique-slug',              // any unique string
     title:       'Listing title',            // shown on the card
     category:    'Printables',               // must match a CATEGORIES entry
     price:       'US$3.00',                  // free text, shown as-is
     compareAt:   'US$4.00',                  // optional: crossed-out price
     badge:       'Instant download',         // optional: small ribbon
     description: 'One or two short lines.',  // optional
     tags:        ['ages 3-6', 'printable'],  // optional, small pills
     image:       'assets/img/my-photo.jpg',  // optional (see note below)
     url:         'https://www.etsy.com/listing/1234567890/slug'   // required
   }

   IMAGES
   ------
   Drop your Etsy listing photos into assets/img/ and point `image` at them,
   e.g. 'assets/img/busy-book.jpg'. If `image` is left empty a soft branded
   placeholder is drawn automatically, so the site never looks broken.

   BUY ON ETSY BUTTON
   ------------------
   `url` is where the "Buy on Etsy" button sends the shopper. Use the full
   listing URL from your Etsy dashboard. Anything left pointing at the shop
   page still works — it just lands on the shop instead of the listing.

   PLACEHOLDER FLAG
   ----------------
   `placeholder: true` marks a sample entry. While any sample entry is present
   a small amber notice appears above the grid reminding you to swap in the
   real listings. Delete the samples (or the flag) and the notice disappears
   on its own.
--------------------------------------------------------------------------- */

const SHOP_URL = 'https://www.etsy.com/shop/MimiCreatesID';

const CATEGORIES = [
  'Printables',
  'Activity Packs',
  'Wall Art',
  'Planners',
  'Party & Gifting'
];

const PRODUCTS = [
  {
    id: 'sample-busy-book',
    title: 'Toddler Busy Book Printable',
    category: 'Activity Packs',
    price: 'US$3.00',
    compareAt: 'US$4.00',
    badge: 'Instant download',
    description: 'Quiet-time pages for shapes, colours and matching. Print, cut, done.',
    tags: ['ages 2–4', 'PDF'],
    image: '',
    url: SHOP_URL,
    placeholder: true
  },
  {
    id: 'sample-routine-chart',
    title: 'Morning & Bedtime Routine Chart',
    category: 'Printables',
    price: 'US$3.00',
    compareAt: 'US$4.00',
    badge: 'Instant download',
    description: 'A calm, picture-led routine chart that takes the nagging out of mornings.',
    tags: ['ages 3–7', 'PDF'],
    image: '',
    url: SHOP_URL,
    placeholder: true
  },
  {
    id: 'sample-tracing',
    title: 'Alphabet Tracing Worksheets',
    category: 'Activity Packs',
    price: 'US$3.00',
    compareAt: 'US$4.00',
    badge: 'Instant download',
    description: 'A–Z letter practice with chunky guide lines for small hands.',
    tags: ['ages 4–6', 'PDF'],
    image: '',
    url: SHOP_URL,
    placeholder: true
  },
  {
    id: 'sample-nursery-set',
    title: 'Nursery Wall Art Set of 3',
    category: 'Wall Art',
    price: 'US$4.50',
    badge: 'Instant download',
    description: 'Soft, neutral prints that suit a shared room as easily as a nursery.',
    tags: ['printable art', 'A4 + 8x10'],
    image: '',
    url: SHOP_URL,
    placeholder: true
  },
  {
    id: 'sample-meal-planner',
    title: 'Weekly Family Meal Planner',
    category: 'Planners',
    price: 'US$3.00',
    compareAt: 'US$4.00',
    badge: 'Instant download',
    description: 'Plan the week, build the shopping list, stop the 5pm panic.',
    tags: ['printable', 'PDF'],
    image: '',
    url: SHOP_URL,
    placeholder: true
  },
  {
    id: 'sample-party-kit',
    title: 'Kids Party Printable Kit',
    category: 'Party & Gifting',
    price: 'US$5.00',
    badge: 'Instant download',
    description: 'Invites, labels, thank-you cards and banners in one matching set.',
    tags: ['editable', 'PDF'],
    image: '',
    url: SHOP_URL,
    placeholder: true
  }
];
