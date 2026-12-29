const detailRoot = document.querySelector('#product-detail');

const expandSizes = label => {
  const sizes = [];
  String(label || '').split('/').map(p => p.trim()).forEach(part => {
    const range = part.match(/^(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)$/);
    if (range) {
      const start = Number(range[1]);
      const end = Number(range[2]);
      const step = Number.isInteger(start) && Number.isInteger(end) ? 1 : 0.5;
      for (let s = start; s <= end; s += step) sizes.push(String(s));
    } else if (part && part !== 'CONSULTAR') {
      sizes.push(part);
    }
  });
  return [...new Set(sizes)];
};

const brandFor = product => product.name.toLowerCase().includes('nike') ? 'Nike' : 'Jordan';

const descriptionFor = (product, isEn) => {
  if (isEn) {
    return `${product.name} blends iconic street style with premium materials engineered for daily wear. Part of the curated 2026 footwear archive, available for ${product.audience.toLowerCase()} in selected EU sizes.`;
  }
  return `${product.name} combina una silueta urbana icónica con materiales seleccionados para uso diario. Forma parte del archivo 2026, disponible para ${product.audience.toLowerCase()} en las tallas EU indicadas.`;
};

if (detailRoot && typeof inventory !== 'undefined') {
  const requested = Number(new URLSearchParams(location.search).get('id'));
  const id = Number.isInteger(requested) && requested >= 0 && requested < inventory.length ? requested : 0;
  const prevId = (id - 1 + inventory.length) % inventory.length;
  const nextId = (id + 1) % inventory.length;
  const product = inventory[id];
  const sizes = expandSizes(product.sizes);
  const hasListedSizes = sizes.length > 0;
  const brand = brandFor(product);

  const rawGallery = (typeof sourceLinkPhotos !== 'undefined' && sourceLinkPhotos[id]?.length)
    ? sourceLinkPhotos[id].slice(0, 6)
    : (typeof galleries !== 'undefined' && galleries[id]?.length
        ? galleries[id].slice(0, 6)
        : [product.image]);
  const gallery = rawGallery.filter(Boolean);

  let selectedSize = '';

  const renderDetailView = () => {
    const isEn = window.RITMO_I18N && window.RITMO_I18N.getLang() === 'en';
    const money = window.RITMO_I18N ? window.RITMO_I18N.formatPrice : (p => p === null ? 'CONSULTAR' : `S/ ${p.toLocaleString('es-PE')}`);

    document.title = `${product.name} — Lil David Drops`;

    const breadcrumbEl = document.getElementById('mf-pdp-breadcrumb');
    if (breadcrumbEl) {
      breadcrumbEl.innerHTML = `<a href="index.html">${isEn ? 'HOME' : 'INICIO'}</a> / <a href="novedades.html">${brand.toUpperCase()}</a> / <span>${product.name.toUpperCase()}</span>`;
    }

    detailRoot.innerHTML = `
      <div class="mf-pdp-split">
        <!-- LEFT COLUMN: 360° VIEWER OR VERTICAL STACKED 6-IMAGE GALLERY -->
        <div class="mf-pdp-left detail-media">
          <div class="mf-pdp-stack">
            ${gallery.map((img, i) => `
              <div class="mf-pdp-stack-item">
                <img src="assets/${img}?v=20261221-v4" alt="${product.name} ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}">
              </div>
            `).join('')}
          </div>
        </div>

        <!-- RIGHT STICKY COLUMN: INFO, WHATSAPP PILL, SIZE CHIPS, DETAILS -->
        <div class="mf-pdp-right">
          <div class="mf-pdp-right-inner">
            <div class="mf-pdp-top-row">
              <div class="mf-pdp-badges">
                <span class="mf-badge">${product.audience.toUpperCase()}</span>
                <span class="mf-stock-badge">IN STOCK</span>
              </div>
              <div class="mf-pdp-nav-links">
                <a href="producto.html?id=${prevId}">&lt; ${isEn ? 'PREV' : 'ANT'}</a>
                <a href="producto.html?id=${nextId}">${isEn ? 'NEXT' : 'SIG'} &gt;</a>
              </div>
            </div>

            <h1 class="mf-pdp-title">${product.name}</h1>
            <div class="mf-pdp-sku-row">
              ${isEn ? 'Brand' : 'Marca'}: <strong>${brand}</strong> &nbsp;|&nbsp; SKU: <strong>${product.sku || 'ARCHIVE-2026'}</strong>
            </div>

            <div class="mf-pdp-price">${money(product.price)}</div>

            <p class="mf-pdp-desc">${descriptionFor(product, isEn)}</p>

            <button type="button" class="mf-whatsapp-pill" id="mf-wa-quick">
              <img src="assets/icono-whastapp.png" alt="" style="width:18px;height:18px;filter:brightness(0) invert(1);" />
              <span>${isEn ? 'Order via WhatsApp' : 'Quiero comprar por Whatsapp'}</span>
            </button>

            ${hasListedSizes ? `
              <div class="mf-size-label">
                <span>${isEn ? 'Size (EU)' : 'Talla (EU)'}</span>
                <button type="button" id="end-sizeguide-open" style="border:0;background:transparent;text-decoration:underline;font-size:11px;cursor:pointer;color:var(--text-light);">${isEn ? 'Size guide' : 'Guía de tallas'}</button>
              </div>
              <div class="mf-size-chips">
                ${sizes.map(sz => `<button type="button" class="mf-size-chip ${selectedSize === sz ? 'selected' : ''}" data-size="${sz}">EU ${sz}</button>`).join('')}
              </div>
            ` : `
              <p style="font-size:12px;color:var(--text-light);margin-bottom:16px;">${isEn ? 'Sizes to be confirmed via WhatsApp.' : 'Tallas por confirmar vía WhatsApp.'}</p>
            `}

            <button type="button" class="mf-btn-solid" id="end-pdp-whatsapp-btn" style="width:100%;" ${hasListedSizes && !selectedSize ? 'disabled' : ''}>
              ${selectedSize
                ? (isEn ? `ORDER VIA WHATSAPP · EU ${selectedSize}` : `PEDIR POR WHATSAPP · EU ${selectedSize}`)
                : (hasListedSizes
                    ? (isEn ? 'SELECT A SIZE' : 'SELECCIONA UNA TALLA')
                    : (isEn ? 'INQUIRE ON WHATSAPP' : 'CONSULTAR DISPONIBILIDAD'))}
            </button>
          </div>
        </div>
      </div>

      <!-- LOWER SPECS TABLE -->
      <div class="mf-pdp-tabs">
        <div class="mf-pdp-tab-bar">
          <button type="button" class="mf-pdp-tab-btn">${isEn ? 'Additional Information' : 'Información adicional'}</button>
        </div>
        <table class="mf-specs-table">
          <tbody>
            <tr><th>${isEn ? 'Brand' : 'Marca'}</th><td>${brand}</td></tr>
            <tr><th>${isEn ? 'Silhouette' : 'Silueta'}</th><td>${product.category}</td></tr>
            <tr><th>${isEn ? 'Audience' : 'Público'}</th><td>${product.audience}</td></tr>
            <tr><th>${isEn ? 'Available Sizes' : 'Tallas Disponibles'}</th><td>${product.sizes} EU</td></tr>
            <tr><th>SKU</th><td>${product.sku || 'ARCHIVE-2026'}</td></tr>
            <tr><th>${isEn ? 'Condition' : 'Estado'}</th><td>${isEn ? 'Brand New in Original Box (Deadstock)' : 'Nuevo en caja original (100% Auténtico)'}</td></tr>
          </tbody>
        </table>
      </div>
    `;

    // Mount 360° interactive viewer if this product ID has 360° frames;
    // otherwise keep the vertical 6-image gallery intact.
    if (window.STREETWAR_360_VIEWER) {
      window.STREETWAR_360_VIEWER.mount(detailRoot, id, product);
    }

    const waBtn = document.getElementById('end-pdp-whatsapp-btn');
    const waQuick = document.getElementById('mf-wa-quick');

    detailRoot.querySelectorAll('[data-size]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        detailRoot.querySelectorAll('[data-size]').forEach(b => b.classList.toggle('selected', b.dataset.size === selectedSize));
        if (waBtn) {
          waBtn.disabled = false;
          waBtn.textContent = isEn ? `ORDER VIA WHATSAPP · EU ${selectedSize}` : `PEDIR POR WHATSAPP · EU ${selectedSize}`;
        }
      });
    });

    const sendWhatsApp = () => {
      const msg = isEn
        ? `Hi, I want to order:\n\n*${product.name}*\n${selectedSize ? `Size: *EU ${selectedSize}*` : 'Size: *To confirm*'}\nPrice: *${money(product.price)}*\nSKU: ${product.sku || 'Archive'}`
        : `Hola, quiero comprar este modelo:\n\n*${product.name}*\n${selectedSize ? `Talla: *EU ${selectedSize}*` : 'Talla: *Por confirmar*'}\nPrecio: *${money(product.price)}*\nSKU: ${product.sku || 'Archivo'}`;
      if (window.openWhatsAppPicker) window.openWhatsAppPicker(msg);
      else window.open(`https://wa.me/51940640679?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    };

    waBtn?.addEventListener('click', sendWhatsApp);
    waQuick?.addEventListener('click', sendWhatsApp);

    document.getElementById('end-sizeguide-open')?.addEventListener('click', () => {
      document.getElementById('end-sizeguide-modal')?.classList.add('open');
    });
  };

  const renderRelated = () => {
    const relatedRoot = document.getElementById('related-products');
    if (!relatedRoot || !window.renderEndProductCard) return;
    const related = inventory.filter((p, idx) => idx !== id && (p.audience === product.audience || p.category === product.category)).slice(0, 6);
    relatedRoot.innerHTML = related.map(p => window.renderEndProductCard(p)).join('');
  };

  renderDetailView();
  renderRelated();
  window.addEventListener('languagechange', () => {
    renderDetailView();
    renderRelated();
  });
}
