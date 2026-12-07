// Shared navigation, footer, field status, and shopping bag across all Bed-Stuy Sluggers demo pages
(function () {
  const DEFAULT_CART = [
    {
      id: 'hitters-tee',
      name: '"I Only Raise Hitters" Unisex Jersey Tee',
      price: 25,
      qty: 1,
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2024/06/18102-58-300x300.jpg'
    }
  ];

  function loadCart() {
    try {
      const saved = localStorage.getItem('bss_cart');
      return saved ? JSON.parse(saved) : DEFAULT_CART;
    } catch {
      return DEFAULT_CART;
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem('bss_cart', JSON.stringify(cart));
    } catch {}
  }

  window.bssCart = loadCart();

  window.renderSharedChrome = function (activePage) {
    const navItems = [
      { id: 'home', label: 'Home', href: 'index.html', mobileIcon: '🏠', mobileLabel: 'Home' },
      { id: 'register', label: 'Register', href: 'register.html', mobileIcon: '📝', mobileLabel: 'Register', badgeDot: 'red' },
      { id: 'dugout', label: 'Game Day', href: 'game-day.html', mobileIcon: '⚾', mobileLabel: 'Game Day', badgeDot: 'green' },
      { id: 'coaches', label: 'Coaches & Dev', href: 'coaches.html', mobileIcon: '🧢', mobileLabel: 'Coaches' },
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
                onclick="toggleCartModal()"
                class="bg-[#F3F5F8] hover:bg-slate-200 border border-slate-200 text-[#0C2340] px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              >
                <span>🧢 Bag</span>
                <span id="cart-count" class="bg-[#D91B24] text-white font-bold px-1.5 py-0.2 rounded-full text-[11px]">1</span>
              </button>
            </div>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('site-footer');
    if (footerMount) {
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
              <a href="https://www.instagram.com/bedstuysluggers/" target="_blank" rel="noopener" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">Instagram</a>
              <a href="https://www.facebook.com/bedstuysluggers/" target="_blank" rel="noopener" class="bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-lg font-bold no-underline">Facebook</a>
            </div>
          </div>
        </footer>

        <nav class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-lg px-1 py-1.5 grid grid-cols-6 gap-0.5 text-xs">
          ${mobileLinks}
        </nav>

        <div id="cart-modal" class="hidden fixed inset-0 z-50 bg-[#0C2340]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div class="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl text-[#0C2340]">
            <div class="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 class="text-base font-extrabold m-0">🧢 Your Sluggers Clubhouse Bag</h3>
              <button onclick="toggleCartModal()" class="text-xs text-[#324A6D] hover:text-[#0C2340] cursor-pointer bg-transparent border-0 font-bold">✕ Close</button>
            </div>
            <div id="cart-items-list" class="space-y-2 text-xs max-h-60 overflow-y-auto"></div>
            <div class="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs space-y-1">
              <label class="flex items-center justify-between cursor-pointer">
                <span class="font-bold text-[#1559ED]">⚾ Add $10 Player Scholarship Donation?</span>
                <input type="checkbox" id="scholarship-toggle" checked onchange="renderCart()" class="accent-[#1559ED] w-4 h-4" />
              </label>
              <p class="text-[11px] text-[#324A6D] m-0">100% tax-deductible 501(c)(3) gift toward registration scholarships and Von King Park equipment.</p>
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-slate-200 text-sm font-extrabold">
              <span>Total</span>
              <span id="cart-total" class="text-[#D91B24] text-base">$35.00</span>
            </div>
            <button onclick="alert('Proceeds directly to WooCommerce Checkout!')" class="w-full bg-[#D91B24] hover:bg-red-700 text-white font-bold py-3 rounded-xl text-xs cursor-pointer border-0 shadow-sm">
              Proceed to Checkout →
            </button>
          </div>
        </div>
      `;
    }

    renderCart();
    const savedStatus = localStorage.getItem('bss_field_status') || 'open';
    applyHeaderFieldStatus(savedStatus);
  };

  window.addToCartItem = function (item) {
    const existing = window.bssCart.find(c => c.id === item.id);
    if (existing) existing.qty += 1;
    else window.bssCart.push({ ...item, qty: 1 });
    saveCart(window.bssCart);
    renderCart();
    toggleCartModal(true);
  };

  window.renderCart = function () {
    const countEl = document.getElementById('cart-count');
    const listEl = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('cart-total');
    const toggleEl = document.getElementById('scholarship-toggle');
    if (!countEl || !listEl || !totalEl) return;

    const scholarship = toggleEl && toggleEl.checked ? 10 : 0;
    countEl.textContent = window.bssCart.reduce((sum, i) => sum + i.qty, 0);
    listEl.innerHTML = window.bssCart.map(item => `
      <div class="flex items-center justify-between p-2.5 rounded-xl bg-[#F3F5F8] border border-slate-200">
        <div class="flex items-center gap-2.5">
          <img src="${item.img}" alt="${item.name}" class="w-10 h-10 rounded object-cover bg-white" />
          <div>
            <div class="font-bold text-[#0C2340]">${item.name}</div>
            <div class="text-[#324A6D]">Qty: ${item.qty} × $${item.price}.00</div>
          </div>
        </div>
        <span class="font-mono font-bold text-[#0C2340]">$${item.qty * item.price}.00</span>
      </div>
    `).join('');

    const subtotal = window.bssCart.reduce((sum, i) => sum + i.qty * i.price, 0) + scholarship;
    totalEl.textContent = `$${subtotal}.00`;
  };

  window.toggleCartModal = function (forceOpen) {
    const m = document.getElementById('cart-modal');
    if (!m) return;
    if (forceOpen === true) m.classList.remove('hidden');
    else m.classList.toggle('hidden');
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
