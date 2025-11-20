import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  const handleLogoClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'Learning Materials', path: '/learning-materials' },
    { name: 'Maps', path: '/maps' },
    { name: 'Academy', path: '/academy' },
  ];

  const dropdownItems = [
    { name: 'About Us', sectionId: 'about' },
    { name: 'Get in Touch', sectionId: 'contact' },
    { name: 'Learning Videos', sectionId: 'videos' },
    { name: 'YouTube Channels', sectionId: 'channels' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-effect shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Refresh on click */}
          <button 
            onClick={handleLogoClick}
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="text-3xl"
            >
              🎓
            </motion.div>
            <span className="text-2xl font-bold gradient-text">
              LittleMindHub
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`px-4 py-2 rounded-full font-medium transition-all relative group ${
                  location.pathname === item.path
                    ? 'text-button-blue'
                    : 'hover:text-button-blue'
                }`}
              >
                {item.name}
                {/* Underline animation */}
                <span className={`absolute bottom-1 left-4 right-4 h-0.5 bg-button-blue transform origin-left transition-transform duration-300 ${
                  location.pathname === item.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`} />
              </Link>
            ))}
            
            {/* Dropdown Menu - Opens on hover */}
            <div 
              className="relative" 
              ref={dropdownRef}
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                className="px-4 py-2 rounded-full font-medium transition-all hover:text-button-blue flex items-center gap-1 relative group"
              >
                More
                <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                {/* Underline animation */}
                <span className={`absolute bottom-1 left-4 right-4 h-0.5 bg-button-blue transform origin-left transition-transform duration-300 ${
                  isDropdownOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`} />
              </button>
              
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-56 glass-effect rounded-2xl shadow-xl py-2 overflow-hidden"
                  >
                    {dropdownItems.map((item, index) => (
                      <motion.a
                        key={item.name}
                        href={`#${item.sectionId}`}
                        onClick={(e) => handleNavClick(e, item.sectionId)}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="block px-4 py-3 hover:bg-button-blue/10 transition-colors relative group"
                      >
                        {item.name}
                        <span className="absolute left-0 top-0 bottom-0 w-1 bg-button-blue transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                      </motion.a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Simple Theme Switcher in Nav */}
            <motion.button
              onClick={toggleTheme}
              className="p-2.5 rounded-full glass-effect hover:shadow-lg transition-shadow ml-2"
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-full glass-effect"
              whileTap={{ scale: 0.9 }}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg glass-effect"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu - Full screen overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'tween' }}
              className="fixed inset-0 top-20 bg-dirty-white dark:bg-matte-black z-50 md:hidden overflow-y-auto"
            >
              <div className="flex flex-col space-y-2 p-6">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => {
                      setIsOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      location.pathname === item.path
                        ? 'bg-button-blue text-white'
                        : 'hover:bg-button-blue/10'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                <div className="pt-4 border-t border-gray-300 dark:border-gray-700">
                  <p className="px-4 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400">More</p>
                  {dropdownItems.map((item) => (
                    <a
                      key={item.name}
                      href={`#${item.sectionId}`}
                      onClick={(e) => handleNavClick(e, item.sectionId)}
                      className="block px-4 py-3 hover:bg-button-blue/10 rounded-lg transition-all"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navigation;
