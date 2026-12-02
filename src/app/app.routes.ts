import { Routes } from '@angular/router';
import { FAQ } from './core/data/stones.data';
import { DEFAULT_SEO, RouteSeo } from './core/services/LanguageService/language-service';

/**
 * بيانات SEO للراوت:
 * crumb = الاسم القصير (breadcrumb)، title/desc = اللي بيظهر في نتايج جوجل (فيه الكلمات المفتاحية)
 */
const seo = (
  path: string,
  crumbEn: string,
  crumbAr: string,
  titleEn: string,
  titleAr: string,
  descEn: string,
  descAr: string,
): { seo: RouteSeo } => ({
  seo: {
    title: {
      en: `${titleEn} | Emad Hassan Stone Craft`,
      ar: `${titleAr} | عماد حسن للرخام والحجر`,
    },
    description: { en: descEn, ar: descAr },
    breadcrumb: [{ name: { en: crumbEn, ar: crumbAr }, path }],
  },
});

/** FAQPage للرئيسية (نفس الأسئلة الظاهرة في الصفحة) */
const faqLd = (lang: 'en' | 'ar') => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q[lang],
    acceptedAnswer: { '@type': 'Answer', text: f.a[lang] },
  })),
});

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      {
        path: '',
        data: { seo: { ...DEFAULT_SEO, jsonLd: faqLd } satisfies RouteSeo },
        loadComponent: () => import('./features/home/pages/home/home').then((m) => m.Home),
      },
      {
        path: 'stones',
        data: seo(
          '/stones',
          'Marble & Stone Types',
          'أنواع الرخام والحجر',
          'Hashemi Stone, Pharaonic Stone & Egyptian Marble Types',
          'الحجر الهاشمي والفرعوني وأنواع الرخام المصري',
          'The marble and natural stones we shape: Hashemi stone, Pharaonic stone, Baladi stone, Galala, Trista, Silvia and Sunny marble, and what each is best for.',
          'أنواع الرخام والحجر التي نشكّلها: الحجر الهاشمي والفرعوني والبلدي، ورخام الجلالة والتريستا والسيلفيا والصني، واستخدامات كل نوع.',
        ),
        loadComponent: () => import('./features/stones/pages/stones/stones').then((m) => m.Stones),
      },
      {
        path: 'about',
        data: seo(
          '/about',
          'About Us',
          'من نحن',
          'Marble & Natural Stone Factory in Shaq El-Thoban',
          'مصنع رخام وحجر طبيعي في شق الثعبان',
          'Emad Hassan is a marble and natural stone factory in Shaq El-Thoban, Cairo, with 25+ years of experience cutting, shaping and turning Hashemi stone, Pharaonic stone and Egyptian marble.',
          'عماد حسن مصنع رخام وحجر طبيعي في شق الثعبان بالقاهرة، بخبرة تتجاوز 25 عامًا في تقطيع وتشكيل وخرط الحجر الهاشمي والفرعوني والرخام المصري.',
        ),
        loadComponent: () => import('./features/about/pages/about/about').then((m) => m.About),
      },
      {
        path: 'products',
        data: seo(
          '/products',
          'Products',
          'المنتجات',
          'Marble & Hashemi Stone Products: Columns, Cornices, Balusters',
          'منتجات الرخام والحجر الهاشمي: أعمدة وكرانيش وبرامق',
          'Marble and Hashemi stone columns, capitals, bases, square and round balusters, cornices, column slices, fountains, lanterns and marble sinks, made to order in Egypt.',
          'أعمدة رخام وحجر هاشمي، تيجان وقواعد، برامق مربعة ومدورة، كرانيش وشرائح أعمدة، نوافير وفوانيس وأحواض رخام، تصنيع حسب الطلب في مصر.',
        ),
        loadComponent: () =>
          import('./features/products/pages/products/products').then((m) => m.Products),
      },
      // لازم بعد صفحة القائمة
      {
        path: 'products/:slug',
        loadComponent: () =>
          import('./features/products/pages/product-details/product-details').then(
            (m) => m.ProductDetails,
          ),
      },
      {
        path: 'projects',
        data: seo(
          '/projects',
          'Projects',
          'الأعمال',
          'Marble & Hashemi Stone Villa Façades',
          'أعمال واجهات فلل بالرخام والحجر الهاشمي',
          'Villa façades, entrances and terraces featuring our marble and Hashemi stone columns, cornices and balustrades.',
          'واجهات ومداخل وتراسات فلل بأعمدة وكرانيش ودرابزينات من الرخام والحجر الهاشمي من تصنيع عماد حسن.',
        ),
        loadComponent: () =>
          import('./features/projects/pages/projects/projects').then((m) => m.Projects),
      },
      {
        path: 'machines',
        data: seo(
          '/machines',
          'Machinery',
          'الماكينات',
          'Marble & Stone Cutting, Profiling and Turning Machines',
          'ماكينات خرط وتشكيل وتقطيع الرخام والحجر',
          'Our marble and stone machinery: cornice profile machine, automatic cutting & profiling saw and stone lathe, and what each one produces.',
          'ماكينات مصنع عماد حسن للرخام والحجر: ماكينة بروفايل الكرانيش، منشار القص والبروفايل الأوتوماتيكي، ومخرطة الحجر، وما تنتجه كل ماكينة.',
        ),
        loadComponent: () =>
          import('./features/machines/pages/machines/machines').then((m) => m.Machines),
      },
      // الرابط القديم لصفحة المصنع
      { path: 'factory', redirectTo: 'machines', pathMatch: 'full' },
      {
        path: 'services',
        data: seo(
          '/services',
          'Services',
          'الخدمات',
          'Marble & Hashemi Stone Cutting, Turning and Shaping',
          'خرط وتشكيل الرخام والحجر الهاشمي',
          'Cutting, turning and shaping of marble and Hashemi stone: columns, balusters, cornices, fountains and custom stone designs to your drawings.',
          'خرط وتشكيل وتقطيع الرخام والحجر الهاشمي: أعمدة وبرامق وكرانيش ونوافير وتصميمات حجر خاصة حسب رسوماتك.',
        ),
        loadComponent: () =>
          import('./features/services/pages/services/services').then((m) => m.Services),
      },
      {
        path: 'contact',
        data: seo(
          '/contact',
          'Contact Us',
          'تواصل معنا',
          'Contact a Marble & Stone Factory in Shaq El-Thoban',
          'تواصل مع مصنع رخام وحجر في شق الثعبان',
          'Call, WhatsApp or request a quotation from Emad Hassan marble and stone factory in Shaq El-Thoban, Cairo.',
          'اتصل أو راسلنا على واتساب أو اطلب عرض سعر من مصنع عماد حسن للرخام والحجر في شق الثعبان بالقاهرة.',
        ),
        loadComponent: () =>
          import('./features/contact/pages/contact/contact').then((m) => m.Contact),
      },
      {
        // أي لينك غلط => صفحة 404 حقيقية (بدل التحويل للرئيسية اللي بيعمل soft-404 عند جوجل)
        path: '**',
        data: {
          seo: {
            title: {
              en: 'Page not found | Emad Hassan Stone Craft',
              ar: 'الصفحة غير موجودة | عماد حسن ستون كرافت',
            },
            description: {
              en: 'The page you are looking for does not exist.',
              ar: 'الصفحة التي تبحث عنها غير موجودة.',
            },
            noindex: true,
          } satisfies RouteSeo,
        },
        loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
      },
    ],
  },
];
