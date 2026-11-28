// ===== DEMO MA'LUMOTLAR =====
const demoDokonlar = [
  { id: 1,  nomi: "TechnoPlus",         shahar: "Toshkent",  vip: true,  mahsulotSoni: 245, telefon: "+998901234567" },
  { id: 2,  nomi: "Navoiy Elektronika", shahar: "Navoiy",    vip: true,  mahsulotSoni: 87,  telefon: "+998902345678" },
  { id: 3,  nomi: "Samarqand Mall",     shahar: "Samarqand", vip: false, mahsulotSoni: 132, telefon: "+998903456789" },
  { id: 4,  nomi: "Buxoro Texno",       shahar: "Buxoro",    vip: false, mahsulotSoni: 56,  telefon: "+998904567890" },
  { id: 5,  nomi: "Namangan Elektro",   shahar: "Namangan",  vip: false, mahsulotSoni: 78,  telefon: "+998905678901" },
  { id: 6,  nomi: "Andijon Texnika",    shahar: "Andijon",   vip: false, mahsulotSoni: 45,  telefon: "+998906789012" },
  { id: 7,  nomi: "Farg'ona Mall",      shahar: "Farg'ona",  vip: true,  mahsulotSoni: 190, telefon: "+998907890123" },
  { id: 8,  nomi: "Qarshi Savdo",       shahar: "Qarshi",    vip: false, mahsulotSoni: 34,  telefon: "+998908901234" },
  { id: 9,  nomi: "Urganch Texno",      shahar: "Urganch",   vip: false, mahsulotSoni: 28,  telefon: "+998909012345" },
  { id: 10, nomi: "Toshkent Mega Store",shahar: "Toshkent",  vip: true,  mahsulotSoni: 312, telefon: "+998910123456" }
];

// ===== HOLAT =====
const holat = {
  shahar: [],
  faqatVip: false,
  sort: "nomi"
};

// ===== FILTRLARNI CHIZISH =====
function chizFiltrlar() {
  const shaharlar = [...new Set(demoDokonlar.map(d => d.shahar))].sort();
  const box = document.getElementById('filterShahar');
  box.innerHTML = shaharlar.map(sh => {
    const soni = demoDokonlar.filter(d => d.shahar === sh).length;
    const checked = holat.shahar.includes(sh) ? 'checked' : '';
    return `
      <label class="filter__option">
        <input type="checkbox" value="${sh}" ${checked}>
        <span>${sh}</span>
        <small>${soni}</small>
      </label>
    `;
  }).join('');

  box.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('change', (e) => {
      const sh = e.target.value;
      if (e.target.checked) holat.shahar.push(sh);
      else holat.shahar = holat.shahar.filter(x => x !== sh);
      chizDokonlar();
    });
  });
}

// ===== FILTRLASH VA SARALASH =====
function filtrlangan() {
  let res = [...demoDokonlar];

  if (holat.shahar.length) {
    res = res.filter(d => holat.shahar.includes(d.shahar));
  }
  if (holat.faqatVip) {
    res = res.filter(d => d.vip);
  }

  if (holat.sort === "nomi") res.sort((a, b) => a.nomi.localeCompare(b.nomi));
  if (holat.sort === "mahsulot-desc") res.sort((a, b) => b.mahsulotSoni - a.mahsulotSoni);
  if (holat.sort === "mahsulot-asc")  res.sort((a, b) => a.mahsulotSoni - b.mahsulotSoni);
  if (holat.sort === "vip") res.sort((a, b) => (b.vip ? 1 : 0) - (a.vip ? 1 : 0));

  return res;
}

// ===== DO'KONLARNI CHIZISH =====
function chizDokonlar() {
  const res = filtrlangan();
  const grid = document.getElementById('dokonlarGrid');
  const empty = document.getElementById('emptyState');
  const count = document.getElementById('dokonlarCount');

  count.textContent = `${res.length} ta do'kon topildi`;

  if (res.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = res.map(d => `
    <div class="dokon-card">
      <div class="dokon-card__head">
        <div class="dokon-card__logo">${d.nomi[0]}</div>
        <div>
          <div class="dokon-card__name">
            ${d.nomi}
            ${d.vip ? '<span class="badge">VIP</span>' : ''}
          </div>
          <div class="dokon-card__shahar">📍 ${d.shahar}</div>
        </div>
      </div>
      <div class="dokon-card__stats">
        <span><strong>${d.mahsulotSoni}</strong> mahsulot</span>
      </div>
      <a href="dokon.html?id=${d.id}" class="dokon-card__btn">Do'konni ko'rish →</a>
    </div>
  `).join('');
}

// ===== TOZALASH =====
function tozalash() {
  holat.shahar = [];
  holat.faqatVip = false;
  holat.sort = "nomi";
  document.getElementById('faqatVip').checked = false;
  document.getElementById('sortSelect').value = "nomi";
  chizFiltrlar();
  chizDokonlar();
}

// ===== ISHGA TUSHIRISH =====
function init() {
  chizFiltrlar();
  chizDokonlar();

  document.getElementById('faqatVip').addEventListener('change', (e) => {
    holat.faqatVip = e.target.checked;
    chizDokonlar();
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    holat.sort = e.target.value;
    chizDokonlar();
  });

  document.getElementById('resetFilters').addEventListener('click', tozalash);
  document.getElementById('emptyReset').addEventListener('click', tozalash);

  document.getElementById('filtersToggle').addEventListener('click', () => {
    document.getElementById('dokonFilters').classList.toggle('is-open');
  });

  // URL'dan vip=1
  const p = new URLSearchParams(window.location.search);
  if (p.get('vip') === '1') {
    holat.faqatVip = true;
    document.getElementById('faqatVip').checked = true;
    chizDokonlar();
  }

  // Mobil menyu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('is-open'));
}

document.addEventListener('DOMContentLoaded', init);