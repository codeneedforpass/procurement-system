import { create } from 'zustand';
import { authService } from '../services/authService';

export const useAuthStore = create((set, get) => {
  let isInitializing = false;
  
  return {
    user: null,
    session: null,
    loading: true,
    initialize: async () => {
      // Prevent multiple simultaneous initializations
      if (isInitializing) {
        return;
      }
      
      // If already initialized and not loading, skip
      if (!get().loading && (get().session || get().user === null)) {
        return;
      }
      
      try {
        isInitializing = true;
        const session = await authService.getSession();
        if (session) {
          const user = await authService.getCurrentUser();
          set({ user, session, loading: false });
        } else {
          set({ user: null, session: null, loading: false });
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        set({ user: null, session: null, loading: false });
      } finally {
        isInitializing = false;
      }
    },
    login: async (email, password) => {
      const result = await authService.signIn(email, password);
      if (result.success) {
        set({ user: result.user, session: result.session });
        // Return the full result including user for role checking
        return { success: true, user: result.user, session: result.session };
      } else {
        throw new Error(result.error.message);
      }
    },
    logout: async () => {
      await authService.signOut();
      set({ user: null, session: null });
    },
    setUser: (user) => set({ user }),
    setSession: (session) => set({ session })
  };
});
