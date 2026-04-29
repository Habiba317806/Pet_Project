// Dog Food Slider
const dogSlider = document.getElementById("slider");

function autoSlideDog(){
    dogSlider.scrollLeft += 1;
    if(dogSlider.scrollLeft >= dogSlider.scrollWidth - dogSlider.clientWidth){
        dogSlider.scrollLeft = 0;
    }
}
setInterval(autoSlideDog, 30);

// Cat Food Slider
const catSlider = document.getElementById("cat-slider");

function autoSlideCat(){
    catSlider.scrollLeft += 1;
    if(catSlider.scrollLeft >= catSlider.scrollWidth - catSlider.clientWidth){
        catSlider.scrollLeft = 0;
    }
}
setInterval(autoSlideCat, 30);
const birdSlider = document.getElementById("bird-slider");

function autoSlideBird(){
  birdSlider.scrollLeft += 1;
  if(birdSlider.scrollLeft >= birdSlider.scrollWidth - birdSlider.clientWidth){
    birdSlider.scrollLeft = 0;
  }
}
setInterval(autoSlideBird, 30);
const fishSlider = document.getElementById("fish-slider");

function autoSlideFish(){
  fishSlider.scrollLeft += 1;
  if(fishSlider.scrollLeft >= fishSlider.scrollWidth - fishSlider.clientWidth){
    fishSlider.scrollLeft = 0;
  }
}
setInterval(autoSlideFish, 30);
const toySlider = document.getElementById("toy-slider");
function autoSlideToys(){
  toySlider.scrollLeft += 1;
  if(toySlider.scrollLeft >= toySlider.scrollWidth - toySlider.clientWidth){
    toySlider.scrollLeft = 0;
  }
}
setInterval(autoSlideToys, 30);
const assSlider = document.getElementById("ass-slider");

function autoSlideAccessories(){
  assSlider.scrollLeft += 1;

  if(assSlider.scrollLeft >= 
     assSlider.scrollWidth - assSlider.clientWidth){
      assSlider.scrollLeft = 0;
  }
}

setInterval(autoSlideAccessories,30);
// ========== CART STATE ==========
// ========== CART STATE ==========
let cart = JSON.parse(localStorage.getItem('pawcart') || '[]');

// ========== SAVE TO STORAGE ==========
function saveCart() {
  localStorage.setItem('pawcart', JSON.stringify(cart));
}

