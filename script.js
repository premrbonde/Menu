/* ==========================================================================
   THE FOOD HOUSE — Digital Menu & Ordering Logic (Vanilla JS)
   ========================================================================== */

/**
 * Central Restaurant Configuration
 * Update whatsappNumber (with country code, no '+' or spaces) before deploying.
 */
const RESTAURANT_CONFIG = {
  name: 'THE FOOD HOUSE',
  tagline: 'Fresh Food | Great Taste',
  isOpen: true,
  whatsappNumber: '918080265500',
  currency: '₹',
  storageKeys: {
    cart: 'tfh_cart_v1',
    customer: 'tfh_customer_v1',
    lastOrder: 'tfh_last_order_v1',
    orderCounter: 'tfh_order_counter_v1'
  }
};

const CATEGORIES = [
  'All',
  'Starters',
  'Main Course',
  'Chinese',
  'Indian',
  'Beverages',
  'Desserts'
];

/**
 * Menu Items Data
 * Add, edit, or remove dishes here. Each item supports multiple categories.
 */
const MENU_ITEMS = [
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    price: 220,
    isVeg: true,
    categories: ['Starters', 'Indian'],
    image: 'assets/food/paneer-tikka.jpg',
    shortDesc: 'Char-grilled cottage cheese cubes marinated in spiced yogurt.',
    fullDesc: 'Succulent cottage cheese cubes marinated overnight in hung curd, Kashmiri red chilli, and roasted ajwain, char-grilled in a clay tandoor with crisp bell peppers and onions. Served with fresh mint-coriander chutney.'
  },
  {
    id: 'veg-manchurian',
    name: 'Veg Manchurian',
    price: 180,
    isVeg: true,
    categories: ['Starters', 'Chinese'],
    image: 'assets/food/veg-manchurian.jpg',
    shortDesc: 'Crispy vegetable dumplings tossed in savory garlic-soy gravy.',
    fullDesc: 'Golden-fried mixed vegetable dumplings simmered in a rich, glossy Indo-Chinese sauce infused with burnt garlic, ginger, soy, and freshly chopped spring onions.'
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    price: 280,
    isVeg: false,
    categories: ['Main Course', 'Indian'],
    image: 'assets/food/chicken-biryani.jpg',
    shortDesc: 'Fragrant basmati rice slow-cooked with spiced chicken & saffron.',
    fullDesc: 'Long-grain aged basmati rice layered with tender bone-in chicken marinated in whole spices, caramelized onions, fresh mint, and saffron milk, sealed and slow-cooked on dum. Served with cooling cucumber raita.'
  },
  {
    id: 'butter-naan',
    name: 'Butter Naan',
    price: 50,
    isVeg: true,
    categories: ['Indian', 'Main Course'],
    image: 'assets/food/butter-naan.jpg',
    shortDesc: 'Soft tandoor-baked flatbread brushed generously with melted butter.',
    fullDesc: 'Pillowy soft refined-flour flatbread stretched by hand and baked on the hot walls of our clay tandoor until blistered golden, finished with brushed salted butter and fresh coriander.'
  },
  {
    id: 'masala-dosa',
    name: 'Masala Dosa',
    price: 120,
    isVeg: true,
    categories: ['Indian', 'Main Course'],
    image: 'assets/food/masala-dosa.jpg',
    shortDesc: 'Crispy golden crepe filled with spiced potato masala & chutneys.',
    fullDesc: 'Crisp fermented rice-and-lentil crepe roasted with a touch of ghee, stuffed with tempered turmeric potato masala. Served with coconut chutney, tangy tomato chutney, and hot vegetable sambar.'
  },
  {
    id: 'veg-pizza',
    name: 'Veg Pizza',
    price: 240,
    isVeg: true,
    categories: ['Main Course'],
    image: 'assets/food/veg-pizza.jpg',
    shortDesc: 'Hand-tossed crust topped with mozzarella, peppers, olives & basil.',
    fullDesc: 'Freshly baked hand-tossed thin crust layered with San Marzano style tomato sauce, bubbling mozzarella, crisp bell peppers, black olives, sweet corn, and fresh basil leaves.'
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    price: 100,
    isVeg: true,
    categories: ['Beverages'],
    image: 'assets/food/cold-coffee.jpg',
    shortDesc: 'Creamy chilled espresso blended with milk & chocolate drizzle.',
    fullDesc: 'Rich double-shot espresso shaken and blended with chilled milk, vanilla ice cream, and a swirl of dark chocolate sauce, served tall over ice.'
  },
  {
    id: 'chocolate-brownie',
    name: 'Chocolate Brownie',
    price: 150,
    isVeg: true,
    categories: ['Desserts'],
    image: 'assets/food/chocolate-brownie.jpg',
    shortDesc: 'Warm fudgy dark chocolate brownie with vanilla ice cream.',
    fullDesc: 'Decadent, warm dark chocolate walnut-free brownie with a crackly top and gooey centre, served with a scoop of vanilla bean ice cream and warm chocolate fudge drizzle.'
  }
];

