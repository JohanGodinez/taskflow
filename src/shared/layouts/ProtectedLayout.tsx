import { Outlet } from 'react-router-dom';

export default function ProtectedLayout() {
  return (
    <div className="protected-layout">
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
