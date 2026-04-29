import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('userToken'));
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile menu state
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(!!localStorage.getItem('userToken'));
    };
    checkAuth();
    window.addEventListener('authChange', checkAuth);
    return () => window.removeEventListener('authChange', checkAuth);
  }, [location]);

  // Route badalne par menu close ho jaye
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    setIsLoggedIn(false);
    window.dispatchEvent(new Event('authChange'));
    navigate('/login');
  };

  return (
    <nav className="bg-slate-950 border-b border-slate-800 text-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-600/20">O</div>
            <span className="text-xl font-bold">Time Complexity</span>
          </Link>

          {/* Desktop Links (Hidden on Mobile) */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link to="/" className="hover:text-blue-400">Home</Link>
            <Link to="/analyzer" className="hover:text-blue-400">Analyzer</Link>
            <Link to="/about" className="hover:text-blue-400">About</Link>
            <Link to="/contact" className="hover:text-blue-400">Contact</Link>
            {isLoggedIn && (
              <Link to="/dashboard" className="text-emerald-400 hover:text-emerald-300 font-bold border-l border-slate-700 pl-6">
                Dashboard
              </Link>
            )}
          </div>

          {/* Right Side Icons & Mobile Button */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-4">
              {!isLoggedIn ? (
                <>
                  <Link to="/login" className="text-sm font-medium hover:text-white">Login</Link>
                  <Link to="/signup" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                    Sign Up
                  </Link>
                </>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/profile" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:border-blue-500 border border-transparent">
                    <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                    </svg>
                  </Link>
                  <button onClick={handleLogout} className="bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-red-500 hover:text-white transition-all">
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button (Hamburger) */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md hover:bg-slate-800 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content (Visible only when isMenuOpen is true) */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 pt-2 pb-6 space-y-2">
          <Link to="/" className="block py-2 text-base font-medium hover:text-blue-400">Home</Link>
          <Link to="/analyzer" className="block py-2 text-base font-medium hover:text-blue-400">Analyzer</Link>
          <Link to="/about" className="block py-2 text-base font-medium hover:text-blue-400">About</Link>
          <Link to="/contact" className="block py-2 text-base font-medium hover:text-blue-400">Contact</Link>
          
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className="block py-2 text-base font-bold text-emerald-400">Dashboard</Link>
              <Link to="/profile" className="block py-2 text-base font-medium text-blue-400">My Profile</Link>
              <button onClick={handleLogout} className="w-full text-left py-2 text-base font-bold text-red-500">Logout</button>
            </>
          ) : (
            <div className="pt-4 border-t border-slate-800 flex flex-col space-y-3">
              <Link to="/login" className="text-center py-2 text-base font-medium bg-slate-800 rounded-lg">Login</Link>
              <Link to="/signup" className="text-center py-2 text-base font-bold bg-blue-600 rounded-lg">Sign Up</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;