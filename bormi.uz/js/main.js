// ===== DEMO MA'LUMOTLAR (Firebase ulanguncha) =====
const demoKategoriyalar = [
  { id: 1, nomi: "Elektronika", ikonka: "💻" },
  { id: 2, nomi: "Telefonlar",  ikonka: "📱" },
  { id: 3, nomi: "Televizorlar",ikonka: "📺" },
  { id: 4, nomi: "Kiyim",       ikonka: "👕" },
  { id: 5, nomi: "Mebel",       ikonka: "🪑" },
  { id: 6, nomi: "Avtomobil",   ikonka: "🚗" },
  { id: 7, nomi: "Oziq-ovqat",  ikonka: "🛒" },
  { id: 8, nomi: "Sport",       ikonka: "⚽" }
];

const demoMahsulotlar = [
  { id: 1, nomi: "iPhone 16 Pro Max", narx: 14000000, dokon: "1-do'kon", shahar: "Navoiy", rasm: "📱" },
  { id: 2, nomi: "iPhone 16 Pro Max", narx: 13700000, dokon: "2-do'kon", shahar: "Toshkent", rasm: "📱" },
  { id: 3, nomi: "Samsung Galaxy S25", narx: 11200000, dokon: "3-do'kon", shahar: "Samarqand", rasm: "📱" },
  { id: 4, nomi: "MacBook Air M3",    narx: 18500000, dokon: "4-do'kon", shahar: "Toshkent", rasm: "💻" },
  { id: 5, nomi: "LG 55\" 4K TV",     narx: 6500000,  dokon: "5-do'kon", shahar: "Buxoro", rasm: "📺" },
  { id: 6, nomi: "Artel 43\" Smart",  narx: 3200000,  dokon: "6-do'kon", shahar: "Namangan", rasm: "📺" },
  { id: 7, nomi: "Nike Air Max",      narx: 1200000,  dokon: "7-do'kon", shahar: "Toshkent", rasm: "👟" },
  { id: 8, nomi: "Ofis stoli",        narx: 1800000,  dokon: "8-do'kon", shahar: "Navoiy", rasm: "🪑" }
];

const demoDokonlar = [
  { id: 1, nomi: "TechnoPlus",  shahar: "Toshkent", vip: true,  mahsulotSoni: 245 },
  { id: 2, nomi: "Navoiy Elektronika", shahar: "Navoiy", vip: true, mahsulotSoni: 87 },
  { id: 3, nomi: "Samarqand Mall", shahar: "Samarqand", vip: false, mahsulotSoni: 132 },
  { id: 4, nomi: "Buxoro Texno", shahar: "Buxoro", vip: false, mahsulotSoni: 56 }
];

// ===== NARXNI FORMATLASH =====
function narxFmt(narx) {
  return new Intl.NumberFormat('uz-UZ').format(narx) + " so'm";
}

// ===== KATEGORIYALARNI CHIZISH =====
function chizKategoriyalar() {
  const box = document.getElementById('categories');
  if (!box) return;
  box.innerHTML = demoKategoriyalar.map(k => `
    <a href="qidiruv.html?kategoriya=${k.id}" class="category">
      <span class="category__icon">${k.ikonka}</span>
      <span class="category__name">${k.nomi}</span>
    </a>
  `).join('');
}

// ===== TOP MAHSULOTLARNI CHIZISH =====
function chizMahsulotlar() {
  const box = document.getElementById('topProducts');
  if (!box) return;
  box.innerHTML = demoMahsulotlar.map(m => `
    <a href="mahsulot.html?id=${m.id}" class="product">
      <div class="product__img">${m.rasm}</div>
      <div class="product__body">
        <div class="product__name">${m.nomi}</div>
        <div class="product__price">${narxFmt(m.narx)}</div>
        <div class="product__meta">${m.dokon} · ${m.shahar}</div>
      </div>
    </a>
  `).join('');
}

// ===== VIP DO'KONLARNI CHIZISH =====
function chizDokonlar() {
  const box = document.getElementById('vipShops');
  if (!box) return;
  const vip = demoDokonlar.filter(d => d.vip);
  box.innerHTML = vip.map(d => `
    <a href="dokon.html?id=${d.id}" class="shop">
      <div class="shop__logo">${d.nomi[0]}</div>
      <div>
        <div class="shop__name">${d.nomi} <span class="badge">VIP</span></div>
        <div class="shop__meta">${d.shahar} · ${d.mahsulotSoni} mahsulot</div>
      </div>
    </a>
  `).join('');
}

// ===== MOBIL MENYU =====
function initBurger() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (!burger || !nav) return;
  burger.addEventListener('click', () => nav.classList.toggle('is-open'));
}

// ===== QIDIRUV FORMASI =====
function initQidiruv() {
  const form = document.getElementById('searchForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    const q = document.getElementById('searchInput').value.trim();
    if (!q) { e.preventDefault(); return; }
  });
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  chizKategoriyalar();
  chizMahsulotlar();
  chizDokonlar();
  initBurger();
  initQidiruv();
});