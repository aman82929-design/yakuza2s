/* =========================================================
   YAKUZA — Contact form validation
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  function setError(id, message){
    const el = document.getElementById(id);
    const wrap = el.closest(".field");
    const err = wrap.querySelector(".field-error");
    if (message){ wrap.classList.add("invalid"); err.textContent = message; return false; }
    wrap.classList.remove("invalid"); err.textContent = ""; return true;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const message = document.getElementById("cMessage").value.trim();

    let valid = true;
    valid = setError("cName", name.length < 2 ? "Enter your name." : "") && valid;
    valid = setError("cEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address.") && valid;
    valid = setError("cMessage", message.length < 10 ? "Message must be at least 10 characters." : "") && valid;

    if (!valid) return;

    document.getElementById("contactSuccess").style.display = "block";
    showToast("Message sent to YAKUZA support.");
    form.reset();
  });
});
