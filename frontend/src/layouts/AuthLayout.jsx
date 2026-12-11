import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-alabaster flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8 flex items-center gap-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-brass" />
        <span className="text-xl font-semibold tracking-tight text-emerald-imperial">
           Ledger
        </span>
      </div>

      <div className="w-full max-w-md bg-cream border border-taupe rounded-xl overflow-hidden shadow-xs">
        <div className="h-1 w-full bg-brass" />
        <div className="p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
