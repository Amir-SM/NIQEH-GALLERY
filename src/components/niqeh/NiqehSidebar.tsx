import { Instagram, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { NiqehLogo } from '@/components/ui/niqeh-logo';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

export type NiqehNavTab = 'explore' | 'collection' | 'about' | 'faq';

interface NiqehSidebarProps {
  isOpen: boolean;
  activeTab: NiqehNavTab | null;
  onSelectTab: (tab: NiqehNavTab) => void;
  onClose: () => void;
  onQuickMessage: (msg: string) => void;
}

const NAV_ITEMS: {
  id: NiqehNavTab;
  label: string;
}[] = [
  { id: 'explore', label: 'ویترین' },
  { id: 'collection', label: 'پلاک‌ها' },
  { id: 'about', label: 'آشنایی با گالری' },
  { id: 'faq', label: 'سوالات متداول' },
];

function SidebarDuotoneIcon({
  type,
  active,
}: {
  type: NiqehNavTab;
  active: boolean;
}) {
  const fillOpacity = active ? 0.24 : 0.12;

  switch (type) {
    case 'explore':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M6.8 4.5H17.2L20.8 9.4L12 19.8L3.2 9.4L6.8 4.5Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M3.4 9.4H20.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9.2 4.5L7.8 9.4L12 19.6L16.2 9.4L14.8 4.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'collection':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="4.75"
            r="1.75"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <rect
            x="6.5"
            y="8"
            width="11"
            height="13"
            rx="2.6"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M10 12.25H14M12 12.25V16.75"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'about':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M4.5 20H19.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path
            d="M6.25 20V11C6.25 7.82 8.82 5.25 12 5.25C15.18 5.25 17.75 7.82 17.75 11V20"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M9.75 20V14C9.75 12.76 10.76 11.75 12 11.75C13.24 11.75 14.25 12.76 14.25 14V20"
            stroke="currentColor"
            strokeWidth="1.55"
          />
          <circle cx="12" cy="3.2" r="1" fill="currentColor" />
        </svg>
      );

    case 'faq':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[18px] w-[18px] shrink-0"
          aria-hidden="true"
        >
          <path
            d="M12 3.75C7.17 3.75 3.25 7.25 3.25 11.58C3.25 13.78 4.26 15.76 5.9 17.18L5.1 20.25L8.45 18.88C9.55 19.22 10.75 19.41 12 19.41C16.83 19.41 20.75 15.91 20.75 11.58C20.75 7.25 16.83 3.75 12 3.75Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M9.8 9.6C9.8 8.44 10.78 7.55 12 7.55C13.22 7.55 14.2 8.42 14.2 9.5C14.2 10.42 13.52 10.95 12.7 11.42C12.18 11.72 12 12.06 12 12.65"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="15.35" r="0.95" fill="currentColor" />
        </svg>
      );
  }
}

function SupportConciergeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path
        d="M4.5 13V11.8C4.5 7.66 7.86 4.3 12 4.3C16.14 4.3 19.5 7.66 19.5 11.8V13"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <rect
        x="3.5"
        y="12"
        width="3.6"
        height="5.6"
        rx="1.8"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="16.9"
        y="12"
        width="3.6"
        height="5.6"
        rx="1.8"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M18.7 17.6C18.4 19.35 16.95 20.5 14.8 20.5H12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NiqehSidebar({
  isOpen,
  activeTab,
  onSelectTab,
  onClose,
  onQuickMessage,
}: NiqehSidebarProps) {
  const [supportPinned, setSupportPinned] = useState(false);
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

  useEffect(() => {
    if (!supportPinned) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSupportPinned(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [supportPinned]);

  const mobileSheetBody = (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-4">
        {/* Top Header matching UserProfileMenu */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <NiqehLogo className="h-3.5 w-auto text-[#1D1F27] dark:text-slate-100" />
            <span className="text-[11px] font-medium text-[#7F8699] dark:text-slate-400">
              گالری نیکه
            </span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="بستن منوی گالری"
            className="neu-circle h-7 w-7 rounded-full text-slate-500 hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="منوی اصلی گالری" className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  onSelectTab(item.id);
                  onClose();
                }}
                className={`group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-right text-xs transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838] ${
                  isActive
                    ? 'neu-card font-bold text-[#B23838]'
                    : 'font-medium text-slate-600 hover:bg-white/60 hover:text-[#1D1F27] dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#B23838]/12 text-[#B23838]'
                      : 'bg-slate-200/60 text-slate-600 group-hover:bg-white group-hover:text-[#B23838] dark:bg-slate-800/80 dark:text-slate-300 dark:group-hover:bg-slate-700/80'
                  }`}
                >
                  <SidebarDuotoneIcon type={item.id} active={isActive} />
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Support Bar for Mobile Sheet */}
      <div className="space-y-3 pt-2">
        <Separator className="bg-slate-300/60 dark:bg-slate-700/60" />

        <div className="space-y-2">
          <span className="block px-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            پشتیبانی و ارتباط با گالری
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onQuickMessage('کانال تلگرام گالری: @niqeh_gold');
                onClose();
              }}
              aria-label="تلگرام NIQEH"
              className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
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
                onClose();
              }}
              aria-label="اینستاگرام NIQEH"
              className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                onQuickMessage('مشاوره تلفنی کارگاه: ۰۲۱-۲۲۰۰۴۸۱۰');
                onClose();
              }}
              aria-label="تماس با کارگاه"
              className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-[#B23838] dark:text-slate-300 cursor-pointer"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Right-Side Rail */}
      <aside
        aria-label="منوی اصلی گالری"
        aria-hidden={!isOpen}
        className={`hidden lg:flex h-full shrink-0 flex-col items-start justify-between gap-4 whitespace-nowrap bg-transparent transition-all duration-300 ease-out ${
          isOpen
            ? 'w-[184px] overflow-visible px-5 py-6 opacity-100'
            : 'pointer-events-none w-0 overflow-hidden px-0 py-0 opacity-0'
        }`}
      >
        <nav aria-label="منوی اصلی گالری" className="flex flex-col gap-4">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className="group flex items-center gap-3 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B23838] rounded-full"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-150 ${
                    isActive
                      ? 'neu-circle text-[#B23838]'
                      : 'neu-circle text-slate-500 group-hover:text-[#B23838] dark:text-slate-400 dark:group-hover:text-[#B23838]'
                  }`}
                >
                  <SidebarDuotoneIcon type={item.id} active={isActive} />
                </span>
                <span
                  className={`text-xs transition-colors ${
                    isActive
                      ? 'font-bold text-[#1D1F27] dark:text-slate-100'
                      : 'font-medium text-slate-500 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Support Icon: Reveals Telegram, Instagram & Phone on hover */}
        <div
          className="group relative z-30 flex items-center pt-6"
          onMouseLeave={() => setSupportPinned(false)}
        >
          <div
            className={`absolute bottom-full right-0 pb-3 flex flex-col gap-2.5 transition-all duration-200 ease-out ${
              supportPinned
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-2 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100'
            }`}
          >
            <Tooltip>
              <TooltipTrigger
                onClick={() => {
                  onQuickMessage('کانال تلگرام گالری: @niqeh_gold');
                  setSupportPinned(false);
                }}
                aria-label="تلگرام NIQEH"
                className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-all duration-150 delay-75 hover:scale-105 hover:text-[#B23838] dark:text-slate-400 dark:hover:text-[#B23838] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 -translate-x-[0.5px] fill-current"
                  aria-hidden="true"
                >
                  <path d="M21.94 4.66c.2-.9-.32-1.26-.96-1.02L2.64 10.72c-.86.34-.85.83-.15 1.05l4.7 1.47 10.9-6.88c.51-.31.98-.14.6.2L9.86 14.53l-.34 4.86c.5 0 .72-.23 1-.5l2.39-2.32 4.97 3.67c.91.5 1.56.24 1.79-.84L21.94 4.66z" />
                </svg>
              </TooltipTrigger>
              <TooltipContent side="left">تلگرام گالری</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                onClick={() => {
                  onQuickMessage('صفحه اینستاگرام: @niqeh.gold');
                  setSupportPinned(false);
                }}
                aria-label="اینستاگرام NIQEH"
                className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-all duration-150 delay-50 hover:scale-105 hover:text-[#B23838] dark:text-slate-400 dark:hover:text-[#B23838] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent side="left">اینستاگرام</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                onClick={() => {
                  onQuickMessage('مشاوره تلفنی کارگاه: ۰۲۱-۲۲۰۰۴۸۱۰');
                  setSupportPinned(false);
                }}
                aria-label="تماس با کارگاه"
                className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-all duration-150 hover:scale-105 hover:text-[#B23838] dark:text-slate-400 dark:hover:text-[#B23838] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent side="left">تماس تلفنی</TooltipContent>
            </Tooltip>
          </div>

          <Tooltip>
            <TooltipTrigger
              onClick={() => setSupportPinned((prev) => !prev)}
              aria-label="پشتیبانی و ارتباط با کارگاه"
              aria-expanded={supportPinned}
              className="neu-circle flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-all duration-200 group-hover:scale-105 group-hover:text-[#B23838] dark:text-slate-400 dark:group-hover:text-[#B23838] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B23838]"
            >
              <SupportConciergeIcon />
            </TooltipTrigger>
            <TooltipContent side="left">پشتیبانی</TooltipContent>
          </Tooltip>
        </div>
      </aside>

      {/* Mobile & Tablet Right-Side Sheet (Matches Left UserProfileMenu Drawer) */}
      <Sheet
        open={isOpen && isCompactViewport}
        onOpenChange={(open) => {
          if (!open) onClose();
        }}
      >
        <SheetContent
          side="right"
          showCloseButton={false}
          dir="rtl"
          aria-label="منوی اصلی گالری"
          className="w-[272px] bg-[#E3E8F2] p-5 dark:bg-[#1D2230] border-l border-slate-200/70 dark:border-slate-800"
        >
          {mobileSheetBody}
        </SheetContent>
      </Sheet>
    </>
  );
}