/* ==========================================================================
   Application State
   ========================================================================== */
const state = {
  tableNumber: null,
  activeCategory: 'All',
  searchQuery: '',
  cart: [],
  activeItem: null,
  sheetQty: 1
};

/* ==========================================================================
   DOM References
   ========================================================================== */
const dom = {
  restaurantName: document.getElementById('restaurantName'),
  restaurantTagline: document.getElementById('restaurantTagline'),
  statusBadge: document.getElementById('statusBadge'),
  statusText: document.getElementById('statusText'),
  tableBadge: document.getElementById('tableBadge'),
  tableNumberDisplay: document.getElementById('tableNumberDisplay'),
  tableAlert: document.getElementById('tableAlert'),

  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  categoryList: document.getElementById('categoryList'),
  activeCategoryTitle: document.getElementById('activeCategoryTitle'),
  menuItemCount: document.getElementById('menuItemCount'),
  menuGrid: document.getElementById('menuGrid'),
  emptyState: document.getElementById('emptyState'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),

  stickyCartBar: document.getElementById('stickyCartBar'),
  openCartBtn: document.getElementById('openCartBtn'),
  cartBarCount: document.getElementById('cartBarCount'),
  cartBarTotal: document.getElementById('cartBarTotal'),

  itemSheetBackdrop: document.getElementById('itemSheetBackdrop'),
  itemSheet: document.getElementById('itemSheet'),
  closeItemSheetBtn: document.getElementById('closeItemSheetBtn'),
  sheetItemImage: document.getElementById('sheetItemImage'),
  sheetVegBadge: document.getElementById('sheetVegBadge'),
  sheetItemCategory: document.getElementById('sheetItemCategory'),
  sheetItemName: document.getElementById('sheetItemName'),
  sheetItemPrice: document.getElementById('sheetItemPrice'),
  sheetItemDesc: document.getElementById('sheetItemDesc'),
  sheetInstructions: document.getElementById('sheetInstructions'),
  sheetQtyMinus: document.getElementById('sheetQtyMinus'),
  sheetQtyValue: document.getElementById('sheetQtyValue'),
  sheetQtyPlus: document.getElementById('sheetQtyPlus'),
  sheetAddToCartBtn: document.getElementById('sheetAddToCartBtn'),
  sheetAddPrice: document.getElementById('sheetAddPrice'),

  cartSheetBackdrop: document.getElementById('cartSheetBackdrop'),
  cartSheet: document.getElementById('cartSheet'),
  closeCartSheetBtn: document.getElementById('closeCartSheetBtn'),
  cartSheetTitle: document.getElementById('cartSheetTitle'),
  cartTableSubtitle: document.getElementById('cartTableSubtitle'),
  cartCheckoutBody: document.getElementById('cartCheckoutBody'),
  cartItemsList: document.getElementById('cartItemsList'),
  cartEmptyState: document.getElementById('cartEmptyState'),
  browseMenuBtn: document.getElementById('browseMenuBtn'),
  checkoutDetailsSection: document.getElementById('checkoutDetailsSection'),
  checkoutSubtotal: document.getElementById('checkoutSubtotal'),
  checkoutTableNo: document.getElementById('checkoutTableNo'),
  checkoutTotal: document.getElementById('checkoutTotal'),
  customerName: document.getElementById('customerName'),
  customerMobile: document.getElementById('customerMobile'),
  orderInstructions: document.getElementById('orderInstructions'),
  cartFooter: document.getElementById('cartFooter'),
  placeOrderBtn: document.getElementById('placeOrderBtn'),
  placeOrderTotal: document.getElementById('placeOrderTotal'),

  orderConfirmationScreen: document.getElementById('orderConfirmationScreen'),
  confOrderNo: document.getElementById('confOrderNo'),
  confTableNo: document.getElementById('confTableNo'),
  confTotal: document.getElementById('confTotal'),
  whatsappRetryBtn: document.getElementById('whatsappRetryBtn'),
  newOrderBtn: document.getElementById('newOrderBtn')
};

