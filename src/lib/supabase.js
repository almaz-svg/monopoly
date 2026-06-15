import { createClient } from '@supabase/supabase-js';

const FALLBACK_URL = 'https://xyzxyzxyz.supabase.co';
const FALLBACK_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5enh5enh5eiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjAwMDAwMDAwLCJleHAiOjE5MDAwMDAwMDB9.placeholder';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').startsWith('https://')
  ? import.meta.env.VITE_SUPABASE_URL
  : FALLBACK_URL;

const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').startsWith('eyJ')
  ? import.meta.env.VITE_SUPABASE_ANON_KEY
  : FALLBACK_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
