import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'YOUR_SUPABASE_URL'
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const config = {
  supabaseUrl,
  supabaseAnonKey,
  jwtSecret: 'your-jwt-secret-key',
  apiUrl: 'http://localhost:3001/api'
}
