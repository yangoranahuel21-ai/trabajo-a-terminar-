// =============================================
//  LOCOS X LA PIZZA — APP JS
//  Menú completo, carrito, WhatsApp ordering
// =============================================

/* ======= DATOS DEL MENÚ ======= */
const MENU = {
  pizzas: [
    {
      id: 'p1', emoji: '🍕', name: 'Mozzarella',
      desc: 'Clásica y perfecta. Salsa de tomate, queso mozzarella y orégano. La base de todo.',
      price: 3500, badge: null, cat: 'pizzas'
    },
    {
      id: 'p2', emoji: '🧀', name: 'Cuatro Quesos',
      desc: 'Mozzarella, provolone, roquefort y parmesano. Para los amantes del queso al extremo.',
      price: 5200, badge: '🔥 HOT', cat: 'pizzas'
    },
    {
      id: 'p3', emoji: '🍕', name: 'Napolitana',
      desc: 'Mozzarella con rodajas de tomate fresco, ajo y abundante orégano. Sabor mediterráneo.',
      price: 4200, badge: null, cat: 'pizzas'
    },
    {
      id: 'p4', emoji: '🥓', name: 'Fugazzeta',
      desc: 'Nuestra interpretación de la clásica fugazzeta: mucho queso y cebolla caramelizada.',
      price: 4500, badge: '⭐ TOP', cat: 'pizzas'
    },
    {
      id: 'p5', emoji: '🌶️', name: 'Especial Locos',
      desc: 'Nuestra pizza insignia. Mozzarella, jamón, morrones, aceitunas, cebolla y huevo. ¡Loca de sabores!',
      price: 6000, badge: '🤪 LOCA', cat: 'pizzas'
    },
    {
      id: 'p6', emoji: '🍄', name: 'Champignones',
      desc: 'Mozzarella con champignones salteados al ajo y perejil. Delicada y sabrosa.',
      price: 4800, badge: null, cat: 'pizzas'
    },
    {
      id: 'p7', emoji: '🥩', name: 'Calabresa',
      desc: 'Salsa de tomate, mozzarella y rodajas de salchicha calabresa ahumada. Contundente.',
      price: 5000, badge: '🔥 HOT', cat: 'pizzas'
    },
    {
      id: 'p8', emoji: '🫒', name: 'Fugazza',
      desc: 'Sin queso, con abundante cebolla en pluma caramelizada y aceite de oliva. Pura tradición.',
      price: 3800, badge: null, cat: 'pizzas'
    },
    {
      id: 'p9', emoji: '🍕', name: 'Prepizza',
      desc: 'Masa artesanal pre-horneada lista para terminar en casa. Ideal para disfrutar cuando vos querés.',
      price: 2500, badge: '🆕 NUEVO', cat: 'pizzas'
    },
  ],
  empanadas: [
    {
      id: 'e1', emoji: '🥟', name: 'Empanadas de Carne (x6)',
      desc: 'Carne picada, aceitunas, huevo y condimentos. Masa casera, jugosas y perfectas.',
      price: 2800, badge: '⭐ TOP', cat: 'empanadas'
    },
    {
      id: 'e2', emoji: '🧀', name: 'Empanadas de Jamón y Queso (x6)',
      desc: 'Jamón cocido y queso fundido en una masa crocante. Clásico irresistible.',
      price: 2600, badge: null, cat: 'empanadas'
    },
    {
      id: 'e3', emoji: '🐔', name: 'Empanadas de Pollo (x6)',
      desc: 'Pollo tierno desmenuzado con condimentos y queso. Suaves y llenas de sabor.',
      price: 2700, badge: null, cat: 'empanadas'
    },
    {
      id: 'e4', emoji: '🥚', name: 'Empanadas de Verdura (x6)',
      desc: 'Espinaca, queso y huevo. Perfecta opción vegetariana.',
      price: 2500, badge: null, cat: 'empanadas'
    },
    {
      id: 'e5', emoji: '🥟', name: 'Docena Mixta (x12)',
      desc: 'Elegí 2 variedades diferentes para tu docena. ¡La mejor combinación!',
      price: 5200, badge: '🔥 OFERTA', cat: 'empanadas'
    },
  ],
  tartas: [
    {
      id: 't1', emoji: '🥧', name: 'Tarta de Jamón y Queso',
      desc: 'Masa crocante rellena de jamón, queso y crema. Porción generosa, ideal para compartir.',
      price: 3200, badge: null, cat: 'tartas'
    },
    {
      id: 't2', emoji: '🥬', name: 'Tarta de Espinaca',
      desc: 'Espinaca cremosa con queso parmesano en masa hojaldrada. Clásica y deliciosa.',
      price: 3000, badge: null, cat: 'tartas'
    },
    {
      id: 't3', emoji: '🐔', name: 'Tarta de Pollo',
      desc: 'Pollo al verdeo con queso crema y vegetales en masa casera.',
      price: 3400, badge: '⭐ TOP', cat: 'tartas'
    },
    {
      id: 't4', emoji: '🧅', name: 'Tarta de Cebolla y Queso',
      desc: 'Cebolla caramelizada, roquefort y queso crema. Una combinación perfecta.',
      price: 3100, badge: null, cat: 'tartas'
    },
  ],
  promos: [
    {
      id: 'pr1', emoji: '🎉', name: 'PROMO FAMILIAR',
      desc: '2 pizzas grandes + 1 docena de empanadas. El combo perfecto para la familia.',
      price: 13500, badge: '🔥 PROMO', cat: 'promos'
    },
    {
      id: 'pr2', emoji: '💑', name: 'PROMO PAREJA',
      desc: '1 pizza grande + 6 empanadas + 2 gaseosas. Noche ideal para dos.',
      price: 8500, badge: '🔥 PROMO', cat: 'promos'
    },
    {
      id: 'pr3', emoji: '⭐', name: 'PROMO MEDIODÍA',
      desc: '1 pizza mediana + porción de empanadas (x4). De lunes a viernes hasta las 15hs.',
      price: 5500, badge: '⏰ MEDIODÍA', cat: 'promos'
    },
    {
      id: 'pr4', emoji: '🤪', name: 'MEGA PROMO LOCA',
      desc: '3 pizzas grandes + 2 docenas de empanadas + bebidas. Para las juntas más locas.',
      price: 22000, badge: '🤪 LOCA', cat: 'promos'
    },
  ],
  bebidas: [
    {
      id: 'b1', emoji: '🥤', name: 'Coca-Cola 1.5L',
      desc: 'Gaseosa bien fría para acompañar tu pedido.',
      price: 1200, badge: null, cat: 'bebidas'
    },
    {
      id: 'b2', emoji: '🍺', name: 'Cerveza Quilmes 1L',
      desc: 'La rubia de siempre para acompañar la pizza.',
      price: 1800, badge: null, cat: 'bebidas'
    },
    {
      id: 'b3', emoji: '💧', name: 'Agua Mineral 500ml',
      desc: 'Agua sin gas para acompañar tu comida.',
      price: 600, badge: null, cat: 'bebidas'
    },
    {
      id: 'b4', emoji: '🍊', name: 'Fanta 1.5L',
      desc: 'Gaseosa naranja bien fría.',
      price: 1200, badge: null, cat: 'bebidas'
    },
  ]
};

