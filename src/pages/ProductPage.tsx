import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, Star, Shield, Truck, RotateCcw, MessageCircle, Phone, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import OrderModal from '../components/ui/OrderModal';
import { getProductById, products } from '../store-data/products';
import { useFavorites } from '../hooks/useFavorites';
import { formatPrice } from '../lib/utils';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? getProductById(id) : null;
  const [selectedSize, setSelectedSize] = useState('');
  const [currentImg, setCurrentImg] = useState(0);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    window.scrollTo(0, 0);
    setCurrentImg(0);
    setSelectedSize('');
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-16 px-4">
        <p className="text-6xl mb-4">😕</p>
        <h1 className="text-2xl font-bold mb-2">Товар не найден</h1>
        <p className="text-gray-500 mb-6">Возможно, этот товар больше не доступен</p>
        <Link
          to="/catalog"
          className="px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-900 transition-colors"
        >
          В каталог
        </Link>
      </div>
    );
  }

  const fav = isFavorite(product.id);

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.brand === product.brand || p.category === product.category))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-black transition-colors">Главная</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-black transition-colors">Каталог</Link>
          <span>/</span>
          <span className="text-gray-900 truncate max-w-[200px]">{product.name}</span>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors mb-6"
        >
          <ArrowLeft size={16} />
          Назад
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="relative aspect-square bg-gray-50 rounded-3xl overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImg}
                  src={product.images[currentImg]}
                  alt={`${product.name} — фото ${currentImg + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isSale && product.discount && (
                  <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-xl">
                    -{product.discount}%
                  </span>
                )}
                {product.isNew && (
                  <span className="bg-black text-white text-sm font-bold px-3 py-1 rounded-xl">
                    NEW
                  </span>
                )}
              </div>

              {/* Arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImg((i) => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setCurrentImg((i) => (i + 1) % product.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImg(i)}
                    className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden transition-all ${
                      currentImg === i ? 'ring-2 ring-black' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`фото ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">{product.brand}</p>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">{product.name}</h1>

              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">{product.rating} ({product.reviewsCount} отзывов)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-black text-gray-900">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
              )}
              {product.discount && (
                <span className="bg-red-100 text-red-600 text-sm font-bold px-2.5 py-1 rounded-lg">
                  -{product.discount}%
                </span>
              )}
            </div>

            {/* Colors */}
            {product.colors.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Доступные цвета:</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg capitalize"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-gray-700">Выберите размер:</p>
                {selectedSize && (
                  <span className="text-xs text-gray-400">
                    Выбрано: {selectedSize}
                    {product.sizes.find(s => s.size === selectedSize)?.insole &&
                      ` (стелька ${product.sizes.find(s => s.size === selectedSize)?.insole})`
                    }
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s.size}
                    onClick={() => s.stock !== 'out_of_stock' && setSelectedSize(s.size)}
                    disabled={s.stock === 'out_of_stock'}
                    className={`relative w-12 h-12 rounded-xl text-sm font-semibold transition-all ${
                      s.stock === 'out_of_stock'
                        ? 'bg-gray-50 text-gray-300 cursor-not-allowed line-through'
                        : selectedSize === s.size
                        ? 'bg-black text-white ring-2 ring-black ring-offset-2'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {s.size}
                    {s.stock === 'low_stock' && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-orange-400 rounded-full" />
                    )}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 bg-orange-400 rounded-full inline-block" />
                  — мало осталось
                </span>
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                onClick={() => setIsOrderOpen(true)}
                className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-900 transition-colors"
                whileTap={{ scale: 0.98 }}
              >
                <ShoppingBag size={18} />
                Оставить заявку
              </motion.button>
              <motion.button
                onClick={() => toggleFavorite(product.id)}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-colors ${
                  fav ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                whileTap={{ scale: 0.9 }}
                aria-label={fav ? 'Убрать из избранного' : 'Добавить в избранное'}
              >
                <Heart size={20} className={fav ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
              </motion.button>
            </div>

            {/* Contact buttons */}
            <div className="grid grid-cols-3 gap-2">
              <a
                href="https://t.me/VB_STORE_IZOB"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 py-3 bg-blue-50 text-blue-600 rounded-xl text-xs font-medium hover:bg-blue-100 transition-colors"
              >
                <MessageCircle size={18} />
                Telegram
              </a>
              <a
                href="https://wa.me/79187970230"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 py-3 bg-green-50 text-green-600 rounded-xl text-xs font-medium hover:bg-green-100 transition-colors"
              >
                <Phone size={18} />
                WhatsApp
              </a>
              <a
                href="https://max.ru/u/f9LHodD0cOLiz9hM5Ii73GJeJgs6spgpPuF5_fOcYWQ28roZNJxwUZYSd5Y"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 py-3 bg-purple-50 text-purple-600 rounded-xl text-xs font-bold hover:bg-purple-100 transition-colors"
              >
                <span className="text-lg">М</span>
                MAX
              </a>
            </div>

            {/* Guarantees */}
            <div className="border border-gray-100 rounded-2xl p-4 space-y-3 bg-gray-50">
              <div className="flex items-start gap-3">
                <Shield size={16} className="text-gray-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600">Гарантия 30 дней на каждую модель</p>
              </div>
              <div className="flex items-start gap-3">
                <Truck size={16} className="text-gray-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600">Доставка по РФ: Почта России, СДЭК, Boxberry, Wildberries</p>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw size={16} className="text-gray-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600">14 дней на возврат</p>
              </div>
            </div>

            {/* WB link */}
            {product.wbUrl && (
              <a
                href={product.wbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-purple-600 hover:text-purple-800 font-medium"
              >
                Купить на Wildberries →
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="mt-12 sm:mt-16">
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-4">Описание</h2>
          <div className="max-w-3xl">
            {product.description.split('\n').map((para, i) => (
              para.trim() && (
                <p key={i} className="text-gray-600 leading-relaxed mb-3 text-sm sm:text-base">
                  {para.trim()}
                </p>
              )
            ))}
          </div>
          {product.material && (
            <p className="text-sm text-gray-500 mt-4">
              <span className="font-medium">Материал:</span> {product.material}
            </p>
          )}
        </div>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 sm:mt-16">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-6">Похожие товары</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.id}
                  to={`/catalog/${rp.id}`}
                  className="group block bg-gray-50 rounded-2xl overflow-hidden hover:bg-gray-100 transition-colors"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={rp.images[0]}
                      alt={rp.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-400 mb-1">{rp.brand}</p>
                    <p className="font-semibold text-sm text-gray-900 line-clamp-2">{rp.name}</p>
                    <p className="font-bold text-gray-900 mt-2">{formatPrice(rp.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <OrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        product={product}
        selectedSize={selectedSize}
      />
    </div>
  );
}
