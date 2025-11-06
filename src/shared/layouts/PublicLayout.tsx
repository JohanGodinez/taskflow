import { Outlet } from 'react-router-dom';

export default function PublicLayout() {
  return (
    <div className="public-layout">
      <header>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>&copy; 2025 Kanban App</p>
      </footer>
    </div>
  );
}
