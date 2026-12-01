import { Heart, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';
import { formatPersianNumber, formatToman } from '../data/products';
import { GoldPlaqueProduct } from '../types/store';

interface WishlistSectionProps {
  products: GoldPlaqueProduct[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: GoldPlaqueProduct) => void;
  onQuickAdd: (product: GoldPlaqueProduct) => void;
  onBrowseCollection: () => void;
}

export function WishlistSection({
  products,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onBrowseCollection,
}: WishlistSectionProps) {
  return (
    <section id="wishlist" className="bg-transparent py-4 sm:py-6">
      <div className="mx-auto max-w-[1320px] space-y-6 px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-700/70 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#B23838]">
              فهرست منتخب گالری نیکه
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
              علاقه‌مندی‌های شما
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="tabular-nums text-xs font-medium text-slate-500 dark:text-slate-400">
              {formatPersianNumber(products.length)} پلاک ذخیره‌شده
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onBrowseCollection}
              className="h-9 rounded-full border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:text-[#B23838] dark:border-slate-700 dark:bg-[#1D212F] dark:text-slate-200 cursor-pointer"
            >
              <span>مشاهده همه مدل‌ها</span>
              <MinimalArrowLeft className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Empty State vs Grid */}
        {products.length === 0 ? (
          <Card className="neu-card rounded-3xl border-0 px-6 py-16 text-center ring-0">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B23838]/10 text-[#B23838]">
              <Heart className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-bold text-slate-900 dark:text-slate-100">
              لیست علاقه‌مندی‌های شما خالی است
            </h2>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              با کلیک روی آیکون قلب در هر پلاک، مدل‌های محبوب خود را اینجا ذخیره کنید.
            </p>
            <div className="mt-6">
              <Button
                type="button"
                onClick={onBrowseCollection}
                className="neu-red-btn h-10 rounded-full px-6 text-xs font-semibold text-white cursor-pointer"
              >
                مرور مجموعه پلاک‌های ۱۸ عیار
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {products.map((product) => (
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
                      className="block h-full w-full cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={`حذف ${product.name} از علاقه‌مندی‌ها`}
                      className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#B23838] shadow-sm backdrop-blur-xs transition-transform duration-150 hover:scale-105 dark:bg-[#191D29]/90 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <CardContent className="flex-1 px-5 pt-5 pb-4 sm:px-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{product.categoryLabel}</span>
                      <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
                      <span className="tabular-nums">
                        {formatPersianNumber(product.weightGrams)} گرم
                      </span>
                      <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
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
                      className="h-9 rounded-full border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#222738] dark:text-slate-200 cursor-pointer"
                    >
                      جزئیات
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => onQuickAdd(product)}
                      className="h-9 gap-1.5 rounded-full bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-[#B23838] dark:bg-[#B23838] dark:hover:bg-[#922828] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>افزودن</span>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
