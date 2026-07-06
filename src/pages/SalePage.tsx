import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import OrderModal from '../components/ui/OrderModal';
import { getSaleProducts } from '../store-data/products';
import type { Product } from '../store-data/products';

export default function SalePage() {
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const saleProducts = getSaleProducts();

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero */}
      <div className="bg-gradient-to-br from-red-600 to-red-800 text-white py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
              <Tag size={16} />
              Специальные предложения
            </div>
            <h1 className="text-4xl sm:text-6xl font-black mb-3">Распродажа</h1>
            <p className="text-red-100 text-lg">Скидки до 25% на кроссовки</p>
          </motion.div>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {saleProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🏷️</p>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Распродажа скоро начнётся</h2>
            <p className="text-gray-500">Следите за нашими обновлениями!</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-6">
              Товаров со скидкой: <strong>{saleProducts.length}</strong>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {saleProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <ProductCard product={product} onOrder={setOrderProduct} />
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>

      <OrderModal
        isOpen={!!orderProduct}
        onClose={() => setOrderProduct(null)}
        product={orderProduct || undefined}
      />
    </div>
  );
}
