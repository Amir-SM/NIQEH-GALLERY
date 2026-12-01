import {
  CheckCircle2,
  Clock,
  CreditCard,
  Heart,
  MapPin,
  Package,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Truck,
  UserCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MinimalArrowLeft, MinimalArrowRight } from '@/components/ui/minimal-arrow';
import { Separator } from '@/components/ui/separator';
import { formatPersianNumber, formatToman } from '../../data/products';
import {
  CustomerOrder,
  DashboardSection,
  GoldPlaqueProduct,
  OrderStatus,
  UserProfile,
} from '../../types/store';

interface UserDashboardViewProps {
  section: DashboardSection;
  user: UserProfile;
  orders: CustomerOrder[];
  selectedOrderId: string;
  openOrderDetailNonce?: number;
  ordersListNonce?: number;
  wishlistProducts: GoldPlaqueProduct[];
  onChangeSection: (section: DashboardSection) => void;
  onSelectOrder: (orderId: string) => void;
  onSaveProfile: (updated: UserProfile) => void;
  onBrowseCollection: () => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: GoldPlaqueProduct) => void;
  onQuickAdd: (product: GoldPlaqueProduct) => void;
}

const STATUS_BADGE_CLASS: Record<OrderStatus, string> = {
  preparing:
    'bg-amber-500/12 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  shipping:
    'bg-sky-500/12 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  delivered:
    'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
};

