import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart, PawPrint, MapPin } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface AboutSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const HIGHLIGHTS = [
  'Creche canina com socialização saudável e enriquecimento ambiental diário',
  'Hotel para cães com conforto, rotina tranquila e atenção em tempo integral',
  'Atividades que deixam o seu cachorro ser cachorro com total segurança',
  'Localização de fácil acesso na R. Ibituruna, 556 – Saúde, São Paulo',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section id="conheca" className="relative bg-[#FCF8F2] text-[#4A2B11] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#D98A1B]">
              <span>Centro de Bem Estar Animal</span>
              <Heart className="w-4 h-4 fill-[#D98A1B]/25 text-[#D98A1B]" />
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-[#4A2B11]">
              A melhor Creche e Hotel para Cães{' '}
              <span className="text-[#D98A1B]">do Brasil.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#755336] leading-relaxed max-w-[60ch]">
              Mais que cuidado, conexão e amor todos os dias. No Centro de Bem Estar Animal, na
              Saúde, criamos uma rotina equilibrada entre brincadeiras ao ar livre, enriquecimento
              sensorial, socialização e descanso acolhedor para que o seu cão se sinta em um
              verdadeiro lar longe de casa.
            </p>

            <ul className="space-y-3 pt-2">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#4A2B11]/90 text-sm sm:text-base font-medium">
                  <PawPrint className="w-4 h-4 text-[#D98A1B] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Conhecer a Creche e Hotel')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#D98A1B] hover:bg-[#B86F0D] text-white font-semibold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A2B11]"
              >
                <span>Agendar Avaliação</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://www.google.com/maps/search/?api=1&query=R.+Ibituruna,+556+-+Sa%C3%BAde,+S%C3%A3o+Paulo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A2B11] hover:text-[#D98A1B] transition-colors py-2"
              >
                <MapPin className="w-4 h-4 text-[#D98A1B] shrink-0" />
                <span>R. Ibituruna, 556 · Saúde</span>
              </a>
            </div>
          </motion.div>

          {/* Organic Photo Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div
              className="absolute -inset-4 sm:-inset-6 bg-[#D98A1B]/15 rounded-[3rem_5rem_3.5rem_5rem] -rotate-3 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-6 -right-4 w-44 h-44 bg-[#EEAA3E]/25 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative max-w-lg mx-auto">
              <div className="overflow-hidden rounded-[2.25rem_1.5rem_2.5rem_1.5rem] shadow-xl aspect-[4/4] sm:aspect-[4/4.2] bg-[#F7EFE2] ring-4 ring-[#FFFDF9]">
                <SmartMedia
                  src={MEDIA_ASSETS.photoBulldogCollie}
                  alt="Cães felizes no gramado do Centro de Bem Estar Animal na Saúde"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave into Nossos Serviços */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#D98A1B" />
      </div>
    </section>
  );
};
