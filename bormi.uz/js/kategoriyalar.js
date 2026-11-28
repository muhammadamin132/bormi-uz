// ===== DEMO MA'LUMOTLAR =====
const demoKategoriyalar = [
  { id: 1, nomi: "Elektronika", ikonka: "💻" },
  { id: 2, nomi: "Telefonlar",  ikonka: "📱" },
  { id: 3, nomi: "Televizorlar",ikonka: "📺" },
  { id: 4, nomi: "Kiyim",       ikonka: "👕" },
  { id: 5, nomi: "Mebel",       ikonka: "🪑" },
  { id: 6, nomi: "Avtomobil",   ikonka: "🚗" },
  { id: 7, nomi: "Oziq-ovqat",  ikonka: "🛒" },
  { id: 8, nomi: "Sport",       ikonka: "⚽" },
  { id: 9, nomi: "Go'zallik",   ikonka: "💄" },
  { id: 10, nomi: "Bolalar",    ikonka: "🧸" },
  { id: 11, nomi: "Kitoblar",   ikonka: "📚" },
  { id: 12, nomi: "Uy-ro'zg'or",ikonka: "🏠" }
];

const barchaMahsulotlar = [
  { id: 1,  nomi: "iPhone 16 Pro Max",    narx: 14000000, kategoriya: 2, dokon: "1-do'kon", shahar: "Navoiy",    rasm: "📱" },
  { id: 2,  nomi: "iPhone 16 Pro Max",    narx: 13700000, kategoriya: 2, dokon: "2-do'kon", shahar: "Toshkent",  rasm: "📱" },
  { id: 3,  nomi: "Samsung Galaxy S25",   narx: 11200000, kategoriya: 2, dokon: "3-do'kon", shahar: "Samarqand", rasm: "📱" },
  { id: 4,  nomi: "MacBook Air M3",       narx: 18500000, kategoriya: 1, dokon: "4-do'kon", shahar: "Toshkent",  rasm: "💻" },
  { id: 5,  nomi: "LG 55\" 4K TV",        narx: 6500000,  kategoriya: 3, dokon: "5-do'kon", shahar: "Buxoro",    rasm: "📺" },
  { id: 6,  nomi: "Artel 43\" Smart",     narx: 3200000,  kategoriya: 3, dokon: "6-do'kon", shahar: "Namangan",  rasm: "📺" },
  { id: 7,  nomi: "Nike Air Max",         narx: 1200000,  kategoriya: 8, dokon: "7-do'kon", shahar: "Toshkent",  rasm: "👟" },
  { id: 8,  nomi: "Ofis stoli",           narx: 1800000,  kategoriya: 5, dokon: "8-do'kon", shahar: "Navoiy",    rasm: "🪑" },
  { id: 9,  nomi: "HP Pavilion 15",       narx: 9800000,  kategoriya: 1, dokon: "9-do'kon", shahar: "Andijon",   rasm: "💻" },
  { id: 10, nomi: "Xiaomi Redmi Note 14", narx: 3200000,  kategoriya: 2, dokon: "10-do'kon",shahar: "Farg'ona",  rasm: "📱" },
  { id: 11, nomi: "Sony PlayStation 5",   narx: 7500000,  kategoriya: 1, dokon: "11-do'kon",shahar: "Toshkent",  rasm: "🎮" },
  { id: 12, nomi: "Adidas futbol to'pi",  narx: 450000,   kategoriya: 8, dokon: "12-do'kon",shahar: "Navoiy",    rasm: "⚽" },
  { id: 13, nomi: "Erkaklar ko'ylagi",    narx: 250000,   kategoriya: 4, dokon: "13-do'kon",shahar: "Toshkent",  rasm: "👔" },
  { id: 14, nomi: "Ayollar sumkasi",      narx: 480000,   kategoriya: 4, dokon: "14-do'kon",shahar: "Samarqand", rasm: "👜" },
  { id: 15, nomi: "Cobalt 2024",          narx: 145000000,kategoriya: 6, dokon: "15-do'kon",shahar: "Toshkent",  rasm: "🚗" }
];

// ===== HOLAT =====
let tanlanganKategoriya = null;

// ===== NARX FORMATI =====
function narxFmt(n) {
  return new Intl.NumberFormat('uz-UZ').format(n) + " so'm";
}

// ===== KATEGORIYALAR SONI =====
function kategoriyaSoni(id) {
  return barchaMahsulotlar.filter(m => m.kategoriya === id).length;
}

// ===== KATEGORIYALARNI CHIZISH =====
function chizKategoriyalar() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = demoKategoriyalar.map(k => `
    <div class="cat-card ${tanlanganKategoriya === k.id ? 'is-active' : ''}" data-id="${k.id}">
      <div class="cat-card__icon">${k.ikonka}</div>
      <div class="cat-card__name">${k.nomi}</div>
      <div class="cat-card__count">${kategoriyaSoni(k.id)} ta mahsulot</div>
    </div>
  `).join('');
}

// ===== KATEGORIYA MAHSULOTLARINI CHIZISH =====
function chizKategoriyaMahsulotlari(id) {
  const box = document.getElementById('kategoriyaMahsulotlari');
  const grid = document.getElementById('kategoriyaGrid');
  const sarlavha = document.getElementById('kategoriyaSarlavha');
  const barchasi = document.getElementById('kategoriyaBarchasi');

  if (id === null) {
    box.hidden = true;
    return;
  }

  const kat = demoKategoriyalar.find(k => k.id === id);
  const mahsulotlar = barchaMahsulotlar.filter(m => m.kategoriya === id);

  sarlavha.textContent = `${kat.ikonka} ${kat.nomi}`;
  barchasi.href = `qidiruv.html?kategoriya=${id}`;

  if (mahsulotlar.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted); grid-column:1/-1;">Bu kategoriyada hozircha mahsulot yo'q.</p>`;
  } else {
    grid.innerHTML = mahsulotlar.map(m => `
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

  box.hidden = false;
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== KATEGORIYA TANLASH =====
function initTanlash() {
  document.getElementById('categoriesGrid').addEventListener('click', (e) => {
    const card = e.target.closest('.cat-card');
    if (!card) return;
    const id = Number(card.dataset.id);

    if (tanlanganKategoriya === id) {
      tanlanganKategoriya = null;
      chizKategoriyalar();
      chizKategoriyaMahsulotlari(null);
      return;
    }

    tanlanganKategoriya = id;
    chizKategoriyalar();
    chizKategoriyaMahsulotlari(id);
  });
}

// ===== URL PARAMETR =====
function urlKategoriya() {
  const p = new URLSearchParams(window.location.search).get('id');
  if (p) {
    tanlanganKategoriya = Number(p);
    chizKategoriyalar();
    chizKategoriyaMahsulotlari(tanlanganKategoriya);
  }
}

// ===== MOBIL MENYU =====
function initBurger() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (!burger || !nav) return;
  burger.addEventListener('click', () => nav.classList.toggle('is-open'));
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  chizKategoriyalar();
  initTanlash();
  urlKategoriya();
  initBurger();
});