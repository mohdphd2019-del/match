/* ─────────────────────────────────────────
   Care Match — main.js
   كير ماتش — الملف الرئيسي للجافاسكريبت
   ───────────────────────────────────────── */

'use strict';

/* ── Language Toggle ── */
const translations = {
  en: {
    'nav-professionals': 'For Professionals',
    'nav-employers': 'For Employers',
    'nav-how': 'How It Works',
    'nav-about': 'About',
    'nav-login': 'Sign In',
    'nav-signup': 'Get Started',
    'hero-badge': 'Trusted by 500+ Healthcare Employers in MENA',
    'hero-title': 'Your Healthcare Career<br>Starts <span class="accent">Here.</span>',
    'hero-desc': 'The AI-powered marketplace connecting healthcare professionals with top hospitals across Saudi Arabia and the Arab world. Let employers come to you.',
    'cta-pro': "I'm a Healthcare Professional",
    'cta-emp': "I'm an Employer",
    'tab-pro': 'For Professionals',
    'tab-emp': 'For Employers',
    'how-label': 'How It Works',
    'how-title': 'Hired in 20 days or less',
    'ksa-label': 'Built for the Region',
    'ksa-title': 'Designed for Saudi Arabia & the Arab World',
    'footer-copy': '© 2025 Care Match Health Technologies · Riyadh, Saudi Arabia',
  },
  ar: {
    'nav-professionals': 'للكوادر الصحية',
    'nav-employers': 'لأصحاب العمل',
    'nav-how': 'كيف تعمل المنصة',
    'nav-about': 'عن المنصة',
    'nav-login': 'تسجيل الدخول',
    'nav-signup': 'ابدأ الآن',
    'hero-badge': 'موثوقة من أكثر من 500 جهة صحية في الشرق الأوسط',
    'hero-title': 'مسيرتك في الرعاية الصحية<br>تبدأ <span class="accent">هنا.</span>',
    'hero-desc': 'المنصة المدعومة بالذكاء الاصطناعي لتوصيل الكوادر الصحية بأفضل المستشفيات في المملكة العربية السعودية والعالم العربي.',
    'cta-pro': 'أنا كادر صحي',
    'cta-emp': 'أنا صاحب عمل',
    'tab-pro': 'للكوادر الصحية',
    'tab-emp': 'لأصحاب العمل',
    'how-label': 'كيف تعمل المنصة',
    'how-title': 'توظيف في 20 يومًا أو أقل',
    'ksa-label': 'مصمّمة للمنطقة',
    'ksa-title': 'مصمّمة للمملكة العربية السعودية والعالم العربي',
    'footer-copy': '© 2025 كير ماتش للتقنيات الصحية · الرياض، المملكة العربية السعودية',
  }
};

let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  const isRTL = lang === 'ar';

  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
});

/* ── Audience Tabs ── */
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tab);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.getAttribute('data-panel') === tab);
  });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
});

/* ── Specialty Pills ── */
document.querySelectorAll('.spec-pill').forEach(pill => {
  pill.addEventListener('click', function () {
    document.querySelectorAll('.spec-pill').forEach(p => p.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ── Scroll Animations ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

/* ── Smooth Scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── Initialize ── */
document.addEventListener('DOMContentLoaded', () => {
  setLanguage('en');
  console.log('Care Match Platform initialized ✓');
});
