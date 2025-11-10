import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/shared/services/supabase';

interface AppUser {
  id: string;
  name: string | null;
  email: string;
  user_name: string | null;
}

const fetchUsers = async () => {
  const { data, error } = await supabase
    .from('users')
    .select('id, name, email, user_name')
    .order('name', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data as AppUser[];
};

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });
};
