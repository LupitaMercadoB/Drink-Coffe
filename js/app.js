/* Drink Coffee - app.js (versión PRO con animaciones y carrito funcional) */

/* --- Scroll suave del botón "Ver Menú" --- */
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  window.scrollTo({
    top: section.offsetTop - 70,
    behavior: "smooth"
  });
}

/* ----------- Datos ----------- */
const productsData = [
  { id: 1, category: 'Calientes', name: 'Capuccino', desc: 'Café expreso con leche espumosa', price: 45, img: 'img/Capuchino.jpg'},
  { id: 2, category: 'Calientes', name: 'Latte Vainilla', desc: 'Suave con esencia de vainilla', price: 48, img:  'img/late-v.jpg'},
  { id: 3, category: 'Calientes', name: 'Mocha', desc: 'Café con chocolate y crema batida', price: 50, img: 'img/mocha.jpeg' },
  { id: 10, category: 'Calientes', name: 'Americano', desc: 'Expreso con agua caliente', price: 35, img: 'img/c-amer.webp' },
  { id: 14, category: 'Calientes', name: 'Flat White', desc: 'Espresso y leche sedosa', price: 50, img: 'img/f-w.webp' },

  { id: 4, category: 'Frías', name: 'Frappe de Caramelo', desc: 'Café frío con crema y jarabe', price: 55, img: 'img/frap-car.jpg' },
  { id: 5, category: 'Frías', name: 'Cold Brew', desc: 'Café filtrado en frío, sabor intenso', price: 52, img: 'img/cold-b.jpg' },
  { id: 11, category: 'Frías', name: 'Iced Latte', desc: 'Latte con hielo', price: 50, img: 'img/ice-lat.jpg' },
  { id: 15, category: 'Frías', name: 'Boba Coffee', desc: 'Café frío con perlas de tapioca', price: 60, img: 'img/bob-c.jpg' },

  { id: 6, category: 'Postres', name: 'Cheesecake', desc: 'Rebanada cremosa con salsa de frutos rojos', price: 60, img: 'img/chess.jpg' },
  { id: 7, category: 'Postres', name: 'Brownie', desc: 'Con nuez y cubierta de chocolate', price: 45, img: 'img/bowni.jpg' },
  { id: 12, category: 'Postres', name: 'Tarta de Limón', desc: 'Cítrica y cremosa', price: 58, img: 'img/tarta-l.jpg' },
  { id: 16, category: 'Postres', name: 'Parfait de Yogur', desc: 'Yogur, frutas y granola', price: 48, img: 'img/par-yog.jpg' },
  { id: 20, category: 'Postres', name: 'Affogato', desc: 'Helado de vainilla bañado en espresso', price: 62, img: 'img/affogato.jpg' },

  { id: 8, category: 'Snacks', name: 'Panini', desc: 'Pan artesanal con jamón y queso', price: 65, img: 'img/panini.avif' },
  { id: 9, category: 'Snacks', name: 'Croissant', desc: 'Relleno de chocolate o mantequilla', price: 40, img: 'img/croissant.webp' },
  { id: 13, category: 'Snacks', name: 'Bagel', desc: 'Con queso crema', price: 38, img: 'img/bagel.jpeg' },
  { id: 17, category: 'Snacks', name: 'Wrap Vegetal', desc: 'Wrap con verduras asadas', price: 55, img: 'img/wrap.webp' },

  { id: 18, category: 'Especiales', name: 'Pumpkin Spice Latte', desc: 'Edición de temporada', price: 65, img: 'img/pumpkin.webp' },
  { id: 19, category: 'Especiales', name: 'Matcha Latte', desc: 'Polvo matcha premium con leche', price: 55, img: 'img/matcha.jpg' }
];

/* ----------- DOM ----------- */
const menuContainer = document.getElementById('menuContainer');
const categoryButtonsContainer = document.getElementById('categoryButtons');
const searchInput = document.getElementById('searchInput');
const cartToggle = document.getElementById('cartToggle');
const cartPanel = document.getElementById('cartPanel');
const cartItemsNode = document.getElementById('cartItems');
const cartSubtotalNode = document.getElementById('cartSubtotal');
const cartTaxNode = document.getElementById('cartTax');
const cartTotalNode = document.getElementById('cartTotal');
const cartCountNode = document.getElementById('cartCount');
const toastNode = document.getElementById('toast');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const closeCartBtn = document.getElementById('closeCartBtn');

