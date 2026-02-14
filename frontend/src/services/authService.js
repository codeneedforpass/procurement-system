import { supabase } from '../lib/supabase';

export const authService = {
  async signIn(email, password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      // Get user profile with role and department
      const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*, role:roles(name, description), department:departments(name, code)')
        .eq('id', data.user.id)
        .maybeSingle(); // Use maybeSingle to avoid errors if profile doesn't exist

      // If profile doesn't exist, that's okay - user might not be linked yet
      if (profileError || !profile) {
        console.warn('Profile not found, user may need to be linked to database');
        // Return user without profile - they can still log in
        return {
          success: true,
          user: {
            id: data.user.id,
            email: data.user.email,
            role: 'FACULTY', // Default role
            department: null
          },
          session: data.session
        };
      }

      return {
        success: true,
        user: {
          id: data.user.id,
          email: data.user.email,
          ...profile,
          role: profile.role?.name || 'FACULTY',
          department: profile.department?.name
        },
        session: data.session
      };
    } catch (error) {
      return {
        success: false,
        error: {
          message: error.message || 'Login failed'
        }
      };
    }
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getCurrentUser() {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error || !user) return null;

      // Try to get user profile, but don't fail if it doesn't exist
      const { data: profile, error: profileError } = await supabase
        .from('users')
        .select('*, role:roles(name, description), department:departments(name, code)')
        .eq('id', user.id)
        .maybeSingle(); // Use maybeSingle instead of single to avoid errors

      // If profile doesn't exist, return null (user not linked)
      if (profileError || !profile) {
        console.warn('User profile not found - user may need to be linked to database');
        return null;
      }

      return {
        id: user.id,
        email: user.email,
        ...profile,
        role: profile.role?.name || 'FACULTY',
        department: profile.department?.name
      };
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  },

  async getSession() {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        this.getCurrentUser().then(user => {
          callback(event, session, user);
        });
      } else {
        callback(event, session, null);
      }
    });
  }
};