/* ==========================================================================
   Utility Functions
   ========================================================================== */
function formatPrice(amount) {
  return `${RESTAURANT_CONFIG.currency}${Number(amount).toLocaleString('en-IN')}`;
}

function formatTableNumber(rawTable) {
  if (!rawTable) return null;
  const cleaned = String(rawTable).trim();
  if (!cleaned) return null;
  if (/^\d+$/.test(cleaned)) {
    const num = parseInt(cleaned, 10);
    if (num <= 0) return null;
    return num < 10 ? `0${num}` : String(num);
  }
  return cleaned.slice(0, 10);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/* ==========================================================================
   QR Table Identification
   ========================================================================== */
function initTableFromURL() {
  const params = new URLSearchParams(window.location.search);
  const rawTable = params.get('table');
  const formatted = formatTableNumber(rawTable);

  state.tableNumber = formatted;

  if (formatted) {
    dom.tableNumberDisplay.textContent = `No. ${formatted}`;
    dom.tableBadge.classList.remove('is-missing');
    dom.tableAlert.hidden = true;
    dom.cartTableSubtitle.textContent = `Table No. ${formatted}`;
    dom.checkoutTableNo.textContent = `Table No. ${formatted}`;
  } else {
    dom.tableNumberDisplay.textContent = 'Not Set';
    dom.tableBadge.classList.add('is-missing');
    dom.tableAlert.hidden = false;
    dom.cartTableSubtitle.textContent = 'Table not detected (scan QR code)';
    dom.checkoutTableNo.textContent = 'Not scanned';
  }
}

/* ==========================================================================
   Storage Helpers (localStorage)
   ========================================================================== */
function loadFromStorage() {
  try {
    const savedCart = localStorage.getItem(RESTAURANT_CONFIG.storageKeys.cart);
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      if (Array.isArray(parsed)) {
        state.cart = parsed.filter(
          (entry) => entry && entry.id && Number(entry.quantity) > 0
        );
      }
    }

    const savedCustomer = localStorage.getItem(RESTAURANT_CONFIG.storageKeys.customer);
    if (savedCustomer) {
      const customer = JSON.parse(savedCustomer);
      if (customer.name) dom.customerName.value = customer.name;
      if (customer.mobile) dom.customerMobile.value = customer.mobile;
    }
  } catch (err) {
    console.warn('Unable to read from localStorage:', err);
  }
}

function saveCart() {
  try {
    localStorage.setItem(RESTAURANT_CONFIG.storageKeys.cart, JSON.stringify(state.cart));
  } catch (err) {
    console.warn('Unable to save cart:', err);
  }
}

function saveCustomerDetails(name, mobile) {
  try {
    localStorage.setItem(
      RESTAURANT_CONFIG.storageKeys.customer,
      JSON.stringify({ name, mobile })
    );
  } catch (err) {
    console.warn('Unable to save customer details:', err);
  }
}

function generateOrderNumber() {
  let counter = 1024;
  try {
    const stored = localStorage.getItem(RESTAURANT_CONFIG.storageKeys.orderCounter);
    if (stored) {
      counter = Math.max(1000, parseInt(stored, 10) || 1024);
    }
    counter += 1;
    localStorage.setItem(RESTAURANT_CONFIG.storageKeys.orderCounter, String(counter));
  } catch (err) {
    counter = Math.floor(1000 + Math.random() * 9000);
  }
  return `#ORD${counter}`;
}

/* ==========================================================================
   Menu Rendering, Search & Categories
   ========================================================================== */
