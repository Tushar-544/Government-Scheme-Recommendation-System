import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { ShieldCheck, LogOut, User as UserIcon, LayoutDashboard, Search } from 'lucide-react';
import { AuthModal } from './AuthModal';

export function Layout() {
  const { user, profile, setShowAuthModal, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <ShieldCheck className="h-8 w-8 text-indigo-600" />
                <span className="text-xl font-bold text-slate-900">GovMatch</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              {user ? (
                <>
                  <Link to="/schemes" className="text-slate-600 hover:text-indigo-600 flex items-center gap-1">
                    <Search className="h-5 w-5" />
                    <span className="hidden sm:inline">All Schemes</span>
                  </Link>
                  <Link to="/dashboard" className="text-slate-600 hover:text-indigo-600 flex items-center gap-1">
                    <LayoutDashboard className="h-5 w-5" />
                    <span className="hidden sm:inline">Dashboard</span>
                  </Link>
                  <Link to="/profile" className="text-slate-600 hover:text-indigo-600 flex items-center gap-1">
                    <UserIcon className="h-5 w-5" />
                    <span className="hidden sm:inline">{profile?.name || 'Profile'}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-slate-600 hover:text-red-600 flex items-center gap-1 ml-4"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                  Login / Sign Up
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} GovMatch - Indian Government Scheme Recommendation System.
        </div>
      </footer>
      <AuthModal />
    </div>
  );
}
