import { Outlet, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import api from '../api/axios';

export default function MainLayout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = async () => {
    try {
      await api.post('/logout');
    } catch {
      
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-alabaster text-espresso flex flex-col">
      
      <header className="sticky top-0 z-20 bg-cream border-b border-taupe">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-brass" />
            <span className="text-lg font-semibold tracking-tight text-emerald-imperial">
               Ledger
            </span>
          </div>

          <div className="flex items-center gap-5">
            {user?.email && (
              <span className="text-sm text-stone hidden sm:inline">
                {user.email}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-medium text-espresso border border-taupe rounded-lg hover:bg-alabaster transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-stone" />
              Logout
            </button>
          </div>
        </div>
      </header>

     
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
