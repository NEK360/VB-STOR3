import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, Quote } from 'lucide-react';
import { reviews } from '../../store-data/reviews';

interface ReviewsSectionProps {
  limit?: number;
  showAll?: boolean;
}

export default function ReviewsSection({ limit = 3, showAll = false }: ReviewsSectionProps) {
  const displayReviews = showAll ? reviews : reviews.slice(0, limit);

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Отзывы</h2>
            <p className="text-gray-500 mt-1">Что говорят наши покупатели</p>
          </div>
          {!showAll && (
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-black transition-colors"
            >
              Все отзывы
              <ArrowRight size={16} />
            </Link>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {displayReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors"
            >
              {/* Quote icon */}
              <Quote size={20} className="text-gray-300 mb-4" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-4">{review.text}</p>

              {/* Product */}
              {review.productName && (
                <p className="text-xs text-gray-400 mb-3">Товар: {review.productName}</p>
              )}

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                  {review.verified && (
                    <p className="text-xs text-green-600">✓ Проверенный покупатель</p>
                  )}
                </div>
                <span className="text-xs text-gray-400">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
