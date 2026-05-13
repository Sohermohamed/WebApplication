import { create } from 'zustand';
import type { CartItem, MenuItem } from '../types';
import { api } from '../services/api';
import type { ApiCartItem } from '../services/api';

type CartStore = {
  cart: CartItem[];
  loading: boolean;
  error: string | null;
  loadCart: () => Promise<void>;
  addToCart: (item: MenuItem) => Promise<void>;
  updateQty: (id: number, qty: number) => Promise<void>;
  removeFromCart: (id: number) => Promise<void>;
  clearCart: () => Promise<void>;
  totalItems: () => number;
  totalPrice: () => number;
};

const mapCartItem = (item: ApiCartItem): CartItem => ({
  id: item.id,
  foodItemId: item.foodItemId,
  categoryId: 0,
  emoji: '🍽️',
  nameEn: item.foodItemName,
  nameAr: item.foodItemName,
  descEn: '',
  descAr: '',
  price: Number(item.price),
  category: '',
  rating: 4.5,
  time: '20',
  calories: 300,
  qty: item.quantity,
});

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  loading: false,
  error: null,
  loadCart: async () => {
    set({ loading: true, error: null });
    try {
      const data = await api.getCart();
      set({ cart: data.map(mapCartItem) });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  addToCart: async (item) => {
    set({ loading: true, error: null });
    try {
      await api.addToCart(item.id, 1);
      await get().loadCart();
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  updateQty: async (id, qty) => {
    set({ loading: true, error: null });
    try {
      if (qty <= 0) {
        await api.removeCartItem(id);
      } else {
        await api.updateCartItem(id, qty);
      }
      await get().loadCart();
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  removeFromCart: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.removeCartItem(id);
      await get().loadCart();
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  clearCart: async () => {
    set({ loading: true, error: null });
    try {
      await api.clearCart();
      set({ cart: [] });
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  totalItems: () => get().cart.reduce((sum, item) => sum + item.qty, 0),
  totalPrice: () => get().cart.reduce((sum, item) => sum + item.price * item.qty, 0),
}));
