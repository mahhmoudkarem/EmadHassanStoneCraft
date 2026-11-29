import { Project } from '../models/Project';

const img = (n: number) => `/images/projects/${n}.jpg`;

/**
 * أعمال منفّذة من صور الشركة. غيّر العناوين لأسماء المشاريع الحقيقية متى توفرت.
 * (الوصف هنا لما يظهر في الصورة فقط، بدون أسماء عملاء أو مواقع.)
 */
export const PROJECTS: Project[] = [
  {
    id: 1,
    image: '/images/hero/hero.jpg',
    title: { en: 'Classic columned villa façade', ar: 'واجهة فيلا بأعمدة كلاسيكية' },
    caption: {
      en: 'Full-height fluted columns with Ionic capitals framing a glazed entrance.',
      ar: 'أعمدة مقلوزة بارتفاع الواجهة بتيجان أيونية تؤطر مدخلًا زجاجيًا.',
    },
  },
  {
    id: 2,
    image: img(1),
    title: { en: 'Illuminated arched entrance', ar: 'مدخل مقوس بإضاءة' },
    caption: {
      en: 'A grand stone arch, pilasters and layered cornices around the main door.',
      ar: 'عقد حجري كبير وبلاسترات وكرانيش متدرجة حول الباب الرئيسي.',
    },
  },
  {
    id: 3,
    image: img(2),
    title: { en: 'Corinthian colonnade', ar: 'رواق أعمدة كورنثية' },
    caption: {
      en: 'A row of fluted columns with carved Corinthian capitals on square pedestals.',
      ar: 'صف من الأعمدة المقلوزة بتيجان كورنثية منحوتة على قواعد مربعة.',
    },
  },
  {
    id: 4,
    image: img(3),
    title: { en: 'Balcony cornice & pilasters', ar: 'كورنيش بلكونة وبلاسترات' },
    caption: {
      en: 'A deep moulded cornice carrying the balcony over stone pilasters.',
      ar: 'كورنيش مشكّل عريض يحمل البلكونة فوق بلاسترات حجرية.',
    },
  },
  {
    id: 5,
    image: img(4),
    title: { en: 'Terrace balustrade', ar: 'درابزين تراس' },
    caption: {
      en: 'Square stone balusters with a solid handrail along a garden terrace.',
      ar: 'برامق حجرية مربعة بهاندريل مصمت على امتداد تراس الحديقة.',
    },
  },
  {
    id: 6,
    image: img(5),
    title: { en: 'Arched door with twisted columns', ar: 'باب مقوس بأعمدة ملفوفة' },
    caption: {
      en: 'Twisted carved columns and a decorated arch around a wooden door.',
      ar: 'أعمدة ملفوفة منحوتة وعقد مزخرف حول باب خشبي.',
    },
  },
  {
    id: 7,
    image: img(6),
    title: { en: 'Window surround', ar: 'حلق شباك' },
    caption: {
      en: 'Small columns, a carved head and a bracketed sill framing a window.',
      ar: 'أعمدة صغيرة وتاج منحوت وجلسة بكوابيل تؤطر الشباك.',
    },
  },
  {
    id: 8,
    image: img(7),
    title: { en: 'Curved balustrade', ar: 'درابزين منحني' },
    caption: {
      en: 'Square stone balusters following a curved terrace edge.',
      ar: 'برامق حجرية مربعة تتبع حافة تراس منحني.',
    },
  },
];
