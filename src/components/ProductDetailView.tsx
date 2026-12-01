import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Heart,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { MinimalArrowLeft, MinimalArrowRight } from '@/components/ui/minimal-arrow';
import {
  GOLD_PLAQUE_PRODUCTS,
  formatPersianNumber,
  formatToman,
} from '../data/products';
import { CartItem, GoldPlaqueProduct } from '../types/store';

interface ProductDetailViewProps {
  product: GoldPlaqueProduct;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onBack: () => void;
  onAddToCart: (item: CartItem) => void;
  onSelectProduct: (product: GoldPlaqueProduct) => void;
  onQuickAdd: (product: GoldPlaqueProduct) => void;
}

export function ProductDetailView({
  product,
  wishlistIds,
  onToggleWishlist,
  onBack,
  onAddToCart,
  onSelectProduct,
  onQuickAdd,
}: ProductDetailViewProps) {
  const galleryImages = useMemo(
    () => (product.gallery && product.gallery.length > 0 ? product.gallery : [product.image]),
    [product]
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const topRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setActiveImageIndex(0);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [product]);

  const relatedProducts = useMemo(() => {
    const others = GOLD_PLAQUE_PRODUCTS.filter((p) => p.id !== product.id);
    const sameCategory = others.filter((p) => p.category === product.category);
    const rest = others.filter((p) => p.category !== product.category);
    return [...sameCategory, ...rest].slice(0, 3);
  }, [product]);

  const totalUnitPrice = product.priceToman;

  // Transparent Union-standard Gold Price Breakdown (Making Fee %, Profit %, VAT %)
  const makingPct = product.availability === 'ساخت اختصاصی' ? 12 : 10;
  const profitPct = 7;
  const taxPct = 9;
  const taxMultiplierOnBase = ((makingPct + profitPct) / 100) * (taxPct / 100);
  const baseFactor = 1 + makingPct / 100 + profitPct / 100 + taxMultiplierOnBase;
  const estimatedGoldBase = Math.round(totalUnitPrice / baseFactor);
  const makingFeeToman = Math.round((estimatedGoldBase * makingPct) / 100);
  const profitToman = Math.round((estimatedGoldBase * profitPct) / 100);
  const taxToman = Math.round(((makingFeeToman + profitToman) * taxPct) / 100);

  const activeImageSrc = galleryImages[activeImageIndex] || product.image;

  const handleStepImage = (dir: 1 | -1) => {
    setActiveImageIndex(
      (prev) => (prev + dir + galleryImages.length) % galleryImages.length
    );
  };

  const handleAdd = () => {
    onAddToCart({
      cartId: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      code: product.code,
      image: product.image,
      finish: product.defaultFinish,
      chain: 'بدون زنجیر',
      weightGrams: product.weightGrams,
      unitPriceToman: totalUnitPrice,
      quantity: 1,
    });
  };

  return (
    <section ref={topRef} className="bg-transparent py-4 sm:py-6">
      <div className="mx-auto max-w-[1320px] space-y-10 px-4 sm:px-6 lg:px-10">
        <div>
          <div className="mb-5">
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="inline-flex h-9 items-center gap-2 rounded-full border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-[#1D212F] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
            >
              <MinimalArrowRight className="h-4 w-4" />
              <span>بازگشت به مجموعه پلاک‌ها</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 items-start overflow-hidden rounded-3xl border border-slate-200/80 bg-white dark:border-slate-700/70 dark:bg-[#1D212F] lg:grid-cols-12">
            {/* Proportioned Multi-Image Gallery Showcase Column */}
            <div className="flex flex-col justify-between gap-5 bg-[#F4F7FA] p-5 dark:bg-[#141721] sm:p-7 lg:col-span-5 lg:h-full">
              <div
                className="mx-auto w-full max-w-[420px] space-y-3"
                onKeyDown={(e) => {
                  if (galleryImages.length <= 1) return;
                  if (e.key === 'ArrowLeft') handleStepImage(1);
                  if (e.key === 'ArrowRight') handleStepImage(-1);
                }}
              >
                {/* Main Active Gallery Frame */}
                <div className="group relative overflow-hidden rounded-2xl bg-[#E8EEF2] shadow-xs dark:bg-[#1B202E]">
                  <img
                    src={activeImageSrc}
                    alt={`${product.name} - تصویر ${formatPersianNumber(activeImageIndex + 1)}`}
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover transition-all duration-300"
                  />

                  {galleryImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStepImage(-1)}
                        aria-label="تصویر قبلی محصول"
                        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slate-800 shadow-xs backdrop-blur-xs transition-all hover:bg-white hover:text-[#B23838] dark:bg-[#191D29]/85 dark:text-slate-200 cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStepImage(1)}
                        aria-label="تصویر بعدی محصول"
                        className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-slate-800 shadow-xs backdrop-blur-xs transition-all hover:bg-white hover:text-[#B23838] dark:bg-[#191D29]/85 dark:text-slate-200 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-0.5 tabular-nums text-[10px] font-medium text-white backdrop-blur-xs">
                        {formatPersianNumber(activeImageIndex + 1)} /{' '}
                        {formatPersianNumber(galleryImages.length)}
                      </span>
                    </>
                  )}
                </div>

                {/* Gallery Thumbnails Strip */}
                {galleryImages.length > 1 && (
                  <div
                    role="group"
                    aria-label="گالری تصاویر محصول"
                    className="grid grid-cols-4 gap-2.5"
                  >
                    {galleryImages.map((imgUrl, idx) => {
                      const active = idx === activeImageIndex;
                      return (
                        <button
                          key={`${product.id}-thumb-${idx}`}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          aria-label={`نمایش تصویر ${formatPersianNumber(idx + 1)} از ${product.name}`}
                          aria-current={active ? 'true' : undefined}
                          className={`overflow-hidden rounded-xl border-2 bg-[#E8EEF2] transition-all dark:bg-[#1B202E] cursor-pointer ${
                            active
                              ? 'border-[#B23838] shadow-xs ring-2 ring-[#B23838]/20'
                              : 'border-transparent opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`${product.name} - نمای ${formatPersianNumber(idx + 1)}`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="aspect-square w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mx-auto grid w-full max-w-[420px] grid-cols-1 gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2.5 rounded-xl bg-white/80 px-3.5 py-2.5 dark:bg-[#1B202E]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>تضمین اصالت ۱۸ عیار (۷۵۰) همراه با شناسنامه رسمی</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/80 px-3.5 py-2.5 dark:bg-[#1B202E]">
                  <Sparkles className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <span>برش کالیبره‌شده و پرداخت دستی در گالری نیکه</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/80 px-3.5 py-2.5 dark:bg-[#1B202E]">
                  <Truck className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  <span>ارسال رایگان به سراسر کشور با بسته‌بندی موم‌مهر</span>
                </div>
              </div>
            </div>

            {/* Product Specs, Included Items & Purchase Module */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div className="space-y-5">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span dir="ltr" className="inline-block font-semibold text-[#B23838]">
                          {product.code}
                        </span>
                        <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
                        <span>{product.availability}</span>
                      </div>
                      <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
                        {product.name}
                      </h1>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-pressed={wishlistIds.includes(product.id)}
                      aria-label={
                        wishlistIds.includes(product.id)
                          ? `حذف ${product.name} از علاقه‌مندی‌ها`
                          : `افزودن ${product.name} به علاقه‌مندی‌ها`
                      }
                      className={`h-10 w-10 shrink-0 rounded-full border-slate-200 bg-white transition-colors dark:border-slate-700 dark:bg-[#171A25] cursor-pointer ${
                        wishlistIds.includes(product.id)
                          ? 'border-[#B23838]/50 text-[#B23838] hover:bg-[#B23838]/10'
                          : 'text-slate-600 hover:border-[#B23838]/50 hover:text-[#B23838] dark:text-slate-300'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          wishlistIds.includes(product.id) ? 'fill-[#B23838]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </Button>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {product.description}
                  </p>
                </div>

                {/* Technical Specs Grid (Weight, Dimensions, Purity, Gold Color) */}
                <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#F6F8FA] p-4 text-xs dark:bg-[#161A25] sm:p-5">
                  <div>
                    <span className="block text-slate-500 dark:text-slate-400">
                      وزن خالص پلاک
                    </span>
                    <span className="mt-1 block tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {formatPersianNumber(product.weightGrams)} گرم
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500 dark:text-slate-400">
                      ابعاد و ضخامت
                    </span>
                    <span className="mt-1 block tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {product.dimensionsMm} ({product.thicknessMm})
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500 dark:text-slate-400">
                      عیار طلا
                    </span>
                    <span className="mt-1 block tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {product.purity}
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500 dark:text-slate-400">
                      رنگ طلا
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {product.goldColor}
                    </span>
                  </div>
                </div>

                {/* Transparent Price Breakdown: Making Fee %, Profit %, Tax % */}
                <div className="rounded-2xl border border-slate-200/80 bg-[#F9FAFC] p-4 dark:border-slate-700/60 dark:bg-[#161A25]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      شفافیت محاسبه قیمت (اجرت، سود و مالیات)
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      مطابق نرخ اتحادیه طلا
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-xl bg-white p-2.5 shadow-2xs dark:bg-[#1D212F]">
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                        اجرت ساخت
                      </span>
                      <span className="mt-0.5 block tabular-nums text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {formatPersianNumber(makingPct)}٪
                      </span>
                      <span className="mt-0.5 block tabular-nums text-[10px] text-slate-500 dark:text-slate-400">
                        {formatToman(makingFeeToman)}
                      </span>
                    </div>

                    <div className="rounded-xl bg-white p-2.5 shadow-2xs dark:bg-[#1D212F]">
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                        سود گالری
                      </span>
                      <span className="mt-0.5 block tabular-nums text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {formatPersianNumber(profitPct)}٪
                      </span>
                      <span className="mt-0.5 block tabular-nums text-[10px] text-slate-500 dark:text-slate-400">
                        {formatToman(profitToman)}
                      </span>
                    </div>

                    <div className="rounded-xl bg-white p-2.5 shadow-2xs dark:bg-[#1D212F]">
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                        مالیات ارزش افزوده
                      </span>
                      <span className="mt-0.5 block tabular-nums text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {formatPersianNumber(taxPct)}٪
                      </span>
                      <span className="mt-0.5 block tabular-nums text-[10px] text-slate-500 dark:text-slate-400">
                        {formatToman(taxToman)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Included Items (اقلام همراه) */}
                <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8FA] p-4 dark:border-slate-700/60 dark:bg-[#161A25] sm:p-5">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <h2 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      اقلام همراه محصول
                    </h2>
                  </div>

                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    <li className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 font-semibold text-slate-900 shadow-2xs dark:bg-[#1D212F] dark:text-slate-100">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>فاکتور رسمی و معتبر مهر و امضا شده</span>
                    </li>
                    <li className="flex items-center gap-2 px-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500"
                        aria-hidden="true"
                      />
                      <span>جعبه اختصاصی مخملی و بسته‌بندی موم‌مهر گالری نیکه</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-700/70">
                <div>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    قیمت نهایی
                  </span>
                  <span className="mt-0.5 block tabular-nums text-xl font-bold text-slate-900 dark:text-slate-100">
                    {formatToman(totalUnitPrice)}
                  </span>
                </div>

                <Button
                  type="button"
                  onClick={handleAdd}
                  className="h-11 rounded-full bg-[#B23838] px-7 text-xs font-semibold text-white shadow-xs hover:bg-[#922828] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  افزودن به سبد خرید
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="space-y-5 pb-4">
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-3.5 dark:border-slate-700/70">
            <div>
              <p className="text-xs font-medium text-[#B23838]">پیشنهاد گالری</p>
              <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
                محصولات مرتبط
              </h2>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-xs font-medium text-slate-600 hover:text-[#B23838] dark:text-slate-400 cursor-pointer"
            >
              <span>مشاهده همه مدل‌ها</span>
              <MinimalArrowLeft className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedProducts.map((rel) => {
              const isRelWishlisted = wishlistIds.includes(rel.id);
              return (
                <Card
                  key={rel.id}
                  className="group flex flex-col justify-between gap-0 overflow-hidden rounded-[24px] border border-slate-200/80 bg-white p-0 ring-0 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700/60 dark:bg-[#1D212F]"
                >
                  <div className="flex flex-1 flex-col">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8EEF2] dark:bg-[#141721]">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(rel)}
                        aria-label={`مشاهده ${rel.name}`}
                        className="block h-full w-full cursor-pointer"
                      >
                        <img
                          src={rel.image}
                          alt={rel.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleWishlist(rel.id)}
                        aria-pressed={isRelWishlisted}
                        aria-label={
                          isRelWishlisted
                            ? `حذف ${rel.name} از علاقه‌مندی‌ها`
                            : `افزودن ${rel.name} به علاقه‌مندی‌ها`
                        }
                        className={`absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-xs transition-all duration-150 hover:scale-105 dark:bg-[#191D29]/90 cursor-pointer ${
                          isRelWishlisted
                            ? 'text-[#B23838]'
                            : 'text-slate-600 hover:text-[#B23838] dark:text-slate-300'
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${isRelWishlisted ? 'fill-[#B23838]' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <CardContent className="flex-1 px-5 pt-4 pb-3.5">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <span>{rel.categoryLabel}</span>
                        <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
                        <span className="tabular-nums">
                          {formatPersianNumber(rel.weightGrams)} گرم
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(rel)}
                        className="mt-1.5 block text-right text-sm font-bold text-slate-900 transition-colors hover:text-[#B23838] dark:text-slate-100 cursor-pointer"
                      >
                        {rel.name}
                      </button>
                    </CardContent>
                  </div>

                  <CardFooter className="flex items-center justify-between gap-2 rounded-none border-t border-slate-100 bg-slate-50/60 p-4 dark:border-slate-700/60 dark:bg-[#171B26]/70 sm:px-5 sm:py-4">
                    <span className="tabular-nums text-sm font-extrabold text-slate-900 dark:text-slate-100">
                      {formatToman(rel.priceToman)}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onSelectProduct(rel)}
                        className="h-8 rounded-full border-slate-200 bg-white px-3 text-[11px] font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#222738] dark:text-slate-200 cursor-pointer"
                      >
                        جزئیات
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => onQuickAdd(rel)}
                        className="h-8 gap-1 rounded-full bg-slate-900 px-3 text-[11px] font-semibold text-white hover:bg-[#B23838] dark:bg-[#B23838] dark:hover:bg-[#922828] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        <span>افزودن</span>
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
