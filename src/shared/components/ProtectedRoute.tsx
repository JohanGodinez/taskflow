import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/modules/auth/state/authStore';

export const ProtectedRoute = () => {
  const { session } = useAuthStore();

  if (!session) {
    // Si no está autenticado, redirige a la página de login
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado, renderiza el componente hijo
  return <Outlet />;
};
