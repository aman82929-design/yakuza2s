/* =========================================================
   YAKUZA — Cart page
   ========================================================= */
function renderCartPage(){
  const root = document.getElementById("cartRoot");
  const lines = cartLines();

  if (!lines.length){
    root.innerHTML = `
      <div class="cart-empty">
        <p class="eyebrow">Empty</p>
        <h2 style="font-size:clamp(28px,5vw,44px); margin:14px 0;">Your bag is empty</h2>
        <p>Looks like you haven't added anything to your bag yet.</p>
        <a href="shop.html" class="btn btn-solid">Continue Shopping</a>
      </div>
    `;
    return;
  }

  const subtotal = cartSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const total = subtotal + shipping;

  root.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">
        ${lines.map(l => `
          <div class="cart-item" data-line="${l.id}|${l.size}">
            <a href="product.html?id=${l.id}"><img src="${l.product.images[0]}" alt="${l.product.name}"></a>
            <div>
              <a href="product.html?id=${l.id}" class="cart-item-name">${l.product.name}</a>
              <div class="cart-item-meta">SIZE ${l.size} · ${formatPrice(l.product.price)} EACH</div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button data-qty-minus>−</button>
                  <span>${l.qty}</span>
                  <button data-qty-plus>+</button>
                </div>
                <button class="cart-item-remove" data-remove>Remove</button>
              </div>
            </div>
            <div class="cart-item-price">${formatPrice(l.lineTotal)}</div>
          </div>
        `).join("")}
        <a href="shop.html" class="continue-link">← Continue Shopping</a>
      </div>
      <aside class="summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? "FREE" : formatPrice(shipping)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
        <div class="summary-note">${shipping === 0 ? "You unlocked free shipping." : `Add ${formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.`}</div>
        <a href="checkout.html" class="btn btn-solid btn-block">Proceed to Checkout</a>
      </aside>
    </div>
  `;

  root.querySelectorAll("[data-line]").forEach(row => {
    const [id, size] = row.getAttribute("data-line").split("|");
    row.querySelector("[data-qty-plus]").addEventListener("click", () => {
      const line = getCart().find(i => i.id === id && i.size === size);
      setCartQty(id, size, (line?.qty || 0) + 1);
      renderCartPage();
    });
    row.querySelector("[data-qty-minus]").addEventListener("click", () => {
      const line = getCart().find(i => i.id === id && i.size === size);
      setCartQty(id, size, (line?.qty || 0) - 1);
      renderCartPage();
    });
    row.querySelector("[data-remove]").addEventListener("click", () => {
      const p = getProductById(id);
      removeFromCart(id, size);
      showToast(`${p.name} removed from cart.`);
      renderCartPage();
    });
  });
}

document.addEventListener("DOMContentLoaded", renderCartPage);
