import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface ServicesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  mediaSrc: string;
  mediaAlt: string;
  organicRadius: string;
  aspectClass: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'creche-caes',
    number: '01',
    title: 'Creche para Cães (Day Care)',
    subtitle: 'Você tem deixado o seu cachorro ser cachorro?',
    description:
      'Atividades diárias de enriquecimento cognitivo e sensorial, brincadeiras em grupo por perfil, gasto saudável de energia e socialização monitorada o dia todo.',
    mediaSrc: MEDIA_ASSETS.daycareVideo,
    mediaAlt: 'Rotina de brincadeiras e enriquecimento na creche do Centro de Bem Estar Animal',
    organicRadius: 'rounded-[3rem_1.5rem_3.5rem_1.75rem]',
    aspectClass: 'aspect-[4/4.4] sm:aspect-[4/4.2]',
  },
  {
    id: 'hotel-caes',
    number: '02',
    title: 'Hotel para Cães',
    subtitle: 'Um lar longe de casa com conforto e segurança',
    description:
      'Hospedagem acolhedora com caminhas elevadas, rotina de alimentação respeitada, descanso tranquilo, equipe presente e envio diário de fotos e notícias.',
    mediaSrc: MEDIA_ASSETS.photoDachshunds,
    mediaAlt: 'Cães confortáveis em caminha elevada no Hotel do Centro de Bem Estar Animal',
    organicRadius: 'rounded-[1.75rem_3.5rem_1.5rem_3rem]',
    aspectClass: 'aspect-[4/4.2]',
  },
  {
    id: 'enriquecimento-socializacao',
    number: '03',
    title: 'Enriquecimento & Socialização',
    subtitle: 'Estímulo físico, mental e bem-estar',
    description:
      'Espaços internos e externos com grama sintética, rampas, brinquedos interativos e desafios de farejamento para cães mais confiantes, equilibrados e felizes.',
    mediaSrc: MEDIA_ASSETS.photoYorkieToy,
    mediaAlt: 'Cãozinho brincando com brinquedo no espaço interno do Centro de Bem Estar Animal',
    organicRadius: 'rounded-[2.75rem_1.5rem_3rem_2.25rem]',
    aspectClass: 'aspect-[4/4.2]',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="servicos"
      className="relative bg-[#D98A1B] text-white pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      {/* Subtle warm radial glow accents */}
      <div
        className="absolute top-32 -left-32 w-96 h-96 rounded-full bg-[#EEAA3E]/30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-40 -right-32 w-96 h-96 rounded-full bg-[#4A2B11]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-24 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#FFFDF9]">
            <span>Nossos Serviços</span>
            <Heart className="w-4 h-4 fill-[#FFFDF9] text-[#FFFDF9]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-white">
            Cuidado que conecta{' '}
            <span className="text-[#4A2B11]">amor, diversão e descanso</span>
          </h2>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed">
            Creche diária e hotel para cães pensados para promover saúde física, equilíbrio emocional
            e alegria todos os dias.
          </p>
        </motion.div>

        {/* Asymmetric Flowing Service Showcases */}
        <div className="space-y-16 sm:space-y-24">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Media Showcase */}
                <div
                  className={`lg:col-span-6 relative ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className={`relative max-w-lg mx-auto overflow-hidden ${service.organicRadius} shadow-2xl bg-[#B86F0D] group ${service.aspectClass} ring-4 ring-white/25`}
                  >
                    <SmartMedia
                      src={service.mediaSrc}
                      alt={service.mediaAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      containerClassName="w-full h-full"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#4A2B11]/35 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center gap-3 text-sm font-semibold tracking-wide text-white/90">
                    <span className="font-display text-lg font-bold tabular-nums text-[#4A2B11]">
                      {service.number}.
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.subtitle}</span>
                  </div>

                  <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.125rem] leading-tight text-white">
                    {service.title}
                  </h3>

                  <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-[46ch]">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenWhatsApp(service.title)}
                      className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#4A2B11] hover:text-white transition-colors duration-150 cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
                    >
                      <span>Consultar sobre {service.title}</span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFFDF9] group-hover:bg-[#4A2B11] text-[#D98A1B] group-hover:text-white transition-colors duration-150">
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Organic Wave into Nossa Estrutura */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#F7EFE2" />
      </div>
    </section>
  );
};
