import { supabase } from '../../../shared/services/supabase';
import { type AuthCredentials } from '../types';

/**
 * Registra un nuevo usuario en Supabase.
 */
export const signUp = async ({ name, email, password, userName }: AuthCredentials) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name: name,
        user_name: userName,
        display_name: name,
      },
    },
  });

  return { data, error };
};

/**
 * Inicia sesión de un usuario con email y contraseña.
 */
export const signIn = async ({ email, password }: AuthCredentials) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  return { data, error };
};

/**
 * Cierra la sesión del usuario actual.
 */
export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};
