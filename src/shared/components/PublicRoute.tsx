import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/modules/auth/state/authStore';

export const PublicRoute = () => {
  const { session } = useAuthStore();

  if (session) {
    // Si está autenticado, redirige al panel principal
    return <Navigate to="/" replace />;
  }

  // Si no está autenticado, renderiza el componente hijo (login, register)
  return <Outlet />;
};
