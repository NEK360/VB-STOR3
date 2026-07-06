import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../ui/ProductCard';
import OrderModal from '../ui/OrderModal';
import { getFeaturedProducts } from '../../store-data/products';
import type { Product } from '../../store-data/products';

export default function FeaturedProducts() {
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const featured = getFeaturedProducts();

  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Хиты продаж</h2>
            <p className="text-gray-500 mt-1">Самые популярные модели</p>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-black transition-colors"
          >
            Весь каталог
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrder={setOrderProduct}
            />
          ))}
        </div>
      </div>

      {/* Order Modal */}
      <OrderModal
        isOpen={!!orderProduct}
        onClose={() => setOrderProduct(null)}
        product={orderProduct || undefined}
      />
    </section>
  );
}
