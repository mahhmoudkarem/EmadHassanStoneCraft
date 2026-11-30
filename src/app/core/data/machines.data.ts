import { LocalizedText } from '../services/LanguageService/language-service';
import { ProductSlug } from '../models/Product';

export interface Machine {
  id: string;
  image: string;
  name: LocalizedText;
  /** سطر قصير تحت الاسم */
  tagline: LocalizedText;
  /** الماكينة بتعمل إيه */
  description: LocalizedText;
  /** أهم الشغل اللي بيطلع منها */
  uses: LocalizedText[];
  /** منتجات بتتعمل عليها (لينكات لصفحات المنتجات) */
  products: ProductSlug[];
}

const t = (en: string, ar: string): LocalizedText => ({ en, ar });

/**
 * ماكينات المصنع (صفحة /machines).
 * لإضافة ماكينة: ضع صورتها في public/images/machines/ وأضف عنصر هنا.
 */
export const MACHINES: Machine[] = [
  {
    id: 'profile-1',
    image: '/images/machines/profile-1.jpg',
    name: t('Cornice profile machine', 'ماكينة بروفايل الكرانيش'),
    tagline: t('Long mouldings with one exact profile', 'حليات طولية بمقطع واحد دقيق'),
    description: t(
      'A bridge machine that runs a shaped wheel along the full length of the stone, cutting the same profile from end to end. It is how we produce cornices and mouldings that line up perfectly when installed on a façade.',
      'ماكينة جسرية تتحرك بطبة مشكّلة على طول قطعة الحجر فتقطع المقطع نفسه من بدايتها إلى نهايتها. بها ننفّذ الكرانيش والحليات التي تُركَّب متتالية على الواجهة بالشكل نفسه تمامًا.',
    ),
    uses: [
      t('Cornices and façade mouldings', 'الكرانيش وحليات الواجهات'),
      t('Window and door surrounds', 'حلوق الشبابيك والأبواب'),
      t('Sills, copings and edge profiles', 'الجلسات والدراوي وبروفايل الحواف'),
    ],
    products: ['cornices', 'column-slices'],
  },
  {
    id: 'profile-2',
    image: '/images/machines/profile-2.jpg',
    name: t('Automatic cutting & profiling machine', 'ماكينة قص وبروفايل أوتوماتيك'),
    tagline: t('Precise cuts and grooved finishes', 'قص بمقاسات دقيقة وتشكيل قنوات'),
    description: t(
      'An automatic bridge saw that cuts marble and stone blocks to exact sizes and works grooves and edges along the piece. It prepares the strips and blanks that later become column slices, fluted cladding and square balusters.',
      'منشار جسري أوتوماتيكي يقص بلوكات وألواح الرخام والحجر بمقاسات دقيقة، ويشكّل القنوات والحواف على طول القطعة. يجهّز الشرائح والقطع الخام التي تتحول لاحقًا إلى شرائح أعمدة وتكسيات مقلوزة وبرامق مربعة.',
    ),
    uses: [
      t('Column slices and fluted cladding', 'شرائح الأعمدة والتكسيات المقلوزة'),
      t('Cutting blocks and slabs to size', 'تقطيع البلوكات والألواح بالمقاس'),
      t('Preparing square baluster blanks', 'تجهيز خامات البرامق المربعة'),
    ],
    products: ['column-slices', 'square-balusters', 'cornices'],
  },
  {
    id: 'lathe',
    image: '/images/machines/lathe.jpg',
    name: t('Stone lathe', 'مخرطة الحجر'),
    tagline: t('Perfectly round, perfectly matched', 'أشكال دائرية متطابقة'),
    description: t(
      'The lathe spins the stone around its axis while the tool shapes it, giving round pieces that are identical from one to the next. Every round column, turned baluster and base starts here before hand finishing.',
      'تدير المخرطة قطعة الحجر حول محورها بينما تشكّلها أداة القطع، فتخرج القطع الدائرية متطابقة تمامًا. من هنا يبدأ كل عمود مدور وبرمق مخروط وقاعدة قبل التشطيب اليدوي.',
    ),
    uses: [
      t('Round and fluted columns', 'الأعمدة المدورة والمقلوزة'),
      t('Turned (round) balusters', 'البرامق المدورة (الخرط)'),
      t('Bases, fountain and lantern parts', 'القواعد وأجزاء النوافير والفوانيس'),
    ],
    products: ['columns', 'round-balusters', 'bases', 'fountains', 'lanterns', 'sinks'],
  },
];

/** مراحل التصنيع (تظهر في صفحة الماكينات) */
export const PROCESS: { title: LocalizedText; text: LocalizedText }[] = [
  {
    title: t('Selecting the stone', 'اختيار الخامة'),
    text: t(
      'Choosing the marble or natural stone block that suits the piece and its colour.',
      'اختيار بلوك الرخام أو الحجر الطبيعي المناسب للقطعة ولونها.',
    ),
  },
  {
    title: t('Cutting to size', 'التقطيع بالمقاس'),
    text: t(
      'Blocks are cut into the blanks each design needs.',
      'تقطيع البلوك إلى قطع خام بالمقاسات التي يحتاجها التصميم.',
    ),
  },
  {
    title: t('Profiling & turning', 'التشكيل والخرط'),
    text: t(
      'Profile machines shape the long pieces and the lathe turns the round ones.',
      'تشكّل ماكينات البروفايل القطع الطولية، وتخرط المخرطة القطع الدائرية.',
    ),
  },
  {
    title: t('Hand finishing', 'التشطيب اليدوي'),
    text: t(
      'Carving, sanding and final finishing by our craftsmen before delivery.',
      'النحت والصنفرة والتشطيب النهائي بأيدي حرفيينا قبل التسليم.',
    ),
  },
];
