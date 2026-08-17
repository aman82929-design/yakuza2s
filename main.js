/* =========================================================
   YAKUZA — Shared runtime: cart, wishlist, nav, toast, search
   ========================================================= */

/* ---------- storage keys ---------- */
const CART_KEY = "ykz_cart";
const WISH_KEY = "ykz_wishlist";
const SHIPPING_FLAT = 199;
const FREE_SHIPPING_THRESHOLD = 3999;

/* ---------- cart ---------- */
function getCart(){
  try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch(e){ return []; }
}
function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(id, size, qty){
  qty = qty || 1;
  const cart = getCart();
  const existing = cart.find(i => i.id === id && i.size === size);
  if (existing) existing.qty += qty;
  else cart.push({ id, size, qty });
  saveCart(cart);
}
function removeFromCart(id, size){
  saveCart(getCart().filter(i => !(i.id === id && i.size === size)));
}
function setCartQty(id, size, qty){
  const cart = getCart();
  const item = cart.find(i => i.id === id && i.size === size);
  if (!item) return;
  item.qty = qty;
  if (item.qty <= 0) return removeFromCart(id, size);
  saveCart(cart);
}
function cartCount(){
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}
function cartLines(){
  return getCart().map(i => {
    const p = getProductById(i.id);
    return p ? { ...i, product: p, lineTotal: p.price * i.qty } : null;
  }).filter(Boolean);
}
function cartSubtotal(){
  return cartLines().reduce((sum, l) => sum + l.lineTotal, 0);
}
function updateCartBadge(){
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = cartCount();
  });
}

/* ---------- wishlist ---------- */
function getWishlist(){
  try{ return JSON.parse(localStorage.getItem(WISH_KEY)) || []; }
  catch(e){ return []; }
}
function saveWishlist(list){
  localStorage.setItem(WISH_KEY, JSON.stringify(list));
  document.querySelectorAll("[data-wish-count]").forEach(el => el.textContent = list.length);
}
function isWished(id){ return getWishlist().includes(id); }
function toggleWishlist(id){
  let list = getWishlist();
  const wished = list.includes(id);
  list = wished ? list.filter(x => x !== id) : [...list, id];
  saveWishlist(list);
  return !wished;
}

/* ---------- toast ---------- */
function showToast(message){
  let stack = document.querySelector(".toast-stack");
  if (!stack){
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("out");
    setTimeout(() => toast.remove(), 320);
  }, 2600);
}

/* ---------- money format ---------- */
function formatPrice(n){
  return "₹" + n.toLocaleString("en-IN");
}

/* ---------- nav / mobile menu / search ---------- */
function initNav(){
  updateCartBadge();
  const wishCountEls = document.querySelectorAll("[data-wish-count]");
  wishCountEls.forEach(el => el.textContent = getWishlist().length);

  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const scrim = document.querySelector(".nav-scrim");
  function closeMenu(){
    hamburger?.classList.remove("open");
    navLinks?.classList.remove("open");
    scrim?.classList.remove("open");
  }
  hamburger?.addEventListener("click", () => {
    const willOpen = !navLinks.classList.contains("open");
    hamburger.classList.toggle("open", willOpen);
    navLinks.classList.toggle("open", willOpen);
    scrim.classList.toggle("open", willOpen);
  });
  scrim?.addEventListener("click", closeMenu);
  navLinks?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

  // active link
  const page = document.body.getAttribute("data-page");
  document.querySelectorAll(".nav-links a[data-page]").forEach(a => {
    if (a.getAttribute("data-page") === page) a.classList.add("active");
  });

  // search overlay
  const searchBtn = document.querySelector("[data-search-open]");
  const overlay = document.querySelector(".search-overlay");
  const closeBtn = document.querySelector(".search-close");
  const input = document.querySelector(".search-box input");
  const resultsBox = document.querySelector(".search-results");

  function openSearch(){
    overlay?.classList.add("open");
    setTimeout(() => input?.focus(), 150);
  }
  function closeSearch(){
    overlay?.classList.remove("open");
  }
  searchBtn?.addEventListener("click", openSearch);
  closeBtn?.addEventListener("click", closeSearch);
  overlay?.addEventListener("click", (e) => { if (e.target === overlay) closeSearch(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeSearch(); }
    if ((e.key === "/" || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) && document.activeElement.tagName !== "INPUT"){
      e.preventDefault(); openSearch();
    }
  });
  input?.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!resultsBox) return;
    if (!q){ resultsBox.innerHTML = ""; return; }
    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    ).slice(0, 8);
    if (!matches.length){
      resultsBox.innerHTML = `<div class="search-empty">No products found for "${escapeHtml(input.value)}"</div>`;
      return;
    }
    resultsBox.innerHTML = matches.map(p => `
      <a class="search-result" href="product.html?id=${p.id}">
        <img src="${p.images[0]}" alt="${p.name}">
        <span class="search-result-name">${p.name}</span>
        <span class="search-result-price">${formatPrice(p.price)}</span>
      </a>
    `).join("");
  });
}

function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- newsletter (shared, appears on multiple pages) ---------- */
function initNewsletter(){
  document.querySelectorAll("[data-newsletter-form]").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type=email]");
      const msg = form.parentElement.querySelector(".form-msg");
      if (!input.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)){
        if (msg) msg.textContent = "Enter a valid email address.";
        return;
      }
      if (msg) msg.textContent = "You're on the list. Welcome to YAKUZA.";
      form.reset();
      showToast("Subscribed to YAKUZA drops.");
    });
  });
}

/* ---------- scroll reveal ---------- */
function initReveal(){
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !items.length){
    items.forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  items.forEach(el => io.observe(el));
}

/* ---------- footer year ---------- */
function initFooterYear(){
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
}

/* ---------- product card renderer (used by home/shop/related) ---------- */
function renderProductCard(p){
  const wished = isWished(p.id);
  return `
    <div class="card reveal" data-id="${p.id}">
      <a href="product.html?id=${p.id}" class="card-media">
        ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ""}
        <button class="card-wish ${wished ? "active" : ""}" data-wish-btn="${p.id}" aria-label="Toggle wishlist">
          <svg viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7.5-4.6-10-9.2C.3 8.1 2 4.5 5.6 4c2-.3 3.8.7 5 2.3.9-1.6 2.9-2.6 4.9-2.3 3.6.5 5.3 4.1 3.6 7.8-2.5 4.6-10.1 9.2-10.1 9.2z"/></svg>
        </button>
        <img src="${p.images[0]}" alt="${p.name}">
        <div class="card-img-alt"><img src="${p.images[1] || p.images[0]}" alt=""></div>
        <div class="card-quick">Quick View</div>
      </a>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <a href="product.html?id=${p.id}" class="card-name">${p.name}</a>
        <div class="card-bottom">
          <span class="card-price">${formatPrice(p.price)}</span>
          <span class="card-rating">
            <svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 6.9L12 17.1 5.7 20.8l1.7-6.9L2 9.2l7.1-.6z"/></svg>
            ${p.rating}
          </span>
        </div>
      </div>
    </div>
  `;
}

function bindWishButtons(container){
  (container || document).querySelectorAll("[data-wish-btn]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute("data-wish-btn");
      const nowWished = toggleWishlist(id);
      btn.classList.toggle("active", nowWished);
      const svg = btn.querySelector("svg");
      if (svg) svg.setAttribute("fill", nowWished ? "currentColor" : "none");
      const p = getProductById(id);
      showToast(nowWished ? `${p.name} added to wishlist.` : `${p.name} removed from wishlist.`);
    });
  });
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initNewsletter();
  initReveal();
  initFooterYear();
});
