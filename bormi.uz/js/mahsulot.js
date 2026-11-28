// ===== DEMO MA'LUMOTLAR =====
const demoKategoriyalar = {
  1: "Elektronika", 2: "Telefonlar", 3: "Televizorlar",
  4: "Kiyim", 5: "Mebel", 6: "Avtomobil",
  7: "Oziq-ovqat", 8: "Sport"
};

const demoDokonlar = {
  1: { nomi: "TechnoPlus", shahar: "Toshkent", telefon: "+998901234567", telegram: "technoplus_uz", vip: true },
  2: { nomi: "Navoiy Elektronika", shahar: "Navoiy", telefon: "+998902345678", telegram: "navoiy_elektronika", vip: true },
  3: { nomi: "Samarqand Mall", shahar: "Samarqand", telefon: "+998903456789", telegram: "samarqandmall", vip: false }
};

const demoMahsulotlar = [
  {
    id: 1, nomi: "iPhone 16 Pro Max", narx: 14000000,
    kategoriya: 2, dokonId: 2, rasm: "📱",
    rasmlar: ["📱", "📸", "🔋", "🎨"],
    tavsif: "Apple iPhone 16 Pro Max — eng yangi flagman telefon. A18 Pro chip, 48 MP kamera, titanium korpus. Rasmiy kafolat bilan.",
    xususiyatlar: {
      "Xotira": "256 GB",
      "Rang": "Titan qora",
      "Ekran": "6.9\" Super Retina XDR",
      "Kamera": "48 MP + 12 MP + 12 MP",
      "Batareya": "4685 mAh"
    }
  },
  {
    id: 2, nomi: "MacBook Air M3", narx: 18500000,
    kategoriya: 1, dokonId: 1, rasm: "💻",
    rasmlar: ["💻", "⌨️", "🖥️"],
    tavsif: "Apple MacBook Air M3 — yengil, kuchli va uzoq batareyali noutbuk. M3 chip bilan tez ishlaydi.",
    xususiyatlar: {
      "Protsessor": "Apple M3",
      "RAM": "16 GB",
      "SSD": "512 GB",
      "Ekran": "13.6\" Liquid Retina",
      "Batareya": "18 soat"
    }
  },
  {
    id: 3, nomi: "Samsung Galaxy S25", narx: 11200000,
    kategoriya: 2, dokonId: 3, rasm: "📱",
    rasmlar: ["📱", "📷"],
    tavsif: "Samsung Galaxy S25 — Snapdragon 8 Gen 4, 200 MP kamera, Dynamic AMOLED ekran.",
    xususiyatlar: {
      "Xotira": "256 GB",
      "Ekran": "6.2\" Dynamic AMOLED",
      "Kamera": "200 MP",
      "Batareya": "4000 mAh"
    }
  }
];

// ===== YORDAMCHI =====
function narxFmt(n) {
  return new Intl.NumberFormat('uz-UZ').format(n) + " so'm";
}

function getId() {
  return Number(new URLSearchParams(window.location.search).get('id')) || 1;
}

// ===== SAHIFANI TO'LDIRISH =====
function sahifaniYukla() {
  const id = getId();
  const m = demoMahsulotlar.find(x => x.id === id) || demoMahsulotlar[0];
  const d = demoDokonlar[m.dokonId];

  // Breadcrumb
  document.getElementById('breadcrumbNom').textContent = m.nomi;

  // Sarlavha
  document.title = `${m.nomi} — BorMi.uz`;
  document.getElementById('productTitle').textContent = m.nomi;
  document.getElementById('productPrice').textContent = narxFmt(m.narx);
  document.getElementById('productShahar').textContent = "📍 " + d.shahar;
  document.getElementById('productKategoriya').textContent = "🏷️ " + demoKategoriyalar[m.kategoriya];

  // Galereya
  document.getElementById('mainImage').textContent = m.rasmlar[0];
  document.getElementById('thumbs').innerHTML = m.rasmlar.map((r, i) => `
    <div class="thumb ${i === 0 ? 'is-active' : ''}" data-img="${r}">${r}</div>
  `).join('');
  document.getElementById('thumbs').addEventListener('click', (e) => {
    const t = e.target.closest('.thumb');
    if (!t) return;
    document.querySelectorAll('.thumb').forEach(x => x.classList.remove('is-active'));
    t.classList.add('is-active');
    document.getElementById('mainImage').textContent = t.dataset.img;
  });

  // Do'kon kartochkasi
  document.getElementById('shopLogo').textContent = d.nomi[0];
  document.getElementById('shopName').innerHTML = d.nomi + (d.vip ? ' <span class="badge">VIP</span>' : '');
  document.getElementById('shopMeta').textContent = `${d.shahar} · ${m.nomi}`;
  document.getElementById('shopCard').href = `dokon.html?id=${m.dokonId}`;

  // Tavsif
  document.getElementById('productDesc').textContent = m.tavsif;

  // Xususiyatlar
  document.getElementById('specsTable').innerHTML = Object.entries(m.xususiyatlar)
    .map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');

  // Modal
  document.getElementById('modalShopName').textContent = d.nomi;
  document.getElementById('modalPhone').href = "tel:" + d.telefon;
  document.getElementById('modalTelegram').href = "https://t.me/" + d.telegram;

  // O'xshash mahsulotlar
  const similar = demoMahsulotlar
    .filter(x => x.kategoriya === m.kategoriya && x.id !== m.id)
    .slice(0, 4);
  document.getElementById('similarProducts').innerHTML = similar.length
    ? similar.map(s => `
      <a href="mahsulot.html?id=${s.id}" class="product">
        <div class="product__img">${s.rasm}</div>
        <div class="product__body">
          <div class="product__name">${s.nomi}</div>
          <div class="product__price">${narxFmt(s.narx)}</div>
          <div class="product__meta">${demoDokonlar[s.dokonId].nomi}</div>
        </div>
      </a>`).join('')
    : `<p style="color:var(--muted)">O'xshash mahsulotlar topilmadi.</p>`;

  // Tugmalar
  document.getElementById('btnBoglanish').addEventListener('click', () => {
    document.getElementById('contactModal').hidden = false;
  });
  document.getElementById('btnSevimli').addEventListener('click', (e) => {
    e.target.textContent = "♥ Saqlangan";
    e.target.style.color = "#ef4444";
  });
}

// ===== MODALNI YOPISH =====
function initModal() {
  const modal = document.getElementById('contactModal');
  modal.addEventListener('click', (e) => {
    if (e.target.matches('[data-close]')) modal.hidden = true;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.hidden = true;
  });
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
  sahifaniYukla();
  initModal();
  initBurger();
});