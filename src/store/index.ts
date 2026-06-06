import { create } from 'zustand';
import { Product, News, Base, Category, Consultation } from '../types';
import { mockProducts, mockNews, mockBases, mockCategories } from '../utils/mockData';

interface AppState {
  products: Product[];
  news: News[];
  bases: Base[];
  categories: Category[];
  consultations: Consultation[];
  favorites: string[];
  isNavOpen: boolean;
  
  // Actions
  setProducts: (products: Product[]) => void;
  setNews: (news: News[]) => void;
  setBases: (bases: Base[]) => void;
  toggleNav: () => void;
  addFavorite: (productId: string) => void;
  removeFavorite: (productId: string) => void;
  addConsultation: (consultation: Omit<Consultation, 'id' | 'status' | 'createdAt'>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  products: mockProducts,
  news: mockNews,
  bases: mockBases,
  categories: mockCategories,
  consultations: [],
  favorites: [],
  isNavOpen: false,
  
  setProducts: (products) => set({ products }),
  setNews: (news) => set({ news }),
  setBases: (bases) => set({ bases }),
  toggleNav: () => set((state) => ({ isNavOpen: !state.isNavOpen })),
  addFavorite: (productId) => set((state) => ({
    favorites: [...state.favorites, productId],
  })),
  removeFavorite: (productId) => set((state) => ({
    favorites: state.favorites.filter((id) => id !== productId),
  })),
  addConsultation: (consultation) => set((state) => ({
    consultations: [
      ...state.consultations,
      {
        ...consultation,
        id: Date.now().toString(),
        status: 'pending',
        createdAt: new Date(),
      },
    ],
  })),
}));
