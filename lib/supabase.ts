import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Guest orders aur admin login ke liye Supabase client.
// Sirf anon/publishable key use hoti hai, service role key kabhi frontend mein nahi.
// Env na ho to null milta hai aur checkout WhatsApp fallback par chala jata hai.
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key);
  return client;
}
