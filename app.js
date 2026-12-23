'use strict';

/* ==========================================================================
   vkm78 — Catálogo mayorista · JavaScript puro
   --------------------------------------------------------------------------
   Para editar el catálogo, modificá solamente el array PRODUCTOS.
   Para cambiar el número de WhatsApp, editá CONFIG.whatsapp.
   ========================================================================== */

/* ---------- 1. Configuración general ---------- */
const CONFIG = {
  marca: 'vkm78',

  // Número de WhatsApp que recibe los pedidos (formato internacional, sin + ni espacios).
  // El pedido se envía a: https://wa.me/5491163721579?text=...
  whatsapp: '5491163721579',

  // Número de prueba indicado: 3515999008.
  // Para probar el envío con ese número en wa.me, usá "5493515999008" en CONFIG.whatsapp.
  whatsappPrueba: '3515999008'
};

const WHATSAPP_URL = 'https://wa.me/' + CONFIG.whatsapp;

/* ---------- 2. Productos ---------- */
/*
  Cada producto tiene:
  - id:          identificador único (sin espacios ni acentos)
  - nombre:      nombre visible en el catálogo
  - categoria:   "chombas" o "remeras"
  - precio:      número entero en pesos argentinos, por unidad
  - colores:     lista de { nombre, hex }
  - talles:      talles disponibles (por defecto S a XXL)
  - imagen:      ruta de la foto dentro de /img
  - posicion:    (opcional) punto de enfoque de la foto en el detalle, ej. "50% 25%"
  - descripcion: texto breve para el detalle de la prenda
*/
const PRODUCTOS = [
  {
    id: 'chomba-rayas-arena',
    nombre: 'Chomba Rayas Arena',
    categoria: 'chombas',
    precio: 31900,
    colores: [
      { nombre: 'Arena', hex: '#C7B295' },
      { nombre: 'Marfil', hex: '#EEE7D9' },
      { nombre: 'Negro', hex: '#171615' }
    ],
    talles: ['S', 'M', 'L', 'XL', 'XXL'],
    imagen: 'img/chomba-rayas-arena.jpg',
    posicion: '50% 42%',
    descripcion: 'Piqué de algodón con rayas tonales y calce relajado. Cuello clásico, manga corta y terminaciones suaves. Una pieza luminosa que eleva cualquier look.'
  },
  {
    id: 'chomba-pique-negro',
    nombre: 'Chomba Piqué Negro',
    categoria: 'chombas',
    precio: 30900,
    colores: [
      { nombre: 'Negro', hex: '#171615' },
      { nombre: 'Carbón', hex: '#3A3835' },
      { nombre: 'Blanco', hex: '#F7F5EF' }
    ],
    talles: ['S', 'M', 'L', 'XL', 'XXL'],
    imagen: 'img/chomba-pique-negro.jpg',
    posicion: '50% 22%',
    descripcion: 'Nuestro clásico en piqué de algodón peinado. Negro profundo, calce cómodo y una caída impecable. Un infaltable de temporada.'
  },
  {
    id: 'chomba-pique-blanco',
    nombre: 'Chomba Piqué Blanco',
    categoria: 'chombas',
    precio: 29900,
    colores: [
      { nombre: 'Blanco', hex: '#F7F5EF' },
      { nombre: 'Marfil', hex: '#EEE7D9' },
      { nombre: 'Arena', hex: '#C7B295' }
    ],
    talles: ['S', 'M', 'L', 'XL', 'XXL'],
    imagen: 'img/chomba-pique-blanco.jpg',
    posicion: '50% 34%',
    descripcion: 'Piqué fresco y liviano en blanco óptico. Cuello estructurado y manga corta, ideal para días largos y looks limpios.'
  },
  {
    id: 'chomba-pique-piedra',
    nombre: 'Chomba Piqué Piedra',
    categoria: 'chombas',
    precio: 30900,
    colores: [
      { nombre: 'Piedra', hex: '#CCC6BC' },
      { nombre: 'Arena', hex: '#C7B295' },
      { nombre: 'Negro', hex: '#171615' }
    ],
    talles: ['S', 'M', 'L', 'XL', 'XXL'],
    imagen: 'img/chomba-pique-piedra.jpg',
    posicion: '50% 28%',
    descripcion: 'Un tono piedra sereno para una chomba de piqué suave y calce amplio. Versátil, sobria y muy fácil de combinar.'
  },
  {
    id: 'remera-heavy-hueso',
    nombre: 'Remera Heavy Cotton Hueso',
    categoria: 'remeras',
    precio: 19900,
    colores: [
      { nombre: 'Hueso', hex: '#EAE3D6' },
      { nombre: 'Arena', hex: '#C7B295' },
      { nombre: 'Negro', hex: '#171615' }
    ],
    talles: ['S', 'M', 'L', 'XL', 'XXL'],
    imagen: 'img/remera-heavy-hueso.jpg',
    posicion: '50% 45%',
    descripcion: 'Algodón peinado de 240 g, cuello reforzado y calce regular. La remera que se siente premium desde el primer uso.'
  },
  {
    id: 'remera-boxy-negra',
    nombre: 'Remera Boxy Negra',
    categoria: 'remeras',
    precio: 21900,
    colores: [
      { nombre: 'Negro', hex: '#171615' },
      { nombre: 'Carbón', hex: '#3A3835' },
      { nombre: 'Hueso', hex: '#EAE3D6' }
    ],
    talles: ['S', 'M', 'L', 'XL', 'XXL'],
    imagen: 'img/remera-boxy-negra.jpg',
    posicion: '50% 45%',
    descripcion: 'Corte boxy, hombros caídos y manga ancha. Algodón de buen gramaje que mantiene la forma lavado tras lavado.'
  },
  {
    id: 'remera-oversize-salvia',
    nombre: 'Remera Oversize Salvia',
    categoria: 'remeras',
    precio: 22900,
    colores: [
      { nombre: 'Salvia', hex: '#A6B19A' },
      { nombre: 'Arena', hex: '#C7B295' },
      { nombre: 'Negro', hex: '#171615' }
    ],
    talles: ['S', 'M', 'L', 'XL', 'XXL'],
    imagen: 'img/remera-oversize-salvia.jpg',
    posicion: '50% 45%',
    descripcion: 'Verde salvia apagado, calce oversize y caída fluida. Un básico con carácter para sumar a tu paleta de colores.'
  },
  {
    id: 'remera-manga-larga-hueso',
    nombre: 'Remera Manga Larga Hueso',
    categoria: 'remeras',
    precio: 24900,
    colores: [
      { nombre: 'Hueso', hex: '#EAE3D6' },
      { nombre: 'Arena', hex: '#C7B295' },
      { nombre: 'Negro', hex: '#171615' }
    ],
    talles: ['S', 'M', 'L', 'XL', 'XXL'],
    imagen: 'img/remera-manga-larga-hueso.jpg',
    posicion: '50% 24%',
    descripcion: 'Manga larga en algodón suave con puños y cuello elastizados. Calce cómodo y textura cálida para media estación.'
  }
];

