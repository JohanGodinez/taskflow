import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type Session } from '@supabase/supabase-js';

interface AuthState {
  session: Session | null;
  setSession: (session: Session) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) => set({ session }),
      clearSession: () => set({ session: null }),
    }),
    {
      name: 'auth-storage', // Nombre para el almacenamiento en localStorage
    }
  )
);
