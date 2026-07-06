import { Link, useLocation } from 'react-router-dom';
import { Home, Grid3X3, Tag, Star, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const mobileNavItems = [
  { label: 'Главная', href: '/', icon: Home },
  { label: 'Каталог', href: '/catalog', icon: Grid3X3 },
  { label: 'Скидки', href: '/sale', icon: Tag },
  { label: 'Отзывы', href: '/reviews', icon: Star },
  { label: 'Контакты', href: '/contacts', icon: Phone },
];

export default function MobileNav() {
  const location = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 safe-area-inset-bottom">
      <nav className="flex items-center justify-around px-2 py-2">
        {mobileNavItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors min-w-0"
            >
              <motion.div
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <item.icon
                  size={20}
                  className={isActive ? 'text-black' : 'text-gray-400'}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
              </motion.div>
              <span
                className={`text-[10px] font-medium truncate max-w-[52px] ${
                  isActive ? 'text-black' : 'text-gray-400'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
