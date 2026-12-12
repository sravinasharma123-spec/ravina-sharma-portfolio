// Mobile menu
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
  btn.textContent = open ? 'Close' : 'Menu';
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = 'Menu';
}));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Count up the Search Console numbers when they scroll into view
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const counters = document.querySelectorAll('[data-count]');
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const end = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.dec || '0', 10);
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const tick = now => {
        const t = Math.min((now - start) / 1000, 1);
        el.textContent = (end * (1 - Math.pow(1 - t, 3))).toFixed(dec) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => io.observe(c));
}

// Resume: browsers block data: URLs in new tabs, so turn the embedded PDF into a blob URL
function pdfBlobUrl(href){
  const b64 = href.split(',')[1];
  const bin = atob(b64), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
}
const viewLink = document.getElementById('resume-view');
const dlLink = document.getElementById('resume-download');
if (viewLink && viewLink.href.startsWith('data:')) {
  viewLink.addEventListener('click', e => {
    e.preventDefault();
    window.open(pdfBlobUrl(viewLink.href), '_blank');
  });
}
if (dlLink && dlLink.href.startsWith('data:')) {
  dlLink.addEventListener('click', e => {
    e.preventDefault();
    const a = document.createElement('a');
    a.href = pdfBlobUrl(dlLink.href);
    a.download = 'Ravina-Sharma-Resume.pdf';
    document.body.appendChild(a); a.click(); a.remove();
  });
}
