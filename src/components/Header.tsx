import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sparkles, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const navItems = [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Guide', href: '/guide' },
    { label: 'About', href: '/about' },
    { label: 'Support', href: '/support' }
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-2xl text-[#2E2E2E] hover:text-[#FF9AC1] transition-colors"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            BabyAura
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-[#2E2E2E] hover:text-[#FF9AC1] transition-colors font-medium text-sm"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            {!isAuthenticated ? (
              <Link
                to="/app"
                className="px-6 py-2 bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Create Photo
              </Link>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 p-2 hover:bg-[#FFF9F9] rounded-full transition-colors"
                  aria-label="User menu"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FFD6E0] to-[#FF9AC1] rounded-full flex items-center justify-center text-white font-semibold">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#FFD6E0] py-2 animate-slideUp">
                    <div className="px-4 py-3 border-b border-[#FFE8F0]">
                      <p className="text-sm font-semibold text-[#2E2E2E]">{user?.name}</p>
                      <p className="text-xs text-[#2E2E2E]/60 truncate">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setIsDropdownOpen(false)}
                      className="w-full px-4 py-2 text-left text-sm text-[#2E2E2E] hover:bg-[#FFF9F9] transition-colors flex items-center gap-2"
                    >
                      <User className="w-4 h-4" />
                      My Profile
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsDropdownOpen(false);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 hover:bg-[#FFF9F9] rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-[#2E2E2E]" />
            ) : (
              <Menu className="w-6 h-6 text-[#2E2E2E]" />
            )}
          </button>
        </div>

        {isOpen && (
          <nav className="lg:hidden border-t border-[#FFD6E0] py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-[#2E2E2E] hover:bg-[#FFF9F9] rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/app"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 bg-gradient-to-r from-[#FF9AC1] to-[#FFD6E0] text-white rounded-lg font-semibold hover:shadow-lg transition-all text-center"
            >
              Create Photo
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
