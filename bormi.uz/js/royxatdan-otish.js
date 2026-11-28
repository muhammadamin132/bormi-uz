// ===== HOLAT =====
let tanlanganRol = "xaridor";

// ===== XATO =====
function xato(matn) {
  const el = document.getElementById('regError');
  el.textContent = matn;
  el.hidden = false;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => { el.hidden = true; }, 5000);
}

// ===== TOAST =====
function muvaffaqiyat(matn) {
  const t = document.createElement('div');
  t.textContent = matn;
  t.style.cssText = `
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
    background: #16a34a; color: #fff; padding: 12px 20px;
    border-radius: 10px; font-weight: 600; font-size: 14px;
    z-index: 999; box-shadow: 0 8px 30px rgba(0,0,0,.15);
  `;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ===== ROL TANLASH =====
function initRol() {
  const cards = document.querySelectorAll('.role-card');
  const sotuvchiFields = document.getElementById('sotuvchiFields');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('is-active'));
      card.classList.add('is-active');
      tanlanganRol = card.dataset.rol;
      sotuvchiFields.hidden = tanlanganRol !== "sotuvchi";
    });
  });

  // URL'dan ?rol=sotuvchi
  const p = new URLSearchParams(window.location.search).get('rol');
  if (p === "sotuvchi") {
    document.querySelector('[data-rol="sotuvchi"]').click();
  }
}

// ===== TELEFON FORMATI =====
function initTelefon() {
  const telefon = document.getElementById('telefon');
  telefon.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 9);
    let out = "";
    if (v.length > 0) out += v.slice(0, 2);
    if (v.length > 2) out += " " + v.slice(2, 5);
    if (v.length > 5) out += " " + v.slice(5, 7);
    if (v.length > 7) out += " " + v.slice(7, 9);
    e.target.value = out;
  });
}

// ===== PAROLNI KO'RSATISH =====
function initEye() {
  document.querySelectorAll('.field__eye').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.eye);
      if (input.type === "password") {
        input.type = "text";
        btn.textContent = "🙈";
      } else {
        input.type = "password";
        btn.textContent = "👁";
      }
    });
  });
}

// ===== PAROL KUCHI =====
function initParolKuch() {
  const parol = document.getElementById('parol');
  const fill = document.getElementById('parolFill');
  const text = document.getElementById('parolText');

  parol.addEventListener('input', () => {
    const v = parol.value;
    let ball = 0;
    if (v.length >= 8) ball++;
    if (/[A-Z]/.test(v)) ball++;
    if (/[0-9]/.test(v)) ball++;
    if (/[^A-Za-z0-9]/.test(v)) ball++;

    const renklar = ["#ef4444", "#f59e0b", "#eab308", "#16a34a"];
    const matnlar = ["Juda kuchsiz", "Kuchsiz", "O'rtacha", "Kuchli"];
    const foiz = [25, 50, 75, 100];

    if (v.length === 0) {
      fill.style.width = "0";
      text.textContent = "Kamida 8 belgi";
      text.style.color = "var(--muted)";
      return;
    }

    const idx = Math.max(0, ball - 1);
    fill.style.width = foiz[idx] + "%";
    fill.style.background = renklar[idx];
    text.textContent = matnlar[idx];
    text.style.color = renklar[idx];
  });
}

// ===== FORMA YUBORISH =====
function initForm() {
  const form = document.getElementById('regForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const ism = document.getElementById('ism').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefon = document.getElementById('telefon').value.replace(/\s/g, '');
    const parol = document.getElementById('parol').value;
    const parol2 = document.getElementById('parol2').value;
    const shartlar = document.getElementById('shartlar').checked;

    // Validatsiya
    if (ism.length < 3) return xato("Ism va familiyani to'liq kiriting.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return xato("Email noto'g'ri.");
    if (telefon.length < 9) return xato("Telefon raqam to'liq emas.");
    if (parol.length < 8) return xato("Parol kamida 8 belgi bo'lishi kerak.");
    if (parol !== parol2) return xato("Parollar mos kelmadi.");
    if (!shartlar) return xato("Shartlarga rozilik bildiring.");

    if (tanlanganRol === "sotuvchi") {
      const dokonNomi = document.getElementById('dokonNomi').value.trim();
      const shahar = document.getElementById('dokonShahar').value;
      if (!dokonNomi) return xato("Do'kon nomini kiriting.");
      if (!shahar) return xato("Shaharni tanlang.");
    }

    // Demo: localStorage'ga saqlash
    const user = {
      ism, email,
      telefon: "+998" + telefon,
      rol: tanlanganRol,
      sana: Date.now()
    };

    if (tanlanganRol === "sotuvchi") {
      user.dokon = {
        nomi: document.getElementById('dokonNomi').value.trim(),
        shahar: document.getElementById('dokonShahar').value
      };
    }

    localStorage.setItem("bormi_user", JSON.stringify(user));
    muvaffaqiyat("✅ Hisob yaratildi! Yo'naltirilmoqda...");

    setTimeout(() => {
      window.location.href = tanlanganRol === "sotuvchi" ? "sotuvchi.html" : "kabinet.html";
    }, 900);
  });
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  initRol();
  initTelefon();
  initEye();
  initParolKuch();
  initForm();
});