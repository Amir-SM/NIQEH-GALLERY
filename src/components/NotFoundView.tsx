import { Compass, Gem } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';

interface NotFoundViewProps {
  onGoHome: () => void;
  onOpenCollection: () => void;
}

export function NotFoundView({ onGoHome, onOpenCollection }: NotFoundViewProps) {
  return (
    <section
      aria-label="صفحه یافت نشد"
      className="flex min-h-full items-center justify-center bg-transparent py-6 sm:py-10"
    >
      <Card className="neu-card relative w-full max-w-[680px] overflow-hidden rounded-[32px] border-0 p-8 text-center ring-0 sm:p-12">
        <div className="mx-auto flex flex-col items-center">
          {/* Sculptural Neumorphic 404 Gold Plaque Emblem */}
          <div className="neu-ring-frame relative flex h-36 w-36 items-center justify-center rounded-full sm:h-44 sm:w-44">
            <svg
              viewBox="0 0 180 180"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-45"
              aria-hidden="true"
            >
              <circle
                cx="90"
                cy="90"
                r="82"
                fill="none"
                stroke="#B23838"
                strokeOpacity="0.45"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="515"
                strokeDashoffset="310"
              />
            </svg>

            <div className="flex flex-col items-center justify-center">
              <span className="font-niqeh-display text-4xl font-extrabold tracking-tight text-[#1D1F27] tabular-nums sm:text-5xl dark:text-slate-100">
                404
              </span>
              <span className="mt-1 text-[11px] font-semibold text-[#B23838]">
                گالری نیکه
              </span>
            </div>
          </div>

          <h1 className="mt-7 text-2xl font-extrabold tracking-tight text-[#1D1F27] [text-wrap:balance] sm:text-3xl dark:text-slate-100">
            صفحه مورد نظر یافت نشد
          </h1>

          <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
            نشانی واردشده در گالری نیکه وجود ندارد یا جابه‌جا شده است. می‌توانید به
            ویترین اصلی بازگردید یا مجموعه پلاک‌های تخت ۱۸ عیار را مرور کنید.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              onClick={onGoHome}
              className="neu-red-btn h-11 rounded-full px-6 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>بازگشت به ویترین اصلی</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              onClick={onOpenCollection}
              className="neu-pill h-11 rounded-full px-5 text-xs font-semibold text-[#1D1F27] hover:bg-transparent hover:text-[#B23838] dark:text-slate-200 dark:hover:text-[#B23838] cursor-pointer whitespace-nowrap"
            >
              <Gem className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>مجموعه پلاک‌های ۱۸ عیار</span>
              <MinimalArrowLeft className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}