const CATEGORIAS = {
  chombas: { singular: 'Chomba', plural: 'Chombas' },
  remeras: { singular: 'Remera', plural: 'Remeras' }
};

/* ---------- 3. Estado ---------- */
const state = {
  filtro: 'todos',
  carrito: [], // { productId, color, size, qty }
  detalle: null // { productId, colorIndex, quantities, editing }
};

let toastTimer = null;
const overlayStack = [];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- 4. Referencias del DOM ---------- */
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

const els = {
  html: document.documentElement,
  siteHeader: $('#siteHeader'),
  openCartBtn: $('#openCartBtn'),
  cartCount: $('#cartCount'),

  catalog: $('#catalogo'),
  productGrid: $('#productGrid'),
  catalogCount: $('#catalogCount'),
  filterButtons: $$('.filter'),

  productOverlay: $('#productOverlay'),
  productSheet: $('.product-sheet'),
  closeProductBtn: $('#closeProductBtn'),
  detailImage: $('#detailImage'),
  detailTag: $('#detailTag'),
  detailKicker: $('#detailKicker'),
  detailTitle: $('#detailTitle'),
  detailPrice: $('#detailPrice'),
  detailDesc: $('#detailDesc'),
  detailColors: $('#detailColors'),
  detailColorName: $('#detailColorName'),
  detailSizes: $('#detailSizes'),
  detailScroll: $('#detailScroll'),
  detailUnits: $('#detailUnits'),
  detailSubtotal: $('#detailSubtotal'),
  addToCartBtn: $('#addToCartBtn'),
  addToCartLabel: $('#addToCartLabel'),

  cartOverlay: $('#cartOverlay'),
  cartDrawer: $('.cart-drawer'),
  closeCartBtn: $('#closeCartBtn'),
  cartDrawerCount: $('#cartDrawerCount'),
  cartBody: $('#cartBody'),
  cartFoot: $('#cartFoot'),

  checkoutOverlay: $('#checkoutOverlay'),
  checkout: $('.checkout'),
  closeCheckoutBtn: $('#closeCheckoutBtn'),
  checkoutBackBtn: $('#checkoutBackBtn'),
  checkoutScroll: $('#checkoutScroll'),
  checkoutItems: $('#checkoutItems'),
  checkoutUnits: $('#checkoutUnits'),
  checkoutTotal: $('#checkoutTotal'),
  sendOrderBtn: $('#sendOrderBtn'),
  orderForm: $('#orderForm'),
  orderName: $('#orderName'),
  orderCity: $('#orderCity'),
  orderAddress: $('#orderAddress'),
  orderNotes: $('#orderNotes'),
  addressReq: $('#addressReq'),
  addressHint: $('#addressHint'),
  errorName: $('#errorName'),
  errorCity: $('#errorCity'),
  errorAddress: $('#errorAddress'),
  errorShipping: $('#errorShipping'),

  toast: $('#toast'),
  toastText: $('#toastText')
};

/* ---------- 5. Utilidades ---------- */
const priceFormatter = new Intl.NumberFormat('es-AR');

