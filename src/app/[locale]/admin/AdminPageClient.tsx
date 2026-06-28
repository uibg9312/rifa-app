'use client';

import { useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';
import type { TicketPublic } from '@/types/database';

interface AdminPageClientProps {
  locale: string;
  tickets: TicketPublic[];
}

export default function AdminPageClient({ locale, tickets }: AdminPageClientProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = useCallback(async (email: string, password: string): Promise<boolean> => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const isDevMode = !supabaseUrl || supabaseUrl.includes('placeholder');

    // Dev-mode fallback when Supabase is not configured
    if (isDevMode) {
      if (email === 'admin@rifaonline.com' && password === 'admin123') {
        setIsAuthenticated(true);
        return true;
      }
      return false;
    }

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('Login error:', error.message);
        return false;
      }

      setIsAuthenticated(true);
      return true;
    } catch {
      return false;
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch {
      // Supabase not configured
    }
    setIsAuthenticated(false);
  }, []);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <AdminDashboard
      tickets={tickets}
      initialConfig={null}
      onLogout={handleLogout}
    />
  );
}
