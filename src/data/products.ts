import { ChainOption, FinishOption, GoldPlaqueProduct } from '../types/store';

export const HERO_PLAQUE_IMAGE = '/src/assets/images/hero_gold_plaque_1795893844635.jpg';
export const HERO_MODEL_PORTRAIT = '/src/assets/images/hero_model_profile_1795895941148.jpg';
export const ATELIER_CRAFT_IMAGE = '/src/assets/images/atelier_craft_plaques_1795893846858.jpg';
export const NIQEH_CAMPAIGN_HERO_IMAGE = '/src/assets/images/niqeh_campaign_hero_1796038502766.jpg';
export const NIQEH_VELVET_CRAFT_IMAGE = '/src/assets/images/niqeh_velvet_craft_1796038503370.jpg';

export const CHAIN_SURCHARGE_TOMAN: Record<ChainOption, number> = {
  'بدون زنجیر': 0,
  'زنجیر ظریف ۴۰ سانتی‌متر': 6_400_000,
  'زنجیر ظریف ۴۵ سانتی‌متر': 7_200_000,
};

export const FINISH_OPTIONS: FinishOption[] = [
  'مات ابریشمی',
  'آینه‌ای براق',
  'لبه الماس‌تراش',
];

export const CHAIN_OPTIONS: ChainOption[] = [
  'بدون زنجیر',
  'زنجیر ظریف ۴۰ سانتی‌متر',
  'زنجیر ظریف ۴۵ سانتی‌متر',
];

