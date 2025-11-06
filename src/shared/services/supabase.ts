import { createClient } from '@supabase/supabase-js';

// Lee las variables de entorno
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Valida que las variables de entorno estén definidas
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('La URL y la Anon Key de Supabase deben estar definidas en el archivo .env');
}

// Exporta el cliente de Supabase para usarlo en toda la aplicación
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
