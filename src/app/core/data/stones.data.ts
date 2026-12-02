import { LocalizedText } from '../services/LanguageService/language-service';

const t = (en: string, ar: string): LocalizedText => ({ en, ar });

export interface StoneType {
  id: string;
  name: LocalizedText;
  kind: 'stone' | 'marble';
  description: LocalizedText;
}

/**
 * أنواع الرخام والحجر (صفحة /stones) — دي أهم صفحة للبحث في جوجل
 * (حجر هاشمي، حجر فرعوني، رخام جلالة ...).
 * ⚠️ راجع القايمة مع الشركة: شيل أي نوع مش بيشتغلوا عليه أو ضيف أنواع تانية.
 */
export const STONES: StoneType[] = [
  {
    id: 'hashemi',
    kind: 'stone',
    name: t('Hashemi stone', 'الحجر الهاشمي'),
    description: t(
      'A warm beige Egyptian limestone and one of the most requested stones for villa façades. We shape it into columns, cornices, balusters, window and door surrounds.',
      'حجر جيري مصري بلون بيج دافئ، ومن أكثر أنواع الحجر طلبًا في واجهات الفلل. نشكّل منه الأعمدة والكرانيش والبرامق وحلوق الشبابيك والأبواب.',
    ),
  },
  {
    id: 'pharaonic',
    kind: 'stone',
    name: t('Pharaonic stone', 'الحجر الفرعوني'),
    description: t(
      'A golden-yellow stone with a natural textured surface that gives façades a classic, aged look. Ideal for cladding, cornices and carved elements.',
      'حجر بلون أصفر ذهبي وسطح طبيعي محبب يعطي الواجهات طابعًا كلاسيكيًا عريقًا. مناسب للتكسيات والكرانيش والعناصر المنحوتة.',
    ),
  },
  {
    id: 'local-stone',
    kind: 'stone',
    name: t('Local (Baladi) stone', 'الحجر البلدي'),
    description: t(
      'An economical natural stone for walls, fences and garden elements, cut and dressed to the required sizes.',
      'حجر طبيعي اقتصادي للأسوار والحوائط وعناصر الحدائق، نقطّعه ونشكّله بالمقاسات المطلوبة.',
    ),
  },
  {
    id: 'galala',
    kind: 'marble',
    name: t('Galala marble', 'رخام الجلالة'),
    description: t(
      'Egypt’s best-known cream-beige marble, with a calm, even colour. Used for columns, capitals, stair parts and interior details.',
      'أشهر رخام مصري بلون بيج كريمي هادئ ومتجانس. يُستخدم في الأعمدة والتيجان وأجزاء السلالم والتفاصيل الداخلية.',
    ),
  },
  {
    id: 'trista',
    kind: 'marble',
    name: t('Trista marble', 'رخام التريستا'),
    description: t(
      'A beige-yellow Egyptian marble with soft natural patterns, popular for balusters, cornices and façades.',
      'رخام مصري بلون بيج مائل للأصفر بتموجات طبيعية هادئة، ومطلوب في البرامق والكرانيش والواجهات.',
    ),
  },
  {
    id: 'silvia',
    kind: 'marble',
    name: t('Silvia marble', 'رخام السيلفيا'),
    description: t(
      'A light Egyptian marble with fine veining, suited to elegant interior and exterior pieces.',
      'رخام مصري فاتح بعروق رفيعة، مناسب للقطع الأنيقة في الداخل والخارج.',
    ),
  },
  {
    id: 'sunny',
    kind: 'marble',
    name: t('Sunny marble', 'رخام الصني'),
    description: t(
      'A sunny yellow-beige marble that brings warmth to columns, fountains and decorative elements.',
      'رخام بلون أصفر بيج مشمس يضيف دفئًا للأعمدة والنوافير والعناصر الديكورية.',
    ),
  },
  {
    id: 'black',
    kind: 'marble',
    name: t('Black & imported marble', 'الرخام الأسود والمستورد'),
    description: t(
      'Black marble with gold veining and other imported marbles for statement pieces such as freestanding sinks.',
      'رخام أسود بعروق ذهبية وأنواع رخام مستوردة للقطع المميزة مثل الأحواض القائمة.',
    ),
  },
];

/** أسئلة شائعة: بتظهر في الرئيسية + بتتبعت لجوجل كـ FAQPage */
export const FAQ: { q: LocalizedText; a: LocalizedText }[] = [
  {
    q: t(
      'Do you make columns and cornices from Hashemi stone?',
      'هل تصنّعون أعمدة وكرانيش من الحجر الهاشمي؟',
    ),
    a: t(
      'Yes. We cut, shape and turn Hashemi stone, Pharaonic stone and Egyptian marbles into columns, capitals, cornices, balusters, fountains and lanterns, in any size and design.',
      'نعم. نقطّع ونشكّل ونخرط الحجر الهاشمي والحجر الفرعوني والرخام المصري لتصنيع الأعمدة والتيجان والكرانيش والبرامق والنوافير والفوانيس بأي مقاس وتصميم.',
    ),
  },
  {
    q: t('Can you make a custom design?', 'هل تنفّذون تصميمات ومقاسات خاصة؟'),
    a: t(
      'Yes. Send us a drawing, a photo or just the idea with the dimensions, and we manufacture it in the factory to your exact sizes.',
      'نعم. أرسل لنا رسمًا أو صورة أو حتى الفكرة مع المقاسات، ونصنّعها في المصنع بمقاساتك بالضبط.',
    ),
  },
  {
    q: t('Where is the factory?', 'أين يقع مصنع عماد حسن للرخام والحجر؟'),
    a: t(
      'In Shaq El-Thoban, Cairo (Al-Karta 2, Al-Shaarawya entrance), the heart of Egypt’s marble and granite industry. The exact location is on the contact page.',
      'في شق الثعبان بالقاهرة (الكرتة الثانية – مدخل الشعراوية)، قلب صناعة الرخام والجرانيت في مصر. الموقع على الخريطة في صفحة التواصل.',
    ),
  },
  {
    q: t(
      'What is the difference between Hashemi and Pharaonic stone?',
      'ما الفرق بين الحجر الهاشمي والحجر الفرعوني؟',
    ),
    a: t(
      'Hashemi stone is a smoother, warm beige limestone, while Pharaonic stone is more golden-yellow with a textured, aged surface. Both are excellent for villa façades and carved elements.',
      'الحجر الهاشمي حجر جيري بلون بيج دافئ وسطح أنعم، أما الحجر الفرعوني فلونه أصفر ذهبي وسطحه محبب بطابع عتيق. وكلاهما ممتاز لواجهات الفلل والعناصر المنحوتة.',
    ),
  },
  {
    q: t('How do I get a price quote?', 'كيف أحصل على عرض سعر؟'),
    a: t(
      'Message us on WhatsApp or call any of our numbers with the product, stone type and dimensions, and we will send you a quotation.',
      'راسلنا على واتساب أو اتصل بأي من أرقامنا مع نوع المنتج والخامة والمقاسات، وسنرسل لك عرض السعر.',
    ),
  },
];
