import {
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  Instagram,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';
import { NiqehLogo } from '@/components/ui/niqeh-logo';
import { formatPersianNumber, formatToman } from '../../data/products';
import { GoldPlaqueProduct, PlaqueCategory } from '../../types/store';

interface NiqehShowcaseLandingProps {
  products: GoldPlaqueProduct[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: GoldPlaqueProduct) => void;
  onOpenProductDetail: (product: GoldPlaqueProduct) => void;
  onOpenCollection: (category?: PlaqueCategory) => void;
  onOpenAbout: () => void;
  onOpenFaq: () => void;
  onOpenWishlist: () => void;
  onQuickMessage: (msg: string) => void;
}

type SlideIndex = 0 | 1 | 2 | 3 | 4;
const SLIDE_INDICES: SlideIndex[] = [0, 1, 2, 3, 4];
const SLIDE_LABELS: Record<SlideIndex, string> = {
  0: 'معرفی گالری',
  1: 'طراحی اختصاصی',
  2: 'کروسل پلاک‌های شاخص',
  3: 'سوالات متداول',
  4: 'فوتر و ارتباط',
};

interface ShowcaseTile {
  id: string;
  image: string;
  alt: string;
  title: string;
  productId: string;
}

const FANNED_DECK_CARDS: (ShowcaseTile & {
  rotate: number;
  offsetY: number;
  zIndex: number;
})[] = [
  {
    id: 'fan-1',
    image: '/src/assets/images/thumbs/plaque_rect_brushed_1795893845801.webp',
    alt: 'پلاک تخت البرز',
    title: 'پلاک تخت البرز',
    productId: 'plaque-alborz-bar',
    rotate: -9,
    offsetY: 26,
    zIndex: 1,
  },
  {
    id: 'fan-2',
    image: '/src/assets/images/thumbs/niqeh_gold_bar_editorial_1796112610727.webp',
    alt: 'پلاک مستطیل مونولیت',
    title: 'پلاک مستطیل مونولیت',
    productId: 'plaque-monolith-bevel',
    rotate: -6,
    offsetY: 13,
    zIndex: 2,
  },
  {
    id: 'fan-3',
    image: '/src/assets/images/thumbs/plaque_oval_organic_1795893846044.webp',
    alt: 'پلاک بیضی ساحل',
    title: 'پلاک بیضی ساحل',
    productId: 'plaque-sahel-oval',
    rotate: -3,
    offsetY: 4,
    zIndex: 3,
  },
  {
    id: 'fan-4',
    image: '/src/assets/images/thumbs/niqeh_gold_layered_necklaces_1796112612185.webp',
    alt: 'کلکسیون ۱۸ عیار نیکه',
    title: 'پلاک تخت البرز',
    productId: 'plaque-alborz-bar',
    rotate: 0,
    offsetY: 0,
    zIndex: 10,
  },
  {
    id: 'fan-5',
    image: '/src/assets/images/thumbs/plaque_circle_mirror_1795893845652.webp',
    alt: 'مدالیون تخت آفتاب',
    title: 'مدالیون تخت آفتاب',
    productId: 'plaque-sol-disc',
    rotate: 3,
    offsetY: 4,
    zIndex: 4,
  },
  {
    id: 'fan-6',
    image: '/src/assets/images/thumbs/plaque_square_framed_1795893846431.webp',
    alt: 'پلاک مربع خشت',
    title: 'پلاک مربع خشت',
    productId: 'plaque-khesht-square',
    rotate: 6,
    offsetY: 13,
    zIndex: 3,
  },
  {
    id: 'fan-7',
    image: '/src/assets/images/thumbs/niqeh_gold_coin_pendant_1796112610909.webp',
    alt: 'آویز مدالیون سکه طلا',
    title: 'مدالیون تخت آفتاب',
    productId: 'plaque-sol-disc',
    rotate: 9,
    offsetY: 26,
    zIndex: 2,
  },
];

type ShowcaseFaqCategory = 'all' | 'pricing' | 'craft' | 'shipping';

const SHOWCASE_FAQ_CATEGORIES: { id: ShowcaseFaqCategory; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'pricing', label: 'قیمت و اجرت' },
  { id: 'craft', label: 'عیار و حکاکی' },
  { id: 'shipping', label: 'ارسال و ضمانت' },
];

const SHOWCASE_FAQ_ITEMS: {
  id: string;
  category: Exclude<ShowcaseFaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}[] = [
  {
    id: 'sfaq-1',
    category: 'pricing',
    categoryLabel: 'قیمت و اجرت',
    question: 'قیمت نهایی پلاک‌های طلا چگونه محاسبه می‌شود؟',
    answer:
      'بر اساس نرخ لحظه‌ای طلای ۱۸ عیار (۷۵۰) به‌همراه ۱۰٪ تا ۱۲٪ اجرت ساخت کارگاهی، ۷٪ سود گالری و ۹٪ مالیات بر ارزش افزوده روی اجرت و سود؛ ریز محاسبه در صفحه هر محصول شفاف نمایش داده می‌شود.',
  },
  {
    id: 'sfaq-2',
    category: 'craft',
    categoryLabel: 'عیار و حکاکی',
    question: 'آیا تمام پلاک‌ها دارای مهر ۷۵۰ و فاکتور رسمی هستند؟',
    answer:
      'بله. روی تمام پلاک‌ها کد کارگاه نیکه و عیار استاندارد ۷۵۰ حک می‌شود و سفارش‌ها همراه با فاکتور رسمی ممهور و شناسنامه اصالت ارسال می‌گردند.',
  },
  {
    id: 'sfaq-3',
    category: 'craft',
    categoryLabel: 'عیار و حکاکی',
    question: 'آیا امکان حکاکی لیزری متن یا تاریخ دلخواه وجود دارد؟',
    answer:
      'بله، در صفحه جزئیات یا سفارش اختصاصی می‌توانید تا ۱۸ کاراکتر متن، تاریخ یا مختصات ثبت کنید تا با لیزر فایبر دقیق روی پلاک اجرا شود.',
  },
  {
    id: 'sfaq-4',
    category: 'shipping',
    categoryLabel: 'ارسال و فاکتور',
    question: 'نحوه ارسال رایگان و صدور فاکتور رسمی مهر و امضاشده چیست؟',
    answer:
      'تمامی سفارش‌ها به‌صورت ارسال رایگان به سراسر کشور با بسته‌بندی ایمن و موم‌مهر تحویل داده می‌شوند و همراه با فاکتور رسمی مهر و امضاشده گالری نیکه ارائه می‌گردند.',
  },
];