export const GOLD_PLAQUE_PRODUCTS: GoldPlaqueProduct[] = [
  {
    id: 'plaque-alborz-bar',
    code: 'Z-01',
    name: 'پلاک تخت البرز',
    category: 'rectangular',
    categoryLabel: 'مستطیل و باریک',
    weightGrams: 3.4,
    dimensionsMm: '۲۴ × ۹ میلی‌متر',
    thicknessMm: '۱.۲ میلی‌متر',
    purity: '۱۸ عیار · ۷۵۰',
    goldColor: 'طلای زرد',
    priceToman: 24_800_000,
    availability: 'آماده ارسال',
    description:
      'پلاک مستطیلی عمودی با پرداخت مات ابریشمی و لبه‌های دقیق پخ‌خورده؛ مناسب استفاده روزمره و طراحی مینیمال.',
    image: '/src/assets/images/plaque_rect_brushed_1795893845801.jpg',
    gallery: [
      '/src/assets/images/plaque_rect_brushed_1795893845801.jpg',
      '/src/assets/images/hero_gold_plaque_1795893844635.jpg',
      '/src/assets/images/atelier_craft_plaques_1795893846858.jpg',
      '/src/assets/images/plaque_square_framed_1795893846431.jpg',
    ],
    defaultFinish: 'مات ابریشمی',
  },
  {
    id: 'plaque-sol-disc',
    code: 'Z-02',
    name: 'مدالیون تخت آفتاب',
    category: 'medallion',
    categoryLabel: 'مدالیون و دایره',
    weightGrams: 4.1,
    dimensionsMm: 'قطر ۱۷ میلی‌متر',
    thicknessMm: '۱.۳ میلی‌متر',
    purity: '۱۸ عیار · ۷۵۰',
    goldColor: 'طلای زرد',
    priceToman: 29_900_000,
    availability: 'آماده ارسال',
    description:
      'دیسک دایره‌ای کاملاً تخت با پرداخت آینه‌ای براق و حلقه اتصال مخفی. طراحی‌شده برای انعکاس یکدست نور.',
    image: '/src/assets/images/plaque_circle_mirror_1795893845652.jpg',
    gallery: [
      '/src/assets/images/plaque_circle_mirror_1795893845652.jpg',
      '/src/assets/images/plaque_oval_organic_1795893846044.jpg',
      '/src/assets/images/atelier_craft_plaques_1795893846858.jpg',
      '/src/assets/images/hero_gold_plaque_1795893844635.jpg',
    ],
    defaultFinish: 'آینه‌ای براق',
  },
  {
    id: 'plaque-sahel-oval',
    code: 'Z-03',
    name: 'پلاک بیضی ساحل',
    category: 'medallion',
    categoryLabel: 'مدالیون و دایره',
    weightGrams: 2.9,
    dimensionsMm: '۱۹ × ۱۳ میلی‌متر',
    thicknessMm: '۱.۱ میلی‌متر',
    purity: '۱۸ عیار · ۷۵۰',
    goldColor: 'طلای زرد',
    priceToman: 21_400_000,
    availability: 'آماده ارسال',
    description:
      'پلاک بیضی با انحنای نرم پیرامونی و سطح هموار؛ ظریف و متناسب برای استایل روزمره و رسمی.',
    image: '/src/assets/images/plaque_oval_organic_1795893846044.jpg',
    gallery: [
      '/src/assets/images/plaque_oval_organic_1795893846044.jpg',
      '/src/assets/images/plaque_circle_mirror_1795893845652.jpg',
      '/src/assets/images/atelier_craft_plaques_1795893846858.jpg',
      '/src/assets/images/plaque_rect_brushed_1795893845801.jpg',
    ],
    defaultFinish: 'آینه‌ای براق',
  },
  {
    id: 'plaque-khesht-square',
    code: 'Z-04',
    name: 'پلاک مربع خشت',
    category: 'geometric',
    categoryLabel: 'هندسی و قاب‌دار',
    weightGrams: 4.6,
    dimensionsMm: '۱۶ × ۱۶ میلی‌متر',
    thicknessMm: '۱.۴ میلی‌متر',
    purity: '۱۸ عیار · ۷۵۰',
    goldColor: 'طلای زرد',
    priceToman: 33_500_000,
    availability: 'آماده ارسال',
    description:
      'طراحی معماری با حاشیه فرورفته یک‌میلی‌متری و مرکز مات. دارای مهر استاندارد ۷۵۰ حک‌شده روی دیواره جانبی.',
    image: '/src/assets/images/plaque_square_framed_1795893846431.jpg',
    gallery: [
      '/src/assets/images/plaque_square_framed_1795893846431.jpg',
      '/src/assets/images/atelier_craft_plaques_1795893846858.jpg',
      '/src/assets/images/plaque_rect_brushed_1795893845801.jpg',
      '/src/assets/images/hero_gold_plaque_1795893844635.jpg',
    ],
    defaultFinish: 'مات ابریشمی',
  },
  {
    id: 'plaque-monolith-bevel',
    code: 'Z-05',
    name: 'پلاک مستطیل مونولیت',
    category: 'rectangular',
    categoryLabel: 'مستطیل و باریک',
    weightGrams: 5.2,
    dimensionsMm: '۲۶ × ۱۳ میلی‌متر',
    thicknessMm: '۱.۶ میلی‌متر',
    purity: '۱۸ عیار · ۷۵۰',
    goldColor: 'طلای زرد',
    priceToman: 37_800_000,
    availability: 'ساخت اختصاصی',
    description:
      'مدل شاخص گالری نیکه با سطح آینه‌ای صاف، تراش زاویه‌دار لبه‌ها و اتصال ظریف دوحلقه.',
    image: '/src/assets/images/hero_gold_plaque_1795893844635.jpg',
    gallery: [
      '/src/assets/images/hero_gold_plaque_1795893844635.jpg',
      '/src/assets/images/plaque_rect_brushed_1795893845801.jpg',
      '/src/assets/images/plaque_square_framed_1795893846431.jpg',
      '/src/assets/images/atelier_craft_plaques_1795893846858.jpg',
    ],
    defaultFinish: 'لبه الماس‌تراش',
  },
  {
    id: 'plaque-trio-atelier',
    code: 'Z-06',
    name: 'پلاک شش‌ضلعی هندسه',
    category: 'geometric',
    categoryLabel: 'هندسی و قاب‌دار',
    weightGrams: 3.8,
    dimensionsMm: '۱۸ × ۱۶ میلی‌متر',
    thicknessMm: '۱.۳ میلی‌متر',
    purity: '۱۸ عیار · ۷۵۰',
    goldColor: 'طلای زرد',
    priceToman: 27_600_000,
    availability: 'ساخت اختصاصی',
    description:
      'فرم شش‌ضلعی متقارن با بافت برس‌خورده دستی و لبه‌های کاملاً تخت؛ ساخته‌شده با دقت ابزارهای کالیبره‌شده زرگری.',
    image: '/src/assets/images/atelier_craft_plaques_1795893846858.jpg',
    gallery: [
      '/src/assets/images/atelier_craft_plaques_1795893846858.jpg',
      '/src/assets/images/plaque_square_framed_1795893846431.jpg',
      '/src/assets/images/plaque_circle_mirror_1795893845652.jpg',
      '/src/assets/images/hero_gold_plaque_1795893844635.jpg',
    ],
    defaultFinish: 'مات ابریشمی',
  },
];

export function formatPersianNumber(value: number): string {
  return new Intl.NumberFormat('fa-IR').format(value);
}

export function formatToman(value: number): string {
  return `${formatPersianNumber(value)} تومان`;
}
