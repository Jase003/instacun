import { createClient } from '@supabase/supabase-js'

// Vite inyecta las variables que empiezan por VITE_ desde .env
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
)
