import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase, Profile } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  demoMode: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  toggleDemoMode: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);

  const adminUser: User = {
    id: 'admin-user-id',
    email: 'admin',
    aud: 'authenticated',
    role: 'authenticated',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    user_metadata: { full_name: 'Administrador' },
    app_metadata: { provider: 'local' },
    is_anonymous: false
  };

  const adminProfile: Profile = {
    id: 'admin-user-id',
    email: 'admin',
    full_name: 'Administrador',
    role: 'superadmin',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
        if (session?.user) {
          await loadProfile(session.user.id);
        } else {
          setLoading(false);
        }
      } catch (error) {
        console.error('Error getting session:', error);
        setLoading(false);
      }
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        loadProfile(session.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error && !demoMode) throw error;
      setProfile(data || adminProfile);
    } catch (error) {
      console.error('Error loading profile:', error);
      // In demo mode or if profile doesn't exist, use admin profile
      if (demoMode) {
        setProfile(adminProfile);
      }
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    // Hardcoded admin login
    if (email === 'admin' && password === 'admin22') {
      setDemoMode(true);
      setUser(adminUser);
      setProfile(adminProfile);
      setLoading(false);
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  };

  const signOut = async () => {
    if (demoMode) {
      setDemoMode(false);
      setUser(null);
      setProfile(null);
      setLoading(false);
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const toggleDemoMode = () => {
    if (demoMode) {
      setDemoMode(false);
      setUser(null);
      setProfile(null);
      setLoading(false);
    } else {
      setDemoMode(true);
      setUser(adminUser);
      setProfile(adminProfile);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, demoMode, signIn, signOut, toggleDemoMode }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