// ========== RENDER CART SIDEBAR ==========
function renderCart() {
  const list = document.getElementById('cart-items-list');
  const totalEl = document.getElementById('cart-total');
  const countEl = document.getElementById('cart-count');

  list.innerHTML = '';

  if (cart.length === 0) {
    list.innerHTML = `<div class="cart-empty">
      <div class="cart-empty-icon">🐾</div>
      <p>Your cart is empty!</p>
      <span>Add some goodies for your pet</span>
    </div>`;
    totalEl.textContent = '৳0';
    countEl.textContent = '0';
    countEl.style.display = 'none';
    return;
  }

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    count += item.qty;

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="cart-item-img" onerror="this.src='paws.png'">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">৳${item.price.toLocaleString()}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${index}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
          <button class="remove-btn" onclick="removeItem(${index})">🗑</button>
        </div>
        <div class="cart-item-subtotal">Subtotal: ৳${itemTotal.toLocaleString()}</div>
      </div>
    `;
    list.appendChild(div);
  });

  totalEl.textContent = `৳${total.toLocaleString()}`;
  countEl.textContent = count;
  countEl.style.display = 'flex';
}

// ========== ADD TO CART ==========
function addToCart(name, price, img) {
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, img, qty: 1 });
  }
  saveCart();
  renderCart();
  showCartToast(name);
  openCart();
}

// ========== CHANGE QTY ==========
function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

// ========== REMOVE ITEM ==========
function removeItem(index) {
  const name = cart[index].name;
  cart.splice(index, 1);
  saveCart();
  renderCart();
  showCartToast(name, true);
}

// ========== CLEAR CART ==========
function clearCart() {
  if (cart.length === 0) return;
  if (confirm('Clear your entire cart?')) {
    cart = [];
    saveCart();
    renderCart();
  }
}

// ========== TOGGLE CART SIDEBAR ==========
function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('active');
}
function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('active');
}

// ========== TOAST NOTIFICATION ==========
function showCartToast(name, removed = false) {
  const toast = document.getElementById('cart-toast');
  toast.textContent = removed ? `Removed "${name}" from cart` : `"${name}" added to cart! 🐾`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ========== POPUP ==========
function openPopup(img, name, desc, price) {
  const priceNum = parseInt(price.replace(/[^\d]/g, ''));
  document.getElementById('popup-img').src = img;
  document.getElementById('popup-name').textContent = name;
  document.getElementById('popup-desc').textContent = desc || 'Quality product for your beloved pet.';
  document.getElementById('popup-price').textContent = price;
  document.getElementById('popup-add-btn').onclick = () => {
    addToCart(name, priceNum, img);
    closePopup();
  };
  document.getElementById('popup-overlay').classList.add('active');
}
function closePopup() {
  document.getElementById('popup-overlay').classList.remove('active');
}

// ========== CHECKOUT ==========
function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty! Add some items first.');
    return;
  }
  window.location.href = 'checkout.html';
}

// ========== WIRE UP ALL "Add to Cart" BUTTONS ==========
function wireButtons() {
  document.querySelectorAll('.food-card').forEach(card => {
    const btn = card.querySelector('button');
    if (!btn) return;

    const name = card.querySelector('h3')?.textContent.trim() || 'Pet Item';
    const priceText = card.querySelector('.price')?.textContent.trim() || '৳0';
    const price = parseInt(priceText.replace(/[^\d]/g, '')) || 0;
    const img = card.querySelector('img')?.src || '';

    btn.onclick = (e) => {
      e.stopPropagation();
      addToCart(name, price, img);
    };
  });
}

// ========== INJECT CART UI INTO PAGE ==========
function injectCartUI() {
  // Cart button in navbar — target the last nav link (Cart)
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    if (link.textContent.trim().includes('Cart')) {
      link.href = '#';
      link.style.position = 'relative';
      link.style.display = 'inline-flex';
      link.style.alignItems = 'center';
      link.style.gap = '4px';
      link.textContent = 'Cart 🛒';
      const badge = document.createElement('span');
      badge.id = 'cart-count';
      badge.style.display = 'none';
      link.appendChild(badge);
      link.onclick = (e) => { e.preventDefault(); openCart(); };
    }
  });

  // Sidebar HTML
  const sidebar = document.createElement('div');
  sidebar.id = 'cart-sidebar';
  sidebar.innerHTML = `
    <div class="cart-header">
      <h2>🛒 Your Cart</h2>
      <div class="cart-header-btns">
        <button class="cart-clear-btn" onclick="clearCart()">Clear All</button>
        <button class="cart-close-btn" onclick="closeCart()">✕</button>
      </div>
    </div>
    <div class="cart-items-scroll">
      <div id="cart-items-list"></div>
    </div>
    <div class="cart-footer">
      <div class="cart-total-row">
        <span>Total:</span>
        <span id="cart-total">৳0</span>
      </div>
      <button class="checkout-btn" onclick="checkout()">Checkout →</button>
    </div>
  `;
  document.body.appendChild(sidebar);

  // Overlay
  const overlay = document.createElement('div');
  overlay.id = 'cart-overlay';
  overlay.onclick = closeCart;
  document.body.appendChild(overlay);

  // Toast
  const toast = document.createElement('div');
  toast.id = 'cart-toast';
  document.body.appendChild(toast);

  // Popup overlay
  const popupOverlay = document.createElement('div');
  popupOverlay.id = 'popup-overlay';
  popupOverlay.innerHTML = `
    <div class="popup-box">
      <button class="popup-close" onclick="closePopup()">✕</button>
      <img id="popup-img" src="" alt="">
      <h2 id="popup-name"></h2>
      <p id="popup-desc"></p>
      <p id="popup-price" class="popup-price"></p>
      <button id="popup-add-btn" class="popup-add-btn">Add to Cart 🛒</button>
    </div>
  `;
  popupOverlay.onclick = (e) => { if (e.target === popupOverlay) closePopup(); };
  document.body.appendChild(popupOverlay);

  // Inject CSS
  const style = document.createElement('style');
  style.textContent = `
    /* NAV CART COUNT BADGE */
    #cart-count {
      background: #630303CF;
      color: #fff;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      font-size: 11px;
      font-weight: 700;
      align-items: center;
      justify-content: center;
      display: inline-flex !important;
      vertical-align: middle;
      line-height: 1;
      flex-shrink: 0;
    }

    /* OVERLAY */
    #cart-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.45);
      z-index: 1000;
      backdrop-filter: blur(2px);
    }
    #cart-overlay.active { display: block; }

    /* SIDEBAR */
    #cart-sidebar {
      position: fixed;
      top: 0; right: -420px;
      width: 400px;
      max-width: 95vw;
      height: 100vh;
      background: #fff;
      z-index: 1001;
      display: flex;
      flex-direction: column;
      box-shadow: -6px 0 30px rgba(0,0,0,0.18);
      transition: right 0.35s cubic-bezier(0.4,0,0.2,1);
      font-family: 'Segoe UI', sans-serif;
    }
    #cart-sidebar.open { right: 0; }

    .cart-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 20px;
      background: linear-gradient(135deg, #7a1c1c,#c98b8b);
      color: #fff;
    }
    .cart-header h2 {
      margin: 0;
      font-size: 1.3rem;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .cart-header-btns { display: flex; gap: 8px; }
    .cart-close-btn, .cart-clear-btn {
      background: rgba(255,255,255,0.2);
      border: none;
      color: #fff;
      padding: 6px 12px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 0.85rem;
      font-weight: 600;
      transition: background 0.2s;
    }
    .cart-close-btn:hover, .cart-clear-btn:hover {
      background: rgba(255,255,255,0.35);
    }

    .cart-items-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 12px;
    }
    .cart-items-scroll::-webkit-scrollbar { width: 5px; }
    .cart-items-scroll::-webkit-scrollbar-thumb { background: #ddd; border-radius: 10px; }

    /* EMPTY STATE */
    .cart-empty {
      text-align: center;
      padding: 60px 20px;
      color: #999;
    }
    .cart-empty-icon { font-size: 3rem; margin-bottom: 12px; }
    .cart-empty p { font-size: 1.1rem; font-weight: 600; color: #555; margin: 0 0 6px; }
    .cart-empty span { font-size: 0.85rem; }

    /* CART ITEM */
    .cart-item {
      display: flex;
      gap: 12px;
      padding: 12px;
      margin-bottom: 10px;
      background: #f9f9f9;
      border-radius: 12px;
      border: 1px solid #eee;
      transition: box-shadow 0.2s;
    }
    .cart-item:hover { box-shadow: 0 3px 12px rgba(0,0,0,0.08); }
    .cart-item-img {
      width: 72px;
      height: 72px;
      object-fit: cover;
      border-radius: 8px;
      background: #fff;
      flex-shrink: 0;
    }
    .cart-item-info { flex: 1; min-width: 0; }
    .cart-item-name {
      font-weight: 700;
      font-size: 0.9rem;
      color: #222;
      margin-bottom: 3px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cart-item-price { color: #630303CF; font-size: 0.85rem; font-weight: 600; margin-bottom: 8px; }
    .cart-item-controls { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
    .qty-btn {
      width: 28px; height: 28px;
      border: 2px solid #630303CF;
      background: #fff;
      color: #630303CF;
      border-radius: 7px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: all 0.15s;
    }
    .qty-btn:hover { background: brown; color: #fff; }
    .qty-display {
      min-width: 28px;
      text-align: center;
      font-weight: 700;
      font-size: 1rem;
      color: #222;
    }
    .remove-btn {
      margin-left: auto;
      background: none;
      border: none;
      font-size: 1.1rem;
      cursor: pointer;
      opacity: 0.6;
      transition: opacity 0.2s, transform 0.2s;
      padding: 2px;
    }
    .remove-btn:hover { opacity: 1; transform: scale(1.2); }
    .cart-item-subtotal { font-size: 0.78rem; color: #888; }

    /* FOOTER */
    .cart-footer {
      padding: 16px 20px;
      border-top: 2px solid #f0f0f0;
      background: #fff;
    }
    .cart-total-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 1.15rem;
      font-weight: 700;
      color: #222;
      margin-bottom: 14px;
    }
    #cart-total { color: #630303CF; font-size: 1.3rem; }
    .checkout-btn {
      width: 100%;
      padding: 14px;
      background: linear-gradient(135deg, #7a1c1c,#c98b8b);
      color: #fff;
      border: none;s
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      letter-spacing: 0.5px;
      transition: transform 0.15s, box-shadow 0.2s;
    }
    .checkout-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(232,93,4,0.4);
    }
    .checkout-btn:active { transform: translateY(0); }

    /* TOAST */
    #cart-toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(80px);
      background: #222;
      color: #fff;
      padding: 12px 24px;
      border-radius: 30px;
      font-size: 0.9rem;
      font-weight: 500;
      z-index: 9999;
      transition: transform 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.35s;
      opacity: 0;
      pointer-events: none;
      white-space: nowrap;
    }
    #cart-toast.show {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }

    /* POPUP */
    #popup-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.55);
      z-index: 2000;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(3px);
    }
    #popup-overlay.active { display: flex; }
    .popup-box {
      background: #fff;
      border-radius: 18px;
      padding: 28px;
      max-width: 380px;
      width: 90%;
      text-align: center;
      position: relative;
      box-shadow: 0 20px 60px rgba(0,0,0,0.25);
      animation: popupIn 0.3s cubic-bezier(0.4,0,0.2,1);
    }
    @keyframes popupIn {
      from { opacity: 0; transform: scale(0.85) translateY(20px); }
      to   { opacity: 1; transform: scale(1) translateY(0); }
    }
    .popup-close {
      position: absolute;
      top: 12px; right: 14px;
      background: #f0f0f0;
      border: none;
      width: 32px; height: 32px;
      border-radius: 50%;
      font-size: 1rem;
      cursor: pointer;
      transition: background 0.2s;
    }
    .popup-close:hover { background: #ddd; }
    #popup-img {
      width: 160px; height: 160px;
      object-fit: cover;
      border-radius: 12px;
      margin-bottom: 14px;
      background: #f5f5f5;
    }
    #popup-name {
      font-size: 1.2rem;
      font-weight: 700;
      color: #222;
      margin: 0 0 8px;
    }
    #popup-desc {
      font-size: 0.9rem;
      color: #666;
      margin: 0 0 10px;
    }
    .popup-price {
      font-size: 1.4rem;
      font-weight: 800;
      color: #e85d04;
      margin: 0 0 18px;
    }
    .popup-add-btn {
      width: 100%;
      padding: 13px;
      background: linear-gradient(135deg, #ff6b35, #e85d04);
      color: #fff;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.15s, box-shadow 0.2s;
    }
    .popup-add-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 18px rgba(232,93,4,0.4);
    }

    /* Pulse animation for Add to Cart buttons */
    .food-card button {
      position: relative;
      overflow: hidden;
    }
    .food-card button::after {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(255,255,255,0.3);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.3s;
    }
    .food-card button:active::after { transform: scaleX(1); }
  `;
  document.head.appendChild(style);
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  injectCartUI();
  wireButtons();
  renderCart();
});

