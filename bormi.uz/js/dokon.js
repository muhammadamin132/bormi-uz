// ===== DEMO MA'LUMOTLAR =====
const demoDokonlar = [
  { id: 1,  nomi: "TechnoPlus",          shahar: "Toshkent",  vip: true,  mahsulotSoni: 245, telefon: "+998901234567", telegram: "technoplus_uz",    manzil: "Chilonzor tumani, Bunyodkor ko'chasi 12",  tavsif: "Texnika va elektronika bo'yicha yetakchi do'kon. Rasmiy kafolat, tez yetkazib berish." },
  { id: 2,  nomi: "Navoiy Elektronika",  shahar: "Navoiy",    vip: true,  mahsulotSoni: 87,  telefon: "+998902345678", telegram: "navoiy_elektronika", manzil: "Navoiy sh., Mustaqillik ko'chasi 45",      tavsif: "Navoiy viloyatidagi eng katta elektronika do'koni. Barcha turdagi texnika." },
  { id: 3,  nomi: "Samarqand Mall",      shahar: "Samarqand", vip: false, mahsulotSoni: 132, telefon: "+998903456789", telegram: "samarqandmall",      manzil: "Samarqand sh., Registon ko'chasi 8",        tavsif: "Kiyim, poyabzal va aksessuarlar. Eng so'nggi moda kolleksiyalari." },
  { id: 4,  nomi: "Buxoro Texno",        shahar: "Buxoro",    vip: false, mahsulotSoni: 56,  telefon: "+998904567890", telegram: "buxoro_texno",       manzil: "Buxoro sh., B.Naqshband ko'chasi 22",       tavsif: "Maishiy texnika va elektronika. Arzon narxlar kafolati." },
  { id: 5,  nomi: "Farg'ona Mall",       shahar: "Farg'ona",  vip: true,  mahsulotSoni: 190, telefon: "+998907890123", telegram: "fargona_mall",       manzil: "Farg'ona sh., Mustaqillik ko'chasi 100",    tavsif: "Vodiyning eng katta savdo markazi. 190 dan ortiq mahsulot." }
];

const barchaMahsulotlar = [
  { id: 1,  dokonId: 1, nomi: "MacBook Air M3",       narx: 18500000, shahar: "Toshkent",  rasm: "💻" },
  { id: 2,  dokonId: 1, nomi: "Sony PlayStation 5",   narx: 7500000,  shahar: "Toshkent",  rasm: "🎮" },
  { id: 3,  dokonId: 1, nomi: "AirPods Pro 2",        narx: 2800000,  shahar: "Toshkent",  rasm: "🎧" },
  { id: 4,  dokonId: 1, nomi: "iPad Pro 12.9",        narx: 14200000, shahar: "Toshkent",  rasm: "📱" },
  { id: 5,  dokonId: 2, nomi: "iPhone 16 Pro Max",    narx: 14000000, shahar: "Navoiy",    rasm: "📱" },
  { id: 6,  dokonId: 2, nomi: "Samsung Galaxy S25",   narx: 11200000, shahar: "Navoiy",    rasm: "📱" },
  { id: 7,  dokonId: 2, nomi: "Xiaomi Redmi Note 14", narx: 3200000,  shahar: "Navoiy",    rasm: "📱" },
  { id: 8,  dokonId: 3, nomi: "Erkaklar ko'ylagi",    narx: 250000,   shahar: "Samarqand", rasm: "👔" },
  { id: 9,  dokonId: 3, nomi: "Ayollar sumkasi",      narx: 480000,   shahar: "Samarqand", rasm: "👜" },
  { id: 10, dokonId: 4, nomi: "Artel 43\" Smart",     narx: 3200000,  shahar: "Buxoro",    rasm: "📺" },
  { id: 11, dokonId: 5, nomi: "Nike Air Max",         narx: 1200000,  shahar: "Farg'ona",  rasm: "👟" },
  { id: 12, dokonId: 5, nomi: "Adidas futbol to'pi",  narx: 450000,   shahar: "Farg'ona",  rasm: "⚽" }
];

// ===== YORDAMCHI =====
function narxFmt(n) {
  return new Intl.NumberFormat('uz-UZ').format(n) + " so'm";
}

function getId() {
  return Number(new URLSearchParams(window.location.search).get('id')) || 1;
}

// ===== SAHIFANI YUKLASH =====
function sahifaniYukla() {
  const id = getId();
  const d = demoDokonlar.find(x => x.id === id) || demoDokonlar[0];

  document.title = `${d.nomi} — BorMi.uz`;

  // Breadcrumb
  document.getElementById('breadcrumbNom').textContent = d.nomi;

  // Hero
  document.getElementById('dokonLogo').textContent = d.nomi[0];
  document.getElementById('dokonNomi').innerHTML = d.nomi + (d.vip ? ' <span class="badge">VIP</span>' : '');
  document.getElementById('dokonShahar').textContent = "📍 " + d.shahar;
  document.getElementById('dokonMahsulotSoni').textContent = "📦 " + d.mahsulotSoni + " mahsulot";
  document.getElementById('dokonTavsif').textContent = d.tavsif;

  if (d.vip) document.getElementById('dokonVip').hidden = false;

  // Tugmalar
  document.getElementById('btnQongiroq').href = "tel:" + d.telefon;
  document.getElementById('btnTelegram').href = "https://t.me/" + d.telegram;

  // Ma'lumotlar
  document.getElementById('dokonInfoGrid').innerHTML = `
    <div class="info-item">
      <span class="info-item__label">Telefon</span>
      <span class="info-item__value">${d.telefon}</span>
    </div>
    <div class="info-item">
      <span class="info-item__label">Telegram</span>
      <span class="info-item__value">@${d.telegram}</span>
    </div>
    <div class="info-item">
      <span class="info-item__label">Manzil</span>
      <span class="info-item__value">${d.manzil}</span>
    </div>
    <div class="info-item">
      <span class="info-item__label">Shahar</span>
      <span class="info-item__value">${d.shahar}</span>
    </div>
  `;

  // Mahsulotlar
  mahsulotlarniChiz(d.id);
}

// ===== MAHSULOTLARNI CHIZISH =====
function mahsulotlarniChiz(dokonId, qidiruv = "") {
  const grid = document.getElementById('dokonMahsulotlar');
  const empty = document.getElementById('emptyState');
  const label = document.getElementById('mahsulotSoniLabel');

  let mahsulotlar = barchaMahsulotlar.filter(m => m.dokonId === dokonId);

  if (qidiruv) {
    const q = qidiruv.toLowerCase();
    mahsulotlar = mahsulotlar.filter(m => m.nomi.toLowerCase().includes(q));
  }

  label.textContent = `${mahsulotlar.length} ta mahsulot`;

  if (mahsulotlar.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = mahsulotlar.map(m => `
    <a href="mahsulot.html?id=${m.id}" class="product">
      <div class="product__img">${m.rasm}</div>
      <div class="product__body">
        <div class="product__name">${m.nomi}</div>
        <div class="product__price">${narxFmt(m.narx)}</div>
        <div class="product__meta">📍 ${m.shahar}</div>
      </div>
    </a>
  `).join('');
}

// ===== ISHGA TUSHIRISH =====
function init() {
  sahifaniYukla();

  const search = document.getElementById('dokonSearch');
  search.addEventListener('input', (e) => {
    mahsulotlarniChiz(getId(), e.target.value.trim());
  });

  // Mobil menyu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('is-open'));
}

document.addEventListener('DOMContentLoaded', init);