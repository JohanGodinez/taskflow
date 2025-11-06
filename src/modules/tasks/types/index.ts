export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: {
    name: string;
    avatar: string;
    initials: string;
  };
  priority: 'low' | 'medium' | 'high';
  due_date: string;
}

export interface Column {
  id: string;
  title: string;
  tasks: Task[];
}
