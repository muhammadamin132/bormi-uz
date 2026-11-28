// ===== MOBIL MENYU =====
function initBurger() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (!burger || !nav) return;
  burger.addEventListener('click', () => nav.classList.toggle('is-open'));
}

// ===== MUNDARIJA SILLIQ O'TISH =====
function initToc() {
  document.querySelectorAll('.legal__toc a').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', id);
    });
  });
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  initBurger();
  initToc();
});