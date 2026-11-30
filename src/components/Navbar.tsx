import { formatPersianNumber } from '../data/products';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  activeSection,
  onNavigate,
}: NavbarProps) {
  const navLinks = [
    { id: 'hero', label: 'خانه' },
    { id: 'collection', label: 'مجموعه پلاک‌ها' },
    { id: 'bespoke', label: 'حکاکی اختصاصی' },
    { id: 'craft', label: 'اصالت و عیار' },
  ];

  return (
    <header className="relative z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-6 py-4 lg:px-12">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="flex items-center gap-2 font-niqeh-sans text-lg font-semibold tracking-tight text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 rounded-sm"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <polygon points="12,3 22,20 2,20" />
          </svg>
          <span className="tracking-[0.08em]">NIQEH</span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden md:flex items-center gap-7 text-xs text-slate-500"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className={`relative py-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 rounded-sm ${
                  isActive
                    ? 'font-medium text-slate-950'
                    : 'font-normal text-slate-500 hover:text-slate-900'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-slate-900"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`باز کردن سبد خرید (${formatPersianNumber(cartCount)} کالا)`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-900 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <span>سبد خرید</span>
            {cartCount > 0 && (
              <span className="tabular-nums text-[11px] font-semibold text-[#9B3432]">
                ({formatPersianNumber(cartCount)})
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
