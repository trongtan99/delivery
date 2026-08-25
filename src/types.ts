export interface ProductVariant {
  id: string;
  name: string;
  priceModifier?: number;
  image?: string;
}

export interface Review {
  id: string;
  userName: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  variantSelected?: string;
  likes: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: 'kitchen' | 'bathroom' | 'organizer' | 'smart-appliances' | 'home-decor';
  categoryName: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  inStock: boolean;
  stockCount: number;
  isBestSeller?: boolean;
  isFlashSale?: boolean;
  isNew?: boolean;
  thumbnail: string;
  images: string[];
  shortDescription: string;
  description: string;
  features: string[];
  specs: {
    brand: string;
    origin: string;
    material: string;
    dimensions: string;
    weight: string;
    warranty: string;
    model?: string;
  };
  variants?: {
    type: 'color' | 'size' | 'capacity' | 'model';
    options: ProductVariant[];
  };
  reviews: Review[];
}

export interface CartItem {
  id: string;
  product: Product;
  selectedVariant?: ProductVariant;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  province: string;
  district: string;
  ward: string;
  streetAddress: string;
  note?: string;
}

export type PaymentMethod = 'cod' | 'vietqr' | 'momo' | 'bank_transfer';
export type OrderStatus = 'pending' | 'confirmed' | 'packing' | 'shipping' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  orderCode: string;
  createdAt: string;
  customer: ShippingAddress;
  items: {
    productId: string;
    productName: string;
    thumbnail: string;
    price: number;
    quantity: number;
    variantName?: string;
  }[];
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  voucherCode?: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'paid';
  orderStatus: OrderStatus;
  estimatedDelivery: string;
  timeline: {
    status: OrderStatus;
    title: string;
    time: string;
    completed: boolean;
    description: string;
  }[];
}

export interface Voucher {
  code: string;
  title: string;
  description: string;
  discountType: 'percent' | 'fixed';
  value: number; // e.g. 10 for 10%, or 50000 for 50k VND
  minOrder: number;
  maxDiscount?: number;
  expiryDate: string;
}
