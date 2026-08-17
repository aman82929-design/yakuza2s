/* =========================================================
   YAKUZA — Product detail page
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || PRODUCTS[0].id;
  const product = getProductById(id) || PRODUCTS[0];

  document.title = `${product.name} — YAKUZA`;
  document.getElementById("breadcrumb").innerHTML =
    `<a href="index.html">Home</a> / <a href="shop.html">Shop</a> / ${product.name}`;

  let selectedSize = product.sizes[0];
  let qty = 1;
  let activeImg = 0;

  const root = document.getElementById("pdRoot");
  root.innerHTML = `
    <div class="pd-gallery">
      <div class="pd-gallery-main"><img id="pdMainImg" src="${product.images[0]}" alt="${product.name}"></div>
      <div class="pd-thumbs" id="pdThumbs">
        ${product.images.map((img, i) => `<img src="${img}" class="${i === 0 ? 'active' : ''}" data-thumb="${i}" alt="${product.name} view ${i+1}">`).join("")}
      </div>
    </div>
    <div class="pd-info">
      <span class="pd-cat">${product.category}${product.tag ? " · " + product.tag : ""}</span>
      <h1 class="pd-name">${product.name}</h1>
      <div class="pd-price">${formatPrice(product.price)}</div>
      <div class="pd-rating">
        <svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 6.9L12 17.1 5.7 20.8l1.7-6.9L2 9.2l7.1-.6z"/></svg>
        ${product.rating} · ${product.reviews} reviews
      </div>
      <p class="pd-desc">${product.description}</p>

      <div class="pd-block">
        <div class="pd-block-label"><span>Size</span><span id="sizeSelectedLabel">${selectedSize}</span></div>
        <div class="size-grid" id="sizeGrid">
          ${product.sizes.map(s => `<button class="size-opt ${s === selectedSize ? 'active' : ''}" data-size="${s}">${s}</button>`).join("")}
        </div>
      </div>

      <div class="pd-block">
        <div class="pd-block-label"><span>Quantity</span></div>
        <div class="qty-stepper">
          <button id="qtyMinus" aria-label="Decrease quantity">−</button>
          <span id="qtyValue">1</span>
          <button id="qtyPlus" aria-label="Increase quantity">+</button>
        </div>
      </div>

      <div class="pd-actions">
        <button class="btn btn-solid" id="addToCartBtn">Add to Cart</button>
        <button class="btn btn-red" id="buyNowBtn">Buy Now</button>
        <button class="card-wish ${isWished(product.id) ? 'active' : ''}" id="pdWishBtn" aria-label="Toggle wishlist">
          <svg viewBox="0 0 24 24" fill="${isWished(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7.5-4.6-10-9.2C.3 8.1 2 4.5 5.6 4c2-.3 3.8.7 5 2.3.9-1.6 2.9-2.6 4.9-2.3 3.6.5 5.3 4.1 3.6 7.8-2.5 4.6-10.1 9.2-10.1 9.2z"/></svg>
        </button>
      </div>

      <div class="accordion">
        <div class="accordion-item open">
          <button class="accordion-head" data-accordion>Product Details <span class="accordion-icon">+</span></button>
          <div class="accordion-body" style="max-height:220px">
            <div class="accordion-body-inner">
              <ul style="padding-left:18px; margin:0; list-style:disc;">
                ${product.details.map(d => `<li style="margin-bottom:6px;">${d}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
        <div class="accordion-item">
          <button class="accordion-head" data-accordion>Shipping Information <span class="accordion-icon">+</span></button>
          <div class="accordion-body">
            <div class="accordion-body-inner">
              Standard shipping in 4–7 business days, ₹199 flat rate, free on orders over ₹3,999. Express shipping available at checkout. Easy 14-day returns on unworn items with tags attached.
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // gallery thumbs
  document.querySelectorAll("[data-thumb]").forEach(thumb => {
    thumb.addEventListener("click", () => {
      activeImg = Number(thumb.getAttribute("data-thumb"));
      document.getElementById("pdMainImg").src = product.images[activeImg];
      document.querySelectorAll("[data-thumb]").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  // size select
  document.querySelectorAll("[data-size]").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedSize = btn.getAttribute("data-size");
      document.querySelectorAll("[data-size]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("sizeSelectedLabel").textContent = selectedSize;
    });
  });

  // qty stepper
  document.getElementById("qtyMinus").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    document.getElementById("qtyValue").textContent = qty;
  });
  document.getElementById("qtyPlus").addEventListener("click", () => {
    qty = Math.min(10, qty + 1);
    document.getElementById("qtyValue").textContent = qty;
  });

  // add to cart / buy now
  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(product.id, selectedSize, qty);
    showToast(`${product.name} added to cart.`);
  });
  document.getElementById("buyNowBtn").addEventListener("click", () => {
    addToCart(product.id, selectedSize, qty);
    window.location.href = "checkout.html";
  });

  // wishlist
  document.getElementById("pdWishBtn").addEventListener("click", () => {
    const wished = toggleWishlist(product.id);
    const btn = document.getElementById("pdWishBtn");
    btn.classList.toggle("active", wished);
    btn.querySelector("svg").setAttribute("fill", wished ? "currentColor" : "none");
    showToast(wished ? `${product.name} added to wishlist.` : `${product.name} removed from wishlist.`);
  });

  // accordion
  document.querySelectorAll("[data-accordion]").forEach(head => {
    head.addEventListener("click", () => {
      const item = head.closest(".accordion-item");
      const body = item.querySelector(".accordion-body");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".accordion-item").forEach(i => {
        i.classList.remove("open");
        i.querySelector(".accordion-body").style.maxHeight = null;
      });
      if (!isOpen){
        item.classList.add("open");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  // related products
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
  const fallback = related.length < 3 ? PRODUCTS.filter(p => p.id !== product.id && !related.includes(p)).slice(0, 3 - related.length) : [];
  document.getElementById("relatedGrid").innerHTML = [...related, ...fallback].map(renderProductCard).join("");
  bindWishButtons(document.getElementById("relatedGrid"));
  initReveal();
});
