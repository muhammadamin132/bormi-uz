// ===== YORDAMCHI =====
function narxFmt(n) {
  return new Intl.NumberFormat('uz-UZ').format(n) + " so'm";
}

function toast(matn, tur = "success") {
  const rang = tur === "success" ? "#16a34a" : tur === "error" ? "#dc2626" : "#2563eb";
  const t = document.createElement('div');
  t.textContent = matn;
  t.style.cssText = `
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
    background: ${rang}; color: #fff; padding: 12px 20px;
    border-radius: 10px; font-weight: 600; font-size: 14px;
    z-index: 999; box-shadow: 0 8px 30px rgba(0,0,0,.15);
  `;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ===== DEMO DO'KON =====
const DEFAULT_DOKON = {
  nomi: "TechnoPlus",
  shahar: "Toshkent",
  manzil: "Chilonzor tumani, Bunyodkor ko'chasi 12",
  telefon: "+998901234567",
  telegram: "technoplus_uz",
  tavsif: "Texnika va elektronika bo'yicha yetakchi do'kon. Rasmiy kafolat, tez yetkazib berish.",
  vip: true
};

// ===== MAHSULOTLAR =====
function getMahsulotlar() {
  try {
    return JSON.parse(localStorage.getItem("bormi_mahsulotlar")) || [];
  } catch { return []; }
}

function setMahsulotlar(arr) {
  localStorage.setItem("bormi_mahsulotlar", JSON.stringify(arr));
}

// Demo mahsulotlar (birinchi marta)
function seedMahsulotlar() {
  if (localStorage.getItem("bormi_mahsulotlar")) return;
  setMahsulotlar([
    { id: 101, nomi: "iPhone 16 Pro Max", narx: 14000000, kategoriya: 2, rasm: "📱", tavsif: "Yangi flagman telefon", sana: Date.now() - 86400000 },
    { id: 102, nomi: "MacBook Air M3",    narx: 18500000, kategoriya: 1, rasm: "💻", tavsif: "Yengil va kuchli noutbuk", sana: Date.now() - 172800000 },
    { id: 103, nomi: "Sony PlayStation 5",narx: 7500000,  kategoriya: 1, rasm: "🎮", tavsif: "O'yin konsoli", sana: Date.now() - 259200000 },
    { id: 104, nomi: "AirPods Pro 2",     narx: 2800000,  kategoriya: 1, rasm: "🎧", tavsif: "Simsiz quloqchinlar", sana: Date.now() - 345600000 }
  ]);
}

// ===== USER MENYU =====
function initUserMenu() {
  const dokon = JSON.parse(localStorage.getItem("bormi_dokon")) || DEFAULT_DOKON;

  document.getElementById('userAvatar').textContent = dokon.nomi[0];
  document.getElementById('userName').textContent = dokon.nomi;

  document.getElementById('userBtn').addEventListener('click', () => {
    document.getElementById('userDropdown').hidden ^= true;
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#userMenu')) {
      document.getElementById('userDropdown').hidden = true;
    }
  });

  document.getElementById('chiqishBtn').addEventListener('click', (e) => {
    e.preventDefault();
    if (confirm("Chiqmoqchimisiz?")) {
      localStorage.removeItem("bormi_dokon");
      window.location.href = "index.html";
    }
  });
}

// ===== PROFIL =====
function initProfil() {
  const dokon = JSON.parse(localStorage.getItem("bormi_dokon")) || DEFAULT_DOKON;

  document.getElementById('dokonLogo').textContent = dokon.nomi[0];
  document.getElementById('dokonNomi').textContent = dokon.nomi;
  document.getElementById('dokonMeta').textContent = `📍 ${dokon.shahar}`;
  document.getElementById('dokonBadge').hidden = !dokon.vip;
}

// ===== TABLAR =====
function initTabs() {
  const items = document.querySelectorAll('.sotuvchi-nav__item');
  items.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = item.dataset.tab;
      items.forEach(i => i.classList.remove('is-active'));
      item.classList.add('is-active');
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('is-active'));
      document.getElementById(`tab-${tab}`).classList.add('is-active');
    });
  });
}

