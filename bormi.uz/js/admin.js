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

// ===== DEMO MA'LUMOTLAR =====
const demoUsers = [
  { id: 1, ism: "Aliyev Vali",       email: "vali@mail.uz",     telefon: "+998901234567", rol: "xaridor",  sana: "2026-01-15" },
  { id: 2, ism: "Karimov Aziz",      email: "aziz@mail.uz",     telefon: "+998902345678", rol: "sotuvchi", sana: "2026-01-14" },
  { id: 3, ism: "Yusupova Malika",   email: "malika@mail.uz",   telefon: "+998903456789", rol: "xaridor",  sana: "2026-01-13" },
  { id: 4, ism: "Rahimov Sardor",    email: "sardor@mail.uz",   telefon: "+998904567890", rol: "sotuvchi", sana: "2026-01-12" },
  { id: 5, ism: "Tosheva Nilufar",   email: "nilufar@mail.uz",  telefon: "+998905678901", rol: "xaridor",  sana: "2026-01-11" }
];

const demoDokonlarAdmin = [
  { id: 1, nomi: "TechnoPlus",          shahar: "Toshkent",  vip: true,  mahsulotSoni: 245 },
  { id: 2, nomi: "Navoiy Elektronika",  shahar: "Navoiy",    vip: true,  mahsulotSoni: 87 },
  { id: 3, nomi: "Samarqand Mall",      shahar: "Samarqand", vip: false, mahsulotSoni: 132 },
  { id: 4, nomi: "Buxoro Texno",        shahar: "Buxoro",    vip: false, mahsulotSoni: 56 }
];

let demoMahsulotlarAdmin = [
  { id: 1, nomi: "iPhone 16 Pro Max", narx: 14000000, dokon: "Navoiy Elektronika", holat: "faol",     rasm: "📱" },
  { id: 2, nomi: "MacBook Air M3",    narx: 18500000, dokon: "TechnoPlus",         holat: "faol",     rasm: "💻" },
  { id: 3, nomi: "Samsung S25",       narx: 11200000, dokon: "Samarqand Mall",     holat: "faol",     rasm: "📱" },
  { id: 4, nomi: "LG 55\" TV",        narx: 6500000,  dokon: "Buxoro Texno",       holat: "faol",     rasm: "📺" },
  { id: 5, nomi: "PS5",               narx: 7500000,  dokon: "TechnoPlus",         holat: "faol",     rasm: "🎮" }
];

const demoModeratsiya = [
  { id: 1, nomi: "Yangi iPhone 15", narx: 11000000, dokon: "Yangi do'kon", rasm: "📱", tur: "yangi e'lon" },
  { id: 2, nomi: "Fake AirPods",    narx: 200000,  dokon: "Noma'lum",     rasm: "🎧", tur: "shikoyat" },
  { id: 3, nomi: "Noutbuk HP",      narx: 8000000, dokon: "TexnoShop",    rasm: "💻", tur: "yangi e'lon" }
];

// ===== USER MENYU =====
function initUserMenu() {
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
      window.location.href = "index.html";
    }
  });
}