/* ======= ESTADO ======= */
let cart = [];
let currentCategory = 'empanadas';
let tipoEntrega = 'delivery';
let modalQty = 1;
let currentModalItem = null;

/* ======= INTERACTIVE PIZZA WHEEL ======= */
const PIZZA_WHEAT_DETAILS = {
  p1: { name: 'Muzzarella', desc: 'Clásica con salsa de tomate casera, queso mozzarella fundido, aceitunas verdes y orégano.', priceWhole: 3500, priceSlice: 450, badge: '🍕 CLÁSICA' },
  p2: { name: 'Cuatro Quesos', desc: 'Combinación gourmet de Mozzarella, Provolone, Roquefort y Parmesano premium.', priceWhole: 5200, priceSlice: 650, badge: '⭐ PREMIUM' },
  p3: { name: 'Napolitana', desc: 'Queso mozzarella con rodajas de tomate natural fresco, ajo picado, aceite de oliva y albahaca.', priceWhole: 4200, priceSlice: 530, badge: '🍅 FRESCA' },
  p4: { name: 'Fugazzeta', desc: 'Doble capa de queso mozzarella cubierta con abundante cebolla fileteada caramelizada al horno.', priceWhole: 4500, priceSlice: 570, badge: '🧅 TRADICIONAL' },
  p5: { name: 'Especial Locos', desc: 'Mozzarella, jamón cocido en tiras, morrones asados, aceitunas negras, huevo duro y orégano.', priceWhole: 6000, priceSlice: 750, badge: '🤪 RECOMENDADA' },
  p6: { name: 'Calabresa', desc: 'Salsa de tomate, queso mozzarella fundido y rodajas de salchicha calabresa ahumada picante.', priceWhole: 5000, priceSlice: 630, badge: '🌶️ PICANTE' }
};

