import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle, AlertCircle, MessageCircle, Phone } from 'lucide-react';
import { settings } from '../../store-data/settings';
import type { Product } from '../../store-data/products';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product;
  selectedSize?: string;
}

interface FormData {
  name: string;
  phone: string;
  size: string;
  message: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function OrderModal({ isOpen, onClose, product, selectedSize }: OrderModalProps) {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    size: selectedSize || '',
    message: '',
  });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;

    setStatus('sending');

    try {
      // EmailJS integration
      const emailjs = await import('@emailjs/browser');
      await emailjs.send(
        'service_vbstore',   // EmailJS service ID — replace with your actual service ID
        'template_vbstore',  // EmailJS template ID — replace with your actual template ID
        {
          to_email: settings.email,
          from_name: form.name,
          phone: form.phone,
          product_name: product?.name || 'Не указано',
          product_id: product?.id || '',
          size: form.size || 'Не указан',
          message: form.message || 'Без комментариев',
        },
        'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
      );
      setStatus('success');
    } catch {
      // Fallback: mailto link
      const subject = encodeURIComponent(`Заявка с сайта VB STORE — ${product?.name || 'Товар'}`);
      const body = encodeURIComponent(
        `Имя: ${form.name}\nТелефон: ${form.phone}\nТовар: ${product?.name || 'Не указано'}\nАртикул: ${product?.id || ''}\nРазмер: ${form.size || 'Не указан'}\nКомментарий: ${form.message || 'Нет'}`
      );
      window.open(`mailto:${settings.email}?subject=${subject}&body=${body}`);
      setStatus('success');
      setErrorMsg('');
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStatus('idle');
      setForm({ name: '', phone: '', size: selectedSize || '', message: '' });
      setErrorMsg('');
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Оставить заявку</h2>
                {product && (
                  <p className="text-sm text-gray-500 mt-0.5">{product.name}</p>
                )}
              </div>
              <button
                onClick={handleClose}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-4"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="text-green-500" size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Заявка отправлена!</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Мы свяжемся с вами в ближайшее время.
                    </p>
                  </div>
                  {/* Contact shortcuts */}
                  <div className="pt-2 space-y-2">
                    <p className="text-xs text-gray-400">Или напишите нам сами:</p>
                    <div className="flex gap-2 justify-center">
                      <a
                        href={settings.telegramLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-100 transition-colors"
                      >
                        <MessageCircle size={14} /> Telegram
                      </a>
                      <a
                        href={settings.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-2 bg-green-50 text-green-600 rounded-lg text-xs font-medium hover:bg-green-100 transition-colors"
                      >
                        <Phone size={14} /> WhatsApp
                      </a>
                      <a
                        href={settings.maxLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-2 bg-purple-50 text-purple-600 rounded-lg text-xs font-medium hover:bg-purple-100 transition-colors"
                      >
                        MAX
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleClose}
                    className="mt-4 w-full py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-900 transition-colors"
                  >
                    Закрыть
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                      <AlertCircle size={16} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Ваше имя *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Введите имя"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Телефон *
                    </label>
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

                  {product && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Размер
                      </label>
                      <select
                        name="size"
                        value={form.size}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors text-sm bg-white"
                      >
                        <option value="">Выберите размер</option>
                        {product.sizes
                          .filter((s) => s.stock !== 'out_of_stock')
                          .map((s) => (
                            <option key={s.size} value={s.size}>
                              {s.size} {s.insole ? `(стелька ${s.insole})` : ''}
                            </option>
                          ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Комментарий
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Дополнительная информация..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition-colors text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 bg-black text-white rounded-xl font-semibold hover:bg-gray-900 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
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
                        Отправить заявку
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