// ===== TABLAR =====
function initTabs() {
  const items = document.querySelectorAll('.admin-nav__item');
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

// ===== DASHBOARD =====
function initDashboard() {
  // Chart
  const kunlar = ["Du", "Se", "Cho", "Pa", "Ju", "Sh", "Ya"];
  const qiymatlar = [12, 18, 15, 22, 28, 20, 24];
  const max = Math.max(...qiymatlar);
  document.getElementById('chartBars').innerHTML = kunlar.map((k, i) => {
    const h = (qiymatlar[i] / max) * 100;
    return `<div class="chart-bar" style="height:${h}%" data-label="${k}"></div>`;
  }).join('');

  // Activity
  const aktivliklar = [
    { icon: "👤", text: "Yangi foydalanuvchi: Aliyev Vali", vaqt: "5 daqiqa oldin" },
    { icon: "📦", text: "Yangi mahsulot: iPhone 16 Pro", vaqt: "12 daqiqa oldin" },
    { icon: "🏪", text: "Yangi do'kon: TexnoShop", vaqt: "1 soat oldin" },
    { icon: "🛡", text: "Shikoyat: Fake AirPods", vaqt: "2 soat oldin" },
    { icon: "⭐", text: "VIP obuna: TechnoPlus", vaqt: "3 soat oldin" }
  ];
  document.getElementById('activityList').innerHTML = aktivliklar.map(a => `
    <div class="activity-item">
      <div class="activity-item__icon">${a.icon}</div>
      <div class="activity-item__text">${a.text}<small>${a.vaqt}</small></div>
    </div>
  `).join('');
}

// ===== FOYDALANUVCHILAR =====
function chizUsers(q = "") {
  let arr = demoUsers;
  if (q) arr = arr.filter(u => u.ism.toLowerCase().includes(q.toLowerCase()) || u.email.includes(q));

  document.getElementById('userTable').innerHTML = arr.map(u => `
    <tr>
      <td><strong>${u.ism}</strong></td>
      <td>${u.email}<br><small style="color:var(--muted)">${u.telefon}</small></td>
      <td><span class="rol-badge rol-badge--${u.rol}">${u.rol}</span></td>
      <td>${u.sana}</td>
      <td>
        <button class="action-btn" title="Ko'rish">👁</button>
        <button class="action-btn action-btn--danger" data-del-user="${u.id}" title="O'chirish">🗑</button>
      </td>
    </tr>
  `).join('');

  document.querySelectorAll('[data-del-user]').forEach(b => {
    b.addEventListener('click', () => {
      if (confirm("Foydalanuvchini o'chirmoqchimisiz?")) {
        toast("Foydalanuvchi o'chirildi (demo)", "info");
      }
    });
  });
}

// ===== DO'KONLAR =====
function chizDokonlar(q = "") {
  let arr = demoDokonlarAdmin;
  if (q) arr = arr.filter(d => d.nomi.toLowerCase().includes(q.toLowerCase()));

  document.getElementById('dokonTable').innerHTML = arr.map(d => `
    <tr>
      <td><strong>${d.nomi}</strong></td>
      <td>${d.shahar}</td>
      <td>${d.mahsulotSoni}</td>
      <td>${d.vip ? '<span class="vip-badge">VIP</span>' : '<span class="vip-badge vip-badge--off">—</span>'}</td>
      <td>
        <button class="action-btn" title="Ko'rish">👁</button>
        <button class="action-btn" data-vip="${d.id}" title="VIP toggle">⭐</button>
        <button class="action-btn action-btn--danger" data-del-dokon="${d.id}" title="O'chirish">🗑</button>
      </td>
    </tr>
  `).join('');

  document.querySelectorAll('[data-vip]').forEach(b => {
    b.addEventListener('click', () => {
      const d = demoDokonlarAdmin.find(x => x.id === Number(b.dataset.vip));
      d.vip = !d.vip;
      toast(`VIP ${d.vip ? "yoqildi" : "o'chirildi"} (demo)`, "info");
      chizDokonlar();
    });
  });
  document.querySelectorAll('[data-del-dokon]').forEach(b => {
    b.addEventListener('click', () => {
      if (confirm("Do'konni o'chirmoqchimisiz?")) toast("O'chirildi (demo)", "info");
    });
  });
}

// ===== MAHSULOTLAR =====
function chizMahsulotlarAdmin(q = "") {
  let arr = demoMahsulotlarAdmin;
  if (q) arr = arr.filter(m => m.nomi.toLowerCase().includes(q.toLowerCase()));

  document.getElementById('mahsulotTable').innerHTML = arr.map(m => `
    <tr>
      <td>${m.rasm} <strong>${m.nomi}</strong></td>
      <td>${narxFmt(m.narx)}</td>
      <td>${m.dokon}</td>
      <td>${m.holat === "faol"
        ? '<span class="rol-badge rol-badge--xaridor">Faol</span>'
        : '<span class="rol-badge rol-badge--admin">Bloklangan</span>'}</td>
      <td>
        <button class="action-btn" data-toggle-m="${m.id}" title="Holat">🔄</button>
        <button class="action-btn action-btn--danger" data-del-m="${m.id}" title="O'chirish">🗑</button>
      </td>
    </tr>
  `).join('');

  document.querySelectorAll('[data-toggle-m]').forEach(b => {
    b.addEventListener('click', () => {
      const m = demoMahsulotlarAdmin.find(x => x.id === Number(b.dataset.toggleM));
      m.holat = m.holat === "faol" ? "bloklangan" : "faol";
      toast(`Mahsulot ${m.holat}`, "info");
      chizMahsulotlarAdmin();
    });
  });
  document.querySelectorAll('[data-del-m]').forEach(b => {
    b.addEventListener('click', () => {
      if (confirm("Mahsulotni o'chirmoqchimisiz?")) {
        demoMahsulotlarAdmin = demoMahsulotlarAdmin.filter(x => x.id !== Number(b.dataset.delM));
        toast("O'chirildi");
        chizMahsulotlarAdmin();
        document.getElementById('statMahsulot').textContent = demoMahsulotlarAdmin.length;
      }
    });
  });
}

// ===== MODERATSIYA =====
function chizModeratsiya() {
  const list = document.getElementById('moderatsiyaList');
  const empty = document.getElementById('modEmpty');
  document.getElementById('modBadge').textContent = demoModeratsiya.length;

  if (demoModeratsiya.length === 0) {
    list.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  list.innerHTML = demoModeratsiya.map(m => `
    <div class="mod-item">
      <div class="mod-item__img">${m.rasm}</div>
      <div class="mod-item__body">
        <div class="mod-item__name">${m.nomi}</div>
        <div class="mod-item__meta">${m.dokon} · ${narxFmt(m.narx)} · ${m.tur}</div>
      </div>
      <div class="mod-item__actions">
        <button class="btn-sm btn-sm--ok" data-ok="${m.id}">✓ Tasdiqlash</button>
        <button class="btn-sm btn-sm--no" data-no="${m.id}">✕ Rad etish</button>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('[data-ok]').forEach(b => {
    b.addEventListener('click', () => {
      demoModeratsiya.splice(demoModeratsiya.findIndex(x => x.id === Number(b.dataset.ok)), 1);
      toast("✓ Tasdiqlandi");
      chizModeratsiya();
      document.getElementById('statModeratsiya').textContent = demoModeratsiya.length;
    });
  });
  list.querySelectorAll('[data-no]').forEach(b => {
    b.addEventListener('click', () => {
      demoModeratsiya.splice(demoModeratsiya.findIndex(x => x.id === Number(b.dataset.no)), 1);
      toast("✕ Rad etildi", "info");
      chizModeratsiya();
      document.getElementById('statModeratsiya').textContent = demoModeratsiya.length;
    });
  });
}

// ===== REKLAMA =====
function chizReklama() {
  const arr = [
    { nomi: "Bosh sahifa banner", joy: "Bosh sahifa", holat: "faol", muddat: "30 kun" },
    { nomi: "TOP e'lon paketi",  joy: "Qidiruv",     holat: "faol", muddat: "7 kun" },
    { nomi: "VIP do'kon oyi",    joy: "Do'konlar",   holat: "faol", muddat: "30 kun" },
    { nomi: "Yon panel banner",  joy: "Kategoriya",  holat: "to'xtatilgan", muddat: "—" }
  ];
  document.getElementById('reklamaGrid').innerHTML = arr.map(r => `
    <div class="reklama-card">
      <h3>${r.nomi}</h3>
      <p>Joylashuv: ${r.joy}<br>Muddat: ${r.muddat}<br>Holat: <strong>${r.holat}</strong></p>
      <button class="btn btn--ghost" style="padding:8px 14px;font-size:13px">Boshqarish</button>
    </div>
  `).join('');
}

// ===== SOZLAMALAR =====
function initSozlamalar() {
  document.getElementById('sozlamaForm').addEventListener('submit', (e) => {
    e.preventDefault();
    toast("✅ Sozlamalar saqlandi");
  });
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  initUserMenu();
  initTabs();
  initDashboard();
  chizUsers();
  chizDokonlar();
  chizMahsulotlarAdmin();
  chizModeratsiya();
  chizReklama();
  initSozlamalar();

  // Qidiruvlar
  document.getElementById('userSearch').addEventListener('input', (e) => chizUsers(e.target.value.trim()));
  document.getElementById('dokonSearch').addEventListener('input', (e) => chizDokonlar(e.target.value.trim()));
  document.getElementById('mahsulotSearch').addEventListener('input', (e) => chizMahsulotlarAdmin(e.target.value.trim()));

  // Mobil menyu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('is-open'));
});