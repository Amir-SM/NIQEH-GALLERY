import { Check } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ATELIER_CRAFT_IMAGE,
  CHAIN_OPTIONS,
  CHAIN_SURCHARGE_TOMAN,
  FINISH_OPTIONS,
  formatPersianNumber,
  formatToman,
} from '../data/products';
import { CartItem, ChainOption, FinishOption } from '../types/store';

interface BespokeCustomizerSectionProps {
  onAddCustomPlaque: (item: CartItem) => void;
  embedded?: boolean;
}

type PlaqueShape = 'rectangle' | 'circle' | 'oval';

const SHAPE_DATA: Record<
  PlaqueShape,
  { label: string; weightGrams: number; basePriceToman: number; dimensions: string }
> = {
  rectangle: {
    label: 'مستطیل کلاسیک',
    weightGrams: 3.6,
    basePriceToman: 26_900_000,
    dimensions: '۲۴ × ۱۰ میلی‌متر',
  },
  circle: {
    label: 'مدالیون دایره‌ای',
    weightGrams: 4.0,
    basePriceToman: 29_500_000,
    dimensions: 'قطر ۱۷ میلی‌متر',
  },
  oval: {
    label: 'بیضی مینیمال',
    weightGrams: 3.1,
    basePriceToman: 23_400_000,
    dimensions: '۲۰ × ۱۳ میلی‌متر',
  },
};

