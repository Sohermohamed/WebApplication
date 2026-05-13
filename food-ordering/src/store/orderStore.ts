import { create } from 'zustand';
import type { Order, CartItem } from '../types';
import { api } from '../services/api';
import type { ApiOrder, ApiOrderItem } from '../services/api';

type OrderStore = {
  orders: Order[];
  loading: boolean;
  error: string | null;
  loadOrders: (admin: boolean) => Promise<void>;
  placeOrder: (paymentMethod: 'CashOnDelivery' | 'OnlinePayment', address: string, phone: string) => Promise<Order>;
  updateOrderStatus: (id: number, status: Order['status']) => Promise<void>;
  getOrderById: (id: string) => Order | undefined;
};

const mapOrderItem = (item: ApiOrderItem): CartItem => ({
  id: item.id,
  foodItemId: item.foodItemId,
  categoryId: 0,
  emoji: '🍽️',
  nameEn: item.foodItemName,
  nameAr: item.foodItemName,
  descEn: '',
  descAr: '',
  price: Number(item.priceAtTime),
  category: '',
  rating: 4.5,
  time: '20',
  calories: 300,
  qty: item.quantity,
});

const mapOrder = (order: ApiOrder): Order => ({
  id: String(order.id),
  userId: order.userId,
  items: order.items.map(mapOrderItem),
  total: Number(order.totalAmount),
  status: order.status as Order['status'],
  paymentMethod: order.paymentMethod as Order['paymentMethod'],
  deliveryAddress: order.deliveryAddress || '',
  phoneNumber: order.phoneNumber || '',
  createdAt: order.createdAt,
});

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: [],
  loading: false,
  error: null,
  loadOrders: async (admin) => {
    set({ loading: true, error: null });
    try {
      const data = admin ? await api.getAllOrders() : await api.getMyOrders();
      set({ orders: data.map(mapOrder) });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  placeOrder: async (paymentMethod, address, phone) => {
    set({ loading: true, error: null });
    try {
      const data = await api.placeOrder(paymentMethod, address, phone);
      const order = mapOrder(data);
      set((state) => ({ orders: [order, ...state.orders] }));
      return order;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  updateOrderStatus: async (id, status) => {
    set({ loading: true, error: null });
    try {
      await api.updateOrderStatus(Number(id), status);
      set((state) => ({
        orders: state.orders.map((order) =>
          order.id === String(id) ? { ...order, status } : order
        ),
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  getOrderById: (id) => get().orders.find((order) => order.id === id),
}));