function formatPrice(value) {
  return '$' + priceFormatter.format(Number(value) || 0);
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function getProduct(id) {
  return PRODUCTOS.find((product) => product.id === id) || null;
}

function categoryLabel(categoria, plural = false) {
  const category = CATEGORIAS[categoria];
  if (!category) return '';
  return plural ? category.plural : category.singular;
}

function getCartCount() {
  return state.carrito.reduce((total, item) => total + item.qty, 0);
}

function getCartTotal() {
  return state.carrito.reduce((total, item) => {
    const product = getProduct(item.productId);
    return total + (product ? product.precio * item.qty : 0);
  }, 0);
}

function createEmptyQuantities(product) {
  return Object.fromEntries(product.talles.map((talle) => [talle, 0]));
}

function addOrMergeCartItem(productId, color, size, qty) {
  const existing = state.carrito.find((item) =>
    item.productId === productId && item.color === color && item.size === size
  );
  if (existing) {
    existing.qty = Math.min(999, existing.qty + qty);
  } else {
    state.carrito.push({ productId, color, size, qty });
  }
}

const ICONS = {
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>'
};

/* ---------- 6. Toast ---------- */
function hideToast() {
  window.clearTimeout(toastTimer);
  els.toast.classList.remove('is-visible');
}

function positionToast() {
  // Si el carrito está activo, el toast se ubica por encima del pie con el total
  // para no tapar el botón "Continuar con el pedido".
  const cartActive = els.cartOverlay.classList.contains('is-open') && !els.cartOverlay.hasAttribute('inert');
  if (cartActive) {
    const footHeight = els.cartFoot.hidden ? 0 : els.cartFoot.getBoundingClientRect().height;
    els.toast.style.bottom = `${Math.round(footHeight + 18)}px`;
  } else {
    els.toast.style.bottom = '';
  }
}

function showToast(message) {
  els.toastText.textContent = message;
  positionToast();
  els.toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    els.toast.classList.remove('is-visible');
  }, 2800);
}

/* ---------- 7. Catálogo y filtros ---------- */
function syncFilterCounts() {
  els.filterButtons.forEach((button) => {
    const filter = button.dataset.filter;
    const count = filter === 'todos'
      ? PRODUCTOS.length
      : PRODUCTOS.filter((product) => product.categoria === filter).length;
    const counter = $('.filter__count', button);
    if (counter) counter.textContent = String(count).padStart(2, '0');
  });
}

function getFilteredProducts() {
  if (state.filtro === 'todos') return PRODUCTOS;
  return PRODUCTOS.filter((product) => product.categoria === state.filtro);
}

function renderCatalog() {
  const products = getFilteredProducts();

  els.productGrid.innerHTML = products.map((product, index) => {
    const label = categoryLabel(product.categoria);
    const delay = Math.min(index * 55, 330);
    const loading = index < 2 && state.filtro === 'todos' ? 'eager' : 'lazy';
    const dots = product.colores.map((color) =>
      `<span class="product-card__dot" style="background:${escapeHTML(color.hex)}"></span>`
    ).join('');

    return `
      <article class="product-card" data-category="${escapeHTML(product.categoria)}" style="--delay:${delay}ms">
        <button class="product-card__hit" type="button" data-product-id="${escapeHTML(product.id)}"
          aria-label="Ver ${escapeHTML(product.nombre)}, ${escapeHTML(label.toLowerCase())}, ${formatPrice(product.precio)}">
          <span class="product-card__media">
            <img src="${escapeHTML(product.imagen)}" alt="${escapeHTML(product.nombre)} — ${escapeHTML(label.toLowerCase())} de vkm78"
              width="1000" height="1250" loading="${loading}" decoding="async">
            <span class="product-card__tag">${escapeHTML(label)}</span>
            <span class="product-card__action" aria-hidden="true">${ICONS.arrowUpRight}</span>
          </span>
          <span class="product-card__info">
            <span class="product-card__name">${escapeHTML(product.nombre)}</span>
            <span class="product-card__bottom">
              <span class="product-card__price">${formatPrice(product.precio)}</span>
              <span class="product-card__dots" aria-hidden="true">${dots}</span>
            </span>
          </span>
        </button>
      </article>`;
  }).join('');

  els.catalogCount.textContent = `Mostrando ${products.length} ${products.length === 1 ? 'prenda' : 'prendas'}`;
}

function setFilter(filter) {
  if (!['todos', 'chombas', 'remeras'].includes(filter) || state.filtro === filter) return;
  state.filtro = filter;
  els.filterButtons.forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderCatalog();
}

/* ---------- 8. Detalle de prenda ---------- */
function openProduct(productId, options = {}) {
  const product = getProduct(productId);
  if (!product) return;

  const editing = options.editing || null;
  const quantities = editing ? { ...editing.quantities } : createEmptyQuantities(product);
  product.talles.forEach((talle) => {
    if (typeof quantities[talle] !== 'number') quantities[talle] = 0;
  });

  state.detalle = {
    productId,
    colorIndex: editing ? editing.colorIndex : 0,
    quantities,
    editing
  };

  renderDetail();

  openOverlay(els.productOverlay, {
    trigger: options.trigger || document.activeElement,
    initialFocus: els.productSheet
  });
}

function renderDetail() {
  const detail = state.detalle;
  if (!detail) return;

  const product = getProduct(detail.productId);
  if (!product) return;

  const label = categoryLabel(product.categoria);
  const isEditing = Boolean(detail.editing);

  els.detailImage.src = product.imagen;
  els.detailImage.alt = `${product.nombre} — ${label.toLowerCase()} de vkm78`;
  els.detailImage.style.setProperty('--detail-pos', product.posicion || '50% 32%');
  els.detailTag.textContent = label;
  els.detailKicker.textContent = `${categoryLabel(product.categoria, true)} · ${isEditing ? 'Editando' : 'Edición 01'}`;
  els.detailTitle.textContent = product.nombre;
  els.detailPrice.textContent = formatPrice(product.precio);
  els.detailDesc.textContent = product.descripcion;

  renderDetailColors(product);
  renderDetailSizes(product);
  updateDetailSummary(product);
  els.detailScroll.scrollTop = 0;
}

