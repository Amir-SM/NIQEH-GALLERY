import {
  Heart,
  Instagram,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';
import { NiqehLogo } from '@/components/ui/niqeh-logo';
import {
  HERO_MODEL_PORTRAIT,
  NIQEH_CAMPAIGN_HERO_IMAGE,
  NIQEH_VELVET_CRAFT_IMAGE,
  formatPersianNumber,
  formatToman,
} from '../../data/products';
import {
  CartItem,
  FinishOption,
  GoldPlaqueProduct,
  PlaqueCategory,
} from '../../types/store';
import { BespokeCustomizerSection } from '../BespokeCustomizerSection';
import { GALLERY_NAV_ITEMS, NiqehNavTab } from './NiqehSidebar';

interface NiqehShowcaseViewProps {
  products: GoldPlaqueProduct[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: GoldPlaqueProduct) => void;
  onQuickAdd: (product: GoldPlaqueProduct) => void;
  onAddCustomPlaque: (item: CartItem) => void;
  onOpenCollection: (category?: PlaqueCategory) => void;
  onNavigateTab: (tab: NiqehNavTab) => void;
  onOpenWishlist: () => void;
  onQuickMessage: (msg: string) => void;
}

const CATEGORIES: { id: PlaqueCategory; label: string }[] = [
  { id: 'all', label: 'همه مدل‌ها' },
  { id: 'rectangular', label: 'مستطیل و باریک' },
  { id: 'medallion', label: 'مدالیون و دایره' },
  { id: 'geometric', label: 'هندسی و قاب‌دار' },
];

const FINISH_SPECS: Record<
  FinishOption,
  {
    subtitle: string;
    description: string;
    detail: string;
    swatchClass: string;
  }
> = {
  'مات ابریشمی': {
    subtitle: 'پرداخت خطی ریز و غیرمنعکس',
    description:
      'سطح طلا با برس‌های ظریف یکنواخت پرداخت می‌شود تا جلوه‌ای نرم، مدرن و مقاوم در برابر خط‌وخش روزمره ایجاد کند.',
    detail: 'محبوب‌ترین بافت برای استفاده روزمره و حکاکی خوانا',
    swatchClass:
      'bg-gradient-to-br from-[#EAD28E] via-[#D4AE54] to-[#E5C574]',
  },
  'آینه‌ای براق': {
    subtitle: 'صیقل کامل با انعکاس خالص نور',
    description:
      'سطح کاملاً تخت در چند مرحله پولیش می‌شود تا درخشش کلاسیک طلای زرد ۱۸ عیار در هر زاویه دیده شود.',
    detail: 'ایده‌آل برای مدالیون‌های گرد، بیضی و استایل رسمی',
    swatchClass:
      'bg-gradient-to-br from-[#FBF0C7] via-[#E4BC58] to-[#FFF6D6]',
  },
  'لبه الماس‌تراش': {
    subtitle: 'پخ دقیق ۴۵ درجه در حاشیه پلاک',
    description:
      'در حالی که سطح میانی مات یا صیقلی می‌ماند، لبه‌ها با الماس تراش می‌خورند تا قاب نوری ظریفی دور پلاک شکل بگیرد.',
    detail: 'جلوهٔ معماری و تفکیک هندسی لبه‌ها در نور محیط',
    swatchClass:
      'bg-gradient-to-br from-[#F2DA93] via-[#C99B37] to-[#F7E5AE]',
  },
};

export function NiqehShowcaseView({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onAddCustomPlaque,
  onOpenCollection,
  onNavigateTab,
  onOpenWishlist,
  onQuickMessage,
}: NiqehShowcaseViewProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<PlaqueCategory>('all');
  const [activeFinish, setActiveFinish] =
    useState<FinishOption>('مات ابریشمی');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const signatureProduct = products[0];
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter((item) => item.category === selectedCategory);
  }, [products, selectedCategory]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const finishSpec = FINISH_SPECS[activeFinish];

  return (
    <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-12 pb-6 sm:gap-16 lg:gap-20">
      {/* 1. Editorial Hero Showcase */}
      <section
        aria-label="معرفی گالری نیکه"
        className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
      >
        {/* Start Column: Editorial Typography & Direct Actions */}
        <div className="flex flex-col justify-between gap-8 rounded-[28px] border border-slate-200/80 bg-white/85 p-6 shadow-xs backdrop-blur-xs dark:border-slate-700/60 dark:bg-[#1D212F]/90 sm:p-8 lg:col-span-5 lg:p-10">
          <div className="space-y-5">
            <p className="text-xs font-semibold text-[#B23838] dark:text-[#DC5F5F]">
              گالری طلای ۱۸ عیار نیکه · کالکشن ۱۴۰۵
            </p>

            <h1 className="text-2xl font-bold leading-[1.35] tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl lg:text-[2.15rem] [text-wrap:balance]">
              هندسهٔ خالص طلا، طراحی‌شده برای ماندگاری
            </h1>

            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
              پلاک‌های تخت دست‌ساز از شمش استاندارد ۷۵۰ با پرداخت مات ابریشمی،
              آینه‌ای براق یا لبه الماس‌تراش؛ قابل سفارش با حکاکی لیزری اختصاصی
              و فاکتور رسمی کارگاه.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                type="button"
                onClick={() => scrollToSection('showcase-collection')}
                className="h-11 rounded-full bg-[#B23838] px-6 text-xs font-semibold text-white shadow-sm hover:bg-[#922828] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>مشاهده مجموعه پلاک‌ها</span>
                <MinimalArrowLeft className="h-3.5 w-3.5" />
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => scrollToSection('bespoke')}
                className="h-11 rounded-full border-slate-300/90 bg-white px-5 text-xs font-semibold text-slate-800 hover:border-[#B23838]/50 hover:bg-slate-50 hover:text-[#B23838] dark:border-slate-700 dark:bg-[#252A3B] dark:text-slate-100 dark:hover:border-[#DC5F5F]/50 dark:hover:text-[#DC5F5F] whitespace-nowrap shrink-0 cursor-pointer"
              >
                طراحی و حکاکی اختصاصی
              </Button>
            </div>
          </div>

          {/* Unboxed Trust Metadata (Semantic Icon Colors, Zero Pills) */}
          <div className="grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-5 text-xs text-slate-600 dark:border-slate-700/60 dark:text-slate-300 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>عیار استاندارد ۷۵۰</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck
                className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400"
                aria-hidden="true"
              />
              <span>ارسال بیمه‌شده سراسری</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles
                className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
              <span>حکاکی لیزری اختصاصی</span>
            </div>
          </div>
        </div>

        {/* End Column: Campaign Photography + Signature Spotlight Bar */}
        <div className="flex flex-col overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-xs dark:border-slate-700/60 dark:bg-[#1D212F] lg:col-span-7">
          <div className="relative flex-1 min-h-[240px] sm:min-h-[340px] overflow-hidden bg-[#EAE5DD] dark:bg-[#141721]">
            {failedImages['campaign-hero'] ? (
              <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#ECE6DC] to-[#DFD6C7] p-8 text-center dark:from-[#212533] dark:to-[#161923]">
                <NiqehLogo className="h-5 w-auto text-[#1D1F27] dark:text-slate-100" />
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                  پلاک‌های تخت دست‌ساز ۱۸ عیار
                </p>
              </div>
            ) : (
              <img
                src={NIQEH_CAMPAIGN_HERO_IMAGE}
                alt="پلاک تخت مستطیلی طلای ۱۸ عیار نیکه روی سنگ تراورتن"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, 'campaign-hero': true }))
                }
                className="h-full w-full object-cover"
              />
            )}
          </div>

          {signatureProduct && (
            <div className="flex flex-col justify-between gap-3 border-t border-slate-200/80 bg-slate-50/80 px-5 py-4 dark:border-slate-700/60 dark:bg-[#171B26]/90 sm:flex-row sm:items-center sm:px-7">
              <div className="min-w-0 space-y-0.5">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span>پلاک شاخص ویترین</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">{signatureProduct.code}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">
                    {formatPersianNumber(signatureProduct.weightGrams)} گرم
                  </span>
                </p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {signatureProduct.name}
                  </span>
                  <span className="tabular-nums text-xs font-bold text-[#B23838] dark:text-[#DC5F5F]">
                    {formatToman(signatureProduct.priceToman)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onSelectProduct(signatureProduct)}
                  className="h-9 rounded-full border-slate-200 bg-white px-4 text-xs font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#23283A] dark:text-slate-100 dark:hover:bg-[#2B3146] whitespace-nowrap cursor-pointer"
                >
                  <span>بررسی مدل</span>
                  <MinimalArrowLeft className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onQuickAdd(signatureProduct)}
                  className="h-9 gap-1.5 rounded-full bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-[#B23838] dark:bg-[#B23838] dark:hover:bg-[#922828] whitespace-nowrap cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>افزودن</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Curated 18K Plaque Collection Grid */}
      <section id="showcase-collection" className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-700/70 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#B23838] dark:text-[#DC5F5F]">
              منتخب کلکسیون ۱۸ عیار
            </p>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl [text-wrap:balance]">
              پلاک‌های تخت، متناسب با استایل روزمره و رسمی
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="فیلتر دسته‌بندی پلاک‌ها"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#E4E9F2]/90 p-1 dark:bg-[#1B1F2B]"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <Button
                    key={cat.id}
                    type="button"
                    variant={active ? 'secondary' : 'ghost'}
                    size="sm"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`h-7 rounded-lg px-3 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs hover:bg-white dark:bg-[#282E40] dark:text-white dark:hover:bg-[#282E40]'
                        : 'text-slate-600 hover:bg-transparent hover:text-slate-900 dark:text-slate-400 dark:hover:bg-transparent dark:hover:text-slate-200'
                    }`}
                  >
                    {cat.label}
                  </Button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenCollection(selectedCategory)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B23838] transition-colors hover:text-[#922828] dark:text-[#DC5F5F] dark:hover:text-white whitespace-nowrap cursor-pointer"
            >
              <span>جستجو در کاتالوگ</span>
              <MinimalArrowLeft className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredProducts.map((product) => {
            const imgFailed = failedImages[product.id];
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <Card
                key={product.id}
                className="group flex flex-col justify-between gap-0 overflow-hidden rounded-[26px] border border-slate-200/80 bg-white p-0 ring-0 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700/60 dark:bg-[#1D212F]"
              >
                <div className="flex flex-1 flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8EEF2] dark:bg-[#141721]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`مشاهده جزئیات ${product.name}`}
                      className="block h-full w-full text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B23838]"
                    >
                      {imgFailed ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#DCE5EC] to-[#EEF3F6] p-6 text-slate-500 dark:from-[#202534] dark:to-[#171A24] dark:text-slate-400">
                          <span className="font-niqeh-display text-lg tracking-widest text-slate-700 dark:text-slate-200">
                            {product.code}
                          </span>
                          <span className="mt-1 text-xs">{product.name}</span>
                        </div>
                      ) : (
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [product.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-pressed={isWishlisted}
                      aria-label={
                        isWishlisted
                          ? `حذف ${product.name} از علاقه‌مندی‌ها`
                          : `افزودن ${product.name} به علاقه‌مندی‌ها`
                      }
                      className={`absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-xs transition-all duration-150 hover:scale-105 dark:bg-[#191D29]/90 cursor-pointer ${
                        isWishlisted
                          ? 'text-[#B23838]'
                          : 'text-slate-600 hover:text-[#B23838] dark:text-slate-300'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isWishlisted ? 'fill-[#B23838]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <CardContent className="flex-1 px-5 pt-5 pb-4 sm:px-6">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="tabular-nums font-medium text-[#B23838] dark:text-[#DC5F5F]">
                        {product.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{product.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {formatPersianNumber(product.weightGrams)} گرم
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{product.availability}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-2 block text-right text-base font-bold text-slate-900 transition-colors hover:text-[#B23838] dark:text-slate-100 cursor-pointer"
                    >
                      {product.name}
                    </button>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {product.description}
                    </p>
                  </CardContent>
                </div>

                <CardFooter className="flex items-center justify-between gap-3 rounded-none border-t border-slate-100 bg-slate-50/60 p-5 dark:border-slate-700/60 dark:bg-[#171B26]/70 sm:px-6 sm:py-5">
                  <div className="min-w-0">
                    <span className="block text-[10px] font-medium text-slate-400 dark:text-slate-500">
                      قیمت نقدی ۱۸ عیار
                    </span>
                    <span className="mt-0.5 block tabular-nums text-[15px] font-extrabold text-slate-900 dark:text-slate-100">
                      {formatToman(product.priceToman)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => onSelectProduct(product)}
                      className="h-9 rounded-full border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#222738] dark:text-slate-200 dark:hover:bg-[#2B3146] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>جزئیات</span>
                      <MinimalArrowLeft className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => onQuickAdd(product)}
                      className="h-9 gap-1.5 rounded-full bg-slate-900 px-4 text-xs font-semibold text-white shadow-xs hover:bg-[#B23838] dark:bg-[#B23838] dark:hover:bg-[#922828] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>افزودن</span>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. Atelier Finishes Showcase + Interactive Bespoke Plaque Builder */}
      <section aria-label="کارگاه ساخت و سفارش اختصاصی" className="space-y-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Velvet & Calipers Atelier Image */}
          <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#E8E2DA] shadow-xs dark:border-slate-700/60 dark:bg-[#141721] lg:col-span-6">
            {failedImages['velvet-craft'] ? (
              <div className="flex h-full min-h-[260px] items-center justify-center p-8 text-xs text-slate-500">
                کارگاه ساخت و پرداخت طلای ۱۸ عیار نیکه
              </div>
            ) : (
              <img
                src={NIQEH_VELVET_CRAFT_IMAGE}
                alt="پلاک‌های طلای ۱۸ عیار روی سینی مخمل زرشکی در کنار ابزار زرگری"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, 'velvet-craft': true }))
                }
                className="aspect-[4/3] h-full w-full object-cover"
              />
            )}
          </div>

          {/* Interactive Surface Finish Selector + Scale Portrait */}
          <div className="flex flex-col justify-between gap-6 rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-700/60 dark:bg-[#1D212F] sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#B23838] dark:text-[#DC5F5F]">
                استاندارد ساخت کارگاه نیکه
              </p>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl [text-wrap:balance]">
                سه نوع پرداخت تخصصی سطح طلای ۱۸ عیار
              </h2>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                هر پلاک از ورق نوردشده با ضخامت کالیبره‌شده بین ۱.۱ تا ۱.۶
                میلی‌متر برش می‌خورد و بسته به سلیقه شما یکی از سه پرداخت زیر
                روی آن اجرا می‌شود.
              </p>

              {/* Finish Switcher */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {(Object.keys(FINISH_SPECS) as FinishOption[]).map((opt) => {
                  const active = activeFinish === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveFinish(opt)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#B23838] bg-[#B23838]/8 font-semibold text-[#B23838] dark:border-[#DC5F5F] dark:bg-[#B23838]/20 dark:text-[#F1A0A0]'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#171A25] dark:text-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Active Finish Details */}
              <div className="flex items-start gap-4 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-700/60 dark:bg-[#161A25]">
                <div
                  aria-hidden="true"
                  className={`h-12 w-12 shrink-0 rounded-xl shadow-xs ring-1 ring-black/5 ${finishSpec.swatchClass}`}
                />
                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {activeFinish} — {finishSpec.subtitle}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {finishSpec.description}
                  </p>
                  <p className="text-[11px] font-medium text-[#B23838] dark:text-[#DC5F5F]">
                    {finishSpec.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Scale Reference */}
            <div className="flex items-center gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-700/60">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#EAE5DD] dark:bg-[#141721]">
                {!failedImages['model-portrait'] && (
                  <img
                    src={HERO_MODEL_PORTRAIT}
                    alt="نمای تناسب پلاک طلای ۱۸ عیار روی گردن"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        'model-portrait': true,
                      }))
                    }
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  تناسب مینیمال روی گردن
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  طراحی‌شده برای استفاده تکی یا لایه‌گذاری همراه با زنجیرهای ۴۰
                  و ۴۵ سانتی‌متری.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Bespoke Plaque Builder */}
        <BespokeCustomizerSection
          embedded
          onAddCustomPlaque={onAddCustomPlaque}
        />
      </section>

      {/* 4. Minimal Brand Commitments & Editorial Footer */}
      <section aria-label="تعهدات و ارتباط با گالری" className="space-y-10 pt-2">
        <div className="grid grid-cols-1 gap-6 border-t border-slate-200/80 pt-8 dark:border-slate-700/70 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                ضمانت عیار استاندارد ۷۵۰
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                تمام قطعات با مهر رسمی کارگاه و فاکتور معتبر وزن و عیار عرضه
                می‌شوند.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Sparkles
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                حکاکی لیزری با دقت میکرونی
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                ثبت تاریخ، نام یا مختصات دلخواه با ماندگاری همیشگی روی سطح طلا.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck
              className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                ارسال بیمه‌شده در بسته‌بندی مخملی
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                تحویل اکسپرس در تهران و ارسال پستی بیمه‌شده به سراسر کشور.
              </p>
            </div>
          </div>
        </div>

        <footer className="flex flex-col items-start justify-between gap-6 border-t border-slate-200/80 pt-7 dark:border-slate-700/70 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <NiqehLogo className="h-3.5 w-auto text-[#1D1F27] dark:text-slate-100" />
            <span className="text-xs text-slate-500 dark:text-slate-400">
              گالری تخصصی پلاک‌های تخت طلای ۱۸ عیار
            </span>
          </div>

          <nav
            aria-label="دسترسی سریع فوتر"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            {GALLERY_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateTab(item.id)}
                className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenWishlist}
              className="transition-colors hover:text-[#B23838] dark:hover:text-[#DC5F5F] cursor-pointer"
            >
              علاقه‌مندی‌ها
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onQuickMessage('کانال تلگرام گالری: @niqeh_gold')}
              aria-label="تلگرام NIQEH"
              className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-[#229ED9] dark:text-slate-300 dark:hover:text-[#38B6F0] cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 -translate-x-[0.5px] fill-current"
                aria-hidden="true"
              >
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
        </footer>
      </section>
    </div>
  );
}
