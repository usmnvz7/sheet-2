import { create } from 'zustand';
import { type IProduct } from '../types/product';
import { getProducts } from '../api/productService';

interface StoreState {
  products: IProduct[];
  loading: boolean;
  error: string | null;
  searchQuery: string; // Добавили поле
  setSearchQuery: (query: string) => void; // Добавили метод
  fetchData: (limit: number, skip: number, sortBy?: string, query?: string) => Promise<void>;
}

export const useStore = create<StoreState>((set) => ({
  products: [],
  loading: false,
  error: null,
  searchQuery: '', // Начальное значение
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  fetchData: async (limit, skip, sortBy, query = '') => {
    set({ loading: true, error: null });
    try {
      // Здесь передаем query в getProducts
      const { products } = await getProducts(limit, skip, sortBy, query);
      set({ products, loading: false });
    } catch (err) {
      set({ error: 'Не удалось загрузить данные.', loading: false });
    }
  }
}));