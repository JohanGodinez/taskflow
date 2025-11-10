import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import { ProtectedRoute } from './shared/components/ProtectedRoute';
import { PublicRoute } from './shared/components/PublicRoute';
import LoginPage from './modules/auth/pages/LoginPage';
import RegisterPage from './modules/auth/pages/RegisterPage';
import TasksPage from './modules/tasks/pages/TasksPage';
import PublicLayout from './shared/layouts/PublicLayout';
import ProtectedLayout from './shared/layouts/ProtectedLayout';
import ProjectsPage from './modules/projects/pages/ProjectsPage';
import ProfilePage from './modules/user/pages/ProfilePage';
import DashboardPage from './modules/dashboard/pages/DashboardPage';
import { Navigate } from 'react-router-dom';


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
                path: 'tasks',
                element: <TasksPage />,
              },
              {
                path: 'projects',
                element: <ProjectsPage />,
              },
              {
                path: 'profile',
                element: <ProfilePage />,
              },
              {
                path: 'dashboard',
                element: <DashboardPage />,
              },
              {
                path: '/',
                element: <Navigate to="/dashboard" />,
              },
              // Aquí puedes agregar más rutas protegidas, ej: /settings
            ],
          },
        ],
      },
    ],
  },
]);