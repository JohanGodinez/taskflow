import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuthStore } from './modules/auth/state/authStore';
import { supabase } from './shared/services/supabase';

function App() {
  const { setSession, clearSession } = useAuthStore();

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setSession(session);
      } else {
        clearSession();
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [setSession, clearSession]);

  return (
    <div id="app-layout">
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default App;