// ===== STATISTIKA =====
function initStatistika() {
  const mahsulotlar = getMahsulotlar();
  document.getElementById('statMahsulot').textContent = mahsulotlar.length;

  // Chart (demo)
  const kunlar = ["Du", "Se", "Cho", "Pa", "Ju", "Sh", "Ya"];
  const qiymatlar = [45, 78, 62, 95, 120, 88, 110];
  const max = Math.max(...qiymatlar);

  document.getElementById('chartBars').innerHTML = kunlar.map((k, i) => {
    const h = (qiymatlar[i] / max) * 100;
    return `<div class="chart-bar" style="height:${h}%" data-label="${k}" data-val="${qiymatlar[i]}"></div>`;
  }).join('');
}

// ===== MAHSULOTLAR RO'YXATI =====
function chizMahsulotlar(qidiruv = "") {
  const list = document.getElementById('mahsulotList');
  const empty = document.getElementById('mahsulotEmpty');
  let mahsulotlar = getMahsulotlar();

  if (qidiruv) {
    const q = qidiruv.toLowerCase();
    mahsulotlar = mahsulotlar.filter(m => m.nomi.toLowerCase().includes(q));
  }

  if (mahsulotlar.length === 0) {
    list.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  list.innerHTML = mahsulotlar.map(m => `
    <div class="mahsulot-item">
      <div class="mahsulot-item__img">${m.rasm}</div>
      <div class="mahsulot-item__body">
        <div class="mahsulot-item__name">${m.nomi}</div>
        <div class="mahsulot-item__meta">${new Date(m.sana).toLocaleDateString('uz-UZ')}</div>
      </div>
      <div class="mahsulot-item__price">${narxFmt(m.narx)}</div>
      <div class="mahsulot-item__actions">
        <button class="icon-btn-sm" data-edit="${m.id}" title="Tahrirlash">✏️</button>
        <button class="icon-btn-sm icon-btn-sm--danger" data-del="${m.id}" title="O'chirish">🗑</button>
      </div>
    </div>
  `).join('');

  // Tahrirlash
  list.querySelectorAll('[data-edit]').forEach(btn => {
    btn.addEventListener('click', () => tahrirlash(Number(btn.dataset.edit)));
  });
  // O'chirish
  list.querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', () => ochirish(Number(btn.dataset.del)));
  });
}

// ===== TAHRIRLASH =====
function tahrirlash(id) {
  const m = getMahsulotlar().find(x => x.id === id);
  if (!m) return;

  document.getElementById('editId').value = m.id;
  document.getElementById('mNomi').value = m.nomi;
  document.getElementById('mNarx').value = m.narx;
  document.getElementById('mKategoriya').value = m.kategoriya;
  document.getElementById('mRasm').value = m.rasm;
  document.getElementById('mTavsif').value = m.tavsif || "";
  document.getElementById('formaSarlavha').textContent = "Mahsulotni tahrirlash";

  // Qo'shish tab'ga o'tish
  document.querySelector('[data-tab="qoshish"]').click();
  document.getElementById('mNomi').focus();
}

// ===== O'CHIRISH =====
function ochirish(id) {
  if (!confirm("Bu mahsulotni o'chirmoqchimisiz?")) return;
  const arr = getMahsulotlar().filter(m => m.id !== id);
  setMahsulotlar(arr);
  toast("🗑 Mahsulot o'chirildi");
  chizMahsulotlar();
  initStatistika();
}

