// ===== DEMO MA'LUMOTLAR =====
const barchaMahsulotlar = [
  { id: 1, nomi: "iPhone 16 Pro Max", narx: 14000000, dokon: "Navoiy Elektronika", shahar: "Navoiy",    rasm: "📱" },
  { id: 2, nomi: "MacBook Air M3",    narx: 18500000, dokon: "TechnoPlus",         shahar: "Toshkent",  rasm: "💻" },
  { id: 3, nomi: "Samsung Galaxy S25",narx: 11200000, dokon: "Samarqand Mall",     shahar: "Samarqand", rasm: "📱" },
  { id: 4, nomi: "LG 55\" 4K TV",     narx: 6500000,  dokon: "Buxoro Texno",       shahar: "Buxoro",    rasm: "📺" },
  { id: 5, nomi: "Sony PlayStation 5",narx: 7500000,  dokon: "TechnoPlus",         shahar: "Toshkent",  rasm: "🎮" }
];

// ===== YORDAMCHI =====
function narxFmt(n) {
  return new Intl.NumberFormat('uz-UZ').format(n) + " so'm";
}

function toast(matn, tur = "success") {
  const t = document.createElement('div');
  t.textContent = matn;
  const rang = tur === "success" ? "#16a34a" : tur === "error" ? "#dc2626" : "#2563eb";
  t.style.cssText = `
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
    background: ${rang}; color: #fff; padding: 12px 20px;
    border-radius: 10px; font-weight: 600; font-size: 14px;
    z-index: 999; box-shadow: 0 8px 30px rgba(0,0,0,.15);
  `;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ===== FOYDALANUVCHI =====
function getUser() {
  try {
    return JSON.parse(localStorage.getItem("bormi_user")) || null;
  } catch { return null; }
}

function setUser(user) {
  localStorage.setItem("bormi_user", JSON.stringify(user));
}

// ===== USER MENYU =====
function initUserMenu(user) {
  const avatar = document.getElementById('userAvatar');
  const name = document.getElementById('userName');
  avatar.textContent = (user.ism || user.email || "F")[0].toUpperCase();
  name.textContent = user.ism || user.email || "Foydalanuvchi";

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
      localStorage.removeItem("bormi_user");
      window.location.href = "index.html";
    }
  });
}

// ===== PROFILNI TO'LDIRISH =====
function initProfil(user) {
  document.getElementById('profileAvatar').textContent = (user.ism || "F")[0].toUpperCase();
  document.getElementById('profileName').textContent = user.ism || "Foydalanuvchi";
  document.getElementById('profileEmail').textContent = user.email || user.telefon || "—";
  document.getElementById('profileRol').textContent =
    user.rol === "sotuvchi" ? "Sotuvchi" : "Xaridor";

  document.getElementById('ism').value = user.ism || "";
  document.getElementById('email').value = user.email || "";
  document.getElementById('telefon').value = user.telefon || "";
  document.getElementById('shahar').value = user.shahar || "";

  document.getElementById('profilForm').addEventListener('submit', (e) => {
    e.preventDefault();
    user.ism = document.getElementById('ism').value.trim();
    user.email = document.getElementById('email').value.trim();
    user.telefon = document.getElementById('telefon').value.trim();
    user.shahar = document.getElementById('shahar').value;

    if (!user.ism || !user.email) {
      toast("Ism va email majburiy.", "error");
      return;
    }
    setUser(user);
    toast("✅ Profil saqlandi!");
    initProfil(user);
    initUserMenu(user);
  });
}

// ===== TABLAR =====
function initTabs() {
  const items = document.querySelectorAll('.kabinet-nav__item');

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

  // URL hash
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const tab = document.querySelector(`[data-tab="${hash}"]`);
    if (tab) tab.click();
  }
}

// ===== SOZLAMALAR =====
function initSozlamalar() {
  document.getElementById('setEmail').addEventListener('change', (e) => {
    toast(e.target.checked ? "Email xabarnomalar yoqildi" : "Email xabarnomalar o'chirildi", "info");
  });
  document.getElementById('setSms').addEventListener('change', (e) => {
    toast(e.target.checked ? "SMS xabarnomalar yoqildi" : "SMS xabarnomalar o'chirildi", "info");
  });

  document.getElementById('parolBtn').addEventListener('click', () => {
    const eski = document.getElementById('eskiParol').value;
    const yangi = document.getElementById('yangiParol').value;
    if (!eski || yangi.length < 8) {
      toast("Parolni to'liq kiriting (8+ belgi).", "error");
      return;
    }
    toast("✅ Parol yangilandi (demo)");
    document.getElementById('eskiParol').value = "";
    document.getElementById('yangiParol').value = "";
  });

  document.getElementById('ochirishBtn').addEventListener('click', () => {
    if (confirm("Hisobingizni butunlay o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.")) {
      localStorage.removeItem("bormi_user");
      localStorage.removeItem("bormi_sevimlilar");
      toast("Hisob o'chirildi.", "info");
      setTimeout(() => window.location.href = "index.html", 800);
    }
  });
}

// ===== SEVIMLILAR TAB =====
function initSevimlilar() {
  const ids = JSON.parse(localStorage.getItem("bormi_sevimlilar")) || [];
  const grid = document.getElementById('sevimlilarGrid');
  const empty = document.getElementById('sevimlilarEmpty');
  const count = document.getElementById('sevimlilarCount');

  const mahsulotlar = barchaMahsulotlar.filter(m => ids.includes(m.id));

  count.textContent = `${mahsulotlar.length} ta saqlangan mahsulot`;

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
        <div class="product__meta">${m.dokon} · ${m.shahar}</div>
      </div>
    </a>
  `).join('');
}

// ===== SO'ROVLAR TARIXI =====
function initTarix() {
  const tarix = JSON.parse(localStorage.getItem("bormi_tarix")) || [];
  const list = document.getElementById('tarixList');
  const empty = document.getElementById('tarixEmpty');

  if (tarix.length === 0) {
    list.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  list.innerHTML = tarix.map(t => `
    <a href="mahsulot.html?id=${t.id}" class="tarix-item">
      <div class="tarix-item__icon">${t.rasm}</div>
      <div class="tarix-item__body">
        <div class="tarix-item__name">${t.nomi}</div>
        <div class="tarix-item__meta">${t.dokon} · ${new Date(t.sana).toLocaleDateString('uz-UZ')}</div>
      </div>
    </a>
  `).join('');
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  let user = getUser();

  // Demo: agar foydalanuvchi yo'q bo'lsa, demo user
  if (!user) {
    user = {
      ism: "Demo Foydalanuvchi",
      email: "demo@bormi.uz",
      telefon: "+998901234567",
      shahar: "Toshkent",
      rol: "xaridor"
    };
    setUser(user);
  }

  // Demo tarix (birinchi marta)
  if (!localStorage.getItem("bormi_tarix")) {
    localStorage.setItem("bormi_tarix", JSON.stringify([
      { id: 1, nomi: "iPhone 16 Pro Max", rasm: "📱", dokon: "Navoiy Elektronika", sana: Date.now() - 86400000 },
      { id: 2, nomi: "MacBook Air M3", rasm: "💻", dokon: "TechnoPlus", sana: Date.now() - 172800000 }
    ]));
  }

  initUserMenu(user);
  initProfil(user);
  initTabs();
  initSozlamalar();
  initSevimlilar();
  initTarix();

  // Mobil menyu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('is-open'));
});