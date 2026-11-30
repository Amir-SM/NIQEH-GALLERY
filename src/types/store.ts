export type PlaqueCategory = 'all' | 'rectangular' | 'medallion' | 'geometric';

export type FinishOption = 'مات ابریشمی' | 'آینه‌ای براق' | 'لبه الماس‌تراش';

export type ChainOption =
  | 'بدون زنجیر'
  | 'زنجیر ظریف ۴۰ سانتی‌متر'
  | 'زنجیر ظریف ۴۵ سانتی‌متر';

export interface GoldPlaqueProduct {
  id: string;
  code: string;
  name: string;
  category: Exclude<PlaqueCategory, 'all'>;
  categoryLabel: string;
  weightGrams: number;
  dimensionsMm: string;
  thicknessMm: string;
  purity: string;
  goldColor: string;
  priceToman: number;
  availability: 'آماده ارسال' | 'ساخت اختصاصی';
  description: string;
  image: string;
  gallery: string[];
  defaultFinish: FinishOption;
}

export interface CartItem {
  cartId: string;
  productId: string;
  name: string;
  code: string;
  image: string;
  finish: FinishOption;
  chain: ChainOption;
  engravingText?: string;
  weightGrams: number;
  unitPriceToman: number;
  quantity: number;
}

export type OrderStatus = 'preparing' | 'shipping' | 'delivered';

export interface OrderTrackingStep {
  id: string;
  title: string;
  description: string;
  timestamp?: string;
  completed: boolean;
  current?: boolean;
}

export interface CustomerOrder {
  id: string;
  code: string;
  createdAt: string;
  estimatedDelivery: string;
  status: OrderStatus;
  statusLabel: string;
  courierName: string;
  trackingNumber: string;
  recipientName: string;
  recipientPhone: string;
  address: string;
  postalCode: string;
  paymentMethod: string;
  subtotalToman: number;
  shippingFeeToman: number;
  totalToman: number;
  items: CartItem[];
  steps: OrderTrackingStep[];
}

export interface UserProfile {
  fullName: string;
  phone: string;
  email: string;
  nationalId: string;
  address: string;
  postalCode: string;
  avatar: string;
  memberSince: string;
}

export type DashboardSection =
  | 'overview'
  | 'orders'
  | 'tracking'
  | 'wishlist'
  | 'account';
