import { ATELIER_CRAFT_IMAGE, formatPersianNumber } from '../data/products';

interface CraftAssayPanelProps {
  onOpenCollection: () => void;
  onOpenBespoke: () => void;
}

export function CraftAssayPanel({
  onOpenCollection,
  onOpenBespoke,
}: CraftAssayPanelProps) {
  return (
    <section id="craft" className="bg-transparent py-4 sm:py-6">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="rounded-3xl border border-slate-200/80 bg-white dark:border-slate-700/70 dark:bg-[#1D212F] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="overflow-hidden rounded-3xl bg-[#E8EEF2] dark:bg-[#141721] lg:col-span-6">
          <img
            src={ATELIER_CRAFT_IMAGE}
            alt="سه پلاک تخت طلای ۱۸ عیار کنار ابزار دقیق زرگری"
            referrerPolicy="no-referrer"
            className="h-full min-h-[260px] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#B23838]">
              استاندارد عیار و ساخت کارگاهی
            </p>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 sm:text-3xl [text-wrap:balance]">
              اصالت طلای ۱۸ عیار و تراش کالیبره‌شده
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              تمام پلاک‌های تخت زرّین از شمش استاندارد با عیار ۷۵۰ نورد می‌شوند.
              سطح یکدست و لبه‌های دقیق هر پلاک پس از کنترل ضخامت، با کد کارگاهی
              مهر شده و همراه با فاکتور رسمی و شناسنامه ارسال می‌گردد.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8FA] dark:border-slate-700/70 dark:bg-[#161A25] p-4">
                <span className="block tabular-nums text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {formatPersianNumber(750)}
                </span>
                <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">
                  عیار تضمین‌شده ۱۸
                </span>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8FA] dark:border-slate-700/70 dark:bg-[#161A25] p-4">
                <span className="block tabular-nums text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {formatPersianNumber(24)} ساعت
                </span>
                <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">
                  ارسال بیمه‌شده تهران
                </span>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8FA] dark:border-slate-700/70 dark:bg-[#161A25] p-4">
                <span className="block tabular-nums text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {formatPersianNumber(7)} روز
                </span>
                <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">
                  ضمانت بازگشت بدون شرط
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-100 dark:border-slate-700/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <p className="font-medium text-slate-900 dark:text-slate-100">
                تهران، خیابان فرشته، ساختمان آتلیه، واحد ۴
              </p>
              <p className="tabular-nums">
                شنبه تا پنج‌شنبه · ۱۰:۳۰ تا ۱۹:۳۰ · ۰۲۱-۲۲۰۰۴۸۱۰
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenBespoke}
                className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#161A25] dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                حکاکی اختصاصی
              </button>
              <button
                type="button"
                onClick={onOpenCollection}
                className="rounded-full bg-[#B23838] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#922828] cursor-pointer whitespace-nowrap"
              >
                مشاهده مجموعه
              </button>
            </div>
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}
