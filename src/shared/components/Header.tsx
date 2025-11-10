import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthMutations } from '@/modules/auth/hooks/useAuthMutations';
import { LogOut, User } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

export const Header = () => {
  const { logoutMutation } = useAuthMutations();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className='bg-card border-b border-border px-6 py-4'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-6'>
          <Link to="/dashboard" className='text-2xl font-bold text-foreground'>
            TaskFlow
          </Link>
          <nav className="flex items-center gap-4">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/tasks"
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`
              }
            >
              Tasks
            </NavLink>
          </nav>
        </div>

        <div className='flex items-center gap-4'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className='cursor-pointer'>
                <Avatar className='h-8 w-8'>
                  <AvatarImage src='/placeholder.svg' />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem asChild>
                <Link to='/profile'>
                  <User className='h-4 w-4 mr-2' />
                  Perfil
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className='h-4 w-4 mr-2' />
                Cerrar Sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};