# Emad Hassan Stone Craft – دليل التشغيل والرفع

## الدومين: emadhassan-eg.com ✅

متظبط بالفعل في `src/app/core/config/site-config.ts` (`siteUrl`)، ومنه بيتولّد:
`canonical` – `og:url` – `sitemap.xml` – `robots.txt` – الـ JSON-LD.
`vercel.json` بيحوّل `www.emadhassan-eg.com` و `emad-hassan-stone-craft.vercel.app` على الدومين الأساسي (301) عشان جوجل يفهرس نسخة واحدة بس.

### ربط الدومين (Hostinger → Vercel)
1. Vercel → المشروع → Settings → Domains → Add: `emadhassan-eg.com` و `www.emadhassan-eg.com`
   (خلّي `emadhassan-eg.com` هو الأساسي، و`www` Redirect ليه).
2. Hostinger → Domains → DNS / Nameservers → DNS records:
   - امسح أي `A` record قديم لـ `@`
   - `A`  → Name: `@`   → Value: `76.76.21.21`
   - `CNAME` → Name: `www` → Value: `cname.vercel-dns.com`
3. استنى من 10 دقايق لساعتين، Vercel هيعمل SSL لوحده.

---

## إحصائيات الزوار

### Vercel Analytics (شغال في الكود جاهز)
Vercel → المشروع → **Analytics** → **Enable**. بعد كده هتلاقي: عدد الزوار، أكتر الصفحات زيارة، الدول، الأجهزة، والمواقع اللي جت منها الزيارات.

### Google Analytics 4 (اختياري، تفاصيل أكتر ومجاني بالكامل)
1. https://analytics.google.com → Create property → Web → اكتب الدومين.
2. انسخ الـ Measurement ID (شكله `G-XXXXXXXXXX`).
3. حطه في `site-config.ts`: `analytics: { gaId: 'G-XXXXXXXXXX' }` واعمل build/push.

### الكلمات اللي الناس بتدوّر بيها ووصلتهم للموقع
دي بتظهر في **Google Search Console** بس (خطوات تحت): Performance → Queries.

## التشغيل محليًا

```bash
npm ci            # أول مرة بس
npm start         # http://localhost:4200  (وضع التطوير)
```

## الـ Build للـ Production

```bash
npm run build
```

الأمر ده بيعمل 3 حاجات:
1. `prebuild` → يولّد `public/sitemap.xml` و `public/robots.txt` من الدومين والمنتجات.
2. `ng build` → يعمل prerender لـ 18 صفحة (كل الصفحات + الماكينات + أنواع الرخام والحجر + صفحات المنتجات العشرة).
3. `postbuild` → يعمل `404.html` للاستضافات الـ static.

الناتج في `dist/EmadHassan/`:
- `browser/` → موقع static كامل (HTML جاهز لكل صفحة) – ينفع يترفع على أي استضافة.
- `server/` → سيرفر Node (SSR) لو هترفعه على VPS.

> الـ zip فيه `dist` جاهز متبني بالفعل، تقدر ترفعه على طول من غير build (بس لو غيرت الدومين لازم build).

---

## الاختيار 1: Vercel (الأسهل)

1. ارفع المشروع على GitHub.
2. من Vercel → **Add New Project** → اختار الريبو.
3. الإعدادات بتتقري تلقائيًا من `vercel.json` (Build: `npm run build` – Output: `dist/EmadHassan/browser`).
4. **Deploy**.
5. Settings → Domains → ضيف الدومين، وفي Hostinger DNS:
   - `A` record ل `@` → `76.76.21.21`
   - `CNAME` ل `www` → `cname.vercel-dns.com`

## الاختيار 2: Hostinger استضافة عادية (Shared / public_html)

1. `npm run build` (أو استخدم الـ dist الجاهز).
2. ارفع **محتوى** فولدر `dist/EmadHassan/browser` (مش الفولدر نفسه) جوه `public_html`.
3. اتأكد إن ملف `.htaccess` اترفع (ملف مخفي – فعّل Show hidden files في File Manager).
4. فعّل SSL من hPanel.

## الاختيار 3: VPS (Ubuntu + Nginx + PM2) – SSR كامل

```bash
# على السيرفر
cd /var/www/emadhassan          # ارفع المشروع هنا
npm ci
npm run build
npm i -g pm2
pm2 start deploy/ecosystem.config.cjs
pm2 save && pm2 startup

# Nginx
sudo cp deploy/nginx.conf /etc/nginx/sites-available/emadhassan
# عدّل الدومين جوه الملف
sudo ln -s /etc/nginx/sites-available/emadhassan /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

لتجربة السيرفر محليًا: `npm run build && npm run start:prod` → http://localhost:4000

> لو فتحت الموقع بـ IP أو دومين مختلف عن `siteUrl` وظهر `400 Bad Request`،
> ضيفه في `NG_ALLOWED_HOSTS` (في `deploy/ecosystem.config.cjs`).

---

## بعد الرفع (SEO)

1. **Google Search Console** (https://search.google.com/search-console):
   Add property → **Domain** → `emadhassan-eg.com` → هيديك TXT record → حطه في Hostinger DNS → Verify.
   بعدها: Sitemaps → اكتب `sitemap.xml` → Submit. ومن URL Inspection اطلب Indexing للرئيسية و`/stones` و`/products`.
2. **Google Business Profile** باسم الشركة والعنوان والأرقام (بيفرق جدًا في البحث المحلي).
3. اختبر:
   - https://search.google.com/test/rich-results (الـ Structured Data)
   - https://pagespeed.web.dev
   - https://developers.facebook.com/tools/debug (شكل المشاركة على فيسبوك/واتساب)
4. حط لينك الموقع في البايو بتاع إنستجرام وتيك توك وصفحة فيسبوك.

## تعديل البيانات

| عايز تغير | الملف |
|---|---|
| الأرقام / الإيميل / السوشيال / الدومين | `src/app/core/config/site-config.ts` |
| نصوص الموقع (عربي/إنجليزي) | `src/app/core/data/ui.data.ts` |
| المنتجات وصورها | `src/app/core/data/products.data.ts` + `public/images/products/<slug>/` |
| الأعمال | `src/app/core/data/projects.data.ts` + `public/images/projects/` |
| الماكينات (صفحة /machines) | `src/app/core/data/machines.data.ts` + `public/images/machines/` |
| أنواع الرخام والحجر (صفحة /stones) + الأسئلة الشائعة | `src/app/core/data/stones.data.ts` |
| عناوين المنتجات في جوجل | `seoTitle` في `products.data.ts` |
| إحصائيات (Google Analytics) | `analytics.gaId` في `site-config.ts` |
| اللوكيشن (الخريطة) | `geo` و `mapsUrl` و `mapEmbedUrl` في `site-config.ts` |
| عنوان ووصف كل صفحة لجوجل | `src/app/app.routes.ts` |
