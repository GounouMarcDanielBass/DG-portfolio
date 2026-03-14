// Supabase client for the Frontend (Gatsby)
// This uses the ANON KEY — it's safe to use in the browser
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.GATSBY_SUPABASE_URL!
const supabaseAnonKey = process.env.GATSBY_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// API base URL
export const API_URL = process.env.GATSBY_API_URL || 'http://localhost:4000'