function getFilteredMenuItems() {
  const query = state.searchQuery.trim().toLowerCase();

  return MENU_ITEMS.filter((item) => {
    const matchesCategory =
      state.activeCategory === 'All' ||
      item.categories.includes(state.activeCategory);

    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.shortDesc.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
}

function renderCategories() {
  dom.categoryList.innerHTML = '';

  CATEGORIES.forEach((category) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `category-pill${state.activeCategory === category ? ' is-active' : ''}`;
    btn.textContent = category;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', state.activeCategory === category ? 'true' : 'false');
    btn.addEventListener('click', () => {
      state.activeCategory = category;
      renderCategories();
      renderMenu();
    });
    dom.categoryList.appendChild(btn);
  });
}

function getItemTotalQtyInCart(itemId) {
  return state.cart
    .filter((entry) => entry.id === itemId)
    .reduce((sum, entry) => sum + entry.quantity, 0);
}

function renderMenu() {
  const items = getFilteredMenuItems();
  const titleText =
    state.activeCategory === 'All' ? 'All Dishes' : state.activeCategory;
  dom.activeCategoryTitle.textContent = state.searchQuery.trim()
    ? `Results in ${titleText}`
    : titleText;
  dom.menuItemCount.textContent = `${items.length} ${items.length === 1 ? 'item' : 'items'}`;

  dom.menuGrid.innerHTML = '';

  if (items.length === 0) {
    dom.emptyState.hidden = false;
    return;
  }

  dom.emptyState.hidden = true;

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'food-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${item.name}, ${formatPrice(item.price)}. View details`);

    const qtyInCart = getItemTotalQtyInCart(item.id);
    const vegClass = item.isVeg ? '' : ' is-nonveg';
    const vegLabel = item.isVeg ? 'Vegetarian' : 'Non-Vegetarian';

    const actionHtml =
      qtyInCart > 0
        ? `
          <div class="qty-stepper" data-card-stepper="${item.id}">
            <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease ${escapeHtml(item.name)} quantity">−</button>
            <span class="qty-value">${qtyInCart}</span>
            <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase ${escapeHtml(item.name)} quantity">+</button>
          </div>
        `
        : `<button type="button" class="btn-add" data-action="add" data-id="${item.id}">+ Add</button>`;

    card.innerHTML = `
      <div class="food-card-img-wrap">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" class="food-card-img" loading="lazy">
      </div>
      <div class="food-card-body">
        <div>
          <div class="food-card-top">
            <div class="food-title-group">
              <span class="veg-indicator${vegClass}" title="${vegLabel}" aria-label="${vegLabel}"></span>
              <h4 class="food-card-name">${escapeHtml(item.name)}</h4>
            </div>
          </div>
          <p class="food-card-desc">${escapeHtml(item.shortDesc)}</p>
        </div>
        <div class="food-card-bottom">
          <span class="food-card-price">${formatPrice(item.price)}</span>
          ${actionHtml}
        </div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const action = actionBtn.dataset.action;
        const id = actionBtn.dataset.id;
        if (action === 'add' || action === 'inc') {
          addToCart(id, 1, '');
        } else if (action === 'dec') {
          decrementItemFromMenu(id);
        }
        return;
      }
      openItemSheet(item);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target === card) {
          e.preventDefault();
          openItemSheet(item);
        }
      }
    });

    dom.menuGrid.appendChild(card);
  });
}

/* ==========================================================================
   Cart Operations
   ========================================================================== */
function addToCart(itemId, quantity = 1, instructions = '') {
  const menuItem = MENU_ITEMS.find((m) => m.id === itemId);
  if (!menuItem) return;

  const cleanNote = instructions.trim();
  const existing = state.cart.find(
    (entry) => entry.id === itemId && entry.instructions === cleanNote
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({
      key: `${itemId}__${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      isVeg: menuItem.isVeg,
      quantity,
      instructions: cleanNote
    });
  }

  saveCart();
  updateCartUI();
  renderMenu();
}

