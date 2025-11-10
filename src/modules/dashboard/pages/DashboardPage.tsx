import { ProjectCard } from '../components/ProjectCard';
import { NewProjectSheet } from '../components/NewProjectSheet';

const projects = [
  {
    id: '1',
    name: 'Proyecto A',
    description: 'Descripción del Proyecto A',
  },
  {
    id: '2',
    name: 'Proyecto B',
    description: 'Descripción del Proyecto B',
  },
  {
    id: '3',
    name: 'Proyecto C',
    description: 'Descripción del Proyecto C',
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Proyectos</h1>
        <NewProjectSheet />
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}