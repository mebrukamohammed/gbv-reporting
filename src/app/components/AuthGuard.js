'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Lock, Home } from 'lucide-react';
import { supabase, getValidUser } from '../lib/supabase';
import AuthModal from './AuthModal';

export default function AuthGuard({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [authModal, setAuthModal] = useState('login');

  useEffect(() => {
    let mounted = true;

    getValidUser().then((validUser) => {
      if (mounted) {
        setUser(validUser);
        setChecking(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || event === 'TOKEN_REFRESH_FAILED') {
        setUser(null);
      } else {
        setUser(session?.user ?? null);
      }
      setChecking(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F5EEFF] via-white to-[#F3E8FF] text-[#4C1D95] font-bold">
        Verifying session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F5EEFF] via-white to-[#F3E8FF] px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-purple-200 shadow-xl p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-purple-100 text-[#5B21B6] flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#4C1D95]">
            Sign In Required
          </h1>
          <p className="text-sm text-purple-800/80 leading-relaxed">
            Please log in or create an account to access this section. Unsigned visitors can browse the Home page.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setAuthModal('login')}
              className="px-6 py-3 rounded-xl bg-[#4C1D95] text-white font-bold text-sm hover:bg-[#3B0764]"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => setAuthModal('signup')}
              className="px-6 py-3 rounded-xl border border-purple-300 bg-purple-50 text-[#4C1D95] font-bold text-sm hover:bg-purple-100"
            >
              Create Account
            </button>
          </div>
          <div className="pt-2">
            <Link
              href="/home"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:underline"
            >
              <Home className="w-3.5 h-3.5" />
              Back to Home
            </Link>
          </div>
        </div>

        {authModal && (
          <AuthModal
            initialMode={authModal}
            onClose={() => setAuthModal(null)}
            onAuthSuccess={(loggedInUser) => setUser(loggedInUser)}
          />
        )}
      </div>
    );
  }

  return <>{children}</>;
}