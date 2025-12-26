
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Vote', path: '/vote' },
    { name: 'Gift', path: '/gift' },
    { name: 'Rate Us', path: '/rate' },
  ];

  if (user?.isAdmin) {
    navLinks.push({ name: 'Admin', path: '/admin' });
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl font-black text-[#39FF14] neon-text tracking-tighter">ORYN SERVER</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-semibold transition-colors uppercase tracking-widest ${
                    isActive(link.path) 
                      ? "text-[#39FF14] neon-text" 
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
                <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full border border-[#39FF14]/50" />
                <button onClick={logout} className="text-xs font-bold text-gray-400 hover:text-[#39FF14] uppercase">Logout</button>
              </div>
            ) : (
              <Link to="/vote" className="text-sm font-bold text-[#39FF14] uppercase hover:underline">Sign In</Link>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16v12H4z"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/95 border-b border-white/10 px-2 pt-2 pb-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-bold text-gray-300 hover:text-[#39FF14] border-b border-white/5"
            >
              {link.name}
            </Link>
          ))}
          {user && (
             <button onClick={() => { logout(); setIsOpen(false); }} className="w-full text-left px-3 py-4 text-red-500 font-bold">Logout</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
