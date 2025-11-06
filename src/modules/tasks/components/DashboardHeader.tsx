import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { useAuthMutations } from '@/modules/auth/hooks/useAuthMutations';
import { Bell, LogOut, Search, Settings, User, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NewTaskSheet } from './NewTaskSheet';

interface DashboardHeaderProps {
  newTaskDialog: boolean;
  setNewTaskDialog: (open: boolean) => void;
}

export const DashboardHeader = ({ newTaskDialog, setNewTaskDialog }: DashboardHeaderProps) => {
  const { logoutMutation } = useAuthMutations();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className='bg-card border-b border-border px-6 py-4'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <h1 className='text-2xl font-bold text-foreground'>TaskFlow</h1>
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4' />
            <Input placeholder='Buscar tareas...' className='pl-10 w-64' />
          </div>
        </div>

        <div className='flex items-center gap-4'>
          <Button variant='outline' size='sm'>
            <Users className='h-4 w-4 mr-2' />
            Invitar
          </Button>

          <NewTaskSheet open={newTaskDialog} onOpenChange={setNewTaskDialog} />

          <Button variant='ghost' size='sm'>
            <Bell className='h-4 w-4' />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='ghost' size='sm'>
                <Avatar className='h-8 w-8'>
                  <AvatarImage src='/placeholder.svg' />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem asChild>
                <Link to='/profile'>
                  <User className='h-4 w-4 mr-2' />
                  Perfil
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className='h-4 w-4 mr-2' />
                Configuración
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
