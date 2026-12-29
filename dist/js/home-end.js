(() => {
  if (typeof inventory === 'undefined') return;

  const slides = Array.from(document.querySelectorAll('.mf-hero-slide'));
  const dots = Array.from(document.querySelectorAll('.mf-hero-dot'));
  let heroIdx = 0;

  const showHero = idx => {
    if (!slides.length) return;
    heroIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === heroIdx));
    dots.forEach((d, i) => d.classList.toggle('active', i === heroIdx));
  };

  document.getElementById('mf-hero-prev')?.addEventListener('click', () => showHero(heroIdx - 1));
  document.getElementById('mf-hero-next')?.addEventListener('click', () => showHero(heroIdx + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => showHero(i)));
  if (slides.length > 1) setInterval(() => showHero(heroIdx + 1), 6500);

  const renderHomeCarousels = () => {
    const arrivalsTrack = document.getElementById('mf-arrivals-track');
    const bestTrack = document.getElementById('mf-best-track');
    if (arrivalsTrack && window.renderEndProductCard) {
      arrivalsTrack.innerHTML = inventory.slice(0, 9).map(p => window.renderEndProductCard(p)).join('');
    }
    if (bestTrack && window.renderEndProductCard) {
      const excl = inventory.filter(p => typeof exclusiveProducts !== 'undefined' && exclusiveProducts.has(p.name));
      bestTrack.innerHTML = excl.slice(0, 9).map(p => window.renderEndProductCard(p)).join('');
    }
  };

  renderHomeCarousels();
  window.addEventListener('languagechange', renderHomeCarousels);

  document.querySelectorAll('[data-carousel-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const track = document.getElementById(btn.dataset.carouselTarget);
      if (!track) return;
      const dir = btn.dataset.dir === 'prev' ? -1 : 1;
      track.scrollBy({ left: dir * Math.max(track.clientWidth * 0.75, 320), behavior: 'smooth' });
    });
  });
})();
