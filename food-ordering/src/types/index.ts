export type Lang = 'en' | 'ar';

export interface MenuItem {
  id: number;
  categoryId?: number;
  emoji: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  price: number;
  category: string;
  rating: number;
  time: string;
  calories: number;
  tag?: string;
  tagColor?: string;
  popular?: boolean;
}

export interface CartItem extends MenuItem {
  qty: number;
  foodItemId: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Preparing' | 'Delivered' | 'Cancelled';
  paymentMethod: 'CashOnDelivery' | 'OnlinePayment';
  deliveryAddress: string;
  phoneNumber: string;
  createdAt: string;
}

export type Page =
  | 'home'
  | 'login'
  | 'register'
  | 'checkout'
  | 'confirmation'
  | 'tracking'
  | 'admin';