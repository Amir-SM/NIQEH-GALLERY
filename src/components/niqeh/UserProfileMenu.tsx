import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatedThemeIcon } from '@/components/ui/animated-theme-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { formatPersianNumber } from '../../data/products';
import { DashboardSection, UserProfile } from '../../types/store';

interface UserProfileMenuProps {
  isOpen: boolean;
  isAuthenticated: boolean;
  isDarkMode: boolean;
  user: UserProfile;
  ordersCount: number;
  wishlistCount: number;
  activeSection: DashboardSection;
  isDashboardActive: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onSelectSection: (section: DashboardSection) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
}

type MenuIconType = 'dashboard' | 'orders' | 'tracking' | 'wishlist' | 'account';

const MENU_ITEMS: {
  id: DashboardSection;
  label: string;
  icon: MenuIconType;
}[] = [
  { id: 'overview', label: 'داشبورد کاربر', icon: 'dashboard' },
  { id: 'orders', label: 'سفارش‌های من', icon: 'orders' },
  { id: 'tracking', label: 'جزئیات و پیگیری سفارش', icon: 'tracking' },
  { id: 'wishlist', label: 'علاقه‌مندی‌ها', icon: 'wishlist' },
  { id: 'account', label: 'ویرایش اکانت', icon: 'account' },
];

