import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';

export default function ProtectedLayout() {
  return (
    <div className="protected-layout">
      <Header />
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}