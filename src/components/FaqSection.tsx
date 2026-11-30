import { ChevronDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MinimalArrowLeft } from '@/components/ui/minimal-arrow';

interface FaqSectionProps {
  onOpenCollection: () => void;
  onOpenAbout: () => void;
}

type FaqCategory = 'all' | 'pricing' | 'craft' | 'shipping';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}

const FAQ_CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'همه پرسش‌ها' },
  { id: 'pricing', label: 'قیمت، اجرت و مالیات' },
  { id: 'craft', label: 'ساخت، عیار و حکاکی' },
  { id: 'shipping', label: 'ارسال، بیمه و بازگشت' },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'pricing',
    categoryLabel: 'قیمت، اجرت و مالیات',
    question: 'قیمت نهایی پلاک‌های طلا چگونه و با چه درصدی محاسبه می‌شود؟',
    answer:
      'قیمت نهایی هر محصول بر اساس نرخ لحظه‌ای هر گرم طلای ۱۸ عیار (۷۵۰) به همراه ۱۰٪ تا ۱۲٪ اجرت ساخت کارگاهی، ۷٪ سود گالری و ۹٪ مالیات بر ارزش افزوده (مطابق نرخ مصوب اتحادیه روی اجرت و سود) محاسبه می‌شود و جزئیات هرکدام در صفحه محصول قابل مشاهده است.',
  },
  {
    id: 'faq-2',
    category: 'craft',
    categoryLabel: 'ساخت، عیار و حکاکی',
    question: 'آیا تمام پلاک‌ها دارای مهر استاندارد ۷۵۰ و فاکتور رسمی هستند؟',
    answer:
      'بله. تمامی پلاک‌های گالری نیکه با طلای ۱۸ عیار استاندارد (خلوص ۷۵۰) ساخته می‌شوند و کد کارگاه و علامت ۷۵۰ روی دیواره یا پشت پلاک حک می‌گردد. همچنین فاکتور رسمی ممهور و شناسنامه اصالت همراه هر سفارش ارسال می‌شود.',
  },
  {
    id: 'faq-3',
    category: 'craft',
    categoryLabel: 'ساخت، عیار و حکاکی',
    question: 'امکان حکاکی لیزری متن یا تاریخ دلخواه روی پلاک‌ها وجود دارد؟',
    answer:
      'بله، در صفحه جزئیات هر محصول می‌توانید متن دلخواه خود را تا حداکثر ۱۸ کاراکتر (نام، تاریخ، حرف اول یا مختصات) ثبت کنید. حکاکی با دستگاه لیزر فایبر دقیق انجام می‌شود و پیش از ارسال توسط کنترل کیفی بررسی می‌گردد.',
  },
  {
    id: 'faq-4',
    category: 'craft',
    categoryLabel: 'ساخت، عیار و حکاکی',
    question: 'تفاوت پرداخت «مات ابریشمی»، «آینه‌ای براق» و «لبه الماس‌تراش» چیست؟',
    answer:
      'پرداخت مات ابریشمی بافتی نرم و بدون بازتاب تند دارد و خط و خش روزمره را کمتر نشان می‌دهد. پرداخت آینه‌ای براق کاملاً صیقلی است و نور را به‌صورت یکدست منعکس می‌کند. لبه الماس‌تراش نیز با پخ زاویه‌دار در کناره‌های پلاک، جلوه‌ای هندسی و درخشان‌تر ایجاد می‌کند.',
  },
  {
    id: 'faq-5',
    category: 'shipping',
    categoryLabel: 'ارسال، بیمه و بازگشت',
    question: 'زمان آماده‌سازی و نحوه ارسال سفارش‌ها به چه صورت است؟',
    answer:
      'پلاک‌های «آماده ارسال» در تهران ظرف ۲۴ ساعت کاری با پیک اختصاصی و بیمه‌شده نیکه تحویل داده می‌شوند. سفارش‌های دارای حکاکی اختصاصی یا «ساخت اختصاصی» بین ۲ تا ۳ روز کاری زمان آماده‌سازی نیاز دارند و برای سایر شهرها با پست ویژه بیمه‌شده ارسال می‌شوند.',
  },
  {
    id: 'faq-6',
    category: 'shipping',
    categoryLabel: 'ارسال، بیمه و بازگشت',
    question: 'اگر پلاک انتخابی نیاز به تعویض سایز زنجیر یا بازگشت داشت چه کار کنم؟',
    answer:
      'برای سفارش‌های بدون حکاکی اختصاصی تا ۷ روز پس از تحویل امکان تعویض مدل، تغییر طول زنجیر یا بازگشت وجه بدون قید و شرط (با حفظ پلمپ جعبه و فاکتور رسمی) فراهم است. سفارش‌ها را نیز می‌توانید به‌صورت لحظه‌ای از بخش پیگیری سفارش در پنل کاربری رصد کنید.',
  },
];

export function FaqSection({ onOpenCollection, onOpenAbout }: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string>('');

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter(
      (item) => selectedCategory === 'all' || item.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <section id="faq" className="bg-transparent py-4 sm:py-6">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 sm:px-6 lg:px-10">
        {/* Header & Category Filters */}
        <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-6 dark:border-slate-700/70 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#B23838]">
              راهنمای مشتریان گالری نیکه
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-3xl">
              سوالات متداول خرید و نگهداری
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EAEFF3] p-1 dark:bg-[#1B1F2B]">
            {FAQ_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <Button
                  key={cat.id}
                  type="button"
                  size="sm"
                  variant={active ? 'secondary' : 'ghost'}
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`h-7 rounded-lg px-3 text-xs font-medium whitespace-nowrap cursor-pointer ${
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
        </div>

        {/* Smooth Transition FAQ Accordion List (All Collapsed By Default) */}
        <div className="space-y-3">
          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <Card
                key={item.id}
                className="neu-card overflow-hidden rounded-2xl border-0 p-0 ring-0 transition-shadow duration-200"
              >
                <button
                  id={`faq-btn-${item.id}`}
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right cursor-pointer sm:px-6"
                >
                  <div className="space-y-1">
                    <span className="block text-[11px] font-medium text-[#B23838]">
                      {item.categoryLabel}
                    </span>
                    <span className="block text-sm font-bold text-slate-900 dark:text-slate-100">
                      {item.question}
                    </span>
                  </div>
                  <span className="neu-circle flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors dark:text-slate-300">
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-180 text-[#B23838]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${item.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-200/70 px-5 pt-3.5 pb-5 text-xs leading-relaxed text-slate-600 dark:border-slate-700/60 dark:text-slate-300 sm:px-6">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <Card className="neu-card flex flex-col items-start justify-between gap-4 rounded-3xl border-0 p-6 ring-0 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              هنوز سوالی دارید یا به مشاوره انتخاب پلاک نیاز دارید؟
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              تیم زرگری گالری نیکه همه‌روزه آماده راهنمایی شما برای انتخاب وزن، پرداخت سطح و حکاکی است.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              type="button"
              variant="outline"
              onClick={onOpenAbout}
              className="h-9 rounded-full border-slate-200 bg-white px-4 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-[#161A25] dark:text-slate-200 cursor-pointer"
            >
              آشنایی با گالری
            </Button>
            <Button
              type="button"
              onClick={onOpenCollection}
              className="h-9 rounded-full bg-[#B23838] px-5 text-xs font-semibold text-white hover:bg-[#922828] cursor-pointer"
            >
              <span>مشاهده پلاک‌ها</span>
              <MinimalArrowLeft className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
