// ===== FAQ MA'LUMOTLARI =====
const faqData = [
  {
    savol: "BorMi.uz nima?",
    javob: "BorMi.uz — O'zbekistondagi do'konlarda kerakli mahsulot qayerda borligini bitta joydan topish, narxlarni solishtirish va sotuvchi bilan bog'lanish uchun platforma. Saytning o'zi mahsulot sotmaydi."
  },
  {
    savol: "BorMi.uz orqali xarid qilsam bo'ladimi?",
    javob: "Yo'q. BorMi.uz — bu qidiruv va solishtirish platformasi. Sayt mahsulot sotmaydi va yetkazib bermaydi. Xaridor sotuvchi bilan bevosita bog'lanadi."
  },
  {
    savol: "To'lovni sayt orqali amalga oshiramanmi?",
    javob: "Yo'q. To'lov sayt orqali amalga oshirilmaydi. Xaridor va sotuvchi o'zaro kelishadi. Oldindan to'lov qilishdan ehtiyot bo'ling — naqd yoki kafolatli usulni afzal ko'ring."
  },
  {
    savol: "Sotuvchi bo'lish uchun nima qilish kerak?",
    javob: "Ro'yxatdan o'tish sahifasida 'Sotuvchi' rolini tanlang, do'kon nomi va manzilini kiriting, so'ng sotuvchi kabineti orqali mahsulot qo'shishingiz mumkin."
  },
  {
    savol: "Mahsulot qo'shish pullikmi?",
    javob: "Asosiy e'lon joylashtirish bepul. VIP do'kon, TOP e'lon va biznes obuna kabi pullik imkoniyatlar mavjud — ular qo'shimcha ko'rinish beradi."
  },
  {
    savol: "VIP do'kon nima?",
    javob: "VIP do'kon — do'kon profilini reklama qilish imkoniyati. VIP do'konlar ro'yxatda yuqorida ko'rinadi va maxsus belgi bilan ajralib turadi."
  },
  {
    savol: "TOP e'lon nima?",
    javob: "TOP e'lon — mahsulotni qidiruv natijalarida yuqoriga chiqarish imkoniyati. Bu mahsulotning ko'rinishini oshiradi."
  },
  {
    savol: "Mahsulot narxi qanday ko'rsatiladi?",
    javob: "Har bir mahsulot kartochkasida narx, do'kon nomi va shahar ko'rsatiladi. Turli do'konlardagi narxlarni solishtirib, o'zingizga ma'qulini tanlashingiz mumkin."
  },
  {
    savol: "Sevimlilar nima uchun kerak?",
    javob: "Sevimlilar — yoqqan mahsulotlarni saqlab qo'yish imkoniyati. Keyinroq ularni ko'rish va solishtirish uchun ishlatiladi. Buning uchun hisobga kirish kerak."
  },
  {
    savol: "Hisobni qanday yarataman?",
    javob: "Ro'yxatdan o'tish sahifasida telefon yoki email, parol kiritib, xaridor yoki sotuvchi rolini tanlaysiz. SMS tasdiqlash orqali hisob faollashtiriladi."
  },
  {
    savol: "Parolimni unutdim, nima qilaman?",
    javob: "Kirish sahifasida 'Parolni tiklash' tugmasini bosing, telefon yoki emailni kiriting — tiklash havolasi yuboriladi."
  },
  {
    savol: "Shikoyat qanday yuboriladi?",
    javob: "Mahsulot yoki do'kon sahifasida 'Shikoyat qilish' tugmasi mavjud. Shikoyat admin panel orqali ko'rib chiqiladi va moderatsiya qilinadi."
  },
  {
    savol: "Sayt qaysi shaharlarda ishlaydi?",
    javob: "BorMi.uz butun O'zbekiston bo'ylab ishlaydi. Qidiruvda shahar bo'yicha filtrlab, o'zingizga yaqin do'konlarni topishingiz mumkin."
  },
  {
    savol: "Saytdan foydalanish bepulmi?",
    javob: "Xaridorlar uchun qidirish va ko'rish bepul. Sotuvchilar uchun asosiy e'lon bepul, qo'shimcha imkoniyatlar pullik."
  },
  {
    savol: "Ma'lumotlarim xavfsizmi?",
    javob: "Parollar shifrlanadi, SMS tasdiqlash ishlatiladi. Batafsil ma'lumot Maxfiylik siyosati sahifasida keltirilgan."
  }
];

// ===== RENDER =====
function renderFaq(list) {
  const box = document.getElementById('faqList');
  const empty = document.getElementById('faqEmpty');

  if (list.length === 0) {
    box.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  box.innerHTML = list.map((item, i) => `
    <div class="faq__item" data-index="${i}">
      <button class="faq__question" aria-expanded="false">
        <span>${item.savol}</span>
        <span class="faq__icon">+</span>
      </button>
      <div class="faq__answer">
        <div class="faq__answer-inner">${item.javob}</div>
      </div>
    </div>
  `).join('');

  // Akkordeon
  box.querySelectorAll('.faq__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      const isOpen = item.classList.contains('is-open');

      // Boshqalarni yopish (ixtiyoriy)
      box.querySelectorAll('.faq__item.is-open').forEach(el => {
        el.classList.remove('is-open');
        el.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ===== QIDIRUV =====
function initSearch() {
  const input = document.getElementById('faqSearch');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const filtered = q
      ? faqData.filter(item =>
          item.savol.toLowerCase().includes(q) ||
          item.javob.toLowerCase().includes(q)
        )
      : faqData;
    renderFaq(filtered);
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
  renderFaq(faqData);
  initSearch();
  initBurger();
});