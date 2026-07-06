import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../lib/utils';
import { useFavorites } from '../../hooks/useFavorites';
import type { Product } from '../../store-data/products';

interface ProductCardProps {
  product: Product;
  onOrder?: (product: Product) => void;
}

export default function ProductCard({ product, onOrder }: ProductCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hoveredImg, setHoveredImg] = useState(0);
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
    >
      {/* Image area */}
      <Link to={`/catalog/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gray-100 animate-pulse" />
        )}
        <img
          src={hoveredImg === 1 && product.images[1] ? product.images[1] : product.images[0]}
          alt={product.name}
          onLoad={() => setImgLoaded(true)}
          onMouseEnter={() => product.images[1] && setHoveredImg(1)}
          onMouseLeave={() => setHoveredImg(0)}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isSale && product.discount && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
              -{product.discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-black text-white text-xs font-bold px-2 py-1 rounded-lg">
              NEW
            </span>
          )}
          {product.isFeatured && !product.isSale && !product.isNew && (
            <span className="bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded-lg">
              ХИТ
            </span>
          )}
        </div>
      </Link>

      {/* Favorite button */}
      <motion.button
        onClick={() => toggleFavorite(product.id)}
        className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors"
        whileTap={{ scale: 0.85 }}
        aria-label={fav ? 'Убрать из избранного' : 'Добавить в избранное'}
      >
        <Heart
          size={16}
          className={fav ? 'fill-red-500 text-red-500' : 'text-gray-400'}
        />
      </motion.button>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{product.brand}</p>
        <Link to={`/catalog/${product.id}`}>
          <h3 className="font-semibold text-gray-900 text-sm leading-snug hover:text-gray-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <Star size={12} className="fill-yellow-400 text-yellow-400" />
          <span className="text-xs text-gray-500">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        {/* Sizes preview */}
        <div className="flex flex-wrap gap-1 mt-2">
          {product.sizes.slice(0, 4).map((s) => (
            <span
              key={s.size}
              className={`text-xs px-1.5 py-0.5 rounded border ${
                s.stock === 'out_of_stock'
                  ? 'text-gray-300 border-gray-200 line-through'
                  : 'text-gray-600 border-gray-200'
              }`}
            >
              {s.size}
            </span>
          ))}
          {product.sizes.length > 4 && (
            <span className="text-xs text-gray-400">+{product.sizes.length - 4}</span>
          )}
        </div>

        {/* Price row */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs text-gray-400 line-through ml-2">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
          <motion.button
            onClick={() => onOrder?.(product)}
            className="w-9 h-9 bg-black text-white rounded-xl flex items-center justify-center hover:bg-gray-800 transition-colors"
            whileTap={{ scale: 0.9 }}
            aria-label="Заказать"
          >
            <ShoppingBag size={15} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
