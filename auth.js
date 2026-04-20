/* ─────────────────────────────────────────
   Care Match Design System — styles.css
   كير ماتش — نظام التصميم
   ───────────────────────────────────────── */

@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Tajawal:wght@400;500;700&display=swap');

/* ── CSS Variables ── */
:root {
  --teal-50:  #E1F5EE;
  --teal-100: #9FE1CB;
  --teal-400: #1D9E75;
  --teal-600: #0F6E56;
  --teal-800: #085041;
  --teal-900: #062E22;

  --blue-50:  #E6F1FB;
  --blue-400: #378ADD;
  --blue-600: #185FA5;

  --amber-50:  #FAEEDA;
  --amber-100: #FAC775;
  --amber-400: #BA7517;

  --coral-50:  #FAECE7;
  --coral-400: #D85A30;

  --gray-50:  #F1EFE8;
  --gray-100: #D3D1C7;
  --gray-400: #888780;
  --gray-600: #5F5E5A;

  --white: #ffffff;
  --black: #1a1a1a;

  --font-heading: 'Montserrat', sans-serif;
  --font-body: 'Tajawal', sans-serif;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 9999px;

  --shadow-sm: 0 1px 4px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 16px rgba(0,0,0,0.08);
  --shadow-lg: 0 8px 32px rgba(0,0,0,0.12);

  --transition: 0.18s ease;
}

/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.7;
  color: var(--black);
  background: var(--white);
  -webkit-font-smoothing: antialiased;
}

/* ── RTL Support ── */
[dir="rtl"] { direction: rtl; }
[dir="rtl"] .nav-links { flex-direction: row-reverse; }

/* ── Typography ── */
h1, h2, h3, h4, h5 {
  font-family: var(--font-heading);
  font-weight: 800;
  line-height: 1.2;
  color: var(--teal-800);
}
h1 { font-size: clamp(28px, 4vw, 48px); }
h2 { font-size: clamp(22px, 3vw, 36px); }
h3 { font-size: clamp(18px, 2.5vw, 24px); }
h4 { font-size: 18px; }
p  { color: var(--gray-600); }

/* ── Layout ── */
.container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
.section   { padding: 72px 0; }
.grid-2    { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
.grid-3    { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.grid-4    { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.flex      { display: flex; }
.flex-center { display: flex; align-items: center; justify-content: center; }
.gap-8  { gap: 8px; }
.gap-12 { gap: 12px; }
.gap-16 { gap: 16px; }
.gap-24 { gap: 24px; }

/* ── Buttons ── */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 11px 24px; border-radius: var(--radius-md);
  font-family: var(--font-body); font-size: 15px; font-weight: 700;
  cursor: pointer; transition: all var(--transition); border: none;
  text-decoration: none; white-space: nowrap;
}
.btn-primary   { background: var(--teal-400); color: var(--white); }
.btn-primary:hover { background: var(--teal-600); transform: translateY(-1px); box-shadow: var(--shadow-md); }
.btn-outline   { background: transparent; color: var(--teal-600); border: 1.5px solid var(--teal-400); }
.btn-outline:hover { background: var(--teal-50); }
.btn-dark      { background: var(--teal-800); color: var(--white); }
.btn-dark:hover { background: var(--teal-900); }
.btn-lg { padding: 14px 32px; font-size: 17px; }
.btn-sm { padding: 7px 16px; font-size: 13px; }

/* ── Cards ── */
.card {
  background: var(--white);
  border: 0.5px solid var(--gray-100);
  border-radius: var(--radius-lg);
  padding: 24px;
  transition: box-shadow var(--transition);
}
.card:hover { box-shadow: var(--shadow-md); }
.card-dark { background: var(--teal-900); border-color: transparent; color: var(--white); }

/* ── Badges / Pills ── */
.badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 12px; border-radius: var(--radius-full);
  font-size: 12px; font-weight: 700;
}
.badge-teal   { background: var(--teal-50); color: var(--teal-600); border: 0.5px solid var(--teal-100); }
.badge-blue   { background: var(--blue-50); color: var(--blue-600); }
.badge-amber  { background: var(--amber-50); color: var(--amber-400); }

/* ── Navigation ── */
.navbar {
  position: sticky; top: 0; z-index: 100;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(12px);
  border-bottom: 0.5px solid var(--gray-100);
  padding: 14px 0;
}
.nav-inner { display: flex; align-items: center; justify-content: space-between; }
.nav-logo  { display: flex; align-items: center; gap: 10px; text-decoration: none; }
.nav-logo-mark {
  width: 38px; height: 38px; border-radius: 10px;
  background: var(--teal-400); color: var(--white);
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 16px; font-family: var(--font-heading);
}
.nav-logo-text .name { font-size: 18px; font-weight: 800; color: var(--teal-600); display: block; font-family: var(--font-heading); }
.nav-logo-text .sub  { font-size: 10px; color: var(--gray-400); display: block; margin-top: -2px; }
.nav-links { display: flex; gap: 28px; list-style: none; }
.nav-links a { color: var(--gray-600); text-decoration: none; font-size: 14px; font-weight: 500; transition: color var(--transition); }
.nav-links a:hover { color: var(--teal-400); }

/* ── Hero ── */
.hero {
  padding: 80px 0 64px;
  background: linear-gradient(160deg, var(--teal-50) 0%, var(--white) 55%);
}
.hero-badge { margin-bottom: 24px; }
.hero-badge .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--teal-400); }
.hero h1 { margin-bottom: 20px; }
.hero h1 .accent { color: var(--teal-400); }
.hero p.lead { font-size: 17px; margin-bottom: 36px; max-width: 520px; }
.hero-ctas { display: flex; gap: 12px; flex-wrap: wrap; }

/* ── Stats card ── */
.stat-card { background: var(--white); border: 0.5px solid var(--gray-100); border-radius: var(--radius-lg); padding: 20px; }
.stat-num  { font-size: 28px; font-weight: 800; color: var(--teal-400); font-family: var(--font-heading); }
.stat-lbl  { font-size: 12px; color: var(--gray-400); margin-top: 2px; }

/* ── Section utilities ── */
.section-label { font-size: 11px; font-weight: 700; color: var(--teal-400); letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 8px; }
.section-title { margin-bottom: 12px; }
.section-sub   { font-size: 16px; color: var(--gray-600); margin-bottom: 40px; max-width: 520px; }

/* ── Steps ── */
.step-num {
  width: 32px; height: 32px; border-radius: 50%;
  background: var(--teal-400); color: var(--white);
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 800; margin-bottom: 14px;
  font-family: var(--font-heading);
}

/* ── Stats banner ── */
.stats-banner { background: var(--teal-400); padding: 48px 0; color: var(--white); }
.stat-big     { font-size: 36px; font-weight: 800; font-family: var(--font-heading); }
.stat-desc    { font-size: 13px; opacity: 0.85; margin-top: 4px; }

/* ── Footer ── */
.footer {
  border-top: 0.5px solid var(--gray-100);
  padding: 36px 0;
  font-size: 13px; color: var(--gray-400);
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; }
  .nav-links { display: none; }
  .hero { padding: 48px 0 40px; }
  .section { padding: 48px 0; }
}
