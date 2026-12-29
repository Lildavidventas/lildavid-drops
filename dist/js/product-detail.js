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

    const breadcrumbEl = document.getElementById('end-pdp-breadcrumb');
    if (breadcrumbEl) {
      breadcrumbEl.innerHTML = `<a href="index.html">${isEn ? 'HOME' : 'INICIO'}</a> / <a href="novedades.html">${isEn ? 'FOOTWEAR' : 'CALZADO'}</a> / <span>${brand.toUpperCase()}</span> / <span>${product.name.toUpperCase()}</span>`;
    }

    const heroImg = gallery[0] || product.image;
    const subShots = gallery.slice(1);

    detailRoot.innerHTML = `
      <div class="end-pdp-grid">
        <!-- LEFT STICKY COLUMN -->
        <div class="end-pdp-left">
          <a href="novedades.html?q=${encodeURIComponent(brand)}" class="end-pdp-brand">${brand}</a>
          <h1 class="end-pdp-title">${product.name}</h1>
          <div class="end-pdp-price">${money(product.price)}</div>

          <div class="end-pdp-accordion is-open">
            <button type="button" class="end-pdp-acc-btn">
              <span>${isEn ? 'DESCRIPTION' : 'DESCRIPCIÓN'}</span>
              <span>−</span>
            </button>
            <div class="end-pdp-acc-body">
              <p style="margin:0;">${descriptionFor(product, isEn)}</p>
              <ul class="end-pdp-specs">
                <li><span>${isEn ? 'BRAND' : 'MARCA'}</span>${brand}</li>
                <li><span>${isEn ? 'SILHOUETTE' : 'SILUETA'}</span>${product.category}</li>
                <li><span>${isEn ? 'AUDIENCE' : 'PÚBLICO'}</span>${product.audience}</li>
                <li><span>${isEn ? 'STYLE CODE' : 'CÓDIGO SKU'}</span>${product.sku || 'ARCHIVE-2026'}</li>
              </ul>
            </div>
          </div>

          <div class="end-pdp-accordion">
            <button type="button" class="end-pdp-acc-btn">
              <span>${isEn ? 'SIZING' : 'TALLAS Y CALCE'}</span>
              <span>+</span>
            </button>
            <div class="end-pdp-acc-body">
              ${isEn
                ? `Listed in European (EU) sizing. Available range: ${product.sizes}. Standard Nike/Jordan true-to-size fit.`
                : `Presentado en tallaje europeo (EU). Curva disponible: ${product.sizes}. Horma estándar fiel a la talla.`}
            </div>
          </div>

          <div class="end-pdp-accordion">
            <button type="button" class="end-pdp-acc-btn">
              <span>${isEn ? 'SHIPPING & RETURNS' : 'ENVÍOS Y DEVOLUCIONES'}</span>
              <span>+</span>
            </button>
            <div class="end-pdp-acc-body">
              ${isEn
                ? 'Direct coordination for local delivery in Perú (Olva / Shalom) and import drops from the USA.'
                : 'Coordinación directa para envíos a todo el Perú (Olva / Shalom / entrega local) e importación desde EE.UU.'}
            </div>
          </div>

          <div class="end-pdp-accordion">
            <button type="button" class="end-pdp-acc-btn">
              <span>${isEn ? 'PAYMENTS' : 'PAGOS'}</span>
              <span>+</span>
            </button>
            <div class="end-pdp-acc-body">
              ${isEn
                ? 'Confirm stock and payment method directly with our WhatsApp concierge (USA & Perú).'
                : 'Confirma disponibilidad y método de pago directamente con nuestro asesor vía WhatsApp (USA y Perú).'}
            </div>
          </div>
        </div>

        <!-- CENTER SCROLLABLE GALLERY (OR 360° VIEWER IF AVAILABLE) -->
        <div class="end-pdp-gallery detail-media">
          <div class="end-pdp-hero-shot">
            <img src="assets/${heroImg}?v=20261221-v4" alt="${product.name}" id="end-pdp-main-img">
            <button type="button" class="end-pdp-zoom-btn" id="end-pdp-zoom-btn" aria-label="${isEn ? 'Zoom image' : 'Ampliar imagen'}">+</button>
          </div>
          ${subShots.length ? `
            <div class="end-pdp-subgrid">
              ${subShots.map((img, i) => `
                <div class="end-pdp-subshot" data-zoom-src="assets/${img}?v=20261221-v4">
                  <img src="assets/${img}?v=20261221-v4" alt="${product.name} ${i + 2}" loading="lazy">
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <!-- RIGHT STICKY PURCHASE PANEL -->
        <div class="end-pdp-right">
          <div class="end-pdp-swatch-row">
            <div class="end-pdp-swatch">
              <img src="assets/${heroImg}?v=20261221-v4" alt="${product.name}">
            </div>
          </div>
          <div class="end-pdp-meta-row">
            <span class="end-pdp-audience">${product.audience.toUpperCase()} · ${product.category.toUpperCase()}</span>
            <button type="button" class="end-pdp-sizeguide-btn" id="end-sizeguide-open">${isEn ? 'Size guide' : 'Guía de tallas'}</button>
          </div>

          ${hasListedSizes ? `
            <div class="end-size-drawer">
              <div class="end-size-drawer-head">
                <span>${isEn ? 'MAKE A SELECTION (EU)' : 'SELECCIONA UNA TALLA (EU)'}</span>
                <span>${selectedSize ? `EU ${selectedSize}` : ''}</span>
              </div>
              <div class="end-size-rows">
                ${sizes.map(sz => `<button type="button" class="end-size-row-btn ${selectedSize === sz ? 'selected' : ''}" data-size="${sz}">EU ${sz}</button>`).join('')}
              </div>
            </div>
          ` : `
            <div class="end-size-drawer" style="padding:14px;font-size:12px;color:var(--color-graphite);">
              ${isEn ? 'Sizes to be confirmed. Message us on WhatsApp to check current availability.' : 'Tallas por confirmar. Escríbenos por WhatsApp para consultar disponibilidad.'}
            </div>
          `}

          <div class="end-pdp-cta-row">
            <button type="button" class="end-btn" id="end-pdp-whatsapp-btn" ${hasListedSizes && !selectedSize ? 'disabled' : ''}>
              ${selectedSize
                ? (isEn ? `ORDER VIA WHATSAPP · EU ${selectedSize}` : `PEDIR POR WHATSAPP · EU ${selectedSize}`)
                : (hasListedSizes
                    ? (isEn ? 'SELECT A SIZE' : 'SELECCIONA UNA TALLA')
                    : (isEn ? 'INQUIRE ON WHATSAPP' : 'CONSULTAR DISPONIBILIDAD'))}
            </button>
          </div>

          <p class="end-pdp-note">
            ${isEn ? 'Direct WhatsApp order with USA & Perú concierge.' : 'Pedido directo por WhatsApp con atención en USA y Perú.'}
          </p>
        </div>
      </div>
    `;

    // Mount 360° interactive viewer if this product ID has 360° frames;
    // otherwise keep the 6-image gallery intact.
    if (window.STREETWAR_360_VIEWER) {
      window.STREETWAR_360_VIEWER.mount(detailRoot, id, product);
    }

    // Accordions
    detailRoot.querySelectorAll('.end-pdp-acc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const acc = btn.closest('.end-pdp-accordion');
        const open = acc.classList.toggle('is-open');
        btn.querySelector('span:last-child').textContent = open ? '−' : '+';
      });
    });

    // Size selection
    const waBtn = document.getElementById('end-pdp-whatsapp-btn');
    detailRoot.querySelectorAll('[data-size]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        detailRoot.querySelectorAll('[data-size]').forEach(b => b.classList.toggle('selected', b.dataset.size === selectedSize));
        const headVal = detailRoot.querySelector('.end-size-drawer-head span:last-child');
        if (headVal) headVal.textContent = `EU ${selectedSize}`;
        if (waBtn) {
          waBtn.disabled = false;
          waBtn.textContent = isEn ? `ORDER VIA WHATSAPP · EU ${selectedSize}` : `PEDIR POR WHATSAPP · EU ${selectedSize}`;
        }
      });
    });

    // WhatsApp CTA
    waBtn?.addEventListener('click', () => {
      const msg = isEn
        ? `Hi, I want to order:\n\n*${product.name}*\n${selectedSize ? `Size: *EU ${selectedSize}*` : 'Size: *To confirm*'}\nPrice: *${money(product.price)}*\nSKU: ${product.sku || 'Archive'}`
        : `Hola, quiero comprar este modelo:\n\n*${product.name}*\n${selectedSize ? `Talla: *EU ${selectedSize}*` : 'Talla: *Por confirmar*'}\nPrecio: *${money(product.price)}*\nSKU: ${product.sku || 'Archivo'}`;
      if (window.openWhatsAppPicker) window.openWhatsAppPicker(msg);
      else window.open(`https://wa.me/51940640679?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });

    // Zoom modal (for non-360° gallery images)
    const openZoom = src => {
      const modal = document.getElementById('end-zoom-modal');
      const img = document.getElementById('end-zoom-modal-img');
      if (modal && img) {
        img.src = src;
        modal.classList.add('open');
      }
    };
    document.getElementById('end-pdp-zoom-btn')?.addEventListener('click', () => {
      const mainImg = document.getElementById('end-pdp-main-img');
      if (mainImg) openZoom(mainImg.src);
    });
    detailRoot.querySelectorAll('[data-zoom-src]').forEach(el => {
      el.addEventListener('click', () => openZoom(el.dataset.zoomSrc));
    });

    // Size guide modal
    document.getElementById('end-sizeguide-open')?.addEventListener('click', () => {
      document.getElementById('end-sizeguide-modal')?.classList.add('open');
    });
  };

  const renderRelated = () => {
    const relatedRoot = document.getElementById('related-products');
    if (!relatedRoot || !window.renderEndProductCard) return;
    const related = inventory.filter((p, idx) => idx !== id && (p.audience === product.audience || p.category === product.category)).slice(0, 8);
    relatedRoot.innerHTML = related.map(p => window.renderEndProductCard(p)).join('');
  };

  renderDetailView();
  renderRelated();
  window.addEventListener('languagechange', () => {
    renderDetailView();
    renderRelated();
  });
}
