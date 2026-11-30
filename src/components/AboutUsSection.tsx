import { Award, MapPin, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';
import { Separator } from '@/components/ui/separator';
import { ATELIER_CRAFT_IMAGE, formatPersianNumber } from '../data/products';

interface AboutUsSectionProps {
  onOpenCollection: () => void;
  onOpenFaq: () => void;
}

export function AboutUsSection({
  onOpenCollection,
  onOpenFaq,
}: AboutUsSectionProps) {
  return (
    <section id="about" className="bg-transparent py-4 sm:py-6">
      <div className="mx-auto max-w-[1320px] space-y-6 px-4 sm:px-6 lg:px-10">
        {/* Main Story Card */}
        <Card className="neu-card rounded-3xl border-0 p-6 ring-0 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Proportioned Craft Visual */}
            <div className="overflow-hidden rounded-2xl bg-[#E8EEF2] dark:bg-[#141721] lg:col-span-5">
              <img
                src={ATELIER_CRAFT_IMAGE}
                alt="پلاک‌های تخت طلای ۱۸ عیار در گالری نیکه"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {/* Editorial Story */}
            <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#B23838]">
                  آشنایی با گالری نیکه (NIQEH)
                </p>
                <h1 className="text-2xl font-bold leading-snug text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-3xl">
                  طراحی مینیمال طلا، متمرکز بر پلاک‌های تخت ۱۸ عیار
                </h1>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  گالری نیکه با تمرکز تخصصی بر ساخت پلاک‌های تخت هندسی و مدالیون‌های
                  مینیمال شکل گرفته است. هر قطعه از شمش استاندارد ۱۸ عیار (۷۵۰) نورد
                  می‌شود، با ابزار دقیق کالیبره می‌گردد و پس از پرداخت دستی مات ابریشمی،
                  آینه‌ای یا الماس‌تراش، همراه با فاکتور رسمی و شناسنامه اصالت عرضه می‌شود.
                </p>
              </div>

              {/* Core Pillars */}
              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/75 p-4 dark:bg-[#141721]/85">
                  <span className="block tabular-nums text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    {formatPersianNumber(750)}
                  </span>
                  <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">
                    عیار تضمین‌شده ۱۸ استاندارد
                  </span>
                </div>
                <div className="rounded-2xl bg-white/75 p-4 dark:bg-[#141721]/85">
                  <span className="block tabular-nums text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    {formatPersianNumber(24)} ساعت
                  </span>
                  <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">
                    ارسال بیمه‌شده اختصاصی تهران
                  </span>
                </div>
                <div className="rounded-2xl bg-white/75 p-4 dark:bg-[#141721]/85">
                  <span className="block tabular-nums text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    {formatPersianNumber(7)} روز
                  </span>
                  <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">
                    ضمانت بازگشت بدون قید و شرط
                  </span>
                </div>
              </div>

              <Separator className="bg-slate-200/70 dark:bg-slate-700/60" />

              {/* Atelier Address & Actions */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                    <MapPin className="h-3.5 w-3.5 text-[#B23838]" aria-hidden="true" />
                    <span>تهران، خیابان فرشته، ساختمان گالری نیکه، واحد ۴</span>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums">
                    <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>شنبه تا پنج‌شنبه · ۱۰:۳۰ تا ۱۹:۳۰ · ۰۲۱-۲۲۰۰۴۸۱۰</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onOpenFaq}
                    className="h-10 rounded-full border-slate-200 bg-white px-4 text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#161A25] dark:text-slate-200 cursor-pointer whitespace-nowrap"
                  >
                    سوالات متداول
                  </Button>
                  <Button
                    type="button"
                    onClick={onOpenCollection}
                    className="h-10 rounded-full bg-[#B23838] px-5 text-xs font-semibold text-white hover:bg-[#922828] cursor-pointer whitespace-nowrap"
                  >
                    <span>مشاهده مجموعه پلاک‌ها</span>
                    <MinimalArrowLeft className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* 3 Atelier Commitments Row */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="neu-card rounded-2xl border-0 p-5 ring-0">
            <div className="flex items-center gap-3">
              <span className="neu-circle flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                شفافیت کامل در اجرت، سود و مالیات
              </h2>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              تمامی قیمت‌ها بر اساس نرخ لحظه‌ای طلای ۱۸ عیار همراه با نمایش دقیق درصد
              اجرت ساخت، سود گالری و مالیات قانونی در صفحه هر محصول محاسبه می‌شوند.
            </p>
          </Card>

          <Card className="neu-card rounded-2xl border-0 p-5 ring-0">
            <div className="flex items-center gap-3">
              <span className="neu-circle flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-amber-600 dark:text-amber-400">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                حکاکی لیزری اختصاصی و دقیق
              </h2>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              امکان ثبت نام، تاریخ یا عبارت دلخواه با عمق لیزری استاندارد روی تمامی
              پلاک‌های تخت مستطیلی، بیضی و مدالیون پیش از بسته‌بندی نهایی وجود دارد.
            </p>
          </Card>

          <Card className="neu-card rounded-2xl border-0 p-5 ring-0">
            <div className="flex items-center gap-3">
              <span className="neu-circle flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sky-600 dark:text-sky-400">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                بسته‌بندی موم‌مهر و بیمه کامل ارسال
              </h2>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              سفارش‌ها با پیک بیمه‌شده اختصاصی و پوشش ۱۰۰ درصدی ارزش مرسوله تا لحظه
              تحویل و احراز هویت خریدار ارسال می‌شوند.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
