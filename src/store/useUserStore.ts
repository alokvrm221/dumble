import { create } from 'zustand';
import { UserProfile, FilterSettings } from '../types';
import { currentUser } from '../data';

interface UserState {
  currentUser: UserProfile;
  filters: FilterSettings;
  isOnboarded: boolean;
  
  // Actions
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateFilters: (filters: Partial<FilterSettings>) => void;
  setOnboarded: (value: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  currentUser: currentUser,
  filters: {
    ageRange: [18, 40],
    distance: 50,
    showVerifiedOnly: false,
    interests: [],
  },
  isOnboarded: true,

  updateProfile: (updates) =>
    set((state) => ({
      currentUser: { ...state.currentUser, ...updates },
    })),

  updateFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),

  setOnboarded: (value) => set({ isOnboarded: value }),
}));

