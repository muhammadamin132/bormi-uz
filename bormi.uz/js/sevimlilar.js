// ===== DEMO MA'LUMOTLAR =====
const barchaMahsulotlar = [
  { id: 1,  nomi: "iPhone 16 Pro Max",    narx: 14000000, dokon: "Navoiy Elektronika", shahar: "Navoiy",    rasm: "📱" },
  { id: 2,  nomi: "MacBook Air M3",       narx: 18500000, dokon: "TechnoPlus",         shahar: "Toshkent",  rasm: "💻" },
  { id: 3,  nomi: "Samsung Galaxy S25",   narx: 11200000, dokon: "Samarqand Mall",     shahar: "Samarqand", rasm: "📱" },
  { id: 4,  nomi: "LG 55\" 4K TV",        narx: 6500000,  dokon: "Buxoro Texno",       shahar: "Buxoro",    rasm: "📺" },
  { id: 5,  nomi: "Sony PlayStation 5",   narx: 7500000,  dokon: "TechnoPlus",         shahar: "Toshkent",  rasm: "🎮" },
  { id: 6,  nomi: "Nike Air Max",         narx: 1200000,  dokon: "Farg'ona Mall",      shahar: "Farg'ona",  rasm: "👟" },
  { id: 7,  nomi: "Xiaomi Redmi Note 14", narx: 3200000,  dokon: "Navoiy Elektronika", shahar: "Navoiy",    rasm: "📱" },
  { id: 8,  nomi: "AirPods Pro 2",        narx: 2800000,  dokon: "TechnoPlus",         shahar: "Toshkent",  rasm: "🎧" }
];

// ===== YORDAMCHI =====
function narxFmt(n) {
  return new Intl.NumberFormat('uz-UZ').format(n) + " so'm";
}

// ===== LOCALSTORAGE =====
const STORAGE_KEY = "bormi_sevimlilar";

function sevimlilarniOlish() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function sevimlilarniSaqlash(ids) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

function sevimlidanOchirish(id) {
  const ids = sevimlilarniOlish().filter(x => x !== id);
  sevimlilarniSaqlash(ids);
  chizSevimlilar();
}

function hammasiniOchirish() {
  if (!confirm("Barcha sevimlilarni o'chirmoqchimisiz?")) return;
  sevimlilarniSaqlash([]);
  chizSevimlilar();
}

// ===== SEVIMLILARNI CHIZISH =====
function chizSevimlilar() {
  const ids = sevimlilarniOlish();
  const grid = document.getElementById('sevimlilarGrid');
  const empty = document.getElementById('emptyState');
  const count = document.getElementById('sevimlilarCount');
  const tozalashBtn = document.getElementById('tozalashBtn');

  const mahsulotlar = barchaMahsulotlar.filter(m => ids.includes(m.id));

  count.textContent = `${mahsulotlar.length} ta saqlangan mahsulot`;
  tozalashBtn.hidden = mahsulotlar.length === 0;

  if (mahsulotlar.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = mahsulotlar.map(m => `
    <div class="product-wrap">
      <button class="fav-btn" data-id="${m.id}" title="O'chirish">♥</button>
      <a href="mahsulot.html?id=${m.id}" class="product">
        <div class="product__img">${m.rasm}</div>
        <div class="product__body">
          <div class="product__name">${m.nomi}</div>
          <div class="product__price">${narxFmt(m.narx)}</div>
          <div class="product__meta">${m.dokon} · ${m.shahar}</div>
        </div>
      </a>
    </div>
  `).join('');

  // O'chirish tugmalari
  grid.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      sevimlidanOchirish(Number(btn.dataset.id));
    });
  });
}

// ===== ISHGA TUSHIRISH =====
function init() {
  // Demo: agar sevimlilar bo'sh bo'lsa, bir nechta qo'shib qo'yamiz
  if (sevimlilarniOlish().length === 0 && !localStorage.getItem("bormi_seed")) {
    sevimlilarniSaqlash([1, 2, 5]);
    localStorage.setItem("bormi_seed", "1");
  }

  chizSevimlilar();

  document.getElementById('tozalashBtn').addEventListener('click', hammasiniOchirish);

  // Mobil menyu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('is-open'));
}

document.addEventListener('DOMContentLoaded', init);