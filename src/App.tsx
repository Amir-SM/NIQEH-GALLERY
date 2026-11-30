import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AboutUsSection } from './components/AboutUsSection';
import { AuthView } from './components/auth/AuthView';
import { CartDrawer } from './components/CartDrawer';
import { CollectionSection } from './components/CollectionSection';
import { UserDashboardView } from './components/dashboard/UserDashboardView';
import { FaqSection } from './components/FaqSection';
import { NotFoundView } from './components/NotFoundView';
import { ProductDetailView } from './components/ProductDetailView';
import { WishlistSection } from './components/WishlistSection';
import { NiqehCatalogQueue } from './components/niqeh/NiqehCatalogQueue';
import { NiqehCenterStage } from './components/niqeh/NiqehCenterStage';
import { NiqehNavTab, NiqehSidebar } from './components/niqeh/NiqehSidebar';
import { NiqehTopBar } from './components/niqeh/NiqehTopBar';
import { UserProfileMenu } from './components/niqeh/UserProfileMenu';
import { CHAIN_SURCHARGE_TOMAN, GOLD_PLAQUE_PRODUCTS } from './data/products';
import { DEFAULT_USER_PROFILE, INITIAL_CUSTOMER_ORDERS } from './data/userOrders';
import {
  CartItem,
  CustomerOrder,
  DashboardSection,
  GoldPlaqueProduct,
  PlaqueCategory,
  UserProfile,
} from './types/store';

type ViewMode = NiqehNavTab | 'product' | 'wishlist' | 'dashboard' | 'auth' | '404';

const isKnownRootPath = (pathname: string) =>
  pathname === '/' || pathname === '' || pathname === '/index.html';

