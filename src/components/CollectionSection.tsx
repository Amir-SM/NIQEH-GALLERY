import { Heart, Plus, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { formatPersianNumber, formatToman } from '../data/products';
import { GoldPlaqueProduct, PlaqueCategory } from '../types/store';

interface CollectionSectionProps {
  products: GoldPlaqueProduct[];
  initialCategory?: PlaqueCategory;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: GoldPlaqueProduct) => void;
  onQuickAdd: (product: GoldPlaqueProduct) => void;
}

const CATEGORIES: { id: PlaqueCategory; label: string }[] = [
  { id: 'all', label: 'همه مدل‌ها' },
  { id: 'rectangular', label: 'مستطیل و باریک' },
  { id: 'medallion', label: 'مدالیون و دایره' },
  { id: 'geometric', label: 'هندسی و قاب‌دار' },
];

const SORT_OPTIONS: {
  value: 'default' | 'price-asc' | 'weight-desc';
  label: string;
}[] = [
  { value: 'default', label: 'چینش گالری' },
  { value: 'price-asc', label: 'کمترین قیمت' },
  { value: 'weight-desc', label: 'بیشترین وزن' },
];

export function CollectionSection({
  products,
  initialCategory = 'all',
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
}: CollectionSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<PlaqueCategory>(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'weight-desc'>('default');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceToman - b.priceToman);
    }
    if (sortBy === 'weight-desc') {
      return [...list].sort((a, b) => b.weightGrams - a.weightGrams);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <section id="collection" className="bg-transparent py-4 sm:py-6">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-6 dark:border-slate-700/70 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#B23838]">
              طراحی و ساخت ۱۸ عیار
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl [text-wrap:balance]">
              مجموعه پلاک‌های تخت طلا
            </h1>
          </div>

          {/* Search, Sort & Category Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EAEFF3] p-1 dark:bg-[#1B1F2B]">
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

            <div className="flex items-center gap-2.5">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو..."
                  aria-label="جستجوی پلاک طلا"
                  className="h-9 w-36 rounded-xl border-slate-200 bg-white pr-8 pl-3 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-[#B23838] focus-visible:ring-[#B23838]/20 dark:border-slate-700 dark:bg-[#1D212F] dark:text-slate-100 dark:placeholder:text-slate-500 sm:w-44"
                />
              </div>

              <Select
                value={sortBy}
                onValueChange={(value) => {
                  if (value) {
                    setSortBy(value as 'default' | 'price-asc' | 'weight-desc');
                  }
                }}
                items={SORT_OPTIONS}
              >
                <SelectTrigger
                  aria-label="مرتب‌سازی محصولات"
                  className="h-9 min-w-[148px] rounded-xl border-slate-200 bg-white pr-4 pl-3.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-[#1D212F] dark:text-slate-200"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <Card className="mt-12 rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center ring-0 dark:border-slate-700/70 dark:bg-[#1D212F]">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
              پلاکی با این مشخصات یافت نشد.
            </p>
            <div>
              <Button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-full bg-slate-900 px-5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-[#B23838] dark:hover:bg-[#922828] cursor-pointer"
              >
                نمایش همه مدل‌ها
              </Button>
            </div>
          </Card>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {filteredProducts.map((product) => {
              const imgFailed = failedImages[product.id];
              const isWishlisted = wishlistIds.includes(product.id);
              return (
                <Card
                  key={product.id}
                  className="group flex flex-col justify-between gap-0 overflow-hidden rounded-[26px] border border-slate-200/80 bg-white p-0 ring-0 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700/60 dark:bg-[#1D212F]"
                >
                  {/* Full-Bleed Edge-to-Edge Media + Clean Body */}
                  <div className="flex flex-col flex-1">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8EEF2] dark:bg-[#141721]">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        aria-label={`مشاهده جزئیات ${product.name}`}
                        className="block h-full w-full text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B23838]"
                      >
                        {imgFailed ? (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#DCE5EC] to-[#EEF3F6] p-6 text-slate-500 dark:from-[#202534] dark:to-[#171A24] dark:text-slate-400">
                            <span className="font-display-latin text-lg tracking-widest text-slate-700 dark:text-slate-200">
                              {product.code}
                            </span>
                            <span className="mt-1 text-xs">{product.name}</span>
                          </div>
                        ) : (
                          <img
                            src={product.image}
                            alt={product.name}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [product.id]: true }))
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

                    {/* Clean Unboxed Metadata & Title (Zero-Pill Discipline) */}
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

                  {/* Balanced Spacious Price & Action Footer */}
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
                        className="h-9 gap-1.5 rounded-full bg-[#B23838] px-4 text-xs font-semibold text-white shadow-xs hover:!bg-[#922828] dark:bg-[#B23838] dark:hover:!bg-[#922828] whitespace-nowrap shrink-0 cursor-pointer"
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
        )}
      </div>
    </section>
  );
}
