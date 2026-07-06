import { motion } from 'framer-motion';
import FAQSection from '../components/sections/FAQSection';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { settings } from '../store-data/settings';

export default function FAQPage() {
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
            <h1 className="text-4xl sm:text-6xl font-black mb-3">FAQ</h1>
            <p className="text-gray-400">Ответы на частые вопросы</p>
          </motion.div>
        </div>
      </div>

      <FAQSection />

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
              Не нашли ответ?
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Задайте вопрос в чате. Работаем {settings.workingHours} с {settings.workingTime}.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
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
            <Link
              to="/contacts"
              className="text-sm text-gray-500 hover:text-black underline transition-colors"
            >
              Страница контактов →
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
