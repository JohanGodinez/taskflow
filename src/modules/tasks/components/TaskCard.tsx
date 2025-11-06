import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Calendar, MoreVertical } from 'lucide-react';
import { type Task } from '../types';

interface TaskCardProps {
  task: Task;
  columnId: string;
  handleDragStart: (task: Task, columnId: string) => void;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const TaskCard = ({ task, columnId, handleDragStart }: TaskCardProps) => (
  <Card
    className='mb-3 cursor-move hover:shadow-md transition-shadow'
    draggable
    onDragStart={() => handleDragStart(task, columnId)}
  >
    <CardContent className='p-4'>
      <div className='flex items-start justify-between mb-2'>
        <h4 className='font-medium text-sm'>{task.title}</h4>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant='ghost'
              size='sm'
              className='h-6 w-6 p-0'
            >
              <MoreVertical className='h-3 w-3' />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end'>
            <DropdownMenuItem>Editar</DropdownMenuItem>
            <DropdownMenuItem>Duplicar</DropdownMenuItem>
            <DropdownMenuItem className='text-red-600'>
              Eliminar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <p className='text-xs text-muted-foreground mb-3'>{task.description}</p>

      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Avatar className='h-6 w-6'>
            <AvatarImage src={task.assignee.avatar || '/placeholder.svg'} />
            <AvatarFallback className='text-xs'>
              {task.assignee.initials}
            </AvatarFallback>
          </Avatar>
          <Badge
            variant='secondary'
            className={`text-xs ${getPriorityColor(task.priority)}`}
          >
            {task.priority}
          </Badge>
        </div>

        <div className='flex items-center gap-1 text-xs text-muted-foreground'>
          <Calendar className='h-3 w-3' />
          {task.due_date}
        </div>
      </div>
    </CardContent>
  </Card>
);
