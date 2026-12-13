/* ==========================================================================
   White-Label Restaurant POS — Locked Read-Only Web Preview
   ========================================================================== */

(() => {
  "use strict";

  const LOCKED_BRANDING = Object.freeze({
    restaurantName: "SAMPLE RESTAURANT (LIVE DEMO)",
    tagline: "Demo Preview Only — Contact +91 [YOUR NUMBER] for Full Offline POS",
    addressPhone: "Demo Preview Only — Contact +91 [YOUR NUMBER] for Full Offline POS",
    receiptFooter: "Thank you for visiting! Visit again",
    tableCount: 5,
  });

  const OWNER_PIN = "1234";
  const MAX_DEMO_BILLS = 10;
  const FULL_VERSION_MSG = "Available in the full offline Windows version.";
  const DEMO_LIMIT_MSG =
    "Demo limit reached (10 bills per session). Contact [Your Name] at +91 [YOUR NUMBER] for the full offline Windows app!";

  const DEFAULT_CATEGORIES = [
    "RICE",
    "NOODLES",
    "SOUP",
    "CHINESE",
    "TANDURI / KABAB",
    "MAIN COURSE",
    "STARTER",
    "DRINKS / EXTRAS",
  ];

  /**
   * Default demo menu.
   * halfPrice === null means single-price item (+ Add button).
   */
  const DEFAULT_MENU = [
    // RICE
    { id: "rice-1", category: "RICE", name: "CHICKEN FRY RICE", halfPrice: 100, fullPrice: 200 },
    { id: "rice-2", category: "RICE", name: "HONGKONG RICE", halfPrice: null, fullPrice: 180 },
    { id: "rice-3", category: "RICE", name: "KAPSA RICE", halfPrice: null, fullPrice: 1000 },
    { id: "rice-4", category: "RICE", name: "SINGAPURI RICE", halfPrice: 130, fullPrice: 210 },
    { id: "rice-5", category: "RICE", name: "SHEJWAN RICE", halfPrice: 120, fullPrice: 240 },
    { id: "rice-6", category: "RICE", name: "JIRA RICE", halfPrice: 70, fullPrice: 130 },
    { id: "rice-7", category: "RICE", name: "STEAM RICE", halfPrice: 60, fullPrice: 120 },
    { id: "rice-8", category: "RICE", name: "TRIPAL RICE", halfPrice: null, fullPrice: 250 },

    // NOODLES
    { id: "noodles-1", category: "NOODLES", name: "CHICKEN FRY NOODLES", halfPrice: 100, fullPrice: 200 },
    { id: "noodles-2", category: "NOODLES", name: "HONGKONG NOODLES", halfPrice: null, fullPrice: 300 },
    { id: "noodles-3", category: "NOODLES", name: "SINGAPURI NOODLES", halfPrice: 150, fullPrice: 300 },
    { id: "noodles-4", category: "NOODLES", name: "SHEJWAN NOODLES", halfPrice: 120, fullPrice: 240 },

    // SOUP
    { id: "soup-1", category: "SOUP", name: "CHICKEN MANCHAV SOUP", halfPrice: null, fullPrice: 110 },
    { id: "soup-2", category: "SOUP", name: "KILLAR SOUP", halfPrice: null, fullPrice: 110 },
    { id: "soup-3", category: "SOUP", name: "COUTANSAR SOUP", halfPrice: null, fullPrice: 110 },

    // CHINESE
    { id: "chinese-1", category: "CHINESE", name: "CHICKEN CHILLI", halfPrice: null, fullPrice: 180 },
    { id: "chinese-2", category: "CHINESE", name: "LOLIPOP GREVI", halfPrice: 120, fullPrice: 240 },
    { id: "chinese-3", category: "CHINESE", name: "LOLIPOP OIL FRY", halfPrice: 100, fullPrice: 200 },
    { id: "chinese-4", category: "CHINESE", name: "KRISPI", halfPrice: null, fullPrice: 200 },
    { id: "chinese-5", category: "CHINESE", name: "CHILLI GREVI", halfPrice: null, fullPrice: 240 },
    { id: "chinese-6", category: "CHINESE", name: "HADDI CHILLI", halfPrice: 150, fullPrice: 300 },

    // TANDURI / KABAB
    { id: "tanduri-1", category: "TANDURI / KABAB", name: "CHICKEN TANDURI", halfPrice: 180, fullPrice: 360 },
    { id: "tanduri-2", category: "TANDURI / KABAB", name: "AARBI TANDURI", halfPrice: 250, fullPrice: 500 },
    { id: "tanduri-3", category: "TANDURI / KABAB", name: "ALLFAM", halfPrice: 270, fullPrice: 500 },
    { id: "tanduri-4", category: "TANDURI / KABAB", name: "KABAB", halfPrice: 160, fullPrice: 320 },
    { id: "tanduri-5", category: "TANDURI / KABAB", name: "BANJARA KABAB", halfPrice: 180, fullPrice: 360 },
    { id: "tanduri-6", category: "TANDURI / KABAB", name: "BANJARA TANDURI", halfPrice: 200, fullPrice: 400 },
    { id: "tanduri-7", category: "TANDURI / KABAB", name: "PAHADI KABAB", halfPrice: 270, fullPrice: 500 },
    { id: "tanduri-8", category: "TANDURI / KABAB", name: "MALAI KABAB", halfPrice: 350, fullPrice: 700 },
    { id: "tanduri-9", category: "TANDURI / KABAB", name: "PAHADI TANDURI", halfPrice: 300, fullPrice: 500 },
    { id: "tanduri-10", category: "TANDURI / KABAB", name: "LIVER PETA GREVI", halfPrice: null, fullPrice: 200 },
    { id: "tanduri-11", category: "TANDURI / KABAB", name: "LIVER PETA OIL FRY", halfPrice: null, fullPrice: 150 },
    { id: "tanduri-12", category: "TANDURI / KABAB", name: "CHANA KOILWADA", halfPrice: null, fullPrice: 120 },
    { id: "tanduri-13", category: "TANDURI / KABAB", name: "CHICKEN PAKODA", halfPrice: 250, fullPrice: 500 },
    { id: "tanduri-14", category: "TANDURI / KABAB", name: "LIVER PETA MASALA", halfPrice: null, fullPrice: 180 },
    { id: "tanduri-15", category: "TANDURI / KABAB", name: "LIVER PETA TANDURI", halfPrice: null, fullPrice: 300 },

    // MAIN COURSE
    { id: "main-1", category: "MAIN COURSE", name: "CHICKEN HANDI", halfPrice: 400, fullPrice: 700 },
    { id: "main-2", category: "MAIN COURSE", name: "LAPETA", halfPrice: 400, fullPrice: 700 },
    { id: "main-3", category: "MAIN COURSE", name: "MURUMU MASALA", halfPrice: 400, fullPrice: 800 },
    { id: "main-4", category: "MAIN COURSE", name: "PATIALA", halfPrice: 400, fullPrice: 700 },
    { id: "main-5", category: "MAIN COURSE", name: "BUTTER CHICKEN", halfPrice: 350, fullPrice: 550 },
    { id: "main-6", category: "MAIN COURSE", name: "CHICKEN MASALA", halfPrice: 400, fullPrice: 700 },
    { id: "main-7", category: "MAIN COURSE", name: "CHICKEN SUKHA", halfPrice: 400, fullPrice: 700 },
    { id: "main-8", category: "MAIN COURSE", name: "CHICKEN GREVI", halfPrice: 400, fullPrice: 700 },
    { id: "main-9", category: "MAIN COURSE", name: "CHICKEN KOLHAPURI", halfPrice: 400, fullPrice: 700 },
    { id: "main-10", category: "MAIN COURSE", name: "MATKA DUM HANDI", halfPrice: 400, fullPrice: 700 },
    { id: "main-11", category: "MAIN COURSE", name: "AGARI HANDI", halfPrice: 400, fullPrice: 700 },
    { id: "main-12", category: "MAIN COURSE", name: "CHICKEN AFGHANI", halfPrice: 400, fullPrice: 700 },
    { id: "main-13", category: "MAIN COURSE", name: "CHICKEN MURGA MASALA", halfPrice: 400, fullPrice: 700 },
    { id: "main-14", category: "MAIN COURSE", name: "CHICKEN MARATHA", halfPrice: 400, fullPrice: 700 },
    { id: "main-15", category: "MAIN COURSE", name: "CHICKEN KADHAI", halfPrice: 400, fullPrice: 700 },
    { id: "main-16", category: "MAIN COURSE", name: "CHICKEN HAYDRABADI", halfPrice: 400, fullPrice: 700 },
    { id: "main-17", category: "MAIN COURSE", name: "CHICKEN NAVABI", halfPrice: 400, fullPrice: 700 },
    { id: "main-18", category: "MAIN COURSE", name: "EGG GREVI", halfPrice: 150, fullPrice: 300 },

    // STARTER
    { id: "starter-1", category: "STARTER", name: "DHABA CHILLI", halfPrice: 380, fullPrice: 670 },
    { id: "starter-2", category: "STARTER", name: "CHATPATA", halfPrice: 380, fullPrice: 700 },
    { id: "starter-3", category: "STARTER", name: "GOLDEN", halfPrice: 380, fullPrice: 700 },
    { id: "starter-4", category: "STARTER", name: "BARBECUE", halfPrice: 380, fullPrice: 700 },
    { id: "starter-5", category: "STARTER", name: "BHUNA DRY", halfPrice: 380, fullPrice: 700 },
    { id: "starter-6", category: "STARTER", name: "DOUBLE EKKA", halfPrice: 380, fullPrice: 700 },
    { id: "starter-7", category: "STARTER", name: "KASTURIK", halfPrice: 400, fullPrice: 750 },
    { id: "starter-8", category: "STARTER", name: "LEMON DRY", halfPrice: 380, fullPrice: 700 },
    { id: "starter-9", category: "STARTER", name: "BULLET SIZZLER", halfPrice: 380, fullPrice: 700 },
    { id: "starter-10", category: "STARTER", name: "LUKHNOW DRY", halfPrice: 380, fullPrice: 700 },
    { id: "starter-11", category: "STARTER", name: "DRY FRUIT", halfPrice: 400, fullPrice: 750 },
    { id: "starter-12", category: "STARTER", name: "BANJARA DRY", halfPrice: 380, fullPrice: 700 },
    { id: "starter-13", category: "STARTER", name: "ONION DRY", halfPrice: 380, fullPrice: 700 },
    { id: "starter-14", category: "STARTER", name: "ONION GARLIC DRY", halfPrice: 380, fullPrice: 700 },
    { id: "starter-15", category: "STARTER", name: "KALIMIRI", halfPrice: 400, fullPrice: 750 },
    { id: "starter-16", category: "STARTER", name: "ZIKKA SPECIAL", halfPrice: 380, fullPrice: 700 },
    { id: "starter-17", category: "STARTER", name: "AREBIC CIRAMIX", halfPrice: 380, fullPrice: 700 },
    { id: "starter-18", category: "STARTER", name: "CHICKEN CHEESE ROLL", halfPrice: 400, fullPrice: 800 },
    { id: "starter-19", category: "STARTER", name: "TAWA CHICKEN", halfPrice: 380, fullPrice: 700 },

    // DRINKS / EXTRAS
    { id: "extra-1", category: "DRINKS / EXTRAS", name: "Water Bottle", halfPrice: null, fullPrice: 20 },
    { id: "extra-2", category: "DRINKS / EXTRAS", name: "Cold Drink", halfPrice: null, fullPrice: 30 },
    { id: "extra-3", category: "DRINKS / EXTRAS", name: "Tanduri Roti", halfPrice: null, fullPrice: 20 },
    { id: "extra-4", category: "DRINKS / EXTRAS", name: "Butter Naan", halfPrice: null, fullPrice: 45 },
  ];

  // Ephemeral In-Memory Application State (no persistent storage)
  const state = {
    branding: { ...LOCKED_BRANDING },
    menu: [],
    orders: {},
    gstRate: 0,
    sales: [],
    billCounter: 0,
    selectedTableId: "table-1",
    selectedCategory: "ALL",
    searchQuery: "",
    adminCategoryFilter: "ALL",
    adminSearchQuery: "",
    salesDateFilter: getTodayIsoDate(),
    salesShowAllDates: false,
    activeView: "pos",
    ownerUnlocked: false,
    pendingProtectedView: null,
    confirmCallback: null,
    modalReceiptBill: null,
  };

  // DOM References
  const els = {};

  function cacheDom() {
    els.brandNameDisplay = document.getElementById("brand-name-display");
    els.brandTaglineDisplay = document.getElementById("brand-tagline-display");
    els.navTabs = document.querySelectorAll(".nav-tab");
    els.views = {
      pos: document.getElementById("view-pos"),
      "menu-admin": document.getElementById("view-menu-admin"),
      "sales-report": document.getElementById("view-sales-report"),
      "owner-settings": document.getElementById("view-owner-settings"),
    };
    els.ownerLockBtn = document.getElementById("owner-lock-btn");
    els.ownerStatusText = document.getElementById("owner-status-text");
    els.lockIcons = document.querySelectorAll("[data-lock-icon]");
    els.liveClock = document.getElementById("live-clock");

    // Status Badge
    els.dbStatusBadge = document.getElementById("db-status-badge");
    els.dbStatusText = document.getElementById("db-status-text");

    // POS
    els.tablesGrid = document.getElementById("tables-grid");
    els.menuSearch = document.getElementById("menu-search");
    els.clearSearchBtn = document.getElementById("clear-search-btn");
    els.menuCountBadge = document.getElementById("menu-count-badge");
    els.categoryTabs = document.getElementById("category-tabs");
    els.menuGrid = document.getElementById("menu-grid");

    // Active Bill
    els.activeTableName = document.getElementById("active-table-name");
    els.activeTableBadge = document.getElementById("active-table-badge");
    els.activeTableMeta = document.getElementById("active-table-meta");
    els.clearTableBtn = document.getElementById("clear-table-btn");
    els.orderItemsContainer = document.getElementById("order-items-container");
    els.billSubtotal = document.getElementById("bill-subtotal");
    els.gstRateInput = document.getElementById("gst-rate-input");
    els.billGstAmount = document.getElementById("bill-gst-amount");
    els.billGrandTotal = document.getElementById("bill-grand-total");
    els.previewReceiptBtn = document.getElementById("preview-receipt-btn");
    els.printCloseBtn = document.getElementById("print-close-btn");

    // Menu Admin
    els.addDishForm = document.getElementById("add-dish-form");
    els.newDishCategory = document.getElementById("new-dish-category");
    els.newDishName = document.getElementById("new-dish-name");
    els.newDishHalf = document.getElementById("new-dish-half");
    els.newDishFull = document.getElementById("new-dish-full");
    els.adminMenuSearch = document.getElementById("admin-menu-search");
    els.adminCategoryFilter = document.getElementById("admin-category-filter");
    els.adminMenuTbody = document.getElementById("admin-menu-tbody");
    els.exportMenuBtn = document.getElementById("export-menu-btn");
    els.importMenuInput = document.getElementById("import-menu-input");
    els.resetDefaultMenuBtn = document.getElementById("reset-default-menu-btn");

    // Sales Report
    els.salesDateFilter = document.getElementById("sales-date-filter");
    els.salesShowAllBtn = document.getElementById("sales-show-all-btn");
    els.salesTodayBtn = document.getElementById("sales-today-btn");
    els.exportCsvBtn = document.getElementById("export-csv-btn");
    els.downloadFullBackupBtn = document.getElementById("download-full-backup-btn");
    els.kpiBillCount = document.getElementById("kpi-bill-count");
    els.kpiTotalRevenue = document.getElementById("kpi-total-revenue");
    els.kpiSubtotal = document.getElementById("kpi-subtotal");
    els.kpiGstTotal = document.getElementById("kpi-gst-total");
    els.salesReportTbody = document.getElementById("sales-report-tbody");

    // Owner Settings
    els.brandingForm = document.getElementById("branding-form");
    els.brandInputName = document.getElementById("brand-input-name");
    els.brandInputTagline = document.getElementById("brand-input-tagline");
    els.brandInputAddress = document.getElementById("brand-input-address");
    els.brandInputFooter = document.getElementById("brand-input-footer");
    els.brandInputTableCount = document.getElementById("brand-input-table-count");
    els.resetDemoBtn = document.getElementById("reset-demo-btn");

    // Modals & Print
    els.pinModal = document.getElementById("pin-modal");
    els.pinForm = document.getElementById("pin-form");
    els.pinInput = document.getElementById("pin-input");
    els.pinError = document.getElementById("pin-error");

    els.receiptModal = document.getElementById("receipt-modal");
    els.receiptModalBody = document.getElementById("receipt-modal-body");

    els.confirmModal = document.getElementById("confirm-modal");
    els.confirmModalMessage = document.getElementById("confirm-modal-message");
    els.confirmModalOk = document.getElementById("confirm-modal-ok");

    els.toastContainer = document.getElementById("toast-container");
  }

  /* ========================================================================
     Utilities & Persistence
     ======================================================================== */

  function getTodayIsoDate() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function roundMoney(num) {
    return Math.round((Number(num) + Number.EPSILON) * 100) / 100;
  }

  function formatMoney(num) {
    const val = roundMoney(num);
    return `₹${val.toFixed(2)}`;
  }

  function formatMenuPrice(num) {
    const val = roundMoney(num);
    return Number.isInteger(val) ? `₹${val}` : `₹${val.toFixed(2)}`;
  }

  function formatDateTime(isoString) {
    const dt = new Date(isoString);
    return dt.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  }

  function cloneDefaultMenu() {
    return DEFAULT_MENU.map((item) => ({ ...item }));
  }

  function normalizeMenuItem(item, index = 0) {
    const full = Number(item.fullPrice);
    const hasHalf = item.halfPrice !== null && item.halfPrice !== "" && Number.isFinite(Number(item.halfPrice)) && Number(item.halfPrice) > 0;
    return {
      id: String(item.id || `dish-${Date.now()}-${index}`),
      category: String(item.category || "STARTER").trim().toUpperCase(),
      name: String(item.name || "Unnamed Dish").trim(),
      halfPrice: hasHalf ? roundMoney(Number(item.halfPrice)) : null,
      fullPrice: Number.isFinite(full) && full > 0 ? roundMoney(full) : 0,
    };
  }

  function getTables() {
    const count = LOCKED_BRANDING.tableCount;
    const list = [];
    for (let i = 1; i <= count; i += 1) {
      list.push({ id: `table-${i}`, name: `Table ${i}` });
    }
    list.push({ id: "takeaway", name: "Takeaway / Parcel" });
    return list;
  }

  function loadState() {
    state.branding = { ...LOCKED_BRANDING };
    state.menu = cloneDefaultMenu();

    const initializedOrders = {};
    getTables().forEach((tbl) => {
      initializedOrders[tbl.id] = [];
    });
    state.orders = initializedOrders;

    state.gstRate = 0;
    state.sales = [];
    state.billCounter = 0;
  }

  // Ephemeral session only: no localStorage or IndexedDB writes
  function saveOrders() {}
  function saveMenu() {}
  function saveGstRate() {}

  function updateDbStatusUi() {
    els.dbStatusBadge.classList.remove("connected");
    els.dbStatusBadge.classList.add("backup");
    els.dbStatusText.textContent = `Live Demo (Memory Only • ${state.sales.length}/${MAX_DEMO_BILLS} Bills)`;
    els.dbStatusBadge.title = "Session memory only — data resets when page refreshes";
  }

  function getCategories() {
    const set = new Set(DEFAULT_CATEGORIES);
    state.menu.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set);
  }

  function computeBillTotals(items, gstRate = state.gstRate) {
    const subtotal = roundMoney(
      items.reduce((sum, item) => sum + Number(item.unitPrice) * Number(item.qty), 0)
    );
    const gstAmount = roundMoney((subtotal * Number(gstRate)) / 100);
    const grandTotal = roundMoney(subtotal + gstAmount);
    const itemCount = items.reduce((sum, item) => sum + Number(item.qty), 0);
    return { subtotal, gstAmount, grandTotal, itemCount };
  }

  function showToast(message, type = "info", durationMs = 2800) {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, durationMs);
  }

  /* ========================================================================
     Clock & Navigation / Owner PIN Lock
     ======================================================================== */

  function updateClock() {
    const now = new Date();
    els.liveClock.textContent = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  }

  function updateOwnerLockUi() {
    if (state.ownerUnlocked) {
      els.ownerLockBtn.classList.remove("locked");
      els.ownerLockBtn.classList.add("unlocked");
      els.ownerStatusText.textContent = "Owner Unlocked (Lock)";
      els.lockIcons.forEach((icon) => {
        icon.textContent = "🔓";
      });
    } else {
      els.ownerLockBtn.classList.remove("unlocked");
      els.ownerLockBtn.classList.add("locked");
      els.ownerStatusText.textContent = "Owner Locked";
      els.lockIcons.forEach((icon) => {
        icon.textContent = "🔒";
      });
    }
  }

  function switchView(viewName) {
    const protectedViews = ["menu-admin", "sales-report", "owner-settings"];
    if (protectedViews.includes(viewName) && !state.ownerUnlocked) {
      state.pendingProtectedView = viewName;
      openPinModal();
      return;
    }

    state.activeView = viewName;
    els.navTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.view === viewName);
    });
    Object.entries(els.views).forEach(([key, el]) => {
      el.classList.toggle("active", key === viewName);
    });

    if (viewName === "menu-admin") {
      renderMenuAdmin();
    } else if (viewName === "sales-report") {
      renderSalesReport();
    } else if (viewName === "owner-settings") {
      renderOwnerSettings();
    }
  }

  function openPinModal() {
    els.pinInput.value = "";
    els.pinError.classList.add("hidden");
    els.pinModal.classList.remove("hidden");
    setTimeout(() => els.pinInput.focus(), 40);
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add("hidden");
    if (modalId === "pin-modal") {
      state.pendingProtectedView = null;
    }
    if (modalId === "confirm-modal") {
      state.confirmCallback = null;
    }
  }

  function openConfirmModal(message, onConfirm) {
    els.confirmModalMessage.textContent = message;
    state.confirmCallback = onConfirm;
    els.confirmModal.classList.remove("hidden");
  }

  /* ========================================================================
     POS Rendering: Tables, Categories, Menu Grid, Order Panel
     ======================================================================== */

  function renderTables() {
    const tables = getTables();
    els.tablesGrid.innerHTML = tables.map((tbl) => {
      const items = state.orders[tbl.id] || [];
      const { grandTotal, itemCount } = computeBillTotals(items);
      const isOccupied = items.length > 0;
      const isSelected = state.selectedTableId === tbl.id;

      return `
        <button
          type="button"
          class="table-card ${isOccupied ? "occupied" : ""} ${isSelected ? "selected" : ""}"
          data-table-id="${escapeHtml(tbl.id)}"
          role="tab"
          aria-selected="${isSelected}"
        >
          <div class="table-card-top">
            <span class="table-card-name">${escapeHtml(tbl.name)}</span>
            <span class="table-status-dot" aria-hidden="true"></span>
          </div>
          <div class="table-card-bottom">
            <span class="table-card-total">${isOccupied ? formatMenuPrice(grandTotal) : "₹0"}</span>
            <span class="table-card-count">${isOccupied ? `${itemCount} item${itemCount > 1 ? "s" : ""}` : "Available"}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  function renderCategoryTabs() {
    const categories = ["ALL", ...getCategories()];
    if (!categories.includes(state.selectedCategory)) {
      state.selectedCategory = "ALL";
    }

    els.categoryTabs.innerHTML = categories
      .map(
        (cat) => `
          <button
            type="button"
            class="category-tab ${state.selectedCategory === cat ? "active" : ""}"
            data-category="${escapeHtml(cat)}"
            role="tab"
            aria-selected="${state.selectedCategory === cat}"
          >
            ${escapeHtml(cat)}
          </button>
        `
      )
      .join("");
  }

  function getFilteredMenu() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.menu.filter((item) => {
      const matchesCat = state.selectedCategory === "ALL" || item.category === state.selectedCategory;
      const matchesQuery =
        !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }

  function renderMenuGrid() {
    const items = getFilteredMenu();
    els.menuCountBadge.textContent = `${items.length} dish${items.length === 1 ? "" : "es"}`;

    if (items.length === 0) {
      els.menuGrid.innerHTML = `
        <div class="empty-menu-state">
          <p>No dishes match your search or selected category.</p>
        </div>
      `;
      return;
    }

    els.menuGrid.innerHTML = items
      .map((dish) => {
        const hasDual = dish.halfPrice !== null && dish.fullPrice !== null;
        const buttonsHtml = hasDual
          ? `
            <button
              type="button"
              class="btn-dish btn-half"
              data-add-dish="${escapeHtml(dish.id)}"
              data-variant="Half"
            >
              <span>Half</span>
              <span class="price-tag">${formatMenuPrice(dish.halfPrice)}</span>
            </button>
            <button
              type="button"
              class="btn-dish btn-full"
              data-add-dish="${escapeHtml(dish.id)}"
              data-variant="Full"
            >
              <span>Full</span>
              <span class="price-tag">${formatMenuPrice(dish.fullPrice)}</span>
            </button>
          `
          : `
            <button
              type="button"
              class="btn-dish btn-single"
              data-add-dish="${escapeHtml(dish.id)}"
              data-variant="Regular"
            >
              <span>+ Add</span>
              <span class="price-tag">${formatMenuPrice(dish.fullPrice)}</span>
            </button>
          `;

        return `
          <article class="dish-card">
            <div class="dish-card-info">
              <span class="dish-category-tag">${escapeHtml(dish.category)}</span>
              <h3 class="dish-name">${escapeHtml(dish.name)}</h3>
            </div>
            <div class="dish-actions">
              ${buttonsHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderActiveOrder() {
    const tables = getTables();
    const tableObj = tables.find((t) => t.id === state.selectedTableId) || tables[0];
    const items = state.orders[tableObj.id] || [];
    const { subtotal, gstAmount, grandTotal, itemCount } = computeBillTotals(items);
    const hasItems = items.length > 0;

    els.activeTableName.textContent = tableObj.name;
    els.activeTableBadge.textContent = hasItems ? "Occupied" : "Available";
    els.activeTableBadge.className = `table-badge ${hasItems ? "occupied" : "available"}`;
    els.activeTableMeta.textContent = hasItems
      ? `${itemCount} item${itemCount > 1 ? "s" : ""} in current order`
      : "No active items";

    els.clearTableBtn.disabled = !hasItems;
    els.previewReceiptBtn.disabled = !hasItems;
    els.printCloseBtn.disabled = !hasItems;

    if (!hasItems) {
      els.orderItemsContainer.innerHTML = `
        <div class="order-empty">
          <div class="order-empty-icon" aria-hidden="true">🍽️</div>
          <p>Tap dishes from the menu to add to <strong>${escapeHtml(tableObj.name)}</strong>.</p>
        </div>
      `;
    } else {
      els.orderItemsContainer.innerHTML = items
        .map((item) => {
          const lineTotal = roundMoney(item.unitPrice * item.qty);
          const variantLabel = item.variant === "Regular" ? "Single" : item.variant;
          return `
            <div class="order-item-row">
              <div class="order-item-info">
                <div class="order-item-name">${escapeHtml(item.name)}</div>
                <div class="order-item-sub">
                  <span class="variant-pill">${escapeHtml(variantLabel)}</span>
                  <span>@ ${formatMenuPrice(item.unitPrice)}</span>
                </div>
              </div>
              <div class="qty-controls">
                <button
                  type="button"
                  class="qty-btn"
                  data-qty-action="dec"
                  data-item-key="${escapeHtml(item.key)}"
                  aria-label="Decrease quantity"
                >−</button>
                <span class="qty-value">${item.qty}</span>
                <button
                  type="button"
                  class="qty-btn"
                  data-qty-action="inc"
                  data-item-key="${escapeHtml(item.key)}"
                  aria-label="Increase quantity"
                >+</button>
              </div>
              <div class="order-item-total">${formatMenuPrice(lineTotal)}</div>
            </div>
          `;
        })
        .join("");
    }

    els.gstRateInput.value = state.gstRate;
    els.billSubtotal.textContent = formatMoney(subtotal);
    els.billGstAmount.textContent = formatMoney(gstAmount);
    els.billGrandTotal.textContent = formatMoney(grandTotal);
  }

  /* ========================================================================
     POS Order Operations (with Price Locking)
     ======================================================================== */

  function addDishToActiveTable(dishId, variant) {
    const dish = state.menu.find((d) => d.id === dishId);
    if (!dish) return;

    const lockedPrice = variant === "Half" ? dish.halfPrice : dish.fullPrice;
    if (lockedPrice === null || !Number.isFinite(Number(lockedPrice))) return;

    // Key includes lockedPrice so future menu price changes never alter existing locked lines
    const lineKey = `${dish.id}__${variant}__${lockedPrice}`;
    const tableOrder = state.orders[state.selectedTableId];
    const existing = tableOrder.find((item) => item.key === lineKey);

    if (existing) {
      existing.qty += 1;
    } else {
      tableOrder.push({
        key: lineKey,
        dishId: dish.id,
        name: dish.name,
        variant,
        unitPrice: roundMoney(lockedPrice),
        qty: 1,
      });
    }

    saveOrders();
    renderTables();
    renderActiveOrder();
  }

  function updateOrderItemQty(itemKey, delta) {
    const tableOrder = state.orders[state.selectedTableId];
    const index = tableOrder.findIndex((item) => item.key === itemKey);
    if (index === -1) return;

    tableOrder[index].qty += delta;
    if (tableOrder[index].qty <= 0) {
      tableOrder.splice(index, 1);
    }

    saveOrders();
    renderTables();
    renderActiveOrder();
  }

  function clearActiveTableOrder() {
    const tables = getTables();
    const tableObj = tables.find((t) => t.id === state.selectedTableId) || tables[0];
    const tableOrder = state.orders[tableObj.id] || [];
    if (tableOrder.length === 0) return;

    openConfirmModal(`Clear all items from ${tableObj.name}?`, () => {
      state.orders[tableObj.id] = [];
      saveOrders();
      renderTables();
      renderActiveOrder();
      showToast(`${tableObj.name} cleared.`);
    });
  }

  /* ========================================================================
     Receipt Building, Printing & Closing Bill
     ======================================================================== */

  function buildBillSnapshot(tableObj, items, billNo, createdAtIso, gstRate) {
    const { subtotal, gstAmount, grandTotal } = computeBillTotals(items, gstRate);
    return {
      billNo,
      createdAt: createdAtIso,
      dateKey: createdAtIso.slice(0, 10),
      tableId: tableObj.id,
      tableName: tableObj.name,
      items: items.map((item) => ({
        name: item.name,
        variant: item.variant,
        unitPrice: item.unitPrice,
        qty: item.qty,
        lineTotal: roundMoney(item.unitPrice * item.qty),
      })),
      subtotal,
      gstRate: Number(gstRate),
      gstAmount,
      grandTotal,
    };
  }

  function buildReceiptHtml(bill) {
    const rowsHtml = bill.items
      .map((item) => {
        const suffix = item.variant === "Regular" ? "" : ` (${item.variant})`;
        return `
          <tr>
            <td>${escapeHtml(item.name)}${escapeHtml(suffix)}</td>
            <td class="qty">${item.qty}</td>
            <td class="num">${Number(item.unitPrice).toFixed(0)}</td>
            <td class="num">${Number(item.lineTotal).toFixed(2)}</td>
          </tr>
        `;
      })
      .join("");

    const gstHtml =
      bill.gstRate > 0
        ? `
          <div class="receipt-summary-row">
            <span>GST (${bill.gstRate}%)</span>
            <span>${formatMoney(bill.gstAmount)}</span>
          </div>
        `
        : "";

    return `
      <div class="thermal-receipt">
        <div class="receipt-demo-watermark">*** DEMO PREVIEW - NOT VALID FOR BILLING ***</div>
        <div class="receipt-center">
          <p class="receipt-title">${escapeHtml(LOCKED_BRANDING.restaurantName)}</p>
          <p class="receipt-tagline">${escapeHtml(LOCKED_BRANDING.tagline)}</p>
        </div>
        <hr class="receipt-divider" />
        <div class="receipt-meta-row">
          <span>Bill: <strong>${escapeHtml(bill.billNo)}</strong></span>
          <span>${escapeHtml(bill.tableName)}</span>
        </div>
        <div class="receipt-meta-row">
          <span>Date: ${escapeHtml(formatDateTime(bill.createdAt))}</span>
        </div>
        <hr class="receipt-divider" />
        <table class="receipt-items-table">
          <thead>
            <tr>
              <th>Item</th>
              <th class="qty">Qty</th>
              <th class="num">Rate</th>
              <th class="num">Amt</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
        <hr class="receipt-divider" />
        <div class="receipt-summary-row">
          <span>Subtotal</span>
          <span>${formatMoney(bill.subtotal)}</span>
        </div>
        ${gstHtml}
        <div class="receipt-grand-total">
          <span>TOTAL</span>
          <span>${formatMoney(bill.grandTotal)}</span>
        </div>
        <hr class="receipt-divider" />
        <div class="receipt-footer">${escapeHtml(LOCKED_BRANDING.receiptFooter)}</div>
        <div class="receipt-demo-watermark">*** DEMO PREVIEW - NOT VALID FOR BILLING ***</div>
      </div>
    `;
  }

  function openReceiptPreviewModal(bill) {
    state.modalReceiptBill = bill;
    els.receiptModalBody.innerHTML = buildReceiptHtml(bill);
    els.receiptModal.classList.remove("hidden");
  }

  function previewCurrentOrderReceipt() {
    const tables = getTables();
    const tableObj = tables.find((t) => t.id === state.selectedTableId) || tables[0];
    const items = state.orders[tableObj.id] || [];
    if (items.length === 0) return;

    const now = new Date();
    const previewBill = buildBillSnapshot(
      tableObj,
      items,
      "PREVIEW",
      now.toISOString(),
      state.gstRate
    );
    openReceiptPreviewModal(previewBill);
  }

  function printAndCloseCurrentBill() {
    const tables = getTables();
    const tableObj = tables.find((t) => t.id === state.selectedTableId) || tables[0];
    const items = state.orders[tableObj.id] || [];
    if (items.length === 0) return;

    if (state.sales.length >= MAX_DEMO_BILLS) {
      showToast(DEMO_LIMIT_MSG, "error", 6000);
      return;
    }

    state.billCounter += 1;

    const billNo = `DEMO-${String(state.billCounter).padStart(4, "0")}`;
    const nowIso = new Date().toISOString();
    const completedBill = buildBillSnapshot(tableObj, items, billNo, nowIso, state.gstRate);

    state.sales.unshift(completedBill);
    state.orders[tableObj.id] = [];

    updateDbStatusUi();
    renderTables();
    renderActiveOrder();
    if (state.activeView === "sales-report") {
      renderSalesReport();
    }

    showToast(
      `Demo bill ${billNo} previewed (${state.sales.length}/${MAX_DEMO_BILLS} session bills used).`,
      "success",
      3600
    );
    openReceiptPreviewModal(completedBill);
  }

  /* ========================================================================
     Manage Menu & Prices (PIN Protected)
     ======================================================================== */

  function populateCategorySelects() {
    const categories = getCategories();
    const currentNewCat = els.newDishCategory.value;
    els.newDishCategory.innerHTML = categories
      .map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`)
      .join("");
    if (currentNewCat && categories.includes(currentNewCat)) {
      els.newDishCategory.value = currentNewCat;
    }

    const currentFilter = els.adminCategoryFilter.value || "ALL";
    els.adminCategoryFilter.innerHTML =
      `<option value="ALL">All Categories</option>` +
      categories
        .map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`)
        .join("");
    els.adminCategoryFilter.value = categories.includes(currentFilter) ? currentFilter : "ALL";
  }

  function renderMenuAdmin() {
    populateCategorySelects();
    const q = state.adminSearchQuery.trim().toLowerCase();
    const catFilter = state.adminCategoryFilter;

    const filtered = state.menu.filter((dish) => {
      const catOk = catFilter === "ALL" || dish.category === catFilter;
      const qOk = !q || dish.name.toLowerCase().includes(q) || dish.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (filtered.length === 0) {
      els.adminMenuTbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding: 24px; color: #64748b;">
            No dishes found.
          </td>
        </tr>
      `;
      return;
    }

    els.adminMenuTbody.innerHTML = filtered
      .map((dish) => {
        const isDual = dish.halfPrice !== null;
        return `
          <tr data-dish-row="${escapeHtml(dish.id)}">
            <td>
              <input
                type="text"
                class="inline-input"
                data-field="category"
                value="${escapeHtml(dish.category)}"
                aria-label="Category"
              />
            </td>
            <td>
              <input
                type="text"
                class="inline-input"
                data-field="name"
                value="${escapeHtml(dish.name)}"
                aria-label="Dish name"
              />
            </td>
            <td>
              <input
                type="number"
                min="0"
                step="1"
                class="inline-input inline-price-input"
                data-field="halfPrice"
                value="${dish.halfPrice !== null ? dish.halfPrice : ""}"
                placeholder="—"
                aria-label="Half price"
              />
            </td>
            <td>
              <input
                type="number"
                min="1"
                step="1"
                class="inline-input inline-price-input"
                data-field="fullPrice"
                value="${dish.fullPrice}"
                aria-label="Full or single price"
              />
            </td>
            <td>
              <span class="mode-pill ${isDual ? "dual" : "single"}">
                ${isDual ? "Half / Full" : "+ Add (Single)"}
              </span>
            </td>
            <td>
              <div class="row-actions">
                <button type="button" class="btn btn-primary btn-sm" data-admin-action="save" data-dish-id="${escapeHtml(dish.id)}">
                  Save
                </button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-admin-action="delete" data-dish-id="${escapeHtml(dish.id)}">
                  Delete
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function handleSaveDishRow(dishId) {
    const row = els.adminMenuTbody.querySelector(`tr[data-dish-row="${CSS.escape(dishId)}"]`);
    if (!row) return;

    const category = row.querySelector('[data-field="category"]').value.trim().toUpperCase();
    const name = row.querySelector('[data-field="name"]').value.trim();
    const halfRaw = row.querySelector('[data-field="halfPrice"]').value.trim();
    const fullRaw = row.querySelector('[data-field="fullPrice"]').value.trim();

    const fullPrice = Number(fullRaw);
    const halfPrice = halfRaw === "" ? null : Number(halfRaw);

    if (!category || !name) {
      showToast("Category and Dish Name are required.", "error");
      return;
    }
    if (!Number.isFinite(fullPrice) || fullPrice <= 0) {
      showToast("Full / Single price must be greater than 0.", "error");
      return;
    }
    if (halfPrice !== null && (!Number.isFinite(halfPrice) || halfPrice <= 0)) {
      showToast("Half price must be blank or greater than 0.", "error");
      return;
    }

    const dish = state.menu.find((d) => d.id === dishId);
    if (!dish) return;

    dish.category = category;
    dish.name = name;
    dish.halfPrice = halfPrice === null ? null : roundMoney(halfPrice);
    dish.fullPrice = roundMoney(fullPrice);

    saveMenu();
    renderCategoryTabs();
    renderMenuGrid();
    renderMenuAdmin();
    showToast(`Saved "${name}".`, "success");
  }

  function handleDeleteDish(dishId) {
    const dish = state.menu.find((d) => d.id === dishId);
    if (!dish) return;

    openConfirmModal(`Delete "${dish.name}" from the menu?`, () => {
      state.menu = state.menu.filter((d) => d.id !== dishId);
      saveMenu();
      renderCategoryTabs();
      renderMenuGrid();
      renderMenuAdmin();
      showToast(`Deleted "${dish.name}".`);
    });
  }

  function handleAddNewDish(event) {
    event.preventDefault();
    const category = els.newDishCategory.value.trim().toUpperCase();
    const name = els.newDishName.value.trim();
    const halfRaw = els.newDishHalf.value.trim();
    const fullRaw = els.newDishFull.value.trim();

    const fullPrice = Number(fullRaw);
    const halfPrice = halfRaw === "" ? null : Number(halfRaw);

    if (!category || !name) {
      showToast("Please enter category and dish name.", "error");
      return;
    }
    if (!Number.isFinite(fullPrice) || fullPrice <= 0) {
      showToast("Full / Single price must be greater than 0.", "error");
      return;
    }
    if (halfPrice !== null && (!Number.isFinite(halfPrice) || halfPrice <= 0)) {
      showToast("Half price must be blank or greater than 0.", "error");
      return;
    }

    const newDish = {
      id: `dish-${Date.now()}`,
      category,
      name,
      halfPrice: halfPrice === null ? null : roundMoney(halfPrice),
      fullPrice: roundMoney(fullPrice),
    };

    state.menu.push(newDish);
    saveMenu();
    els.addDishForm.reset();
    els.newDishCategory.value = category;

    renderCategoryTabs();
    renderMenuGrid();
    renderMenuAdmin();
    showToast(`Added "${name}" to ${category}.`, "success");
  }

  function exportMenuBackup() {
    const payload = {
      restaurant: state.branding.restaurantName,
      exportedAt: new Date().toISOString(),
      menu: state.menu,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pos-demo-menu-${getTodayIsoDate()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Menu JSON backup downloaded.", "success");
  }

  function importMenuBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const items = Array.isArray(parsed) ? parsed : parsed.menu;
        if (!Array.isArray(items) || items.length === 0) {
          showToast("Invalid menu JSON format.", "error");
          return;
        }
        const normalized = items
          .map((item, idx) => normalizeMenuItem(item, idx))
          .filter((item) => item.name && item.fullPrice > 0);

        if (normalized.length === 0) {
          showToast("No valid menu items found in JSON file.", "error");
          return;
        }

        state.menu = normalized;
        saveMenu();
        renderCategoryTabs();
        renderMenuGrid();
        renderMenuAdmin();
        showToast(`Imported ${normalized.length} dishes successfully.`, "success");
      } catch {
        showToast("Could not parse JSON backup file.", "error");
      } finally {
        els.importMenuInput.value = "";
      }
    };
    reader.readAsText(file);
  }

  function resetToDefaultMenu() {
    openConfirmModal("Restore the default demo menu? Custom dishes and price edits will be replaced.", () => {
      state.menu = cloneDefaultMenu();
      saveMenu();
      renderCategoryTabs();
      renderMenuGrid();
      renderMenuAdmin();
      showToast("Default menu restored.", "success");
    });
  }

  /* ========================================================================
     Daily Sales Report & CSV/Excel Export (PIN Protected)
     ======================================================================== */

  function getFilteredSales() {
    if (state.salesShowAllDates || !state.salesDateFilter) {
      return state.sales;
    }
    return state.sales.filter((bill) => bill.dateKey === state.salesDateFilter);
  }

  function renderSalesReport() {
    els.salesDateFilter.value = state.salesShowAllDates ? "" : state.salesDateFilter;
    const bills = getFilteredSales();

    const totalRevenue = roundMoney(bills.reduce((s, b) => s + Number(b.grandTotal), 0));
    const totalSubtotal = roundMoney(bills.reduce((s, b) => s + Number(b.subtotal), 0));
    const totalGst = roundMoney(bills.reduce((s, b) => s + Number(b.gstAmount), 0));

    els.kpiBillCount.textContent = String(bills.length);
    els.kpiTotalRevenue.textContent = formatMoney(totalRevenue);
    els.kpiSubtotal.textContent = formatMoney(totalSubtotal);
    els.kpiGstTotal.textContent = formatMoney(totalGst);

    if (bills.length === 0) {
      els.salesReportTbody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align:center; padding: 28px; color: #64748b;">
            No completed bills found for the selected period.
          </td>
        </tr>
      `;
      return;
    }

    els.salesReportTbody.innerHTML = bills
      .map((bill) => {
        const itemsSummary = bill.items
          .map((it) => {
            const v = it.variant === "Regular" ? "" : ` (${it.variant})`;
            return `${it.qty}x ${it.name}${v}`;
          })
          .join(", ");

        return `
          <tr>
            <td><strong>${escapeHtml(bill.billNo)}</strong></td>
            <td>${escapeHtml(formatDateTime(bill.createdAt))}</td>
            <td>${escapeHtml(bill.tableName)}</td>
            <td style="max-width: 320px;">${escapeHtml(itemsSummary)}</td>
            <td>${formatMoney(bill.subtotal)}</td>
            <td>${formatMoney(bill.gstAmount)} (${bill.gstRate}%)</td>
            <td><strong>${formatMoney(bill.grandTotal)}</strong></td>
            <td>
              <div class="row-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-sales-action="preview" data-bill-no="${escapeHtml(bill.billNo)}">
                  View Receipt
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function exportSalesCsv() {
    showToast(FULL_VERSION_MSG, "error");
  }

  function downloadFullBackupJson() {
    showToast(FULL_VERSION_MSG, "error");
  }

  /* ========================================================================
     Owner Settings: Locked Branding & Session Reset
     ======================================================================== */

  function applyBrandingUi() {
    if (els.brandNameDisplay) {
      els.brandNameDisplay.textContent = LOCKED_BRANDING.restaurantName;
    }
    if (els.brandTaglineDisplay) {
      els.brandTaglineDisplay.textContent = LOCKED_BRANDING.tagline;
    }
    document.title = `${LOCKED_BRANDING.restaurantName} — POS Billing Preview`;
  }

  function renderOwnerSettings() {
    els.brandInputName.value = LOCKED_BRANDING.restaurantName;
    els.brandInputTagline.value = LOCKED_BRANDING.tagline;
    els.brandInputAddress.value = LOCKED_BRANDING.addressPhone;
    els.brandInputFooter.value = LOCKED_BRANDING.receiptFooter;
    els.brandInputTableCount.value = LOCKED_BRANDING.tableCount;
  }

  function handleSaveBranding(event) {
    event.preventDefault();
    showToast(FULL_VERSION_MSG, "error");
  }

  function resetDemoSalesAndTables() {
    const clearedOrders = {};
    getTables().forEach((tbl) => {
      clearedOrders[tbl.id] = [];
    });
    state.orders = clearedOrders;
    state.sales = [];
    state.billCounter = 0;

    updateDbStatusUi();
    renderTables();
    renderActiveOrder();
    renderSalesReport();
    showToast("Demo session reset: active tables, sales history, and bill counter cleared to 0.", "success");
  }

  /* ========================================================================
     Event Binding
     ======================================================================== */

  function bindEvents() {
    // Top navigation
    els.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    els.ownerLockBtn.addEventListener("click", () => {
      if (state.ownerUnlocked) {
        state.ownerUnlocked = false;
        updateOwnerLockUi();
        if (state.activeView !== "pos") {
          switchView("pos");
        }
        showToast("Owner controls locked.");
      } else {
        state.pendingProtectedView = null;
        openPinModal();
      }
    });

    // PIN Modal
    els.pinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (els.pinInput.value.trim() === OWNER_PIN) {
        state.ownerUnlocked = true;
        updateOwnerLockUi();
        const nextView = state.pendingProtectedView;
        closeModal("pin-modal");
        showToast("Owner access unlocked.", "success");
        if (nextView) {
          switchView(nextView);
        }
      } else {
        els.pinError.classList.remove("hidden");
        els.pinInput.select();
      }
    });

    // Modal close handlers
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.dataset.closeModal));
    });

    els.confirmModalOk.addEventListener("click", () => {
      const cb = state.confirmCallback;
      closeModal("confirm-modal");
      if (typeof cb === "function") cb();
    });

    // Table selection
    els.tablesGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-table-id]");
      if (!btn) return;
      state.selectedTableId = btn.dataset.tableId;
      renderTables();
      renderActiveOrder();
    });

    // Category tabs
    els.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.selectedCategory = btn.dataset.category;
      renderCategoryTabs();
      renderMenuGrid();
    });

    // Search
    els.menuSearch.addEventListener("input", () => {
      state.searchQuery = els.menuSearch.value;
      els.clearSearchBtn.classList.toggle("hidden", state.searchQuery.length === 0);
      renderMenuGrid();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.menuSearch.value = "";
      els.clearSearchBtn.classList.add("hidden");
      renderMenuGrid();
      els.menuSearch.focus();
    });

    // Dish Add buttons
    els.menuGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-dish]");
      if (!btn) return;
      addDishToActiveTable(btn.dataset.addDish, btn.dataset.variant);
    });

    // Order quantity controls
    els.orderItemsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty-action]");
      if (!btn) return;
      const delta = btn.dataset.qtyAction === "inc" ? 1 : -1;
      updateOrderItemQty(btn.dataset.itemKey, delta);
    });

    // Clear Table
    els.clearTableBtn.addEventListener("click", clearActiveTableOrder);

    // Editable GST %
    els.gstRateInput.addEventListener("input", () => {
      const val = parseFloat(els.gstRateInput.value);
      if (Number.isFinite(val) && val >= 0 && val <= 100) {
        state.gstRate = val;
      } else if (els.gstRateInput.value === "") {
        state.gstRate = 0;
      }
      saveGstRate();
      renderTables();
      renderActiveOrder();
    });

    els.gstRateInput.addEventListener("blur", () => {
      const val = parseFloat(els.gstRateInput.value);
      state.gstRate = Number.isFinite(val) && val >= 0 && val <= 100 ? val : 0;
      saveGstRate();
      renderTables();
      renderActiveOrder();
    });

    // Receipt Preview & Print/Close Bill
    els.previewReceiptBtn.addEventListener("click", previewCurrentOrderReceipt);
    els.printCloseBtn.addEventListener("click", printAndCloseCurrentBill);

    // Admin Menu Management
    els.addDishForm.addEventListener("submit", handleAddNewDish);
    els.adminMenuSearch.addEventListener("input", () => {
      state.adminSearchQuery = els.adminMenuSearch.value;
      renderMenuAdmin();
    });
    els.adminCategoryFilter.addEventListener("change", () => {
      state.adminCategoryFilter = els.adminCategoryFilter.value;
      renderMenuAdmin();
    });
    els.adminMenuTbody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-admin-action]");
      if (!btn) return;
      const { adminAction, dishId } = btn.dataset;
      if (adminAction === "save") handleSaveDishRow(dishId);
      if (adminAction === "delete") handleDeleteDish(dishId);
    });
    els.exportMenuBtn.addEventListener("click", exportMenuBackup);
    els.importMenuInput.addEventListener("change", (e) => {
      importMenuBackup(e.target.files[0]);
    });
    els.resetDefaultMenuBtn.addEventListener("click", resetToDefaultMenu);

    // Sales Report
    els.salesDateFilter.addEventListener("change", () => {
      state.salesDateFilter = els.salesDateFilter.value;
      state.salesShowAllDates = !state.salesDateFilter;
      renderSalesReport();
    });
    els.salesShowAllBtn.addEventListener("click", () => {
      state.salesShowAllDates = true;
      renderSalesReport();
    });
    els.salesTodayBtn.addEventListener("click", () => {
      state.salesShowAllDates = false;
      state.salesDateFilter = getTodayIsoDate();
      renderSalesReport();
    });
    els.exportCsvBtn.addEventListener("click", exportSalesCsv);
    els.downloadFullBackupBtn.addEventListener("click", downloadFullBackupJson);

    els.salesReportTbody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sales-action]");
      if (!btn) return;
      const bill = state.sales.find((b) => b.billNo === btn.dataset.billNo);
      if (!bill) return;

      if (btn.dataset.salesAction === "preview") {
        openReceiptPreviewModal(bill);
      }
    });

    // Owner Settings
    els.brandingForm.addEventListener("submit", handleSaveBranding);
    els.resetDemoBtn.addEventListener("click", resetDemoSalesAndTables);

    // Escape closes active modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("pin-modal");
        closeModal("receipt-modal");
        closeModal("confirm-modal");
      }
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */

  function init() {
    cacheDom();
    loadState();
    bindEvents();
    applyBrandingUi();
    updateOwnerLockUi();
    updateDbStatusUi();
    updateClock();
    setInterval(updateClock, 1000);

    renderTables();
    renderCategoryTabs();
    renderMenuGrid();
    renderActiveOrder();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
