import React from 'react';
import { ShieldCheck, Heart, Home, Sparkles, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { WaveDivider } from './WaveDivider';

const TRUST_ITEMS = [
  {
    icon: Heart,
    title: 'Amor em Cada Detalhe',
    description: 'Cuidado afetivo e conexão verdadeira com cada cãozinho todos os dias.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança em Primeiro Lugar',
    description: 'Espaços cercados, higienizados e monitorados por equipe especializada.',
  },
  {
    icon: Sparkles,
    title: 'Conforto Todos os Dias',
    description: 'Caminhas elevadas, áreas sombreadas e descanso tranquilo entre brincadeiras.',
  },
  {
    icon: Home,
    title: 'Um Lar Longe de Casa',
    description: 'Ambiente acolhedor na Saúde para seu cachorro se sentir em família.',
  },
  {
    icon: Camera,
    title: 'Notícias e Fotos Diárias',
    description: 'Acompanhe os momentos de alegria e diversão do seu melhor amigo.',
  },
];

export const TrustStrip: React.FC = () => {
  return (
    <section className="relative bg-[#D98A1B] text-white pt-8 sm:pt-12 pb-16 sm:pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-[#FFFDF9] text-[#D98A1B] shadow-md flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                  <Icon className="w-7 h-7" strokeWidth={1.8} />
                </div>
                <h2 className="font-display font-semibold text-base sm:text-lg text-white mb-1.5">
                  {item.title}
                </h2>
                <p className="text-sm text-white/90 leading-relaxed max-w-[26ch]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Organic transition into Warm Cream */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#FCF8F2" />
      </div>
    </section>
  );
};
