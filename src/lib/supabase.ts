import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabaseEnv } from './env';

/**
 * Single shared Supabase client for the entire browser application.
 * Returns null when Vite environment variables are missing or still placeholders.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseEnv.url, supabaseEnv.publishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export function requireSupabaseClient(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local.',
    );
  }
  return supabase;
}
