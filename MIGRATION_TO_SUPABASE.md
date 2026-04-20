<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<meta name="description" content="Care Match — AI-Powered Healthcare Recruitment Platform for Saudi Arabia & the Arab World | كير ماتش — منصة التوظيف الصحي المدعومة بالذكاء الاصطناعي"/>
<meta name="keywords" content="healthcare recruitment KSA, nurse jobs Saudi Arabia, SCHS jobs, توظيف صحي, ممرضات السعودية, كير ماتش"/>
<meta property="og:title" content="Care Match · كير ماتش"/>
<meta property="og:description" content="AI-Powered Healthcare Recruitment — Saudi Arabia & MENA"/>
<meta property="og:type" content="website"/>
<meta name="theme-color" content="#1D9E75"/>
<title>Care Match · كير ماتش — Healthcare Recruitment Platform</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="assets/styles.css"/>
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --t50:#E1F5EE;--t100:#9FE1CB;--t400:#1D9E75;--t600:#0F6E56;--t800:#085041;--t900:#062E22;
  --b50:#E6F1FB;--b600:#185FA5;--a50:#FAEEDA;--c50:#FAECE7;
  --g50:#F1EFE8;--g100:#D3D1C7;--g400:#888780;--g600:#5F5E5A;
  --w:#fff;--bl:#1a1a1a;
  --fh:'Montserrat','Arial Black',sans-serif;
  --fb:'Tajawal','Segoe UI',Arial,sans-serif;
  --rmd:10px;--rlg:16px;--rfull:9999px;
}
html{scroll-behavior:smooth}
body{font-family:var(--fb);font-size:15px;line-height:1.7;color:var(--bl);background:var(--w);-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-family:var(--fh);font-weight:800;line-height:1.2;color:var(--t800)}
h1{font-size:clamp(24px,4vw,46px)} h2{font-size:clamp(20px,3vw,34px)} h3{font-size:17px} h4{font-size:15px}
p{color:var(--g600)} a{text-decoration:none}
.con{max-width:1060px;margin:0 auto;padding:0 24px}
.sec{padding:72px 0}
.accent{color:var(--t400)}

