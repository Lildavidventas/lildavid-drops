(() => {
  const current = location.pathname.split('/').pop() || 'index.html';
  const searchQuery = (new URLSearchParams(location.search).get('q') || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const getLang = () => (window.RITMO_I18N && window.RITMO_I18N.getLang()) || 'es';
  const isEn = () => getLang() === 'en';

  const closeAllDrawers = () => {
    document.getElementById('end-drawer-backdrop')?.classList.remove('open');
    document.querySelectorAll('.end-drawer').forEach(d => d.classList.remove('open'));
  };

  const openDrawer = drawerId => {
    closeAllDrawers();
    document.getElementById('end-drawer-backdrop')?.classList.add('open');
    document.getElementById(drawerId)?.classList.add('open');
  };

  function renderHeaderAndFooter() {
    const en = isEn();
    const navItems = [
      { href: 'ofertas.html', label: en ? 'Sale' : 'Ofertas', sale: true },
      { href: 'novedades.html', label: en ? 'New In' : 'Novedades' },
      { href: 'hombre.html', label: en ? 'Men' : 'Hombre' },
      { href: 'mujer.html', label: en ? 'Women' : 'Mujer' },
      { href: 'ninos.html', label: en ? 'Kids' : 'Niños' },
      { href: 'editorial.html', label: 'Editorial' },
      { href: 'tiendas.html', label: en ? 'Stores' : 'Tiendas' }
    ];

    const tickerItems = en
      ? ['NEW IN: JORDAN RETRO 4, AIR JORDAN 1 & NIKE ARCHIVE', 'DIRECT WHATSAPP ORDERS: USA & PERÚ SHIPPING', 'CURATED SNEAKER CATALOG 2026', 'EXTRA SELECTION IN SALE']
      : ['NOVEDADES: JORDAN RETRO 4, AIR JORDAN 1 Y ARCHIVO NIKE', 'PEDIDOS DIRECTOS POR WHATSAPP: ENVÍOS USA Y PERÚ', 'CATÁLOGO CURADO DE SNEAKERS 2026', 'SELECCIÓN ESPECIAL EN OFERTAS'];

    const siteHeader = document.getElementById('site-header');
    if (siteHeader) {
      siteHeader.innerHTML = `
        <div class="end-ticker" aria-label="Promotions">
          <div class="end-ticker-track">
            ${[...tickerItems, ...tickerItems].map((txt, idx) => `<span>${txt}</span>${idx < 7 ? '<span class="end-ticker-dot">·</span>' : ''}`).join('')}
          </div>
        </div>
        <header class="end-header" id="end-main-header">
          <div class="end-header-inner">
            <div class="end-header-left">
              <button type="button" class="end-menu-btn" id="end-mobile-menu-btn" aria-label="${en ? 'Open menu' : 'Abrir menú'}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </button>
              <nav class="end-nav" aria-label="${en ? 'Primary navigation' : 'Navegación principal'}">
                ${navItems.map(item => `<a href="${item.href}" class="end-nav-link ${item.sale ? 'is-sale' : ''} ${current === item.href ? 'active' : ''}" data-megamenu-trigger>${item.label}</a>`).join('')}
              </nav>
            </div>
            <a href="index.html" class="end-logo" aria-label="Lil David Drops"><img src="assets/logo.png?v=20261206" alt="Lil David" /></a>
            <div class="end-header-right">
              <form class="end-search-form" role="search" action="novedades.html">
                <label class="sr-only" for="end-search-input">${en ? 'Search' : 'Buscar'}</label>
                <input id="end-search-input" name="q" type="search" autocomplete="off" placeholder="${en ? 'Search' : 'Buscar'}" value="${searchQuery}">
                <button type="submit" aria-label="${en ? 'Search' : 'Buscar'}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </button>
              </form>
              <div class="end-lang-pills" role="group" aria-label="Language & Currency">
                <button type="button" class="end-lang-pill ${!en ? 'active' : ''}" data-lang-btn="es">PE · S/</button>
                <button type="button" class="end-lang-pill ${en ? 'active' : ''}" data-lang-btn="en">US · $</button>
              </div>
            </div>
          </div>
          <div class="end-megamenu" id="end-megamenu">
            <div class="end-container end-megamenu-grid">
              <div>
                <h4>${en ? 'HIGHLIGHTS' : 'DESTACADOS'}</h4>
                <ul>
                  <li><a href="novedades.html">${en ? 'New Arrivals' : 'Nuevos Ingresos'}</a></li>
                  <li><a href="novedades.html?filter=exclusive">${en ? 'Exclusive Drops' : 'Drops Exclusivos'}</a></li>
                  <li><a href="ofertas.html">${en ? 'Sale Selection' : 'Selección en Oferta'}</a></li>
                  <li><a href="editorial.html">${en ? 'Editorial & Features' : 'Editorial y Lookbooks'}</a></li>
                </ul>
              </div>
              <div>
                <h4>${en ? 'SILHOUETTES' : 'SILUETAS'}</h4>
                <ul>
                  <li><a href="novedades.html?q=Jordan%204">Air Jordan 4</a></li>
                  <li><a href="novedades.html?q=Jordan%201">Air Jordan 1</a></li>
                  <li><a href="novedades.html?q=Air%20Force">Nike Air Force 1</a></li>
                  <li><a href="novedades.html?q=Air%20Max">Nike Air Max</a></li>
                </ul>
              </div>
              <div>
                <h4>${en ? 'SHOP BY' : 'CATEGORÍAS'}</h4>
                <ul>
                  <li><a href="hombre.html">${en ? 'Menswear Footwear' : 'Calzado Hombre'}</a></li>
                  <li><a href="mujer.html">${en ? 'Womenswear Footwear' : 'Calzado Mujer'}</a></li>
                  <li><a href="ninos.html">${en ? 'Kids & GS' : 'Niños y GS'}</a></li>
                  <li><a href="tiendas.html">${en ? 'Stores & Contact' : 'Tiendas y Contacto'}</a></li>
                </ul>
              </div>
              <a href="novedades.html" class="end-megamenu-feature">
                <img src="assets/jordan-4-amazonas-product.webp" alt="Featured Release">
                <span>${en ? 'EXPLORE THE ARCHIVE →' : 'EXPLORAR EL ARCHIVO →'}</span>
              </a>
            </div>
          </div>
        </header>
      `;
    }

    const siteFooter = document.getElementById('site-footer');
    if (siteFooter) {
      siteFooter.innerHTML = `
        <footer class="end-footer">
          <div class="end-container">
            <div class="end-footer-cols" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr));">
              <div class="end-footer-col">
                <h4>${en ? 'CATALOG' : 'CATÁLOGO'}</h4>
                <ul>
                  <li><a href="novedades.html">${en ? 'New Arrivals' : 'Novedades'}</a></li>
                  <li><a href="hombre.html">${en ? 'Men' : 'Hombre'}</a></li>
                  <li><a href="mujer.html">${en ? 'Women' : 'Mujer'}</a></li>
                  <li><a href="ninos.html">${en ? 'Kids & GS' : 'Niños y GS'}</a></li>
                  <li><a href="ofertas.html">${en ? 'Sale' : 'Ofertas'}</a></li>
                </ul>
              </div>
              <div class="end-footer-col">
                <h4>${en ? 'INFORMATION' : 'INFORMACIÓN'}</h4>
                <ul>
                  <li><a href="editorial.html">Editorial</a></li>
                  <li><a href="tiendas.html">${en ? 'Stores & Shipping' : 'Tiendas y Envíos'}</a></li>
                  <li><a href="novedades.html?filter=exclusive">${en ? 'Exclusive Drops' : 'Drops Exclusivos'}</a></li>
                </ul>
              </div>
              <div class="end-footer-col">
                <h4>${en ? 'DIRECT WHATSAPP' : 'WHATSAPP DIRECTO'}</h4>
                <ul>
                  <li><a href="https://wa.me/13017933122" target="_blank" rel="noopener">USA: +1 (301) 793-3122</a></li>
                  <li><a href="https://wa.me/51940640679" target="_blank" rel="noopener">Perú: +51 940 640 679</a></li>
                </ul>
              </div>
            </div>
            <div class="end-footer-bottom">
              <div class="end-footer-legal">
                <span class="end-footer-wordmark"><img src="assets/logo.png?v=20261206" alt="Lil David" /></span>
                <span>${en ? '100% Authentic Deadstock Sneakers · USA & Perú' : 'Zapatillas 100% Auténticas en Caja Original · USA y Perú'}</span>
              </div>
              <div class="end-footer-right">
                <div class="end-lang-pills" role="group" aria-label="Language & Currency">
                  <button type="button" class="end-lang-pill ${!en ? 'active' : ''}" data-lang-btn="es">PE · PEN (S/)</button>
                  <button type="button" class="end-lang-pill ${en ? 'active' : ''}" data-lang-btn="en">US · USD ($)</button>
                </div>
                <span>© 2026 LIL DAVID DROPS</span>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    if (!document.getElementById('end-drawer-backdrop')) {
      document.body.insertAdjacentHTML('beforeend', `
        <div class="end-drawer-backdrop" id="end-drawer-backdrop"></div>
        <aside class="end-drawer is-left" id="end-mobile-drawer" aria-label="Menu">
          <div class="end-drawer-head">
            <span class="end-footer-wordmark"><img src="assets/logo.png?v=20261206" alt="Lil David" /></span>
            <button type="button" class="end-drawer-close" data-close-drawer>&times;</button>
          </div>
          <div class="end-drawer-body">
            <form class="end-search-form" style="display:flex;width:100%;margin-bottom:20px;" role="search" action="novedades.html">
              <input name="q" type="search" placeholder="${en ? 'Search' : 'Buscar'}" value="${searchQuery}">
              <button type="submit" aria-label="Search">⌕</button>
            </form>
            <nav style="display:flex;flex-direction:column;gap:14px;">
              ${navItems.map(item => `<a href="${item.href}" style="font-size:15px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;${item.sale ? 'color:var(--color-sale);' : ''}">${item.label}</a>`).join('')}
            </nav>
          </div>
        </aside>
      `);
    }

    const header = document.getElementById('end-main-header');
    if (header) {
      let menuTimer;
      header.querySelectorAll('[data-megamenu-trigger]').forEach(link => {
        link.addEventListener('mouseenter', () => {
          clearTimeout(menuTimer);
          header.classList.add('megamenu-open');
        });
      });
      header.addEventListener('mouseleave', () => {
        menuTimer = setTimeout(() => header.classList.remove('megamenu-open'), 120);
      });
    }

    document.getElementById('end-mobile-menu-btn')?.addEventListener('click', () => openDrawer('end-mobile-drawer'));
    document.getElementById('end-drawer-backdrop')?.addEventListener('click', closeAllDrawers);
    document.querySelectorAll('[data-close-drawer]').forEach(btn => btn.addEventListener('click', closeAllDrawers));

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.RITMO_I18N) window.RITMO_I18N.setLanguage(btn.dataset.langBtn);
      });
    });

    applyDataEnTranslations(en);
  }

  function applyDataEnTranslations(en) {
    document.querySelectorAll('[data-en]').forEach(el => {
      if (!el.dataset.es) el.dataset.es = el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.es;
    });
  }

  renderHeaderAndFooter();
  window.addEventListener('languagechange', renderHeaderAndFooter);

  if (!document.querySelector('script[src*="search.js"]')) {
    const s = document.createElement('script');
    s.src = 'js/search.js?v=20261229-clean';
    document.head.append(s);
  }
})();
