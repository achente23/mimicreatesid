/* MimiCreatesID — site behaviour.
   Renders product grids from assets/js/products.js and wires up the small
   interactive bits (mobile nav, filters, search, sort, FAQ accordion).
   No build step, no dependencies. */

(function () {
  'use strict';

  /* ---------- helpers ------------------------------------------------- */

  var PALETTES = [
    ['#E3EFE9', '#BFDCD0'],
    ['#FBE9DD', '#F2CDB4'],
    ['#E8EDF5', '#C9D6E8'],
    ['#F4EEDC', '#E4D7B8'],
    ['#EAE7F2', '#D2CCE6'],
    ['#E6F0EF', '#C2DEDA']
  ];

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* A soft branded card image, drawn inline, for products with no photo yet. */
  function placeholderArt(product, index) {
    var pair = PALETTES[index % PALETTES.length];
    var initials = (product.title || 'Mimi')
      .split(/\s+/)
      .slice(0, 2)
      .map(function (word) { return word.charAt(0); })
      .join('')
      .toUpperCase();

    var svg = [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" role="img" aria-hidden="true">',
      '<defs><linearGradient id="g' + index + '" x1="0" y1="0" x2="1" y2="1">',
      '<stop offset="0" stop-color="' + pair[0] + '"/>',
      '<stop offset="1" stop-color="' + pair[1] + '"/>',
      '</linearGradient></defs>',
      '<rect width="400" height="320" fill="url(#g' + index + ')"/>',
      '<circle cx="326" cy="60" r="46" fill="#ffffff" opacity=".35"/>',
      '<circle cx="64" cy="266" r="70" fill="#ffffff" opacity=".22"/>',
      '<text x="200" y="182" text-anchor="middle" font-family="Georgia, serif" font-size="76"',
      ' fill="#1E2A2B" opacity=".38">' + escapeHtml(initials) + '</text>',
      '</svg>'
    ].join('');

    return '<div class="card__art card__art--placeholder">' + svg + '</div>';
  }

  function productCard(product, index) {
    var title = escapeHtml(product.title);
    var media = product.image
      ? '<div class="card__art"><img src="' + escapeHtml(product.image) + '" alt="' + title +
        '" loading="lazy" width="400" height="320"></div>'
      : placeholderArt(product, index);

    var badge = product.badge
      ? '<span class="card__badge">' + escapeHtml(product.badge) + '</span>'
      : '';

    var tags = (product.tags || []).length
      ? '<ul class="card__tags">' + product.tags.map(function (tag) {
          return '<li>' + escapeHtml(tag) + '</li>';
        }).join('') + '</ul>'
      : '';

    var description = product.description
      ? '<p class="card__text">' + escapeHtml(product.description) + '</p>'
      : '';

    var compare = product.compareAt
      ? '<s class="card__compare">' + escapeHtml(product.compareAt) + '</s>'
      : '';

    return [
      '<article class="card" data-category="' + escapeHtml(product.category || '') + '">',
      media, badge,
      '<div class="card__body">',
      '<h3 class="card__title">' + title + '</h3>',
      description, tags,
      '<div class="card__foot">',
      '<p class="card__price">' + escapeHtml(product.price || '') + compare + '</p>',
      '<a class="btn btn--etsy" href="' + escapeHtml(product.url) + '"',
      ' target="_blank" rel="noopener noreferrer">',
      'Buy on Etsy<span class="sr-only"> — ' + title + ' (opens in a new tab)</span>',
      '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M7 4h9v9m0-9L4 16"',
      ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"',
      ' stroke-linejoin="round"/></svg></a>',
      '</div></div></article>'
    ].join('');
  }

  function priceValue(product) {
    var match = String(product.price || '').replace(/,/g, '').match(/[\d.]+/);
    return match ? parseFloat(match[0]) : Number.POSITIVE_INFINITY;
  }

  /* ---------- product grids ------------------------------------------- */

  function renderGrid(node, items) {
    if (!items.length) {
      node.innerHTML =
        '<p class="grid__empty">No products match that filter just yet. ' +
        '<a href="' + escapeHtml(SHOP_URL) + '" target="_blank" rel="noopener noreferrer">' +
        'Browse the whole shop on Etsy</a>.</p>';
      return;
    }
    node.innerHTML = items.map(productCard).join('');
  }

  function initFeatured() {
    var node = document.querySelector('[data-featured]');
    if (!node) return;
    var limit = parseInt(node.getAttribute('data-featured'), 10) || 6;
    renderGrid(node, PRODUCTS.slice(0, limit));
  }

  function initShop() {
    var grid = document.querySelector('[data-shop-grid]');
    if (!grid) return;

    var filterBar = document.querySelector('[data-filters]');
    var search = document.querySelector('[data-search]');
    var sort = document.querySelector('[data-sort]');
    var count = document.querySelector('[data-count]');
    var active = 'All';

    if (filterBar) {
      var used = CATEGORIES.filter(function (category) {
        return PRODUCTS.some(function (product) { return product.category === category; });
      });
      filterBar.innerHTML = ['All'].concat(used).map(function (label, i) {
        return '<button type="button" class="chip' + (i === 0 ? ' is-active' : '') +
          '" data-filter="' + escapeHtml(label) + '"' +
          ' aria-pressed="' + (i === 0) + '">' + escapeHtml(label) + '</button>';
      }).join('');
    }

    function apply() {
      var term = (search && search.value || '').trim().toLowerCase();
      var items = PRODUCTS.filter(function (product) {
        if (active !== 'All' && product.category !== active) return false;
        if (!term) return true;
        var haystack = [product.title, product.description, product.category]
          .concat(product.tags || []).join(' ').toLowerCase();
        return haystack.indexOf(term) !== -1;
      });

      var order = sort && sort.value;
      if (order === 'price-asc') {
        items.sort(function (a, b) { return priceValue(a) - priceValue(b); });
      } else if (order === 'price-desc') {
        items.sort(function (a, b) { return priceValue(b) - priceValue(a); });
      } else if (order === 'title') {
        items.sort(function (a, b) { return String(a.title).localeCompare(String(b.title)); });
      }

      renderGrid(grid, items);
      if (count) {
        count.textContent = items.length + (items.length === 1 ? ' product' : ' products');
      }
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (event) {
        var button = event.target.closest('[data-filter]');
        if (!button) return;
        active = button.getAttribute('data-filter');
        Array.prototype.forEach.call(filterBar.querySelectorAll('[data-filter]'), function (el) {
          var on = el === button;
          el.classList.toggle('is-active', on);
          el.setAttribute('aria-pressed', String(on));
        });
        apply();
      });
    }
    if (search) search.addEventListener('input', apply);
    if (sort) sort.addEventListener('change', apply);

    apply();
  }

  /* Sample-data reminder: shows only while placeholder products are present. */
  function initSetupNotice() {
    var slot = document.querySelector('[data-setup-notice]');
    if (!slot) return;
    var samples = PRODUCTS.filter(function (product) { return product.placeholder; }).length;
    if (!samples) return;
    slot.innerHTML =
      '<p class="notice"><strong>Sample catalogue.</strong> ' + samples +
      ' of these entries are placeholders. Replace them with your real listings in ' +
      '<code>assets/js/products.js</code> — this notice disappears once they are gone.</p>';
  }

  /* ---------- chrome --------------------------------------------------- */

  function initNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.querySelector('[data-nav]');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initFaq() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-faq] button'), function (button) {
      button.addEventListener('click', function () {
        var item = button.closest('.faq__item');
        var open = item.classList.toggle('is-open');
        button.setAttribute('aria-expanded', String(open));
      });
    });
  }

  function initYear() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (node) {
      node.textContent = String(new Date().getFullYear());
    });
  }

  function initShopLinks() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-shop-url]'), function (link) {
      link.setAttribute('href', SHOP_URL);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initShopLinks();
    initSetupNotice();
    initFeatured();
    initShop();
    initNav();
    initFaq();
    initYear();
  });
})();
