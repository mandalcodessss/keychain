// =========================================================================
// STOREFRONT APPLICATION LOGIC
// =========================================================================
const CFG = window.STORE_CONFIG;
let characterStock = CFG.CHARACTER_SHEET_CSV_URL ? [] : [...window.CHARACTER_KEYCHAINS_FALLBACK];
let cart = [];
let activeProduct = null;
let selectedMode = "Surprise Box";
let selectedAccessories = [];
let promoApplied = false;

document.addEventListener("DOMContentLoaded", () => {
  applyCampaignConfig();
  wireSocialLinks();
  buildTickerBg();
  renderAll();
  loadCharacterStockFromSheet(true);

  setTimeout(() => {
    const loader = document.getElementById("loader-overlay");
    if (loader) loader.classList.add("hidden");
  }, 1500);

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
    });
  });
});

function applyCampaignConfig() {
  const c = CFG.CAMPAIGN;
  if (!c) return;
  const tabBtn = document.getElementById("tab-hampers-btn");
  if (tabBtn) tabBtn.textContent = c.tabLabel;
  const title = document.getElementById("campaign-title");
  if (title) title.textContent = c.title;
  const sub = document.getElementById("campaign-subtitle");
  if (sub) sub.textContent = c.subtitle;
  const alertEl = document.getElementById("campaign-alert");
  if (alertEl) alertEl.innerHTML = c.alertText;
  const badge = document.getElementById("campaign-badge");
  if (badge) badge.textContent = c.badge;
  const hdrStatus = document.getElementById("hdr-status");
  if (hdrStatus) hdrStatus.textContent = c.headerStatus;

  const track = document.getElementById("marquee-track");
  if (track && Array.isArray(c.marqueeItems)) {
    const doubled = [...c.marqueeItems, ...c.marqueeItems];
    track.innerHTML = doubled.map(t => `<span>${escapeHTML(t)}</span>`).join("");
  }
}

function wireSocialLinks() {
  ["hdr-insta", "soc-insta", "ftr-insta"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = CFG.INSTAGRAM_URL;
  });
  ["hdr-fb", "soc-fb", "ftr-fb"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = CFG.FACEBOOK_URL;
  });
  ["hdr-wa-comm", "soc-wa-comm", "ftr-wa"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = CFG.WHATSAPP_COMMUNITY_URL;
  });
}

function buildTickerBg() {
  const items = [
    "RESIN KEYCHAIN · ₹199", "SPECIAL HAMPER · ₹499", "REFER20 · -₹20", "MINI GIFT · ₹299",
    "CHARACTER DROP · LIVE", "SIGNATURE · ₹799", "BULK ORDERS OPEN", "FREE SHIP · ₹499+"
  ];
  const bg = document.getElementById("ticker-bg");
  if (!bg) return;
  for (let r = 0; r < 10; r++) {
    const row = document.createElement("div");
    row.className = "ticker-row " + (r % 2 === 0 ? "left" : "right");
    let html = "";
    for (let k = 0; k < 2; k++) {
      items.forEach((txt, i) => {
        const cls = (i + r) % 2 === 0 ? "gold" : "pearl";
        html += `<span class="ticker-pill ${cls}">${txt}</span>`;
      });
    }
    row.innerHTML = html;
    bg.appendChild(row);
  }
}

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderAll() {
  document.getElementById("grid-resin").innerHTML = window.RESIN_KEYCHAINS.map(cardHTML).join("");
  document.getElementById("grid-hampers").innerHTML = window.SPECIAL_HAMPERS.map(cardHTML).join("");

  const charGrid = document.getElementById("grid-character");
  const noteEl = document.getElementById("char-count-note");
  if (!characterStock.length) {
    charGrid.innerHTML = `<div class="empty-state">No character keychains listed right now. Add rows to your Google Sheet and click <strong>↻ Sync Live Sheet</strong>.</div>`;
    if (noteEl) noteEl.textContent = "0 items currently listed";
  } else {
    charGrid.innerHTML = characterStock.map(charCardHTML).join("");
    if (noteEl) noteEl.textContent = `${characterStock.length} item${characterStock.length === 1 ? "" : "s"} synced`;
  }

  document.getElementById("grid-accessories").innerHTML = window.ACCESSORIES.map(a => `
    <div class="card">
      <div class="card-media">
        <img src="${escapeHTML(a.image)}" alt="${escapeHTML(a.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <div class="media-fallback" style="display:none;"><span class="emoji">${a.emoji}</span><span>Add <code>${escapeHTML(a.image)}</code></span></div>
        <span class="badge-top badge-gold">${escapeHTML(a.note)}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${escapeHTML(a.name)}</div>
        <div class="card-desc">Available as customisable picks inside any Special Hamper.</div>
        <button class="btn btn-ghost" onclick="document.querySelector('[data-tab=hampers]').click()">Choose in Hamper →</button>
      </div>
    </div>
  `).join("");
}

