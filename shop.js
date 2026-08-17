/* =========================================================
   YAKUZA — Shop page: filter / sort / search
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("shopGrid");
  const resultCount = document.getElementById("resultCount");
  const noResults = document.getElementById("noResults");
  const categoryBox = document.getElementById("categoryFilters");
  const priceRange = document.getElementById("priceRange");
  const priceValue = document.getElementById("priceValue");
  const sortSelect = document.getElementById("sortSelect");
  const inlineSearch = document.getElementById("inlineSearch");
  const clearFilters = document.getElementById("clearFilters");
  const filtersPanel = document.getElementById("filters");
  const filtersOpenBtn = document.getElementById("filtersOpenBtn");
  const filtersClose = document.getElementById("filtersClose");

  const params = new URLSearchParams(window.location.search);

  const state = {
    categories: [],
    maxPrice: 5000,
    sort: params.get("sort") || "featured",
    query: ""
  };
  sortSelect.value = state.sort;

  // build category filter checkboxes with counts
  categoryBox.innerHTML = CATEGORIES.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <label class="filter-option">
        <input type="checkbox" value="${cat}" data-cat-check>
        <span>${cat}</span>
        <span class="count">${count}</span>
      </label>
    `;
  }).join("");

  function applyAndRender(){
    let list = [...PRODUCTS];

    if (state.categories.length){
      list = list.filter(p => state.categories.includes(p.category));
    }
    list = list.filter(p => p.price <= state.maxPrice);

    if (state.query){
      const q = state.query.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    switch(state.sort){
      case "newest": list = list.slice().reverse(); break;
      case "bestselling": list = list.slice().sort((a,b) => b.reviews - a.reviews); break;
      case "low": list = list.slice().sort((a,b) => a.price - b.price); break;
      case "high": list = list.slice().sort((a,b) => b.price - a.price); break;
      default: break; // featured = catalogue order
    }

    resultCount.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;

    if (!list.length){
      grid.innerHTML = "";
      noResults.style.display = "block";
      return;
    }
    noResults.style.display = "none";
    grid.innerHTML = list.map(renderProductCard).join("");
    bindWishButtons(grid);
    initReveal();
  }

  categoryBox.addEventListener("change", () => {
    state.categories = Array.from(categoryBox.querySelectorAll("[data-cat-check]:checked")).map(i => i.value);
    applyAndRender();
  });

  priceRange.addEventListener("input", () => {
    state.maxPrice = Number(priceRange.value);
    priceValue.textContent = formatPrice(state.maxPrice);
    applyAndRender();
  });

  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    applyAndRender();
  });

  let searchTimer;
  inlineSearch.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = inlineSearch.value.trim();
      applyAndRender();
    }, 150);
  });

  clearFilters.addEventListener("click", (e) => {
    e.preventDefault();
    state.categories = [];
    state.maxPrice = 5000;
    state.query = "";
    inlineSearch.value = "";
    priceRange.value = 5000;
    priceValue.textContent = formatPrice(5000);
    categoryBox.querySelectorAll("input").forEach(i => i.checked = false);
    applyAndRender();
  });

  filtersOpenBtn?.addEventListener("click", () => filtersPanel.classList.add("open"));
  filtersClose?.addEventListener("click", () => filtersPanel.classList.remove("open"));

  applyAndRender();
});