function decrementItemFromMenu(itemId) {
  for (let i = state.cart.length - 1; i >= 0; i -= 1) {
    if (state.cart[i].id === itemId) {
      state.cart[i].quantity -= 1;
      if (state.cart[i].quantity <= 0) {
        state.cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart();
  updateCartUI();
  renderMenu();
}

function updateCartEntryQty(entryKey, delta) {
  const idx = state.cart.findIndex((entry) => entry.key === entryKey);
  if (idx === -1) return;

  state.cart[idx].quantity += delta;
  if (state.cart[idx].quantity <= 0) {
    state.cart.splice(idx, 1);
  }

  saveCart();
  updateCartUI();
  renderMenu();
}

function removeCartEntry(entryKey) {
  state.cart = state.cart.filter((entry) => entry.key !== entryKey);
  saveCart();
  updateCartUI();
  renderMenu();
}

function getCartTotals() {
  return state.cart.reduce(
    (acc, entry) => {
      acc.totalItems += entry.quantity;
      acc.subtotal += entry.price * entry.quantity;
      return acc;
    },
    { totalItems: 0, subtotal: 0 }
  );
}

function updateCartUI() {
  const { totalItems, subtotal } = getCartTotals();

  if (totalItems > 0) {
    dom.stickyCartBar.hidden = false;
    dom.cartBarCount.textContent = `${totalItems} ${totalItems === 1 ? 'Item' : 'Items'}`;
    dom.cartBarTotal.textContent = formatPrice(subtotal);
  } else {
    dom.stickyCartBar.hidden = true;
  }

  renderCartSheetContents();
}

function renderCartSheetContents() {
  const { totalItems, subtotal } = getCartTotals();
  dom.cartItemsList.innerHTML = '';

  if (totalItems === 0) {
    dom.cartEmptyState.hidden = false;
    dom.checkoutDetailsSection.hidden = true;
    dom.cartFooter.hidden = true;
    return;
  }

  dom.cartEmptyState.hidden = true;
  dom.checkoutDetailsSection.hidden = false;
  dom.cartFooter.hidden = false;

  state.cart.forEach((entry) => {
    const row = document.createElement('div');
    row.className = 'cart-item-row';

    const vegClass = entry.isVeg ? '' : ' is-nonveg';
    const noteHtml = entry.instructions
      ? `<p class="cart-item-note">Note: ${escapeHtml(entry.instructions)}</p>`
      : '';

    row.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-title-row">
          <span class="veg-indicator${vegClass}" aria-hidden="true"></span>
          <h4 class="cart-item-name">${escapeHtml(entry.name)}</h4>
        </div>
        <p class="cart-item-unit-price">${formatPrice(entry.price)} each</p>
        ${noteHtml}
      </div>
      <div class="cart-item-actions">
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-cart-action="dec" data-key="${entry.key}" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${entry.quantity}</span>
          <button type="button" class="qty-btn" data-cart-action="inc" data-key="${entry.key}" aria-label="Increase quantity">+</button>
        </div>
        <span class="cart-item-line-total">${formatPrice(entry.price * entry.quantity)}</span>
        <button type="button" class="remove-item-btn" data-cart-action="remove" data-key="${entry.key}">Remove</button>
      </div>
    `;

    dom.cartItemsList.appendChild(row);
  });

  dom.checkoutSubtotal.textContent = formatPrice(subtotal);
  dom.checkoutTotal.textContent = formatPrice(subtotal);
  dom.placeOrderTotal.textContent = formatPrice(subtotal);
}

/* ==========================================================================
   Bottom Sheet Helpers (Item Details & Cart/Checkout)
   ========================================================================== */
function openSheet(backdropEl, sheetEl) {
  backdropEl.hidden = false;
  sheetEl.hidden = false;
  document.body.classList.add('sheet-open');

  requestAnimationFrame(() => {
    backdropEl.classList.add('is-visible');
    sheetEl.classList.add('is-visible');
  });
}

function closeSheet(backdropEl, sheetEl) {
  backdropEl.classList.remove('is-visible');
  sheetEl.classList.remove('is-visible');
  document.body.classList.remove('sheet-open');

  setTimeout(() => {
    backdropEl.hidden = true;
    sheetEl.hidden = true;
  }, 280);
}

function openItemSheet(item) {
  state.activeItem = item;
  state.sheetQty = 1;

  dom.sheetItemImage.src = item.image;
  dom.sheetItemImage.alt = item.name;
  dom.sheetItemName.textContent = item.name;
  dom.sheetItemPrice.textContent = formatPrice(item.price);
  dom.sheetItemDesc.textContent = item.fullDesc || item.shortDesc;
  dom.sheetItemCategory.textContent = item.categories[0] || 'Menu';
  dom.sheetInstructions.value = '';

  if (item.isVeg) {
    dom.sheetVegBadge.classList.remove('is-nonveg');
    dom.sheetVegBadge.setAttribute('aria-label', 'Vegetarian');
  } else {
    dom.sheetVegBadge.classList.add('is-nonveg');
    dom.sheetVegBadge.setAttribute('aria-label', 'Non-Vegetarian');
  }

  updateItemSheetPrice();
  openSheet(dom.itemSheetBackdrop, dom.itemSheet);
}

function updateItemSheetPrice() {
  if (!state.activeItem) return;
  dom.sheetQtyValue.textContent = String(state.sheetQty);
  dom.sheetAddPrice.textContent = formatPrice(state.activeItem.price * state.sheetQty);
}

function openCartSheet() {
  dom.orderConfirmationScreen.hidden = true;
  dom.cartCheckoutBody.hidden = false;
  dom.cartSheetTitle.textContent = 'Your Order';
  renderCartSheetContents();
  openSheet(dom.cartSheetBackdrop, dom.cartSheet);
}

/* ==========================================================================
   Order Submission & WhatsApp Integration
   ========================================================================== */
function buildWhatsAppMessage(order) {
  const lines = [
    'NEW RESTAURANT ORDER',
    `Order No: ${order.orderNo}`,
    `Table: ${order.tableNumber || 'Not Specified'}`
  ];

  if (order.customer.name) {
    lines.push(`Customer: ${order.customer.name}`);
  }
  if (order.customer.mobile) {
    lines.push(`Mobile: ${order.customer.mobile}`);
  }

  lines.push('', 'Items:');
  order.items.forEach((item, index) => {
    const lineTotal = formatPrice(item.price * item.quantity);
    let line = `${index + 1}. ${item.name} x ${item.quantity} – ${lineTotal}`;
    if (item.instructions) {
      line += ` (${item.instructions})`;
    }
    lines.push(line);
  });

  if (order.notes) {
    lines.push('', `Order Notes: ${order.notes}`);
  }

  lines.push('', `Total: ${formatPrice(order.total)}`);
  return lines.join('\n');
}

function buildWhatsAppUrl(order) {
  const message = buildWhatsAppMessage(order);
  const phone = RESTAURANT_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Clean, isolated order submission function.
 * Stores order locally and prepares WhatsApp handoff.
 * Replace or extend this function when connecting a backend API.
 */
function submitOrder(orderPayload) {
  try {
    localStorage.setItem(
      RESTAURANT_CONFIG.storageKeys.lastOrder,
      JSON.stringify(orderPayload)
    );
  } catch (err) {
    console.warn('Unable to store last order:', err);
  }

  const whatsappUrl = buildWhatsAppUrl(orderPayload);

  state.cart = [];
  saveCart();
  updateCartUI();
  renderMenu();

  return {
    success: true,
    order: orderPayload,
    whatsappUrl
  };
}

function handlePlaceOrder() {
  const { totalItems, subtotal } = getCartTotals();
  if (totalItems === 0) return;

  const customerName = dom.customerName.value.trim();
  const customerMobile = dom.customerMobile.value.trim();
  const notes = dom.orderInstructions.value.trim();

  saveCustomerDetails(customerName, customerMobile);

  const orderPayload = {
    orderNo: generateOrderNumber(),
    tableNumber: state.tableNumber,
    items: state.cart.map((entry) => ({ ...entry })),
    subtotal,
    total: subtotal,
    customer: {
      name: customerName,
      mobile: customerMobile
    },
    notes,
    createdAt: new Date().toISOString()
  };

  const result = submitOrder(orderPayload);

  dom.confOrderNo.textContent = result.order.orderNo;
  dom.confTableNo.textContent = result.order.tableNumber
    ? `Table No. ${result.order.tableNumber}`
    : 'Not Specified';
  dom.confTotal.textContent = formatPrice(result.order.total);
  dom.whatsappRetryBtn.href = result.whatsappUrl;

  dom.cartCheckoutBody.hidden = true;
  dom.cartFooter.hidden = true;
  dom.cartSheetTitle.textContent = 'Order Summary';
  dom.orderConfirmationScreen.hidden = false;

  // Open WhatsApp with prefilled order summary
  window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer');
}

/* ==========================================================================
   Event Listeners & Initialization
   ========================================================================== */
function bindEvents() {
  // Search input
  dom.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
    renderMenu();
  });

  dom.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    dom.searchInput.value = '';
    dom.clearSearchBtn.hidden = true;
    dom.searchInput.focus();
    renderMenu();
  });

  dom.resetFiltersBtn.addEventListener('click', () => {
    state.searchQuery = '';
    state.activeCategory = 'All';
    dom.searchInput.value = '';
    dom.clearSearchBtn.hidden = true;
    renderCategories();
    renderMenu();
  });

  // Item Details Sheet
  dom.closeItemSheetBtn.addEventListener('click', () =>
    closeSheet(dom.itemSheetBackdrop, dom.itemSheet)
  );
  dom.itemSheetBackdrop.addEventListener('click', () =>
    closeSheet(dom.itemSheetBackdrop, dom.itemSheet)
  );

  dom.sheetQtyMinus.addEventListener('click', () => {
    if (state.sheetQty > 1) {
      state.sheetQty -= 1;
      updateItemSheetPrice();
    }
  });

  dom.sheetQtyPlus.addEventListener('click', () => {
    if (state.sheetQty < 25) {
      state.sheetQty += 1;
      updateItemSheetPrice();
    }
  });

  dom.sheetAddToCartBtn.addEventListener('click', () => {
    if (!state.activeItem) return;
    addToCart(state.activeItem.id, state.sheetQty, dom.sheetInstructions.value);
    closeSheet(dom.itemSheetBackdrop, dom.itemSheet);
  });

  // Cart & Checkout Sheet
  dom.openCartBtn.addEventListener('click', openCartSheet);
  dom.closeCartSheetBtn.addEventListener('click', () =>
    closeSheet(dom.cartSheetBackdrop, dom.cartSheet)
  );
  dom.cartSheetBackdrop.addEventListener('click', () =>
    closeSheet(dom.cartSheetBackdrop, dom.cartSheet)
  );
  dom.browseMenuBtn.addEventListener('click', () =>
    closeSheet(dom.cartSheetBackdrop, dom.cartSheet)
  );

  dom.cartItemsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cart-action]');
    if (!btn) return;
    const action = btn.dataset.cartAction;
    const key = btn.dataset.key;

    if (action === 'inc') updateCartEntryQty(key, 1);
    if (action === 'dec') updateCartEntryQty(key, -1);
    if (action === 'remove') removeCartEntry(key);
  });

  dom.placeOrderBtn.addEventListener('click', handlePlaceOrder);

  dom.newOrderBtn.addEventListener('click', () => {
    dom.orderInstructions.value = '';
    closeSheet(dom.cartSheetBackdrop, dom.cartSheet);
  });

  // Close open sheets on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!dom.itemSheet.hidden) closeSheet(dom.itemSheetBackdrop, dom.itemSheet);
    if (!dom.cartSheet.hidden) closeSheet(dom.cartSheetBackdrop, dom.cartSheet);
  });
}

function initRestaurantMeta() {
  dom.restaurantName.textContent = RESTAURANT_CONFIG.name;
  dom.restaurantTagline.textContent = RESTAURANT_CONFIG.tagline;

  if (RESTAURANT_CONFIG.isOpen) {
    dom.statusBadge.classList.remove('is-closed');
    dom.statusText.textContent = 'Open Now';
  } else {
    dom.statusBadge.classList.add('is-closed');
    dom.statusText.textContent = 'Closed';
  }
}

function initApp() {
  initRestaurantMeta();
  initTableFromURL();
  loadFromStorage();
  renderCategories();
  renderMenu();
  updateCartUI();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', initApp);
