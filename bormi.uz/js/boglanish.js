// ===== TELEFON FORMATI =====
function initTelefon() {
  const telefon = document.getElementById('telefon');
  telefon.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '');
    // +998 bilan boshlansa olib tashlaymiz
    if (v.startsWith('998')) v = v.slice(3);
    v = v.slice(0, 9);
    let out = "+998 ";
    if (v.length > 0) out += v.slice(0, 2);
    if (v.length > 2) out += " " + v.slice(2, 5);
    if (v.length > 5) out += " " + v.slice(5, 7);
    if (v.length > 7) out += " " + v.slice(7, 9);
    e.target.value = out;
  });
}

// ===== XATO =====
function xato(matn) {
  const el = document.getElementById('formError');
  el.textContent = matn;
  el.hidden = false;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => { el.hidden = true; }, 6000);
}

// ===== TOAST =====
function toast(matn, tur = "success") {
  const rang = tur === "success" ? "#16a34a" : tur === "error" ? "#dc2626" : "#2563eb";
  const t = document.createElement('div');
  t.textContent = matn;
  t.style.cssText = `
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
    background: ${rang}; color: #fff; padding: 14px 22px;
    border-radius: 10px; font-weight: 600; font-size: 14px;
    z-index: 999; box-shadow: 0 8px 30px rgba(0,0,0,.15);
    max-width: 90vw; text-align: center;
  `;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ===== FORMA YUBORISH =====
function initForm() {
  const form = document.getElementById('aloqaForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const ism = document.getElementById('ism').value.trim();
    const telefon = document.getElementById('telefon').value.replace(/\D/g, '');
    const email = document.getElementById('email').value.trim();
    const mavzu = document.getElementById('mavzu').value;
    const xabar = document.getElementById('xabar').value.trim();
    const rozilik = document.getElementById('rozilik').checked;

    // Validatsiya
    if (ism.length < 3) return xato("Ismingizni to'liq kiriting.");
    if (telefon.length < 12) return xato("Telefon raqam to'liq emas (9 xonali).");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return xato("Email noto'g'ri.");
    if (!mavzu) return xato("Mavzuni tanlang.");
    if (xabar.length < 10) return xato("Xabar kamida 10 belgi bo'lishi kerak.");
    if (!rozilik) return xato("Maxfiylik siyosatiga rozilik bering.");

    // Demo: localStorage'ga saqlash
    const xabarlar = JSON.parse(localStorage.getItem("bormi_xabarlar")) || [];
    xabarlar.push({
      id: Date.now(),
      ism, telefon, email, mavzu, xabar,
      sana: new Date().toISOString()
    });
    localStorage.setItem("bormi_xabarlar", JSON.stringify(xabarlar));

    // Muvaffaqiyat
    toast("✅ Xabaringiz yuborildi! 24 soat ichida javob beramiz.");
    form.reset();
    document.getElementById('telefon').value = "";

    // Tugmani vaqtincha o'chirish
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = "✅ Yuborildi";
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = original;
    }, 3000);
  });
}

// ===== MOBIL MENYU =====
function initBurger() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) burger.addEventListener('click', () => nav.classList.toggle('is-open'));
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  initTelefon();
  initForm();
  initBurger();
});