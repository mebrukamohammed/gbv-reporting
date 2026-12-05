import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// Helper to safely read a valid non-expired user session
export async function getValidUser() {
  const { data: { session }, error } = await supabase.auth.getSession();

  if (error) {
    // Clear stale/expired JWT from local storage automatically
    await supabase.auth.signOut({ scope: 'local' });
    return null;
  }

  return session?.user ?? null;
}