/* ----------- Estado ----------- */
let cart = [];
let activeCategory = 'Todos';
let categories = ['Todos', ...Array.from(new Set(productsData.map(p => p.category)))];

function init() {
  renderCategoryButtons();
  renderMenu();
  renderCartFromStorage();
  attachListeners();
}
init();
/* ----------- Render Categorías ----------- */
function renderCategoryButtons() {
  categoryButtonsContainer.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-btn' + (cat === 'Todos' ? ' active' : '');
    btn.textContent = cat;

    btn.onclick = () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = cat;
      renderMenu();
      window.scrollTo({ top: document.getElementById('menu').offsetTop - 70, behavior: 'smooth' });
    };

    categoryButtonsContainer.appendChild(btn);
  });
}

/* ----------- Render Menú ----------- */
function renderMenu() {
  menuContainer.innerHTML = '';
  const term = (searchInput.value || '').trim().toLowerCase();

  const items = productsData.filter(p => {
    const matchCategory = activeCategory === 'Todos' || p.category === activeCategory;
    const matchSearch = !term || p.name.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term);
    return matchCategory && matchSearch;
  });

  items.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = 'product-card zoom-in';
    card.style.animation = `fadeInUp .35s ease ${idx * 60}ms both`;

    card.innerHTML = `
      <img src="${p.img}">
      <div class="card-body">
        <h4>${p.name}</h4>
        <p>${p.desc}</p>
        <div class="card-row">
          <div class="price">$${p.price}</div>
          <button class="add-btn" onclick="addToCart(${p.id})">Agregar</button>
        </div>
      </div>
    `;

    menuContainer.appendChild(card);
  });

  setTimeout(() => {
    document.querySelectorAll('.product-card').forEach(card => card.classList.add('show'));
  }, 50);

  if (items.length === 0) {
    menuContainer.innerHTML = `<p style="color:#5A3E36;">No hay resultados</p>`;
  }
}

/* ----------- Búsqueda ----------- */
searchInput.addEventListener('input', renderMenu);

/* ----------- Carrito ----------- */
function addToCart(id) {
  const product = productsData.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });

  updateCartUI();
  saveCartToStorage();
  showToast(`${product.name} agregado`);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartUI();
  saveCartToStorage();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  saveCartToStorage();
}

function computeTotals() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = Math.round(subtotal * 0.16);
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