function cardHTML(p) {
  const safeJson = JSON.stringify(p).replace(/'/g, "&#39;");
  return `
    <div class="card">
      <div class="card-media">
        <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <div class="media-fallback" style="display:none;"><span class="emoji">${p.emoji}</span><span>Put photo at <code>${escapeHTML(p.image)}</code></span></div>
        <span class="badge-top ${p.badgeClass}">${escapeHTML(p.badge)}</span>
      </div>
      <div class="card-body">
        <div class="card-sku mono">${escapeHTML(p.sku)}</div>
        <div class="card-title">${escapeHTML(p.name)}</div>
        <div class="card-desc">${escapeHTML(p.desc)}</div>
        <div class="card-foot">
          <div class="price mono">₹${p.price}${p.mrp ? `<small>₹${p.mrp}</small>` : ""}</div>
          <button class="btn btn-primary" onclick='openQV(${safeJson})'>Select</button>
        </div>
      </div>
    </div>
  `;
}

function charCardHTML(p) {
  const isSoldOut = String(p.status).toUpperCase().includes("SOLD");
  const isLow = String(p.status).toUpperCase().includes("LOW");
  const badgeCls = isSoldOut ? "badge-rose" : isLow ? "badge-gold" : "badge-emerald";
  const safeJson = JSON.stringify(p).replace(/'/g, "&#39;");
  return `
    <div class="card ${isSoldOut ? "sold-out" : ""}">
      <div class="card-media">
        <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
        <div class="media-fallback" style="display:none;"><span class="emoji">${p.emoji || "🧸"}</span><span>Put photo at <code>${escapeHTML(p.image)}</code></span></div>
        <span class="badge-top ${badgeCls}">${escapeHTML(p.status)}</span>
        ${isSoldOut ? `<div class="sold-out-strip">SOLD OUT</div>` : ""}
      </div>
      <div class="card-body">
        <div class="card-sku mono">${escapeHTML(p.sku)} · ${escapeHTML(p.category)}</div>
        <div class="card-title">${escapeHTML(p.name)}</div>
        <div class="card-desc">${escapeHTML(p.desc || "")}</div>
        <div class="card-foot">
          <div class="price mono">₹${p.price}</div>
          <button class="btn btn-primary" ${isSoldOut ? "disabled" : ""} onclick='openQV(${safeJson})'>
            ${isSoldOut ? "Sold Out" : "Add"}
          </button>
        </div>
      </div>
    </div>
  `;
}

// Proper RFC-4180 CSV parser (handles quoted commas & CRLF line endings)
function parseCSV(text) {
  const rows = [];
  let row = [], cell = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { cell += '"'; i++; }
      else if (ch === '"') { inQuotes = false; }
      else { cell += ch; }
    } else {
      if (ch === '"') { inQuotes = true; }
      else if (ch === ',') { row.push(cell.trim()); cell = ""; }
      else if (ch === '\r' && next === '\n') { row.push(cell.trim()); rows.push(row); row = []; cell = ""; i++; }
      else if (ch === '\n' || ch === '\r') { row.push(cell.trim()); rows.push(row); row = []; cell = ""; }
      else { cell += ch; }
    }
  }
  if (cell.length || row.length) { row.push(cell.trim()); rows.push(row); }
  return rows;
}

