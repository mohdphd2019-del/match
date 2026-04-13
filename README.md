# Care Match · كير ماتش
## AI-Powered Healthcare Recruitment Platform

---

## 🚀 خطوات الرفع على الإنترنت / Deployment Guide

---

### ✅ الطريقة 1 — Netlify (أسهل وأسرع — 60 ثانية)

1. افتح **https://netlify.com/drop**
2. اسحب هذا المجلد `carematch` كاملاً وأسقطه على الصفحة
3. انتظر ثوانٍ → ستحصل على رابط مثل:
   `https://amazing-name-123.netlify.app`
4. شارك الرابط مع أي شخص!

**لتغيير الرابط:**
- في Netlify Dashboard → Site Settings → Change Site Name

---

### ✅ الطريقة 2 — GitHub Pages (رابط ثابت مجاني)

```bash
# 1. أنشئ حساب على github.com
# 2. أنشئ Repository جديد اسمه: carematch (public)

# 3. في Terminal داخل مجلد carematch:
git init
git add .
git commit -m "Care Match v1.0 launch 🚀"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/carematch.git
git push -u origin main

# 4. في GitHub:
#    Settings → Pages → Source: Deploy from branch → main → / (root)
#    انتظر دقيقة → الرابط: https://YOUR_USERNAME.github.io/carematch
```

---

### ✅ الطريقة 3 — Vercel (الأسرع للمطورين)

```bash
npm install -g vercel
cd carematch
vercel --name carematch
# اتبع التعليمات → رابط فوري مثل: https://carematch.vercel.app
```

---

## 📁 Project Structure

```
carematch/
├── index.html       ← الصفحة الرئيسية الكاملة (كل شيء مدمج)
├── 404.html         ← صفحة الخطأ (مطلوبة لـ GitHub Pages)
├── netlify.toml     ← إعدادات Netlify (headers + redirects)
├── .nojekyll        ← مطلوب لـ GitHub Pages
├── assets/
│   ├── logo.svg     ← شعار CM الاحترافي
│   ├── styles.css   ← نظام التصميم
│   └── main.js      ← JavaScript (i18n, tabs, animations)
└── README.md        ← هذا الملف
```

---

## 🎨 Design System

| Color | Hex | Usage |
|-------|-----|-------|
| Teal 400 | `#1D9E75` | Primary brand |
| Teal 600 | `#0F6E56` | Hover / dark |
| Teal 900 | `#062E22` | Dark backgrounds |
| Teal 100 | `#9FE1CB` | Accents on dark |

**Fonts:** Montserrat 800 (headings) · Tajawal 400/700 (Arabic + body)

---

## 🌐 Features

- ✅ Bilingual AR/EN with full RTL support
- ✅ Sticky navigation with smooth scroll
- ✅ Scroll-triggered fade animations
- ✅ Interactive tabs (Professionals / Employers)
- ✅ Specialty pills filter
- ✅ CM logo inline SVG (no external images needed)
- ✅ Mobile responsive (all breakpoints)
- ✅ SCHS / Vision 2030 / GCC localization
- ✅ SEO meta tags + Open Graph
- ✅ Zero dependencies (no frameworks, no npm)

---

## 🔧 Customization

Edit `index.html` to change:
- Platform name, contact info, phone number
- Job specialties list
- Statistics numbers
- Color scheme (change `--t400` CSS variable)

---

© 2025 Care Match Health Technologies · Riyadh, Saudi Arabia
كير ماتش للتقنيات الصحية · الرياض، المملكة العربية السعودية