// ===== FORMA =====
function initForma() {
  const form = document.getElementById('mahsulotForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('editId').value;
    const yangi = {
      id: id ? Number(id) : Date.now(),
      nomi: document.getElementById('mNomi').value.trim(),
      narx: Number(document.getElementById('mNarx').value),
      kategoriya: Number(document.getElementById('mKategoriya').value),
      rasm: document.getElementById('mRasm').value.trim() || "📦",
      tavsif: document.getElementById('mTavsif').value.trim(),
      sana: Date.now()
    };

    if (!yangi.nomi || !yangi.narx || !yangi.kategoriya) {
      toast("Barcha majburiy maydonlarni to'ldiring.", "error");
      return;
    }

    let arr = getMahsulotlar();
    if (id) {
      const idx = arr.findIndex(m => m.id === Number(id));
      if (idx !== -1) arr[idx] = { ...arr[idx], ...yangi, sana: arr[idx].sana };
      toast("✅ Mahsulot yangilandi");
    } else {
      arr.unshift(yangi);
      toast("✅ Mahsulot qo'shildi");
    }
    setMahsulotlar(arr);
    form.reset();
    document.getElementById('editId').value = "";
    document.getElementById('formaSarlavha').textContent = "Yangi mahsulot";
    document.getElementById('mRasm').value = "📦";

    chizMahsulotlar();
    initStatistika();
    document.querySelector('[data-tab="mahsulotlar"]').click();
  });

  document.getElementById('bekorBtn').addEventListener('click', () => {
    form.reset();
    document.getElementById('editId').value = "";
    document.getElementById('formaSarlavha').textContent = "Yangi mahsulot";
    document.getElementById('mRasm').value = "📦";
    document.querySelector('[data-tab="mahsulotlar"]').click();
  });

  document.getElementById('yangiMahsulotBtn').addEventListener('click', () => {
    form.reset();
    document.getElementById('editId').value = "";
    document.getElementById('formaSarlavha').textContent = "Yangi mahsulot";
    document.getElementById('mRasm').value = "📦";
    document.querySelector('[data-tab="qoshish"]').click();
  });

  document.getElementById('emptyQoshish').addEventListener('click', () => {
    document.querySelector('[data-tab="qoshish"]').click();
  });
}

// ===== OBUNA =====
function initObuna() {
  document.querySelectorAll('[data-obuna]').forEach(btn => {
    btn.addEventListener('click', () => {
      const reja = btn.dataset.obuna;
      toast(`⭐ "${reja}" rejasi tanlandi (demo)`, "info");
    });
  });
}

// ===== DO'KON SOZLAMALARI =====
function initDokonForma() {
  const dokon = JSON.parse(localStorage.getItem("bormi_dokon")) || DEFAULT_DOKON;

  document.getElementById('dNomi').value = dokon.nomi;
  document.getElementById('dShahar').value = dokon.shahar;
  document.getElementById('dManzil').value = dokon.manzil;
  document.getElementById('dTelefon').value = dokon.telefon;
  document.getElementById('dTelegram').value = dokon.telegram;
  document.getElementById('dTavsif').value = dokon.tavsif;

  document.getElementById('dokonForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const yangi = {
      nomi: document.getElementById('dNomi').value.trim(),
      shahar: document.getElementById('dShahar').value,
      manzil: document.getElementById('dManzil').value.trim(),
      telefon: document.getElementById('dTelefon').value.trim(),
      telegram: document.getElementById('dTelegram').value.trim(),
      tavsif: document.getElementById('dTavsif').value.trim(),
      vip: dokon.vip
    };

    if (!yangi.nomi) {
      toast("Do'kon nomini kiriting.", "error");
      return;
    }

    localStorage.setItem("bormi_dokon", JSON.stringify(yangi));
    toast("✅ Do'kon saqlandi");
    initProfil();
    initUserMenu();
  });
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  // Demo ma'lumotlar
  if (!localStorage.getItem("bormi_dokon")) {
    localStorage.setItem("bormi_dokon", JSON.stringify(DEFAULT_DOKON));
  }
  seedMahsulotlar();

  initUserMenu();
  initProfil();
  initTabs();
  initStatistika();
  chizMahsulotlar();
  initForma();
  initObuna();
  initDokonForma();

  // Qidiruv
  document.getElementById('mahsulotSearch').addEventListener('input', (e) => {
    chizMahsulotlar(e.target.value.trim());
  });

  // Mobil menyu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('is-open'));
});