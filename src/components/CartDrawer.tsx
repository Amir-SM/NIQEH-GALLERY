import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { formatPersianNumber, formatToman } from '../data/products';
import { CartItem, CustomerOrder, UserProfile } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  userProfile: UserProfile;
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onPlaceOrder: (payload: {
    items: CartItem[];
    fullName: string;
    phone: string;
    address: string;
    postalCode: string;
    subtotalToman: number;
    shippingFeeToman: number;
    totalToman: number;
  }) => CustomerOrder;
  onTrackOrder: (orderId: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  userProfile,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onTrackOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fullName, setFullName] = useState(userProfile.fullName);
  const [phone, setPhone] = useState(userProfile.phone);
  const [address, setAddress] = useState(userProfile.address);
  const [postalCode, setPostalCode] = useState(userProfile.postalCode);
  const [confirmedOrder, setConfirmedOrder] = useState<CustomerOrder | null>(null);

  useEffect(() => {
    if (isOpen && step !== 'confirmed') {
      setFullName(userProfile.fullName);
      setPhone(userProfile.phone);
      setAddress(userProfile.address);
      setPostalCode(userProfile.postalCode);
    }
  }, [isOpen, step, userProfile]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPriceToman * item.quantity,
    0
  );
  const freeShippingThreshold = 25_000_000;
  const qualifiesFreeShipping = subtotal >= freeShippingThreshold;
  const shippingFee = items.length === 0 || qualifiesFreeShipping ? 0 : 450_000;
  const grandTotal = subtotal + shippingFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = onPlaceOrder({
      items,
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      subtotalToman: subtotal,
      shippingFeeToman: shippingFee,
      totalToman: grandTotal,
    });
    setConfirmedOrder(order);
    setStep('confirmed');
  };

  const handleResetAndClose = () => {
    setStep('bag');
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) handleResetAndClose();
      }}
    >
      <SheetContent
        side="left"
        showCloseButton={false}
        dir="rtl"
        aria-label="سبد خرید"
        className="flex h-full w-full flex-col justify-between gap-0 border-r border-slate-100 bg-white p-0 shadow-2xl sm:max-w-md dark:border-slate-800 dark:bg-[#191D29]"
      >
        {/* Header */}
        <SheetHeader className="flex flex-row items-center justify-between border-b border-slate-100 px-6 py-5 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <SheetTitle className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {step === 'bag'
                ? 'سبد خرید شما'
                : step === 'checkout'
                  ? 'تکمیل مشخصات ارسال'
                  : 'تاییدیه ثبت سفارش'}
            </SheetTitle>
            {step === 'bag' && items.length > 0 && (
              <Badge
                variant="secondary"
                className="tabular-nums text-[11px] bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {formatPersianNumber(items.reduce((acc, i) => acc + i.quantity, 0))} مورد
              </Badge>
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleResetAndClose}
            aria-label="بستن سبد خرید"
            className="h-8 w-8 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        </SheetHeader>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                سفارش <span dir="ltr" className="inline-block">#{confirmedOrder.code}</span> ثبت شد
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                در حال آماده‌سازی در کارگاه و صدور شناسنامه ۱۸ عیار. همکاران
                ما پیش از ارسال با شماره{' '}
                <span dir="ltr" className="inline-block tabular-nums font-medium text-slate-900 dark:text-slate-100">
                  {confirmedOrder.recipientPhone}
                </span>{' '}
                هماهنگ می‌کنند.
              </p>

              <div className="mt-6 w-full rounded-2xl border border-slate-200 bg-[#F6F8FA] p-4 text-right text-xs space-y-2 dark:border-slate-700/70 dark:bg-[#141721]">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">تحویل‌گیرنده</span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    {confirmedOrder.recipientName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">کد رهگیری</span>
                  <span dir="ltr" className="inline-block tabular-nums font-medium text-slate-900 dark:text-slate-100">
                    {confirmedOrder.trackingNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">مبلغ کل (بیمه‌شده)</span>
                  <span className="tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                    {formatToman(confirmedOrder.totalToman)}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex w-full flex-col gap-2.5">
                <Button
                  type="button"
                  onClick={() => {
                    const id = confirmedOrder.id;
                    handleResetAndClose();
                    onTrackOrder(id);
                  }}
                  className="h-10 w-full rounded-full bg-[#B23838] text-xs font-medium text-white hover:bg-[#922828] cursor-pointer"
                >
                  مشاهده و پیگیری در سفارش‌های من
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleResetAndClose}
                  className="h-10 w-full rounded-full border-slate-200 text-xs font-medium dark:border-slate-700 cursor-pointer"
                >
                  بازگشت به فروشگاه
                </Button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                سبد خرید شما خالی است.
              </p>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                از مجموعه پلاک‌های تخت دیدن کنید و مدل دلخواه خود را با حکاکی سفارش دهید.
              </p>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-4">
              {/* Free Nationwide Shipping Status */}
              <div className="rounded-2xl bg-[#F2F6F9] px-4 py-3 text-xs text-slate-700 dark:bg-[#141721] dark:text-slate-300">
                {qualifiesFreeShipping ? (
                  <span>
                    ارسال رایگان به سراسر کشور برای این سفارش فعال است.
                  </span>
                ) : (
                  <span>
                    با{' '}
                    <span className="tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                      {formatToman(freeShippingThreshold - subtotal)}
                    </span>{' '}
                    خرید بیشتر، ارسال رایگان به سراسر کشور فعال می‌شود.
                  </span>
                )}
              </div>

              {items.map((item) => (
                <div
                  key={item.cartId}
                  className="flex gap-3.5 rounded-2xl border border-slate-200/80 p-3 dark:border-slate-700/70 dark:bg-[#1E2231]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-20 w-20 shrink-0 rounded-xl bg-[#E8EEF2] object-cover dark:bg-[#141721]"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {item.finish}، {item.chain}
                        </p>
                        {item.engravingText && (
                          <p className="mt-0.5 text-[11px] font-medium text-[#B23838]">
                            حکاکی: «{item.engravingText}»
                          </p>
                        )}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => onRemoveItem(item.cartId)}
                        aria-label={`حذف ${item.name}`}
                        className="text-slate-400 hover:bg-transparent hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-slate-200 px-2 py-0.5 dark:border-slate-700">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, -1)}
                          aria-label="کاهش تعداد"
                          className="p-0.5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white cursor-pointer"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="tabular-nums text-xs font-medium text-slate-900 dark:text-slate-100">
                          {formatPersianNumber(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, 1)}
                          aria-label="افزایش تعداد"
                          className="p-0.5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white cursor-pointer"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="tabular-nums text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {formatToman(item.unitPriceToman * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label
                  htmlFor="co-name"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  نام و نام خانوادگی
                </label>
                <Input
                  id="co-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: سارا محمدی"
                  className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-xs text-slate-900 focus-visible:border-[#B23838] focus-visible:ring-[#B23838]/20 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="co-phone"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  شماره موبایل
                </label>
                <Input
                  id="co-phone"
                  type="tel"
                  dir="ltr"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09120000000"
                  className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-left placeholder:text-right text-xs tabular-nums text-slate-900 focus-visible:border-[#B23838] focus-visible:ring-[#B23838]/20 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="co-address"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  آدرس دقیق تحویل
                </label>
                <textarea
                  id="co-address"
                  autoComplete="street-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="کرمان، الغدیر، بلوار هوانیروز..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#B23838] focus:outline-none dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="co-postal"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  کد پستی ۱۰ رقمی
                </label>
                <Input
                  id="co-postal"
                  type="text"
                  dir="ltr"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={10}
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="1911111111"
                  className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-left placeholder:text-right text-xs tabular-nums text-slate-900 focus-visible:border-[#B23838] focus-visible:ring-[#B23838]/20 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                />
              </div>

              <p className="rounded-xl bg-[#F6F8FA] p-3 text-[11px] leading-relaxed text-slate-600 dark:bg-[#141721] dark:text-slate-400">
                امکان تسویه آنلاین امن و ارسال رایگان به سراسر کشور همراه با فاکتور رسمی مهر و امضاشده فراهم است.
              </p>
            </form>
          )}
        </div>

        {/* Footer */}
        {step !== 'confirmed' && items.length > 0 && (
          <SheetFooter className="gap-4 border-t border-slate-100 px-6 py-5 dark:border-slate-800">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>جمع کل کالاها</span>
                <span className="tabular-nums">{formatToman(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>ارسال رایگان به سراسر کشور</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'رایگان' : formatToman(shippingFee)}
                </span>
              </div>
              <Separator className="my-1.5" />
              <div className="flex justify-between pt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <span>مبلغ قابل پرداخت</span>
                <span className="tabular-nums">{formatToman(grandTotal)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <Button
                type="button"
                onClick={() => setStep('checkout')}
                className="h-11 w-full rounded-full bg-[#B23838] text-xs font-medium text-white shadow-xs hover:bg-[#922828] cursor-pointer"
              >
                ادامه و ثبت مشخصات ارسال
              </Button>
            ) : (
              <div className="flex gap-2.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep('bag')}
                  className="h-11 rounded-full border-slate-200 px-5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                >
                  بازگشت
                </Button>
                <Button
                  type="submit"
                  form="checkout-form"
                  className="h-11 flex-1 rounded-full bg-[#B23838] text-xs font-medium text-white shadow-xs hover:bg-[#922828] cursor-pointer"
                >
                  ثبت نهایی سفارش
                </Button>
              </div>
            )}
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
