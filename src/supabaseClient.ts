import { createClient } from '@supabase/supabase-js';

// Retrieve environment variables with fallback
const meta = import.meta as any;
const env = meta.env || {};
const win = typeof window !== 'undefined' ? (window as any) : {};
const winEnv = win.ENV || {};

const supabaseUrl = (
  winEnv.VITE_SUPABASE_URL ||
  env.VITE_SUPABASE_URL || 
  env.NEXT_PUBLIC_SUPABASE_URL || 
  ''
).trim();

const supabaseAnonKey = (
  winEnv.VITE_SUPABASE_ANON_KEY ||
  env.VITE_SUPABASE_ANON_KEY || 
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
  ''
).trim();

// Check if credentials are valid and not default placeholder values
const isConfigured = 
  !!supabaseUrl && 
  !!supabaseAnonKey && 
  !supabaseUrl.includes('your-supabase-project') && 
  !supabaseAnonKey.includes('your-anon-key') &&
  !supabaseUrl.includes('placeholder');

export const supabase = createClient(
  isConfigured ? supabaseUrl : 'https://placeholder.supabase.co',
  isConfigured ? supabaseAnonKey : 'placeholder-key'
);

export const isSupabaseConfigured = isConfigured;

export const SUPABASE_CONFIG_STATUS = {
  isConfigured,
  url: supabaseUrl,
  hasKey: !!supabaseAnonKey,
};

