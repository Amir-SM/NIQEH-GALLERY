import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  GOLD_PLAQUE_PRODUCTS,
  formatPersianNumber,
  formatToman,
} from '../../data/products';
import { GoldPlaqueProduct } from '../../types/store';

interface NiqehCenterStageProps {
  spotlightProduct: GoldPlaqueProduct;
  isSpotlightWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectSpotlight: (product: GoldPlaqueProduct) => void;
  onStepSpotlight: (dir: 1 | -1) => void;
  onOpenProductDetail: (product: GoldPlaqueProduct) => void;
  onQuickAdd: (product: GoldPlaqueProduct) => void;
}

const FEATURED_FOUR = GOLD_PLAQUE_PRODUCTS.slice(0, 4);

export function NiqehCenterStage({
  spotlightProduct,
  isSpotlightWishlisted,
  onToggleWishlist,
  onSelectSpotlight,
  onStepSpotlight,
  onOpenProductDetail,
  onQuickAdd,
}: NiqehCenterStageProps) {
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  const featuredIdx = FEATURED_FOUR.findIndex(
    (p) => p.id === spotlightProduct.id
  );
  const activeDotIdx = featuredIdx >= 0 ? featuredIdx : 0;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCarouselPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      const nextIdx = (activeDotIdx + 1) % FEATURED_FOUR.length;
      onSelectSpotlight(FEATURED_FOUR[nextIdx]);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [activeDotIdx, isCarouselPaused, onSelectSpotlight]);

  const arcRadius = 148;
  const arcCircumference = 2 * Math.PI * arcRadius;
  const arcRatio = 0.25 + activeDotIdx * 0.14;
  const arcOffset = arcCircumference * (1 - arcRatio);

  const queuedSpotlights =
    featuredIdx >= 0
      ? [1, 2, 3].map(
          (offset) => FEATURED_FOUR[(featuredIdx + offset) % FEATURED_FOUR.length]
        )
      : GOLD_PLAQUE_PRODUCTS.filter((p) => p.id !== spotlightProduct.id).slice(0, 3);

  return (
    <div
      className="flex min-w-0 flex-1 flex-col justify-center lg:min-h-0"
      onMouseEnter={() => setIsCarouselPaused(true)}
      onMouseLeave={() => setIsCarouselPaused(false)}
    >
      {/* Pure Minimal Spotlight Hero Stage */}
      <div className="grid grid-cols-1 items-center gap-8 py-4 lg:grid-cols-12 lg:gap-10">
        {/* Editorial Info & Actions */}
        <div className="flex flex-col justify-center space-y-5 text-right lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#7F8699] dark:text-slate-400">
            <span dir="ltr" className="inline-block font-semibold text-[#B23838] tabular-nums">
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

          <h1 className="text-3xl font-extrabold leading-[1.18] tracking-tight text-[#1D1F27] [text-wrap:balance] sm:text-4xl xl:text-[42px] dark:text-slate-100">
            {spotlightProduct.name}
          </h1>

          <p className="max-w-md text-xs leading-relaxed text-[#6E7587] sm:text-sm dark:text-slate-400">
            {spotlightProduct.description}
          </p>

          {/* Price & Dimensions Strip */}
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 pt-1">
            <span className="tabular-nums text-2xl font-extrabold text-[#1D1F27] sm:text-[26px] dark:text-slate-100">
              {formatToman(spotlightProduct.priceToman)}
            </span>
            <span className="tabular-nums text-xs font-medium text-[#7F8699] dark:text-slate-400">
              ابعاد {spotlightProduct.dimensionsMm} · ضخامت {spotlightProduct.thicknessMm}
            </span>
          </div>

          {/* Primary Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              type="button"
              onClick={() => onQuickAdd(spotlightProduct)}
              className="neu-red-btn h-11 rounded-full px-6 text-xs font-semibold text-white transition-transform duration-150 hover:scale-[1.02] cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>افزودن به سبد</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenProductDetail(spotlightProduct)}
              className="neu-pill h-11 rounded-full px-5 text-xs font-semibold text-[#1D1F27] hover:bg-transparent hover:text-[#B23838] dark:text-slate-200 dark:hover:text-[#B23838] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>مشاهده جزئیات</span>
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
                className={`neu-circle flex h-11 w-11 items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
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

          {/* Stepper & Pagination Dots */}
          <div className="flex items-center gap-3.5 pt-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onStepSpotlight(-1)}
                aria-label="پلاک قبلی"
                className="neu-circle flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onStepSpotlight(1)}
                aria-label="پلاک بعدی"
                className="neu-circle flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {FEATURED_FOUR.map((product) => {
                const active = spotlightProduct.id === product.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    aria-label={`نمایش ${product.name}`}
                    aria-pressed={active}
                    onClick={() => onSelectSpotlight(product)}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      active
                        ? 'w-5 bg-[#B23838]'
                        : 'w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* 4-Product Circular Auto-Carousel Showcase */}
        <div className="relative flex w-full max-w-full items-center justify-center py-2 lg:col-span-6">
          <svg
            viewBox="0 0 320 320"
            className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[312px] sm:w-[312px] xl:h-[342px] xl:w-[342px] -rotate-45"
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
            />
          </svg>

          <div className="neu-ring-frame relative flex h-[222px] w-[222px] items-center justify-center rounded-full p-2.5 sm:h-[278px] sm:w-[278px] sm:p-3 xl:h-[306px] xl:w-[306px]">
            <button
              type="button"
              onClick={() => onOpenProductDetail(spotlightProduct)}
              aria-label={`جزئیات ${spotlightProduct.name}`}
              className="h-full w-full overflow-hidden rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B23838]"
            >
              <img
                key={spotlightProduct.id}
                src={spotlightProduct.image}
                alt={spotlightProduct.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105 animate-in fade-in-0 zoom-in-95"
              />
            </button>

            {/* Queued Product 1 */}
            {queuedSpotlights[0] && (
              <Tooltip>
                <TooltipTrigger
                  onClick={() => onSelectSpotlight(queuedSpotlights[0])}
                  aria-label={`نمایش ${queuedSpotlights[0].name}`}
                  className="neu-circle absolute -right-2 top-6 h-11 w-11 overflow-hidden rounded-full p-1 ring-1 ring-white/50 transition-transform duration-200 hover:scale-110 dark:ring-slate-700/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
                >
                  <img
                    src={queuedSpotlights[0].image}
                    alt={queuedSpotlights[0].name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-full object-cover"
                  />
                </TooltipTrigger>
                <TooltipContent side="right">{queuedSpotlights[0].name}</TooltipContent>
              </Tooltip>
            )}

            {/* Queued Product 2 */}
            {queuedSpotlights[1] && (
              <Tooltip>
                <TooltipTrigger
                  onClick={() => onSelectSpotlight(queuedSpotlights[1])}
                  aria-label={`نمایش ${queuedSpotlights[1].name}`}
                  className="neu-circle absolute -right-3 bottom-7 h-11 w-11 overflow-hidden rounded-full p-1 ring-1 ring-white/50 transition-transform duration-200 hover:scale-110 dark:ring-slate-700/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
                >
                  <img
                    src={queuedSpotlights[1].image}
                    alt={queuedSpotlights[1].name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-full object-cover"
                  />
                </TooltipTrigger>
                <TooltipContent side="right">{queuedSpotlights[1].name}</TooltipContent>
              </Tooltip>
            )}

            {/* Queued Product 3 */}
            {queuedSpotlights[2] && (
              <Tooltip>
                <TooltipTrigger
                  onClick={() => onSelectSpotlight(queuedSpotlights[2])}
                  aria-label={`نمایش ${queuedSpotlights[2].name}`}
                  className="neu-circle absolute -bottom-3 left-7 h-11 w-11 overflow-hidden rounded-full p-1 ring-1 ring-white/50 transition-transform duration-200 hover:scale-110 dark:ring-slate-700/70 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
                >
                  <img
                    src={queuedSpotlights[2].image}
                    alt={queuedSpotlights[2].name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-full object-cover"
                  />
                </TooltipTrigger>
                <TooltipContent side="bottom">{queuedSpotlights[2].name}</TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
