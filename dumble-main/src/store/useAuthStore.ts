import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  phoneNumber: string;
  accessToken: string | null;
  refreshToken: string | null;
  userId: string | null;
  
  // Actions
  setPhoneNumber: (phone: string) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  setUserId: (userId: string) => void;
  login: (accessToken: string, refreshToken: string, userId: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isLoading: false,
  phoneNumber: '',
  accessToken: null,
  refreshToken: null,
  userId: null,

  setPhoneNumber: (phone) => set({ phoneNumber: phone }),
  
  setTokens: (accessToken, refreshToken) => 
    set({ accessToken, refreshToken }),
  
  setUserId: (userId) => set({ userId }),
  
  login: (accessToken, refreshToken, userId) =>
    set({
      isAuthenticated: true,
      accessToken,
      refreshToken,
      userId,
    }),
  
  logout: () =>
    set({
      isAuthenticated: false,
      accessToken: null,
      refreshToken: null,
      userId: null,
      phoneNumber: '',
    }),
  
  setLoading: (loading) => set({ isLoading: loading }),
}));

