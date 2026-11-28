// ===== DEMO FOYDALANUVCHI =====
// Firebase ulanguncha demo rejim
const DEMO_USER = {
  email: "demo@bormi.uz",
  parol: "demo123",
  ism: "Demo Foydalanuvchi",
  rol: "xaridor"
};

// ===== YORDAMCHI =====
function xato(matn, elId) {
  const el = document.getElementById(elId);
  el.textContent = matn;
  el.hidden = false;
  setTimeout(() => { el.hidden = true; }, 5000);
}

function muvaffaqiyat(matn) {
  // Toast uslubida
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

// ===== TABLAR =====
function initTabs() {
  const tabs = document.querySelectorAll('.auth__tab');
  const emailForm = document.getElementById('emailForm');
  const telefonForm = document.getElementById('telefonForm');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');

      if (tab.dataset.tab === 'email') {
        emailForm.hidden = false;
        telefonForm.hidden = true;
      } else {
        emailForm.hidden = true;
        telefonForm.hidden = false;
      }
    });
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

// ===== EMAIL BILAN KIRISH =====
function initEmailForm() {
  const form = document.getElementById('emailForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const parol = document.getElementById('parol').value;

    if (!email || !parol) {
      xato("Email va parolni kiriting.", 'emailError');
      return;
    }

    // Demo tekshiruv
    if (email === DEMO_USER.email && parol === DEMO_USER.parol) {
      const user = { email: DEMO_USER.email, ism: DEMO_USER.ism, rol: DEMO_USER.rol };
      localStorage.setItem("bormi_user", JSON.stringify(user));
      muvaffaqiyat("✅ Kirdingiz! Yo'naltirilmoqda...");
      setTimeout(() => {
        window.location.href = user.rol === "sotuvchi" ? "sotuvchi.html" : "kabinet.html";
      }, 800);
    } else {
      xato("Email yoki parol noto'g'ri. Demo: demo@bormi.uz / demo123", 'emailError');
    }
  });
}

// ===== TELEFON BILAN KIRISH =====
let smsYuborilgan = false;
let countdownInterval = null;

function initTelefonForm() {
  const form = document.getElementById('telefonForm');
  const telefon = document.getElementById('telefon');
  const smsBlok = document.getElementById('smsBlok');
  const smsKod = document.getElementById('smsKod');
  const telefonBtn = document.getElementById('telefonBtn');
  const kodTimer = document.getElementById('kodTimer');

  // Telefon formatlash: 90 123 45 67
  telefon.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 9);
    let out = "";
    if (v.length > 0) out += v.slice(0, 2);
    if (v.length > 2) out += " " + v.slice(2, 5);
    if (v.length > 5) out += " " + v.slice(5, 7);
    if (v.length > 7) out += " " + v.slice(7, 9);
    e.target.value = out;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raqam = telefon.value.replace(/\s/g, '');

    if (!smsYuborilgan) {
      // 1-bosqich: kod yuborish
      if (raqam.length < 9) {
        xato("To'liq telefon raqamni kiriting.", 'telefonError');
        return;
      }

      smsYuborilgan = true;
      smsBlok.hidden = false;
      telefonBtn.textContent = "Tasdiqlash";
      smsKod.focus();
      muvaffaqiyat("📩 SMS kod yuborildi! (Demo: 123456)");

      // Countdown
      let soniya = 60;
      kodTimer.textContent = soniya;
      countdownInterval = setInterval(() => {
        soniya--;
        kodTimer.textContent = soniya;
        if (soniya <= 0) {
          clearInterval(countdownInterval);
          smsYuborilgan = false;
          telefonBtn.textContent = "Qayta yuborish";
        }
      }, 1000);

    } else {
      // 2-bosqich: kodni tekshirish
      const kod = smsKod.value.trim();
      if (kod === "123456") {
        const user = {
          telefon: "+998" + raqam,
          ism: "Telefon Foydalanuvchi",
          rol: "xaridor"
        };
        localStorage.setItem("bormi_user", JSON.stringify(user));
        clearInterval(countdownInterval);
        muvaffaqiyat("✅ Kirdingiz! Yo'naltirilmoqda...");
        setTimeout(() => window.location.href = "kabinet.html", 800);
      } else {
        xato("Kod noto'g'ri. Demo kod: 123456", 'telefonError');
      }
    }
  });
}

// ===== IJTIMOIY (demo) =====
function initSocial() {
  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      xato("Bu funksiya tez orada ishga tushadi.", 'emailError');
    });
  });
}

// ===== ISHGA TUSHIRISH =====
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initEye();
  initEmailForm();
  initTelefonForm();
  initSocial();

  // Agar allaqachon kirgan bo'lsa
  const user = localStorage.getItem("bormi_user");
  if (user) {
    const u = JSON.parse(user);
    muvaffaqiyat(`Xush kelibsiz, ${u.ism || u.email || u.telefon}!`);
  }
});