function MenuDuotoneIcon({
  type,
  active,
}: {
  type: MenuIconType;
  active: boolean;
}) {
  const fillOpacity = active ? 0.22 : 0.12;

  switch (type) {
    case 'dashboard':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="3"
            width="8"
            height="10"
            rx="2.5"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <rect
            x="13.5"
            y="3"
            width="7.5"
            height="6"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <rect
            x="13.5"
            y="11.5"
            width="7.5"
            height="9.5"
            rx="2.5"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <rect
            x="3"
            y="15.5"
            width="8"
            height="5.5"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.65"
          />
        </svg>
      );

    case 'orders':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M4.5 9.2C4.5 7.98 5.48 7 6.7 7H17.3C18.52 7 19.5 7.98 19.5 9.2L20.35 17.6C20.5 19.12 19.31 20.5 17.78 20.5H6.22C4.69 20.5 3.5 19.12 3.65 17.6L4.5 9.2Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M8.75 7V6.25C8.75 4.46 10.21 3 12 3C13.79 3 15.25 4.46 15.25 6.25V7"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path
            d="M9.5 12.25H14.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'tracking':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M17.5 10.5C17.5 14.2 12 19.2 12 19.2C12 19.2 6.5 14.2 6.5 10.5C6.5 7.46 8.96 5 12 5C15.04 5 17.5 7.46 17.5 10.5Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="10.25"
            r="2.1"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M5 20.75H19"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'wishlist':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M12 20.2C12 20.2 4 15.15 4 9.35C4 6.65 6.1 4.5 8.72 4.5C10.22 4.5 11.46 5.22 12 6.28C12.54 5.22 13.78 4.5 15.28 4.5C17.9 4.5 20 6.65 20 9.35C20 15.15 12 20.2 12 20.2Z"
            fill="currentColor"
            fillOpacity={active ? 0.28 : 0.12}
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.6 8.4C7.95 7.6 8.65 7.1 9.5 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'account':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <circle
            cx="10.5"
            cy="7.5"
            r="3.5"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M4 19.25C4 16.25 6.9 14 10.5 14C11.45 14 12.35 14.16 13.15 14.44"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path
            d="M15.2 19.6L19.65 15.15C20.12 14.68 20.12 13.92 19.65 13.45C19.18 12.98 18.42 12.98 17.95 13.45L13.5 17.9V20H15.2V19.6Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function UserProfileMenu({
  isOpen,
  isAuthenticated,
  isDarkMode,
  user,
  ordersCount,
  wishlistCount,
  activeSection,
  isDashboardActive,
  onClose,
  onToggleTheme,
  onSelectSection,
  onOpenAuth,
  onLogout,
}: UserProfileMenuProps) {
  const [isCompactViewport, setIsCompactViewport] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 1023px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const menuBody = (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#1D1F27] dark:text-slate-100">
            حساب کاربری
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="بستن منوی کاربر"
            className="neu-circle h-7 w-7 rounded-full text-slate-500 hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        {/* User Profile Card */}
        <div className="neu-card rounded-2xl p-3.5 text-right">
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={isAuthenticated ? user.fullName : 'پروفایل مهمان'}
              referrerPolicy="no-referrer"
              className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-white/80 dark:ring-slate-700"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[#1D1F27] dark:text-slate-100">
                {isAuthenticated ? user.fullName : 'کاربر مهمان'}
              </p>
              <p className="mt-0.5 truncate tabular-nums text-[11px] text-[#7F8699] dark:text-slate-400">
                {isAuthenticated ? user.phone : 'برای دسترسی وارد شوید'}
              </p>
            </div>
          </div>

          {isAuthenticated && (
            <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2.5 text-[10px] text-slate-500 dark:border-slate-700/60 dark:text-slate-400">
              <span>عضویت: {user.memberSince}</span>
              <Badge
                variant="secondary"
                className="bg-emerald-500/12 px-2 py-0 text-[10px] font-medium text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
              >
                احرازشده
              </Badge>
            </div>
          )}
        </div>

        {/* Profile Navigation */}
        <nav aria-label="منوی پروفایل کاربر" className="flex flex-col gap-1.5">
          {MENU_ITEMS.map((item) => {
            const active = isDashboardActive && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  onSelectSection(item.id);
                  if (isCompactViewport) onClose();
                }}
                className={`group flex items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-right text-xs transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                  active
                    ? 'neu-card font-bold text-[#B23838]'
                    : 'font-medium text-slate-600 hover:bg-white/60 hover:text-[#1D1F27] dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      active
                        ? 'bg-[#B23838]/12 text-[#B23838]'
                        : 'bg-slate-200/60 text-slate-600 group-hover:bg-white group-hover:text-[#B23838] dark:bg-slate-800/80 dark:text-slate-300 dark:group-hover:bg-slate-700/80'
                    }`}
                  >
                    <MenuDuotoneIcon type={item.icon} active={active} />
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>

                {item.id === 'orders' && ordersCount > 0 && (
                  <span
                    className={`tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-[#B23838]/12 text-[#B23838]'
                        : 'bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {formatPersianNumber(ordersCount)}
                  </span>
                )}

                {item.id === 'wishlist' && wishlistCount > 0 && (
                  <span
                    className={`tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-[#B23838]/12 text-[#B23838]'
                        : 'bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {formatPersianNumber(wishlistCount)}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Theme Switcher & Auth / Sign Out Controls */}
      <div className="space-y-2 pt-2">
        <Separator className="bg-slate-300/60 dark:bg-slate-700/60" />

        <button
          type="button"
          onClick={onToggleTheme}
          aria-pressed={isDarkMode}
          aria-label={isDarkMode ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
          className="sm:hidden group flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-right text-xs font-medium text-slate-700 transition-colors hover:bg-white/60 hover:text-[#1D1F27] dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
        >
          <span className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-200/60 dark:bg-slate-800/80">
              <AnimatedThemeIcon isDarkMode={isDarkMode} />
            </span>
            <span>{isDarkMode ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}</span>
          </span>
          <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {isDarkMode ? 'تاریک' : 'روشن'}
          </span>
        </button>

        {!isAuthenticated ? (
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              onOpenAuth('login');
              if (isCompactViewport) onClose();
            }}
            className="flex h-10 w-full items-center justify-start gap-2.5 rounded-xl px-2.5 text-xs font-medium text-slate-700 hover:bg-white/60 hover:text-[#1D1F27] dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white cursor-pointer"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#B23838]/10 text-[#B23838]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-[17px] w-[17px]"
                aria-hidden="true"
              >
                <path
                  d="M14 4.5H17.5C18.88 4.5 20 5.62 20 7V17C20 18.38 18.88 19.5 17.5 19.5H14"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
                <path
                  d="M10.5 8.5L14.5 12L10.5 15.5M14 12H4"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>ورود و ثبت‌نام</span>
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            onClick={onLogout}
            className="flex h-10 w-full items-center justify-start gap-2.5 rounded-xl px-2.5 text-xs font-medium text-rose-600 hover:bg-rose-500/10 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 cursor-pointer"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-[17px] w-[17px]"
                aria-hidden="true"
              >
                <path
                  d="M10 4.5H6.5C5.12 4.5 4 5.62 4 7V17C4 18.38 5.12 19.5 6.5 19.5H10"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
                <path
                  d="M15.5 8.5L19.5 12L15.5 15.5M19 12H9"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>خروج از حساب</span>
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Left-Side Dedicated User Menu */}
      <aside
        aria-label="منوی پروفایل کاربر"
        aria-hidden={!isOpen}
        className={`hidden lg:flex lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] shrink-0 flex-col bg-transparent transition-all duration-300 ease-out overflow-hidden ${
          isOpen
            ? 'w-[244px] px-5 py-5 opacity-100'
            : 'pointer-events-none w-0 px-0 py-0 opacity-0'
        }`}
      >
        <div className="h-full w-[204px] overflow-y-auto">{menuBody}</div>
      </aside>

      {/* Mobile & Tablet Left Sheet */}
      <Sheet
        open={isOpen && isCompactViewport}
        onOpenChange={(open) => {
          if (!open) onClose();
        }}
      >
        <SheetContent
          side="left"
          showCloseButton={false}
          dir="rtl"
          aria-label="منوی کاربر"
          className="w-[272px] bg-[#E3E8F2] p-5 dark:bg-[#1D2230] border-r border-slate-200/70 dark:border-slate-800"
        >
          {menuBody}
        </SheetContent>
      </Sheet>
    </>
  );
}
