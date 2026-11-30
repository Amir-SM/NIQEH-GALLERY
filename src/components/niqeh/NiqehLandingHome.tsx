import {
  Heart,
  Instagram,
  Phone,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  MotionConfig,
  MotionValue,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';
import { MinimalArrowLeft, MinimalArrowRight } from '@/components/ui/minimal-arrow';
import { NiqehLogo } from '@/components/ui/niqeh-logo';
import {
  ATELIER_CRAFT_IMAGE,
  HERO_MODEL_PORTRAIT,
  HERO_PLAQUE_IMAGE,
  formatPersianNumber,
  formatToman,
} from '../../data/products';
import {
  DashboardSection,
  GoldPlaqueProduct,
  PlaqueCategory,
} from '../../types/store';
import { NiqehNavTab } from './NiqehSidebar';

interface NiqehLandingHomeProps {
  products: GoldPlaqueProduct[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: GoldPlaqueProduct) => void;
  onQuickAdd: (product: GoldPlaqueProduct) => void;
  onOpenCollection: (category?: PlaqueCategory) => void;
  onNavigateTab: (tab: NiqehNavTab) => void;
  onOpenWishlist: () => void;
  onOpenDashboard: (section: DashboardSection) => void;
  onQuickMessage: (msg: string) => void;
}

const CAMPAIGN_BAR_IMAGE = '/src/assets/images/niqeh_campaign_hero_1796038502766.jpg';
const VELVET_CRAFT_IMAGE = '/src/assets/images/niqeh_velvet_craft_1796038503370.jpg';

const TRUST_STRIP_ITEMS = [
  'طلای ۱۸ عیار',
  'فاکتور رسمی',
  'قیمت‌گذاری شفاف',
  'ساخت تخصصی',
];

const HERO_FLOATING_TAGS = [
  { text: 'طلای ۱۸ عیار', posClass: 'right-6 xl:right-14 top-6', delay: 0.72 },
  { text: 'طراحی مینیمال', posClass: 'left-6 xl:left-14 top-10', delay: 0.8 },
  { text: 'ساخت تخصصی', posClass: 'right-10 xl:right-20 bottom-6', delay: 0.88 },
  { text: 'عیار ۷۵۰', posClass: 'left-10 xl:left-20 bottom-8', delay: 0.94 },
];

// 6 pendant slots fanning from center -> transitioning into asymmetric diagonal spread (for RTL split)
const HERO_CARD_CHOREOGRAPHY = [
  {
    fanX: -245,
    fanY: 32,
    fanRotate: -12,
    fanScale: 0.86,
    splitX: -395,
    splitY: 48,
    splitRotate: -9,
    splitScale: 0.88,
    z: 10,
    enterDelay: 0.42,
    floatDelay: 0,
  },
  {
    fanX: -145,
    fanY: 12,
    fanRotate: -7,
    fanScale: 0.93,
    splitX: -280,
    splitY: 12,
    splitRotate: -4,
    splitScale: 0.95,
    z: 20,
    enterDelay: 0.34,
    floatDelay: 0.6,
  },
  {
    fanX: -46,
    fanY: 0,
    fanRotate: -2,
    fanScale: 1.0,
    splitX: -165,
    splitY: -22,
    splitRotate: 2,
    splitScale: 1.04,
    z: 32,
    enterDelay: 0.16,
    floatDelay: 1.1,
  },
  {
    fanX: 52,
    fanY: 2,
    fanRotate: 3,
    fanScale: 0.98,
    splitX: -65,
    splitY: 22,
    splitRotate: 6,
    splitScale: 0.96,
    z: 28,
    enterDelay: 0.28,
    floatDelay: 1.6,
  },
  {
    fanX: 150,
    fanY: 14,
    fanRotate: 8,
    fanScale: 0.92,
    splitX: -335,
    splitY: -56,
    splitRotate: -11,
    splitScale: 0.85,
    z: 16,
    enterDelay: 0.38,
    floatDelay: 2.1,
  },
  {
    fanX: 245,
    fanY: 32,
    fanRotate: 12,
    fanScale: 0.86,
    splitX: -105,
    splitY: -66,
    splitRotate: 10,
    splitScale: 0.84,
    z: 12,
    enterDelay: 0.46,
    floatDelay: 2.6,
  },
];

const CINEMATIC_SLIDES = [
  {
    id: 'slide-lifestyle',
    image: HERO_MODEL_PORTRAIT,
    label: 'نمای واقعی روی گردن',
    sublabel: 'پلاک تخت ۱۸ عیار با ایستایی هم‌تراز',
    productIndex: 2,
  },
  {
    id: 'slide-travertine',
    image: CAMPAIGN_BAR_IMAGE,
    label: 'پرداخت مات ابریشمی',
    sublabel: 'تراش دقیق و بازتاب ملایم نور طبیعی',
    productIndex: 0,
  },
  {
    id: 'slide-velvet',
    image: VELVET_CRAFT_IMAGE,
    label: 'اندازه‌گیری مهندسی',
    sublabel: 'ضخامت یکنواخت و لبه‌های کالیبره‌شده در کارگاه نیکه',
    productIndex: 3,
  },
];

const STATEMENT_PHRASES = [
  'در نیکه،',
  'سادگی',
  'فقط یک سبک نیست؛',
  'فلسفه‌ای',
  'برای خلق',
  'زیبایی ماندگار است.',
];

const COLLECTION_FILTERS: {
  id: PlaqueCategory;
  label: string;
  description: string;
}[] = [
  {
    id: 'all',
    label: 'همه مدل‌ها',
    description: 'نمایش کامل آثار ۱۸ عیار گالری نیکه با وزن و ابعاد دقیق',
  },
  {
    id: 'rectangular',
    label: 'مستطیلی',
    description: 'پلاک‌های کشیده با لبه‌های پخ‌خورده؛ مناسب حکاکی نام و تاریخ',
  },
  {
    id: 'medallion',
    label: 'دایره و بیضی',
    description: 'دیسک‌های مدالیون تخت با بازتاب یکنواخت و انحنای نرم',
  },
  {
    id: 'geometric',
    label: 'هندسی',
    description: 'فرم‌های مربع قاب‌دار و شش‌ضلعی با تناسبات معماری',
  },
];

const BANNER_PHRASES = [
  'طراحی مینیمال',
  'طلای ۱۸ عیار',
  'زیبایی ماندگار',
  'ساخت تخصصی',
  'NIQEH GALLERY',
];

function PendantShapeIcon({
  shape,
  className = 'h-5 w-5',
}: {
  shape: 'rect' | 'circle' | 'oval' | 'square' | 'hex';
  className?: string;
}) {
  switch (shape) {
    case 'rect':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="7.5" y="3.5" width="9" height="17" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="6" r="1" fill="currentColor" />
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" />
        </svg>
      );
    case 'oval':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="5.8" ry="8.2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="8" y="8" width="8" height="8" rx="0.8" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.45" />
        </svg>
      );
    case 'hex':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,3.5 19.5,7.8 19.5,16.2 12,20.5 4.5,16.2 4.5,7.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

function HeroScrollCard({
  product,
  config,
  progress,
  pointerX,
  pointerY,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: {
  product: GoldPlaqueProduct;
  config: (typeof HERO_CARD_CHOREOGRAPHY)[number];
  progress: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}) {
  const x = useTransform(progress, [0, 0.25, 0.72, 1], [config.fanX, config.fanX, config.splitX, config.splitX]);
  const y = useTransform(progress, [0, 0.25, 0.72, 1], [config.fanY, config.fanY, config.splitY, config.splitY]);
  const rotate = useTransform(progress, [0, 0.25, 0.72, 1], [config.fanRotate, config.fanRotate, config.splitRotate, config.splitRotate]);
  const scale = useTransform(progress, [0, 0.25, 0.72, 1], [config.fanScale, config.fanScale, config.splitScale, config.splitScale]);

  const depthFactor = (config.z / 32) * 8;
  const parallaxX = useTransform(pointerX, [-1, 1], [-depthFactor, depthFactor]);
  const parallaxY = useTransform(pointerY, [-1, 1], [-depthFactor * 0.7, depthFactor * 0.7]);

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        zIndex: isHovered ? 50 : config.z,
      }}
      className="absolute"
    >
      <motion.div style={{ x: parallaxX, y: parallaxY }}>
        <motion.button
          type="button"
          onClick={onSelect}
          onMouseEnter={onHoverStart}
          onMouseLeave={onHoverEnd}
          initial={{ opacity: 0, y: 95, rotate: config.fanRotate * 0.4, scale: 0.82 }}
          animate={{
            opacity: 1,
            y: isHovered ? -14 : [0, -5, 0],
            scale: isHovered ? 1.08 : 1,
            rotate: isHovered ? -config.fanRotate * 0.35 : 0,
          }}
          transition={{
            opacity: { duration: 0.65, delay: config.enterDelay, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
            rotate: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
            y: isHovered
              ? { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
              : {
                  duration: 4.8 + config.floatDelay * 0.4,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                  delay: config.enterDelay + 0.6 + config.floatDelay * 0.25,
                },
          }}
          aria-label={`${product.name} - ${formatToman(product.priceToman)}`}
          className="group relative w-[162px] xl:w-[182px] aspect-[3/4] overflow-hidden rounded-[22px] border border-neutral-200/90 bg-white p-1.5 shadow-[0_18px_42px_rgba(17,19,25,0.12)] transition-shadow duration-200 hover:border-[#B23838]/50 hover:shadow-[0_24px_54px_rgba(178,56,56,0.2)] dark:border-white/15 dark:bg-[#191D28] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
        >
          <div className="relative h-full w-full overflow-hidden rounded-[17px] bg-neutral-100 dark:bg-slate-800">
            <img
              src={product.image}
              alt={`${product.name} - طلای ۱۸ عیار`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95"
            />
            <div className="absolute inset-x-3 bottom-3 text-right text-white">
              <span className="font-niqeh-display text-[10px] font-semibold tracking-widest text-amber-200">
                {product.code}
              </span>
              <p className="truncate text-xs font-bold">{product.name}</p>
              <p className="tabular-nums text-[10px] text-white/80">
                {formatPersianNumber(product.weightGrams)} گرم
              </p>
            </div>
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

function StatementWord({
  phrase,
  index,
  total,
  progress,
}: {
  phrase: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = 0.08 + (index / total) * 0.55;
  const end = Math.min(0.92, start + 0.18);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);

  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {phrase}
    </motion.span>
  );
}

export function NiqehLandingHome({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onOpenCollection,
  onNavigateTab,
  onOpenWishlist,
  onOpenDashboard,
  onQuickMessage,
}: NiqehLandingHomeProps) {
  const heroStageRef = useRef<HTMLDivElement>(null);
  const cinematicRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const cascadeRef = useRef<HTMLDivElement>(null);
  const carouselViewportRef = useRef<HTMLDivElement>(null);

  const [hoveredHeroIdx, setHoveredHeroIdx] = useState<number | null>(null);
  const [cinematicSlideIdx, setCinematicSlideIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState<PlaqueCategory>('all');
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [spotlightProductIdx, setSpotlightProductIdx] = useState(0);
  const [privacyDialogOpen, setPrivacyDialogOpen] = useState(false);

  // Pointer parallax for interactive Hero Cards (§7)
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 120, damping: 24 });
  const pointerY = useSpring(rawPointerY, { stiffness: 120, damping: 24 });

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawPointerX.set(nx);
    rawPointerY.set(ny);
  };

  const handleHeroPointerLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
  };

  // Hero -> First Scroll Transformation (§6 & §8)
  const { scrollYProgress: heroRawProgress } = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end end'],
  });
  const heroProgress = useSpring(heroRawProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.25,
  });

  const heroTitleOpacity = useTransform(heroProgress, [0, 0.28, 0.46], [1, 1, 0]);
  const heroTitleY = useTransform(heroProgress, [0.2, 0.48], [0, -68]);
  const heroBottomOpacity = useTransform(heroProgress, [0, 0.2, 0.38], [1, 1, 0]);
  const heroBottomY = useTransform(heroProgress, [0.18, 0.4], [0, 26]);
  const heroTagOpacity = useTransform(heroProgress, [0, 0.26, 0.44], [1, 1, 0]);

  const splitEditorialOpacity = useTransform(heroProgress, [0.46, 0.68, 1], [0, 1, 1]);
  const splitEditorialY = useTransform(heroProgress, [0.46, 0.7], [44, 0]);

  // Cinematic Showcase Parallax & Mask Reveal (§9)
  const { scrollYProgress: cinematicProgress } = useScroll({
    target: cinematicRef,
    offset: ['start end', 'end start'],
  });
  const cinematicImgY = useTransform(cinematicProgress, [0, 1], [-28, 28]);
  const cinematicScale = useTransform(cinematicProgress, [0, 0.45, 1], [1.08, 1.0, 1.02]);

  // Statement Section Scroll Progress (§10)
  const { scrollYProgress: statementProgress } = useScroll({
    target: statementRef,
    offset: ['start 85%', 'end 35%'],
  });
  const statementStackRotateLeft = useTransform(statementProgress, [0, 1], [-12, -5]);
  const statementStackRotateRight = useTransform(statementProgress, [0, 1], [12, 5]);
  const statementStackY = useTransform(statementProgress, [0, 1], [24, -18]);

  // Diagonal Cascade Drift (§11)
  const { scrollYProgress: cascadeProgress } = useScroll({
    target: cascadeRef,
    offset: ['start end', 'end start'],
  });
  const cascadeDriftEven = useTransform(cascadeProgress, [0, 1], [20, -20]);
  const cascadeDriftOdd = useTransform(cascadeProgress, [0, 1], [-16, 18]);

  const heroProducts = products.slice(0, 6);
  const currentCinematic = CINEMATIC_SLIDES[cinematicSlideIdx % CINEMATIC_SLIDES.length];
  const currentCinematicProduct = products[currentCinematic.productIndex] ?? products[0];

  const filteredCollection = products.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const marqueeProductsTop = [...products, ...products];
  const marqueeProductsBottom = [...products.slice().reverse(), ...products.slice().reverse()];

  const diagonalCascadeItems = [
    {
      id: 'diag-1',
      product: products[0],
      image: products[0]?.image || HERO_PLAQUE_IMAGE,
      title: products[0]?.name || 'پلاک تخت البرز',
      subtitle: 'مستطیلی مینیمال · مات ابریشمی',
      rotate: -7,
      offsetClass: 'lg:mt-0',
    },
    {
      id: 'diag-2',
      product: products[1],
      image: products[1]?.image || HERO_PLAQUE_IMAGE,
      title: products[1]?.name || 'مدالیون تخت آفتاب',
      subtitle: 'دایره آینه‌ای · اتصال مخفی',
      rotate: 5,
      offsetClass: 'lg:mt-16',
    },
    {
      id: 'diag-3',
      product: products[2],
      image: products[2]?.image || HERO_PLAQUE_IMAGE,
      title: products[2]?.name || 'پلاک بیضی ساحل',
      subtitle: 'فرم بیضی · انحنای لطیف',
      rotate: -4,
      offsetClass: 'lg:mt-32',
    },
    {
      id: 'diag-4',
      product: products[3],
      image: products[3]?.image || HERO_PLAQUE_IMAGE,
      title: products[3]?.name || 'پلاک مربع خشت',
      subtitle: 'مربع قاب‌دار · عیار ۷۵۰',
      rotate: 7,
      offsetClass: 'lg:mt-12',
    },
    {
      id: 'diag-5',
      product: products[4] ?? products[0],
      image: CAMPAIGN_BAR_IMAGE,
      title: 'سطح یکدست ۱۸ عیار',
      subtitle: 'بازتاب ملایم طلا روی سنگ طبیعی',
      rotate: -5,
      offsetClass: 'lg:mt-28',
    },
    {
      id: 'diag-6',
      product: products[5] ?? products[1],
      image: VELVET_CRAFT_IMAGE,
      title: 'دقت مهندسی در ساخت',
      subtitle: 'کالیبراسیون دهم میلی‌متر در کارگاه نیکه',
      rotate: 6,
      offsetClass: 'lg:mt-44',
    },
  ];

  const activeMosaicSpotlight = products[spotlightProductIdx % products.length] ?? products[0];
  const isMosaicSpotlightLiked = wishlistIds.includes(activeMosaicSpotlight.id);

  const visibleCarouselItems = products.map(
    (_, idx) => products[(carouselOffset + idx) % products.length]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full max-w-full overflow-x-clip bg-[#FAFAFB] text-[#111319] dark:bg-[#111319] dark:text-slate-100">
        {/* SECTION 1 & 2 (Desktop Scroll Transformation 00:00–00:07) */}
        <section
          ref={heroStageRef}
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={handleHeroPointerLeave}
          className="relative hidden lg:block min-h-[185vh] w-full"
        >
          <div className="sticky top-16 flex h-[calc(100vh-4rem)] w-full items-center justify-center overflow-hidden px-8">
            {/* Subtle White Editorial Studio Radial */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95)_0%,rgba(244,244,246,0.7)_55%,transparent_100%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(28,32,44,0.6)_0%,transparent_75%)]"
            />

            <div className="relative mx-auto flex h-full w-full max-w-[1320px] flex-col items-center justify-center">
              {/* Opening Hero Headline (00:00–00:04) */}
              <motion.div
                style={{ opacity: heroTitleOpacity, y: heroTitleY }}
                className="relative z-40 mb-6 flex flex-col items-center text-center"
              >
                <h1 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-4xl xl:text-[54px] font-black leading-[1.2] tracking-tight text-[#111319] dark:text-white">
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    زیبایی
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    در ساده‌ترین
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[#B23838] dark:text-[#E26A6A]"
                  >
                    فرم
                  </motion.span>
                </h1>
              </motion.div>

              {/* Floating Editorial Labels around Fan */}
              <motion.div
                style={{ opacity: heroTagOpacity }}
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[310px] z-30"
              >
                {HERO_FLOATING_TAGS.map((tag) => (
                  <motion.span
                    key={tag.text}
                    initial={{ opacity: 0, scale: 0.88, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: tag.delay, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute ${tag.posClass} rounded-full border border-neutral-200/90 bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold text-neutral-700 shadow-xs backdrop-blur-xs dark:border-white/10 dark:bg-[#1A1E2A]/95 dark:text-slate-200`}
                  >
                    {tag.text}
                  </motion.span>
                ))}
              </motion.div>

              {/* Asymmetric Split Copy revealed on Scroll (00:04–00:07) */}
              <motion.div
                style={{ opacity: splitEditorialOpacity, y: splitEditorialY }}
                className="pointer-events-auto absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 z-40 max-w-md space-y-5 text-right"
              >
                <span className="block text-xs font-medium text-[#B23838] dark:text-[#E26A6A]">
                  مجموعه تخصصی پلاک‌های تخت
                </span>
                <h2 className="text-3xl xl:text-[42px] font-black leading-[1.25] tracking-tight text-[#111319] dark:text-white [text-wrap:balance]">
                  فرم‌های ساده، جزئیات ماندگار.
                </h2>
                <p className="text-sm leading-7 text-neutral-600 dark:text-slate-300">
                  مجموعه‌ای از پلاک‌های تخت طلا، با تمرکز بر تناسب، ظرافت و زیبایی مینیمال.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenCollection('all')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111319] px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#B23838] dark:bg-white dark:text-[#111319] dark:hover:bg-[#B23838] dark:hover:text-white cursor-pointer"
                  >
                    <span>کشف مجموعه‌ها</span>
                    <MinimalArrowLeft className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>

              {/* Continuous Morphing Card Deck (Hero Fan -> Asymmetric Split Spread) */}
              <div className="relative flex h-[285px] w-full items-center justify-center">
                {heroProducts.map((product, idx) => (
                  <HeroScrollCard
                    key={product.id}
                    product={product}
                    config={HERO_CARD_CHOREOGRAPHY[idx]}
                    progress={heroProgress}
                    pointerX={pointerX}
                    pointerY={pointerY}
                    isHovered={hoveredHeroIdx === idx}
                    onHoverStart={() => setHoveredHeroIdx(idx)}
                    onHoverEnd={() => setHoveredHeroIdx(null)}
                    onSelect={() => onSelectProduct(product)}
                  />
                ))}
              </div>

              {/* Hero Supporting Copy & Primary / Secondary CTAs */}
              <motion.div
                style={{ opacity: heroBottomOpacity, y: heroBottomY }}
                className="relative z-40 mt-7 flex flex-col items-center text-center"
              >
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm font-medium text-neutral-600 dark:text-slate-300"
                >
                  طراحی و ساخت تخصصی پلاک‌های تخت طلای ۱۸ عیار
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 flex items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenCollection('all')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111319] px-7 py-3 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#B23838] dark:bg-[#B23838] dark:hover:bg-[#922828] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
                  >
                    <span>مشاهده مجموعه پلاک‌ها</span>
                    <MinimalArrowLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigateTab('about')}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-300/80 bg-white px-6 py-3 text-xs font-semibold text-[#111319] transition-colors duration-200 hover:border-[#B23838]/60 hover:text-[#B23838] dark:border-white/15 dark:bg-transparent dark:text-slate-200 dark:hover:border-[#E26A6A] dark:hover:text-[#E26A6A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
                  >
                    <span>آشنایی با گالری</span>
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 1 & 2 MOBILE/TABLET INTENTIONAL COMPOSITION (< lg) */}
        <div className="lg:hidden px-4 pt-8 pb-12 space-y-14">
          <section className="flex flex-col items-center text-center">
            <h1 className="text-3xl sm:text-4xl font-black leading-[1.25] tracking-tight text-[#111319] dark:text-white">
              <span>زیبایی در ساده‌ترین </span>
              <span className="text-[#B23838] dark:text-[#E26A6A]">فرم</span>
            </h1>

            {/* 3 Overlapping Interactive Pendant Cards recomposed for mobile */}
            <div className="relative mt-8 flex h-[230px] w-full max-w-[340px] items-center justify-center">
              {products.slice(0, 3).map((item, idx) => {
                const mobileX = idx === 0 ? -74 : idx === 1 ? 0 : 74;
                const mobileRot = idx === 0 ? -9 : idx === 1 ? 0 : 9;
                const mobileY = idx === 1 ? 0 : 12;
                const z = idx === 1 ? 30 : 20;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    initial={{ opacity: 0, y: 40, scale: 0.86 }}
                    animate={{ opacity: 1, x: mobileX, y: mobileY, rotate: mobileRot, scale: idx === 1 ? 1.03 : 0.94 }}
                    transition={{ duration: 0.55, delay: idx === 1 ? 0.12 : 0.28 + idx * 0.08 }}
                    style={{ zIndex: z }}
                    aria-label={item.name}
                    className="absolute w-[124px] sm:w-[144px] aspect-[3/4] overflow-hidden rounded-[20px] border border-neutral-200 bg-white p-1 shadow-lg dark:border-white/15 dark:bg-[#191D28] cursor-pointer"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[15px] bg-neutral-100 dark:bg-slate-800">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute inset-x-2.5 bottom-2 text-right text-white">
                        <span className="font-niqeh-display text-[9px] text-amber-200">{item.code}</span>
                        <p className="truncate text-[11px] font-bold">{item.name}</p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-neutral-500 dark:text-slate-400">
              <span>طلای ۱۸ عیار</span>
              <span aria-hidden="true">·</span>
              <span>طراحی مینیمال</span>
              <span aria-hidden="true">·</span>
              <span>عیار ۷۵۰</span>
            </div>

            <p className="mt-3 max-w-sm text-xs sm:text-sm leading-6 text-neutral-600 dark:text-slate-300">
              طراحی و ساخت تخصصی پلاک‌های تخت طلای ۱۸ عیار
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenCollection('all')}
                className="inline-flex items-center gap-2 rounded-full bg-[#111319] px-5 py-2.5 text-xs font-bold text-white dark:bg-[#B23838] cursor-pointer"
              >
                <span>مشاهده مجموعه پلاک‌ها</span>
                <MinimalArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('about')}
                className="rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#111319] dark:border-white/15 dark:bg-transparent dark:text-slate-200 cursor-pointer"
              >
                آشنایی با گالری
              </button>
            </div>
          </section>

          {/* Mobile Section 2 Editorial Block */}
          <section className="rounded-[26px] border border-neutral-200/80 bg-white p-5 dark:border-white/10 dark:bg-[#171A24] space-y-5 text-right">
            <h2 className="text-2xl font-black text-[#111319] dark:text-white">
              فرم‌های ساده، جزئیات ماندگار.
            </h2>
            <p className="text-xs leading-6 text-neutral-600 dark:text-slate-300">
              مجموعه‌ای از پلاک‌های تخت طلا، با تمرکز بر تناسب، ظرافت و زیبایی مینیمال.
            </p>
            <div className="flex items-center justify-center gap-3 py-2">
              {products.slice(2, 5).map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className={`w-24 aspect-[3/4] overflow-hidden rounded-2xl border border-neutral-200 shadow-sm dark:border-white/10 ${
                    i === 0 ? 'rotate-6' : i === 2 ? '-rotate-6' : 'scale-105 z-10'
                  } cursor-pointer`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onOpenCollection('all')}
              className="inline-flex items-center gap-2 rounded-full bg-[#111319] px-5 py-2 text-xs font-bold text-white dark:bg-[#B23838] cursor-pointer"
            >
              <span>کشف مجموعه‌ها</span>
              <MinimalArrowLeft className="h-3.5 w-3.5" />
            </button>
          </section>
        </div>

        {/* MAIN EDITORIAL FLOW CONTAINER */}
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-20 sm:gap-28 px-4 sm:px-6 lg:px-8 pb-12">
          {/* SECTION 3: Cinematic Product Showcase + Trust Strip (00:07–00:12) */}
          <section ref={cinematicRef} className="space-y-8">
            <div className="space-y-2 text-right">
              <span className="block text-xs font-medium text-neutral-500 dark:text-slate-400">
                گالری نیکه · طلای ۱۸ عیار
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#111319] dark:text-white">
                سادگی که دیده می‌شود.
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 36, clipPath: 'inset(6% 2% 6% 2% round 28px)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[340px] sm:h-[460px] lg:h-[540px] w-full overflow-hidden rounded-[28px] sm:rounded-[34px] border border-neutral-200/60 bg-neutral-100 shadow-[0_24px_60px_rgba(17,19,25,0.08)] dark:border-white/10 dark:bg-[#171A24]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCinematic.id}
                  style={{ y: cinematicImgY, scale: cinematicScale }}
                  initial={{ opacity: 0.25 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.5 }}
                  className="h-[112%] -mt-[6%] w-full"
                >
                  <img
                    src={currentCinematic.image}
                    alt={currentCinematic.label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              />

              {/* Subtle Top Editorial Floating Labels */}
              <div className="absolute top-4 inset-x-4 sm:top-6 sm:inset-x-7 flex items-center justify-between gap-3">
                <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#111319] shadow-xs backdrop-blur-xs dark:bg-[#191D28]/90 dark:text-slate-100">
                  {currentCinematic.label}
                </span>

                <span className="rounded-full bg-black/45 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xs">
                  عیار ۷۵۰ · {currentCinematicProduct.code}
                </span>
              </div>

              {/* Bottom Controls & Link */}
              <div className="absolute bottom-5 inset-x-5 sm:bottom-8 sm:inset-x-8 flex flex-wrap items-end justify-between gap-4 text-white">
                <div className="text-right">
                  <p className="text-sm sm:text-base font-bold">{currentCinematic.sublabel}</p>
                  <p className="mt-1 text-xs text-white/80">
                    {currentCinematicProduct.name} · {formatPersianNumber(currentCinematicProduct.weightGrams)} گرم
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(currentCinematicProduct)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#111319] transition-colors hover:bg-[#B23838] hover:text-white cursor-pointer"
                  >
                    <span>مشاهده پلاک</span>
                    <MinimalArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCinematicSlideIdx(
                        (prev) => (prev - 1 + CINEMATIC_SLIDES.length) % CINEMATIC_SLIDES.length
                      )
                    }
                    aria-label="تصویر قبلی"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/35 cursor-pointer"
                  >
                    <MinimalArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCinematicSlideIdx((prev) => (prev + 1) % CINEMATIC_SLIDES.length)
                    }
                    aria-label="تصویر بعدی"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/35 cursor-pointer"
                  >
                    <MinimalArrowLeft className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Minimal Trust Strip strictly with verified pillars */}
            <div className="border-y border-neutral-200/80 py-6 dark:border-white/10">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-center">
                {TRUST_STRIP_ITEMS.map((item) => (
                  <div
                    key={item}
                    className="text-xs sm:text-sm font-semibold tracking-tight text-neutral-700 dark:text-slate-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 4: Animated Brand Statement (00:12–00:16) */}
          <section
            ref={statementRef}
            className="relative flex flex-col items-center py-6 sm:py-12 text-center"
          >
            {/* Scroll-linked Floating Card Stack Above Typography */}
            <motion.div
              style={{ y: statementStackY }}
              className="relative mb-10 flex h-[170px] sm:h-[205px] w-full max-w-[420px] items-center justify-center"
            >
              <motion.button
                type="button"
                onClick={() => onSelectProduct(products[0])}
                style={{ rotate: statementStackRotateRight }}
                className="absolute right-8 sm:right-10 w-[112px] sm:w-[132px] aspect-[3/4] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1 shadow-lg dark:border-white/15 dark:bg-[#191D28] cursor-pointer"
              >
                <img
                  src={products[0]?.image || HERO_PLAQUE_IMAGE}
                  alt={products[0]?.name || 'پلاک تخت البرز'}
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-xl object-cover"
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onSelectProduct(products[1])}
                className="relative z-20 w-[126px] sm:w-[148px] aspect-[3/4] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-xl dark:border-white/15 dark:bg-[#191D28] cursor-pointer"
              >
                <img
                  src={products[1]?.image || HERO_PLAQUE_IMAGE}
                  alt={products[1]?.name || 'مدالیون آفتاب'}
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-xl object-cover"
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onSelectProduct(products[3] ?? products[2])}
                style={{ rotate: statementStackRotateLeft }}
                className="absolute left-8 sm:left-10 w-[112px] sm:w-[132px] aspect-[3/4] overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1 shadow-lg dark:border-white/15 dark:bg-[#191D28] cursor-pointer"
              >
                <img
                  src={(products[3] ?? products[2])?.image || HERO_PLAQUE_IMAGE}
                  alt={(products[3] ?? products[2])?.name || 'پلاک هندسی'}
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-xl object-cover"
                />
              </motion.button>

              <span className="absolute -right-2 sm:right-0 top-6 z-30 rounded-full border border-neutral-200 bg-white px-3 py-1 text-[10px] font-semibold text-neutral-700 shadow-xs dark:border-white/10 dark:bg-[#191D28] dark:text-slate-200">
                عیار ۷۵۰
              </span>
              <span className="absolute -left-2 sm:left-0 bottom-5 z-30 rounded-full bg-[#111319] px-3 py-1 text-[10px] font-semibold text-white shadow-xs dark:bg-[#B23838]">
                ساخت دقیق
              </span>
            </motion.div>

            {/* Progressive Word/Phrase Scroll Reveal Statement */}
            <h2 className="max-w-3xl text-2xl sm:text-4xl lg:text-[42px] font-black leading-[1.45] tracking-tight text-[#111319] dark:text-white flex flex-wrap justify-center gap-x-2.5 gap-y-1">
              {STATEMENT_PHRASES.map((phrase, idx) => (
                <StatementWord
                  key={phrase}
                  phrase={phrase}
                  index={idx}
                  total={STATEMENT_PHRASES.length}
                  progress={statementProgress}
                />
              ))}
            </h2>

            {/* Minimal Geometric Icons */}
            <div className="mt-8 flex items-center justify-center gap-4 text-neutral-400 dark:text-slate-500">
              <PendantShapeIcon shape="rect" className="h-5 w-5" />
              <PendantShapeIcon shape="circle" className="h-5 w-5 text-[#B23838]" />
              <PendantShapeIcon shape="hex" className="h-5 w-5" />
            </div>
          </section>

          {/* SECTION 5: Diagonal Card Cascade (00:16–00:18) */}
          <section ref={cascadeRef} className="space-y-8 py-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="text-right">
                <span className="text-xs font-medium text-[#B23838] dark:text-[#E26A6A]">
                  فرم‌های اختصاصی گالری
                </span>
                <h2 className="mt-1 text-xl sm:text-3xl font-black text-[#111319] dark:text-white">
                  تنوع هندسه در پلاک‌های تخت
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenCollection('all')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111319] hover:text-[#B23838] dark:text-slate-200 dark:hover:text-[#E26A6A] cursor-pointer"
              >
                <span>مشاهده تمامی فرم‌ها</span>
                <MinimalArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:items-start lg:gap-4 pb-8 lg:pb-16">
              {diagonalCascadeItems.map((card, index) => {
                const targetProduct = card.product ?? products[0];
                const yShift = index % 2 === 0 ? cascadeDriftEven : cascadeDriftOdd;
                return (
                  <motion.div
                    key={card.id}
                    style={{ y: yShift }}
                    initial={{ opacity: 0, y: 28, rotate: card.rotate * 1.4 }}
                    whileInView={{ opacity: 1, y: 0, rotate: card.rotate }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={card.offsetClass}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(targetProduct)}
                      className="group w-full overflow-hidden rounded-[22px] border border-neutral-200/90 bg-white p-1.5 text-right shadow-[0_14px_32px_rgba(17,19,25,0.08)] transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-xl dark:border-white/10 dark:bg-[#191D28] cursor-pointer"
                    >
                      <div className="aspect-[3/4] overflow-hidden rounded-[17px] bg-neutral-100 dark:bg-slate-800">
                        <img
                          src={card.image}
                          alt={card.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="px-1.5 pt-2.5 pb-1">
                        <p className="truncate text-xs font-bold text-[#111319] dark:text-white">
                          {card.title}
                        </p>
                        <p className="mt-0.5 truncate text-[10px] text-neutral-500 dark:text-slate-400">
                          {card.subtitle}
                        </p>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* SECTION 6: Design Philosophy & Interactive Collections (00:18–00:21) */}
          <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Right Split: Philosophy + Minimal Shape Icons + Collection Filter Controls */}
            <div className="lg:col-span-5 space-y-6 text-right">
              <div className="space-y-3">
                <span className="text-xs font-medium text-[#B23838] dark:text-[#E26A6A]">
                  تمرکز تخصصی
                </span>
                <h2 className="text-2xl sm:text-4xl font-black leading-[1.3] text-[#111319] dark:text-white [text-wrap:balance]">
                  هنر طراحی در ساده‌ترین شکل
                </h2>
                <p className="text-xs sm:text-sm leading-7 text-neutral-600 dark:text-slate-300">
                  نیکه یک بازار عمومی طلا نیست؛ کارگاهی متمرکز بر پلاک‌های تخت ۱۸ عیار، فرم‌های هندسی خالص و مدالیون‌هایی است که بر پایه تناسبات دقیق ساخته می‌شوند.
                </p>
              </div>

              {/* Minimal Pendant Geometry Icons */}
              <div className="flex items-center gap-3 pt-1">
                {(['rect', 'circle', 'oval', 'square', 'hex'] as const).map((shape) => (
                  <span
                    key={shape}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200/80 bg-white text-neutral-700 dark:border-white/10 dark:bg-[#191D28] dark:text-slate-300"
                  >
                    <PendantShapeIcon shape={shape} className="h-4.5 w-4.5" />
                  </span>
                ))}
              </div>

              {/* Collection Filters connected to catalog */}
              <div className="space-y-2 pt-1">
                {COLLECTION_FILTERS.map((cat) => {
                  const active = activeFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveFilter(cat.id)}
                      className={`w-full rounded-2xl border p-4 text-right transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-[#111319] bg-white shadow-sm dark:border-[#E26A6A] dark:bg-[#191D28]'
                          : 'border-neutral-200/70 bg-transparent hover:bg-white/70 dark:border-white/10 dark:hover:bg-[#171A24]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-sm font-bold ${
                            active
                              ? 'text-[#B23838] dark:text-[#E26A6A]'
                              : 'text-[#111319] dark:text-slate-200'
                          }`}
                        >
                          {cat.label}
                        </span>
                        <MinimalArrowLeft
                          className={`h-4 w-4 transition-transform ${
                            active ? 'text-[#B23838] -translate-x-1' : 'text-neutral-400'
                          }`}
                        />
                      </div>
                      <p className="mt-1 text-[11px] leading-5 text-neutral-500 dark:text-slate-400">
                        {cat.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Left Split: Layered Gallery Window (Reference 00:18–00:19) */}
            <div className="lg:col-span-7 overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white shadow-[0_20px_50px_rgba(17,19,25,0.06)] dark:border-white/10 dark:bg-[#171A24]">
              <div className="flex items-center justify-between bg-[#111319] px-5 py-3.5 text-white">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold">گالری پلاک‌های تخت</span>
                  <span className="text-[11px] text-neutral-400">
                    · {formatPersianNumber(filteredCollection.length)} مدل
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCollection(activeFilter)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white hover:bg-[#B23838] transition-colors cursor-pointer"
                >
                  <span>مشاهده کامل</span>
                  <MinimalArrowLeft className="h-3 w-3" />
                </button>
              </div>

              <motion.div layout className="grid grid-cols-1 gap-3.5 p-4 sm:grid-cols-2 sm:p-5">
                <AnimatePresence mode="popLayout">
                  {filteredCollection.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.94, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="group flex items-center gap-3.5 rounded-2xl border border-neutral-200/70 bg-[#FAFAFB] p-3 transition-colors hover:border-[#B23838]/40 hover:bg-white dark:border-white/10 dark:bg-[#1D2230] dark:hover:bg-[#232839]"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-neutral-200 dark:bg-slate-800 cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>

                      <div className="min-w-0 flex-1 text-right">
                        <span className="font-niqeh-display text-[10px] font-bold text-[#B23838] dark:text-[#E26A6A]">
                          {item.code}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="mt-0.5 block w-full truncate text-right text-xs sm:text-sm font-bold text-[#111319] hover:text-[#B23838] dark:text-white cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <span className="tabular-nums text-[11px] font-bold text-neutral-700 dark:text-slate-300">
                            {formatToman(item.priceToman)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onQuickAdd(item)}
                            className="rounded-full bg-[#111319] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-[#B23838] dark:bg-white dark:text-[#111319] dark:hover:bg-[#B23838] dark:hover:text-white cursor-pointer"
                          >
                            افزودن
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* SECTION 7: Floating Image Marquee — Upper & Lower Opposite Rows (00:21–00:24) */}
          <section className="space-y-8 py-4 overflow-hidden">
            {/* Upper Row (left -> right / reverse) */}
            <div dir="ltr" className="overflow-hidden py-3">
              <div className="animate-niqeh-marquee-reverse flex items-center gap-4 px-2">
                {marqueeProductsTop.map((item, idx) => (
                  <button
                    key={`top-${item.id}-${idx}`}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    aria-label={item.name}
                    className={`group w-[108px] sm:w-[126px] shrink-0 aspect-square overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-1 shadow-sm transition-transform hover:scale-105 dark:border-white/10 dark:bg-[#191D28] cursor-pointer ${
                      idx % 2 === 0 ? '-translate-y-1.5 -rotate-3' : 'translate-y-1.5 rotate-3'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Centered Editorial Statement */}
            <div className="mx-auto max-w-xl text-center space-y-2.5 px-2">
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#111319] dark:text-white">
                برای هر سلیقه، یک فرم متفاوت.
              </h2>
              <p className="text-xs sm:text-sm leading-7 text-neutral-600 dark:text-slate-300">
                پلاک‌هایی ساده، ظریف و ماندگار برای سبک شخصی شما.
              </p>
            </div>

            {/* Lower Row (right -> left / forward opposite) */}
            <div dir="ltr" className="overflow-hidden py-3">
              <div className="animate-niqeh-marquee flex items-center gap-4 px-2">
                {marqueeProductsBottom.map((item, idx) => (
                  <button
                    key={`bot-${item.id}-${idx}`}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    aria-label={item.name}
                    className={`group w-[108px] sm:w-[126px] shrink-0 aspect-square overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-1 shadow-sm transition-transform hover:scale-105 dark:border-white/10 dark:bg-[#191D28] cursor-pointer ${
                      idx % 2 === 0 ? 'translate-y-1.5 rotate-2' : '-translate-y-1.5 -rotate-3'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 8: Editorial Storytelling Cards (00:24–00:28) */}
          <section className="space-y-8">
            <div className="text-center space-y-1.5">
              <span className="text-xs font-medium text-[#B23838] dark:text-[#E26A6A]">
                فلسفه و استاندارد ساخت
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#111319] dark:text-white">
                هر پلاک، داستانی دارد.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* Story 1: هنر طراحی */}
              <motion.button
                type="button"
                onClick={() => onNavigateTab('about')}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="group md:col-span-7 flex flex-col justify-between overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white p-6 text-right transition-transform hover:-translate-y-1 dark:border-white/10 dark:bg-[#171A24] cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-slate-400">
                  <span>۰۱ · هندسه و تناسب</span>
                  <MinimalArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 group-hover:text-[#B23838]" />
                </div>

                <div className="my-5 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-slate-800 aspect-[16/9]">
                  <img
                    src={CAMPAIGN_BAR_IMAGE}
                    alt="هنر طراحی پلاک تخت طلای ۱۸ عیار"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-[#111319] dark:text-white">
                    هنر طراحی
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-neutral-600 dark:text-slate-400">
                    خطوط خالص و لبه‌های پخ‌خورده برای حذف زوائد و برجسته‌سازی زیبایی طبیعی طلا.
                  </p>
                </div>
              </motion.button>

              {/* Story 2: ظرافت در ساخت */}
              <motion.button
                type="button"
                onClick={() => onNavigateTab('about')}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="group md:col-span-5 flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#B23838] p-6 text-right text-white transition-transform hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <NiqehLogo className="h-3.5 w-auto text-white" />
                  <MinimalArrowLeft className="h-4 w-4 text-white/80 transition-transform group-hover:-translate-x-1" />
                </div>

                <div className="my-5 overflow-hidden rounded-2xl aspect-[4/3] border border-white/15">
                  <img
                    src={VELVET_CRAFT_IMAGE}
                    alt="ظرافت در ساخت و کالیبراسیون"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold">ظرافت در ساخت</h3>
                  <p className="mt-1 text-xs leading-6 text-white/85">
                    نورد دقیق شمش ۷۵۰ و پرداخت دستی مات ابریشمی یا آینه‌ای بدون عیب سطحی.
                  </p>
                </div>
              </motion.button>

              {/* Story 3: انتخاب فرم و وزن */}
              <motion.button
                type="button"
                onClick={() => onOpenCollection('all')}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="group relative md:col-span-5 min-h-[260px] overflow-hidden rounded-[28px] text-right cursor-pointer"
              >
                <img
                  src={HERO_PLAQUE_IMAGE}
                  alt="انتخاب فرم و وزن پلاک طلا"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                />
                <div className="absolute inset-x-6 bottom-6 text-white">
                  <span className="text-[11px] font-medium text-amber-200">
                    از ۲.۹ تا ۵.۲ گرم
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold">انتخاب فرم و وزن</h3>
                  <p className="mt-1 text-xs text-white/80">
                    تناسب ابعاد، ضخامت و وزن برای استفاده روزمره یا سفارش اختصاصی.
                  </p>
                </div>
              </motion.button>

              {/* Story 4: شفافیت در قیمت‌گذاری */}
              <motion.button
                type="button"
                onClick={() => onNavigateTab('faq')}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="group md:col-span-7 flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#14161D] p-6 text-right text-white transition-transform hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>۰۴ · فاکتور رسمی ممهور</span>
                  <MinimalArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 group-hover:text-white" />
                </div>

                <div className="my-6 flex flex-wrap items-center gap-4 text-xs">
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
                    <span className="block text-[10px] text-slate-400">عیار تضمین‌شده</span>
                    <span className="mt-0.5 block font-niqeh-display text-sm font-bold text-amber-200">
                      AU 750 · 18K
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
                    <span className="block text-[10px] text-slate-400">اجرت و سود گالری</span>
                    <span className="mt-0.5 block font-bold text-white">اعلام تفکیکی در صفحه محصول</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-extrabold">شفافیت در قیمت‌گذاری</h3>
                  <p className="mt-1 text-xs leading-6 text-slate-400">
                    نمایش دقیق درصد اجرت ساخت، سود و مالیات قانونی بر اساس نرخ لحظه‌ای طلا.
                  </p>
                </div>
              </motion.button>
            </div>
          </section>

          {/* SECTION 9: Featured Product Carousel with Drag/Swipe (00:28–00:32) */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="text-right">
                <span className="text-xs font-medium text-[#B23838] dark:text-[#E26A6A]">
                  ویترین آثار آماده و سفارشی
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-black text-[#111319] dark:text-white">
                  مجموعه پلاک‌های نیکه
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenCollection('all')}
                  className="rounded-full bg-[#111319] px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#B23838] dark:bg-[#B23838] dark:hover:bg-[#922828] cursor-pointer"
                >
                  مشاهده همه
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCarouselOffset((prev) => (prev - 1 + products.length) % products.length)
                  }
                  aria-label="پلاک قبلی"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111319] hover:border-[#B23838] hover:text-[#B23838] dark:border-white/10 dark:bg-[#171A24] dark:text-white cursor-pointer"
                >
                  <MinimalArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCarouselOffset((prev) => (prev + 1) % products.length)}
                  aria-label="پلاک بعدی"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111319] hover:border-[#B23838] hover:text-[#B23838] dark:border-white/10 dark:bg-[#171A24] dark:text-white cursor-pointer"
                >
                  <MinimalArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Horizontal Draggable / Swipeable Product Track */}
            <div ref={carouselViewportRef} className="overflow-hidden">
              <motion.div
                drag="x"
                dragConstraints={{ left: -240, right: 240 }}
                dragElastic={0.14}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 65) {
                    setCarouselOffset((prev) => (prev - 1 + products.length) % products.length);
                  } else if (info.offset.x < -65) {
                    setCarouselOffset((prev) => (prev + 1) % products.length);
                  }
                }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 cursor-grab active:cursor-grabbing"
              >
                {visibleCarouselItems.slice(0, 4).map((item, idx) => {
                  const wishlisted = wishlistIds.includes(item.id);
                  return (
                    <motion.article
                      key={`${item.id}-${carouselOffset}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-neutral-200/80 bg-white p-3 transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#171A24]"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-neutral-100 dark:bg-slate-800">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="h-full w-full cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleWishlist(item.id)}
                          aria-pressed={wishlisted}
                          aria-label={wishlisted ? `حذف ${item.name} از علاقه‌مندی‌ها` : `افزودن ${item.name} به علاقه‌مندی‌ها`}
                          className="absolute left-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-neutral-700 shadow-xs transition-colors hover:text-[#B23838] dark:bg-slate-900/90 dark:text-slate-200 cursor-pointer"
                        >
                          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#B23838] text-[#B23838]' : ''}`} />
                        </button>
                      </div>

                      <div className="mt-3.5 space-y-2 px-1 text-right">
                        <div className="flex items-center justify-between text-[11px] text-neutral-500 dark:text-slate-400">
                          <span className="font-niqeh-display font-bold text-[#B23838] dark:text-[#E26A6A]">
                            {item.code}
                          </span>
                          <span className="tabular-nums">
                            {formatPersianNumber(item.weightGrams)} گرم حدوداً
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="block w-full truncate text-right text-sm font-bold text-[#111319] hover:text-[#B23838] dark:text-white cursor-pointer"
                        >
                          {item.name}
                        </button>

                        <div className="flex items-center justify-between border-t border-neutral-100 pt-2.5 dark:border-white/8">
                          <span className="tabular-nums text-xs font-extrabold text-[#111319] dark:text-slate-100">
                            {formatToman(item.priceToman)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(item)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-600 hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
                          >
                            <span>جزئیات</span>
                            <MinimalArrowLeft className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </div>
          </section>

          {/* SECTION 10: Interactive Product Mosaic (00:32–00:35) */}
          <section className="relative overflow-hidden rounded-[32px] border border-neutral-200/80 bg-white p-4 sm:p-8 lg:p-10 dark:border-white/10 dark:bg-[#171A24]">
            <div className="grid grid-cols-3 gap-3 sm:gap-5 opacity-45 dark:opacity-35">
              {products.slice(0, 6).map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSpotlightProductIdx(idx)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  aria-label={`انتخاب ${item.name} در موزاییک گالری`}
                  className={`aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 transition-all hover:opacity-100 hover:scale-[1.02] dark:bg-slate-800 cursor-pointer ${
                    idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </motion.button>
              ))}
            </div>

            {/* Central Highlighted Interactive Card */}
            <div className="relative sm:absolute sm:inset-0 mt-5 sm:mt-0 flex items-center justify-center p-2 pointer-events-none">
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto flex w-full max-w-[350px] flex-col items-center rounded-[28px] border border-neutral-200/90 bg-white p-4 text-center shadow-[0_26px_65px_rgba(17,19,25,0.2)] dark:border-white/15 dark:bg-[#1D2230]"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[20px] bg-neutral-100 dark:bg-slate-800">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeMosaicSpotlight.id}
                      src={activeMosaicSpotlight.image}
                      alt={activeMosaicSpotlight.name}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0.3, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.3 }}
                      className="h-full w-full object-cover cursor-pointer"
                      onClick={() => onSelectProduct(activeMosaicSpotlight)}
                    />
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(activeMosaicSpotlight.id)}
                    aria-label="نشان کردن اثر منتخب"
                    className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-neutral-700 shadow-xs hover:text-[#B23838] dark:bg-slate-900/90 dark:text-slate-200 cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 ${isMosaicSpotlightLiked ? 'fill-[#B23838] text-[#B23838]' : ''}`}
                    />
                  </button>
                </div>

                <span className="mt-3 font-niqeh-display text-[11px] font-bold tracking-wider text-[#B23838] dark:text-[#E26A6A]">
                  {activeMosaicSpotlight.code} · {formatPersianNumber(activeMosaicSpotlight.weightGrams)} گرم
                </span>
                <h3 className="mt-0.5 text-base font-black text-[#111319] dark:text-white">
                  {activeMosaicSpotlight.name}
                </h3>
                <p className="mt-1 tabular-nums text-sm font-bold text-neutral-700 dark:text-slate-300">
                  {formatToman(activeMosaicSpotlight.priceToman)}
                </p>

                <div className="mt-3.5 flex w-full items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(activeMosaicSpotlight)}
                    className="flex-1 rounded-full bg-[#111319] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#B23838] dark:bg-[#B23838] dark:hover:bg-[#922828] cursor-pointer"
                  >
                    مشاهده جزئیات اثر
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(activeMosaicSpotlight)}
                    aria-label={`افزودن ${activeMosaicSpotlight.name} به سبد`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 hover:border-[#B23838] hover:text-[#B23838] dark:border-white/15 dark:text-slate-200 cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* SECTION 11: Purchasing Experience — Real Business Rules Only (00:35–00:38) */}
          <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 py-4">
            <div className="lg:col-span-5 space-y-4 text-right">
              <span className="text-xs font-medium text-[#B23838] dark:text-[#E26A6A]">
                شرایط شفاف سفارش
              </span>
              <h2 className="text-2xl sm:text-3xl font-black leading-[1.3] text-[#111319] dark:text-white [text-wrap:balance]">
                انتخاب شیوه خرید طلا در گالری نیکه
              </h2>
              <p className="text-xs sm:text-sm leading-7 text-neutral-600 dark:text-slate-300">
                برای ثبت سفارش و شروع آماده‌سازی در کارگاه، پرداخت <strong className="text-[#111319] dark:text-white">۲۰٪ بیعانه</strong> الزامی است و باقی مبلغ هنگام تحویل یا ارسال تسویه می‌شود. مطابق ترجیح خود می‌توانید یکی از دو روش زیر را انتخاب کنید.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigateTab('faq')}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold text-[#111319] transition-colors hover:border-[#B23838] hover:text-[#B23838] dark:border-white/15 dark:bg-transparent dark:text-slate-200 cursor-pointer"
                >
                  <span>راهنمای خرید و سوالات متداول</span>
                  <MinimalArrowLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Two Compact Slightly Overlapping Tilted Purchasing Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center lg:gap-0">
              <motion.div
                initial={{ opacity: 0, y: 20, rotate: -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: -2 }}
                whileHover={{ rotate: 0, y: -6, zIndex: 20 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="relative z-10 flex flex-col justify-between rounded-[26px] border border-neutral-200 bg-white p-6 text-right shadow-[0_18px_45px_rgba(17,19,25,0.08)] sm:-ml-4 dark:border-white/15 dark:bg-[#191D28]"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[#B23838] dark:text-[#E26A6A]">
                    پیش‌پرداخت ۲۰٪ بیعانه
                  </span>
                  <h3 className="mt-2 text-lg font-black text-[#111319] dark:text-white">
                    خرید با تثبیت قیمت طلا
                  </h3>
                  <p className="mt-2.5 text-xs leading-6 text-neutral-600 dark:text-slate-300">
                    در این حالت با پرداخت ۲۰٪ بیعانه هنگام ثبت سفارش، نرخ هر گرم طلای ۱۸ عیار در همان لحظه تثبیت می‌شود و نوسانات بعدی بازار تاثیری بر قیمت نهایی فاکتور ندارد.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-3.5 text-[11px] font-semibold text-neutral-700 dark:border-white/10 dark:text-slate-300">
                  <span>ثبت با نرخ لحظه‌ای</span>
                  <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24, rotate: 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                whileHover={{ rotate: 0, y: -6, zIndex: 20 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="relative flex flex-col justify-between rounded-[26px] border border-neutral-900/10 bg-[#111319] p-6 text-right text-white shadow-[0_20px_50px_rgba(17,19,25,0.16)] dark:border-white/15 dark:bg-[#222736]"
              >
                <div>
                  <span className="text-[11px] font-semibold text-amber-200">
                    پیش‌پرداخت ۲۰٪ بیعانه
                  </span>
                  <h3 className="mt-2 text-lg font-black">
                    خرید بدون تثبیت قیمت طلا
                  </h3>
                  <p className="mt-2.5 text-xs leading-6 text-slate-300">
                    سفارش شما با پرداخت ۲۰٪ بیعانه در صف ساخت یا آماده‌سازی ثبت می‌شود و مبلغ نهایی ارزش طلا بر اساس نرخ روز زمان تحویل و صدور فاکتور رسمی محاسبه می‌گردد.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] font-semibold text-slate-200">
                  <span>تسویه با نرخ روز تحویل</span>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('faq')}
                    className="inline-flex items-center gap-1 text-amber-200 hover:underline cursor-pointer"
                  >
                    <span>جزئیات بیشتر</span>
                    <MinimalArrowLeft className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* SECTION 12: Animated Brand Banner (00:38–00:40) */}
          <section className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] border border-[#E5DAB9] bg-[#F4ECD6] py-8 sm:py-10 text-[#111319] dark:border-[#3D3524] dark:bg-[#211D15] dark:text-[#F4ECD6]">
            <div dir="ltr" className="overflow-hidden">
              <div className="animate-niqeh-marquee flex items-center gap-10 px-4">
                {[...BANNER_PHRASES, ...BANNER_PHRASES, ...BANNER_PHRASES].map((phrase, idx) => (
                  <button
                    key={`${phrase}-${idx}`}
                    type="button"
                    dir="rtl"
                    onClick={() => onOpenCollection('all')}
                    className="inline-flex shrink-0 items-center gap-6 text-2xl sm:text-4xl font-black tracking-tight transition-colors hover:text-[#B23838] cursor-pointer"
                  >
                    <span>{phrase}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 bg-white/70 text-[#B23838] dark:bg-black/25 dark:text-[#E26A6A]">
                      <PendantShapeIcon
                        shape={(['rect', 'circle', 'oval', 'square', 'hex'] as const)[idx % 5]}
                        className="h-4 w-4"
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subtle Floating Geometric Icons along Bottom Edge */}
            <div className="mt-5 flex items-center justify-center gap-6 px-4">
              {(['rect', 'circle', 'oval', 'square', 'hex'] as const).map((shape, i) => (
                <motion.button
                  key={shape}
                  type="button"
                  onClick={() =>
                    onOpenCollection(
                      shape === 'rect'
                        ? 'rectangular'
                        : shape === 'circle' || shape === 'oval'
                          ? 'medallion'
                          : 'geometric'
                    )
                  }
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.4 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  aria-label="فیلتر بر اساس فرم پلاک"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111319] shadow-sm transition-colors hover:bg-[#B23838] hover:text-white dark:bg-[#171A24] dark:text-[#F4ECD6] cursor-pointer"
                >
                  <PendantShapeIcon shape={shape} className="h-4.5 w-4.5" />
                </motion.button>
              ))}
            </div>
          </section>

          {/* SECTION 13: Final Editorial CTA (00:40–00:42) */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Card 1 */}
            <div className="group relative h-[300px] sm:h-[360px] overflow-hidden rounded-[28px] sm:rounded-[32px] text-right">
              <img
                src={HERO_MODEL_PORTRAIT}
                alt="پلاک مورد علاقه‌ات را پیدا کن"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8 flex flex-col items-start gap-3 text-white">
                <h2 className="text-xl sm:text-2xl font-black">
                  پلاک مورد علاقه‌ات را پیدا کن.
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenCollection('all')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#111319] transition-colors hover:bg-[#B23838] hover:text-white cursor-pointer"
                >
                  <span>مشاهده مجموعه پلاک‌ها</span>
                  <MinimalArrowLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative h-[300px] sm:h-[360px] overflow-hidden rounded-[28px] sm:rounded-[32px] text-right">
              <img
                src={VELVET_CRAFT_IMAGE}
                alt="با هنر ساخت نیکه آشنا شو"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8 flex flex-col items-start gap-3 text-white">
                <h2 className="text-xl sm:text-2xl font-black">
                  با هنر ساخت نیکه آشنا شو.
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigateTab('about')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#111319] transition-colors hover:bg-[#B23838] hover:text-white cursor-pointer"
                >
                  <span>آشنایی با گالری</span>
                  <MinimalArrowLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 14: Compact Minimal Footer (00:42) */}
          <footer className="border-t border-neutral-200/80 pt-10 pb-4 dark:border-white/10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-5 space-y-4 text-right">
                <div className="flex items-baseline gap-2">
                  <NiqehLogo className="h-3.5 w-auto text-[#111319] dark:text-white" />
                  <span className="font-niqeh-display text-[10px] font-semibold tracking-[0.22em] text-neutral-400">
                    GALLERY
                  </span>
                </div>

                <p className="max-w-sm text-xs leading-6 text-neutral-600 dark:text-slate-400">
                  طراحی و ساخت تخصصی پلاک‌های تخت طلای ۱۸ عیار با فاکتور رسمی ممهور، قیمت‌گذاری شفاف و بسته‌بندی امن کارگاه نیکه.
                </p>

                <div className="space-y-1 text-[11px] text-neutral-500 dark:text-slate-400">
                  <p>تهران، خیابان فرشته، ساختمان گالری نیکه، واحد ۴</p>
                  <p dir="ltr" className="inline-block tabular-nums">
                    ۰۲۱-۲۲۰۰۴۸۱۰
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onQuickMessage('صفحه اینستاگرام گالری نیکه: @niqeh.gold')}
                    aria-label="اینستاگرام گالری نیکه"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-[#E1306C]/40 hover:text-[#E1306C] dark:border-white/10 dark:bg-[#171A24] dark:text-slate-300 cursor-pointer"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickMessage('کانال تلگرام گالری نیکه: @niqeh_gold')}
                    aria-label="تلگرام گالری نیکه"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-[#229ED9]/40 hover:text-[#229ED9] dark:border-white/10 dark:bg-[#171A24] dark:text-slate-300 cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 -translate-x-[0.5px] fill-current" aria-hidden="true">
                      <path d="M21.94 4.66c.2-.9-.32-1.26-.96-1.02L2.64 10.72c-.86.34-.85.83-.15 1.05l4.7 1.47 10.9-6.88c.51-.31.98-.14.6.2L9.86 14.53l-.34 4.86c.5 0 .72-.23 1-.5l2.39-2.32 4.97 3.67c.91.5 1.56.24 1.79-.84L21.94 4.66z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickMessage('مشاوره تلفنی کارگاه: ۰۲۱-۲۲۰۰۴۸۱۰')}
                    aria-label="تماس با کارگاه"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-white/10 dark:bg-[#171A24] dark:text-slate-300 cursor-pointer"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-7 grid grid-cols-2 gap-6 sm:grid-cols-3 text-right">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold text-[#111319] dark:text-white">
                    مجموعه پلاک‌ها
                  </h3>
                  <ul className="space-y-2 text-xs text-neutral-600 dark:text-slate-400">
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenCollection('rectangular')}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        پلاک‌های مستطیلی
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenCollection('medallion')}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        دایره و بیضی
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenCollection('geometric')}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        فرم‌های هندسی
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold text-[#111319] dark:text-white">
                    گالری نیکه
                  </h3>
                  <ul className="space-y-2 text-xs text-neutral-600 dark:text-slate-400">
                    <li>
                      <button
                        type="button"
                        onClick={() => onNavigateTab('about')}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        آشنایی با گالری
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onNavigateTab('faq')}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        سوالات متداول
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenCollection('all')}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        ثبت سفارش پلاک
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold text-[#111319] dark:text-white">
                    حساب و حریم خصوصی
                  </h3>
                  <ul className="space-y-2 text-xs text-neutral-600 dark:text-slate-400">
                    <li>
                      <button
                        type="button"
                        onClick={onOpenWishlist}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        علاقه‌مندی‌ها
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => onOpenDashboard('orders')}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        سفارش‌ها و پیگیری
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setPrivacyDialogOpen(true)}
                        className="hover:text-[#B23838] dark:hover:text-[#E26A6A] cursor-pointer"
                      >
                        حریم خصوصی و اطلاعات فروشنده
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/70 pt-5 text-[11px] text-neutral-500 dark:border-white/8 dark:text-slate-400">
              <span>© ۱۴۰۴ NIQEH GALLERY — گالری نیکه. تمامی حقوق محفوظ است.</span>
              <span>عرضه تخصصی پلاک‌های تخت طلای ۱۸ عیار با فاکتور رسمی</span>
            </div>
          </footer>
        </div>

        {/* Clean Privacy & Business Info Modal */}
        <AnimatePresence>
          {privacyDialogOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="حریم خصوصی و اطلاعات گالری نیکه"
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-6 text-right shadow-2xl dark:border-white/10 dark:bg-[#191D28]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-[#111319] dark:text-white">
                    حریم خصوصی و اطلاعات تماس گالری نیکه
                  </h3>
                  <button
                    type="button"
                    onClick={() => setPrivacyDialogOpen(false)}
                    aria-label="بستن"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-[#B23838] dark:border-white/10 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-3 text-xs leading-6 text-neutral-600 dark:text-slate-300">
                  <p>
                    اطلاعات ثبت‌شده مشتریان در گالری نیکه (نام، شماره تماس، آدرس تحویل و کد ملی جهت صدور فاکتور رسمی و تحویل مرسوله بیمه‌شده) محرمانه تلقی شده و صرفاً برای پردازش سفارش و ارسال استفاده می‌شود.
                  </p>
                  <div className="rounded-2xl bg-neutral-50 p-3.5 text-[11px] space-y-1 dark:bg-black/25">
                    <p className="font-bold text-[#111319] dark:text-white">NIQEH GALLERY — گالری نیکه</p>
                    <p>تهران، خیابان فرشته، ساختمان گالری نیکه، واحد ۴</p>
                    <p className="tabular-nums">تلفن کارگاه و پشتیبانی: ۰۲۱-۲۲۰۰۴۸۱۰</p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