let activePizzaId = 'p1';
let activeFormat = 'whole'; // 'whole' | 'slice'
let activeQty = 1;

// Setup pizza wheel listeners
function setupPizzaWheel() {
  const wedges = document.querySelectorAll('.pizza-wedge');
  wedges.forEach(wedge => {
    // Hover event
    wedge.addEventListener('mouseenter', () => {
      selectPizza(wedge.dataset.id, false);
    });

    // Click event to lock selection
    wedge.addEventListener('click', () => {
      selectPizza(wedge.dataset.id, true);
      // Visual feedback
      wedges.forEach(w => w.classList.remove('active'));
      wedge.classList.add('active');
    });
  });

  // Load default
  selectPizza('p1', true);
  if (wedges.length > 0) wedges[0].classList.add('active');
}

function selectPizza(id, isLocked) {
  const details = PIZZA_WHEAT_DETAILS[id];
  if (!details) return;

  activePizzaId = id;

  // Show panel contents, hide placeholder
  document.getElementById('panelPlaceholder').style.display = 'none';
  document.getElementById('panelContent').style.display = 'flex';

  // Update text
  document.getElementById('panelTitle').textContent = details.name;
  document.getElementById('panelDesc').textContent = details.desc;
  document.getElementById('panelBadge').textContent = details.badge;

  // Update prices inside selector buttons
  document.getElementById('priceWhole').textContent = `$${details.priceWhole.toLocaleString('es-AR')}`;
  document.getElementById('priceSlice').textContent = `$${details.priceSlice.toLocaleString('es-AR')}`;

  // Recalculate price
  updatePanelPrice();
}

function selectFormat(format) {
  activeFormat = format;
  document.getElementById('formatWhole').classList.toggle('active', format === 'whole');
  document.getElementById('formatSlice').classList.toggle('active', format === 'slice');
  updatePanelPrice();
}

function adjustPanelQty(delta) {
  activeQty = Math.max(1, activeQty + delta);
  document.getElementById('panelQtyInput').value = activeQty;
  updatePanelPrice();
}

function updatePanelPrice() {
  const details = PIZZA_WHEAT_DETAILS[activePizzaId];
  if (!details) return;

  const basePrice = activeFormat === 'whole' ? details.priceWhole : details.priceSlice;
  const totalPrice = basePrice * activeQty;

  document.getElementById('panelTotalPrice').textContent = `$${totalPrice.toLocaleString('es-AR')}`;
}

function toggleDeliveryLocation(showAddress) {
  const addressGroup = document.getElementById('deliveryAddressGroup');
  addressGroup.style.display = showAddress ? 'block' : 'none';
  if (showAddress) {
    document.getElementById('deliveryAddressField').focus();
  }
}

