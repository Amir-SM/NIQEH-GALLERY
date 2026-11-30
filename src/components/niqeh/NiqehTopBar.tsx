import {
  Bell,
  CheckCheck,
  Heart,
  Instagram,
  LogIn,
  Menu,
  PanelRightClose,
  Phone,
  Radio,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatedThemeIcon } from '@/components/ui/animated-theme-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { NiqehLogo } from '@/components/ui/niqeh-logo';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { HERO_MODEL_PORTRAIT, formatPersianNumber, formatToman } from '../../data/products';
import { GALLERY_NAV_ITEMS, NiqehNavTab, SupportConciergeIcon } from './NiqehSidebar';

interface NiqehTopBarProps {
  cartCount: number;
  wishlistCount: number;
  isDarkMode: boolean;
  isSidebarOpen: boolean;
  isUserMenuOpen: boolean;
  isAuthenticated: boolean;
  activeTab: NiqehNavTab | null;
  userName: string;
  userAvatar: string;
  onGoHome: () => void;
  onSelectTab: (tab: NiqehNavTab) => void;
  onToggleSidebar: () => void;
  onToggleTheme: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onProfileClick: () => void;
  onQuickMessage: (msg: string) => void;
}

const BASE_GOLD_18K_TOMAN = 6_620_000;

