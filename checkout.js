/* =========================================================
   YAKUZA — Checkout page
   ========================================================= */
const INDIAN_STATES = ["Delhi","Maharashtra","Karnataka","Tamil Nadu","West Bengal","Telangana","Gujarat","Uttar Pradesh","Rajasthan","Punjab","Haryana","Kerala"];

function renderCheckout(){
  const root = document.getElementById("checkoutRoot");
  const lines = cartLines();

  if (!lines.length){
    root.innerHTML = `
      <div class="cart-empty" style="grid-column:1/-1;">
        <p class="eyebrow">Nothing to check out</p>
        <h2 style="font-size:clamp(28px,5vw,44px); margin:14px 0;">Your bag is empty</h2>
        <p>Add something to your bag before checking out.</p>
        <a href="shop.html" class="btn btn-solid">Go to Shop</a>
      </div>
    `;
    return;
  }

  const subtotal = cartSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const total = subtotal + shipping;

  root.innerHTML = `
    <form id="checkoutForm" novalidate>
      <div class="form-section">
        <h3>Contact</h3>
        <div class="form-row">
          ${field("fullName","Full Name","text","Aman Sharma")}
          ${field("email","Email","email","you@email.com")}
        </div>
        <div class="form-row">
          ${field("phone","Phone","tel","98765 43210")}
        </div>
      </div>
      <div class="form-section">
        <h3>Shipping Address</h3>
        <div class="form-row">
          <div class="field" style="grid-column:1/-1;">
            <label for="address">Address</label>
            <input type="text" id="address" name="address" placeholder="House no., street, area">
            <div class="field-error"></div>
          </div>
        </div>
        <div class="form-row three">
          ${field("city","City","text","")}
          <div class="field">
            <label for="state">State</label>
            <select id="state" name="state">
              <option value="">Select state</option>
              ${INDIAN_STATES.map(s => `<option>${s}</option>`).join("")}
            </select>
            <div class="field-error"></div>
          </div>
          ${field("pin","PIN Code","text","")}
        </div>
      </div>
      <div class="form-section">
        <h3>Payment Method</h3>
        <div class="pay-options">
          <label class="pay-opt selected">
            <input type="radio" name="payment" value="cod" checked>
            <span>Cash on Delivery</span>
          </label>
          <label class="pay-opt">
            <input type="radio" name="payment" value="card">
            <span>Credit / Debit Card</span>
          </label>
          <label class="pay-opt">
            <input type="radio" name="payment" value="upi">
            <span>UPI</span>
          </label>
        </div>
      </div>
      <button type="submit" class="btn btn-solid btn-block" id="placeOrderBtn">Place Order — ${formatPrice(total)}</button>
    </form>
    <aside class="summary">
      <h3>Order Summary</h3>
      ${lines.map(l => `
        <div class="summary-mini-item">
          <img src="${l.product.images[0]}" alt="${l.product.name}">
          <div>
            <div class="summary-mini-name">${l.product.name}</div>
            <div class="summary-mini-meta">SIZE ${l.size} × ${l.qty}</div>
          </div>
          <div class="summary-mini-price">${formatPrice(l.lineTotal)}</div>
        </div>
      `).join("")}
      <div class="summary-row" style="margin-top:14px;"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? "FREE" : formatPrice(shipping)}</span></div>
      <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
    </aside>
  `;

  root.querySelectorAll(".pay-opt").forEach(opt => {
    opt.addEventListener("click", () => {
      root.querySelectorAll(".pay-opt").forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
    });
  });

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateCheckout()) placeOrder(total);
  });
}

function field(id, label, type, placeholder){
  return `
    <div class="field">
      <label for="${id}">${label}</label>
      <input type="${type}" id="${id}" name="${id}" placeholder="${placeholder}">
      <div class="field-error"></div>
    </div>
  `;
}

function setFieldError(id, message){
  const el = document.getElementById(id);
  if (!el) return true;
  const wrap = el.closest(".field");
  const err = wrap.querySelector(".field-error");
  if (message){
    wrap.classList.add("invalid");
    err.textContent = message;
    return false;
  }
  wrap.classList.remove("invalid");
  err.textContent = "";
  return true;
}

function validateCheckout(){
  let valid = true;
  const val = (id) => document.getElementById(id).value.trim();

  valid = setFieldError("fullName", val("fullName").length < 2 ? "Enter your full name." : "") && valid;
  valid = setFieldError("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email")) ? "" : "Enter a valid email address.") && valid;
  valid = setFieldError("phone", /^\d{10}$/.test(val("phone").replace(/\s/g,"")) ? "" : "Enter a valid 10-digit phone number.") && valid;
  valid = setFieldError("address", val("address").length < 5 ? "Enter your full address." : "") && valid;
  valid = setFieldError("city", val("city").length < 2 ? "Enter your city." : "") && valid;
  valid = setFieldError("state", val("state") ? "" : "Select your state.") && valid;
  valid = setFieldError("pin", /^\d{6}$/.test(val("pin")) ? "" : "Enter a valid 6-digit PIN code.") && valid;

  if (!valid){
    document.querySelector(".field.invalid")?.scrollIntoView({ behavior:"smooth", block:"center" });
  }
  return valid;
}

function placeOrder(total){
  const root = document.getElementById("checkoutRoot");
  const orderNumber = "YKZ-" + Math.floor(100000 + Math.random() * 900000);
  saveCart([]);
  root.innerHTML = `
    <div class="cart-empty" style="grid-column:1/-1;">
      <p class="eyebrow">Order Confirmed</p>
      <h2 style="font-size:clamp(28px,5vw,44px); margin:14px 0;">Thank you. Order placed.</h2>
      <p>Order <strong style="color:var(--off-white)">${orderNumber}</strong> for ${formatPrice(total)} has been placed. A confirmation will be sent to your email.</p>
      <a href="shop.html" class="btn btn-solid">Continue Shopping</a>
    </div>
  `;
  showToast("Order placed successfully.");
}

document.addEventListener("DOMContentLoaded", renderCheckout);