function addPizzaFromPanel() {
  const details = PIZZA_WHEAT_DETAILS[activePizzaId];
  if (!details) return;

  const formatText = activeFormat === 'whole' ? 'Completa' : 'Porción';
  const name = `${details.name} (${formatText})`;
  const price = activeFormat === 'whole' ? details.priceWhole : details.priceSlice;
  const emoji = activeFormat === 'whole' ? '🍕' : '📐';

  const cartItem = {
    id: `${activePizzaId}_${activeFormat}`,
    emoji: emoji,
    name: name,
    price: price,
    cat: 'pizzas'
  };

  addToCart(cartItem, activeQty);

  // Sync delivery choices to sidebar cart
  const deliveryRadio = document.querySelector('input[name="deliveryMethod"]:checked');
  if (deliveryRadio) {
    setTipo(deliveryRadio.value);
    if (deliveryRadio.value === 'delivery') {
      const addr = document.getElementById('deliveryAddressField').value.trim();
      if (addr) {
        document.getElementById('direccionInput').value = addr;
      }
    }
  }
}

/* ======= INIT ======= */
document.addEventListener('DOMContentLoaded', () => {
  // Ocultar loader
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1400);

  // Setup interactive wheel
  setupPizzaWheel();

  // Render menú inicial (Empanadas, since pizzas are in the wheel!)
  renderMenu('empanadas');

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });
});

/* ======= RENDER MENÚ ======= */
function filterMenu(cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.cat === cat);
  });
  renderMenu(cat);
}

function renderMenu(cat) {
  const grid = document.getElementById('menuGrid');
  const items = MENU[cat] || [];
  grid.innerHTML = '';

  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animationDelay = `${i * 0.07}s`;

    const badgeHTML = item.badge
      ? `<div class="card-badge-${item.badge.includes('🆕') || item.badge.includes('NUEVO') ? 'new' : 'hot'}">${item.badge}</div>`
      : '';

    const bgColor = getCardBg(cat, i);

    const visualHTML = (item.cat === 'pizzas' || item.name.toLowerCase().includes('pizza'))
      ? `<img src="pizza_slice.jpg" alt="${item.name}" class="card-pizza-img" />`
      : `<span style="filter: drop-shadow(0 4px 10px rgba(0,0,0,0.4))">${item.emoji}</span>`;

    card.innerHTML = `
      <div class="card-img" style="background: ${bgColor}">
        ${visualHTML}
        ${badgeHTML}
      </div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div class="card-desc">${item.desc}</div>
        <div class="card-footer">
          <div class="card-price">$${item.price.toLocaleString('es-AR')} <span>/ unidad</span></div>
          <button class="add-btn" onclick="openModal('${item.id}', '${cat}')" title="Agregar al carrito">+</button>
        </div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (!e.target.closest('.add-btn')) {
        openModal(item.id, cat);
      }
    });

    grid.appendChild(card);
  });
}

function getCardBg(cat, i) {
  const bgs = {
    pizzas: [
      'linear-gradient(135deg, #8b0000, #c1121f)',
      'linear-gradient(135deg, #7b3f00, #d4531e)',
      'linear-gradient(135deg, #6b2c00, #f4a261)',
      'linear-gradient(135deg, #5c0e0e, #e63946)',
      'linear-gradient(135deg, #4a0e0e, #c9184a)',
    ],
    empanadas: [
      'linear-gradient(135deg, #5a3200, #a0522d)',
      'linear-gradient(135deg, #3d2200, #8b6914)',
    ],
    tartas: [
      'linear-gradient(135deg, #1a4a1a, #2d6a4f)',
      'linear-gradient(135deg, #1a3a1a, #52b788)',
    ],
    promos: [
      'linear-gradient(135deg, #1a0a40, #6a0dad)',
      'linear-gradient(135deg, #0a1a40, #1565c0)',
    ],
    bebidas: [
      'linear-gradient(135deg, #0a2a4a, #1565c0)',
      'linear-gradient(135deg, #2a0a0a, #8b0000)',
    ]
  };
  const list = bgs[cat] || bgs.pizzas;
  return list[i % list.length];
}

/* ======= MODAL PRODUCTO ======= */
function openModal(itemId, cat) {
  const item = MENU[cat].find(i => i.id === itemId);
  if (!item) return;
  currentModalItem = item;
  modalQty = 1;

  const bg = getCardBg(cat, 0);
  const visualHTML = (item.cat === 'pizzas' || item.name.toLowerCase().includes('pizza'))
    ? `<div class="modal-emoji" style="background:${bg};border-radius:16px;padding:1.5rem;margin-bottom:1.2rem;display:flex;justify-content:center;align-items:center;height:160px;"><img src="pizza_slice.jpg" style="height:100%;object-fit:contain;filter:drop-shadow(0 10px 25px rgba(0,0,0,0.6));transform:rotate(-12deg);" /></div>`
    : `<div class="modal-emoji" style="background:${bg};border-radius:16px;padding:1rem;margin-bottom:1.2rem">${item.emoji}</div>`;

  document.getElementById('modalContent').innerHTML = `
    ${visualHTML}
    <div class="modal-name">${item.name}</div>
    <div class="modal-desc">${item.desc}</div>
    <div class="modal-price" id="modalPrice">$${item.price.toLocaleString('es-AR')}</div>
    <div class="modal-qty">
      <button class="modal-qty-btn" onclick="changeModalQty(-1)">−</button>
      <div class="modal-qty-num" id="modalQtyNum">1</div>
      <button class="modal-qty-btn" onclick="changeModalQty(1)">+</button>
    </div>
    <button class="modal-add-btn" onclick="addFromModal()">
      🛒 Agregar al carrito · $${item.price.toLocaleString('es-AR')}
    </button>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById('modalQtyNum').textContent = modalQty;
  if (currentModalItem) {
    const total = currentModalItem.price * modalQty;
    document.getElementById('modalPrice').textContent = `$${total.toLocaleString('es-AR')}`;
    document.querySelector('.modal-add-btn').textContent =
      `🛒 Agregar al carrito · $${total.toLocaleString('es-AR')}`;
  }
}