function renderDetailColors(product) {
  const activeIndex = state.detalle.colorIndex;
  els.detailColors.innerHTML = product.colores.map((color, index) => `
    <button class="swatch" type="button" data-color-index="${index}"
      style="--swatch:${escapeHTML(color.hex)}"
      aria-pressed="${index === activeIndex}"
      aria-label="Color ${escapeHTML(color.nombre)}"
      title="${escapeHTML(color.nombre)}"></button>
  `).join('');

  const active = product.colores[activeIndex] || product.colores[0];
  els.detailColorName.textContent = active ? active.nombre : '';
}

function renderDetailSizes(product) {
  els.detailSizes.innerHTML = product.talles.map((talle) => {
    const qty = state.detalle.quantities[talle] || 0;
    return `
      <div class="size-row${qty > 0 ? ' has-qty' : ''}" data-size="${escapeHTML(talle)}">
        <span class="size-row__label">${escapeHTML(talle)}<span class="size-row__picked">Agregado</span></span>
        <div class="qty-stepper" role="group" aria-label="Cantidad para talle ${escapeHTML(talle)}">
          <button type="button" data-qty-action="dec" data-size="${escapeHTML(talle)}"
            aria-label="Restar una unidad del talle ${escapeHTML(talle)}" ${qty <= 0 ? 'disabled' : ''}>${ICONS.minus}</button>
          <span class="qty-value" data-qty-value="${escapeHTML(talle)}">${qty}</span>
          <button type="button" data-qty-action="inc" data-size="${escapeHTML(talle)}"
            aria-label="Sumar una unidad del talle ${escapeHTML(talle)}">${ICONS.plus}</button>
        </div>
      </div>`;
  }).join('');
}

function updateDetailSummary(product) {
  const detail = state.detalle;
  if (!detail) return;

  const units = Object.values(detail.quantities).reduce((total, qty) => total + (qty || 0), 0);
  const subtotal = units * product.precio;
  const isEditing = Boolean(detail.editing);

  els.detailUnits.textContent = `${units} ${units === 1 ? 'unidad' : 'unidades'}`;
  els.detailSubtotal.textContent = formatPrice(subtotal);
  els.addToCartBtn.disabled = units === 0;
  els.addToCartLabel.textContent = units === 0
    ? 'Elegí tus talles'
    : (isEditing ? 'Guardar cambios' : 'Agregar al pedido');
}

function updateDetailRow(talle) {
  const qty = state.detalle.quantities[talle] || 0;
  const row = Array.from(els.detailSizes.querySelectorAll('.size-row'))
    .find((element) => element.dataset.size === talle);
  if (!row) return;

  row.classList.toggle('has-qty', qty > 0);
  const value = $('.qty-value', row);
  if (value) value.textContent = String(qty);
  const decButton = $('[data-qty-action="dec"]', row);
  if (decButton) decButton.disabled = qty <= 0;
}

function changeDetailQuantity(talle, delta) {
  const detail = state.detalle;
  if (!detail) return;
  const product = getProduct(detail.productId);
  if (!product || !product.talles.includes(talle)) return;

  const current = detail.quantities[talle] || 0;
  const next = Math.max(0, Math.min(99, current + delta));
  if (next === current) return;

  detail.quantities[talle] = next;
  updateDetailRow(talle);
  updateDetailSummary(product);
}

function handleAddToCart() {
  const detail = state.detalle;
  if (!detail) return;

  const product = getProduct(detail.productId);
  if (!product) return;

  const entries = product.talles
    .map((size) => ({ size, qty: detail.quantities[size] || 0 }))
    .filter((entry) => entry.qty > 0);
  if (!entries.length) return;

  const color = product.colores[detail.colorIndex] || product.colores[0];

  if (detail.editing) {
    const initialColor = detail.editing.initialColor;
    state.carrito = state.carrito.filter((item) =>
      !(item.productId === product.id && item.color === initialColor)
    );
    entries.forEach(({ size, qty }) => addOrMergeCartItem(product.id, color.nombre, size, qty));

    state.detalle = null;
    closeOverlay(els.productOverlay, { restoreFocus: false });
    openCart(els.openCartBtn);
    showToast('Cambios guardados');
    return;
  }

  entries.forEach(({ size, qty }) => addOrMergeCartItem(product.id, color.nombre, size, qty));
  const addedUnits = entries.reduce((total, entry) => total + entry.qty, 0);

  state.detalle = null;
  updateHeaderCart();
  closeOverlay(els.productOverlay, { restoreFocus: true });
  bumpCartBadge();
  showToast(`${addedUnits} ${addedUnits === 1 ? 'unidad agregada' : 'unidades agregadas'} · ${product.nombre}`);
}

function closeProduct() {
  const wasEditing = Boolean(state.detalle && state.detalle.editing);
  state.detalle = null;
  closeOverlay(els.productOverlay, { restoreFocus: !wasEditing });
  if (wasEditing) {
    openCart(els.openCartBtn);
  }
}

/* ---------- 9. Overlays (scroll lock, foco y pila) ---------- */
function lockBodyScroll() {
  if (document.body.classList.contains('is-locked')) return;
  const scrollbarWidth = window.innerWidth - els.html.clientWidth;
  if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
  document.body.classList.add('is-locked');
}

function unlockBodyScroll() {
  document.body.classList.remove('is-locked');
  document.body.style.paddingRight = '';
}

