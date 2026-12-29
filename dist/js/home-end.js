(() => {
  if (typeof inventory === 'undefined') return;

  // Hero Carousel
  const slides = Array.from(document.querySelectorAll('.end-hero-slide'));
  let heroIdx = 0;
  const showHero = idx => {
    heroIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === heroIdx));
  };
  document.getElementById('end-hero-prev')?.addEventListener('click', () => showHero(heroIdx - 1));
  document.getElementById('end-hero-next')?.addEventListener('click', () => showHero(heroIdx + 1));
  if (slides.length > 1) {
    setInterval(() => showHero(heroIdx + 1), 6500);
  }

  // Render New Arrivals & New Launches Carousels from real inventory
  const renderHomeCarousels = () => {
    const arrivalsTrack = document.getElementById('end-arrivals-track');
    const launchesTrack = document.getElementById('end-launches-track');
    if (arrivalsTrack && window.renderEndProductCard) {
      arrivalsTrack.innerHTML = inventory.slice(0, 12).map(p => window.renderEndProductCard(p)).join('');
    }
    if (launchesTrack && window.renderEndProductCard) {
      const excl = inventory.filter(p => typeof exclusiveProducts !== 'undefined' && exclusiveProducts.has(p.name));
      launchesTrack.innerHTML = excl.slice(0, 12).map(p => window.renderEndProductCard(p)).join('');
    }
  };

  renderHomeCarousels();
  window.addEventListener('languagechange', renderHomeCarousels);

  // Horizontal carousel scroll buttons
  document.querySelectorAll('[data-carousel-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const track = document.getElementById(btn.dataset.carouselTarget);
      if (!track) return;
      const dir = btn.dataset.dir === 'prev' ? -1 : 1;
      track.scrollBy({ left: dir * Math.max(track.clientWidth * 0.75, 320), behavior: 'smooth' });
    });
  });
})();
