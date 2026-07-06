import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { settings } from '../store-data/settings';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function ContactsPage() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;

    setStatus('sending');

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(
        'service_vbstore',
        'template_contact',
        {
          to_email: settings.email,
          from_name: form.name,
          phone: form.phone,
          message: form.message,
        },
        'YOUR_PUBLIC_KEY'
      );
      setStatus('success');
    } catch {
      // Fallback to mailto
      const subject = encodeURIComponent('Сообщение с сайта VB STORE');
      const body = encodeURIComponent(`Имя: ${form.name}\nТелефон: ${form.phone}\nСообщение: ${form.message}`);
      window.open(`mailto:${settings.email}?subject=${subject}&body=${body}`);
      setStatus('success');
    }
  };

  const contactItems = [
    {
      icon: Phone,
      label: 'Телефон',
      value: settings.phone,
      href: settings.phoneLink,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Mail,
      label: 'Email',
      value: settings.email,
      href: `mailto:${settings.email}`,
      color: 'bg-gray-50 text-gray-600',
    },
    {
      icon: MapPin,
      label: 'Адрес',
      value: settings.address,
      href: `https://maps.yandex.ru/?text=${encodeURIComponent(settings.address)}`,
      color: 'bg-red-50 text-red-600',
    },
    {
      icon: Clock,
      label: 'Режим работы',
      value: `${settings.workingHours}: ${settings.workingTime}`,
      href: undefined,
      color: 'bg-green-50 text-green-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Hero */}
      <div className="bg-black text-white py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-6xl font-black mb-3">Контакты</h1>
            <p className="text-gray-400">Свяжитесь с нами любым удобным способом</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Info */}
          <div className="space-y-8">
            {/* Contact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="block p-5 bg-white rounded-2xl hover:shadow-md transition-shadow"
                    >
                      <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center mb-3`}>
                        <item.icon size={18} />
                      </div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-sm font-medium text-gray-900">{item.value}</p>
                    </a>
                  ) : (
                    <div className="p-5 bg-white rounded-2xl">
                      <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center mb-3`}>
                        <item.icon size={18} />
                      </div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-sm font-medium text-gray-900">{item.value}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Messengers */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Написать нам</h2>
              <div className="grid grid-cols-3 gap-3">
                <a
                  href={settings.telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-4 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-2xl transition-colors"
                >
                  <MessageCircle size={24} />
                  <span className="text-xs font-semibold">Telegram</span>
                  <span className="text-xs text-blue-400 text-center">{settings.telegram}</span>
                </a>
                <a
                  href={settings.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-4 bg-green-50 hover:bg-green-100 text-green-600 rounded-2xl transition-colors"
                >
                  <Phone size={24} />
                  <span className="text-xs font-semibold">WhatsApp</span>
                  <span className="text-xs text-green-400 text-center">{settings.whatsapp}</span>
                </a>
                <a
                  href={settings.maxLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 p-4 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-2xl transition-colors"
                >
                  <span className="text-2xl font-black">М</span>
                  <span className="text-xs font-semibold">MAX</span>
                  <span className="text-xs text-purple-400 text-center">max.ru</span>
                </a>
              </div>
            </div>

            {/* Address map placeholder */}
            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Наш адрес</h3>
                <p className="text-sm text-gray-500 mt-1">{settings.address}</p>
              </div>
              <div className="bg-gray-100 h-40 flex items-center justify-center">
                <a
                  href={`https://maps.yandex.ru/?text=${encodeURIComponent(settings.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 hover:text-black transition-colors"
                >
                  📍 Открыть на карте →
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-black text-gray-900 mb-2">Написать нам</h2>
              <p className="text-gray-500 text-sm mb-6">
                Оставьте сообщение — мы ответим в ближайшее время
              </p>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-green-500" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Сообщение отправлено!</h3>
                  <p className="text-gray-500">Мы свяжемся с вами в ближайшее время.</p>
                  <button
                    onClick={() => { setStatus('idle'); setForm({ name: '', phone: '', message: '' }); }}
                    className="mt-6 px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-900 transition-colors"
                  >
                    Отправить ещё
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === 'error' && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
                      <AlertCircle size={16} />
                      Ошибка отправки. Попробуйте позже.
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Имя *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Ваше имя"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Телефон *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+7 000 000-00-00"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Сообщение</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Ваш вопрос..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-black text-white rounded-xl font-bold hover:bg-gray-900 transition-colors disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z"/>
                        </svg>
                        Отправка...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Отправить сообщение
                      </>
                    )}
                  </button>
                  <p className="text-xs text-gray-400 text-center">
                    Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