function toWebpThumb(src: string): string {
  const filename = src.split('/').pop()?.replace(/\.jpg$/i, '.webp');
  return filename ? `/src/assets/images/thumbs/${filename}` : src;
}

function SpeechBubble({
  label,
  className,
  tailClassName,
  onClick,
}: {
  label: string;
  className: string;
  tailClassName: string;
  onClick?: () => void;
}) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-tight shadow-[0_10px_24px_rgba(15,23,42,0.18)] whitespace-nowrap select-none ${
        onClick
          ? 'cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]'
          : ''
      } ${className}`}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 rounded-[2px] ${tailClassName}`}
      />
    </Tag>
  );
}

export function NiqehShowcaseLanding({
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickAdd,
  onOpenProductDetail,
  onOpenCollection,
  onOpenAbout,
  onOpenFaq,
  onOpenWishlist,
  onQuickMessage,
}: NiqehShowcaseLandingProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeSlide, setActiveSlide] = useState<SlideIndex>(0);

  // Slide 3 (Previous Circular Auto-Carousel) state
  const featuredFour = useMemo(() => products.slice(0, 4), [products]);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  // Slide 4 (Showcase FAQ) state
  const [faqCategory, setFaqCategory] = useState<ShowcaseFaqCategory>('all');
  const [openFaqId, setOpenFaqId] = useState<string>('sfaq-1');

  const productById = useMemo(() => {
    const map = new Map<string, GoldPlaqueProduct>();
    for (const product of products) {
      map.set(product.id, product);
    }
    return map;
  }, [products]);

  const handleOpenById = useCallback(
    (productId: string) => {
      const target = productById.get(productId) ?? products[0];
      if (target) onOpenProductDetail(target);
    },
    [onOpenProductDetail, productById, products]
  );

  const scrollToSlide = useCallback((index: SlideIndex) => {
    const container = scrollContainerRef.current;
    const targetSection = slideRefs.current[index];
    if (container && targetSection) {
      container.scrollTo({
        top: targetSection.offsetTop,
        behavior: 'smooth',
      });
    } else if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveSlide(index);
  }, []);

  // Auto-advance Slide 3 circular carousel only while Slide 3 is active and not hovered
  useEffect(() => {
    if (featuredFour.length <= 1 || activeSlide !== 2 || isCarouselPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % featuredFour.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [activeSlide, featuredFour.length, isCarouselPaused]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const sections = slideRefs.current.filter(
      (section): section is HTMLElement => section !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.slideIndex);
            if (idx >= 0 && idx <= 4) {
              setActiveSlide(idx as SlideIndex);
            }
          }
        }
      },
      {
        root: container,
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        if (activeSlide < 4) {
          event.preventDefault();
          scrollToSlide((activeSlide + 1) as SlideIndex);
        }
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        if (activeSlide > 0) {
          event.preventDefault();
          scrollToSlide((activeSlide - 1) as SlideIndex);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSlide, scrollToSlide]);

  const spotlightProduct =
    featuredFour[carouselIdx % Math.max(featuredFour.length, 1)] ?? products[0];
  const isSpotlightWishlisted = spotlightProduct
    ? wishlistIds.includes(spotlightProduct.id)
    : false;
  const queuedSpotlights =
    featuredFour.length > 1
      ? [1, 2, 3]
          .map((offset) => featuredFour[(carouselIdx + offset) % featuredFour.length])
          .filter(Boolean)
      : [];

  const arcRadius = 148;
  const arcCircumference = 2 * Math.PI * arcRadius;
  const arcRatio = 0.25 + (carouselIdx % 4) * 0.14;
  const arcOffset = arcCircumference * (1 - arcRatio);

  const filteredFaqs = useMemo(
    () =>
      SHOWCASE_FAQ_ITEMS.filter(
        (item) => faqCategory === 'all' || item.category === faqCategory
      ),
    [faqCategory]
  );

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Floating Minimalist Jewelry Background Icons (Across all Showcase pages) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      >
        {/* 1. Solitaire Diamond Ring - Top Right */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="niqeh-jewelry-drift-a absolute right-[6%] top-[7%] sm:right-[9%] sm:top-[10%] h-10 w-10 sm:h-12 sm:w-12 text-[#B23838]/[0.13] dark:text-[#DC5F5F]/[0.18]"
        >
          <circle cx="24" cy="28" r="11" stroke="currentColor" strokeWidth="1.5" />
          <path d="M19 15L24 9L29 15L24 18.5L19 15Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M24 9V18.5M19 15H29" stroke="currentColor" strokeWidth="1.1" />
        </svg>

        {/* 2. Flat Gold Plaque Pendant - Top Left */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="niqeh-jewelry-drift-b absolute left-[8%] top-[8%] sm:left-[12%] sm:top-[11%] h-9 w-9 sm:h-11 sm:w-11 text-[#C59B38]/[0.18] dark:text-[#E5C158]/[0.18]"
        >
          <circle cx="24" cy="9" r="3" stroke="currentColor" strokeWidth="1.4" />
          <rect x="15" y="14" width="18" height="25" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <line x1="20" y1="23" x2="28" y2="23" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="21.5" y1="28" x2="26.5" y2="28" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>

        {/* 3. Four-Point Faceted Sparkle - Upper Center */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="niqeh-jewelry-drift-c absolute left-[46%] top-[6%] sm:top-[9%] h-7 w-7 sm:h-9 sm:w-9 text-[#B23838]/[0.12] dark:text-[#DC5F5F]/[0.16]"
        >
          <path
            d="M20 4C21.1 13.4 26.6 18.9 36 20C26.6 21.1 21.1 26.6 20 36C18.9 26.6 13.4 21.1 4 20C13.4 18.9 18.9 13.4 20 4Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>

        {/* 4. Interlocking Chain Links - Bottom Right */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="niqeh-jewelry-drift-b absolute right-[5%] bottom-[10%] sm:right-[10%] sm:bottom-[12%] h-10 w-10 sm:h-12 sm:w-12 text-[#C59B38]/[0.17] dark:text-[#E5C158]/[0.16]"
        >
          <rect x="10" y="18" width="16" height="10" rx="5" transform="rotate(-25 18 23)" stroke="currentColor" strokeWidth="1.5" />
          <rect x="22" y="20" width="16" height="10" rx="5" transform="rotate(-25 30 25)" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        {/* 5. Circular Medallion Charm - Bottom Left */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="niqeh-jewelry-drift-a absolute left-[6%] bottom-[12%] sm:left-[14%] sm:bottom-[10%] h-9 w-9 sm:h-12 sm:w-12 text-[#B23838]/[0.12] dark:text-[#DC5F5F]/[0.16]"
        >
          <circle cx="24" cy="9" r="2.8" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="24" cy="27" r="13" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="24" cy="27" r="8" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
        </svg>

        {/* 6. Faceted Emerald Gem - Mid Right */}
        <svg
          viewBox="0 0 44 44"
          fill="none"
          className="niqeh-jewelry-drift-c hidden sm:block absolute right-[4%] top-[48%] h-9 w-9 text-[#C59B38]/[0.16] dark:text-[#E5C158]/[0.15]"
        >
          <polygon points="15,8 29,8 36,16 22,36 8,16" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="8" y1="16" x2="36" y2="16" stroke="currentColor" strokeWidth="1.1" />
          <polyline points="15,8 17,16 22,36 27,16 29,8" stroke="currentColor" strokeWidth="1.1" fill="none" />
        </svg>

        {/* 7. Delicate Crescent Pendant - Bottom Center */}
        <svg
          viewBox="0 0 44 44"
          fill="none"
          className="niqeh-jewelry-drift-a hidden sm:block absolute left-[44%] bottom-[7%] h-8 w-8 text-[#B23838]/[0.11] dark:text-[#DC5F5F]/[0.15]"
        >
          <circle cx="22" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M27.5 14.5C22.4 13.7 17.5 17 16.5 22.3C15.5 27.6 18.8 32.7 24.1 33.7C26.4 34.1 28.7 33.6 30.6 32.4C26.9 32.8 23.4 30.1 22.6 26.1C21.8 21.8 24.1 17.6 27.5 14.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Vertical ^ / v Stepper Control (bottom-left pill on mobile, centered left edge on sm+) */}
      <nav
        aria-label="جابجایی بین بخش‌های ویترین"
        className="pointer-events-auto absolute bottom-3 left-3 sm:bottom-auto sm:left-4 lg:left-6 sm:top-1/2 sm:-translate-y-1/2 z-30 flex flex-row sm:flex-col items-center gap-1.5 sm:gap-2"
      >
        <button
          type="button"
          onClick={() => scrollToSlide(Math.max(0, activeSlide - 1) as SlideIndex)}
          disabled={activeSlide === 0}
          aria-label="بخش قبلی ویترین"
          className={`flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 items-center justify-center rounded-full neu-circle transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
            activeSlide === 0
              ? 'opacity-35 cursor-not-allowed text-[#94A3B8]'
              : 'text-[#1D1F27] dark:text-slate-100 hover:scale-105 hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer'
          }`}
        >
          <ChevronUp className="h-4 w-4" strokeWidth={2.2} />
        </button>

        <div className="flex flex-row sm:flex-col items-center gap-1.5 px-1 sm:px-0 sm:py-1">
          {SLIDE_INDICES.map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSlide(idx)}
              title={SLIDE_LABELS[idx]}
              aria-label={`رفتن به اسلاید ${formatPersianNumber(idx + 1)}: ${SLIDE_LABELS[idx]}`}
              aria-current={activeSlide === idx ? 'step' : undefined}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === idx
                  ? 'h-1.5 w-4 sm:h-4 sm:w-1.5 bg-[#B23838] dark:bg-[#DC5F5F]'
                  : 'h-1.5 w-1.5 bg-[#CBD5E1] hover:bg-[#94A3B8] dark:bg-slate-600 dark:hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSlide(Math.min(4, activeSlide + 1) as SlideIndex)}
          disabled={activeSlide === 4}
          aria-label="بخش بعدی ویترین"
          className={`flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 items-center justify-center rounded-full neu-circle transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
            activeSlide === 4
              ? 'opacity-35 cursor-not-allowed text-[#94A3B8]'
              : 'text-[#1D1F27] dark:text-slate-100 hover:scale-105 hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer'
          }`}
        >
          <ChevronDown className="h-4 w-4" strokeWidth={2.2} />
        </button>
      </nav>

      {/* Smooth Vertical Snap Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth"
      >
        {/* ================= SCREEN 1: Asymmetric Editorial Split + Crimson Headline + Staggered Mosaic ================= */}
        <section
          ref={(el) => {
            slideRefs.current[0] = el;
          }}
          data-slide-index="0"
          className="relative min-h-full lg:h-full w-full shrink-0 snap-start snap-always flex items-center justify-center overflow-x-hidden lg:overflow-hidden px-4 pt-4 pb-16 sm:px-8 sm:py-6 sm:pl-16 lg:px-14 lg:pl-20"
        >
          <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-8 xl:gap-10">
            {/* Editorial Copy Block (Right side in RTL) */}
            <div
              className={`lg:col-span-5 text-right transition-all duration-700 ${
                activeSlide === 0
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-40 translate-y-4'
              }`}
            >
              <p className="mb-1 sm:mb-2.5 text-[10px] sm:text-xs font-bold tracking-[0.12em] text-[#7F8699] dark:text-slate-400">
                گالری تخصصی پلاک‌های تخت طلای ۱۸ عیار
              </p>

              <h1 className="text-[clamp(1.25rem,3.8vw,2.85rem)] font-extrabold leading-[1.2] sm:leading-[1.22] tracking-tight">
                <span className="block text-[#1D1F27] dark:text-slate-50">
                  انتخاب، طراحی
                </span>
                <span className="block text-[#B23838] dark:text-[#DC5F5F]">
                  و ماندگاری اصالت
                </span>
                <span className="block text-[#1D1F27] dark:text-slate-50">
                  در گالری نیکه.
                </span>
              </h1>

              <p className="mt-2 sm:mt-3.5 max-w-md text-[11px] sm:text-xs md:text-[13px] lg:text-[15px] leading-5 sm:leading-6 lg:leading-7 text-[#64748B] dark:text-slate-300">
                از انتخاب پلاک‌های تخت مینیمال تا حکاکی لیزری اختصاصی؛ هر قطعه با عیار
                استاندارد ۷۵۰، فاکتور رسمی مهر و امضاشده و ارسال رایگان به سراسر کشور
                مستقیم از کارگاه به دست شما می‌رسد.
              </p>

              <div className="mt-3 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCollection('all')}
                  className="neu-red-btn rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  مشاهده پلاک‌ها
                </button>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="neu-pill rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-[#1D1F27] dark:text-slate-100 transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  آشنایی با گالری
                </button>
              </div>
            </div>

            {/* Staggered Overlapping Mosaic (Left side in RTL) */}
            <div className="lg:col-span-7 relative w-full">
              <div
                dir="ltr"
                className="relative mx-auto w-full max-w-[300px] sm:max-w-[430px] md:max-w-[470px] lg:max-w-[590px] xl:max-w-[640px] h-[185px] sm:h-[255px] md:h-[275px] lg:h-[385px] xl:h-[420px]"
              >
                {/* Crimson Floating Bubble above Card 1 */}
                <div
                  style={{ transitionDelay: '120ms' }}
                  className={`absolute left-[10%] sm:left-[14%] top-[0%] z-30 -rotate-[3deg] transition-all duration-700 ${
                    activeSlide === 0
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div className="niqeh-float-bubble">
                    <SpeechBubble
                      label="پلاک تخت البرز"
                      className="bg-[#B23838] text-white"
                      tailClassName="bg-[#B23838]"
                      onClick={() => handleOpenById('plaque-alborz-bar')}
                    />
                  </div>
                </div>

                {/* Charcoal Floating Bubble above Card 3 */}
                <div
                  style={{ transitionDelay: '220ms' }}
                  className={`absolute left-[54%] sm:left-[58%] top-[20%] sm:top-[22%] lg:top-[24%] z-30 rotate-[3deg] transition-all duration-700 ${
                    activeSlide === 0
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div className="niqeh-float-bubble-delayed">
                    <SpeechBubble
                      label="مدالیون آفتاب"
                      className="bg-[#1D1F27] text-white dark:bg-slate-800"
                      tailClassName="bg-[#1D1F27] dark:bg-slate-800"
                      onClick={() => handleOpenById('plaque-sol-disc')}
                    />
                  </div>
                </div>

                {/* Card 1 */}
                <button
                  type="button"
                  onClick={() => handleOpenById('plaque-khesht-square')}
                  style={{ transitionDelay: '60ms' }}
                  className={`group absolute left-[1%] top-[14%] sm:top-[12%] z-[5] w-[28.5%] aspect-square overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[26px] bg-[#E8ECF3] dark:bg-slate-800 border-2 border-white/90 dark:border-slate-700/80 shadow-[0_14px_30px_rgba(30,41,59,0.16)] dark:shadow-[0_16px_34px_rgba(0,0,0,0.55)] transition-all duration-700 hover:z-40 hover:-translate-y-2 hover:scale-[1.03] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                    activeSlide === 0
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`}
                >
                  <img
                    src="/src/assets/images/thumbs/niqeh_gold_workshop_craft_1796112612075.webp"
                    alt="زرگری دقیق عیار ۷۵۰ نیکه"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

                {/* Card 2 */}
                <button
                  type="button"
                  onClick={() => handleOpenById('plaque-alborz-bar')}
                  style={{ transitionDelay: '130ms' }}
                  className={`group absolute left-[24%] top-[27%] sm:top-[25%] z-10 w-[28.5%] aspect-square overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[26px] bg-[#E8ECF3] dark:bg-slate-800 border-2 border-white/90 dark:border-slate-700/80 shadow-[0_16px_32px_rgba(30,41,59,0.18)] dark:shadow-[0_18px_36px_rgba(0,0,0,0.6)] transition-all duration-700 hover:z-40 hover:-translate-y-2 hover:scale-[1.03] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                    activeSlide === 0
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`}
                >
                  <img
                    src="/src/assets/images/thumbs/niqeh_gold_layered_necklaces_1796112612185.webp"
                    alt="ست گردنبند پلاک‌های تخت ۱۸ عیار"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

                {/* Card 3 */}
                <button
                  type="button"
                  onClick={() => handleOpenById('plaque-sol-disc')}
                  style={{ transitionDelay: '200ms' }}
                  className={`group absolute left-[47%] top-[39%] sm:top-[38%] z-20 w-[28.5%] aspect-square overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[26px] bg-[#E8ECF3] dark:bg-slate-800 border-2 border-white/90 dark:border-slate-700/80 shadow-[0_18px_36px_rgba(30,41,59,0.2)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.65)] transition-all duration-700 hover:z-40 hover:-translate-y-2 hover:scale-[1.03] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                    activeSlide === 0
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`}
                >
                  <img
                    src="/src/assets/images/thumbs/niqeh_gold_coin_pendant_1796112610909.webp"
                    alt="مدالیون تخت آفتاب ۱۸ عیار"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

                {/* Card 4 */}
                <button
                  type="button"
                  onClick={() => handleOpenById('plaque-monolith-bevel')}
                  style={{ transitionDelay: '270ms' }}
                  className={`group absolute left-[70%] top-[48%] sm:top-[47%] z-[25] w-[27%] aspect-square overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[26px] bg-[#E8ECF3] dark:bg-slate-800 border-2 border-white/90 dark:border-slate-700/80 shadow-[0_18px_36px_rgba(30,41,59,0.2)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.65)] transition-all duration-700 hover:z-40 hover:-translate-y-2 hover:scale-[1.03] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                    activeSlide === 0
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-6'
                  }`}
                >
                  <img
                    src="/src/assets/images/thumbs/niqeh_gold_bar_editorial_1796112610727.webp"
                    alt="پلاک شمش مستطیل مونولیت"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SCREEN 2: Custom Design Bespoke Craft + 7-Card Fanned Deck ================= */}
        <section
          ref={(el) => {
            slideRefs.current[1] = el;
          }}
          data-slide-index="1"
          className="relative min-h-full lg:h-full w-full shrink-0 snap-start snap-always flex flex-col items-center justify-center overflow-x-hidden lg:overflow-hidden px-4 pt-4 pb-16 sm:px-8 sm:py-6 sm:pl-16 lg:pl-20"
        >
          <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center justify-center">
            <h2
              className={`text-center text-[clamp(1.35rem,3.7vw,2.9rem)] font-extrabold leading-[1.28] tracking-tight text-[#1D1F27] dark:text-slate-50 transition-all duration-700 ${
                activeSlide === 1
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-40 translate-y-4'
              }`}
            >
              طرح اختصاصی شما،
              <br />
              <span className="text-[#B23838] dark:text-[#DC5F5F]">
                از ایده تا واقعیت.
              </span>
            </h2>

            {/* Fanned 7-Card Arc Deck + Floating Speech Bubbles */}
            <div className="relative mt-4 sm:mt-8 w-full max-w-[320px] sm:max-w-[580px] md:max-w-[680px] lg:max-w-[860px] pt-7 pb-7 sm:pt-10 sm:pb-10 flex items-center justify-center">
              {/* Left Blue Floating Speech Bubble */}
              <div className="absolute left-[4%] sm:left-[15%] top-0 z-20 -rotate-[5deg]">
                <div className="niqeh-float-bubble">
                  <SpeechBubble
                    label="ارسال طرح دلخواه"
                    className="bg-[#2563EB] text-white"
                    tailClassName="bg-[#2563EB]"
                  />
                </div>
              </div>

              {/* Right Sage-Green Floating Speech Bubble */}
              <div className="absolute right-[4%] sm:right-[14%] top-1 z-20 rotate-[5deg]">
                <div className="niqeh-float-bubble-delayed">
                  <SpeechBubble
                    label="ساخت اختصاصی ۱۸ عیار"
                    className="bg-[#5D9B7E] text-white"
                    tailClassName="bg-[#5D9B7E]"
                  />
                </div>
              </div>

              {/* 7-Card Fanned Parabolic Row */}
              <div dir="ltr" className="flex w-full items-center justify-center">
                {FANNED_DECK_CARDS.map((card, idx) => {
                  const isVisible = activeSlide === 1;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleOpenById(card.productId)}
                      title={card.title}
                      style={{
                        zIndex: card.zIndex,
                        transitionDelay: `${idx * 45}ms`,
                        transform: isVisible
                          ? `translate3d(0, ${card.offsetY}px, 0) rotate(${card.rotate}deg)`
                          : 'translate3d(0, 32px, 0) scale(0.92) rotate(0deg)',
                      }}
                      className={`group relative -ml-[5.4%] first:ml-0 sm:-ml-[3.6%] lg:-ml-[2.8%] w-[18.2%] max-w-[144px] aspect-[146/150] shrink-0 overflow-hidden rounded-[14px] sm:rounded-[20px] lg:rounded-[22px] bg-[#E8ECF3] dark:bg-slate-800 border-2 border-white/90 dark:border-slate-700/80 shadow-[0_14px_30px_rgba(30,41,59,0.16)] dark:shadow-[0_18px_36px_rgba(0,0,0,0.55)] transition-all duration-500 ease-out hover:!z-40 hover:!rotate-0 hover:!-translate-y-4 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                        isVisible ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={card.image}
                        alt={card.alt}
                        loading="eager"
                        decoding="async"
                        fetchPriority="low"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <span className="pointer-events-none absolute inset-x-1.5 bottom-1.5 rounded-full bg-black/70 px-2 py-0.5 text-[9px] sm:text-[10px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 truncate">
                        {card.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-1 sm:mt-2 max-w-md sm:max-w-lg px-2 text-center text-xs sm:text-sm leading-5 sm:leading-6 text-[#64748B] dark:text-slate-400">
              طرح، دست‌خط یا ایده ذهنی خود را برای ما بفرستید تا به‌صورت انحصاری در کارگاه نیکه روی طلای ۱۸ عیار ساخته شود
            </p>

            <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center">
              <button
                type="button"
                onClick={onOpenFaq}
                className="neu-red-btn rounded-full px-6 sm:px-7 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                سوالات متداول
              </button>
            </div>
          </div>
        </section>

        {/* ================= SCREEN 3: Classic Circular Auto-Carousel + Fanned Queue + Minimal Jewelry Backdrop ================= */}
        <section
          ref={(el) => {
            slideRefs.current[2] = el;
          }}
          data-slide-index="2"
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
          className="relative min-h-full lg:h-full w-full shrink-0 snap-start snap-always flex items-center justify-center overflow-x-hidden lg:overflow-hidden px-4 pt-4 pb-16 sm:px-8 sm:py-6 sm:pl-16 lg:px-14 lg:pl-20"
        >
          {spotlightProduct && (
            <div className="relative z-10 mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-4 sm:gap-5 lg:grid-cols-12 lg:gap-10">
              {/* Circular Spotlight Auto-Carousel + Fanned Unshown Cards Underneath (Left in RTL on desktop, top on mobile/tablet) */}
              <div className="relative order-1 lg:order-2 flex w-full flex-col items-center justify-center pt-3 pb-1 lg:col-span-6">
                <div className="relative flex items-center justify-center">
                  {/* Floating Editorial Speech Bubble matching Showcase Motif */}
                  <div
                    className={`absolute -left-2 sm:-left-4 -top-2 sm:-top-1 z-30 -rotate-[4deg] transition-all duration-700 ${
                      activeSlide === 2
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <div className="niqeh-float-bubble">
                      <SpeechBubble
                        label="پرفروش‌های گالری"
                        className="bg-[#B23838] text-white"
                        tailClassName="bg-[#B23838]"
                        onClick={() => onOpenProductDetail(spotlightProduct)}
                      />
                    </div>
                  </div>

                  {/* Crimson Circular Progress Arc */}
                  <svg
                    viewBox="0 0 320 320"
                    className="pointer-events-none absolute h-[208px] w-[208px] sm:h-[246px] sm:w-[246px] md:h-[264px] md:w-[264px] lg:h-[314px] lg:w-[314px] xl:h-[336px] xl:w-[336px] -rotate-45"
                    aria-hidden="true"
                  >
                    <circle
                      cx="160"
                      cy="160"
                      r={arcRadius}
                      fill="none"
                      stroke="#B23838"
                      strokeOpacity="0.45"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={arcCircumference}
                      strokeDashoffset={arcOffset}
                      className="transition-[stroke-dashoffset] duration-500 ease-out"
                    />
                  </svg>

                  {/* Neumorphic Circular Frame */}
                  <div className="neu-ring-frame relative z-10 flex h-[182px] w-[182px] items-center justify-center rounded-full p-2 sm:h-[218px] sm:w-[218px] sm:p-2.5 md:h-[234px] md:w-[234px] lg:h-[278px] lg:w-[278px] xl:h-[298px] xl:w-[298px]">
                    <button
                      type="button"
                      onClick={() => onOpenProductDetail(spotlightProduct)}
                      aria-label={`جزئیات ${spotlightProduct.name}`}
                      className="h-full w-full overflow-hidden rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B23838]"
                    >
                      <img
                        key={spotlightProduct.id}
                        src={toWebpThumb(spotlightProduct.image)}
                        alt={spotlightProduct.name}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105 animate-in fade-in-0 zoom-in-95"
                      />
                    </button>
                  </div>
                </div>

                {/* Fanned Deck of Unshown Spotlight Cards Directly Underneath */}
                {queuedSpotlights.length > 0 && (
                  <div
                    dir="ltr"
                    role="group"
                    aria-label="سایر پلاک‌های شاخص گالری"
                    className="relative z-20 -mt-4 sm:-mt-5 flex items-end justify-center pt-1 pb-2"
                  >
                    {queuedSpotlights.map((item, qIdx) => {
                      const targetIndex = featuredFour.findIndex((p) => p.id === item.id);
                      const fanLayout =
                        qIdx === 0
                          ? '-rotate-[11deg] translate-y-1.5 z-[1]'
                          : qIdx === 1
                            ? 'rotate-0 -translate-y-0.5 z-[2]'
                            : 'rotate-[11deg] translate-y-1.5 z-[1]';
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            if (targetIndex >= 0) setCarouselIdx(targetIndex);
                          }}
                          title={`نمایش ${item.name}`}
                          aria-label={`نمایش ${item.name}`}
                          className={`group relative -ml-3 first:ml-0 sm:-ml-3.5 h-[60px] w-[52px] sm:h-[72px] sm:w-[62px] lg:h-[82px] lg:w-[72px] shrink-0 overflow-hidden rounded-[13px] sm:rounded-[16px] border-2 border-white/95 bg-[#E8ECF3] shadow-[0_10px_22px_rgba(30,41,59,0.2)] transition-all duration-300 ease-out hover:!z-30 hover:!rotate-0 hover:!-translate-y-2.5 hover:scale-105 dark:border-slate-700/85 dark:bg-slate-800 dark:shadow-[0_12px_26px_rgba(0,0,0,0.65)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${fanLayout}`}
                        >
                          <img
                            src={toWebpThumb(item.image)}
                            alt={item.name}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <span className="pointer-events-none absolute inset-x-1 bottom-1 rounded-full bg-black/70 px-1.5 py-0.5 text-[8px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 truncate">
                            {item.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Editorial Spotlight Info & Controls (Right in RTL) */}
              <div
                className={`order-2 lg:order-1 flex flex-col justify-center space-y-3 sm:space-y-4 text-right lg:col-span-6 transition-all duration-700 ${
                  activeSlide === 2
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-40 translate-y-4'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-medium text-[#7F8699] dark:text-slate-400">
                  <span dir="ltr" className="inline-block font-bold text-[#B23838] dark:text-[#DC5F5F] tabular-nums">
                    {spotlightProduct.code}
                  </span>
                  <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
                  <span>{spotlightProduct.purity}</span>
                  <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
                  <span>{spotlightProduct.goldColor}</span>
                  <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
                  <span className="tabular-nums">
                    {formatPersianNumber(spotlightProduct.weightGrams)} گرم
                  </span>
                </div>

                <h2 className="text-[clamp(1.45rem,3.6vw,2.6rem)] font-extrabold leading-[1.2] tracking-tight text-[#1D1F27] [text-wrap:balance] dark:text-slate-50">
                  {spotlightProduct.name}
                </h2>

                <p className="max-w-md text-xs sm:text-sm leading-6 text-[#64748B] dark:text-slate-300">
                  {spotlightProduct.description}
                </p>

                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="tabular-nums text-xl sm:text-2xl font-extrabold text-[#1D1F27] dark:text-slate-50">
                    {formatToman(spotlightProduct.priceToman)}
                  </span>
                  <span className="tabular-nums text-[11px] sm:text-xs font-medium text-[#7F8699] dark:text-slate-400">
                    ابعاد {spotlightProduct.dimensionsMm}، ضخامت {spotlightProduct.thicknessMm}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onQuickAdd(spotlightProduct)}
                    className="neu-red-btn inline-flex h-10 sm:h-11 items-center gap-2 rounded-full px-5 sm:px-6 text-xs font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>افزودن به سبد</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenProductDetail(spotlightProduct)}
                    className="neu-pill inline-flex h-10 sm:h-11 items-center gap-1.5 rounded-full px-4 sm:px-5 text-xs font-semibold text-[#1D1F27] hover:text-[#B23838] dark:text-slate-100 dark:hover:text-[#DC5F5F] transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
                  >
                    <span>مشاهده جزئیات</span>
                    <MinimalArrowLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(spotlightProduct.id)}
                    aria-pressed={isSpotlightWishlisted}
                    aria-label={
                      isSpotlightWishlisted
                        ? `حذف ${spotlightProduct.name} از علاقه‌مندی‌ها`
                        : `افزودن ${spotlightProduct.name} به علاقه‌مندی‌ها`
                    }
                    className={`neu-circle flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full transition-colors cursor-pointer ${
                      isSpotlightWishlisted
                        ? 'text-[#B23838]'
                        : 'text-slate-600 hover:text-[#B23838] dark:text-slate-300'
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${isSpotlightWishlisted ? 'fill-[#B23838]' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Carousel Stepper & Dots */}
                <div className="flex items-center gap-3.5 pt-1">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setCarouselIdx(
                          (prev) => (prev - 1 + featuredFour.length) % featuredFour.length
                        )
                      }
                      aria-label="پلاک قبلی"
                      className="neu-circle flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCarouselIdx((prev) => (prev + 1) % featuredFour.length)
                      }
                      aria-label="پلاک بعدی"
                      className="neu-circle flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {featuredFour.map((item, idx) => {
                      const active = idx === carouselIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCarouselIdx(idx)}
                          aria-label={`نمایش ${item.name}`}
                          aria-pressed={active}
                          className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                            active
                              ? 'w-5 bg-[#B23838] dark:bg-[#DC5F5F]'
                              : 'w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-400'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ================= SCREEN 4: Showcase FAQ Slide ================= */}
        <section
          ref={(el) => {
            slideRefs.current[3] = el;
          }}
          data-slide-index="3"
          className="relative min-h-full lg:h-full w-full shrink-0 snap-start snap-always flex items-center justify-center overflow-x-hidden lg:overflow-hidden px-4 pt-4 pb-16 sm:px-8 sm:py-6 sm:pl-16 lg:px-14 lg:pl-20"
        >
          <div
            className={`mx-auto flex w-full max-w-[980px] flex-col gap-4 sm:gap-5 transition-all duration-700 ${
              activeSlide === 3
                ? 'opacity-100 translate-y-0'
                : 'opacity-40 translate-y-4'
            }`}
          >
            {/* Header & Category Tabs */}
            <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-4 dark:border-slate-700/70 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-1 text-right">
                <p className="text-[11px] sm:text-xs font-bold text-[#B23838] dark:text-[#DC5F5F]">
                  شفافیت و راهنمای خرید
                </p>
                <h2 className="text-[clamp(1.35rem,3.2vw,2.15rem)] font-extrabold tracking-tight text-[#1D1F27] [text-wrap:balance] dark:text-slate-50">
                  سوالات متداول مشتریان گالری نیکه
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div
                  role="group"
                  aria-label="فیلتر سوالات متداول"
                  className="flex flex-wrap items-center gap-1 rounded-xl bg-[#E4E9F2]/90 p-1 dark:bg-[#1B202E]"
                >
                  {SHOWCASE_FAQ_CATEGORIES.map((cat) => {
                    const active = faqCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFaqCategory(cat.id)}
                        className={`rounded-lg px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white font-semibold text-[#1D1F27] shadow-xs dark:bg-[#282E40] dark:text-white'
                            : 'text-slate-600 hover:text-[#1D1F27] dark:text-slate-400 dark:hover:text-slate-200'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onOpenFaq}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B23838] transition-colors hover:text-[#922828] dark:text-[#DC5F5F] cursor-pointer whitespace-nowrap"
                >
                  <span>صفحه کامل سوالات</span>
                  <MinimalArrowLeft className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Compact Neumorphic FAQ Accordion List */}
            <div className="space-y-2.5 sm:space-y-3">
              {filteredFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="neu-card overflow-hidden rounded-2xl transition-shadow duration-200"
                  >
                    <button
                      id={`showcase-faq-btn-${item.id}`}
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`showcase-faq-panel-${item.id}`}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5 text-right cursor-pointer"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <span className="block text-[10px] sm:text-[11px] font-medium text-[#B23838] dark:text-[#DC5F5F]">
                          {item.categoryLabel}
                        </span>
                        <span className="block text-xs sm:text-sm font-bold text-[#1D1F27] dark:text-slate-100">
                          {item.question}
                        </span>
                      </div>
                      <span className="neu-circle flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-600 dark:text-slate-300">
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ease-out ${
                            isOpen ? 'rotate-180 text-[#B23838] dark:text-[#DC5F5F]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <div
                      id={`showcase-faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`showcase-faq-btn-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-slate-200/70 px-4 pt-2.5 pb-3.5 text-[11.5px] sm:text-xs leading-6 text-[#64748B] dark:border-slate-700/60 dark:text-slate-300 sm:px-5">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SCREEN 5: Showcase Closing CTA & Full Footer ================= */}
        <section
          ref={(el) => {
            slideRefs.current[4] = el;
          }}
          data-slide-index="4"
          className="relative min-h-full lg:h-full w-full shrink-0 snap-start snap-always flex items-center justify-center overflow-x-hidden lg:overflow-hidden px-4 pt-4 pb-16 sm:px-8 sm:py-6 sm:pl-16 lg:px-14 lg:pl-20"
        >
          <footer
            aria-label="فوتر گالری نیکه"
            className={`mx-auto flex w-full max-w-[1120px] flex-col justify-between gap-5 sm:gap-7 transition-all duration-700 ${
              activeSlide === 4
                ? 'opacity-100 translate-y-0'
                : 'opacity-40 translate-y-4'
            }`}
          >
            {/* Closing Editorial CTA Strip */}
            <div className="neu-card flex flex-col items-start justify-between gap-4 rounded-[26px] p-5 sm:p-7 md:flex-row md:items-center">
              <div className="space-y-1.5 text-right">
                <p className="text-[11px] font-bold text-[#B23838] dark:text-[#DC5F5F]">
                  گالری طلای ۱۸ عیار نیکه
                </p>
                <h2 className="text-[clamp(1.25rem,2.6vw,1.85rem)] font-extrabold tracking-tight text-[#1D1F27] [text-wrap:balance] dark:text-slate-50">
                  آماده انتخاب پلاک ماندگار خود هستید؟
                </h2>
                <p className="text-xs leading-5 text-[#64748B] dark:text-slate-300">
                  مشاوره تخصصی انتخاب وزن، پرداخت سطح و حکاکی لیزری مستقیم از کارگاه نیکه.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenCollection('all')}
                  className="neu-red-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
                >
                  <span>مشاهده مجموعه پلاک‌ها</span>
                  <MinimalArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="neu-pill rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium text-[#1D1F27] dark:text-slate-100 transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap"
                >
                  آشنایی با گالری
                </button>
              </div>
            </div>

            {/* 4-Column Footer Navigation & Atelier Details */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 text-right">
              {/* Brand, Address & Social Links */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B23838] text-white shadow-[0_6px_14px_rgba(178,56,56,0.28)]">
                    <svg viewBox="0 0 34 36" fill="none" className="h-3 w-3" aria-hidden="true">
                      <line x1="3" y1="3" x2="3" y2="33" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                      <polygon points="2.5,3 10.6,3 31.5,33 23.4,33" fill="currentColor" />
                      <line x1="31" y1="3" x2="31" y2="33" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div className="flex flex-col items-start leading-none">
                    <NiqehLogo className="h-3.5 w-auto text-[#1D1F27] dark:text-slate-100" />
                    <span className="mt-1 text-[10px] font-medium text-[#7F8699] dark:text-slate-400">
                      گالری تخصصی پلاک‌های تخت طلای ۱۸ عیار
                    </span>
                  </div>
                </div>

                <p className="max-w-sm text-xs leading-6 text-[#64748B] dark:text-slate-400">
                  کرمان، الغدیر، بلوار هوانیروز — شنبه تا پنج‌شنبه ۱۰:۳۰ تا ۱۹:۳۰
                </p>

                <div className="flex items-center gap-2.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => onQuickMessage('کانال تلگرام گالری: @niqeh_gold')}
                    aria-label="تلگرام NIQEH"
                    className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-[#229ED9] dark:text-slate-300 dark:hover:text-[#38B6F0] cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 -translate-x-[0.5px] fill-current" aria-hidden="true">
                      <path d="M21.94 4.66c.2-.9-.32-1.26-.96-1.02L2.64 10.72c-.86.34-.85.83-.15 1.05l4.7 1.47 10.9-6.88c.51-.31.98-.14.6.2L9.86 14.53l-.34 4.86c.5 0 .72-.23 1-.5l2.39-2.32 4.97 3.67c.91.5 1.56.24 1.79-.84L21.94 4.66z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickMessage('صفحه اینستاگرام: @niqeh.gold')}
                    aria-label="اینستاگرام NIQEH"
                    className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-[#E1306C] dark:text-slate-300 dark:hover:text-[#F0568C] cursor-pointer"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickMessage('مشاوره تلفنی کارگاه: ۰۲۱-۲۲۰۰۴۸۱۰')}
                    aria-label="تماس با کارگاه"
                    className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 cursor-pointer"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Plaque Categories */}
              <div className="lg:col-span-2 space-y-2.5">
                <h3 className="text-xs font-bold text-[#1D1F27] dark:text-slate-100">
                  دسته‌بندی پلاک‌ها
                </h3>
                <ul className="space-y-2 text-xs text-[#64748B] dark:text-slate-400">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenCollection('all')}
                      className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
                    >
                      همه مدل‌ها
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenCollection('rectangular')}
                      className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
                    >
                      مستطیل و باریک
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenCollection('medallion')}
                      className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
                    >
                      مدالیون و دایره
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenCollection('geometric')}
                      className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
                    >
                      هندسی و قاب‌دار
                    </button>
                  </li>
                </ul>
              </div>

              {/* Quick Links */}
              <div className="lg:col-span-2 space-y-2.5">
                <h3 className="text-xs font-bold text-[#1D1F27] dark:text-slate-100">
                  دسترسی سریع
                </h3>
                <ul className="space-y-2 text-xs text-[#64748B] dark:text-slate-400">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSlide(0)}
                      className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
                    >
                      ابتدای ویترین
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenAbout}
                      className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
                    >
                      آشنایی با گالری
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenFaq}
                      className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
                    >
                      سوالات متداول
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenWishlist}
                      className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
                    >
                      علاقه‌مندی‌ها
                    </button>
                  </li>
                </ul>
              </div>

              {/* Verified Promises & eNamad Seal */}
              <div className="lg:col-span-4 flex items-start justify-between gap-3">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold text-[#1D1F27] dark:text-slate-100">
                    تضمین‌های گالری نیکه
                  </h3>
                  <ul className="space-y-2 text-xs text-[#64748B] dark:text-slate-400">
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>عیار استاندارد ۷۵۰ با مهر کارگاه</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                      <span>حکاکی لیزری اختصاصی</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Truck className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                      <span>ارسال رایگان به سراسر کشور</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Award className="h-3.5 w-3.5 shrink-0 text-[#B23838] dark:text-[#DC5F5F]" aria-hidden="true" />
                      <span>فاکتور رسمی مهر و امضاشده</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onQuickMessage('نماد اعتماد الکترونیکی دو ستاره گالری نیکه — تاییدشده در مرکز توسعه تجارت الکترونیکی')
                  }
                  aria-label="نماد اعتماد الکترونیکی (اینماد)"
                  title="نماد اعتماد الکترونیکی گالری نیکه"
                  className="neu-card shrink-0 rounded-2xl p-1.5 transition-transform hover:-translate-y-0.5 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#B23838] cursor-pointer"
                >
                  <div className="overflow-hidden rounded-xl bg-white p-1 ring-1 ring-slate-200/80">
                    <img
                      src="/assets/enamad-seal.svg"
                      alt="نماد اعتماد الکترونیکی (اینماد)"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-24 w-20 object-contain sm:h-28 sm:w-[92px]"
                    />
                  </div>
                </button>
              </div>
            </div>

            {/* Bottom Copyright Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-[11px] text-[#7F8699] dark:border-slate-700/60 dark:text-slate-400">
              <span>© ۱۴۰۵ NIQEH GALLERY — گالری نیکه. تمامی حقوق محفوظ است.</span>
              <button
                type="button"
                onClick={() => scrollToSlide(0)}
                aria-label="بازگشت به بالای ویترین"
                title="بازگشت به بالای ویترین"
                className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-[#1D1F27] transition-all duration-200 hover:scale-105 hover:text-[#B23838] dark:text-slate-200 dark:hover:text-[#DC5F5F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
              >
                <ChevronUp className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </footer>
        </section>
      </div>
    </div>
  );
}