function openOverlay(overlay, options = {}) {
  const trigger = options.trigger || document.activeElement;
  const existingIndex = overlayStack.findIndex((entry) => entry.el === overlay);

  if (existingIndex > -1) {
    // Si ya estaba abierto, lo movemos a la parte superior de la pila.
    const [existing] = overlayStack.splice(existingIndex, 1);
    existing.trigger = trigger || existing.trigger;
    overlayStack.push(existing);
  } else {
    overlayStack.push({ el: overlay, trigger });
  }

  // Al abrir un overlay descartamos avisos transitorios que podrían tapar controles.
  hideToast();

  // Solo el overlay superior queda activo; los inferiores se vuelven inertes.
  overlayStack.forEach((entry, index) => {
    const isTop = index === overlayStack.length - 1;
    if (isTop) {
      entry.el.classList.add('is-open');
      entry.el.removeAttribute('inert');
      entry.el.setAttribute('aria-hidden', 'false');
    } else {
      entry.el.setAttribute('inert', '');
      entry.el.setAttribute('aria-hidden', 'true');
    }
  });

  lockBodyScroll();

  const target = options.initialFocus || overlay.querySelector('[data-autofocus]') || overlay;
  window.setTimeout(() => {
    if (overlay.classList.contains('is-open')) {
      try { target.focus({ preventScroll: true }); } catch (_) { /* noop */ }
    }
  }, 70);
}

function closeOverlay(overlay, options = {}) {
  const restoreFocus = options.restoreFocus !== false;
  const index = overlayStack.findIndex((entry) => entry.el === overlay);
  const entry = index > -1 ? overlayStack.splice(index, 1)[0] : null;

  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.setAttribute('inert', '');

  const newTop = getTopOverlay();
  if (newTop) {
    // Si debajo había otro overlay (p. ej. carrito bajo checkout), lo reactivamos.
    newTop.classList.add('is-open');
    newTop.removeAttribute('inert');
    newTop.setAttribute('aria-hidden', 'false');
  } else {
    unlockBodyScroll();
  }

  if (restoreFocus && entry && entry.trigger && document.contains(entry.trigger)) {
    const trigger = entry.trigger;
    window.setTimeout(() => {
      if (overlay.classList.contains('is-open')) return;

      // Si otro overlay abrió justo después y ya tomó el foco, no se lo quitamos.
      const top = getTopOverlay();
      const active = document.activeElement;
      if (top && active && active !== document.body && top.contains(active)) return;

      try { trigger.focus({ preventScroll: true }); } catch (_) { /* noop */ }
    }, 80);
  }
}

function getTopOverlay() {
  return overlayStack.length ? overlayStack[overlayStack.length - 1].el : null;
}

