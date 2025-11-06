import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import { ProtectedRoute } from './shared/components/ProtectedRoute';
import { PublicRoute } from './shared/components/PublicRoute';
import LoginPage from './modules/auth/pages/LoginPage';
import RegisterPage from './modules/auth/pages/RegisterPage';
import DashboardPage from './modules/tasks/pages/DashboardPage';
import PublicLayout from './shared/layouts/PublicLayout';
import ProtectedLayout from './shared/layouts/ProtectedLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      // Rutas Públicas (accesibles sin autenticación)
      {
        element: <PublicRoute />,
        children: [
          {
            element: <PublicLayout />,
            children: [
              { path: 'login', element: <LoginPage /> },
              { path: 'register', element: <RegisterPage /> },
            ],
          },
        ],
      },
      // Rutas Protegidas (requieren autenticación)
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <ProtectedLayout />,
            children: [
              {
                path: '',
                element: <DashboardPage />,
              },
              // Aquí puedes agregar más rutas protegidas, ej: /profile, /settings
            ],
          },
        ],
      },
    ],
  },
]);