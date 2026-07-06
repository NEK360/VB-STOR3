import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { settings } from '../../store-data/settings';
import { navigation } from '../../store-data/navigation';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <span className="text-3xl font-black">VB</span>
              <span className="text-gray-500 tracking-[0.3em] text-xs uppercase ml-2">STORE</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Магазин кроссовок в г. Изобильный. Доставка по всей России.
            </p>
            <div className="flex gap-3">
              <a
                href={settings.telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center transition-colors"
                aria-label="Telegram"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={settings.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded-xl flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <Phone size={18} />
              </a>
              <a
                href={settings.maxLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center font-bold text-xs transition-colors"
                aria-label="MAX"
              >
                M
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Меню</h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={settings.phoneLink}
                  className="flex items-start gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                >
                  <Phone size={14} className="mt-0.5 flex-shrink-0" />
                  {settings.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-start gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                >
                  <Mail size={14} className="mt-0.5 flex-shrink-0" />
                  {settings.email}
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2 text-gray-400 text-sm">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span>{settings.address}</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Working hours & Delivery */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Режим работы</h3>
            <div className="flex items-start gap-2 text-gray-400 text-sm mb-4">
              <Clock size={14} className="mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">{settings.workingHours}</p>
                <p>{settings.workingTime}</p>
              </div>
            </div>

            <h3 className="font-semibold text-white mb-2 text-sm uppercase tracking-wider">Доставка</h3>
            <ul className="space-y-1">
              {settings.delivery.map((d) => (
                <li key={d} className="text-gray-400 text-xs">• {d}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} VB STORE. Все права защищены.
          </p>
          <p className="text-gray-600 text-xs">
            {settings.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
