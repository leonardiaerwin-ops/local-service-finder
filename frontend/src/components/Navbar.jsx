import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-lg font-bold text-emerald-700">Local Service Finder</Link>

        <nav className="hidden gap-4 md:flex">
          <NavLink to="/providers" className="text-sm font-medium text-slate-700">Providers</NavLink>
          <NavLink to="/favorites" className="text-sm font-medium text-slate-700">Favorites</NavLink>
          {user?.role === 'customer' && <NavLink to="/customer" className="text-sm font-medium text-slate-700">Dashboard</NavLink>}
          {user?.role === 'provider' && <NavLink to="/provider" className="text-sm font-medium text-slate-700">Provider Panel</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" className="text-sm font-medium text-slate-700">Admin</NavLink>}
        </nav>

        <div className="flex items-center gap-2">
          {!user ? (
            <>
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/register" className="btn-primary">Register</Link>
            </>
          ) : (
            <>
              <span className="hidden text-sm text-slate-600 sm:block">{user.full_name}</span>
              <button onClick={logout} className="btn-secondary">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
