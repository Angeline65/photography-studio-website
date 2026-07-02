import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export function createClient(): SupabaseClient {
  return createSupabaseClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      detectSessionInUrl: true,
      autoRefreshToken: true,
      persistSession: true,
    },
  });
}

// Singleton instance for client components
let clientInstance: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  // Prevent server-side execution
  if (typeof window === 'undefined') {
    throw new Error('getSupabase() can only be called in browser components. Use createServerSupabaseClient() for server components.');
  }
  
  if (!clientInstance) {
    clientInstance = createClient();
  }
  return clientInstance;
}

// Reset the singleton - useful after auth events like password reset
export function resetSupabaseClient(): void {
  clientInstance = null;
}
