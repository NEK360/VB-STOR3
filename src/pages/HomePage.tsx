import { motion } from 'framer-motion';
import Hero from '../components/sections/Hero';
import FeaturedProducts from '../components/sections/FeaturedProducts';
import Advantages from '../components/sections/Advantages';
import ReviewsSection from '../components/sections/ReviewsSection';
import FAQSection from '../components/sections/FAQSection';
import { Link } from 'react-router-dom';
import { Tag, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { settings } from '../store-data/settings';

export default function HomePage() {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
      <Advantages />

      {/* Sale Banner */}
      <section className="py-10 sm:py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 p-8 sm:p-10"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Tag className="text-red-400" size={20} />
                <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">Распродажа</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">Скидки до 25%</h2>
              <p className="text-gray-400 mt-1 text-sm">На выбранные модели кроссовок</p>
            </div>
            <Link
              to="/sale"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-2xl font-bold text-sm hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              Смотреть скидки
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      <ReviewsSection limit={3} />
      <FAQSection limit={5} />

      {/* Contact CTA */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
              Остались вопросы?
            </h2>
            <p className="text-gray-500 mb-8">
              Свяжитесь с нами любым удобным способом. Работаем&nbsp;
              <strong>{settings.workingHours}</strong> с {settings.workingTime}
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
      </section>
    </div>
  );
}
