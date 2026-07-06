import { motion } from 'framer-motion';
import { Star, MessageCircle, Phone } from 'lucide-react';
import ReviewsSection from '../components/sections/ReviewsSection';
import { reviews } from '../store-data/reviews';
import { settings } from '../store-data/settings';

export default function ReviewsPage() {
  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const fiveStars = reviews.filter((r) => r.rating === 5).length;

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero */}
      <div className="bg-black text-white py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-6xl font-black mb-3">Отзывы</h1>
            <p className="text-gray-400">Реальные отзывы наших покупателей</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-8">
              <div className="text-center">
                <div className="text-5xl font-black mb-1">{avgRating.toFixed(1)}</div>
                <div className="flex items-center justify-center gap-1 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.round(avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                    />
                  ))}
                </div>
                <p className="text-gray-500 text-sm">Средняя оценка</p>
              </div>

              <div className="h-px w-16 sm:h-12 sm:w-px bg-gray-700" />

              <div className="text-center">
                <div className="text-5xl font-black mb-1">{reviews.length}</div>
                <p className="text-gray-500 text-sm">Всего отзывов</p>
              </div>

              <div className="h-px w-16 sm:h-12 sm:w-px bg-gray-700" />

              <div className="text-center">
                <div className="text-5xl font-black mb-1">{fiveStars}</div>
                <p className="text-gray-500 text-sm">Оценок 5 ★</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <ReviewsSection showAll={true} />

      {/* CTA */}
      <div className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-lg mx-auto"
          >
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
              Хотите оставить отзыв?
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Напишите нам в Telegram или WhatsApp — мы всегда рады вашим отзывам!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={settings.telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-full sm:w-auto justify-center bg-blue-500 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-blue-600 transition-colors"
              >
                <MessageCircle size={18} />
                Telegram
              </a>
              <a
                href={settings.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-full sm:w-auto justify-center bg-green-500 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-green-600 transition-colors"
              >
                <Phone size={18} />
                WhatsApp
              </a>
              <a
                href={settings.maxLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-full sm:w-auto justify-center bg-purple-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-purple-700 transition-colors"
              >
                MAX
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
