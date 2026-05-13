import { create } from 'zustand';
import type { MenuItem } from '../types';
import { api } from '../services/api';
import type { ApiFoodItem, ApiCategory } from '../services/api';

type MenuItemInput = {
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  price: number;
  categoryId: number;
  imageUrl?: string;
};

type MenuStore = {
  items: MenuItem[];
  categories: ApiCategory[];
  loading: boolean;
  error: string | null;
  loadMenuItems: () => Promise<void>;
  loadCategories: () => Promise<void>;
  addItem: (item: MenuItemInput) => Promise<void>;
  updateItem: (id: number, updates: MenuItemInput) => Promise<void>;
  deleteItem: (id: number) => Promise<void>;
};

const categoryEmoji = (category: string) => {
  const normalized = category.toLowerCase();
  if (normalized.includes('pizza')) return '🍕';
  if (normalized.includes('salad')) return '🥗';
  if (normalized.includes('burger')) return '🍔';
  if (normalized.includes('drink')) return '🥤';
  if (normalized.includes('dessert')) return '🍰';
  return '🍽️';
};

const mapFoodItem = (item: ApiFoodItem): MenuItem => ({
  id: item.id,
  categoryId: item.categoryId,
  emoji: categoryEmoji(item.categoryNameEn),
  nameEn: item.nameEn,
  nameAr: item.nameAr,
  descEn: item.descriptionEn ?? '',
  descAr: item.descriptionAr ?? '',
  price: Number(item.price),
  category: item.categoryNameEn,
  rating: 4.5,
  time: '20',
  calories: 300,
  tag: '',
  tagColor: '',
  popular: false,
});

export const useMenuStore = create<MenuStore>((set) => ({
  items: [],
  categories: [],
  loading: false,
  error: null,
  loadMenuItems: async () => {
    set({ loading: true, error: null });
    try {
      const data = await api.getMenuItems();
      set({ items: data.map(mapFoodItem) });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  loadCategories: async () => {
    set({ loading: true, error: null });
    try {
      const data = await api.getCategories();
      set({ categories: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  addItem: async (item) => {
    set({ loading: true, error: null });
    try {
      const created = await api.createMenuItem(item);
      set((state) => ({ items: [...state.items, mapFoodItem(created)] }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  updateItem: async (id, updates) => {
    set({ loading: true, error: null });
    try {
      await api.updateMenuItem(id, updates);
      set((state) => {
        const category = state.categories.find((c) => c.id === updates.categoryId);
        return {
          items: state.items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  ...mapFoodItem({
                    ...updates,
                    id,
                    categoryNameEn: category?.nameEn ?? item.category,
                    categoryNameAr: category?.nameAr ?? item.category,
                  }),
                }
              : item
          ),
        };
      });
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
  deleteItem: async (id) => {
    set({ loading: true, error: null });
    try {
      await api.deleteMenuItem(id);
      set((state) => ({ items: state.items.filter((item) => item.id !== id) }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },
}));
