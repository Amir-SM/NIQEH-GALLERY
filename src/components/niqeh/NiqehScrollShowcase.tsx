import {
  ArrowDown,
  Gem,
  Heart,
  Layers,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import { RefObject, useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  FINISH_OPTIONS,
  GOLD_PLAQUE_PRODUCTS,
  formatPersianNumber,
  formatToman,
} from '../../data/products';
import { FinishOption, GoldPlaqueProduct } from '../../types/store';
import { NiqehCatalogQueue } from './NiqehCatalogQueue';
import { NiqehScrollScene } from './three/NiqehScrollScene';

interface NiqehScrollShowcaseProps {
  scrollContainerRef: RefObject<HTMLElement | null>;
  spotlightProduct: GoldPlaqueProduct;
  isSpotlightWishlisted: boolean;
  isDarkMode: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectSpotlight: (product: GoldPlaqueProduct) => void;
  onOpenProductDetail: (product: GoldPlaqueProduct) => void;
  onQuickAdd: (product: GoldPlaqueProduct, finish?: FinishOption) => void;
  onOpenCollection: () => void;
}

const FEATURED_FOUR = GOLD_PLAQUE_PRODUCTS.slice(0, 4);

const CHAPTERS = [
  {
    id: 'chapter-hero',
    num: '۰۱',
    label: 'ویترین کلکسیون',
    targetRatio: 0,
  },
  {
    id: 'chapter-anatomy',
    num: '۰۲',
    label: 'کالیبراسیون و ساختار',
    targetRatio: 0.36,
  },
  {
    id: 'chapter-craft',
    num: '۰۳',
    label: 'پرداخت سطح و مهر ۷۵۰',
    targetRatio: 0.66,
  },
  {
    id: 'chapter-order',
    num: '۰۴',
    label: 'انتخاب و سفارش',
    targetRatio: 0.96,
  },
];

const SHORT_NAMES: Record<string, string> = {
  'plaque-alborz-bar': 'البرز',
  'plaque-sol-disc': 'آفتاب',
  'plaque-sahel-oval': 'ساحل',
  'plaque-khesht-square': 'خشت',
};

export function NiqehScrollShowcase({
  scrollContainerRef,
  spotlightProduct,
  isSpotlightWishlisted,
  isDarkMode,
  onToggleWishlist,
  onSelectSpotlight,
  onOpenProductDetail,
  onQuickAdd,
  onOpenCollection,
}: NiqehScrollShowcaseProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFinish, setActiveFinish] = useState<FinishOption>(spotlightProduct.defaultFinish);
  const [resetSignal, setResetSignal] = useState(0);
  const [hasInteracted3D, setHasInteracted3D] = useState(false);

  // Sync default finish when switching spotlight product
  useEffect(() => {
    setActiveFinish(spotlightProduct.defaultFinish);
  }, [spotlightProduct.id, spotlightProduct.defaultFinish]);

  // Measure scroll progress inside main scrollContainerRef
  const measureScroll = useCallback(() => {
    const scroller = scrollContainerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    const maxScroll = Math.max(track.scrollHeight - scroller.clientHeight, 1);
    const ratio = Math.min(Math.max(scroller.scrollTop / maxScroll, 0), 1);
    setScrollProgress(ratio);
  }, [scrollContainerRef]);

  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    measureScroll();
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        measureScroll();
      });
    };

    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureScroll);
    };
  }, [scrollContainerRef, measureScroll]);

  const scrollToChapter = (ratio: number) => {
    const scroller = scrollContainerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    const maxScroll = Math.max(track.scrollHeight - scroller.clientHeight, 0);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({
      top: maxScroll * ratio,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeChapterIdx =
    scrollProgress < 0.22
      ? 0
      : scrollProgress < 0.52
        ? 1
        : scrollProgress < 0.78
          ? 2
          : 3;

  const currentChapter = CHAPTERS[activeChapterIdx];

  return (
    <div ref={trackRef} className="relative mx-auto w-full max-w-[1400px]">
      {/* Sticky 3D WebGL Stage */}
      <div className="sticky top-0 z-10 h-[42svh] min-h-[260px] max-h-[360px] w-full overflow-hidden rounded-[24px] border border-white/75 bg-[#ECEFF6] shadow-[0_14px_34px_rgba(166,177,198,0.22)] lg:h-[calc(100svh-84px)] lg:max-h-none lg:rounded-[30px] dark:border-slate-700/50 dark:bg-[#141824] dark:shadow-[0_16px_40px_rgba(0,0,0,0.48)]">
        <NiqehScrollScene
          productId={spotlightProduct.id}
          productCode={spotlightProduct.code}
          finish={activeFinish}
          isDarkMode={isDarkMode}
          scrollProgress={scrollProgress}
          resetSignal={resetSignal}
          onUserInteract={() => setHasInteracted3D(true)}
        />

        {/* Top-Left Minimal 3D HUD Badge + Reset Camera */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-4">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/75 bg-[#F7F9FC]/92 px-3 py-1.5 text-[11px] font-medium text-[#1D1F27] shadow-xs dark:border-slate-700/60 dark:bg-[#1B202E]/92 dark:text-slate-200">
            <span className="tabular-nums font-bold text-[#B23838] dark:text-[#DC5F5F]">
              {currentChapter.num}
            </span>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span>{currentChapter.label}</span>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            {!hasInteracted3D && (
              <span className="hidden sm:inline-flex items-center rounded-full border border-white/70 bg-[#F7F9FC]/90 px-2.5 py-1 text-[10px] font-medium text-slate-600 dark:border-slate-700/60 dark:bg-[#1B202E]/90 dark:text-slate-300">
                چرخش آزاد با درگ روی پلاک
              </span>
            )}
            <Tooltip>
              <TooltipTrigger
                onClick={() => setResetSignal((prev) => prev + 1)}
                aria-label="بازگردانی زاویه سه‌بعدی"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/75 bg-[#F7F9FC]/92 text-slate-600 shadow-xs transition-colors hover:text-[#B23838] dark:border-slate-700/60 dark:bg-[#1B202E]/92 dark:text-slate-300 dark:hover:text-[#DC5F5F] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent side="bottom">بازنشانی زاویه</TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Desktop Left-Side Vertical Chapter Navigation Rail */}
        <div
          aria-label="مسیر اسکرول سه‌بعدی"
          className="pointer-events-auto absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-white/75 bg-[#F7F9FC]/90 px-1.5 py-2.5 shadow-xs lg:flex dark:border-slate-700/60 dark:bg-[#1B202E]/90"
        >
          {CHAPTERS.map((chap, idx) => {
            const active = activeChapterIdx === idx;
            return (
              <Tooltip key={chap.id}>
                <TooltipTrigger
                  onClick={() => scrollToChapter(chap.targetRatio)}
                  aria-label={`${chap.num} ${chap.label}`}
                  aria-current={active ? 'step' : undefined}
                  className={`flex h-6 w-6 items-center justify-center rounded-full tabular-nums text-[10px] font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#B23838] text-white shadow-xs'
                      : 'text-slate-500 hover:text-[#B23838] dark:text-slate-400 dark:hover:text-[#DC5F5F]'
                  }`}
                >
                  {chap.num}
                </TooltipTrigger>
                <TooltipContent side="right">{chap.label}</TooltipContent>
              </Tooltip>
            );
          })}
        </div>

        {/* Bottom 3D Interactive Dock (Model & Finish Live Controls) */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex justify-center lg:justify-end lg:pl-16 lg:pr-5 sm:bottom-4">
          <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/80 bg-[#F7F9FC]/94 px-2 py-1.5 shadow-sm sm:rounded-full sm:px-3 dark:border-slate-700/60 dark:bg-[#1B202E]/94">
            {/* 4 Model Quick Switchers */}
            <div className="flex items-center gap-1" role="group" aria-label="انتخاب مدل پلاک سه‌بعدی">
              {FEATURED_FOUR.map((product) => {
                const isSelected = spotlightProduct.id === product.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onSelectSpotlight(product)}
                    aria-pressed={isSelected}
                    className={`rounded-full px-2.5 py-1 text-[11px] transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#B23838] font-bold text-white shadow-xs'
                        : 'font-medium text-slate-600 hover:text-[#1D1F27] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {SHORT_NAMES[product.id] ?? product.name}
                  </button>
                );
              })}
            </div>

            <span className="hidden h-4 w-px bg-slate-300/80 sm:inline-block dark:bg-slate-700" aria-hidden="true" />

            {/* 3 Live PBR Finish Switchers (Desktop inline; compact on mobile) */}
            <div className="hidden sm:flex items-center gap-1" role="group" aria-label="پرداخت سطح پلاک">
              {FINISH_OPTIONS.map((fin) => {
                const isSelected = activeFinish === fin;
                return (
                  <button
                    key={fin}
                    type="button"
                    onClick={() => setActiveFinish(fin)}
                    aria-pressed={isSelected}
                    className={`rounded-full px-2.5 py-1 text-[10px] transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-amber-500/18 font-bold text-amber-800 ring-1 ring-amber-500/45 dark:bg-amber-400/20 dark:text-amber-200'
                        : 'font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {fin}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Driven Editorial Chapters Track */}
      <div className="relative z-20 mt-4 space-y-5 pb-10 lg:pointer-events-none lg:-mt-[calc(100svh-84px)] lg:space-y-0 lg:px-7 lg:pb-12">
        {/* CHAPTER 1: Hero Reveal & Instant Purchase */}
        <section
          aria-labelledby="chapter-1-heading"
          className="flex flex-col justify-center lg:min-h-[calc(100svh-84px)] lg:py-8"
        >
          <div className="pointer-events-auto w-full rounded-[26px] border border-white/80 bg-[#F7F9FC]/94 p-5 shadow-[0_12px_32px_rgba(166,177,198,0.22)] sm:p-7 lg:w-[430px] xl:w-[465px] dark:border-slate-700/60 dark:bg-[#191E2B]/94 dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#7F8699] dark:text-slate-400">
              <span dir="ltr" className="inline-block font-bold text-[#B23838] dark:text-[#DC5F5F] tabular-nums">
                {spotlightProduct.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{spotlightProduct.purity}</span>
              <span aria-hidden="true">·</span>
              <span>{spotlightProduct.goldColor}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {formatPersianNumber(spotlightProduct.weightGrams)} گرم
              </span>
            </div>

            <h1
              id="chapter-1-heading"
              className="mt-3 text-2xl font-extrabold leading-[1.2] tracking-tight text-[#1D1F27] [text-wrap:balance] sm:text-3xl xl:text-[36px] dark:text-slate-100"
            >
              {spotlightProduct.name}
            </h1>

            <p className="mt-3 text-xs leading-relaxed text-[#6E7587] sm:text-sm dark:text-slate-400">
              {spotlightProduct.description}
            </p>

            {/* Mobile Finish Selector */}
            <div className="mt-4 flex flex-wrap gap-1.5 sm:hidden" role="group" aria-label="انتخاب پرداخت سطح">
              {FINISH_OPTIONS.map((fin) => {
                const active = activeFinish === fin;
                return (
                  <button
                    key={fin}
                    type="button"
                    onClick={() => setActiveFinish(fin)}
                    aria-pressed={active}
                    className={`rounded-full px-3 py-1 text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-amber-500/18 font-bold text-amber-800 ring-1 ring-amber-500/45 dark:bg-amber-400/20 dark:text-amber-200'
                        : 'bg-slate-200/70 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {fin}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="tabular-nums text-xl font-extrabold text-[#1D1F27] sm:text-2xl dark:text-slate-100">
                {formatToman(spotlightProduct.priceToman)}
              </span>
              <span className="tabular-nums text-[11px] font-medium text-[#7F8699] dark:text-slate-400">
                {activeFinish}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                onClick={() => onQuickAdd(spotlightProduct, activeFinish)}
                className="neu-red-btn h-10 rounded-full px-5 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.02] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>افزودن به سبد</span>
              </Button>

              <Button
                type="button"
                variant="ghost"
                onClick={() => onOpenProductDetail(spotlightProduct)}
                className="neu-pill h-10 rounded-full px-4 text-xs font-semibold text-[#1D1F27] hover:bg-transparent hover:text-[#B23838] dark:text-slate-200 dark:hover:text-[#DC5F5F] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>جزئیات محصول</span>
                <MinimalArrowLeft className="h-4 w-4" />
              </Button>

              <Tooltip>
                <TooltipTrigger
                  onClick={() => onToggleWishlist(spotlightProduct.id)}
                  aria-pressed={isSpotlightWishlisted}
                  aria-label={
                    isSpotlightWishlisted
                      ? `حذف ${spotlightProduct.name} از علاقه‌مندی‌ها`
                      : `افزودن ${spotlightProduct.name} به علاقه‌مندی‌ها`
                  }
                  className={`neu-circle flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
                    isSpotlightWishlisted
                      ? 'text-[#B23838]'
                      : 'text-slate-600 hover:text-[#B23838] dark:text-slate-300'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isSpotlightWishlisted ? 'fill-[#B23838]' : ''}`}
                    aria-hidden="true"
                  />
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  {isSpotlightWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                </TooltipContent>
              </Tooltip>
            </div>

            <button
              type="button"
              onClick={() => scrollToChapter(0.36)}
              className="mt-5 hidden lg:inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 transition-colors hover:text-[#B23838] dark:text-slate-400 dark:hover:text-[#DC5F5F] cursor-pointer"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>برای مشاهده کالبدشکافی سه‌بعدی اسکرول کنید</span>
            </button>
          </div>
        </section>

        {/* CHAPTER 2: Exploded Craft Anatomy */}
        <section
          aria-labelledby="chapter-2-heading"
          className="flex flex-col justify-center lg:min-h-[calc(100svh-84px)] lg:py-8"
        >
          <div className="pointer-events-auto w-full rounded-[26px] border border-white/80 bg-[#F7F9FC]/94 p-5 shadow-[0_12px_32px_rgba(166,177,198,0.22)] sm:p-7 lg:w-[430px] xl:w-[465px] dark:border-slate-700/60 dark:bg-[#191E2B]/94 dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>فصل ۰۲ · آناتومی و کالیبراسیون</span>
            </div>

            <h2
              id="chapter-2-heading"
              className="mt-2.5 text-xl font-extrabold leading-snug text-[#1D1F27] sm:text-2xl dark:text-slate-100"
            >
              ساختار تمام‌پُر با ضخامت یکنواخت
            </h2>

            <p className="mt-2.5 text-xs leading-relaxed text-[#6E7587] sm:text-sm dark:text-slate-400">
              تمامی پلاک‌های نیکه از ورق طلای نوردشده ۷۵۰ برش می‌خورند تا بدون حفره یا سبک‌سازی، وزن و ایستایی دقیق روی زنجیر داشته باشند.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl border border-slate-200/75 bg-white/85 px-2.5 py-3 dark:border-slate-700/60 dark:bg-[#131722]/85">
                <p className="text-[10px] text-slate-500 dark:text-slate-400">ضخامت بدنه</p>
                <p className="mt-1 tabular-nums text-xs font-extrabold text-[#1D1F27] dark:text-slate-100">
                  {spotlightProduct.thicknessMm}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/75 bg-white/85 px-2.5 py-3 dark:border-slate-700/60 dark:bg-[#131722]/85">
                <p className="text-[10px] text-slate-500 dark:text-slate-400">ابعاد دقیق</p>
                <p className="mt-1 tabular-nums text-xs font-extrabold text-[#1D1F27] dark:text-slate-100">
                  {spotlightProduct.dimensionsMm}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/75 bg-white/85 px-2.5 py-3 dark:border-slate-700/60 dark:bg-[#131722]/85">
                <p className="text-[10px] text-slate-500 dark:text-slate-400">وزن خالص</p>
                <p className="mt-1 tabular-nums text-xs font-extrabold text-[#1D1F27] dark:text-slate-100">
                  {formatPersianNumber(spotlightProduct.weightGrams)} گرم
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 3: Surface Finish & Reverse 750 Hallmark */}
        <section
          aria-labelledby="chapter-3-heading"
          className="flex flex-col justify-center lg:min-h-[calc(100svh-84px)] lg:py-8"
        >
          <div className="pointer-events-auto w-full rounded-[26px] border border-white/80 bg-[#F7F9FC]/94 p-5 shadow-[0_12px_32px_rgba(166,177,198,0.22)] sm:p-7 lg:w-[430px] xl:w-[465px] dark:border-slate-700/60 dark:bg-[#191E2B]/94 dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>فصل ۰۳ · پرداخت سطح و مهر ۷۵۰</span>
            </div>

            <h2
              id="chapter-3-heading"
              className="mt-2.5 text-xl font-extrabold leading-snug text-[#1D1F27] sm:text-2xl dark:text-slate-100"
            >
              بازتاب دلخواه، حکاکی استاندارد پشت پلاک
            </h2>

            <p className="mt-2.5 text-xs leading-relaxed text-[#6E7587] sm:text-sm dark:text-slate-400">
              پرداخت سطح را روی مدل سه‌بعدی امتحان کنید؛ از مات ابریشمی با لبه‌های پخ آینه‌ای تا تراش الماس‌تراش درخشان.
            </p>

            {/* Interactive Finish Cards */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {FINISH_OPTIONS.map((fin) => {
                const active = activeFinish === fin;
                return (
                  <button
                    key={fin}
                    type="button"
                    onClick={() => setActiveFinish(fin)}
                    aria-pressed={active}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs transition-all cursor-pointer ${
                      active
                        ? 'border-[#B23838]/60 bg-[#B23838]/10 font-bold text-[#B23838] dark:border-[#DC5F5F]/60 dark:bg-[#B23838]/20 dark:text-[#DC5F5F]'
                        : 'border-slate-200/80 bg-white/85 font-medium text-slate-600 hover:border-slate-300 dark:border-slate-700/60 dark:bg-[#131722]/85 dark:text-slate-300'
                    }`}
                  >
                    <Gem className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{fin}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/8 px-3.5 py-2.5 text-[11px] font-medium text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-500/12 dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>دارای مهر کارگاه NIQEH · ۷۵۰ و فاکتور رسمی قابل استعلام</span>
            </div>
          </div>
        </section>

        {/* CHAPTER 4: Bestsellers & Final CTA */}
        <section
          aria-labelledby="chapter-4-heading"
          className="flex flex-col justify-center lg:min-h-[calc(100svh-84px)] lg:py-8"
        >
          <div className="pointer-events-auto w-full space-y-4 lg:w-[430px] xl:w-[465px]">
            <div className="rounded-[26px] border border-white/80 bg-[#F7F9FC]/94 p-5 shadow-[0_12px_32px_rgba(166,177,198,0.22)] dark:border-slate-700/60 dark:bg-[#191E2B]/94 dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
              <h2
                id="chapter-4-heading"
                className="text-lg font-extrabold text-[#1D1F27] dark:text-slate-100"
              >
                آماده برای ثبت سفارش {spotlightProduct.name}
              </h2>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    پرداخت انتخابی: {activeFinish}
                  </p>
                  <p className="mt-0.5 tabular-nums text-lg font-extrabold text-[#1D1F27] dark:text-slate-100">
                    {formatToman(spotlightProduct.priceToman)}
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={() => onQuickAdd(spotlightProduct, activeFinish)}
                  className="neu-red-btn h-10 rounded-full px-5 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
                >
                  <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>سفارش سریع</span>
                </Button>
              </div>
            </div>

            <NiqehCatalogQueue
              products={GOLD_PLAQUE_PRODUCTS}
              onSelectProduct={onOpenProductDetail}
              onOpenCollection={onOpenCollection}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
