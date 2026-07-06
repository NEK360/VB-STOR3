import { motion } from 'framer-motion';
import { Shield, Truck, RotateCcw } from 'lucide-react';
import { advantages } from '../../store-data/advantages';

const iconMap: Record<string, React.ComponentType<{ size: number; className?: string }>> = {
  shield: Shield,
  truck: Truck,
  'rotate-ccw': RotateCcw,
};

export default function Advantages() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">Наши преимущества</h2>
          <p className="text-gray-500">Почему выбирают VB STORE</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {advantages.map((advantage, index) => {
            const Icon = iconMap[advantage.icon];
            return (
              <motion.div
                key={advantage.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center mb-5">
                  {Icon && <Icon size={24} />}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{advantage.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{advantage.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