export function BespokeCustomizerSection({
  onAddCustomPlaque,
  embedded = false,
}: BespokeCustomizerSectionProps) {
  const [shape, setShape] = useState<PlaqueShape>('rectangle');
  const [finish, setFinish] = useState<FinishOption>('مات ابریشمی');
  const [chain, setChain] = useState<ChainOption>('زنجیر ظریف ۴۰ سانتی‌متر');
  const [engravingText, setEngravingText] = useState('۱۴۰۵ - زرّین');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedShape = SHAPE_DATA[shape];
  const engravingSurcharge = engravingText.trim().length > 0 ? 1_200_000 : 0;
  const totalPrice =
    selectedShape.basePriceToman + CHAIN_SURCHARGE_TOMAN[chain] + engravingSurcharge;

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCustomPlaque({
      cartId: `custom-${shape}-${finish}-${chain}-${engravingText.trim()}-${Date.now()}`,
      productId: `bespoke-${shape}`,
      name: `پلاک سفارشی ${selectedShape.label}`,
      code: 'BESPOKE',
      image: ATELIER_CRAFT_IMAGE,
      finish,
      chain,
      engravingText: engravingText.trim() || undefined,
      weightGrams: selectedShape.weightGrams,
      unitPriceToman: totalPrice,
      quantity: 1,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  // Visual metallic surface gradient based on selected finish
  const metalGradient =
    finish === 'آینه‌ای براق'
      ? 'from-[#F6E2A5] via-[#E1B955] to-[#FBF0C4]'
      : finish === 'لبه الماس‌تراش'
        ? 'from-[#F0D68A] via-[#D8AC45] to-[#F4DF9B]'
        : 'from-[#EBD189] via-[#D7B35A] to-[#E6C776]';

  return (
    <section
      id="bespoke"
      className={embedded ? 'bg-transparent' : 'bg-transparent py-4 sm:py-6'}
    >
      <div
        className={
          embedded ? 'w-full' : 'mx-auto max-w-[1380px] px-6 lg:px-10'
        }
      >
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Right Column (RTL Start): Interactive Live Plaque Preview + Craftsmanship Visual */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-b from-[#DDE6ED] to-[#EDF2F5] dark:from-[#212636] dark:to-[#191D29] p-6 sm:p-10 lg:col-span-6">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>پیش‌نمایش زنده حکاکی لیزری</span>
              <span className="tabular-nums font-medium text-slate-800 dark:text-slate-200">
                {selectedShape.dimensions}
              </span>
            </div>

            {/* Live Proportioned Gold Plaque Visualizer */}
            <div className="flex min-h-[260px] items-center justify-center py-6">
              <div className="relative flex flex-col items-center">
                {/* Delicate top bail ring */}
                <div
                  aria-hidden="true"
                  className="h-5 w-2.5 rounded-full border-2 border-[#D4AA46] bg-transparent shadow-xs"
                />
                {/* Flat Gold Plaque Body */}
                <div
                  className={`-mt-1 flex items-center justify-center bg-gradient-to-br ${metalGradient} shadow-[0_22px_45px_-14px_rgba(116,89,26,0.35)] ring-1 ring-[#FBF2CE]/80 transition-all duration-200 ${
                    shape === 'rectangle'
                      ? 'h-48 w-28 rounded-xl'
                      : shape === 'circle'
                        ? 'h-40 w-40 rounded-full'
                        : 'h-44 w-32 rounded-[999px]'
                  } ${
                    finish === 'لبه الماس‌تراش'
                      ? 'outline outline-2 -outline-offset-4 outline-white/45'
                      : ''
                  }`}
                >
                  <span
                    className={`px-3 text-center text-sm font-medium tracking-wide text-[#6A4E11]/90 select-none ${
                      shape === 'rectangle' ? '[writing-mode:horizontal-tb]' : ''
                    }`}
                  >
                    {engravingText.trim() || 'زرّین'}
                  </span>
                </div>
              </div>
            </div>

            {/* Craftsmanship Reference Anchor */}
            <div
              id="craft"
              className="grid grid-cols-1 items-center gap-5 rounded-2xl bg-white/80 dark:bg-[#141721]/85 p-4 backdrop-blur-md sm:grid-cols-5"
            >
              <div className="overflow-hidden rounded-xl sm:col-span-2">
                <img
                  src={ATELIER_CRAFT_IMAGE}
                  alt="سه پلاک تخت طلای ۱۸ عیار کنار ابزار کالیبراسیون زرگری"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="space-y-2 sm:col-span-3">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  اصالت و دقت کارگاهی
                </p>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  تراش کالیبره‌شده با عیار ۷۵۰
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  تمام پلاک‌های تخت از شمش ۱۸ عیار استاندارد نورد شده و پیش از
                  حکاکی، ضخامت و یکنواختی سطح آن‌ها با ابزار دقیق سنجیده می‌شود.
                </p>
              </div>
            </div>
          </div>

          {/* Left Column (RTL End): Bespoke Configurator Form */}
          <form
            onSubmit={handleSubmitCustom}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F9FBFC] dark:border-slate-700/70 dark:bg-[#1D212F] p-6 sm:p-10 lg:col-span-6"
          >
            <div className="space-y-7">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#B23838]">
                  سفارش اختصاصی کارگاه
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl [text-wrap:balance]">
                  پلاک تخت خودتان را طراحی کنید
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  فرم هندسی، نوع پرداخت سطح و متن دلخواه را انتخاب کنید تا با
                  شناسنامه اصالت اختصاصی ساخته شود.
                </p>
              </div>

              {/* Shape Selector */}
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  ۱. فرم هندسی پلاک
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(Object.keys(SHAPE_DATA) as PlaqueShape[]).map((key) => {
                    const active = shape === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setShape(key)}
                        className={`rounded-2xl border px-3 py-3 text-right transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                          active
                            ? 'border-[#B23838] bg-white shadow-xs dark:bg-[#262B3D]'
                            : 'border-slate-200 bg-white/60 hover:border-slate-300 dark:border-slate-700 dark:bg-[#171A25] dark:hover:border-slate-600'
                        }`}
                      >
                        <span className="block text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {SHAPE_DATA[key].label}
                        </span>
                        <span className="mt-1 block tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                          {formatPersianNumber(SHAPE_DATA[key].weightGrams)} گرم
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Finish Selector */}
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  ۲. بافت و پرداخت سطح طلا
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {FINISH_OPTIONS.map((opt) => {
                    const active = finish === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFinish(opt)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                          active
                            ? 'border-slate-900 bg-slate-900 text-white dark:border-[#B23838] dark:bg-[#B23838]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#171A25] dark:text-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Chain Selector */}
              <div className="space-y-2.5">
                <label
                  htmlFor="bespoke-chain"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  ۳. انتخاب زنجیر ۱۸ عیار
                </label>
                <Select
                  value={chain}
                  onValueChange={(value) => {
                    if (value) setChain(value as ChainOption);
                  }}
                  items={CHAIN_OPTIONS.map((opt) => ({
                    value: opt,
                    label: `${opt}${
                      CHAIN_SURCHARGE_TOMAN[opt] > 0
                        ? ` (+ ${formatToman(CHAIN_SURCHARGE_TOMAN[opt])})`
                        : ''
                    }`,
                  }))}
                >
                  <SelectTrigger
                    id="bespoke-chain"
                    className="h-11 w-full rounded-xl border-slate-200 bg-white pr-4 pl-3.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-[#171A25] dark:text-slate-100"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CHAIN_OPTIONS.map((opt) => (
                      <SelectItem key={opt} value={opt}>
                        {opt}
                        {CHAIN_SURCHARGE_TOMAN[opt] > 0
                          ? ` (+ ${formatToman(CHAIN_SURCHARGE_TOMAN[opt])})`
                          : ''}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Engraving Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="bespoke-engraving"
                    className="text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    ۴. متن حکاکی لیزری (اختیاری)
                  </label>
                  <span className="tabular-nums text-[11px] text-slate-400">
                    {formatPersianNumber(engravingText.length)} / {formatPersianNumber(18)}
                  </span>
                </div>
                <Input
                  id="bespoke-engraving"
                  type="text"
                  maxLength={18}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder="مثلاً: نام، تاریخ یا مختصات"
                  className="h-11 rounded-xl border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#B23838] focus-visible:ring-[#B23838]/20 dark:border-slate-700 dark:bg-[#171A25] dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
            </div>

            {/* Summary & Action */}
            <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 dark:border-slate-700/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  برآورد نهایی ({formatPersianNumber(selectedShape.weightGrams)} گرم،
                  ۱۸ عیار)
                </p>
                <p className="mt-0.5 tabular-nums text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {formatToman(totalPrice)}
                </p>
              </div>

              <Button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#B23838] px-7 text-sm font-medium text-white shadow-xs hover:bg-[#922828] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>به سبد اضافه شد</span>
                  </>
                ) : (
                  <span>افزودن پلاک سفارشی</span>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
