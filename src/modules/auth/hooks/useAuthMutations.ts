import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { signIn, signOut, signUp } from '../services/authService';
import { type AuthCredentials } from '../types';
import { useAuthStore } from '../state/authStore';

export const useAuthMutations = () => {
  const navigate = useNavigate();
  const { setSession, clearSession } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: (credentials: AuthCredentials) => signIn(credentials),
    onSuccess: (result) => {
      if (result.data.session) {
        setSession(result.data.session);
        navigate('/');
      }
    },
  });

  const registerMutation = useMutation({
    mutationFn: (credentials: AuthCredentials) => signUp(credentials),
  });

  const logoutMutation = useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      clearSession();
      navigate('/login');
    },
  });

  return { loginMutation, registerMutation, logoutMutation };
};