function addFromModal() {
  if (!currentModalItem) return;
  addToCart(currentModalItem, modalQty);
  closeModal();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ======= CARRITO ======= */
function addToCart(item, qty = 1) {
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...item, qty });
  }
  updateCart();
  showToast(`✅ ${item.name} agregad${qty > 1 ? 'os' : 'o'} al carrito`);
}

function updateCart() {
  const badge = document.getElementById('cartBadge');
  const total = cart.reduce((s, c) => s + c.qty, 0);
  badge.textContent = total;
  badge.style.transform = 'scale(1.3)';
  setTimeout(() => { badge.style.transform = ''; }, 200);

  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <img src="pizza_slice.jpg" style="width:80px;height:80px;object-fit:contain;filter:drop-shadow(0 4px 10px rgba(0,0,0,0.45));margin-bottom:1rem;transform:rotate(-10deg);" />
        <p>¡Tu carrito está vacío!</p>
        <span>Agregá tus pizzas favoritas</span>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  container.innerHTML = cart.map(item => {
    const visualHTML = (item.cat === 'pizzas' || item.name.toLowerCase().includes('pizza'))
      ? `<img src="pizza_slice.jpg" style="width:36px;height:36px;object-fit:contain;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.45));transform:rotate(-8deg);" />`
      : `<div class="ci-emoji" style="font-size:2rem;line-height:1;">${item.emoji}</div>`;

    return `
      <div class="cart-item">
        <div style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          ${visualHTML}
        </div>
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-price">$${(item.price * item.qty).toLocaleString('es-AR')}</div>
        </div>
        <div class="ci-qty">
          <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
          <div class="qty-num">${item.qty}</div>
          <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `;
  }).join('');

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('cartSubtotal').textContent = `$${subtotal.toLocaleString('es-AR')}`;
}

