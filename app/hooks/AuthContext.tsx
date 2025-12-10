import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

// Dev mode: Set EXPO_PUBLIC_DEV_MODE=true in your .env file to enable
// Dev mode bypasses authentication for testing
const DEV_MODE = process.env.EXPO_PUBLIC_DEV_MODE === 'true';

// Mock user for dev mode
const createMockUser = (email: string): User => ({
  id: 'dev-user-id',
  email,
  app_metadata: {},
  user_metadata: {},
  aud: 'authenticated',
  created_at: new Date().toISOString(),
});

const createMockSession = (user: User): Session => ({
  access_token: 'dev-token',
  refresh_token: 'dev-refresh-token',
  expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) + 3600,
  token_type: 'bearer',
  user,
});

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  isDevMode: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  signIn: async () => ({ error: null }),
  signOut: async () => {},
  isDevMode: false,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (DEV_MODE) {
      // Dev mode: Auto-login with mock user
      const mockUser = createMockUser('dev@test.com');
      const mockSession = createMockSession(mockUser);
      setUser(mockUser);
      setSession(mockSession);
      setLoading(false);
      console.log('🔧 DEV MODE: Auto-logged in with mock user');
      return;
    }

    // Production mode: Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    if (DEV_MODE) {
      // Dev mode: Accept any credentials
      const mockUser = createMockUser(email);
      const mockSession = createMockSession(mockUser);
      setUser(mockUser);
      setSession(mockSession);
      console.log('🔧 DEV MODE: Signed in with mock user:', email);
      return { error: null };
    }

    // Production mode: Real authentication
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signOut = async () => {
    if (DEV_MODE) {
      // Dev mode: Clear mock session
      setUser(null);
      setSession(null);
      console.log('🔧 DEV MODE: Signed out');
      return;
    }

    // Production mode: Real sign out
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signIn, signOut, isDevMode: DEV_MODE }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
