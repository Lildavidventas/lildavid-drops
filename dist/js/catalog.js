(() => {
  const current = location.pathname.split('/').pop() || 'index.html';
  const searchQuery = (new URLSearchParams(location.search).get('q') || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const getLang = () => (window.RITMO_I18N && window.RITMO_I18N.getLang()) || 'es';
  const isEn = () => getLang() === 'en';

  const closeDrawer = () => {
    document.getElementById('mf-drawer-backdrop')?.classList.remove('open');
    document.getElementById('mf-mobile-drawer')?.classList.remove('open');
  };

  const openDrawer = () => {
    document.getElementById('mf-drawer-backdrop')?.classList.add('open');
    document.getElementById('mf-mobile-drawer')?.classList.add('open');
  };

  const marqueeHtml = (items) => `
    <div class="mf-marquee">
      <div class="mf-marquee-track">
        ${[...items, ...items, ...items].map((txt, idx) => {
          const cls = idx % 3 === 0 ? 'mf-mq-solid' : (idx % 3 === 1 ? 'mf-mq-outline' : 'mf-mq-teal');
          return `<span class="${cls}">${txt}</span>`;
        }).join('')}
      </div>
    </div>`;

  function applyDataEnTranslations(en) {
    document.querySelectorAll('[data-en]').forEach(el => {
      if (!el.dataset.es) el.dataset.es = el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.es;
    });
  }

  function renderHeaderAndFooter() {
    const en = isEn();
    const navItems = [
      { href: 'novedades.html', label: en ? 'NEW IN' : 'NOVEDADES' },
      { href: 'hombre.html', label: en ? 'MEN' : 'HOMBRE' },
      { href: 'mujer.html', label: en ? 'WOMEN' : 'MUJER' },
      { href: 'ninos.html', label: en ? 'KIDS' : 'NIÑOS' },
      { href: 'ofertas.html', label: en ? 'SALE' : 'OFERTAS' },
      { href: 'editorial.html', label: 'EDITORIAL' },
      { href: 'tiendas.html', label: en ? 'STORES' : 'TIENDAS' }
    ];

    const topMarquee = en
      ? ['SHIPPING ACROSS PERÚ & USA DIRECT IMPORT', '100% AUTHENTIC DEADSTOCK SNEAKERS', 'ORDER DIRECTLY VIA WHATSAPP']
      : ['ENVÍOS A TODO EL PERÚ · IMPORTACIÓN DIRECTA USA', 'ZAPATILLAS 100% AUTÉNTICAS EN CAJA ORIGINAL', 'PEDIDOS DIRECTOS POR WHATSAPP'];

    const bottomMarquee = en
      ? ['THE REAL ARCHIVE', '100% AUTHENTIC', 'JORDAN & NIKE']
      : ['LA VERDADERA MERCA', '100% AUTÉNTICO', 'JORDAN & NIKE'];

    const siteHeader = document.getElementById('site-header');
    if (siteHeader) {
      siteHeader.innerHTML = `
        ${marqueeHtml(topMarquee)}
        <header class="mf-header">
          <div class="mf-header-inner">
            <a href="index.html" class="mf-logo" aria-label="Lil David Drops">
              <img src="assets/logo.png?v=20261206" alt="Lil David" />
            </a>
            <nav class="mf-nav" aria-label="${en ? 'Primary navigation' : 'Navegación principal'}">
              ${navItems.map(item => `<a href="${item.href}" class="mf-nav-link ${current === item.href ? 'active' : ''}">${item.label}</a>`).join('')}
            </nav>
            <div class="mf-header-right">
              <div class="mf-search-wrap">
                <form class="mf-search-form" role="search" action="novedades.html">
                  <label class="sr-only" for="mf-search-input">${en ? 'Search' : 'Buscar'}</label>
                  <input id="mf-search-input" name="q" type="search" autocomplete="off" placeholder="${en ? 'Search model...' : 'Buscar modelo...'}" value="${searchQuery}">
                  <button type="submit" aria-label="${en ? 'Search' : 'Buscar'}">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  </button>
                </form>
              </div>
              <div class="mf-lang-pills" role="group" aria-label="Language & Currency">
                <button type="button" class="mf-lang-pill ${!en ? 'active' : ''}" data-lang-btn="es">PE · S/</button>
                <button type="button" class="mf-lang-pill ${en ? 'active' : ''}" data-lang-btn="en">US · $</button>
              </div>
              <button type="button" class="mf-menu-btn" id="mf-mobile-menu-btn" aria-label="${en ? 'Menu' : 'Menú'}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </button>
            </div>
          </div>
        </header>
      `;
    }

    const siteFooter = document.getElementById('site-footer');
    if (siteFooter) {
      siteFooter.innerHTML = `
        ${marqueeHtml(bottomMarquee)}
        <footer class="mf-footer">
          <div class="mf-footer-grid">
            <div class="mf-footer-col">
              <h4>${en ? 'CATALOG' : 'CATÁLOGO'}</h4>
              <ul>
                <li><a href="novedades.html">${en ? 'New Arrivals' : 'Nuevos Ingresos'}</a></li>
                <li><a href="hombre.html">${en ? 'Men' : 'Hombre'}</a></li>
                <li><a href="mujer.html">${en ? 'Women' : 'Mujer'}</a></li>
                <li><a href="ninos.html">${en ? 'Kids & GS' : 'Niños & GS'}</a></li>
                <li><a href="ofertas.html">${en ? 'Sale' : 'Ofertas'}</a></li>
              </ul>
            </div>
            <div class="mf-footer-col">
              <h4>${en ? 'INFORMATION' : 'INFORMACIÓN'}</h4>
              <ul>
                <li><a href="editorial.html">Editorial</a></li>
                <li><a href="tiendas.html">${en ? 'Stores & Shipping' : 'Tiendas y Envíos'}</a></li>
                <li><a href="novedades.html?filter=exclusive">${en ? 'Exclusive Drops' : 'Drops Exclusivos'}</a></li>
              </ul>
            </div>
            <div class="mf-footer-col mf-footer-center">
              <img src="assets/logo.png?v=20261206" alt="Lil David" />
              <span style="font-size:12px;color:#AAAAAA;">${en ? 'Direct Concierge · USA & Perú' : 'Atención Directa · USA & Perú'}</span>
              <a href="https://wa.me/51940640679" target="_blank" rel="noopener" class="mf-footer-phone">+51 940-640-679</a>
              <a href="https://wa.me/13017933122" target="_blank" rel="noopener" style="font-size:12px;color:#CCCCCC;">USA: +1 (301) 793-3122</a>
            </div>
            <div class="mf-footer-col">
              <h4>${en ? 'CURRENCY & LANGUAGE' : 'IDIOMA Y MONEDA'}</h4>
              <div class="mf-lang-pills" role="group" aria-label="Language & Currency" style="margin-bottom:14px;">
                <button type="button" class="mf-lang-pill ${!en ? 'active' : ''}" data-lang-btn="es">PE · PEN (S/)</button>
                <button type="button" class="mf-lang-pill ${en ? 'active' : ''}" data-lang-btn="en">US · USD ($)</button>
              </div>
              <p style="margin:0;font-size:12px;color:#888888;">${en ? '100% Authentic Deadstock Sneakers in original box.' : 'Zapatillas 100% auténticas nuevas en caja original.'}</p>
            </div>
          </div>
          <div class="mf-footer-bottom">
            <span>Copyright © 2026 LIL DAVID DROPS. ${en ? 'All rights reserved.' : 'Todos los derechos reservados.'}</span>
            <span>JORDAN · NIKE · STREETWEAR ARCHIVE</span>
          </div>
        </footer>
      `;
    }

    if (!document.getElementById('mf-drawer-backdrop')) {
      document.body.insertAdjacentHTML('beforeend', `
        <div class="mf-drawer-backdrop" id="mf-drawer-backdrop"></div>
        <aside class="mf-drawer" id="mf-mobile-drawer" aria-label="Menu">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
            <img src="assets/logo.png?v=20261206" alt="Lil David" style="height:36px;width:auto;" />
            <button type="button" id="mf-close-drawer" style="border:0;background:transparent;color:#fff;font-size:26px;cursor:pointer;">&times;</button>
          </div>
          <form class="mf-search-form" style="width:100%;margin-bottom:20px;position:relative;" role="search" action="novedades.html">
            <input name="q" type="search" placeholder="${en ? 'Search model...' : 'Buscar modelo...'}" value="${searchQuery}">
            <button type="submit" aria-label="Search">⌕</button>
          </form>
          <nav style="display:flex;flex-direction:column;gap:14px;">
            ${navItems.map(item => `<a href="${item.href}" class="mf-nav-link" style="font-size:14px;">${item.label}</a>`).join('')}
          </nav>
        </aside>
      `);
    }

    document.getElementById('mf-mobile-menu-btn')?.addEventListener('click', openDrawer);
    document.getElementById('mf-drawer-backdrop')?.addEventListener('click', closeDrawer);
    document.getElementById('mf-close-drawer')?.addEventListener('click', closeDrawer);

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (window.RITMO_I18N) window.RITMO_I18N.setLanguage(btn.dataset.langBtn);
      });
    });

    applyDataEnTranslations(en);
  }

  renderHeaderAndFooter();
  window.addEventListener('languagechange', renderHeaderAndFooter);

  if (!document.querySelector('script[src*="search.js"]')) {
    const s = document.createElement('script');
    s.src = 'js/search.js?v=20261229-mafia';
    document.head.append(s);
  }
})();