function changeQty(itemId, delta) {
  const idx = cart.findIndex(c => c.id === itemId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCart();
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const isOpen = sidebar.classList.contains('open');
  sidebar.classList.toggle('open', !isOpen);
  overlay.classList.toggle('open', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function setTipo(tipo) {
  tipoEntrega = tipo;
  document.getElementById('tipoDelivery').classList.toggle('active', tipo === 'delivery');
  document.getElementById('tipoRetiro').classList.toggle('active', tipo === 'retiro');
  document.getElementById('cartDireccion').style.display = tipo === 'delivery' ? 'block' : 'none';
}

/* ======= ORDEN POR WHATSAPP ======= */
function sendWhatsAppOrder() {
  if (cart.length === 0) {
    showToast('⚠️ Tu carrito está vacío');
    return;
  }
  const nombre = document.getElementById('nombreInput').value.trim();
  const direccion = document.getElementById('direccionInput').value.trim();

  if (!nombre) {
    showToast('⚠️ Por favor ingresá tu nombre');
    document.getElementById('nombreInput').focus();
    return;
  }
  if (tipoEntrega === 'delivery' && !direccion) {
    showToast('⚠️ Por favor ingresá tu dirección');
    document.getElementById('direccionInput').focus();
    return;
  }

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const items = cart.map(c => `  • ${c.qty}x ${c.emoji} ${c.name} → $${(c.price * c.qty).toLocaleString('es-AR')}`).join('\n');

  const tipoMsg = tipoEntrega === 'delivery'
    ? `🚚 *DELIVERY* a: ${direccion}`
    : `🏠 *RETIRO EN LOCAL*`;

  const msg = `🍕 *NUEVO PEDIDO - Locos x la Pizza*\n\n` +
    `👤 *Nombre:* ${nombre}\n` +
    `${tipoMsg}\n\n` +
    `📋 *Detalle del pedido:*\n${items}\n\n` +
    `💰 *TOTAL: $${subtotal.toLocaleString('es-AR')}*\n\n` +
    `¡Gracias por elegirnos! 🤪🍕`;

  const url = `https://wa.me/5493855351828?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

/* ======= MOBILE MENU ======= */
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

/* ======= TOAST ======= */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ======= SMOOTH SCROLL NAV ======= */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ======= PIZZA CURSOR & TOUCH EFFECTS ======= */
(function() {
  const cursor = document.getElementById('pizzaCursor');
  if (!cursor) return;

  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  if (!isTouchDevice) {
    // Desktop mouse cursor follow logic
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursor.style.display = 'block';
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.display = 'none';
    });

    document.addEventListener('mousedown', () => {
      cursor.classList.add('cursor-click');
    });

    document.addEventListener('mouseup', () => {
      cursor.classList.remove('cursor-click');
    });

    // Hover scale effects on interactive elements
    const hoverSelectors = 'a, button, .menu-card, .cat-tab, .qty-btn, .cart-close, .modal-close, .add-btn';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('input, textarea, select')) {
        cursor.style.opacity = '0';
      } else if (e.target.closest(hoverSelectors)) {
        cursor.classList.add('cursor-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('input, textarea, select')) {
        cursor.style.opacity = '1';
      } else if (e.target.closest(hoverSelectors)) {
        cursor.classList.remove('cursor-hover');
      }
    });
  } else {
    // Hide default desktop cursor element on touch devices
    cursor.style.display = 'none';
  }

  // Mobile / Touch click burst effect
  document.addEventListener('click', (e) => {
    // Create click expand ring
    const ring = document.createElement('div');
    ring.className = 'pizza-touch-ring';
    ring.style.left = `${e.clientX}px`;
    ring.style.top = `${e.clientY}px`;
    document.body.appendChild(ring);

    // Create pizza touch pop animation
    const touchPop = document.createElement('div');
    touchPop.className = 'pizza-touch';
    touchPop.style.left = `${e.clientX}px`;
    touchPop.style.top = `${e.clientY}px`;
    document.body.appendChild(touchPop);

    // Remove elements after animations end
    setTimeout(() => {
      ring.remove();
      touchPop.remove();
    }, 700);
  });
})();