const STORE_NOTIFICATIONS = [
  {
    id: 'notice-hallmark',
    title: 'تضمین عیار استاندارد ۷۵۰',
    description: 'تمامی پلاک‌ها همراه با فاکتور رسمی مهر و امضا شده ارسال می‌شوند.',
    time: 'امروز',
    icon: ShieldCheck,
    iconTone: 'bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
  {
    id: 'notice-shipping',
    title: 'ارسال بیمه‌شده اختصاصی',
    description: 'سفارش‌های تهران و شهرستان با بیمه کامل مرسوله تحویل داده می‌شوند.',
    time: '۲ ساعت پیش',
    icon: Truck,
    iconTone: 'bg-sky-500/12 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
  },
  {
    id: 'notice-collection',
    title: 'مجموعه جدید پلاک‌های مینیمال',
    description: 'طراحی‌های جدید ۱۸ عیار با ضخامت یکنواخت به ویترین اضافه شد.',
    time: 'دیروز',
    icon: Sparkles,
    iconTone: 'bg-amber-500/12 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  },
];

export function NiqehTopBar({
  cartCount,
  wishlistCount,
  isDarkMode,
  isSidebarOpen,
  isUserMenuOpen,
  isAuthenticated,
  activeTab,
  userName,
  userAvatar,
  onGoHome,
  onSelectTab,
  onToggleSidebar,
  onToggleTheme,
  onOpenWishlist,
  onOpenCart,
  onProfileClick,
  onQuickMessage,
}: NiqehTopBarProps) {
  const [goldRateOpen, setGoldRateOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [hasUnreadNotice, setHasUnreadNotice] = useState(true);
  const [liveGoldPrice, setLiveGoldPrice] = useState(BASE_GOLD_18K_TOMAN);
  const [priceDelta, setPriceDelta] = useState(15_000);
  const [lastUpdated, setLastUpdated] = useState(() =>
    new Date().toLocaleTimeString('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      const steps = [-10_000, -5_000, 5_000, 10_000, 15_000];
      const delta = steps[Math.floor(Math.random() * steps.length)];
      setLiveGoldPrice((prev) => {
        const next = prev + delta;
        if (next < BASE_GOLD_18K_TOMAN - 80_000 || next > BASE_GOLD_18K_TOMAN + 80_000) {
          return BASE_GOLD_18K_TOMAN + delta;
        }
        return next;
      });
      setPriceDelta(delta);
      setLastUpdated(
        new Date().toLocaleTimeString('fa-IR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    }, 3500);

    return () => window.clearInterval(interval);
  }, []);

  const isUp = priceDelta >= 0;

  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip border-b border-neutral-200/60 bg-white/88 backdrop-blur-md transition-colors duration-200 dark:border-white/8 dark:bg-[#111319]/88">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 lg:px-8">
        {/* Start: Mobile Menu Toggle + NIQEH GALLERY Wordmark + Lightweight Desktop Nav */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5 lg:gap-8">
          <Tooltip>
            <TooltipTrigger
              onClick={onToggleSidebar}
              aria-label={isSidebarOpen ? 'بستن منوی گالری' : 'باز کردن منوی گالری'}
              aria-expanded={isSidebarOpen}
              className="group flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200/80 bg-white text-[#1D1F27] transition-colors hover:border-[#B23838]/40 hover:text-[#B23838] dark:border-slate-700/70 dark:bg-[#191D28] dark:text-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
            >
              {isSidebarOpen ? (
                <PanelRightClose
                  className="h-4 w-4 stroke-[1.8] transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                />
              ) : (
                <Menu
                  className="h-4 w-4 stroke-[1.8] transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                />
              )}
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {isSidebarOpen ? 'بستن منو' : 'باز کردن منو'}
            </TooltipContent>
          </Tooltip>

          <button
            type="button"
            onClick={onGoHome}
            aria-label="NIQEH GALLERY - گالری نیکه"
            className="group flex items-center gap-2.5 rounded-lg py-1 transition-opacity hover:opacity-85 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B23838] shrink-0"
          >
            <span className="hidden sm:flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#B23838] text-white transition-transform duration-200 group-hover:scale-[1.04]">
              <svg viewBox="0 0 34 36" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                <line x1="3" y1="3" x2="3" y2="33" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                <polygon points="2.5,3 10.6,3 31.5,33 23.4,33" fill="currentColor" />
                <line x1="31" y1="3" x2="31" y2="33" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
              </svg>
            </span>
            <span className="flex items-baseline gap-1.5 leading-none whitespace-nowrap">
              <NiqehLogo className="h-[13px] sm:h-[14px] w-auto text-[#111319] dark:text-slate-100" />
              <span className="hidden md:inline font-niqeh-display text-[10px] font-semibold tracking-[0.22em] text-neutral-400 dark:text-slate-500">
                GALLERY
              </span>
            </span>
          </button>

          {/* Lightweight Editorial Navigation Links */}
          <nav
            aria-label="منوی اصلی گالری"
            className="hidden lg:flex items-center gap-6"
          >
            {GALLERY_NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelectTab(item.id)}
                  className={`relative py-1 text-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B23838] ${
                    isActive
                      ? 'font-bold text-[#B23838] dark:text-[#E26A6A]'
                      : 'font-medium text-neutral-600 hover:text-[#111319] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#B23838] dark:bg-[#E26A6A]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* End: Live Gold Rate (after Mode icon from corner), Theme Toggle, Support (Desktop), Notifications, Wishlist, Cart, Profile */}
        <div className="relative flex min-w-0 items-center gap-1.5 sm:gap-3">
          {/* Live 18K Gold Price Trigger + Popover (Positioned cleanly after Theme Mode icon) */}
          <Popover open={goldRateOpen} onOpenChange={setGoldRateOpen}>
            <PopoverTrigger
              aria-label={`نرخ لحظه‌ای طلای ۱۸ عیار: ${formatToman(liveGoldPrice)}`}
              className={`group flex h-8.5 items-center gap-1.5 sm:gap-2 rounded-full border border-neutral-200/80 bg-neutral-50/80 px-2.5 sm:px-3 text-xs transition-colors hover:border-[#B23838]/40 dark:border-slate-700/70 dark:bg-[#191D28] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                goldRateOpen ? 'ring-1 ring-[#B23838]/50' : ''
              }`}
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>

              <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 xl:inline">
                طلای ۱۸ عیار
              </span>

              <span className="tabular-nums text-[11px] sm:text-xs font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                {formatPersianNumber(liveGoldPrice)}
                <span className="hidden sm:inline font-normal text-slate-500 dark:text-slate-400">
                  {' '}
                  تومان
                </span>
              </span>

              <span
                className={`hidden sm:inline-flex items-center ${
                  isUp
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
                aria-hidden="true"
              >
                {isUp ? (
                  <TrendingUp className="h-3.5 w-3.5" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5" />
                )}
              </span>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              sideOffset={10}
              className="neu-card w-72 rounded-2xl border border-white/60 p-4 text-right text-xs dark:border-slate-700/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  قیمت روز طلا (۱۸ عیار)
                </span>

                <Badge className="gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 hover:bg-emerald-500/15 dark:bg-emerald-500/20 dark:text-emerald-400">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <Radio className="h-3 w-3 animate-pulse" aria-hidden="true" />
                  <span>آنلاین</span>
                </Badge>
              </div>

              <div className="mt-3 space-y-2 rounded-xl border border-slate-200/70 bg-white/75 p-3 dark:border-slate-700/60 dark:bg-[#141721]/85">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    نرخ لحظه‌ای هر گرم
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 tabular-nums text-[11px] font-semibold ${
                      isUp
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isUp ? (
                      <TrendingUp className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <TrendingDown className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>
                      {isUp ? '+' : ''}
                      {formatPersianNumber(priceDelta)}
                    </span>
                  </span>
                </div>

                <div className="tabular-nums text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {formatToman(liveGoldPrice)}
                </div>

                <Separator className="bg-slate-200/70 dark:bg-slate-700/60" />

                <div className="flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500">
                  <span>به‌روزرسانی زنده</span>
                  <span className="tabular-nums">{lastUpdated}</span>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Animated Dark / Light Theme Switcher (Desktop/Tablet header; available in User Menu on mobile) */}
          <Tooltip>
            <TooltipTrigger
              onClick={onToggleTheme}
              aria-label={isDarkMode ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
              aria-pressed={isDarkMode}
              className="group relative hidden sm:flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border border-neutral-200/80 bg-white text-neutral-700 transition-colors hover:border-[#B23838]/40 hover:text-[#B23838] dark:border-slate-700/70 dark:bg-[#191D28] dark:text-slate-200 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
            >
              <AnimatedThemeIcon isDarkMode={isDarkMode} />
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {isDarkMode ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
            </TooltipContent>
          </Tooltip>

          {/* Desktop Support Popover (Telegram, Instagram & Phone with brand hover colors) */}
          <Popover open={supportOpen} onOpenChange={setSupportOpen}>
            <PopoverTrigger
              aria-label="پشتیبانی و ارتباط با گالری"
              className={`hidden lg:flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full border border-neutral-200/80 bg-white text-neutral-600 transition-colors hover:border-[#B23838]/40 hover:text-[#B23838] dark:border-slate-700/70 dark:bg-[#191D28] dark:text-slate-300 dark:hover:text-[#B23838] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                supportOpen ? 'text-[#B23838] ring-1 ring-[#B23838]/40' : ''
              }`}
            >
              <SupportConciergeIcon />
            </PopoverTrigger>
            <PopoverContent
              align="start"
              sideOffset={10}
              className="neu-card w-56 rounded-2xl border border-white/60 p-3.5 text-right text-xs dark:border-slate-700/60"
            >
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                پشتیبانی و ارتباط با گالری
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onQuickMessage('کانال تلگرام گالری: @niqeh_gold');
                    setSupportOpen(false);
                  }}
                  aria-label="تلگرام NIQEH"
                  className="neu-circle flex h-10 flex-1 items-center justify-center rounded-xl text-slate-500 transition-colors hover:text-[#229ED9] dark:text-slate-300 dark:hover:text-[#38B6F0] cursor-pointer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 -translate-x-[0.5px] fill-current"
                    aria-hidden="true"
                  >
                    <path d="M21.94 4.66c.2-.9-.32-1.26-.96-1.02L2.64 10.72c-.86.34-.85.83-.15 1.05l4.7 1.47 10.9-6.88c.51-.31.98-.14.6.2L9.86 14.53l-.34 4.86c.5 0 .72-.23 1-.5l2.39-2.32 4.97 3.67c.91.5 1.56.24 1.79-.84L21.94 4.66z" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onQuickMessage('صفحه اینستاگرام: @niqeh.gold');
                    setSupportOpen(false);
                  }}
                  aria-label="اینستاگرام NIQEH"
                  className="neu-circle flex h-10 flex-1 items-center justify-center rounded-xl text-slate-500 transition-colors hover:text-[#E1306C] dark:text-slate-300 dark:hover:text-[#F0568C] cursor-pointer"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onQuickMessage('مشاوره تلفنی کارگاه: ۰۲۱-۲۲۰۰۴۸۱۰');
                    setSupportOpen(false);
                  }}
                  aria-label="تماس با کارگاه"
                  className="neu-circle flex h-10 flex-1 items-center justify-center rounded-xl text-slate-500 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 cursor-pointer"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </PopoverContent>
          </Popover>

          {/* Notifications Button (Gallery & Order Notices via shadcn Popover) */}
          <Popover
            open={notificationsOpen}
            onOpenChange={(next) => {
              setNotificationsOpen(next);
              if (next) setHasUnreadNotice(false);
            }}
          >
            <PopoverTrigger
              aria-label="اعلان‌ها و پیام‌ها"
              className="relative p-1.5 text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] rounded-full"
            >
              <Bell
                className={`h-4.5 w-4.5 stroke-[1.7] transition-colors ${
                  notificationsOpen ? 'text-[#B23838]' : ''
                }`}
                aria-hidden="true"
              />
              {hasUnreadNotice && (
                <span
                  aria-hidden="true"
                  className={`absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#B23838] ring-2 ${
                    isUserMenuOpen
                      ? 'ring-[#EEF1F6] dark:ring-[#171a24] lg:ring-[#E3E8F2] lg:dark:ring-[#1D2230]'
                      : 'ring-[#EEF1F6] dark:ring-[#171a24]'
                  }`}
                />
              )}
            </PopoverTrigger>
            <PopoverContent
              align="start"
              sideOffset={10}
              className="neu-card w-80 rounded-2xl border border-white/60 p-4 text-right text-xs dark:border-slate-700/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  اعلان‌های گالری نیکه
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400">
                  <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>به‌روز</span>
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {STORE_NOTIFICATIONS.map((notice) => {
                  const NoticeIcon = notice.icon;
                  return (
                    <div
                      key={notice.id}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-white/75 p-2.5 dark:border-slate-700/60 dark:bg-[#141721]/85"
                    >
                      <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${notice.iconTone}`}>
                        <NoticeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {notice.title}
                          </span>
                          <span className="shrink-0 text-[10px] text-slate-400">
                            {notice.time}
                          </span>
                        </div>
                        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                          {notice.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>

          {/* Wishlist Button with shadcn Tooltip (Hidden on mobile; accessible in User Menu) */}
          <Tooltip>
            <TooltipTrigger
              onClick={onOpenWishlist}
              aria-label={`علاقه‌مندی‌ها (${formatPersianNumber(wishlistCount)} کالا)`}
              className="relative hidden sm:inline-flex p-1.5 text-slate-700 transition-colors hover:text-[#B23838] dark:text-slate-300 dark:hover:text-[#B23838] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] rounded-full"
            >
              <Heart className="h-4.5 w-4.5 stroke-[1.7]" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span
                  className={`absolute -left-1 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B23838] px-1 tabular-nums text-[9px] font-bold text-white ring-2 ${
                    isUserMenuOpen
                      ? 'ring-[#EEF1F6] dark:ring-[#171a24] lg:ring-[#E3E8F2] lg:dark:ring-[#1D2230]'
                      : 'ring-[#EEF1F6] dark:ring-[#171a24]'
                  }`}
                >
                  {formatPersianNumber(wishlistCount)}
                </span>
              )}
            </TooltipTrigger>
            <TooltipContent side="bottom">علاقه‌مندی‌ها</TooltipContent>
          </Tooltip>

          {/* Cart Button with shadcn Tooltip */}
          <Tooltip>
            <TooltipTrigger
              onClick={onOpenCart}
              aria-label={`سبد خرید (${formatPersianNumber(cartCount)} کالا)`}
              className="relative p-1.5 text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] rounded-full"
            >
              <ShoppingCart className="h-4.5 w-4.5 stroke-[1.7]" aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  className={`absolute -left-1 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B23838] px-1 tabular-nums text-[9px] font-bold text-white ring-2 ${
                    isUserMenuOpen
                      ? 'ring-[#EEF1F6] dark:ring-[#171a24] lg:ring-[#E3E8F2] lg:dark:ring-[#1D2230]'
                      : 'ring-[#EEF1F6] dark:ring-[#171a24]'
                  }`}
                >
                  {formatPersianNumber(cartCount)}
                </span>
              )}
            </TooltipTrigger>
            <TooltipContent side="bottom">سبد خرید</TooltipContent>
          </Tooltip>

          {/* Authenticated: User Profile Avatar | Guest: Login / Register Button */}
          {isAuthenticated ? (
            <Tooltip>
              <TooltipTrigger
                onClick={onProfileClick}
                aria-label={`منوی کاربری ${userName}`}
                aria-expanded={isUserMenuOpen}
                className="group flex items-center gap-2.5 rounded-full py-1 pr-1 sm:pr-2 pl-1 transition-opacity hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
              >
                <span className="hidden text-xs font-medium text-slate-700 group-hover:text-[#B23838] transition-colors dark:text-slate-300 lg:inline">
                  {userName}
                </span>
                <span
                  className={`neu-circle h-9 w-9 overflow-hidden rounded-full p-0.5 transition-all ${
                    isUserMenuOpen ? 'ring-2 ring-[#B23838]' : ''
                  }`}
                >
                  <img
                    src={userAvatar || HERO_MODEL_PORTRAIT}
                    alt={userName}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-full object-cover"
                  />
                </span>
              </TooltipTrigger>
              <TooltipContent side="bottom">منوی کاربری</TooltipContent>
            </Tooltip>
          ) : (
            <Button
              type="button"
              variant="ghost"
              onClick={onProfileClick}
              aria-label="ورود و ثبت‌نام"
              className="neu-pill h-9 rounded-full px-2.5 sm:px-3.5 text-xs font-semibold text-[#1D1F27] hover:bg-transparent hover:text-[#B23838] dark:text-slate-100 dark:hover:text-[#B23838] cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogIn className="h-3.5 w-3.5 text-[#B23838]" aria-hidden="true" />
              <span className="sm:hidden">ورود</span>
              <span className="hidden sm:inline">ورود / ثبت‌نام</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