// Live Google Sheets CSV sync — always replaces characterStock (even when rows are deleted!)
async function loadCharacterStockFromSheet(silent = false) {
  const statusEl = document.getElementById("sheet-status");
  if (!CFG.CHARACTER_SHEET_CSV_URL) {
    if (!silent) statusEl.textContent = "Paste your published Google Sheet CSV URL in js/config.js to sync live.";
    return;
  }
  try {
    statusEl.textContent = "Syncing live stock from Google Sheet...";
    const sep = CFG.CHARACTER_SHEET_CSV_URL.includes("?") ? "&" : "?";
    const url = CFG.CHARACTER_SHEET_CSV_URL + sep + "cb=" + Date.now();
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const text = await res.text();
    const rows = parseCSV(text);

    const parsed = [];
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      if (!r || r.every(c => !c)) continue;
      const [sku, name, category, price, status, image, desc] = r;
      if (!name) continue;
      parsed.push({
        id: sku || "CHR-" + i,
        sku: sku || "CHR-" + i,
        name,
        category: category || "Character",
        price: Number(String(price || "").replace(/[^\d.]/g, "")) || 149,
        status: (status || "IN STOCK").toUpperCase(),
        image: image || "images/chr-anime.jpg",
        emoji: "🧸",
        desc: desc || "",
        isHamper: false
      });
    }

    // Always replace array so DELETED rows in the Sheet disappear from the website
    characterStock = parsed;
    renderAll();
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    statusEl.textContent = `Live Sheet synced at ${timeStr} (${parsed.length} items). Deleted rows may take 1–5 min to clear on Google's CSV cache.`;
  } catch (err) {
    statusEl.textContent = "Could not sync Google Sheet CSV. Check Publish to web settings in Google Sheets.";
  }
}

// ========== QUICK VIEW DRAWER ==========
function openQV(product) {
  activeProduct = product;
  selectedMode = "Surprise Box";
  selectedAccessories = [];
  document.getElementById("qv-title").textContent = product.name;
  const img = document.getElementById("qv-img");
  img.style.display = "block";
  img.src = product.image || "";
  document.getElementById("qv-sku").textContent = product.sku;
  document.getElementById("qv-price").textContent = "₹" + product.price;
  document.getElementById("qv-desc").textContent = product.desc || "";
  document.getElementById("qv-note").value = "";

  const hWrap = document.getElementById("qv-hamper-options");
  if (product.isHamper) {
    hWrap.style.display = "block";
    document.getElementById("opt-surprise").classList.add("selected");
    document.getElementById("opt-custom").classList.remove("selected");
    document.getElementById("qv-acc-picker-wrap").style.display = "none";
    document.getElementById("qv-acc-picker").innerHTML = window.ACCESSORIES.map(a => `
      <div class="acc-chip" onclick="toggleAcc(this, '${a.name.replace(/'/g, "")}')">
        <img src="${escapeHTML(a.image)}" alt="" onerror="this.style.visibility='hidden'" />
        <span>${escapeHTML(a.name.split(" (")[0])}</span>
      </div>
    `).join("");
  } else {
    hWrap.style.display = "none";
  }

  document.getElementById("qv-backdrop").classList.add("open");
}

function closeQV() { document.getElementById("qv-backdrop").classList.remove("open"); }

function selectMode(mode) {
  selectedMode = mode;
  document.getElementById("opt-surprise").classList.toggle("selected", mode === "Surprise Box");
  document.getElementById("opt-custom").classList.toggle("selected", mode === "Customise It");
  document.getElementById("qv-acc-picker-wrap").style.display = mode === "Customise It" ? "block" : "none";
  const extra = mode === "Customise It" ? CFG.CUSTOMISE_FEE : 0;
  document.getElementById("qv-price").textContent = "₹" + (activeProduct.price + extra);
}

function toggleAcc(el, name) {
  el.classList.toggle("selected");
  if (selectedAccessories.includes(name)) {
    selectedAccessories = selectedAccessories.filter(x => x !== name);
  } else {
    selectedAccessories.push(name);
  }
}

function addFromQV() {
  if (!activeProduct) return;
  const isCustom = activeProduct.isHamper && selectedMode === "Customise It";
  const unitPrice = activeProduct.price + (isCustom ? CFG.CUSTOMISE_FEE : 0);
  const note = document.getElementById("qv-note").value.trim();
  const details = [
    activeProduct.isHamper ? selectedMode : "",
    selectedAccessories.length ? "Picks: " + selectedAccessories.join(", ") : "",
    note ? "Note: " + note : ""
  ].filter(Boolean).join(" | ");

  cart.push({
    uid: Date.now() + Math.random(),
    name: activeProduct.name,
    sku: activeProduct.sku,
    price: unitPrice,
    qty: 1,
    details
  });
  updateCartCount();
  closeQV();
  openCart();
}

