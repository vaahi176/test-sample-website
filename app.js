/* global window, document, localStorage, MENU_SECTIONS */

(function () {
  const CART_STORAGE_KEY = "hotel_menu_card_cart_v1";

  const el = {
    sectionChips: document.getElementById("sectionChips"),
    itemsRoot: document.getElementById("itemsRoot"),
    searchInput: document.getElementById("searchInput"),
    searchMeta: document.getElementById("searchMeta"),
    cartPanel: document.getElementById("cartPanel"),
    cartItems: document.getElementById("cartItems"),
    cartTotal: document.getElementById("cartTotal"),
    cartSubtitle: document.getElementById("cartSubtitle"),
    cartCountPill: document.getElementById("cartCountPill"),
    toggleCartBtn: document.getElementById("toggleCartBtn"),
    clearBtn: document.getElementById("clearBtn"),
    printBtn: document.getElementById("printBtn"),
    toast: document.getElementById("toast")
  };

  const sections = Array.isArray(window.MENU_SECTIONS) ? window.MENU_SECTIONS : [];
  const catalogById = buildCatalogIndex(sections);

  const state = {
    activeSectionId: sections[0]?.id ?? "all",
    query: "",
    cart: loadCart()
  };

  function buildCatalogIndex(sectionsList) {
    const byId = new Map();
    for (const s of sectionsList) {
      for (const item of s.items || []) {
        byId.set(item.id, { ...item, sectionId: s.id, sectionName: s.name });
      }
    }
    return byId;
  }

  function formatINR(amount) {
    try {
      return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
        amount
      );
    } catch {
      return `₹${Math.round(amount)}`;
    }
  }

  function normalizeQuery(q) {
    return String(q || "")
      .trim()
      .toLowerCase();
  }

  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.add("isVisible");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => el.toast.classList.remove("isVisible"), 1100);
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return {};
      return parsed;
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // ignore
    }
  }

  function getCartLineIds() {
    return Object.keys(state.cart || {});
  }

  function getCartCount() {
    let n = 0;
    for (const id of getCartLineIds()) n += Number(state.cart[id]?.qty || 0);
    return n;
  }

  function getCartTotal() {
    let total = 0;
    for (const id of getCartLineIds()) {
      const qty = Number(state.cart[id]?.qty || 0);
      const item = catalogById.get(id);
      if (!item || qty <= 0) continue;
      total += qty * Number(item.price || 0);
    }
    return total;
  }

  function setCartQty(itemId, nextQty) {
    const qty = Math.max(0, Math.floor(Number(nextQty || 0)));
    if (qty <= 0) {
      delete state.cart[itemId];
    } else {
      state.cart[itemId] = { itemId, qty };
    }
    saveCart();
    renderCart();
    renderCatalog(); // update any per-item “Added” label
  }

  function addItem(itemId) {
    const current = Number(state.cart[itemId]?.qty || 0);
    setCartQty(itemId, current + 1);
    const item = catalogById.get(itemId);
    showToast(item ? `Added: ${item.name}` : "Added");
  }

  function clearCart() {
    state.cart = {};
    saveCart();
    renderCart();
    renderCatalog();
    showToast("Cleared menu card");
  }

  function renderChips() {
    if (!el.sectionChips) return;
    const chips = [];

    chips.push({ id: "all", name: "All" });
    for (const s of sections) chips.push({ id: s.id, name: s.name });

    el.sectionChips.innerHTML = chips
      .map(
        (c) => `
        <button type="button" class="chip ${c.id === state.activeSectionId ? "isActive" : ""}" data-chip="${
          c.id
        }">${escapeHtml(c.name)}</button>
      `
      )
      .join("");
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function getFilteredSections() {
    const q = normalizeQuery(state.query);
    const sectionFilter = state.activeSectionId;

    // If searching, show matches across all sections, regardless of chip selection.
    if (q) {
      const matches = [];
      for (const s of sections) {
        const items = (s.items || []).filter((it) => normalizeQuery(it.name).includes(q));
        if (items.length) matches.push({ ...s, items });
      }
      return { mode: "search", sections: matches, matchCount: matches.reduce((a, s) => a + s.items.length, 0) };
    }

    if (sectionFilter === "all") return { mode: "section", sections, matchCount: sections.reduce((a, s) => a + s.items.length, 0) };

    const found = sections.find((s) => s.id === sectionFilter);
    return {
      mode: "section",
      sections: found ? [found] : sections,
      matchCount: found ? (found.items || []).length : sections.reduce((a, s) => a + s.items.length, 0)
    };
  }

  function renderCatalog() {
    if (!el.itemsRoot) return;
    const filtered = getFilteredSections();

    if (el.searchMeta) {
      if (filtered.mode === "search") el.searchMeta.textContent = `${filtered.matchCount} result${filtered.matchCount === 1 ? "" : "s"}`;
      else el.searchMeta.textContent = "";
    }

    if (!filtered.sections.length) {
      el.itemsRoot.innerHTML = `<div class="emptyState">No items found. Try a different search.</div>`;
      return;
    }

    el.itemsRoot.innerHTML = filtered.sections
      .map((s) => {
        const count = (s.items || []).length;
        return `
          <div class="sectionBlock" data-section="${escapeHtml(s.id)}">
            <div class="sectionTitle">
              <div class="sectionTitle__name">${escapeHtml(s.name)}</div>
              <div class="sectionTitle__count">${count} item${count === 1 ? "" : "s"}</div>
            </div>
            <div class="grid">
              ${(s.items || [])
                .map((it) => {
                  const qty = Number(state.cart[it.id]?.qty || 0);
                  const badge = qty > 0 ? `<span class="tag">In card: <span class="price">${qty}</span></span>` : "";
                  const sectionTag =
                    filtered.mode === "search" ? `<span class="tag">${escapeHtml(s.name)}</span>` : "";
                  return `
                    <div class="card">
                      <div>
                        <div class="card__name">${escapeHtml(it.name)}</div>
                        <div class="card__meta">
                          ${sectionTag}
                          ${badge}
                          <span class="price">${escapeHtml(formatINR(it.price))}</span>
                        </div>
                      </div>
                      <div class="card__actions">
                        <button type="button" class="btn addBtn" data-add="${escapeHtml(it.id)}">Add</button>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderCart() {
    if (!el.cartItems) return;
    const lineIds = getCartLineIds()
      .filter((id) => catalogById.has(id))
      .sort((a, b) => (catalogById.get(a).sectionName + catalogById.get(a).name).localeCompare(catalogById.get(b).sectionName + catalogById.get(b).name));

    if (!lineIds.length) {
      el.cartItems.innerHTML = `<div class="emptyState">No items yet. Use the “Add” button from the menu.</div>`;
    } else {
      el.cartItems.innerHTML = lineIds
        .map((id) => {
          const item = catalogById.get(id);
          const qty = Number(state.cart[id]?.qty || 0);
          const subtotal = qty * Number(item.price || 0);
          return `
            <div class="line" data-line="${escapeHtml(id)}">
              <div class="lineTop">
                <div>
                  <div class="lineName">${escapeHtml(item.name)}</div>
                  <div class="lineSub">
                    <span class="tag">${escapeHtml(item.sectionName)}</span>
                    <span class="price">${escapeHtml(formatINR(item.price))}</span>
                  </div>
                </div>
                <div class="price">${escapeHtml(formatINR(subtotal))}</div>
              </div>
              <div class="qtyRow">
                <div class="qtyControls" aria-label="Quantity controls">
                  <button type="button" class="iconBtn" data-dec="${escapeHtml(id)}" aria-label="Decrease quantity">−</button>
                  <div class="qty" aria-label="Quantity">${qty}</div>
                  <button type="button" class="iconBtn" data-inc="${escapeHtml(id)}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="iconBtn removeBtn" data-remove="${escapeHtml(id)}" aria-label="Remove item">×</button>
              </div>
            </div>
          `;
        })
        .join("");
    }

    const total = getCartTotal();
    if (el.cartTotal) el.cartTotal.textContent = formatINR(total);

    const count = getCartCount();
    if (el.cartCountPill) el.cartCountPill.textContent = String(count);
    if (el.cartSubtitle) el.cartSubtitle.textContent = count ? `${count} item${count === 1 ? "" : "s"} selected` : "No items selected";
  }

  function toggleCart(open) {
    const isMobile = window.matchMedia && window.matchMedia("(max-width: 980px)").matches;
    if (!isMobile) return; // desktop always visible

    const shouldOpen = typeof open === "boolean" ? open : !el.cartPanel.classList.contains("isOpen");
    el.cartPanel.classList.toggle("isOpen", shouldOpen);
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;

      const chipId = t.getAttribute("data-chip");
      if (chipId) {
        state.activeSectionId = chipId;
        renderChips();
        renderCatalog();
        return;
      }

      const addId = t.getAttribute("data-add");
      if (addId) {
        addItem(addId);
        return;
      }

      const incId = t.getAttribute("data-inc");
      if (incId) {
        setCartQty(incId, Number(state.cart[incId]?.qty || 0) + 1);
        return;
      }

      const decId = t.getAttribute("data-dec");
      if (decId) {
        setCartQty(decId, Number(state.cart[decId]?.qty || 0) - 1);
        return;
      }

      const removeId = t.getAttribute("data-remove");
      if (removeId) {
        setCartQty(removeId, 0);
        showToast("Removed");
        return;
      }
    });

    if (el.searchInput) {
      el.searchInput.addEventListener("input", () => {
        state.query = el.searchInput.value || "";
        renderCatalog();
      });
    }

    if (el.toggleCartBtn) el.toggleCartBtn.addEventListener("click", () => toggleCart());
    if (el.clearBtn) el.clearBtn.addEventListener("click", clearCart);
    if (el.printBtn) el.printBtn.addEventListener("click", () => window.print());

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleCart(false);
    });

    window.addEventListener("resize", () => {
      const isMobile = window.matchMedia && window.matchMedia("(max-width: 980px)").matches;
      if (!isMobile) el.cartPanel.classList.remove("isOpen");
    });
  }

  function init() {
    renderChips();
    renderCatalog();
    renderCart();
    bindEvents();
  }

  init();
})();

