import { createClient } from '@supabase/supabase-js';

// Retrieve environment variables with fallback
const meta = import.meta as any;
const env = meta.env || {};

const supabaseUrl = (env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
const supabaseAnonKey = (env.VITE_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

// Check if credentials are valid and not default placeholder values
const isConfigured = 
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-supabase-project') && 
  !supabaseAnonKey.includes('your-anon-key');

export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

export const SUPABASE_CONFIG_STATUS = {
  isConfigured,
  url: supabaseUrl,
  hasKey: !!supabaseAnonKey,
};
