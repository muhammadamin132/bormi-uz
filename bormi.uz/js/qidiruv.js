// ===== DEMO MA'LUMOTLAR (bosh sahifadagilar bilan bir xil) =====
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

const barchaMahsulotlar = [
  { id: 1, nomi: "iPhone 16 Pro Max", narx: 14000000, kategoriya: 2, dokon: "1-do'kon", shahar: "Navoiy", rasm: "📱", sana: 20260101 },
  { id: 2, nomi: "iPhone 16 Pro Max", narx: 13700000, kategoriya: 2, dokon: "2-do'kon", shahar: "Toshkent", rasm: "📱", sana: 20260102 },
  { id: 3, nomi: "Samsung Galaxy S25", narx: 11200000, kategoriya: 2, dokon: "3-do'kon", shahar: "Samarqand", rasm: "📱", sana: 20260103 },
  { id: 4, nomi: "MacBook Air M3",    narx: 18500000, kategoriya: 1, dokon: "4-do'kon", shahar: "Toshkent", rasm: "💻", sana: 20260104 },
  { id: 5, nomi: "LG 55\" 4K TV",     narx: 6500000,  kategoriya: 3, dokon: "5-do'kon", shahar: "Buxoro", rasm: "📺", sana: 20260105 },
  { id: 6, nomi: "Artel 43\" Smart",  narx: 3200000,  kategoriya: 3, dokon: "6-do'kon", shahar: "Namangan", rasm: "📺", sana: 20260106 },
  { id: 7, nomi: "Nike Air Max",      narx: 1200000,  kategoriya: 8, dokon: "7-do'kon", shahar: "Toshkent", rasm: "👟", sana: 20260107 },
  { id: 8, nomi: "Ofis stoli",        narx: 1800000,  kategoriya: 5, dokon: "8-do'kon", shahar: "Navoiy", rasm: "🪑", sana: 20260108 },
  { id: 9, nomi: "HP Pavilion 15",    narx: 9800000,  kategoriya: 1, dokon: "9-do'kon", shahar: "Andijon", rasm: "💻", sana: 20260109 },
  { id: 10, nomi: "Xiaomi Redmi Note 14", narx: 3200000, kategoriya: 2, dokon: "10-do'kon", shahar: "Farg'ona", rasm: "📱", sana: 20260110 },
  { id: 11, nomi: "Sony PlayStation 5", narx: 7500000, kategoriya: 1, dokon: "11-do'kon", shahar: "Toshkent", rasm: "🎮", sana: 20260111 },
  { id: 12, nomi: "Adidas futbol to'pi", narx: 450000, kategoriya: 8, dokon: "12-do'kon", shahar: "Navoiy", rasm: "⚽", sana: 20260112 }
];

// ===== HOLAT =====
const holat = {
  q: "",
  kategoriya: [],
  shahar: [],
  minNarx: null,
  maxNarx: null,
  sort: "relevance"
};

// ===== NARX FORMATI =====
function narxFmt(n) {
  return new Intl.NumberFormat('uz-UZ').format(n) + " so'm";
}

// ===== URL PARAMETRLARINI O'QISH =====
function urlParams() {
  const p = new URLSearchParams(window.location.search);
  holat.q = (p.get('q') || "").trim();
  holat.sort = p.get('sort') || "relevance";
  if (p.get('kategoriya')) holat.kategoriya = [Number(p.get('kategoriya'))];
}

// ===== FILTRLARNI CHIZISH =====
function chizFiltrlar() {
  // Kategoriya
  const katBox = document.getElementById('filterKategoriya');
  katBox.innerHTML = demoKategoriyalar.map(k => {
    const soni = barchaMahsulotlar.filter(m => m.kategoriya === k.id).length;
    const checked = holat.kategoriya.includes(k.id) ? 'checked' : '';
    return `
      <label class="filter__option">
        <input type="checkbox" value="${k.id}" data-filter="kategoriya" ${checked}>
        <span>${k.ikonka} ${k.nomi}</span>
        <small>${soni}</small>
      </label>
    `;
  }).join('');

  // Shahar
  const shaharlar = [...new Set(barchaMahsulotlar.map(m => m.shahar))].sort();
  const shBox = document.getElementById('filterShahar');
  shBox.innerHTML = shaharlar.map(sh => {
    const soni = barchaMahsulotlar.filter(m => m.shahar === sh).length;
    const checked = holat.shahar.includes(sh) ? 'checked' : '';
    return `
      <label class="filter__option">
        <input type="checkbox" value="${sh}" data-filter="shahar" ${checked}>
        <span>${sh}</span>
        <small>${soni}</small>
      </label>
    `;
  }).join('');
}