export default function App() {
  const [activeView, setActiveView] = useState<ViewMode>(() =>
    typeof window !== 'undefined' && !isKnownRootPath(window.location.pathname)
      ? '404'
      : 'explore'
  );
  const [spotlightProduct, setSpotlightProduct] = useState<GoldPlaqueProduct>(
    GOLD_PLAQUE_PRODUCTS[0]
  );
  const [collectionCategory, setCollectionCategory] =
    useState<PlaqueCategory>('all');
  const [selectedProduct, setSelectedProduct] =
    useState<GoldPlaqueProduct | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() =>
    typeof window === 'undefined' ? true : window.innerWidth >= 1024
  );
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [dashboardSection, setDashboardSection] =
    useState<DashboardSection>('overview');
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'register'>(
    'login'
  );

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('niqeh-auth');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = window.localStorage.getItem('niqeh-user');
      return saved ? { ...DEFAULT_USER_PROFILE, ...JSON.parse(saved) } : DEFAULT_USER_PROFILE;
    } catch {
      return DEFAULT_USER_PROFILE;
    }
  });

  const [orders, setOrders] = useState<CustomerOrder[]>(() => {
    try {
      const saved = window.localStorage.getItem('niqeh-orders');
      return saved ? JSON.parse(saved) : INITIAL_CUSTOMER_ORDERS;
    } catch {
      return INITIAL_CUSTOMER_ORDERS;
    }
  });

  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    INITIAL_CUSTOMER_ORDERS[0].id
  );

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('niqeh-wishlist');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
      return ['plaque-alborz-bar', 'plaque-sol-disc'];
    } catch {
      return ['plaque-alborz-bar', 'plaque-sol-disc'];
    }
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('niqeh-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    try {
      window.localStorage.setItem('niqeh-theme', isDarkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDarkMode]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsSidebarOpen(false);
        setIsUserMenuOpen(false);
      } else {
        setIsSidebarOpen(true);
        setIsUserMenuOpen(false);
      }
    };
    mq.addEventListener('change', handleViewportChange);
    return () => mq.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      if (!isKnownRootPath(window.location.pathname)) {
        setActiveView('404');
      } else {
        setActiveView((prev) => (prev === '404' ? 'explore' : prev));
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateView = (view: ViewMode) => {
    setActiveView(view);
    if (view !== '404' && typeof window !== 'undefined' && !isKnownRootPath(window.location.pathname)) {
      window.history.pushState({}, '', '/');
    }
  };

  useEffect(() => {
    try {
      window.localStorage.setItem('niqeh-auth', String(isAuthenticated));
      window.localStorage.setItem('niqeh-user', JSON.stringify(userProfile));
      window.localStorage.setItem('niqeh-orders', JSON.stringify(orders));
      window.localStorage.setItem('niqeh-wishlist', JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [isAuthenticated, userProfile, orders, wishlistIds]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = GOLD_PLAQUE_PRODUCTS.filter((p) =>
    wishlistIds.includes(p.id)
  );

  const showToast = (msg: string) => {
    toast(msg);
  };

  const handleToggleWishlist = (productId: string) => {
    const product = GOLD_PLAQUE_PRODUCTS.find((p) => p.id === productId);
    const exists = wishlistIds.includes(productId);
    setWishlistIds((prev) =>
      exists ? prev.filter((id) => id !== productId) : [productId, ...prev]
    );
    if (product) {
      toast(
        exists
          ? `«${product.name}» از علاقه‌مندی‌ها حذف شد.`
          : `«${product.name}» به علاقه‌مندی‌ها اضافه شد.`
      );
    }
  };

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.productId === newItem.productId &&
          i.finish === newItem.finish &&
          i.chain === newItem.chain &&
          (i.engravingText || '') === (newItem.engravingText || '')
      );
      if (existing) {
        return prev.map((i) =>
          i.cartId === existing.cartId
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product: GoldPlaqueProduct) => {
    const defaultChain = 'بدون زنجیر';
    handleAddToCart({
      cartId: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      code: product.code,
      image: product.image,
      finish: product.defaultFinish,
      chain: defaultChain,
      weightGrams: product.weightGrams,
      unitPriceToman: product.priceToman + CHAIN_SURCHARGE_TOMAN[defaultChain],
      quantity: 1,
    });
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handlePlaceOrder = (payload: {
    items: CartItem[];
    fullName: string;
    phone: string;
    address: string;
    postalCode: string;
    subtotalToman: number;
    shippingFeeToman: number;
    totalToman: number;
  }): CustomerOrder => {
    const numericSuffix = 1043 + orders.length;
    const orderCode = `ZAR-${numericSuffix}`;
    const newOrder: CustomerOrder = {
      id: `order-${numericSuffix}-${Date.now()}`,
      code: orderCode,
      createdAt: 'هم‌اکنون',
      estimatedDelivery: 'فردا، بازه ۱۰ تا ۱۴',
      status: 'preparing',
      statusLabel: 'در حال آماده‌سازی در کارگاه',
      courierName: 'پیک بیمه‌شده اختصاصی نیکه',
      trackingNumber: `NIQ-${8842000 + orders.length}`,
      recipientName: payload.fullName,
      recipientPhone: payload.phone,
      address: payload.address,
      postalCode: payload.postalCode,
      paymentMethod: 'پرداخت آنلاین امن',
      subtotalToman: payload.subtotalToman,
      shippingFeeToman: payload.shippingFeeToman,
      totalToman: payload.totalToman,
      items: payload.items,
      steps: [
        {
          id: 'step-1',
          title: 'ثبت و تایید سفارش',
          description: 'سفارش با موفقیت ثبت و به کارگاه ۷۵۰ ارسال شد.',
          timestamp: 'هم‌اکنون',
          completed: true,
        },
        {
          id: 'step-2',
          title: 'نورد، برش و پرداخت سطح ۱۸ عیار',
          description: 'آماده‌سازی سطح پلاک و بررسی عیار استاندارد در جریان است.',
          timestamp: 'در جریان',
          completed: false,
          current: true,
        },
        {
          id: 'step-3',
          title: 'حکاکی لیزری و صدور شناسنامه ۷۵۰',
          description: 'ثبت مهر کارگاه و صدور شناسنامه رسمی طلا.',
          completed: false,
        },
        {
          id: 'step-4',
          title: 'تحویل به پیک بیمه‌شده اختصاصی',
          description: 'ارسال با پوشش بیمه کامل تا آدرس شما.',
          completed: false,
        },
        {
          id: 'step-5',
          title: 'تحویل به گیرنده',
          description: 'تحویل نهایی مرسوله به تحویل‌گیرنده.',
          completed: false,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrderId(newOrder.id);
    setCartItems([]);
    return newOrder;
  };

  const handleStepSpotlight = (dir: 1 | -1) => {
    const featured = GOLD_PLAQUE_PRODUCTS.slice(0, 4);
    const idx = featured.findIndex((p) => p.id === spotlightProduct.id);
    const currentIdx = idx >= 0 ? idx : 0;
    const nextIdx = (currentIdx + dir + featured.length) % featured.length;
    setSpotlightProduct(featured[nextIdx]);
  };

  const handleOpenProductDetail = (product: GoldPlaqueProduct) => {
    setSpotlightProduct(product);
    setSelectedProduct(product);
    setActiveView('product');
  };

  const handleProfileClick = () => {
    if (!isAuthenticated) {
      setAuthInitialMode('login');
      setActiveView('auth');
      setIsUserMenuOpen(false);
      return;
    }

    setIsUserMenuOpen((prev) => !prev);
  };

  const handleSelectDashboardSection = (section: DashboardSection) => {
    if (!isAuthenticated) {
      setAuthInitialMode('login');
      setActiveView('auth');
      return;
    }
    setDashboardSection(section);
    setActiveView('dashboard');
  };

  const handleSaveProfile = (updated: UserProfile) => {
    setUserProfile(updated);
    toast('اطلاعات حساب کاربری با موفقیت به‌روزرسانی شد.');
  };

  const handleLoginSuccess = (identifier: string) => {
    setIsAuthenticated(true);
    if (identifier.includes('@')) {
      setUserProfile((prev) => ({ ...prev, email: identifier }));
    } else {
      setUserProfile((prev) => ({ ...prev, phone: identifier }));
    }
    setActiveView('dashboard');
    setDashboardSection('overview');
    setIsUserMenuOpen(true);
    toast('ورود به حساب کاربری با موفقیت انجام شد.');
  };

  const handleRegisterSuccess = (data: {
    fullName: string;
    phone: string;
    email: string;
  }) => {
    setIsAuthenticated(true);
    setUserProfile((prev) => ({
      ...prev,
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      memberSince: 'امروز',
    }));
    setActiveView('dashboard');
    setDashboardSection('overview');
    setIsUserMenuOpen(true);
    toast(`حساب کاربری ${data.fullName} با موفقیت ایجاد شد.`);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsUserMenuOpen(false);
    setAuthInitialMode('login');
    setActiveView('auth');
    toast('از حساب کاربری خود خارج شدید.');
  };

  const sidebarTab: NiqehNavTab | null =
    activeView === 'product'
      ? 'collection'
      : activeView === 'explore' ||
          activeView === 'collection' ||
          activeView === 'about' ||
          activeView === 'faq'
        ? activeView
        : null;

  const hasAnyRailOpen = isSidebarOpen || isUserMenuOpen;
  const mainFrameRoundedClass = hasAnyRailOpen
    ? `bg-transparent rounded-none border border-transparent shadow-none lg-neu-canvas lg:border-white/60 lg:shadow-[0_8px_28px_rgba(166,177,198,0.22)] lg:dark:border-slate-700/40 lg:dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] lg:mb-3 lg:rounded-[34px] ${
        !isUserMenuOpen ? 'lg:ml-3' : ''
      } ${!isSidebarOpen ? 'lg:mr-3' : ''}`
    : 'bg-transparent rounded-none border border-transparent shadow-none';

  return (
    <TooltipProvider delay={180}>
      <div
        className={`min-h-[100svh] overflow-x-hidden lg:h-screen lg:overflow-hidden flex flex-col text-[#1D1F27] dark:text-slate-100 transition-colors duration-300 neu-canvas ${
          hasAnyRailOpen ? 'lg-rail-backdrop' : ''
        }`}
      >
        <NiqehTopBar
          cartCount={cartCount}
          wishlistCount={wishlistProducts.length}
          isDarkMode={isDarkMode}
          isSidebarOpen={isSidebarOpen}
          isUserMenuOpen={isUserMenuOpen}
          isAuthenticated={isAuthenticated}
          userName={userProfile.fullName}
          userAvatar={userProfile.avatar}
          onGoHome={() => navigateView('explore')}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
          onToggleTheme={() => setIsDarkMode((prev) => !prev)}
          onOpenWishlist={() => navigateView('wishlist')}
          onOpenCart={() => setIsCartOpen(true)}
          onProfileClick={handleProfileClick}
        />

        <div className="flex flex-1 min-w-0 w-full flex-col overflow-x-hidden lg:flex-row lg:overflow-hidden">
          <NiqehSidebar
            isOpen={isSidebarOpen}
            activeTab={sidebarTab}
            onSelectTab={(tab) => {
              if (tab !== 'collection') setCollectionCategory('all');
              navigateView(tab);
            }}
            onClose={() => setIsSidebarOpen(false)}
            onQuickMessage={showToast}
          />

          {activeView === 'explore' ? (
            <main
              className={`flex flex-1 min-w-0 overflow-y-auto overflow-x-hidden px-4 py-5 sm:px-6 lg:overflow-hidden lg:px-10 transition-all duration-300 ease-out ${mainFrameRoundedClass} ${
                hasAnyRailOpen ? 'lg:py-5' : 'lg:py-6'
              }`}
            >
              <div className="mx-auto flex w-full max-w-[1320px] flex-1 min-h-0 flex-col justify-center gap-8 lg:flex-row lg:items-center lg:gap-10 xl:gap-12">
                <NiqehCenterStage
                  spotlightProduct={spotlightProduct}
                  isSpotlightWishlisted={wishlistIds.includes(spotlightProduct.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onSelectSpotlight={(product) => {
                    setSpotlightProduct(product);
                  }}
                  onStepSpotlight={handleStepSpotlight}
                  onOpenProductDetail={handleOpenProductDetail}
                  onQuickAdd={(product) => handleQuickAdd(product)}
                />

                <NiqehCatalogQueue
                  products={GOLD_PLAQUE_PRODUCTS}
                  onSelectProduct={handleOpenProductDetail}
                  onOpenCollection={() => {
                    setCollectionCategory('all');
                    setActiveView('collection');
                  }}
                />
              </div>
            </main>
          ) : (
            <main
              className={`flex-1 min-w-0 overflow-y-auto overflow-x-hidden px-3.5 py-4 sm:px-5 lg:px-8 transition-all duration-300 ease-out ${mainFrameRoundedClass} ${
                hasAnyRailOpen ? 'lg:py-5' : 'lg:py-6'
              }`}
            >
              {activeView === 'collection' && (
                <CollectionSection
                  products={GOLD_PLAQUE_PRODUCTS}
                  initialCategory={collectionCategory}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={handleToggleWishlist}
                  onSelectProduct={handleOpenProductDetail}
                  onQuickAdd={(product) => handleQuickAdd(product)}
                />
              )}
              {activeView === 'wishlist' && (
                <WishlistSection
                  products={wishlistProducts}
                  onToggleWishlist={handleToggleWishlist}
                  onSelectProduct={handleOpenProductDetail}
                  onQuickAdd={(product) => handleQuickAdd(product)}
                  onBrowseCollection={() => {
                    setCollectionCategory('all');
                    navigateView('collection');
                  }}
                />
              )}
              {activeView === 'about' && (
                <AboutUsSection
                  onOpenCollection={() => {
                    setCollectionCategory('all');
                    setActiveView('collection');
                  }}
                  onOpenFaq={() => setActiveView('faq')}
                />
              )}
              {activeView === 'faq' && (
                <FaqSection
                  onOpenCollection={() => {
                    setCollectionCategory('all');
                    setActiveView('collection');
                  }}
                  onOpenAbout={() => setActiveView('about')}
                />
              )}
              {activeView === 'product' && selectedProduct && (
                <ProductDetailView
                  product={selectedProduct}
                  wishlistIds={wishlistIds}
                  onToggleWishlist={handleToggleWishlist}
                  onBack={() => setActiveView('collection')}
                  onAddToCart={handleAddToCart}
                  onSelectProduct={handleOpenProductDetail}
                  onQuickAdd={(product) => handleQuickAdd(product)}
                />
              )}
              {activeView === 'dashboard' && (
                <UserDashboardView
                  section={dashboardSection}
                  user={userProfile}
                  orders={orders}
                  selectedOrderId={selectedOrderId}
                  wishlistProducts={wishlistProducts}
                  onChangeSection={handleSelectDashboardSection}
                  onSelectOrder={setSelectedOrderId}
                  onSaveProfile={handleSaveProfile}
                  onBrowseCollection={() => {
                    setCollectionCategory('all');
                    setActiveView('collection');
                  }}
                  onToggleWishlist={handleToggleWishlist}
                  onSelectProduct={handleOpenProductDetail}
                  onQuickAdd={(product) => handleQuickAdd(product)}
                />
              )}
              {activeView === 'auth' && (
                <AuthView
                  initialMode={authInitialMode}
                  onLoginSuccess={handleLoginSuccess}
                  onRegisterSuccess={handleRegisterSuccess}
                  onBackToStore={() => navigateView('explore')}
                />
              )}
              {(activeView === '404' || (activeView === 'product' && !selectedProduct)) && (
                <NotFoundView
                  onGoHome={() => navigateView('explore')}
                  onOpenCollection={() => {
                    setCollectionCategory('all');
                    navigateView('collection');
                  }}
                />
              )}
            </main>
          )}

          {/* Left-Side User & Profile Menu */}
          <UserProfileMenu
            isOpen={isUserMenuOpen}
            isAuthenticated={isAuthenticated}
            isDarkMode={isDarkMode}
            user={userProfile}
            ordersCount={orders.length}
            wishlistCount={wishlistProducts.length}
            activeSection={dashboardSection}
            isDashboardActive={activeView === 'dashboard'}
            onClose={() => setIsUserMenuOpen(false)}
            onToggleTheme={() => setIsDarkMode((prev) => !prev)}
            onSelectSection={handleSelectDashboardSection}
            onOpenAuth={(mode) => {
              setAuthInitialMode(mode);
              setActiveView('auth');
            }}
            onLogout={handleLogout}
          />
        </div>

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          userProfile={userProfile}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onPlaceOrder={handlePlaceOrder}
          onTrackOrder={(orderId) => {
            setSelectedOrderId(orderId);
            setDashboardSection('tracking');
            setActiveView('dashboard');
            setIsUserMenuOpen(true);
          }}
        />

        <Toaster
          theme={isDarkMode ? 'dark' : 'light'}
          dir="rtl"
          position="bottom-center"
        />
      </div>
    </TooltipProvider>
  );
}