/* ── LANG BAR ── */
.lbar{background:var(--g50);border-bottom:0.5px solid var(--g100);padding:8px 0;font-size:12px;color:var(--g400)}
.lbar .inn{display:flex;justify-content:space-between;align-items:center}
.lbtns{display:flex;gap:6px}
.lbtn{padding:3px 14px;border-radius:var(--rfull);border:0.5px solid var(--g100);background:transparent;cursor:pointer;font-size:12px;font-weight:700;font-family:var(--fb);color:var(--g600);transition:all .15s}
.lbtn.active{background:var(--t400);color:#fff;border-color:var(--t400)}

/* ── NAV ── */
.nav{position:sticky;top:0;z-index:200;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:0.5px solid var(--g100);padding:12px 0}
.nav-in{display:flex;align-items:center;justify-content:space-between}
.logo{display:flex;align-items:center;gap:12px}
.logo-svg{width:40px;height:40px;flex-shrink:0}
.logo-name{font-size:17px;font-weight:800;color:var(--t600);display:block;font-family:var(--fh);letter-spacing:-.3px}
.logo-sub{font-size:10px;color:var(--g400);display:block;margin-top:-2px}
.nav-links{display:flex;gap:26px;list-style:none}
.nav-links a{color:var(--g600);font-size:14px;font-weight:500;transition:color .15s}
.nav-links a:hover{color:var(--t400)}
.nav-ctas{display:flex;gap:8px}

/* ── BUTTONS ── */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 22px;border-radius:var(--rmd);font-family:var(--fb);font-size:15px;font-weight:700;cursor:pointer;transition:all .18s;border:none;white-space:nowrap;text-decoration:none}
.btn-p{background:var(--t400);color:#fff}
.btn-p:hover{background:var(--t600);transform:translateY(-1px);box-shadow:0 4px 12px rgba(29,158,117,.3)}
.btn-o{background:transparent;color:var(--t600);border:1.5px solid var(--t400)!important}
.btn-o:hover{background:var(--t50)}
.btn-g{background:transparent;color:var(--bl);border:0.5px solid var(--g100)!important;font-size:13px;padding:7px 16px}
.btn-g:hover{background:var(--g50)}
.btn-lg{padding:14px 30px;font-size:16px}

/* ── LOGO SHOWCASE ── */
.showcase{background:var(--t900);padding:52px 0}
.sc-in{display:flex;align-items:center;justify-content:center;gap:32px;flex-wrap:wrap}
.sc-in .sc-logo{width:120px;height:120px}
.sc-main{font-size:44px;font-weight:800;color:var(--w);font-family:var(--fh);letter-spacing:-1px;line-height:1.05}
.sc-main span{color:var(--t100)}
.sc-ar{font-size:26px;font-weight:700;color:var(--t100);font-family:var(--fb);margin-top:6px}
.sc-tag{font-size:11px;color:var(--t100);letter-spacing:2.5px;margin-top:10px;opacity:.65;font-weight:500}

/* ── HERO ── */
.hero{padding:80px 0 68px;background:linear-gradient(155deg,var(--t50) 0%,var(--w) 58%)}
.hero-in{display:grid;grid-template-columns:1fr 1fr;gap:52px;align-items:center}
.hbadge{display:inline-flex;align-items:center;gap:7px;background:var(--t50);color:var(--t600);border:0.5px solid var(--t100);border-radius:var(--rfull);padding:5px 14px;font-size:12px;font-weight:700;margin-bottom:22px}
.hbadge .dot{width:7px;height:7px;border-radius:50%;background:var(--t400);animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
.hero h1{margin-bottom:16px}
.hero p.lead{font-size:16px;margin-bottom:32px;max-width:480px;line-height:1.75}
.hctas{display:flex;gap:12px;flex-wrap:wrap}

/* HERO VISUAL */
.hv{background:var(--w);border:0.5px solid var(--g100);border-radius:var(--rlg);padding:24px;box-shadow:0 8px 32px rgba(0,0,0,.08)}
.sg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}
.sb{background:var(--g50);border-radius:var(--rmd);padding:14px 16px}
.sb .num{font-size:26px;font-weight:800;color:var(--t400);font-family:var(--fh)}
.sb .lbl{font-size:11px;color:var(--g400);margin-top:2px}
.mc{background:var(--t50);border:0.5px solid var(--t100);border-radius:var(--rmd);padding:13px 15px;display:flex;align-items:center;gap:12px}
.mav{width:36px;height:36px;border-radius:50%;background:var(--t400);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0}
.mi strong{display:block;font-size:13px;color:var(--bl)}
.mi span{font-size:11px;color:var(--g400)}
.mtag{font-size:11px;padding:3px 10px;border-radius:10px;background:var(--t400);color:#fff;white-space:nowrap;margin-left:auto;font-weight:700}
.mcap{margin-top:10px;font-size:11px;color:var(--g400);text-align:center}

/* ── TABS ── */
.tsec{background:var(--g50);padding:52px 0}
.thdr{display:flex;gap:4px;margin-bottom:28px;background:var(--w);border:0.5px solid var(--g100);border-radius:var(--rlg);padding:4px}
.tbtn{flex:1;padding:11px;border-radius:12px;border:none;background:transparent;font-family:var(--fb);font-size:14px;font-weight:700;color:var(--g600);cursor:pointer;transition:all .18s}
.tbtn.active{background:var(--t400);color:#fff}
.tpanel{display:none;grid-template-columns:repeat(3,1fr);gap:16px}
.tpanel.active{display:grid}
.fc{background:var(--w);border:0.5px solid var(--g100);border-radius:var(--rlg);padding:24px;transition:box-shadow .2s}
.fc:hover{box-shadow:0 4px 16px rgba(0,0,0,.07)}
.fi{width:42px;height:42px;border-radius:10px;margin-bottom:14px;display:flex;align-items:center;justify-content:center;font-size:21px}
.fi-t{background:var(--t50)}.fi-b{background:var(--b50)}.fi-a{background:var(--a50)}.fi-c{background:var(--c50)}
.fc h3{font-size:15px;margin-bottom:6px}
.fc p{font-size:13px;line-height:1.65}

/* ── HOW IT WORKS ── */
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;position:relative}
.steps::before{content:'';position:absolute;top:16px;left:10%;right:10%;height:2px;background:linear-gradient(90deg,var(--t100),var(--t400));z-index:0;border-radius:2px}
[dir=rtl] .steps::before{background:linear-gradient(270deg,var(--t100),var(--t400))}
.step{background:var(--g50);border-radius:var(--rlg);padding:22px 18px;position:relative;z-index:1}
.sn{width:32px;height:32px;border-radius:50%;background:var(--t400);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;margin-bottom:14px;font-family:var(--fh);border:3px solid var(--t50)}
.step h4{margin-bottom:6px}
.step p{font-size:13px}

/* ── AI SECTION ── */
.aisec{background:var(--t50);border-top:0.5px solid var(--t100);border-bottom:0.5px solid var(--t100);padding:72px 0}
.aigrid{display:grid;grid-template-columns:1fr 1fr;gap:52px;align-items:center}
.agents{display:flex;flex-direction:column;gap:14px}
.agc{background:var(--w);border:0.5px solid var(--g100);border-radius:var(--rlg);padding:20px;display:flex;gap:14px;align-items:flex-start;transition:box-shadow .2s}
.agc:hover{box-shadow:0 4px 16px rgba(0,0,0,.08)}
.agav{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0}
.avt{background:var(--t50)}.avb{background:var(--b50)}
.agc h4{font-size:14px;margin-bottom:5px}
.agc p{font-size:12px;line-height:1.6}
.agtag{display:inline-block;margin-top:7px;font-size:10px;padding:2px 10px;border-radius:8px;background:var(--t50);color:var(--t600);border:0.5px solid var(--t100);font-weight:700}

/* ── SPECIALTIES ── */
.spills{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.sp{padding:9px 18px;border-radius:var(--rfull);border:0.5px solid var(--g100);background:var(--g50);font-size:13px;cursor:pointer;transition:all .18s;color:var(--bl);font-family:var(--fb);font-weight:500}
.sp:hover,.sp.active{background:var(--t400);color:#fff;border-color:var(--t400);transform:translateY(-1px)}

/* ── STATS BANNER ── */
.sban{background:var(--t400);padding:56px 0;color:#fff}
.sin{display:flex;justify-content:space-around;flex-wrap:wrap;gap:28px}
.si{text-align:center}
.si .big{font-size:38px;font-weight:800;font-family:var(--fh);line-height:1}
.si .desc{font-size:13px;opacity:.85;margin-top:6px}

/* ── KSA SECTION ── */
.ksasec{background:var(--g50);padding:72px 0}
.ksagrid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:36px}
.ksac{background:var(--w);border:0.5px solid var(--g100);border-radius:var(--rlg);padding:28px;transition:box-shadow .2s}
.ksac:hover{box-shadow:0 4px 16px rgba(0,0,0,.07)}
.ksac h3{margin-bottom:8px}
.ksac p{font-size:13px;line-height:1.7;margin-bottom:16px}
.ktags{display:flex;flex-wrap:wrap;gap:6px}
.kt{font-size:11px;padding:3px 10px;border-radius:9px;background:var(--b50);color:var(--b600);border:0.5px solid #B5D4F4;font-weight:600}

/* ── CTA SECTION ── */
.ctasec{background:var(--t800);padding:72px 0;text-align:center;color:#fff}
.ctasec h2{color:var(--t100);margin-bottom:12px}
.ctasec p{color:var(--t100);opacity:.8;font-size:16px;margin-bottom:36px}
.cta-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
.btn-white{background:#fff;color:var(--t600);font-weight:800}
.btn-white:hover{background:var(--t50);transform:translateY(-1px)}
.btn-ghost-white{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.4)!important}
.btn-ghost-white:hover{background:rgba(255,255,255,.1)}

/* ── FOOTER ── */
.footer{background:var(--t900);padding:48px 0 32px;color:var(--t100)}
.foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;margin-bottom:40px}
.foot-brand p{font-size:13px;color:var(--t100);opacity:.7;margin-top:12px;line-height:1.7;max-width:260px}
.foot-col h5{font-size:12px;font-weight:700;color:var(--t100);letter-spacing:1px;text-transform:uppercase;margin-bottom:14px;font-family:var(--fh)}
.foot-col ul{list-style:none;display:flex;flex-direction:column;gap:8px}
.foot-col ul li a{color:var(--t100);opacity:.65;font-size:13px;transition:opacity .15s}
.foot-col ul li a:hover{opacity:1}
.foot-bottom{border-top:0.5px solid rgba(159,225,203,.15);padding-top:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;font-size:12px;color:var(--t100);opacity:.5}

/* ── SECTION HELPERS ── */
.slabel{font-size:11px;font-weight:700;color:var(--t400);letter-spacing:.14em;text-transform:uppercase;margin-bottom:8px}
.stitle{margin-bottom:12px}
.ssub{font-size:16px;color:var(--g600);margin-bottom:40px;max-width:520px;line-height:1.75}

/* ── RTL ── */
[dir=rtl] .nav-links{flex-direction:row-reverse}
[dir=rtl] .hero p.lead,[dir=rtl] .ssub{text-align:right}
[dir=rtl] .hctas,[dir=rtl] .cta-btns{flex-direction:row-reverse}
[dir=rtl] .mtag{margin-left:0;margin-right:auto}
[dir=rtl] .foot-grid{direction:rtl}
[dir=rtl] .foot-bottom{flex-direction:row-reverse}
[dir=rtl] .steps::before{background:linear-gradient(270deg,var(--t100),var(--t400))}

/* ── SCROLL ANIMATION ── */
.fade-up{opacity:0;transform:translateY(24px);transition:opacity .6s ease,transform .6s ease}
.fade-up.visible{opacity:1;transform:none}

/* ── RESPONSIVE ── */
@media(max-width:900px){
  .hero-in,.aigrid,.ksagrid{grid-template-columns:1fr}
  .foot-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:680px){
  .steps{grid-template-columns:1fr 1fr}
  .steps::before{display:none}
  .tpanel.active{grid-template-columns:1fr}
  .nav-links{display:none}
  .hero,.sec,.tsec,.aisec,.ksasec,.ctasec{padding:48px 0}
  .sc-in .sc-logo{width:80px;height:80px}
  .sc-main{font-size:28px}
  .foot-grid{grid-template-columns:1fr}
}

/* ── DOCTOR HERO VISUAL ── */
.hero-visual-wrap{display:flex;flex-direction:column;gap:14px}
.doctor-img-wrap{position:relative;border-radius:var(--rlg);overflow:hidden;background:linear-gradient(145deg,#E1F5EE 0%,#F5FDFB 60%,#EBF8F3 100%);border:0.5px solid var(--t100);box-shadow:0 12px 40px rgba(15,110,86,.12);min-height:340px;display:flex;align-items:flex-end;justify-content:center}
.doctor-img{width:100%;max-height:380px;object-fit:contain;object-position:bottom center;display:block;filter:drop-shadow(0 8px 24px rgba(15,110,86,.15));transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
.doctor-img-wrap:hover .doctor-img{transform:translateY(-4px) scale(1.01)}
.mc-float{position:absolute;bottom:16px;left:12px;right:12px;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border:0.5px solid var(--t100);border-radius:var(--rmd);padding:11px 13px;display:flex;align-items:center;gap:11px;box-shadow:0 4px 16px rgba(0,0,0,.08)}
.hero-stats-row{grid-template-columns:repeat(4,1fr);gap:10px}
.hero-stats-row .sb{padding:11px 12px}
.hero-stats-row .num{font-size:20px}
</style>
</head>
<body>

<!-- ══ LANG BAR ══ -->
<div class="lbar">
  <div class="con"><div class="inn">
    <span id="ln">منصة التوظيف الصحي · AI-Powered Healthcare Recruitment</span>
    <div class="lbtns">
      <button class="lbtn" data-lang="ar">العربية</button>
      <button class="lbtn active" data-lang="en">English</button>
    </div>
  </div></div>
</div>

<!-- ══ NAV ══ -->
<nav class="nav" role="navigation" aria-label="Main navigation">
  <div class="con"><div class="nav-in">
    <a class="logo" href="#home" aria-label="Care Match Home">
      <svg class="logo-svg" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="160" cy="160" r="136" fill="#0F6E56"/>
        <circle cx="160" cy="160" r="124" fill="none" stroke="#9FE1CB" stroke-width="1" opacity="0.35"/>
        <g transform="translate(160,160)">
          <path d="M-20 -60 A68 68 0 1 0 -20 60 L-20 42 A50 50 0 1 1 -20 -42 Z" fill="#fff"/>
          <rect x="28" y="-62" width="44" height="124" fill="#0F6E56"/>
          <polygon points="28,-62 72,-62 56,-28 28,-28" fill="#0F6E56"/>
          <polygon points="28,62 72,62 56,28 28,28" fill="#0F6E56"/>
          <rect x="44" y="-60" width="18" height="120" rx="4" fill="#fff"/>
          <rect x="108" y="-60" width="18" height="120" rx="4" fill="#fff"/>
          <polygon points="44,-60 62,-60 88,8 70,8" fill="#fff"/>
          <polygon points="126,-60 108,-60 82,8 100,8" fill="#fff"/>
          <circle cx="-88" cy="-84" r="10" fill="#9FE1CB"/><circle cx="-88" cy="-84" r="5" fill="#0F6E56"/>
          <circle cx="34" cy="-96" r="10" fill="#9FE1CB"/><circle cx="34" cy="-96" r="5" fill="#0F6E56"/>
          <path d="M-88 -84 C-88 -130 34 -136 34 -96" fill="none" stroke="#9FE1CB" stroke-width="8" stroke-linecap="round"/>
          <path d="M-88 -84 C-88 -52 -104 -20 -104 16 C-104 60 -72 96 -30 106 C-8 112 22 106 38 88" fill="none" stroke="#9FE1CB" stroke-width="8" stroke-linecap="round"/>
          <circle cx="46" cy="96" r="20" fill="#9FE1CB"/><circle cx="46" cy="96" r="13" fill="#0F6E56"/><circle cx="46" cy="96" r="7" fill="#9FE1CB"/>
        </g>
      </svg>
      <div>
        <span class="logo-name">Care Match</span>
        <span class="logo-sub" id="lsub">Healthcare Platform</span>
      </div>
    </a>
    <ul class="nav-links">
      <li><a href="#features" data-i18n="np">For Professionals</a></li>
      <li><a href="#employers" data-i18n="ne">For Employers</a></li>
      <li><a href="#how" data-i18n="nh">How It Works</a></li>
      <li><a href="#ksa" data-i18n="na">About</a></li>
    </ul>
    <div class="nav-ctas">
      <button class="btn btn-g" data-i18n="nl" onclick="location.href='/pages/login.html'">Sign In</button>
      <button class="btn btn-p" data-i18n="ns" onclick="location.href='/pages/register.html'">Get Started</button>
    </div>
    <div id="nav-user" style="display:none;align-items:center;gap:10px">
      <div style="display:flex;align-items:center;gap:8px;background:#E1F5EE;border-radius:20px;padding:5px 14px 5px 8px;cursor:pointer" onclick="location.href='/pages/dashboard.html'">
        <div id="nav-avatar" style="width:28px;height:28px;border-radius:50%;background:#1D9E75;color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;font-family:Montserrat,sans-serif">?</div>
        <span id="nav-name" style="font-size:13px;font-weight:700;color:#0F6E56;font-family:Tajawal,sans-serif">User</span>
      </div>
      <button onclick="CM.Auth.logout()" style="padding:5px 14px;border-radius:20px;border:0.5px solid #9FE1CB;background:transparent;font-size:12px;cursor:pointer;color:#0F6E56;font-family:Tajawal,sans-serif">Sign Out</button>
    </div>
  </div></div>
</nav>

<!-- ══ LOGO SHOWCASE ══ -->
<section class="showcase" id="home">
  <div class="con"><div class="sc-in">
    <svg class="sc-logo" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="160" cy="160" r="148" fill="none" stroke="#1D9E75" stroke-width="1.5" opacity="0.2"/>
      <circle cx="160" cy="160" r="136" fill="#0F6E56"/>
      <circle cx="160" cy="160" r="124" fill="none" stroke="#9FE1CB" stroke-width="1" opacity="0.35"/>
      <g transform="translate(160,160)">
        <path d="M-20 -60 A68 68 0 1 0 -20 60 L-20 42 A50 50 0 1 1 -20 -42 Z" fill="#fff"/>
        <rect x="28" y="-62" width="44" height="124" fill="#0F6E56"/>
        <polygon points="28,-62 72,-62 56,-28 28,-28" fill="#0F6E56"/>
        <polygon points="28,62 72,62 56,28 28,28" fill="#0F6E56"/>
        <rect x="44" y="-60" width="18" height="120" rx="4" fill="#fff"/>
        <rect x="108" y="-60" width="18" height="120" rx="4" fill="#fff"/>
        <polygon points="44,-60 62,-60 88,8 70,8" fill="#fff"/>
        <polygon points="126,-60 108,-60 82,8 100,8" fill="#fff"/>
        <circle cx="-88" cy="-84" r="10" fill="#9FE1CB"/><circle cx="-88" cy="-84" r="5" fill="#0F6E56"/>
        <circle cx="34" cy="-96" r="10" fill="#9FE1CB"/><circle cx="34" cy="-96" r="5" fill="#0F6E56"/>
        <path d="M-88 -84 C-88 -130 34 -136 34 -96" fill="none" stroke="#9FE1CB" stroke-width="8" stroke-linecap="round"/>
        <path d="M-88 -84 C-88 -52 -104 -20 -104 16 C-104 60 -72 96 -30 106 C-8 112 22 106 38 88" fill="none" stroke="#9FE1CB" stroke-width="8" stroke-linecap="round"/>
        <circle cx="46" cy="96" r="20" fill="#9FE1CB"/><circle cx="46" cy="96" r="13" fill="#0F6E56"/><circle cx="46" cy="96" r="7" fill="#9FE1CB"/>
      </g>
    </svg>
    <div>
      <div class="sc-main">CARE <span>MATCH</span></div>
      <div class="sc-ar">كير ماتش</div>
      <div class="sc-tag">AI-POWERED HEALTHCARE RECRUITMENT · منصة التوظيف الصحي</div>
    </div>
  </div></div>
</section>

<!-- ══ HERO ══ -->
<section class="hero">
  <div class="con"><div class="hero-in">
    <div class="fade-up">
      <div class="hbadge"><div class="dot"></div><span data-i18n="hb">Trusted by 500+ Healthcare Employers in MENA</span></div>
      <h1 data-i18n="ht">Your Healthcare Career<br>Starts <span class="accent">Here.</span></h1>
      <p class="lead" data-i18n="hd">The AI-powered marketplace connecting healthcare professionals with top hospitals across Saudi Arabia and the Arab world. Let employers come to you.</p>
      <div class="hctas">
        <button class="btn btn-p btn-lg" data-i18n="cp" onclick="location.href='/pages/register.html'">I'm a Healthcare Professional</button>
        <button class="btn btn-o btn-lg" data-i18n="ce" onclick="location.href='/pages/register.html'">I'm an Employer</button>
      </div>
    </div>
    <div class="hero-visual-wrap fade-up" style="transition-delay:.15s">
      <!-- Doctor illustration -->
      <div class="doctor-img-wrap">
        <img src="assets/doctor.svg" alt="Professional Healthcare Doctor" class="doctor-img" loading="lazy"/>
        <!-- Floating match card overlay -->
        <div class="mc-float">
          <div class="mav">د.ن</div>
          <div class="mi"><strong id="mn">Dr. Nora Al-Rashidi</strong><span id="mr">ICU Nurse · Riyadh, KSA</span></div>
          <div class="mtag" id="ms">Matched ✓</div>
        </div>
        <p class="mcap" id="mc">↑ Employer sent interview request — 2 hours ago</p>
      </div>
      <!-- Stats mini-row -->
      <div class="sg hero-stats-row">
        <div class="sb"><div class="num">50K+</div><div class="lbl" id="s1">Professionals</div></div>
        <div class="sb"><div class="num">500+</div><div class="lbl" id="s2">Hospitals</div></div>
        <div class="sb"><div class="num">20</div><div class="lbl" id="s3">Days to Hire</div></div>
        <div class="sb"><div class="num">15+</div><div class="lbl" id="s4">Specialties</div></div>
      </div>
    </div>
  </div></div>
</section>

<!-- ══ FEATURES TABS ══ -->
<section class="tsec" id="features">
  <div class="con">
    <div class="slabel fade-up" data-i18n="fl">Platform Features</div>
    <div class="thdr">
      <button class="tbtn active" data-tab="pro" data-i18n="tp">For Professionals</button>
      <button class="tbtn" data-tab="emp" data-i18n="te">For Employers</button>
    </div>
    <div class="tpanel active" id="tab-pro" data-panel="pro">
      <div class="fc fade-up"><div class="fi fi-t">🩺</div><h3>Reverse Marketplace</h3><p>Create your profile once. Qualified employers send you interview requests — no endless applications.</p></div>
      <div class="fc fade-up" style="transition-delay:.1s"><div class="fi fi-b">🤖</div><h3>AI Career Partner</h3><p>Nour AI preps your interviews, builds your CV, and matches you to roles that fit your goals.</p></div>
      <div class="fc fade-up" style="transition-delay:.2s"><div class="fi fi-a">📚</div><h3>Free CME & Training</h3><p>SCHS licensing prep, continuing education, and career development — all completely free.</p></div>
    </div>
    <div class="tpanel" id="tab-emp" data-panel="emp">
      <div class="fc"><div class="fi fi-t">⚡</div><h3>AI-Powered Matching</h3><p>Instantly surfaces pre-screened candidates matching your specialty, experience, and location.</p></div>
      <div class="fc"><div class="fi fi-b">📞</div><h3>AI Voice Interviewer</h3><p>Wajd AI screens 100% of qualified applicants 24/7. Recruiters review summaries and decide.</p></div>
      <div class="fc"><div class="fi fi-c">✅</div><h3>License Verification</h3><p>Automatic SCHS credential checks and MOH compliance validation for every candidate.</p></div>
    </div>
  </div>
</section>

<!-- ══ HOW IT WORKS ══ -->
<section class="sec" id="how">
  <div class="con">
    <div class="slabel fade-up" data-i18n="hwl">How It Works</div>
    <h2 class="stitle fade-up" data-i18n="hwt">Hired in 20 days or less</h2>
    <p class="ssub fade-up">A four-step journey from profile to placement — powered by AI at every stage.</p>
    <div class="steps">
      <div class="step fade-up"><div class="sn">1</div><h4>Create Profile</h4><p>Upload credentials and specialties. AI auto-completes your profile instantly.</p></div>
      <div class="step fade-up" style="transition-delay:.1s"><div class="sn">2</div><h4>AI Matching</h4><p>Algorithm matches you to roles and sends your profile to relevant employers.</p></div>
      <div class="step fade-up" style="transition-delay:.2s"><div class="sn">3</div><h4>Interview Requests</h4><p>Employers apply to interview you — often within the same day of joining.</p></div>
      <div class="step fade-up" style="transition-delay:.3s"><div class="sn">4</div><h4>Get Hired</h4><p>Receive an offer, negotiate with real-time salary insights, and start your new role.</p></div>
    </div>
  </div>
</section>

<!-- ══ AI SECTION ══ -->
<section class="aisec" id="ai">
  <div class="con"><div class="aigrid">
    <div class="fade-up">
      <div class="slabel">Artificial Intelligence · الذكاء الاصطناعي</div>
      <h2 class="stitle">Two AI agents built for healthcare</h2>
      <p class="ssub">Purpose-built AI trained on millions of real healthcare career interactions across MENA.</p>
      <button class="btn btn-p" onclick="document.getElementById('how').scrollIntoView({behavior:'smooth'})">See How It Works →</button>
    </div>
    <div class="agents fade-up" style="transition-delay:.15s">
      <div class="agc">
        <div class="agav avt">🌿</div>
        <div><h4>Nour — Career AI Agent</h4><p>Interview prep with specialty-specific mock questions, ATS-optimized CV builder, and a performance scorecard after every session.</p><span class="agtag">For Professionals · للكوادر الصحية</span></div>
      </div>
      <div class="agc">
        <div class="agav avb">🔍</div>
        <div><h4>Wajd — Recruiter AI Agent</h4><p>Screens hundreds of candidates 24/7 with automatic SCHS verification. Sends recruiters structured summaries — human makes the final call.</p><span class="agtag">For Employers · لأصحاب العمل</span></div>
      </div>
    </div>
  </div></div>
</section>

<!-- ══ SPECIALTIES ══ -->
<section class="sec" id="specialties">
  <div class="con">
    <div class="slabel fade-up">Browse by Specialty · تصفح حسب التخصص</div>
    <h2 class="stitle fade-up">15+ healthcare specialties</h2>
    <div class="spills fade-up">
      <div class="sp active">ICU / Critical Care</div>
      <div class="sp">Emergency Medicine</div>
      <div class="sp">Pediatrics</div>
      <div class="sp">Obstetrics & Gynecology</div>
      <div class="sp">Cardiology</div>
      <div class="sp">Radiology</div>
      <div class="sp">Oncology</div>
      <div class="sp">Operating Room</div>
      <div class="sp">Home Health</div>
      <div class="sp">Anesthesia</div>
      <div class="sp">Laboratory Sciences</div>
      <div class="sp">Surgical Technology</div>
      <div class="sp">Psychiatry</div>
      <div class="sp">Physical Therapy</div>
      <div class="sp">Telemedicine</div>
    </div>
  </div>
</section>

<!-- ══ STATS BANNER ══ -->
<section class="sban">
  <div class="con"><div class="sin">
    <div class="si fade-up"><div class="big">5x</div><div class="desc">Faster than industry average</div></div>
    <div class="si fade-up" style="transition-delay:.1s"><div class="big">SAR 2M+</div><div class="desc">Saved per facility annually</div></div>
    <div class="si fade-up" style="transition-delay:.2s"><div class="big">100%</div><div class="desc">Qualified applicants interviewed</div></div>
    <div class="si fade-up" style="transition-delay:.3s"><div class="big">15%</div><div class="desc">Higher retention rates</div></div>
  </div></div>
</section>

<!-- ══ KSA SECTION ══ -->
<section class="ksasec" id="ksa">
  <div class="con">
    <div class="slabel fade-up" data-i18n="kl">Built for the Region</div>
    <h2 class="stitle fade-up" data-i18n="kt2">Designed for Saudi Arabia & the Arab World</h2>
    <p class="ssub fade-up">Fully localized for Vision 2030 healthcare goals and MENA regulatory requirements.</p>
    <div class="ksagrid">
      <div class="ksac fade-up"><h3>Saudi Compliance Built-In</h3><p>SCHS license verification, MOH guidelines, and Nitaqat (Saudization) tracking built into every hire workflow.</p><div class="ktags"><span class="kt">SCHS</span><span class="kt">MOH Compliant</span><span class="kt">Nitaqat</span><span class="kt">Vision 2030</span></div></div>
      <div class="ksac fade-up" style="transition-delay:.1s"><h3>Bilingual · ثنائي اللغة</h3><p>Full Arabic/English UI with RTL support. AI agents communicate natively in Arabic with Gulf clinical terminology.</p><div class="ktags"><span class="kt">Arabic UI</span><span class="kt">RTL</span><span class="kt">Hijri Calendar</span><span class="kt">SAR Currency</span></div></div>
      <div class="ksac fade-up" style="transition-delay:.2s"><h3>GCC-Wide Network</h3><p>KSA, UAE, Kuwait, Qatar, Bahrain, and Oman — with localized regulatory support per country.</p><div class="ktags"><span class="kt">KSA</span><span class="kt">UAE</span><span class="kt">Kuwait</span><span class="kt">Qatar</span><span class="kt">Bahrain</span><span class="kt">Oman</span></div></div>
      <div class="ksac fade-up" style="transition-delay:.3s"><h3>Salary Benchmarking</h3><p>Real-time SAR salary data across GCC specialties, with housing allowance norms and GOSI compliance flags.</p><div class="ktags"><span class="kt">SAR Benchmarks</span><span class="kt">Housing Allowance</span><span class="kt">GOSI</span></div></div>
    </div>
  </div>
</section>

<!-- ══ CTA SECTION ══ -->
<section class="ctasec" id="employers">
  <div class="con">
    <div class="slabel" style="color:var(--t100)" data-i18n="ctaLabel">Join Today</div>
    <h2 data-i18n="ctaTitle">Ready to transform your healthcare hiring?</h2>
    <p data-i18n="ctaDesc">Join 500+ hospitals and 50,000+ healthcare professionals on Care Match.</p>
    <div class="cta-btns">
      <button class="btn btn-white btn-lg" data-i18n="cp" onclick="location.href='/pages/register.html'">I'm a Healthcare Professional</button>
      <button class="btn btn-ghost-white btn-lg" data-i18n="ce" onclick="location.href='/pages/register.html'">I'm an Employer</button>
    </div>
  </div>
</section>

<!-- ══ FOOTER ══ -->
<footer class="footer">
  <div class="con">
    <div class="foot-grid">
      <div class="foot-brand">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px">
          <svg width="32" height="32" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="160" cy="160" r="136" fill="#0F6E56"/>
            <g transform="translate(160,160)">
              <path d="M-20 -60 A68 68 0 1 0 -20 60 L-20 42 A50 50 0 1 1 -20 -42 Z" fill="#fff"/>
              <rect x="28" y="-62" width="44" height="124" fill="#0F6E56"/>
              <polygon points="28,-62 72,-62 56,-28 28,-28" fill="#0F6E56"/>
              <polygon points="28,62 72,62 56,28 28,28" fill="#0F6E56"/>
              <rect x="44" y="-60" width="18" height="120" rx="4" fill="#fff"/>
              <rect x="108" y="-60" width="18" height="120" rx="4" fill="#fff"/>
              <polygon points="44,-60 62,-60 88,8 70,8" fill="#fff"/>
              <polygon points="126,-60 108,-60 82,8 100,8" fill="#fff"/>
              <path d="M-88 -84 C-88 -130 34 -136 34 -96" fill="none" stroke="#9FE1CB" stroke-width="8" stroke-linecap="round"/>
              <path d="M-88 -84 C-88 -52 -104 -20 -104 16 C-104 60 -72 96 -30 106 C-8 112 22 106 38 88" fill="none" stroke="#9FE1CB" stroke-width="8" stroke-linecap="round"/>
              <circle cx="46" cy="96" r="14" fill="#9FE1CB"/><circle cx="46" cy="96" r="8" fill="#0F6E56"/>
            </g>
          </svg>
          <span style="font-size:16px;font-weight:800;color:#9FE1CB;font-family:var(--fh)">CARE MATCH</span>
        </div>
        <p>AI-Powered Healthcare Recruitment for Saudi Arabia and the Arab World. كير ماتش — منصة التوظيف الصحي.</p>
      </div>
      <div class="foot-col">
        <h5 data-i18n="np">For Professionals</h5>
        <ul>
          <li><a href="#features">Create Profile</a></li>
          <li><a href="#features">Browse Jobs</a></li>
          <li><a href="#ai">AI Career Partner</a></li>
          <li><a href="#features">CME & Training</a></li>
          <li><a href="#specialties">Specialties</a></li>
        </ul>
      </div>
      <div class="foot-col">
        <h5 data-i18n="ne">For Employers</h5>
        <ul>
          <li><a href="#employers">Post Jobs</a></li>
          <li><a href="#ai">AI Recruiter (Wajd)</a></li>
          <li><a href="#ksa">SCHS Verification</a></li>
          <li><a href="#ksa">Salary Benchmarking</a></li>
          <li><a href="#employers">Enterprise Plans</a></li>
        </ul>
      </div>
      <div class="foot-col">
        <h5>Company</h5>
        <ul>
          <li><a href="#ksa">About Us</a></li>
          <li><a href="#ksa">Vision 2030</a></li>
          <li><a href="#ksa">GCC Coverage</a></li>
          <li><a href="#home">Privacy Policy</a></li>
          <li><a href="#home">Terms of Service</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span data-i18n="fc">© 2025 Care Match Health Technologies · Riyadh, Saudi Arabia</span>
      <span>🇸🇦 Made for Saudi Arabia & the Arab World</span>
    </div>
  </div>
</footer>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="assets/supabase-config.js"></script>
<script src="assets/auth.js"></script>
<script src="assets/main.js"></script>
<script>
const T={
  en:{
    np:'For Professionals',ne:'For Employers',nh:'How It Works',na:'About',nl:'Sign In',ns:'Get Started',
    hb:'Trusted by 500+ Healthcare Employers in MENA',
    ht:'Your Healthcare Career<br>Starts <span class="accent">Here.</span>',
    hd:'The AI-powered marketplace connecting healthcare professionals with top hospitals across Saudi Arabia and the Arab world. Let employers come to you.',
    cp:"I'm a Healthcare Professional",ce:"I'm an Employer",
    tp:'For Professionals',te:'For Employers',fl:'Platform Features',
    hwl:'How It Works',hwt:'Hired in 20 days or less',
    kl:'Built for the Region',kt2:'Designed for Saudi Arabia & the Arab World',
    ctaLabel:'Join Today',ctaTitle:'Ready to transform your healthcare hiring?',
    ctaDesc:'Join 500+ hospitals and 50,000+ healthcare professionals on Care Match.',ctaLabel:'Join Today',ctaTitle:'Ready to transform your healthcare hiring?',fl:'Platform Features',
    fc:'© 2025 Care Match Health Technologies · Riyadh, Saudi Arabia',
    lsub:'Healthcare Platform',
    s1:'Verified Professionals',s2:'Partner Hospitals',s3:'Days Avg. to Hire',s4:'Specialties',
    mn:'Dr. Nora Al-Rashidi',mr:'ICU Nurse · Riyadh, KSA',ms:'Matched ✓',
    mc:'↑ Employer sent interview request — 2 hours ago'
  },
  ar:{
    np:'للكوادر الصحية',ne:'لأصحاب العمل',nh:'كيف تعمل',na:'عن المنصة',nl:'تسجيل الدخول',ns:'ابدأ الآن',
    hb:'موثوقة من أكثر من 500 جهة صحية في الشرق الأوسط',
    ht:'مسيرتك في الرعاية الصحية<br>تبدأ <span class="accent">هنا.</span>',
    hd:'المنصة المدعومة بالذكاء الاصطناعي لتوصيل الكوادر الصحية بأفضل المستشفيات في المملكة العربية السعودية والعالم العربي.',
    cp:'أنا كادر صحي',ce:'أنا صاحب عمل',
    tp:'للكوادر الصحية',te:'لأصحاب العمل',fl:'مميزات المنصة',
    hwl:'كيف تعمل المنصة',hwt:'توظيف في 20 يومًا أو أقل',
    kl:'مصمّمة للمنطقة',kt2:'مصمّمة للمملكة العربية السعودية والعالم العربي',
    ctaLabel:'انضم اليوم',ctaTitle:'هل أنت مستعد لتحويل التوظيف الصحي؟',
    ctaDesc:'انضم إلى أكثر من 500 مستشفى و50,000 كادر صحي على كير ماتش.',
    fc:'© 2025 كير ماتش للتقنيات الصحية · الرياض، المملكة العربية السعودية',
    lsub:'منصة التوظيف الصحي',
    s1:'كادر صحي موثّق',s2:'مستشفى شريك',s3:'متوسط أيام التوظيف',s4:'تخصصًا',
    mn:'د. نورة الراشدي',mr:'ممرضة العناية المركزة · الرياض',ms:'تم التوفيق ✓',
    mc:'↑ أرسل صاحب العمل طلب مقابلة — منذ ساعتين',ctaLabel:'انضم اليوم',ctaTitle:'هل أنت مستعد لتحويل التوظيف الصحي؟',ctaDesc:'انضم إلى أكثر من 500 مستشفى و50,000 كادر صحي على كير ماتش.',fl:'مميزات المنصة'
  }
};

function setL(lang){
  const t=T[lang],isAr=lang==='ar';
  document.documentElement.setAttribute('lang',lang);
  document.documentElement.setAttribute('dir',isAr?'rtl':'ltr');
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k=el.getAttribute('data-i18n');
    if(t[k])el.innerHTML=t[k];
  });
  ['s1','s2','s3','s4','mn','mr','ms','mc','lsub'].forEach(id=>{
    const el=document.getElementById(id);
    if(el&&t[id])el.innerHTML=t[id];
  });
  document.querySelectorAll('.lbtn').forEach(b=>
    b.classList.toggle('active',b.getAttribute('data-lang')===lang)
  );
}

document.querySelectorAll('.lbtn').forEach(b=>
  b.addEventListener('click',()=>setL(b.getAttribute('data-lang')))
);

document.querySelectorAll('.tbtn').forEach(b=>b.addEventListener('click',()=>{
  const tab=b.getAttribute('data-tab');
  document.querySelectorAll('.tbtn').forEach(x=>x.classList.toggle('active',x.getAttribute('data-tab')===tab));
  document.querySelectorAll('.tpanel').forEach(x=>x.classList.toggle('active',x.getAttribute('data-panel')===tab));
}));

document.querySelectorAll('.sp').forEach(p=>p.addEventListener('click',function(){
  document.querySelectorAll('.sp').forEach(x=>x.classList.remove('active'));
  this.classList.add('active');
}));

// Scroll animations
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}});
},{threshold:0.12});
document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el));

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    const target=document.querySelector(a.getAttribute('href'));
    if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

setL('en');
if(window.CM) CM.UI.updateNavAuth();
</script>
</body>
</html>
