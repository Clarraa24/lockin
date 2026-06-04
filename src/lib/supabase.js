import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

// DEBUG: log environment values (remove for production)
console.log('Supabase URL →', import.meta.env.VITE_SUPABASE_URL);
console.log('Supabase ANON KEY →', import.meta.env.VITE_SUPABASE_ANON_KEY);