export function UserDashboardView({
  section,
  user,
  orders,
  selectedOrderId,
  openOrderDetailNonce = 0,
  ordersListNonce = 0,
  wishlistProducts,
  onChangeSection,
  onSelectOrder,
  onSaveProfile,
  onBrowseCollection,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
}: UserDashboardViewProps) {
  const [orderFilter, setOrderFilter] = useState<'all' | OrderStatus>('all');
  const [trackingQuery, setTrackingQuery] = useState('');
  const [trackingFeedback, setTrackingFeedback] = useState('');
  const [isOrderDetailOpen, setIsOrderDetailOpen] = useState(false);

  // Account edit state
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [nationalId, setNationalId] = useState(user.nationalId);
  const [address, setAddress] = useState(user.address);
  const [postalCode, setPostalCode] = useState(user.postalCode);

  useEffect(() => {
    setFullName(user.fullName);
    setPhone(user.phone);
    setEmail(user.email);
    setNationalId(user.nationalId);
    setAddress(user.address);
    setPostalCode(user.postalCode);
  }, [user]);

  useEffect(() => {
    if (openOrderDetailNonce > 0) {
      setTrackingFeedback('');
      setIsOrderDetailOpen(true);
    }
  }, [openOrderDetailNonce]);

  useEffect(() => {
    if (ordersListNonce > 0) {
      setIsOrderDetailOpen(false);
    }
  }, [ordersListNonce]);

  const activeOrder =
    orders.find((o) => o.id === selectedOrderId) || orders[0] || null;

  const filteredOrders = orders.filter(
    (order) => orderFilter === 'all' || order.status === orderFilter
  );

  const handleTrackingSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = trackingQuery.trim().toLowerCase();
    if (!q) {
      setTrackingFeedback('');
      return;
    }
    const found = orders.find(
      (o) =>
        o.code.toLowerCase().includes(q) ||
        o.trackingNumber.toLowerCase().includes(q)
    );
    if (found) {
      setTrackingFeedback('');
      onSelectOrder(found.id);
      setIsOrderDetailOpen(true);
    } else {
      setTrackingFeedback('سفارشی با این کد پیگیری یافت نشد.');
    }
  };

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...user,
      fullName: fullName.trim() || user.fullName,
      phone: phone.trim() || user.phone,
      email: email.trim() || user.email,
      nationalId: nationalId.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
    });
  };

  return (
    <section className="bg-transparent py-2 sm:py-4">
      <div className="mx-auto max-w-[1160px] space-y-6">
        {/* Top Dashboard Header & Quick Section Switcher */}
        <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 dark:border-slate-700/70 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#B23838]">
              پنل اختصاصی مشتریان NIQEH
            </p>
            <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
              {section === 'overview' && `خوش آمدید، ${user.fullName}`}
              {section === 'orders' &&
                (isOrderDetailOpen && activeOrder
                  ? `سفارش‌های من — جزئیات سفارش #${activeOrder.code}`
                  : 'سفارش‌های من')}
              {section === 'wishlist' && 'لیست علاقه‌مندی‌ها'}
              {section === 'account' && 'ویرایش اطلاعات حساب کاربری'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#EAEFF3] p-1 dark:bg-[#1B1F2B]">
            {(
              [
                { id: 'overview', label: 'نمای کلی' },
                { id: 'orders', label: 'سفارش‌های من' },
                { id: 'wishlist', label: 'علاقه‌مندی‌ها' },
                { id: 'account', label: 'ویرایش اکانت' },
              ] as { id: DashboardSection; label: string }[]
            ).map((tab) => {
              const active = section === tab.id;
              return (
                <Button
                  key={tab.id}
                  type="button"
                  size="sm"
                  variant={active ? 'secondary' : 'ghost'}
                  aria-pressed={active}
                  onClick={() => {
                    if (tab.id === 'orders') {
                      setIsOrderDetailOpen(false);
                    }
                    onChangeSection(tab.id);
                  }}
                  className={`h-8 rounded-xl px-3 text-xs font-medium whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs hover:bg-white dark:bg-[#282E40] dark:text-white dark:hover:bg-[#282E40]'
                      : 'text-slate-600 hover:bg-transparent hover:text-slate-900 dark:text-slate-400 dark:hover:bg-transparent dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </Button>
              );
            })}
          </div>
        </div>

        {/* OVERVIEW SECTION */}
        {section === 'overview' && (
          <div className="space-y-6">
            {/* Active / Latest Order Highlight + Account Quick Summary */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {activeOrder ? (
                <Card className="neu-card rounded-3xl border-0 p-6 ring-0 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="tabular-nums text-sm font-bold text-slate-900 dark:text-slate-100">
                        سفارش #{activeOrder.code}
                      </span>
                      <Badge className={STATUS_BADGE_CLASS[activeOrder.status]}>
                        {activeOrder.statusLabel}
                      </Badge>
                    </div>
                    <span className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
                      {activeOrder.createdAt}
                    </span>
                  </div>

                  {/* Stepper Preview */}
                  <div className="mt-5 grid grid-cols-5 gap-2">
                    {activeOrder.steps.map((step, idx) => (
                      <div key={step.id} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full transition-colors ${
                            step.completed
                              ? 'bg-emerald-500'
                              : step.current
                                ? 'bg-[#B23838]'
                                : 'bg-slate-200 dark:bg-slate-700'
                          }`}
                        />
                        <p className="truncate text-[10px] font-medium text-slate-600 dark:text-slate-400">
                          {formatPersianNumber(idx + 1)}. {step.title}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/70 p-4 dark:bg-[#141721]/80">
                    <div className="flex items-center gap-3">
                      <img
                        src={activeOrder.items[0]?.image}
                        alt={activeOrder.items[0]?.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {activeOrder.items[0]?.name}
                          {activeOrder.items.length > 1
                            ? ` و ${formatPersianNumber(activeOrder.items.length - 1)} کالا دیگر`
                            : ''}
                        </p>
                        <p className="mt-0.5 tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                          تحویل تخمینی: {activeOrder.estimatedDelivery}
                        </p>
                      </div>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        onSelectOrder(activeOrder.id);
                        setIsOrderDetailOpen(true);
                        onChangeSection('orders');
                      }}
                      className="rounded-full bg-[#B23838] px-4 text-xs font-medium text-white hover:bg-[#922828] cursor-pointer"
                    >
                      <span>جزئیات و پیگیری</span>
                      <MinimalArrowLeft className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ) : (
                <Card className="neu-card flex flex-col items-center justify-center rounded-3xl border-0 p-8 text-center ring-0 lg:col-span-7">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    هنوز سفارشی ثبت نشده است.
                  </p>
                  <Button
                    type="button"
                    onClick={onBrowseCollection}
                    className="mt-4 rounded-full bg-[#B23838] px-5 text-xs text-white"
                  >
                    مشاهده مجموعه پلاک‌ها
                  </Button>
                </Card>
              )}

              {/* Account Quick Card */}
              <Card className="neu-card flex flex-col justify-between rounded-3xl border-0 p-6 ring-0 lg:col-span-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      مشخصات تحویل پیش‌فرض
                    </h2>
                    <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  </div>

                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {user.fullName}
                    </p>
                    <p className="tabular-nums">{user.phone}</p>
                    <p>{user.email}</p>
                    <p className="leading-relaxed">{user.address}</p>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onChangeSection('account')}
                  className="mt-5 h-9 w-full rounded-full border-slate-200 bg-white/75 text-xs font-medium text-slate-800 hover:bg-white dark:border-slate-700 dark:bg-[#141721] dark:text-slate-200 cursor-pointer"
                >
                  ویرایش اطلاعات حساب
                </Button>
              </Card>
            </div>
          </div>
        )}

        {/* MY ORDERS (MERGED LIST + DETAILS & TRACKING) SECTION */}
        {section === 'orders' && (
          <div className="space-y-6">
            {!isOrderDetailOpen || !activeOrder ? (
              <div className="space-y-5">
                {/* Tracking Search & Status Filter Toolbar */}
                <Card className="neu-card rounded-3xl border-0 p-4 ring-0 sm:p-5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EAEFF3] p-1 dark:bg-[#1B1F2B]">
                      {(
                        [
                          { id: 'all', label: 'همه سفارش‌ها' },
                          { id: 'preparing', label: 'در حال ساخت' },
                          { id: 'shipping', label: 'در مسیر ارسال' },
                          { id: 'delivered', label: 'تحویل‌شده' },
                        ] as { id: 'all' | OrderStatus; label: string }[]
                      ).map((item) => {
                        const active = orderFilter === item.id;
                        return (
                          <Button
                            key={item.id}
                            type="button"
                            size="sm"
                            variant={active ? 'secondary' : 'ghost'}
                            aria-pressed={active}
                            onClick={() => setOrderFilter(item.id)}
                            className={`h-7 rounded-lg px-3 text-xs font-medium cursor-pointer ${
                              active
                                ? 'bg-white text-slate-900 shadow-xs dark:bg-[#282E40] dark:text-white'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {item.label}
                          </Button>
                        );
                      })}
                    </div>

                    <form
                      onSubmit={handleTrackingSearch}
                      className="flex flex-1 items-center gap-2 lg:max-w-md lg:justify-end"
                    >
                      <div className="relative flex-1">
                        <Search
                          className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <Input
                          type="text"
                          value={trackingQuery}
                          onChange={(e) => {
                            setTrackingQuery(e.target.value);
                            if (trackingFeedback) setTrackingFeedback('');
                          }}
                          placeholder="جستجو با شماره سفارش (ZAR-1042) یا کد مرسوله"
                          className="h-9 rounded-xl border-slate-200 bg-white pr-9 pl-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                        />
                      </div>
                      <Button
                        type="submit"
                        size="sm"
                        className="h-9 rounded-xl bg-[#B23838] px-4 text-xs text-white hover:bg-[#922828] cursor-pointer"
                      >
                        پیگیری
                      </Button>
                    </form>
                  </div>

                  {trackingFeedback && (
                    <p
                      role="alert"
                      className="mt-2.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {trackingFeedback}
                    </p>
                  )}
                </Card>

                <div className="flex items-center justify-between px-1">
                  <span className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
                    نمایش {formatPersianNumber(filteredOrders.length)} سفارش
                  </span>
                </div>

                {filteredOrders.length === 0 ? (
                  <Card className="neu-card rounded-3xl border-0 p-12 text-center ring-0">
                    <Package
                      className="mx-auto h-8 w-8 text-slate-400"
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                      سفارشی در این وضعیت وجود ندارد.
                    </p>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {filteredOrders.map((order) => (
                      <Card
                        key={order.id}
                        className="neu-card rounded-3xl border-0 p-5 ring-0"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3.5">
                            <img
                              src={order.items[0]?.image}
                              alt={order.items[0]?.name}
                              referrerPolicy="no-referrer"
                              className="h-14 w-14 shrink-0 rounded-2xl object-cover shadow-xs"
                            />
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="tabular-nums text-sm font-bold text-slate-900 dark:text-slate-100">
                                  #{order.code}
                                </span>
                                <Badge className={STATUS_BADGE_CLASS[order.status]}>
                                  {order.statusLabel}
                                </Badge>
                              </div>
                              <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                                {order.items.map((i) => i.name).join('، ')}
                              </p>
                              <p className="mt-0.5 tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                                {order.createdAt} — کد رهگیری: {order.trackingNumber}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                            <span className="tabular-nums text-sm font-bold text-slate-900 dark:text-slate-100">
                              {formatToman(order.totalToman)}
                            </span>
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => {
                                onSelectOrder(order.id);
                                setIsOrderDetailOpen(true);
                              }}
                              className="rounded-full bg-slate-900 px-4 text-xs font-medium text-white hover:!bg-[#B23838] dark:bg-[#B23838] dark:hover:!bg-[#922828] cursor-pointer"
                            >
                              <span>جزئیات و پیگیری</span>
                              <MinimalArrowLeft className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Back to My Orders + Order Switcher & Tracking Search */}
                <Card className="neu-card rounded-3xl border-0 p-4 ring-0 sm:p-5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setIsOrderDetailOpen(false)}
                        className="h-9 rounded-full border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#B23838] dark:border-slate-700 dark:bg-[#141721] dark:text-slate-200 cursor-pointer"
                      >
                        <MinimalArrowRight className="h-4 w-4" />
                        <span>بازگشت به لیست سفارش‌های من</span>
                      </Button>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {orders.map((order) => {
                          const active = activeOrder.id === order.id;
                          return (
                            <Button
                              key={order.id}
                              type="button"
                              size="sm"
                              variant={active ? 'default' : 'outline'}
                              aria-pressed={active}
                              onClick={() => {
                                setTrackingFeedback('');
                                onSelectOrder(order.id);
                              }}
                              className={`h-8 rounded-full px-3 tabular-nums text-xs cursor-pointer ${
                                active
                                  ? 'bg-[#B23838] text-white hover:bg-[#922828]'
                                  : 'border-slate-200 bg-white/70 text-slate-700 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-300'
                              }`}
                            >
                              <span dir="ltr" className="inline-block">#{order.code}</span>
                            </Button>
                          );
                        })}
                      </div>
                    </div>

                    <form
                      onSubmit={handleTrackingSearch}
                      className="flex items-center gap-2 lg:w-72"
                    >
                      <div className="relative flex-1">
                        <Search
                          className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <Input
                          type="text"
                          value={trackingQuery}
                          onChange={(e) => {
                            setTrackingQuery(e.target.value);
                            if (trackingFeedback) setTrackingFeedback('');
                          }}
                          placeholder="جستجو با شماره سفارش یا کد مرسوله"
                          className="h-9 rounded-xl border-slate-200 bg-white pr-9 pl-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                        />
                      </div>
                      <Button
                        type="submit"
                        size="sm"
                        className="h-9 rounded-xl bg-[#B23838] px-4 text-xs text-white hover:bg-[#922828] cursor-pointer"
                      >
                        پیگیری
                      </Button>
                    </form>
                  </div>
                  {trackingFeedback && (
                    <p
                      role="alert"
                      className="mt-2.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {trackingFeedback}
                    </p>
                  )}
                </Card>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Timeline & Courier Status (7 cols) */}
                <Card className="neu-card rounded-3xl border-0 p-6 ring-0 lg:col-span-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h2 className="tabular-nums text-base font-bold text-slate-900 dark:text-slate-100">
                          وضعیت سفارش #{activeOrder.code}
                        </h2>
                        <Badge className={STATUS_BADGE_CLASS[activeOrder.status]}>
                          {activeOrder.statusLabel}
                        </Badge>
                      </div>
                      <p className="mt-1 tabular-nums text-xs text-slate-500 dark:text-slate-400">
                        کد رهگیری مرسوله: {activeOrder.trackingNumber} —{' '}
                        {activeOrder.courierName}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/75 px-3 py-2 text-left text-[11px] dark:bg-[#141721]">
                      <span className="block text-slate-500 dark:text-slate-400">
                        زمان تحویل
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {activeOrder.estimatedDelivery}
                      </span>
                    </div>
                  </div>

                  <Separator className="my-5 bg-slate-200/70 dark:bg-slate-700/60" />

                  {/* Vertical 5-Stage Workshop & Courier Timeline */}
                  <div className="space-y-5">
                    {activeOrder.steps.map((step, index) => {
                      const isLast = index === activeOrder.steps.length - 1;
                      return (
                        <div key={step.id} className="relative flex gap-3.5">
                          {!isLast && (
                            <span
                              aria-hidden="true"
                              className={`absolute right-[13px] top-7 h-[calc(100%-8px)] w-[2px] ${
                                step.completed
                                  ? 'bg-emerald-500/70'
                                  : 'bg-slate-200 dark:bg-slate-700'
                              }`}
                            />
                          )}
                          <span
                            className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                              step.completed
                                ? 'bg-emerald-500 text-white'
                                : step.current
                                  ? 'bg-[#B23838] text-white ring-4 ring-[#B23838]/20'
                                  : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                            }`}
                          >
                            {step.completed ? (
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            ) : step.current ? (
                              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </span>

                          <div className="flex-1 pb-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p
                                className={`text-xs font-bold ${
                                  step.completed || step.current
                                    ? 'text-slate-900 dark:text-slate-100'
                                    : 'text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                {step.title}
                              </p>
                              {step.timestamp && (
                                <span className="tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                                  {step.timestamp}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                {/* Order Items, Recipient & Official Invoice (5 cols) */}
                <div className="space-y-5 lg:col-span-5">
                  <Card className="neu-card rounded-3xl border-0 p-5 ring-0">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      اقلام سفارش و شناسنامه
                    </h3>

                    <div className="mt-4 space-y-3">
                      {activeOrder.items.map((item) => (
                        <div
                          key={item.cartId}
                          className="flex items-start gap-3 rounded-2xl bg-white/75 p-3 dark:bg-[#141721]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="h-14 w-14 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                                {item.name}
                              </p>
                              <span className="tabular-nums text-[11px] font-medium text-slate-500">
                                × {formatPersianNumber(item.quantity)}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                              {item.finish}، {item.chain}
                            </p>
                            <p className="mt-0.5 tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                              وزن: {formatPersianNumber(item.weightGrams)} گرم، عیار ۷۵۰
                            </p>
                            {item.engravingText && (
                              <p className="mt-1 text-[11px] font-semibold text-[#B23838]">
                                حکاکی لیزری: «{item.engravingText}»
                              </p>
                            )}
                            <p className="mt-1.5 tabular-nums text-xs font-bold text-slate-900 dark:text-slate-100">
                              {formatToman(item.unitPriceToman * item.quantity)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator className="my-4 bg-slate-200/70 dark:bg-slate-700/60" />

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-600 dark:text-slate-400">
                        <span>جمع کالاها</span>
                        <span className="tabular-nums">
                          {formatToman(activeOrder.subtotalToman)}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-600 dark:text-slate-400">
                        <span>ارسال رایگان به سراسر کشور</span>
                        <span className="tabular-nums">
                          {activeOrder.shippingFeeToman === 0
                            ? 'رایگان'
                            : formatToman(activeOrder.shippingFeeToman)}
                        </span>
                      </div>
                      <div className="flex justify-between pt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                        <span>مبلغ نهایی فاکتور</span>
                        <span className="tabular-nums">
                          {formatToman(activeOrder.totalToman)}
                        </span>
                      </div>
                    </div>
                  </Card>

                  <Card className="neu-card rounded-3xl border-0 p-5 ring-0 space-y-3 text-xs">
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                      <MapPin className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                      <span>نشانی و مشخصات تحویل‌گیرنده</span>
                    </div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      {activeOrder.recipientName} —{' '}
                      <span className="tabular-nums">{activeOrder.recipientPhone}</span>
                    </p>
                    <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                      {activeOrder.address}
                    </p>
                    <p className="tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                      کد پستی: {activeOrder.postalCode}
                    </p>

                    <Separator className="bg-slate-200/70 dark:bg-slate-700/60" />

                    <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                        {activeOrder.paymentMethod}
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        بیمه کامل مرسوله
                      </span>
                    </div>
                  </Card>
                </div>
              </div>
              </div>
            )}
          </div>
        )}

        {/* WISHLIST SECTION */}
        {section === 'wishlist' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
                {formatPersianNumber(wishlistProducts.length)} پلاک ذخیره‌شده در علاقه‌مندی‌ها
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onBrowseCollection}
                className="h-8 rounded-full border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 hover:text-[#B23838] dark:border-slate-700 dark:bg-[#1D212F] dark:text-slate-200 cursor-pointer"
              >
                <span>مشاهده همه مدل‌ها</span>
                <MinimalArrowLeft className="h-4 w-4" />
              </Button>
            </div>

            {wishlistProducts.length === 0 ? (
              <Card className="neu-card rounded-3xl border-0 px-6 py-14 text-center ring-0">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#B23838]/10 text-[#B23838]">
                  <Heart className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                  لیست علاقه‌مندی‌های شما خالی است.
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  پلاک‌های محبوب خود را با کلیک روی آیکون قلب ذخیره کنید.
                </p>
                <div className="mt-5">
                  <Button
                    type="button"
                    onClick={onBrowseCollection}
                    className="neu-red-btn h-9 rounded-full px-5 text-xs font-semibold text-white cursor-pointer"
                  >
                    مرور مجموعه پلاک‌ها
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {wishlistProducts.map((product) => (
                  <Card
                    key={product.id}
                    className="group flex flex-col justify-between gap-0 overflow-hidden rounded-[24px] border border-slate-200/80 bg-white p-0 ring-0 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700/60 dark:bg-[#1D212F]"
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
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label={`حذف ${product.name} از علاقه‌مندی‌ها`}
                          className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#B23838] shadow-sm backdrop-blur-xs transition-transform duration-150 hover:scale-105 dark:bg-[#191D29]/90 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <CardContent className="flex-1 px-5 pt-4 pb-3.5">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span>{product.categoryLabel}</span>
                          <span aria-hidden="true" className="h-2.5 w-px bg-slate-300 dark:bg-slate-600" />
                          <span className="tabular-nums">
                            {formatPersianNumber(product.weightGrams)} گرم
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="mt-1.5 block text-right text-sm font-bold text-slate-900 transition-colors hover:text-[#B23838] dark:text-slate-100 cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </CardContent>
                    </div>

                    <CardFooter className="flex items-center justify-between gap-2 rounded-none border-t border-slate-100 bg-slate-50/60 p-4 dark:border-slate-700/60 dark:bg-[#171B26]/70 sm:px-5 sm:py-4">
                      <span className="tabular-nums text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {formatToman(product.priceToman)}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => onSelectProduct(product)}
                          className="h-8 rounded-full border-slate-200 bg-white px-3 text-[11px] font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#222738] dark:text-slate-200 cursor-pointer"
                        >
                          جزئیات
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => onQuickAdd(product)}
                          className="h-8 gap-1 rounded-full bg-slate-900 px-3 text-[11px] font-semibold text-white hover:bg-[#B23838] dark:bg-[#B23838] dark:hover:bg-[#922828] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          <span>افزودن</span>
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* EDIT ACCOUNT SECTION */}
        {section === 'account' && (
          <Card className="neu-card rounded-3xl border-0 p-6 ring-0 sm:p-8">
            <form onSubmit={handleAccountSubmit} className="space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar}
                  alt={user.fullName}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-full object-cover ring-2 ring-white dark:ring-slate-700"
                />
                <div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {user.fullName}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    اطلاعات ثبت‌شده برای صدور فاکتور رسمی مهر و امضاشده و ارسال رایگان به سراسر کشور استفاده می‌شود.
                  </p>
                </div>
              </div>

              <Separator className="bg-slate-200/70 dark:bg-slate-700/60" />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="acc-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    نام و نام خانوادگی
                  </label>
                  <Input
                    id="acc-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="acc-phone"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    شماره موبایل
                  </label>
                  <Input
                    id="acc-phone"
                    type="tel"
                    dir="ltr"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-left tabular-nums text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="acc-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    ایمیل
                  </label>
                  <Input
                    id="acc-email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-left text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="acc-nid"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    کد ملی (جهت صدور شناسنامه رسمی)
                  </label>
                  <Input
                    id="acc-nid"
                    type="text"
                    dir="ltr"
                    inputMode="numeric"
                    maxLength={10}
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-left tabular-nums text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="acc-address"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    آدرس کامل تحویل سفارش
                  </label>
                  <Input
                    id="acc-address"
                    type="text"
                    autoComplete="street-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="acc-postal"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    کد پستی ۱۰ رقمی
                  </label>
                  <Input
                    id="acc-postal"
                    type="text"
                    dir="ltr"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={10}
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="h-10 rounded-xl border-slate-200 bg-white px-3.5 text-left tabular-nums text-xs text-slate-900 dark:border-slate-700 dark:bg-[#141721] dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onChangeSection('overview')}
                  className="h-10 rounded-full border-slate-200 px-5 text-xs dark:border-slate-700 cursor-pointer"
                >
                  بازگشت
                </Button>
                <Button
                  type="submit"
                  className="h-10 rounded-full bg-[#B23838] px-6 text-xs font-semibold text-white hover:bg-[#922828] cursor-pointer"
                >
                  ذخیره تغییرات حساب
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </section>
  );
}
