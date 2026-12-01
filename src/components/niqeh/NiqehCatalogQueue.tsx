import { ShieldCheck } from 'lucide-react';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';
import { formatPersianNumber, formatToman } from '../../data/products';
import { GoldPlaqueProduct } from '../../types/store';

interface NiqehCatalogQueueProps {
  products: GoldPlaqueProduct[];
  onSelectProduct: (product: GoldPlaqueProduct) => void;
  onOpenCollection: () => void;
}

export function NiqehCatalogQueue({
  products,
  onSelectProduct,
  onOpenCollection,
}: NiqehCatalogQueueProps) {
  const topThree = products.slice(0, 3);

  return (
    <section
      aria-label="پرفروش‌ترین پلاک‌ها"
      className="flex flex-col justify-center lg:w-[300px] xl:w-[330px] lg:shrink-0"
    >
      <div className="rounded-[26px] border border-slate-200/75 bg-white/55 p-5 shadow-2xs backdrop-blur-xs dark:border-slate-700/50 dark:bg-[#191E2B]/70">
        {/* Minimal Section Header */}
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-bold tracking-tight text-[#1D1F27] dark:text-slate-100">
            پرفروش‌ترین‌ها
          </h2>
          <button
            type="button"
            onClick={onOpenCollection}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7F8699] transition-colors hover:text-[#B23838] dark:text-slate-400 dark:hover:text-[#B23838] cursor-pointer"
          >
            <span>همه مدل‌ها</span>
            <MinimalArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Clean Unboxed Top-3 Bestsellers List */}
        <div className="divide-y divide-slate-200/70 dark:divide-slate-700/50">
          {topThree.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group flex w-full items-center justify-between gap-3 py-3.5 text-right transition-colors first:pt-2 last:pb-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] rounded-xl"
            >
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 shrink-0 rounded-2xl object-cover transition-transform duration-200 group-hover:scale-105"
                />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-bold text-[#1D1F27] transition-colors group-hover:text-[#B23838] dark:text-slate-100">
                    {product.name}
                  </p>
                  <p className="mt-1 truncate tabular-nums text-[11px] text-[#7F8699] dark:text-slate-400">
                    {formatPersianNumber(product.weightGrams)} گرم ·{' '}
                    {formatToman(product.priceToman)}
                  </p>
                </div>
              </div>

              <MinimalArrowLeft
                className="h-4 w-4 shrink-0 text-slate-400 transition-all duration-150 group-hover:-translate-x-0.5 group-hover:text-[#B23838] dark:text-slate-500"
              />
            </button>
          ))}
        </div>

        {/* Quiet Single-Line Trust Footer */}
        <div className="mt-3 flex items-center justify-center gap-1.5 border-t border-slate-200/70 pt-3 text-[11px] text-slate-500 dark:border-slate-700/50 dark:text-slate-400">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span>عیار ۷۵۰ · فاکتور رسمی مهر و امضا شده</span>
        </div>
      </div>
    </section>
  );
}
