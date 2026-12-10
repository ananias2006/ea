import React from 'react';
import { motion } from 'motion/react';
import { Home, UserCheck, Sun, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';

const DIFFERENTIALS = [
  {
    icon: Home,
    title: 'Um lar longe de casa',
    description:
      'Ambiente acolhedor e familiar para que seu cachorro se sinta seguro, tranquilo e feliz todos os dias.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança em primeiro lugar',
    description:
      'Portões duplos, áreas cercadas, piso adequado e acompanhamento constante de monitores preparados.',
  },
  {
    icon: UserCheck,
    title: 'Turmas por perfil e porte',
    description:
      'Respeitamos a energia, o porte, a idade e o temperamento de cada cão para uma socialização harmoniosa.',
  },
  {
    icon: Sun,
    title: 'Enriquecimento todos os dias',
    description:
      'Brincadeiras sensoriais, circuitos de farejamento e recreação no gramado para deixar o cachorro ser cachorro.',
  },
  {
    icon: HeartHandshake,
    title: 'Amor em cada detalhe',
    description:
      'Cuidado próximo em cada refeição, pausa para soneca e envio diário de notícias e fotos para a família.',
  },
  {
    icon: MapPin,
    title: 'Na Saúde · R. Ibituruna, 556',
    description:
      'Localização prática na Zona Sul de São Paulo para facilitar a rotina de creche semanal e hospedagem.',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="relative bg-[#FCF8F2] text-[#4A2B11] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-18 space-y-3"
        >
          <span className="inline-block text-sm font-semibold tracking-wide text-[#D98A1B]">
            Por que escolher o Centro de Bem Estar Animal?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#4A2B11]">
            Mais que cuidado,{' '}
            <span className="text-[#D98A1B]">conexão e amor todos os dias.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col items-start pt-6 border-t border-[#4A2B11]/12"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#D98A1B] text-white flex items-center justify-center mb-5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:bg-[#4A2B11]">
                  <Icon className="w-6 h-6" strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-xl text-[#4A2B11] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#755336] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
