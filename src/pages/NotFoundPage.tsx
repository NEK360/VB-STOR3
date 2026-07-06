import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="text-8xl sm:text-9xl font-black text-gray-100 mb-4">404</div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">Страница не найдена</h1>
        <p className="text-gray-500 mb-8">
          Страница, которую вы ищете, не существует или была перемещена.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-900 transition-colors"
          >
            <Home size={18} />
            На главную
          </Link>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-2xl font-semibold hover:bg-gray-50 transition-colors"
          >
            <Search size={18} />
            В каталог
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
