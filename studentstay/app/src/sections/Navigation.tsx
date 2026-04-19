import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Wine, Home as HomeIcon, BookOpen, Newspaper, Users, Mail, Search, Building2, User, LogOut, Heart } from 'lucide-react';
import { navigationConfig } from '../config';
import { Input } from '../components/ui/input';
import { useAuth } from '../context/AuthContext';
import { useSaved } from '../context/SavedContext';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home: HomeIcon, BookOpen, Newspaper, Users, Mail, Menu, X, ChevronDown, Wine, Building2, Search,
};

interface NavigationProps {
  onSearch?: (query: string) => void;
}

export function Navigation({ onSearch }: NavigationProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const { savedCount } = useSaved();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const handleSearch = () => {
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery);
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const isHomePage = location.pathname === '/';
  const isPropertiesPage = location.pathname.startsWith('/properties');

  const handleNavClick = (link: typeof navigationConfig.navLinks[0]) => {
    if (link.name === 'Home') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (link.name === 'Properties' || link.name === 'Rooms') {
      navigate('/properties');
    } else if (link.name === 'About') {
      navigate('/about');
    } else if (link.name === 'FAQ') {
      navigate('/faq');
    } else if (link.name === 'Tips') {
      navigate('/blog');
    } else {
      // For all other links (Cities, How It Works, Reviews, Contact)
      if (!isHomePage) {
        navigate('/');
        // Give React time to render the home page before scrolling
        setTimeout(() => scrollToSection(link.href), 100);
      } else {
        scrollToSection(link.href);
      }
    }
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const navLinks = navigationConfig.navLinks;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        isScrolled || !isHomePage
          ? 'bg-wine-100 py-3 border-b border-gold-500/10 shadow-sm'
          : 'bg-transparent py-5'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-3 group"
          aria-label={navigationConfig.brandName}
        >
          <div className="flex flex-col">
            <span className={`font-serif text-xl tracking-wide ${!isScrolled && isHomePage ? 'text-wine-100' : 'text-gold-500'}`}>{navigationConfig.brandName}</span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8" role="menubar">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
              role="none"
            >
              <button
                onClick={() => handleNavClick(link)}
                className={`flex items-center gap-1 text-sm transition-colors duration-300 py-2 ${
                  (link.name === 'Rooms' && isPropertiesPage) ||
                  (link.name === 'Home' && isHomePage)
                    ? (!isScrolled && isHomePage ? 'text-wine-100 font-semibold' : 'text-gold-600 font-semibold')
                    : (!isScrolled && isHomePage) ? 'text-wine-100/90 hover:text-white' : 'text-wine-900/80 hover:text-gold-500'
                }`}
                role="menuitem"
                aria-haspopup={link.dropdown ? 'true' : undefined}
                aria-expanded={link.dropdown ? activeDropdown === link.name : undefined}
              >
                {link.name}
                {link.dropdown && (
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                    activeDropdown === link.name ? 'rotate-180' : ''
                  }`} aria-hidden="true" />
                )}
              </button>

              {/* Dropdown Menu */}
              {link.dropdown && (
                <div
                  className={`absolute top-full left-0 pt-2 transition-all duration-300 ${
                    activeDropdown === link.name
                      ? 'opacity-100 visible translate-y-0'
                      : 'opacity-0 invisible -translate-y-2'
                  }`}
                  role="menu"
                >
                  <div className="bg-white/95 backdrop-blur-md rounded-md overflow-hidden min-w-[180px] border border-gold-500/10 shadow-lg">
                    {link.dropdown.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => {
                          navigate('/properties');
                          setActiveDropdown(null);
                        }}
                        className="block w-full text-left px-4 py-3 text-sm text-wine-900/80 hover:bg-gold-500/10 hover:text-gold-500 transition-colors"
                        role="menuitem"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Favorites Button */}
          <button
            onClick={() => {
              if (isAuthenticated) {
                navigate('/dashboard#saved');
                // Small hack to ensure we scroll to the section
                setTimeout(() => {
                  const el = document.getElementById('saved-properties');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              } else {
                navigate('/login');
              }
            }}
            className={`relative p-2 transition-colors ${!isScrolled && isHomePage ? 'text-white hover:text-gold-500' : 'text-wine-900/60 hover:text-gold-500'}`}
            title="Saved Properties"
            aria-label="Saved Properties"
          >
            <Heart className={`w-5 h-5 ${savedCount > 0 ? 'fill-current text-gold-500' : ''}`} />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold-500 text-wine-100 text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-sm">
                {savedCount}
              </span>
            )}
          </button>

          {/* Search Button */}
          <div className="relative">
            {showSearch ? (
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Search properties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-48 h-9 bg-white/80 border-gold-500/20 text-wine-900 text-sm"
                  autoFocus
                />
                <button
                  onClick={handleSearch}
                  className="p-2 text-gold-500 hover:text-gold-600"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setShowSearch(false)}
                  className={`p-2 transition-colors ${!isScrolled && isHomePage ? 'text-white hover:text-gold-500' : 'text-wine-900/60 hover:text-wine-900'}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowSearch(true)}
                className={`p-2 transition-colors ${!isScrolled && isHomePage ? 'text-white hover:text-gold-500' : 'text-wine-900/60 hover:text-gold-500'}`}
                aria-label="Open search"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* List Property Button */}
          <button
            onClick={() => {
              if (isAuthenticated && user?.role === 'landlord') {
                navigate('/landlord-dashboard');
              } else {
                navigate('/landlords');
              }
            }}
            className={`px-5 py-2.5 text-sm font-medium rounded transition-colors ${
              !isScrolled && isHomePage 
                ? 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm' 
                : 'bg-gold-500/10 text-gold-600 hover:bg-gold-500/20'
            }`}
            aria-label="List Property"
          >
            List Property
          </button>

          {/* User Auth Info or Login/Signup */}
          {isAuthenticated ? (
            <div className="relative ml-2" onMouseEnter={() => setShowUserDropdown(true)} onMouseLeave={() => setShowUserDropdown(false)}>
              <button 
                className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 hover:bg-gold-500/20 transition-colors"
                aria-label="User menu"
              >
                {user?.name ? user.name.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
              </button>
              
              {showUserDropdown && (
                <div className="absolute right-0 top-full pt-2 w-48 transition-all duration-300">
                  <div className="bg-white/95 backdrop-blur-md rounded-md overflow-hidden border border-gold-500/10 shadow-lg py-1">
                    <div className="px-4 py-2 border-b border-gold-500/10">
                      <p className="text-sm font-medium text-wine-900 truncate">{user?.name}</p>
                      <p className="text-xs text-wine-900/60 truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        if (user?.role === 'admin') {
                          navigate('/admin-dashboard');
                        } else if (user?.role === 'landlord') {
                          navigate('/landlord-dashboard');
                        } else {
                          navigate('/dashboard');
                        }
                      }}
                      className="w-full text-left px-4 py-3 flex items-center gap-2 text-sm text-wine-900/80 hover:bg-gold-500/10 hover:text-gold-500 transition-colors"
                    >
                      <HomeIcon className="w-4 h-4" />
                      Dashboard
                    </button>
                    <button
                      onClick={() => {
                        logout();
                        setShowUserDropdown(false);
                        navigate('/');
                      }}
                      className="w-full text-left px-4 py-3 flex items-center gap-2 text-sm text-wine-900/80 hover:bg-gold-500/10 hover:text-gold-500 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 ml-2">
              <button
                onClick={() => navigate('/login')}
                className={`px-4 py-2.5 text-sm font-medium rounded transition-colors ${
                  !isScrolled && isHomePage 
                    ? 'text-white hover:bg-white/10' 
                    : 'text-wine-900/80 hover:bg-gold-500/5'
                }`}
              >
                Log In
              </button>
              <button
                onClick={() => navigate('/signup')}
                className={`rounded px-5 py-2.5 text-sm font-medium transition-colors ${
                  !isScrolled && isHomePage 
                    ? 'bg-wine-100 text-wine-900 hover:bg-white shadow-sm' 
                    : 'bg-gold-500 text-wine-100 hover:bg-gold-600 shadow-sm'
                }`}
              >
                Sign Up
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden p-2 transition-colors ${!isScrolled && isHomePage ? 'text-white' : 'text-wine-900'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[60px] bg-wine-100 z-[1001] transition-all duration-500 overflow-y-auto ${
          isMobileMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible pointer-events-none'
        }`}
        role="menu"
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="container-custom py-8 flex flex-col gap-2">
          {/* Mobile Search */}
          <div className="flex items-center gap-2 mb-4">
            <Input
              type="text"
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 h-12 bg-white/60 border-gold-500/20 text-wine-900"
            />
            <button
              onClick={handleSearch}
              className="p-3 bg-gold-500 text-wine-100 rounded-lg"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {navLinks.map((link, index) => {
            const IconComponent = iconMap[link.icon];
            return (
              <div
                key={link.name}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.dropdown ? (
                  <div>
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                      className="flex items-center justify-between w-full py-4 text-lg text-wine-900 border-b border-gold-500/10"
                      aria-expanded={activeDropdown === link.name}
                      role="menuitem"
                    >
                      <span className="flex items-center gap-3">
                        {IconComponent && <IconComponent className="w-5 h-5 text-gold-500" />}
                        {link.name}
                      </span>
                      <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${
                        activeDropdown === link.name ? 'rotate-180' : ''
                      }`} aria-hidden="true" />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        activeDropdown === link.name ? 'max-h-40' : 'max-h-0'
                      }`}
                      role="menu"
                    >
                      {link.dropdown.map((item) => (
                        <button
                          key={item.name}
                          onClick={() => {
                            navigate('/properties');
                            setIsMobileMenuOpen(false);
                          }}
                          className="block w-full text-left pl-12 py-3 text-wine-900/70 hover:text-gold-500"
                          role="menuitem"
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => handleNavClick(link)}
                    className="flex items-center gap-3 w-full py-4 text-lg text-wine-900 border-b border-gold-500/10 hover:text-gold-500 transition-colors"
                    role="menuitem"
                  >
                    {IconComponent && <IconComponent className="w-5 h-5 text-gold-500" />}
                    {link.name}
                  </button>
                )}
              </div>
            );
          })}

          {/* List Property Button - Mobile */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              if (isAuthenticated && user?.role === 'landlord') {
                navigate('/landlord-dashboard');
              } else {
                navigate('/landlords');
              }
            }}
            className="px-6 py-3 text-sm font-medium tracking-wide border border-gold-500 text-gold-500 rounded mt-4 text-center hover:bg-gold-500 hover:text-wine-100 transition-all duration-300"
            role="menuitem"
          >
            List Property
          </button>

          {isAuthenticated ? (
            <div className="mt-4 pt-4 border-t border-gold-500/10">
              <div className="flex items-center gap-3 mb-4 px-2">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-500/20 text-gold-500">
                  {user?.name ? user.name.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-wine-900">{user?.name}</p>
                  <p className="text-xs text-wine-900/60">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (user?.role === 'admin') {
                    navigate('/admin-dashboard');
                  } else if (user?.role === 'landlord') {
                    navigate('/landlord-dashboard');
                  } else {
                    navigate('/dashboard');
                  }
                }}
                className="flex items-center gap-3 w-full py-4 text-lg text-wine-900 border-b border-gold-500/10 hover:text-gold-500 transition-colors"
                role="menuitem"
              >
                <HomeIcon className="w-5 h-5 text-gold-500" />
                Dashboard
              </button>
              <button
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                  navigate('/');
                }}
                className="flex items-center gap-3 w-full py-4 text-lg text-wine-900 hover:text-gold-500 transition-colors"
                role="menuitem"
              >
                <LogOut className="w-5 h-5 text-gold-500" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 mt-4">
              <button
                onClick={() => {
                  navigate('/login');
                  setIsMobileMenuOpen(false);
                }}
                className="px-6 py-3 text-lg font-medium text-wine-900 border border-gold-500/30 rounded text-center hover:bg-gold-500/5 transition-all duration-300"
                role="menuitem"
              >
                Log In
              </button>
              <button
                onClick={() => {
                  navigate('/signup');
                  setIsMobileMenuOpen(false);
                }}
                className="btn-primary rounded text-center py-3 text-lg"
                role="menuitem"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
