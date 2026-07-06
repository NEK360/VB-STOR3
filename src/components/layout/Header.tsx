import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, Heart, Phone } from 'lucide-react';
import { navigation } from '../../store-data/navigation';
import { settings } from '../../store-data/settings';
import { useFavorites } from '../../hooks/useFavorites';

interface HeaderProps {
  onSearch?: () => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { count } = useFavorites();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-100'
            : 'bg-white/0'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 flex-shrink-0"
          >
            <span className={`text-2xl font-black tracking-tight ${isScrolled ? 'text-black' : 'text-white'}`}>
              VB
            </span>
            <span className={`text-xs tracking-[0.3em] uppercase font-medium mt-0.5 ${isScrolled ? 'text-gray-500' : 'text-white/70'}`}>
              STORE
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === item.href
                    ? isScrolled ? 'text-black bg-gray-100' : 'text-white bg-white/20'
                    : isScrolled
                    ? 'text-gray-600 hover:text-black hover:bg-gray-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={settings.phoneLink}
              className={`hidden md:flex items-center gap-1.5 text-sm font-medium transition-colors ${
                isScrolled ? 'text-gray-700 hover:text-black' : 'text-white/80 hover:text-white'
              }`}
            >
              <Phone size={14} />
              <span>{settings.phone}</span>
            </a>

            {onSearch && (
              <button
                onClick={onSearch}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                  isScrolled
                    ? 'text-gray-600 hover:bg-gray-100'
                    : 'text-white/80 hover:bg-white/10'
                }`}
                aria-label="Поиск"
              >
                <Search size={18} />
              </button>
            )}

            <Link
              to="/catalog"
              className={`relative w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                isScrolled
                  ? 'text-gray-600 hover:bg-gray-100'
                  : 'text-white/80 hover:bg-white/10'
              }`}
              aria-label="Избранное"
            >
              <Heart size={18} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={`lg:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                isScrolled
                  ? 'text-gray-700 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Меню"
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileOpen(false)} />
            <motion.div
              className="absolute top-0 right-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-between p-6 border-b">
                <span className="text-xl font-black">VB STORE</span>
                <button onClick={() => setIsMobileOpen(false)}>
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 p-6 space-y-1 overflow-y-auto">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      location.pathname === item.href
                        ? 'bg-black text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="p-6 border-t space-y-3">
                <a
                  href={settings.phoneLink}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700"
                >
                  <Phone size={16} />
                  {settings.phone}
                </a>
                <div className="flex gap-2">
                  <a
                    href={settings.telegramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-blue-500 text-white text-xs font-bold rounded-xl text-center"
                  >
                    Telegram
                  </a>
                  <a
                    href={settings.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-green-500 text-white text-xs font-bold rounded-xl text-center"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={settings.maxLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-purple-600 text-white text-xs font-bold rounded-xl text-center"
                  >
                    MAX
                  </a>
                </div>
                <p className="text-xs text-gray-400">
                  {settings.workingHours}: {settings.workingTime}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
