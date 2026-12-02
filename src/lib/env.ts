const PLACEHOLDER_MARKERS = ['your-project-ref', 'your-supabase-publishable-key'];

function readEnv(value: string | undefined): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isPlaceholder(value: string): boolean {
  if (!value) return true;
  return PLACEHOLDER_MARKERS.some((marker) => value.includes(marker));
}

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const supabaseEnv = {
  url: readEnv(import.meta.env.VITE_SUPABASE_URL),
  publishableKey: readEnv(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY),
};

export const isSupabaseConfigured =
  !isPlaceholder(supabaseEnv.url) &&
  !isPlaceholder(supabaseEnv.publishableKey) &&
  isValidHttpUrl(supabaseEnv.url);