// ===== FILTRLARNI BOG'LASH =====
function initFiltrlar() {
  document.getElementById('filterKategoriya').addEventListener('change', (e) => {
    const id = Number(e.target.value);
    if (e.target.checked) holat.kategoriya.push(id);
    else holat.kategoriya = holat.kategoriya.filter(x => x !== id);
    natijalarniChiz();
  });

  document.getElementById('filterShahar').addEventListener('change', (e) => {
    const sh = e.target.value;
    if (e.target.checked) holat.shahar.push(sh);
    else holat.shahar = holat.shahar.filter(x => x !== sh);
    natijalarniChiz();
  });

  document.getElementById('applyNarx').addEventListener('click', () => {
    holat.minNarx = Number(document.getElementById('minNarx').value) || null;
    holat.maxNarx = Number(document.getElementById('maxNarx').value) || null;
    natijalarniChiz();
  });

  document.getElementById('resetFilters').addEventListener('click', tozalash);
  document.getElementById('emptyReset').addEventListener('click', tozalash);

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    holat.sort = e.target.value;
    natijalarniChiz();
  });

  document.getElementById('filtersToggle').addEventListener('click', () => {
    document.getElementById('filters').classList.toggle('is-open');
  });
}

function tozalash() {
  holat.kategoriya = [];
  holat.shahar = [];
  holat.minNarx = null;
  holat.maxNarx = null;
  holat.sort = "relevance";
  document.getElementById('minNarx').value = "";
  document.getElementById('maxNarx').value = "";
  document.getElementById('sortSelect').value = "relevance";
  chizFiltrlar();
  initFiltrlar();
  natijalarniChiz();
}

// ===== FILTRLASH VA SARALASH =====
function filtrlangan() {
  let res = [...barchaMahsulotlar];

  // Qidiruv so'zi
  if (holat.q) {
    const q = holat.q.toLowerCase();
    res = res.filter(m => m.nomi.toLowerCase().includes(q));
  }

  // Kategoriya
  if (holat.kategoriya.length) {
    res = res.filter(m => holat.kategoriya.includes(m.kategoriya));
  }

  // Shahar
  if (holat.shahar.length) {
    res = res.filter(m => holat.shahar.includes(m.shahar));
  }

  // Narx
  if (holat.minNarx !== null) res = res.filter(m => m.narx >= holat.minNarx);
  if (holat.maxNarx !== null) res = res.filter(m => m.narx <= holat.maxNarx);

  // Saralash
  if (holat.sort === "narx-asc")  res.sort((a, b) => a.narx - b.narx);
  if (holat.sort === "narx-desc") res.sort((a, b) => b.narx - a.narx);
  if (holat.sort === "yangi")     res.sort((a, b) => b.sana - a.sana);

  return res;
}

// ===== NATIJALARNI CHIZISH =====
function natijalarniChiz() {
  const res = filtrlangan();
  const grid = document.getElementById('resultsGrid');
  const empty = document.getElementById('emptyState');

  // Sarlavha
  const title = document.getElementById('resultsTitle');
  const count = document.getElementById('resultsCount');
  if (holat.q) {
    title.textContent = `"${holat.q}" bo'yicha natijalar`;
  } else {
    title.textContent = "Barcha mahsulotlar";
  }
  count.textContent = `${res.length} ta mahsulot topildi`;

  // Ko'rinish
  if (res.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = res.map(m => `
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
  const input = document.getElementById('searchInput');
  if (input) input.value = holat.q;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    holat.q = input.value.trim();
    const url = new URL(window.location);
    if (holat.q) url.searchParams.set('q', holat.q);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url);
    natijalarniChiz();
  });
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  urlParams();
  chizFiltrlar();
  initFiltrlar();
  initQidiruv();
  initBurger();
  natijalarniChiz();
});