function trapFocus(event, container) {
  const focusables = $$(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    container
  ).filter((element) => element.getClientRects().length > 0);

  if (!focusables.length) {
    event.preventDefault();
    container.focus({ preventScroll: true });
    return;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (event.shiftKey) {
    if (active === first || !container.contains(active)) {
      event.preventDefault();
      last.focus({ preventScroll: true });
    }
  } else if (active === last || !container.contains(active)) {
    event.preventDefault();
    first.focus({ preventScroll: true });
  }
}

/* ---------- 10. Carrito ---------- */
function updateHeaderCart() {
  const count = getCartCount();
  els.cartCount.textContent = String(count);
  els.openCartBtn.setAttribute(
    'aria-label',
    `Abrir pedido, ${count} ${count === 1 ? 'unidad' : 'unidades'}`
  );
}

function bumpCartBadge() {
  els.openCartBtn.classList.remove('is-bumping');
  // Forzamos reflow para reiniciar la animación del contador.
  void els.openCartBtn.offsetWidth;
  els.openCartBtn.classList.add('is-bumping');
  window.setTimeout(() => els.openCartBtn.classList.remove('is-bumping'), 650);
}

function renderCartItem(item, index) {
  const product = getProduct(item.productId);
  if (!product) return '';

  const subtotal = product.precio * item.qty;
  const safeName = escapeHTML(product.nombre);

  return `
    <article class="cart-item" data-cart-index="${index}">
      <button class="cart-item__media" type="button" data-cart-action="edit" data-cart-index="${index}"
        aria-label="Editar ${safeName}, color ${escapeHTML(item.color)}, talle ${escapeHTML(item.size)}">
        <img src="${escapeHTML(product.imagen)}" alt="" width="160" height="200" loading="lazy" decoding="async">
      </button>
      <div class="cart-item__main">
        <div class="cart-item__head">
          <h3 class="cart-item__name">${safeName}</h3>
          <span class="cart-item__subtotal">${formatPrice(subtotal)}</span>
        </div>
        <p class="cart-item__meta">Color: <strong>${escapeHTML(item.color)}</strong> · Talle: <strong>${escapeHTML(item.size)}</strong></p>
        <div class="cart-item__controls">
          <div class="qty-stepper" role="group" aria-label="Cantidad de ${safeName}, talle ${escapeHTML(item.size)}">
            <button type="button" data-cart-action="dec" data-cart-index="${index}"
              aria-label="Restar una unidad de ${safeName}, talle ${escapeHTML(item.size)}" ${item.qty <= 1 ? 'disabled' : ''}>${ICONS.minus}</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" data-cart-action="inc" data-cart-index="${index}"
              aria-label="Sumar una unidad de ${safeName}, talle ${escapeHTML(item.size)}">${ICONS.plus}</button>
          </div>
          <div class="cart-item__actions">
            <button class="text-link" type="button" data-cart-action="edit" data-cart-index="${index}">Editar</button>
            <button class="text-link text-link--danger" type="button" data-cart-action="remove" data-cart-index="${index}">Eliminar</button>
          </div>
        </div>
      </div>
    </article>`;
}

function renderCart() {
  const count = getCartCount();
  const total = getCartTotal();

  els.cartDrawerCount.textContent = `(${count})`;
  els.cartFoot.hidden = state.carrito.length === 0;
  els.cartFoot.innerHTML = '';

  if (!state.carrito.length) {
    els.cartBody.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty__icon" aria-hidden="true">${ICONS.bag}</span>
        <h3>Tu pedido está vacío.</h3>
        <p>Sumá chombas y remeras del catálogo para empezar a armar tu pedido.</p>
        <button class="btn btn--dark" type="button" data-go-catalog>Ver catálogo ${ICONS.arrowRight}</button>
      </div>`;
    updateHeaderCart();
    return;
  }

  els.cartBody.innerHTML = `<div class="cart-items">${state.carrito.map(renderCartItem).join('')}</div>`;
  els.cartFoot.innerHTML = `
    <div class="cart-summary">
      <div class="cart-summary__row">
        <span>Unidades</span>
        <span>${count}</span>
      </div>
      <div class="cart-summary__row cart-summary__row--total">
        <span>Total</span>
        <strong>${formatPrice(total)}</strong>
      </div>
      <p class="cart-summary__note">Envío a coordinar según tu localidad. Precios mayoristas por unidad.</p>
      <button class="btn btn--dark btn--full" id="continueOrderBtn" type="button">
        <span>Continuar con el pedido</span>${ICONS.arrowRight}
      </button>
      <button class="link-btn cart-summary__keep" id="keepShoppingBtn" type="button">Seguir viendo el catálogo</button>
    </div>`;
  updateHeaderCart();
}

function openCart(trigger = null) {
  renderCart();
  openOverlay(els.cartOverlay, {
    trigger: trigger || els.openCartBtn,
    initialFocus: els.cartDrawer
  });
}

function closeCart() {
  closeOverlay(els.cartOverlay, { restoreFocus: true });
}

function scrollToCatalogFromCart() {
  closeOverlay(els.cartOverlay, { restoreFocus: true });
  window.setTimeout(() => {
    els.catalog.scrollIntoView({
      behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
      block: 'start'
    });
  }, 110);
}

function handleEditCartItem(index) {
  const item = state.carrito[index];
  if (!item) return;

  const product = getProduct(item.productId);
  if (!product) return;

  const colorIndex = Math.max(0, product.colores.findIndex((color) => color.nombre === item.color));
  const quantities = createEmptyQuantities(product);
  state.carrito.forEach((cartItem) => {
    if (cartItem.productId === item.productId && cartItem.color === item.color) {
      quantities[cartItem.size] = (quantities[cartItem.size] || 0) + cartItem.qty;
    }
  });

  closeOverlay(els.cartOverlay, { restoreFocus: false });
  openProduct(item.productId, {
    trigger: els.openCartBtn,
    editing: { initialColor: item.color, colorIndex, quantities }
  });
}

function focusCartAction(action, index, fallbackAction = null) {
  const tryFocus = (act) => {
    const button = els.cartBody.querySelector(`[data-cart-action="${act}"][data-cart-index="${index}"]`);
    if (button && !button.disabled) {
      button.focus({ preventScroll: true });
      return true;
    }
    return false;
  };
  if (tryFocus(action)) return;
  if (fallbackAction) tryFocus(fallbackAction);
}

/* ---------- 11. Checkout y mensaje de WhatsApp ---------- */
function getOrderData() {
  const envioInput = els.orderForm.querySelector('input[name="envio"]:checked');
  return {
    nombre: els.orderName.value.trim(),
    localidad: els.orderCity.value.trim(),
    direccion: els.orderAddress.value.trim(),
    envio: envioInput ? envioInput.value : '',
    aclaraciones: els.orderNotes.value.trim()
  };
}

function getShippingLabel(envio) {
  return envio === 'retiro' ? 'Retiro en showroom' : 'Envío a domicilio';
}

function renderCheckoutSummary() {
  const count = getCartCount();
  const total = getCartTotal();

  els.checkoutItems.innerHTML = state.carrito.map((item) => {
    const product = getProduct(item.productId);
    if (!product) return '';
    return `
      <li class="order-summary__item">
        <span class="order-summary__qty">${item.qty}×</span>
        <span class="order-summary__info">
          <strong>${escapeHTML(product.nombre)}</strong>
          <small>${escapeHTML(item.color)} · Talle ${escapeHTML(item.size)}</small>
        </span>
        <span class="order-summary__price">${formatPrice(product.precio * item.qty)}</span>
      </li>`;
  }).join('');

  els.checkoutUnits.textContent = `${count} ${count === 1 ? 'unidad' : 'unidades'}`;
  els.checkoutTotal.textContent = formatPrice(total);
  els.sendOrderBtn.href = buildWhatsAppUrl();
}

function buildOrderMessage() {
  const data = getOrderData();
  const totalUnits = getCartCount();
  const total = getCartTotal();

  const lineas = state.carrito.map((item, index) => {
    const product = getProduct(item.productId);
    if (!product) return '';
    return [
      `${index + 1}) ${product.nombre}`,
      `   Color: ${item.color} | Talle: ${item.size} | Cantidad: ${item.qty}`,
      `   Subtotal: ${formatPrice(product.precio * item.qty)}`
    ].join('\n');
  }).filter(Boolean).join('\n');

  const direccion = data.envio === 'retiro'
    ? (data.direccion || 'A coordinar (retiro en showroom)')
    : (data.direccion || 'Sin completar');

  const mensaje = [
    'Hola vkm78, quiero realizar este pedido:',
    '',
    '*DATOS DEL CLIENTE*',
    `• Nombre: ${data.nombre || 'Sin completar'}`,
    `• Localidad: ${data.localidad || 'Sin completar'}`,
    `• Dirección: ${direccion}`,
    `• Forma de envío: ${getShippingLabel(data.envio)}`,
    `• Aclaraciones: ${data.aclaraciones || 'Ninguna'}`,
    '',
    `*DETALLE DEL PEDIDO (${totalUnits} ${totalUnits === 1 ? 'unidad' : 'unidades'})*`,
    lineas,
    '',
    `*TOTAL: ${formatPrice(total)}*`,
    `Envío: ${data.envio === 'retiro'
      ? 'Retiro en showroom (a coordinar).'
      : 'A domicilio (costo a coordinar según la localidad).'}`
  ].join('\n');

  return mensaje;
}

function buildWhatsAppUrl() {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(buildOrderMessage())}`;
}

function syncWhatsAppLink() {
  els.sendOrderBtn.href = buildWhatsAppUrl();
}

function openCheckout(trigger = null) {
  if (!state.carrito.length) return;
  renderCheckoutSummary();
  syncWhatsAppLink();
  updateShippingUI();
  openOverlay(els.checkoutOverlay, {
    trigger: trigger || document.activeElement,
    initialFocus: els.checkout
  });
}

function closeCheckout() {
  closeOverlay(els.checkoutOverlay, { restoreFocus: true });
}

const fieldMap = {
  nombre: { input: els.orderName, error: els.errorName },
  localidad: { input: els.orderCity, error: els.errorCity },
  direccion: { input: els.orderAddress, error: els.errorAddress }
};

function setFieldError(name, message) {
  const field = fieldMap[name];
  if (!field) return;
  const wrapper = field.input.closest('.field');
  wrapper.classList.toggle('has-error', Boolean(message));
  field.input.setAttribute('aria-invalid', message ? 'true' : 'false');
  field.error.textContent = message || '';
}

function getFieldError(name, data) {
  switch (name) {
    case 'nombre':
      return data.nombre.length >= 3 ? '' : 'Ingresá tu nombre y apellido.';
    case 'localidad':
      return data.localidad.length >= 2 ? '' : 'Ingresá tu localidad.';
    case 'direccion':
      return (data.envio === 'retiro' || data.direccion.length >= 4)
        ? ''
        : 'Ingresá la dirección de entrega.';
    default:
      return '';
  }
}

function validateField(name) {
  const data = getOrderData();
  const error = getFieldError(name, data);
  setFieldError(name, error);
  return !error;
}

function updateShippingUI() {
  const data = getOrderData();
  const isRetiro = data.envio === 'retiro';

  els.addressReq.hidden = isRetiro;
  els.addressHint.hidden = !isRetiro;
  els.orderAddress.required = !isRetiro;

  if (isRetiro) setFieldError('direccion', '');

  const note = $('.order-summary__note', els.checkoutOverlay);
  if (note) {
    note.textContent = isRetiro
      ? 'El retiro en showroom se coordina por WhatsApp.'
      : 'El envío se coordina por WhatsApp según tu localidad.';
  }
}

function validateOrderForm() {
  const data = getOrderData();
  const errors = {
    nombre: getFieldError('nombre', data),
    localidad: getFieldError('localidad', data),
    direccion: getFieldError('direccion', data),
    envio: data.envio ? '' : 'Elegí una forma de envío.'
  };

  ['nombre', 'localidad', 'direccion'].forEach((name) => setFieldError(name, errors[name]));

  const shippingField = els.errorShipping.closest('fieldset');
  if (shippingField) shippingField.classList.toggle('has-error', Boolean(errors.envio));
  els.errorShipping.textContent = errors.envio || '';

  const firstError = ['nombre', 'localidad', 'direccion', 'envio'].find((name) => errors[name]);
  if (!firstError) return true;

  if (firstError === 'envio') {
    const firstRadio = els.orderForm.querySelector('input[name="envio"]');
    if (firstRadio) firstRadio.focus({ preventScroll: false });
  } else {
    fieldMap[firstError].input.focus({ preventScroll: false });
  }
  return false;
}

function handleOrderSubmit(event) {
  event.preventDefault();
  if (!validateOrderForm()) return;

  syncWhatsAppLink();
  showToast('Abriendo WhatsApp…');
  window.open(els.sendOrderBtn.href, '_blank', 'noopener,noreferrer');
}

/* ---------- 12. Filtros, header y reveal ---------- */
function updateHeaderState() {
  els.siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
}

function initReveal() {
  const elements = $$('.reveal');

  if (!('IntersectionObserver' in window) || prefersReducedMotion.matches) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

  elements.forEach((element) => observer.observe(element));
}

/* ---------- 13. Eventos ---------- */
function handleProductKeyNavigation(event) {
  // En el detalle, las flechas arriba/abajo ajustan la cantidad del talle enfocado.
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
  const button = event.target.closest('[data-qty-action]');
  if (!button) return;
  event.preventDefault();
  const talle = button.dataset.size;
  const delta = (button.dataset.qtyAction === 'inc' ? 1 : -1) * (event.key === 'ArrowUp' ? 1 : -1);
  changeDetailQuantity(talle, delta);
}

function bindEvents() {
  // Header / scroll
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  // Filtros
  els.filterButtons.forEach((button) => {
    button.addEventListener('click', () => setFilter(button.dataset.filter));
  });

  // Abrir detalle desde una tarjeta
  els.productGrid.addEventListener('click', (event) => {
    const card = event.target.closest('[data-product-id]');
    if (!card) return;
    openProduct(card.dataset.productId, { trigger: card });
  });

  // Detalle: colores, cantidades, agregar, cerrar
  els.detailColors.addEventListener('click', (event) => {
    const swatch = event.target.closest('[data-color-index]');
    if (!swatch || !state.detalle) return;
    const index = Number(swatch.dataset.colorIndex);
    const product = getProduct(state.detalle.productId);
    if (!product || index < 0 || index >= product.colores.length) return;
    state.detalle.colorIndex = index;
    $$('.swatch', els.detailColors).forEach((button, btnIndex) => {
      button.setAttribute('aria-pressed', String(btnIndex === index));
    });
    els.detailColorName.textContent = product.colores[index].nombre;
  });

  els.detailSizes.addEventListener('click', (event) => {
    const button = event.target.closest('[data-qty-action]');
    if (!button) return;
    const delta = button.dataset.qtyAction === 'inc' ? 1 : -1;
    changeDetailQuantity(button.dataset.size, delta);
  });

  els.detailSizes.addEventListener('keydown', handleProductKeyNavigation);
  els.addToCartBtn.addEventListener('click', handleAddToCart);
  els.closeProductBtn.addEventListener('click', closeProduct);

  // Carrito: abrir / cerrar
  els.openCartBtn.addEventListener('click', () => openCart(els.openCartBtn));
  els.closeCartBtn.addEventListener('click', closeCart);

  // Carrito: acciones por delegación
  els.cartBody.addEventListener('click', (event) => {
    const goCatalog = event.target.closest('[data-go-catalog]');
    if (goCatalog) {
      scrollToCatalogFromCart();
      return;
    }

    const button = event.target.closest('[data-cart-action]');
    if (!button) return;

    const index = Number(button.dataset.cartIndex);
    const action = button.dataset.cartAction;
    const item = state.carrito[index];
    if (!item) return;

    if (action === 'inc') {
      item.qty = Math.min(999, item.qty + 1);
      renderCart();
      focusCartAction('inc', index);
    } else if (action === 'dec') {
      if (item.qty > 1) item.qty -= 1;
      renderCart();
      focusCartAction('dec', index, 'inc');
    } else if (action === 'remove') {
      const product = getProduct(item.productId);
      state.carrito.splice(index, 1);
      renderCart();
      showToast(`${product ? product.nombre : 'La prenda'} se quitó del pedido`);
      if (!state.carrito.length) {
        els.cartDrawer.focus({ preventScroll: true });
      } else {
        const removeButtons = $$('[data-cart-action="remove"]', els.cartBody);
        const next = removeButtons[Math.min(index, removeButtons.length - 1)];
        if (next) next.focus({ preventScroll: true });
      }
    } else if (action === 'edit') {
      handleEditCartItem(index);
    }
  });

  els.cartFoot.addEventListener('click', (event) => {
    const continueBtn = event.target.closest('#continueOrderBtn');
    if (continueBtn) {
      openCheckout(continueBtn);
      return;
    }
    if (event.target.closest('#keepShoppingBtn')) {
      scrollToCatalogFromCart();
    }
  });

  // Checkout: navegación
  els.checkoutBackBtn.addEventListener('click', closeCheckout);
  els.closeCheckoutBtn.addEventListener('click', closeCheckout);

  // Checkout: formulario
  els.orderForm.addEventListener('input', (event) => {
    const target = event.target;
    if (target === els.orderName) {
      if (els.orderName.closest('.field').classList.contains('has-error')) validateField('nombre');
    } else if (target === els.orderCity) {
      if (els.orderCity.closest('.field').classList.contains('has-error')) validateField('localidad');
    } else if (target === els.orderAddress) {
      if (els.orderAddress.closest('.field').classList.contains('has-error')) validateField('direccion');
    }
    syncWhatsAppLink();
  });

  els.orderForm.addEventListener('change', (event) => {
    if (event.target && event.target.name === 'envio') {
      updateShippingUI();
      syncWhatsAppLink();
    }
  });

  els.orderForm.addEventListener('submit', handleOrderSubmit);

  els.sendOrderBtn.addEventListener('click', (event) => {
    if (!validateOrderForm()) {
      event.preventDefault();
      return;
    }
    els.sendOrderBtn.href = buildWhatsAppUrl();
  });

  // Backdrops
  $$('[data-close-overlay]').forEach((backdrop) => {
    backdrop.addEventListener('click', () => {
      const which = backdrop.dataset.closeOverlay;
      if (which === 'product') closeProduct();
      else if (which === 'cart') closeCart();
      else if (which === 'checkout') closeCheckout();
    });
  });

  // Teclado: Escape y foco atrapado dentro del overlay superior
  document.addEventListener('keydown', (event) => {
    const top = getTopOverlay();
    if (!top) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      if (top === els.productOverlay) closeProduct();
      else if (top === els.checkoutOverlay) closeCheckout();
      else if (top === els.cartOverlay) closeCart();
      return;
    }

    if (event.key === 'Tab') trapFocus(event, top);
  });
}

/* ---------- 14. Inicio ---------- */
function init() {
  syncFilterCounts();
  renderCatalog();
  renderCart();
  initReveal();
  bindEvents();
}

init();
