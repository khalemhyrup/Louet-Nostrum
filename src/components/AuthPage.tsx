import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useStore } from '../context/StoreContext';
import { Lock, Mail, User, AlertCircle, Sparkles } from 'lucide-react';
import { LouetNostrumLogo } from './LouetNostrumLogo';

export const AuthPage: React.FC = () => {
  const { activePage, navigateTo, setUserProfile, supabaseConfig } = useStore();

  const [isSignUp, setIsSignUp] = useState(activePage === 'signup');

  useEffect(() => {
    setIsSignUp(activePage === 'signup');
  }, [activePage]);

  useEffect(() => {
    // Automatically sign out and clear any existing session when entering the AuthPage
    // to prevent mixing up new users/registrations with old cached accounts (like "farros")
    const clearSessionSilently = async () => {
      try {
        if (supabase) {
          await supabase.auth.signOut();
        }
      } catch (e) {
        console.error('Silent sign out error:', e);
      }
      setUserProfile(null);
    };
    clearSessionSilently();
  }, []);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    if (!email || !password) {
      setError('Please fill in all credentials.');
      setLoading(false);
      return;
    }

    if (isSignUp && !fullName) {
      setError('Please enter your full athletic name.');
      setLoading(false);
      return;
    }

    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    // A. SUPABASE LOGIN / SIGNUP (Real Client Integration)
    if (supabase && supabaseConfig.isConfigured) {
      try {
        if (isSignUp) {
          const { data, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName,
              },
            },
          });

          if (signUpError) throw signUpError;
          
          if (data?.user) {
            setSuccessMsg('Account registered successfully! Please check your email for verification.');
            // Auto login or prompt
            setTimeout(() => {
              setIsSignUp(false);
              setEmail('');
              setPassword('');
              setConfirmPassword('');
              setFullName('');
            }, 3000);
          }
        } else {
          const { data, error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (signInError) throw signInError;

          if (data?.user) {
            setUserProfile({
              id: data.user.id,
              email: data.user.email || '',
              full_name: data.user.user_metadata?.full_name || ''
            });
            navigateTo('home');
          }
        }
      } catch (err: any) {
        setError(err.message || 'An error occurred during authentication.');
      } finally {
        setLoading(false);
      }
      return;
    }

    // B. MOCK LOCALHOST FALLBACK (Perfect user experience when Supabase is not set up)
    try {
      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 800));

      if (isSignUp) {
        setSuccessMsg('Member account registered successfully (Local Sandbox Mode)! Logging you in...');
        setTimeout(() => {
          setUserProfile({
            id: `local_user_${Date.now()}`,
            email,
            full_name: fullName
          });
          navigateTo('home');
        }, 1500);
      } else {
        setUserProfile({
          id: `local_user_${Date.now()}`,
          email,
          full_name: email.split('@')[0].toUpperCase()
        });
        navigateTo('home');
      }
    } catch (err) {
      setError('An error occurred during sandbox login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16 text-black flex flex-col justify-center min-h-[75vh]" id="auth-page">
      {/* Visual Header Block */}
      <div className="text-center space-y-4 mb-8">
        <LouetNostrumLogo variant="full" size={36} />
        <h2 className="text-xl font-extrabold tracking-tight pt-2">
          {isSignUp ? 'BECOME A MEMBER' : 'YOUR ACCOUNT FOR EVERYTHING'}
        </h2>
        <p className="text-xs text-gray-500 font-medium max-w-xs mx-auto leading-relaxed">
          {isSignUp 
            ? 'Sign up to unlock personalized sports recommendations, track standard shipments, and sync wishlists.' 
            : 'Sign in to access your saved shopping bags, historic logs, and member-only pricing drops.'
          }
        </p>
      </div>

      {/* Database Connection Alert Banner */}
      {!supabaseConfig.isConfigured && (
        <div className="bg-[#f5f5f5] rounded-xl p-3 mb-6 flex items-start gap-2.5 border border-gray-100" id="sandbox-info-banner">
          <Sparkles size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-[10px] text-gray-500 font-medium leading-relaxed">
            <span className="text-amber-600 font-bold">● Local Sandbox Mode:</span>
            {' '}Your credentials will be handled dynamically. Feel free to use any demo inputs to explore the private wishlist and bag syncing.
          </div>
        </div>
      )}

      {/* Form Card */}
      <form onSubmit={handleSubmit} className="space-y-4" id="auth-form">
        {error && (
          <div className="bg-red-50 text-red-700 text-xs font-semibold p-3 rounded-lg flex items-center gap-2 border border-red-100" id="auth-error-msg">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-green-50 text-green-700 text-xs font-semibold p-3 rounded-lg border border-green-100 animate-pulse" id="auth-success-msg">
            {successMsg}
          </div>
        )}

        {/* Full Name field (Sign Up only) */}
        {isSignUp && (
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#757575] uppercase">Full Name</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <User size={16} />
              </span>
              <input
                type="text"
                placeholder="Cristiano Ronaldo"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                required
                id="auth-input-fullname"
              />
            </div>
          </div>
        )}

        {/* Email field */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#757575] uppercase">Email Address</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Mail size={16} />
            </span>
            <input
              type="email"
              placeholder="athlete@louetnostrum.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
              required
              id="auth-input-email"
            />
          </div>
        </div>

        {/* Password field */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#757575] uppercase">Password</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Lock size={16} />
            </span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
              required
              id="auth-input-password"
            />
          </div>
        </div>

        {/* Confirm Password field (Sign Up only) */}
        {isSignUp && (
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#757575] uppercase">Confirm Password</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock size={16} />
              </span>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                required
                id="auth-input-confirmpassword"
              />
            </div>
          </div>
        )}

        {/* Sign In CTA */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black hover:bg-gray-800 text-white font-extrabold text-xs md:text-sm py-3.5 rounded-full cursor-pointer transition-colors mt-6 disabled:opacity-55"
          id="auth-submit-btn"
        >
          {loading ? 'Processing Fit...' : (isSignUp ? 'REGISTER ACCOUNT' : 'SIGN IN')}
        </button>
      </form>

      {/* Switch auth mode trigger */}
      <div className="text-center mt-6 text-xs" id="auth-toggle-link">
        <span className="text-[#757575] font-medium">
          {isSignUp ? 'Already a registered athlete? ' : 'Not a Louet Nostrum member yet? '}
        </span>
        <button
          onClick={() => {
            setError(null);
            setSuccessMsg(null);
            setConfirmPassword('');
            navigateTo(isSignUp ? 'signin' : 'signup');
          }}
          type="button"
          className="font-bold underline text-black hover:opacity-75 cursor-pointer ml-1"
        >
          {isSignUp ? 'Sign In' : 'Join Us'}
        </button>
      </div>
    </div>
  );
};