function updateCartUI() {
  cartItemsNode.innerHTML = '';

  if (cart.length === 0) {
    cartItemsNode.innerHTML = '<p>Tu carrito está vacío.</p>';
  } else {
    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div>
          <div style="font-weight:700;color:#3E2C28">${item.name}</div>
          <div style="font-size:.9rem;color:#5A3E36">x${item.qty} • $${item.price}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
          <div>$${item.price * item.qty}</div>
          <div>
            <button onclick="changeQty(${item.id}, -1)" style="margin-right:6px">-</button>
            <button onclick="changeQty(${item.id}, 1)">+</button>
          </div>
          <button onclick="removeFromCart(${item.id})" style="margin-top:6px;background:transparent;border:none;color:#C33;cursor:pointer">Eliminar</button>
        </div>
      `;
      cartItemsNode.appendChild(div);
    });
  }

  const totals = computeTotals();
  cartSubtotalNode.textContent = totals.subtotal;
  cartTaxNode.textContent = totals.tax;
  cartTotalNode.textContent = totals.total;

  cartCountNode.textContent = cart.reduce((s, i) => s + i.qty, 0);
}

/* ----------- Persistencia ----------- */
function saveCartToStorage() {
  try {
    localStorage.setItem('drinkcoffee_cart_v2', JSON.stringify(cart));
  } catch (e) {}
}

function renderCartFromStorage() {
  try {
    const raw = localStorage.getItem('drinkcoffee_cart_v2');
    if (raw) cart = JSON.parse(raw);
  } catch (e) {
    cart = [];
  }
  updateCartUI();
}

/* ----------- Toast ----------- */
let toastTimer = null;
function showToast(msg) {
  toastNode.textContent = msg;
  toastNode.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastNode.classList.remove('show'), 1800);
}
/* ----------- Listeners ----------- */
function attachListeners() {

  /* Toggle carrito */
  cartToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    cartPanel.classList.toggle('open');
  });

  /* Cerrar carrito con botón X */
  closeCartBtn.addEventListener('click', () => cartPanel.classList.remove('open'));

  /* Cerrar carrito al hacer clic fuera */
  document.addEventListener('click', (e) => {
    const inside = cartPanel.contains(e.target);
    const cartBtn = cartToggle.contains(e.target);

    if (!inside && !cartBtn && cartPanel.classList.contains('open')) {
      cartPanel.classList.remove('open');
    }
  });

  /* Menú móvil */
  mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('open-mobile');
  });

  /* ⭐ Estos botones se reemplazan por el modal (NO BORRAR EL ORIGINAL) */
}

/* ----------- Scroll Animations ----------- */
window.addEventListener("scroll", revealElements);
window.addEventListener("load", revealElements);

function revealElements() {
  const reveals = document.querySelectorAll(".fade-in, .fade-in-up, .zoom-in");

  for (let el of reveals) {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight * 0.88) {
      el.classList.add("show");
    }
  }
}

/* ===========================================================
   MODALES + TICKET (NUEVO Y FUNCIONAL)
=========================================================== */

/* Variables del modal */
const modal = document.getElementById("modalConfirm");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalOk = document.getElementById("modalOk");
const modalCancel = document.getElementById("modalCancel");

const ticketModal = document.getElementById("ticketModal");
const ticketContent = document.getElementById("ticketContent");
const closeTicket = document.getElementById("closeTicket");

let modalAction = null;

/* Abrir modal genérico */
function openModal(title, message, onConfirm) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;

  modalAction = onConfirm;
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

modalCancel.onclick = closeModal;

/* Cuando presiona “OK” */
modalOk.onclick = () => {
  if (modalAction) modalAction();
  closeModal();
};

/* -----------------------------
   MODAL: Finalizar Compra
------------------------------ */
document.getElementById("checkoutBtn").addEventListener("click", () => {

  if (cart.length === 0) {
    showToast("Tu carrito está vacío");
    return;
  }

  openModal(
    "Finalizar pedido",
    "¿Deseas confirmar la compra?",
    () => generateTicket()
  );
});

/* -----------------------------
   MODAL: Vaciar Carrito
------------------------------ */
document.getElementById("clearCartBtn").addEventListener("click", () => {

  if (cart.length === 0) {
    showToast("No hay nada que vaciar");
    return;
  }

  openModal(
    "Vaciar carrito",
    "¿Seguro que deseas eliminar todos los productos?",
    () => {
      cart = [];
      updateCartUI();
      saveCartToStorage();
      showToast("Carrito vaciado");
    }
  );
});

/* -----------------------------
   GENERAR TICKET
------------------------------ */
function generateTicket() {
  const totals = computeTotals();

  let html = `<h3 style="text-align:center;margin-bottom:10px;">Ticket de compra</h3>`;

  cart.forEach(item => {
    html += `
      <p><strong>${item.name}</strong> — x${item.qty} = $${item.qty * item.price}</p>
    `;
  });

  html += `
    <hr>
    <p>Subtotal: $${totals.subtotal}</p>
    <p>IVA 16%: $${totals.tax}</p>
    <p><strong>Total: $${totals.total}</strong></p>
    <hr>
    <p style="text-align:center;">¡Gracias por tu compra! ☕</p>
  `;

  ticketContent.innerHTML = html;
  ticketModal.style.display = "flex";

  /* Vaciar carrito después del ticket */
  cart = [];
  updateCartUI();
  saveCartToStorage();
}

/* Cerrar ticket */
closeTicket.onclick = () => {
  ticketModal.style.display = "none";
};
