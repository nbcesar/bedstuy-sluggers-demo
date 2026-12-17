// Shared navigation, footer, field status, and shopping bag across all Bed-Stuy Sluggers demo pages
(function () {
  const CART_KEY = 'bss_cart_v2';
  const SCHOLARSHIP_KEY = 'bss_scholarship_v2';
  let lastFocusedEl = null;

  function loadCart() {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter(i => i && i.id && i.name && i.qty > 0) : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }

  function loadScholarship() {
    try {
      return localStorage.getItem(SCHOLARSHIP_KEY) === 'true';
    } catch {
      return false;
    }
  }

  function saveScholarship(val) {
    try {
      localStorage.setItem(SCHOLARSHIP_KEY, val ? 'true' : 'false');
    } catch {}
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildLineKey(item) {
    return [
      item.id || '',
      item.color || '',
      item.audience || '',
      item.size || '',
      item.personalization || ''
    ].join('|');
  }

  function announceCart(msg) {
    const live = document.getElementById('cart-live-region');
    if (live) {
      live.textContent = '';
      setTimeout(() => { live.textContent = msg; }, 30);
    }
  }

  window.bssCart = loadCart();

  window.renderSharedChrome = function (activePage) {
    const navItems = [
      { id: 'home', label: 'Home', href: 'index.html', mobileIcon: '🏠', mobileLabel: 'Home' },
      { id: 'register', label: 'Register', href: 'register.html', mobileIcon: '📝', mobileLabel: 'Register', badgeDot: 'red' },
      { id: 'dugout', label: 'Game Day', href: 'game-day.html', mobileIcon: '⚾', mobileLabel: 'Game Day', badgeDot: 'green' },
      { id: 'support', label: 'Support Us', href: 'support.html', mobileIcon: '🤝', mobileLabel: 'Support' },
      { id: 'shop', label: 'Shop', href: 'shop.html', mobileIcon: '👕', mobileLabel: 'Shop' }
    ];

    const desktopLinks = navItems.map(item => {
      const isActive = item.id === activePage;
      const cls = isActive
        ? 'px-3 py-2 rounded-lg bg-[#0C2340] text-white shadow-sm transition no-underline flex items-center gap-1.5'
        : 'px-3 py-2 rounded-lg text-[#324A6D] hover:text-[#0C2340] transition no-underline flex items-center gap-1.5';
      const dotHtml = item.badgeDot === 'green'
        ? '<span class="w-2 h-2 rounded-full bg-emerald-500 live-dot"></span>'
        : item.badgeDot === 'red'
          ? '<span class="w-2 h-2 rounded-full bg-[#D91B24]"></span>'
          : '';
      return `<a href="${item.href}" class="${cls}">${dotHtml}${item.label}</a>`;
    }).join('');

    const mobileLinks = navItems.map(item => {
      const isActive = item.id === activePage;
      const cls = isActive
        ? 'flex flex-col items-center justify-center py-1 rounded-lg text-[#0C2340] font-extrabold bg-[#F3F5F8] no-underline relative'
        : 'flex flex-col items-center justify-center py-1 rounded-lg text-[#324A6D] font-semibold bg-transparent no-underline relative';
      const dotHtml = item.badgeDot === 'green'
        ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 live-dot absolute top-1 right-2"></span>'
        : item.badgeDot === 'red'
          ? '<span class="w-1.5 h-1.5 rounded-full bg-[#D91B24] absolute top-1 right-2"></span>'
          : '';
      return `
        <a href="${item.href}" class="${cls}">
          <span class="text-sm leading-none">${item.mobileIcon}</span>
          <span class="mt-0.5 text-[10px]">${item.mobileLabel}</span>
          ${dotHtml}
        </a>
      `;
    }).join('');

    const headerMount = document.getElementById('site-header');
    if (headerMount) {
      headerMount.innerHTML = `
        <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
          <div class="max-w-6xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-3">
            <a href="index.html" class="flex items-center gap-3 text-left no-underline">
              <img
                src="https://www.bedstuysluggers.org/wp-content/uploads/2024/10/Bedstuysluggers_logo-300x175.png"
                alt="Bed-Stuy Sluggers Logo"
                class="h-11 sm:h-14 w-auto object-contain"
              />
              <div class="hidden xl:block border-l border-slate-200 pl-3">
                <div class="font-extrabold tracking-tight text-sm text-[#0C2340] leading-tight">BED-STUY SLUGGERS</div>
                <div class="text-[11px] font-medium text-[#324A6D]">Central Brooklyn • Est. 2014</div>
              </div>
            </a>

            <nav class="hidden lg:flex items-center gap-1 bg-[#F3F5F8] p-1.5 rounded-xl border border-slate-200/80 text-xs font-semibold">
              ${desktopLinks}
            </nav>

            <div class="flex items-center gap-2">
              <a
                href="game-day.html"
                title="Check Von King Park Field Status & GameChanger Scores"
                id="header-status-pill"
                class="bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition no-underline"
              >
                <span id="header-pill-dot" class="w-2 h-2 rounded-full bg-emerald-500 live-dot"></span>
                <span id="header-pill-text">Von King: Open</span>
              </a>

              <button
                id="header-bag-btn"
                type="button"
                onclick="toggleCartModal()"
                aria-label="Open shopping bag"
                class="bg-[#F3F5F8] hover:bg-slate-200 border border-slate-200 text-[#0C2340] px-3 py-1.5 min-h-[40px] rounded-full text-xs font-bold flex items-center gap-1.5 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1559ED]"
              >
                <span>🧢 Bag</span>
                <span id="cart-count" class="hidden bg-[#D91B24] text-white font-bold px-1.5 py-0.5 rounded-full text-[11px] leading-none">0</span>
              </button>
            </div>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('site-footer');
    if (footerMount) {
      const scholarshipChecked = loadScholarship() ? 'checked' : '';
      footerMount.innerHTML = `
        <footer class="bg-[#0C2340] text-white py-10 px-4 text-xs">
          <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div class="flex items-center gap-4">
              <img
                src="https://www.bedstuysluggers.org/wp-content/uploads/2024/10/Bedstuysluggers_logo-300x175.png"
                alt="Bed-Stuy Sluggers"
                class="h-12 w-auto bg-white p-1.5 rounded-xl"
              />
              <div>
                <div class="font-extrabold text-sm">Bed-Stuy Sluggers Baseball League Inc.</div>
                <div class="text-slate-300 mt-0.5">670 Lafayette Avenue, Brooklyn, NY 11216 • Herbert Von King Park</div>
                <div class="text-slate-400 mt-0.5">Phone: (646) 494-5600 • Email: admin@bedstuysluggers.org • 501(c)(3) EIN 46-5241276</div>
              </div>
            </div>
            <div class="flex flex-wrap gap-2">
              <a href="register.html#winter" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">❄️ Winter Training</a>
              <a href="register.html#spring-summer" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">⚾ Spring/Summer 2027</a>
              <a href="game-day.html" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">Game Day</a>
              <a href="shop.html" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">Merch Shop</a>
              <a href="support.html" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">Support Us</a>
              <a href="https://www.instagram.com/bedstuysluggers/" target="_blank" rel="noopener" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">Instagram</a>
              <a href="https://www.facebook.com/bedstuysluggers/" target="_blank" rel="noopener" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">Facebook</a>
            </div>
          </div>
        </footer>

        <nav class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-lg px-1.5 py-1.5 grid grid-cols-5 gap-1 text-xs">
          ${mobileLinks}
        </nav>

        <div id="cart-live-region" class="sr-only" aria-live="polite" aria-atomic="true"></div>

        <div
          id="cart-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-modal-title"
          class="hidden fixed inset-0 z-50 bg-[#0C2340]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div id="cart-modal-panel" class="bg-white border border-slate-200 rounded-t-2xl sm:rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl text-[#0C2340]">
            <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4 shrink-0">
              <h3 id="cart-modal-title" class="text-base font-extrabold m-0">🧢 Your Sluggers Clubhouse Bag</h3>
              <button
                id="cart-close-btn"
                type="button"
                onclick="toggleCartModal(false)"
                aria-label="Close shopping bag"
                class="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-sm text-[#324A6D] hover:text-[#0C2340] cursor-pointer bg-transparent border-0 font-bold rounded-lg focus-visible:outline-2 focus-visible:outline-[#1559ED]"
              >✕</button>
            </div>

            <div class="p-5 space-y-4 overflow-y-auto flex-1">
              <div id="cart-items-list" class="space-y-2.5 text-sm"></div>

              <div id="cart-scholarship-box" class="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-sm space-y-1">
                <label class="flex items-center justify-between gap-3 cursor-pointer min-h-[36px]">
                  <span class="font-bold text-[#1559ED]">⚾ Add $10 Player Scholarship Donation?</span>
                  <input
                    type="checkbox"
                    id="scholarship-toggle"
                    ${scholarshipChecked}
                    onchange="handleScholarshipToggle(this.checked)"
                    class="accent-[#1559ED] w-5 h-5 shrink-0 cursor-pointer"
                  />
                </label>
                <p class="text-xs text-[#324A6D] m-0">Optional 100% tax-deductible 501(c)(3) gift toward registration scholarships and Von King Park equipment.</p>
              </div>

              <div id="cart-checkout-preview" class="hidden p-4 rounded-xl bg-[#F3F5F8] border border-slate-200 space-y-2.5 text-sm"></div>
            </div>

            <div id="cart-footer-bar" class="border-t border-slate-200 px-5 py-4 space-y-3 bg-white rounded-b-2xl shrink-0">
              <div class="flex items-center justify-between text-base font-extrabold">
                <span>Estimated Total</span>
                <span id="cart-total" class="text-[#D91B24] text-lg">$0.00</span>
              </div>
              <button
                id="cart-checkout-btn"
                type="button"
                onclick="handleCartCheckout()"
                class="w-full min-h-[46px] bg-[#D91B24] hover:bg-red-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-xl text-sm cursor-pointer border-0 shadow-sm transition"
              >
                Preview Demo Checkout →
              </button>
            </div>
          </div>
        </div>
      `;

      const modal = document.getElementById('cart-modal');
      if (modal) {
        modal.addEventListener('click', function (e) {
          if (e.target === modal) toggleCartModal(false);
        });
      }
    }

    renderCart();
    const savedStatus = localStorage.getItem('bss_field_status') || 'open';
    applyHeaderFieldStatus(savedStatus);
  };

  document.addEventListener('keydown', function (e) {
    const modal = document.getElementById('cart-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      toggleCartModal(false);
    }
  });

  window.handleScholarshipToggle = function (checked) {
    saveScholarship(checked);
    renderCart();
  };

  window.addToCartItem = function (item, opts) {
    const qtyToAdd = Math.max(1, Number(item.qty) || 1);
    const normalized = {
      id: item.id,
      name: item.name,
      price: item.price === null || item.price === undefined ? null : Number(item.price),
      priceIsEstimate: Boolean(item.priceIsEstimate),
      qty: qtyToAdd,
      img: item.img || '',
      color: item.color || '',
      audience: item.audience || '',
      size: item.size || '',
      personalization: item.personalization || '',
      checkoutUrl: item.checkoutUrl || ''
    };
    normalized.lineKey = buildLineKey(normalized);

    const existing = window.bssCart.find(c => (c.lineKey || buildLineKey(c)) === normalized.lineKey);
    if (existing) {
      existing.qty += qtyToAdd;
    } else {
      window.bssCart.push(normalized);
    }
    saveCart(window.bssCart);
    renderCart();
    announceCart(`Added ${normalized.name} to your bag.`);
    if (!opts || opts.openModal !== false) {
      toggleCartModal(true);
    }
  };

  window.updateCartQty = function (index, delta) {
    const item = window.bssCart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      window.bssCart.splice(index, 1);
      announceCart(`Removed ${item.name} from your bag.`);
    } else {
      announceCart(`Updated ${item.name} quantity to ${item.qty}.`);
    }
    saveCart(window.bssCart);
    const preview = document.getElementById('cart-checkout-preview');
    if (preview) preview.classList.add('hidden');
    renderCart();
  };

  window.removeCartItem = function (index) {
    const item = window.bssCart[index];
    if (!item) return;
    window.bssCart.splice(index, 1);
    saveCart(window.bssCart);
    announceCart(`Removed ${item.name} from your bag.`);
    const preview = document.getElementById('cart-checkout-preview');
    if (preview) preview.classList.add('hidden');
    renderCart();
  };

  window.clearCart = function () {
    window.bssCart = [];
    saveCart(window.bssCart);
    const preview = document.getElementById('cart-checkout-preview');
    if (preview) preview.classList.add('hidden');
    renderCart();
    announceCart('Cleared shopping bag.');
  };

  window.renderCart = function () {
    const countEl = document.getElementById('cart-count');
    const listEl = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('cart-total');
    const toggleEl = document.getElementById('scholarship-toggle');
    const scholarshipBox = document.getElementById('cart-scholarship-box');
    const checkoutBtn = document.getElementById('cart-checkout-btn');
    if (!countEl || !listEl || !totalEl) return;

    const totalQty = window.bssCart.reduce((sum, i) => sum + (Number(i.qty) || 0), 0);
    countEl.textContent = totalQty;
    if (totalQty > 0) {
      countEl.classList.remove('hidden');
    } else {
      countEl.classList.add('hidden');
    }

    const cfg = (window.BSS_MERCH && window.BSS_MERCH.config) || { checkoutMode: 'demo' };

    if (window.bssCart.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-8 px-4 rounded-xl bg-[#F3F5F8] border border-slate-200 space-y-2">
          <div class="text-2xl">🧢</div>
          <div class="font-bold text-[#0C2340] text-sm">Your bag is empty</div>
          <p class="text-xs text-[#324A6D] m-0">Explore the new Bed-Stuy Sluggers collections and add items to preview your order.</p>
          <div class="pt-2">
            <a href="shop.html" onclick="toggleCartModal(false)" class="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl bg-[#0C2340] hover:bg-[#1559ED] text-white text-sm font-bold no-underline transition">
              Browse Merch →
            </a>
          </div>
        </div>
      `;
      if (scholarshipBox) scholarshipBox.classList.add('hidden');
      if (checkoutBtn) checkoutBtn.disabled = true;
      totalEl.textContent = '$0.00';
      return;
    }

    if (scholarshipBox) scholarshipBox.classList.remove('hidden');
    if (checkoutBtn) {
      checkoutBtn.disabled = false;
      checkoutBtn.textContent =
        cfg.checkoutMode === 'inquiry'
          ? 'Email Pre-Order Inquiry →'
          : cfg.checkoutMode === 'woocommerce' || cfg.checkoutMode === 'external'
            ? 'Continue to Store Checkout →'
            : 'Preview Demo Order Summary →';
    }

    listEl.innerHTML = window.bssCart.map((item, idx) => {
      const metaParts = [];
      if (item.color) metaParts.push(escapeHtml(item.color));
      if (item.size) metaParts.push(`Size: ${escapeHtml(item.size)}`);
      const unitStr = item.price === null ? 'Price TBA' : `$${item.price}.00${item.priceIsEstimate ? ' Est.' : ''}`;
      const lineTotal = item.price === null ? 'TBA' : `$${item.qty * item.price}.00`;
      return `
        <div class="flex items-start gap-3 p-3 rounded-xl bg-[#F3F5F8] border border-slate-200">
          <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" class="w-16 h-16 rounded-lg object-contain bg-white border border-slate-200 p-1 shrink-0" />
          <div class="flex-1 min-w-0 space-y-1">
            <div class="flex items-start justify-between gap-2">
              <div class="font-bold text-sm text-[#0C2340] leading-snug">${escapeHtml(item.name)}</div>
              <span class="font-mono font-extrabold text-sm text-[#0C2340] shrink-0">${lineTotal}</span>
            </div>
            ${metaParts.length ? `<div class="text-xs text-[#324A6D]">${metaParts.join(' • ')}</div>` : ''}
            ${item.personalization ? `<div class="text-xs font-semibold text-[#1559ED]">Custom: ${escapeHtml(item.personalization)}</div>` : ''}
            <div class="text-xs text-[#324A6D]">${unitStr} each</div>
            <div class="flex items-center justify-between pt-1.5">
              <div class="inline-flex items-center rounded-lg border border-slate-300 bg-white overflow-hidden">
                <button type="button" onclick="updateCartQty(${idx}, -1)" aria-label="Decrease quantity of ${escapeHtml(item.name)}" class="min-w-[36px] min-h-[36px] flex items-center justify-center text-sm font-bold text-[#0C2340] hover:bg-slate-100 bg-transparent border-0 cursor-pointer">−</button>
                <span class="px-2.5 text-sm font-bold text-[#0C2340]">${item.qty}</span>
                <button type="button" onclick="updateCartQty(${idx}, 1)" aria-label="Increase quantity of ${escapeHtml(item.name)}" class="min-w-[36px] min-h-[36px] flex items-center justify-center text-sm font-bold text-[#0C2340] hover:bg-slate-100 bg-transparent border-0 cursor-pointer">+</button>
              </div>
              <button type="button" onclick="removeCartItem(${idx})" class="min-h-[36px] px-2 text-xs font-semibold text-[#324A6D] hover:text-[#D91B24] bg-transparent border-0 cursor-pointer">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const scholarship = toggleEl && toggleEl.checked ? 10 : 0;
    const subtotal = window.bssCart.reduce((sum, i) => sum + (i.price ? i.qty * i.price : 0), 0) + scholarship;
    totalEl.textContent = `$${subtotal}.00`;
  };

  window.handleCartCheckout = function () {
    if (window.bssCart.length === 0) return;
    const cfg = (window.BSS_MERCH && window.BSS_MERCH.config) || { checkoutMode: 'demo', checkoutUrl: 'https://www.bedstuysluggers.org/shop/', inquiryEmail: 'admin@bedstuysluggers.org' };
    const toggleEl = document.getElementById('scholarship-toggle');
    const scholarship = toggleEl && toggleEl.checked ? 10 : 0;
    const subtotal = window.bssCart.reduce((sum, i) => sum + (i.price ? i.qty * i.price : 0), 0) + scholarship;

    if (cfg.checkoutMode === 'inquiry') {
      const lines = window.bssCart.map(i =>
        `- ${i.qty}x ${i.name}${i.color ? ` (${i.color})` : ''}${i.size ? ` [Size: ${i.size}]` : ''}${i.personalization ? ` [Custom: ${i.personalization}]` : ''}`
      );
      if (scholarship) lines.push('- +$10 Player Scholarship Donation');
      const body = encodeURIComponent(`Hi Bed-Stuy Sluggers Merch Team,\n\nI'd like to request the following merch items:\n\n${lines.join('\n')}\n\nEstimated Total: $${subtotal}.00\n\nThank you!`);
      window.location.href = `mailto:${cfg.inquiryEmail || 'admin@bedstuysluggers.org'}?subject=${encodeURIComponent('Bed-Stuy Sluggers Merch Pre-Order Inquiry')}&body=${body}`;
      return;
    }

    const preview = document.getElementById('cart-checkout-preview');
    if (!preview) return;

    if (cfg.checkoutMode === 'woocommerce' || cfg.checkoutMode === 'external') {
      preview.innerHTML = `
        <div class="font-extrabold text-[#0C2340]">Ready for Store Checkout</div>
        <p class="text-xs text-[#324A6D] m-0">Your selected items are summarized above. Continue to our storefront to complete payment.</p>
        <a href="${escapeHtml(cfg.checkoutUrl || 'https://www.bedstuysluggers.org/shop/')}" target="_blank" rel="noopener" class="inline-flex items-center justify-center w-full min-h-[44px] rounded-xl bg-[#0C2340] hover:bg-[#1559ED] text-white font-bold text-sm no-underline transition">
          Open Storefront ↗
        </a>
      `;
      preview.classList.remove('hidden');
      return;
    }

    const itemCount = window.bssCart.reduce((s, i) => s + i.qty, 0);
    preview.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="text-xs font-extrabold uppercase tracking-wider text-[#1559ED]">Demo Mode Checkout Preview</span>
        <span class="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">No Charge</span>
      </div>
      <p class="text-xs text-[#324A6D] m-0 leading-relaxed">
        <strong>${itemCount} item${itemCount === 1 ? '' : 's'}</strong>${scholarship ? ' + <strong>$10 scholarship gift</strong>' : ''} — Estimated Total: <strong class="text-[#D91B24]">$${subtotal}.00</strong>.
      </p>
      <p class="text-xs text-[#324A6D] m-0 leading-relaxed">
        This storefront is running in <strong>demo mode</strong> while the league finalizes fulfillment, final pricing, and pre-order windows. No payment is collected here.
      </p>
      <div class="flex items-center gap-2 pt-1">
        <button type="button" onclick="toggleCartModal(false)" class="flex-1 min-h-[40px] rounded-lg bg-[#0C2340] text-white font-bold text-xs border-0 cursor-pointer">Continue Browsing</button>
        <button type="button" onclick="clearCart()" class="min-h-[40px] px-3 rounded-lg bg-white border border-slate-300 text-[#324A6D] hover:text-[#D91B24] font-semibold text-xs cursor-pointer">Clear Bag</button>
      </div>
    `;
    preview.classList.remove('hidden');
    preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  window.toggleCartModal = function (forceOpen) {
    const m = document.getElementById('cart-modal');
    if (!m) return;
    const isHidden = m.classList.contains('hidden');
    const willOpen = forceOpen === true ? true : forceOpen === false ? false : isHidden;

    if (willOpen) {
      lastFocusedEl = document.activeElement;
      m.classList.remove('hidden');
      const closeBtn = document.getElementById('cart-close-btn');
      if (closeBtn) closeBtn.focus();
    } else {
      m.classList.add('hidden');
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    }
  };

  window.applyHeaderFieldStatus = function (status) {
    const pill = document.getElementById('header-status-pill');
    const pillDot = document.getElementById('header-pill-dot');
    const pillText = document.getElementById('header-pill-text');
    if (!pill || !pillDot || !pillText) return;

    if (status === 'open') {
      pill.className = 'bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition no-underline';
      pillDot.className = 'w-2 h-2 rounded-full bg-emerald-500 live-dot';
      pillText.textContent = 'Von King: Open';
    } else if (status === 'watch') {
      pill.className = 'bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition no-underline';
      pillDot.className = 'w-2 h-2 rounded-full bg-amber-500 live-dot';
      pillText.textContent = 'Weather Watch';
    } else {
      pill.className = 'bg-red-50 hover:bg-red-100 border border-red-300 text-red-800 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition no-underline';
      pillDot.className = 'w-2 h-2 rounded-full bg-red-600 live-dot';
      pillText.textContent = 'Rainout Alert';
    }
  };
})();