// ========== CART & WHATSAPP CHECKOUT ==========
function updateCartCount() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cart-count").textContent = totalQty;
}

function openCart() {
  renderCart();
  document.getElementById("cart-backdrop").classList.add("open");
}
function closeCart() { document.getElementById("cart-backdrop").classList.remove("open"); }

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartCount();
  renderCart();
}

function applyPromo() {
  const val = document.getElementById("promo-input").value.trim().toUpperCase();
  const msg = document.getElementById("promo-msg");
  if (val === CFG.REFERRAL_CODE) {
    promoApplied = true;
    msg.style.color = "var(--emerald)";
    msg.textContent = `✓ ${CFG.REFERRAL_CODE} applied — ₹${CFG.REFERRAL_DISCOUNT} OFF!`;
  } else {
    promoApplied = false;
    msg.style.color = "var(--rose)";
    msg.textContent = `Invalid code. Try ${CFG.REFERRAL_CODE}.`;
  }
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items");
  if (!cart.length) {
    container.innerHTML = `<div style="text-align:center;color:var(--muted);padding:20px 0;">Your cart is empty.</div>`;
    document.getElementById("cart-summary").innerHTML = "";
    return;
  }
  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div style="flex:1;">
        <div style="font-size:13px;font-weight:700;">${escapeHTML(item.name)}</div>
        ${item.details ? `<div style="font-size:11px;color:var(--muted);margin-top:2px;">${escapeHTML(item.details)}</div>` : ""}
        <div class="mono" style="font-size:12px;color:var(--gold-light);margin-top:3px;">₹${item.price * item.qty}</div>
      </div>
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
        <span class="mono" style="font-size:13px;">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied ? CFG.REFERRAL_DISCOUNT : 0;
  const shipping = subtotal >= CFG.FREE_SHIPPING_THRESHOLD ? 0 : CFG.SHIPPING_FEE;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  document.getElementById("cart-summary").innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span class="mono">₹${subtotal}</span></div>
    ${discount ? `<div class="summary-row" style="color:var(--emerald);"><span>Referral (${CFG.REFERRAL_CODE})</span><span class="mono">-₹${discount}</span></div>` : ""}
    <div class="summary-row"><span>Shipping ${shipping === 0 ? "(Free ₹499+)" : ""}</span><span class="mono">${shipping === 0 ? "FREE" : "₹" + shipping}</span></div>
    <div class="summary-row total"><span>Total</span><span class="mono" style="color:var(--gold-light);">₹${grandTotal}</span></div>
  `;
}

function checkoutWhatsApp() {
  if (!cart.length) return alert("Please add an item first.");
  const name = document.getElementById("cust-name").value.trim() || "Customer";
  const city = document.getElementById("cust-city").value.trim() || "Not provided";
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied ? CFG.REFERRAL_DISCOUNT : 0;
  const shipping = subtotal >= CFG.FREE_SHIPPING_THRESHOLD ? 0 : CFG.SHIPPING_FEE;
  const total = Math.max(0, subtotal - discount + shipping);

  let msg = `Hi *the.keychaincentre*! I want to place an order:\n\n`;
  cart.forEach((item, i) => {
    msg += `${i + 1}. *${item.name}* (x${item.qty}) — ₹${item.price * item.qty}\n`;
    if (item.details) msg += `   _${item.details}_\n`;
  });
  if (discount) msg += `\nReferral (${CFG.REFERRAL_CODE}): -₹${discount}`;
  msg += `\nShipping: ${shipping === 0 ? "FREE" : "₹" + shipping}`;
  msg += `\n*Total: ₹${total}*\n\nName: ${name}\nCity/Pincode: ${city}`;

  window.open(`https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

function orderBulkWhatsApp() {
  const msg = "Hi *the.keychaincentre*! I'd like to inquire about *Bulk Orders* for Keychains / Special Hampers.";
  window.open(`https://wa.me/${CFG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}
