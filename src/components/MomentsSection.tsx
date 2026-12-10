import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Heart } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

interface MomentItem {
  id: string;
  caption: string;
  src: string;
  aspect: string;
}

const MOMENTS: MomentItem[] = [
  {
    id: 'm1',
    caption: 'Sorriso feliz na sombra fresca do nosso gramado',
    src: MEDIA_ASSETS.photoSpitz,
    aspect: 'w-[310px] sm:w-[370px] h-[380px] sm:h-[430px]',
  },
  {
    id: 'm2',
    caption: 'Deixando o seu cachorro ser cachorro com enriquecimento diário',
    src: MEDIA_ASSETS.daycareVideo,
    aspect: 'w-[300px] sm:w-[350px] h-[380px] sm:h-[430px]',
  },
  {
    id: 'm3',
    caption: 'Socialização saudável e brincadeiras ao ar livre',
    src: MEDIA_ASSETS.photoBulldogCollie,
    aspect: 'w-[310px] sm:w-[370px] h-[380px] sm:h-[430px]',
  },
  {
    id: 'm4',
    caption: 'Aconchego em dupla nas caminhas elevadas do hotel',
    src: MEDIA_ASSETS.photoDachshunds,
    aspect: 'w-[310px] sm:w-[370px] h-[380px] sm:h-[430px]',
  },
  {
    id: 'm5',
    caption: 'Brincadeiras com brinquedos no salão interno climatizado',
    src: MEDIA_ASSETS.photoYorkieToy,
    aspect: 'w-[310px] sm:w-[370px] h-[380px] sm:h-[430px]',
  },
  {
    id: 'm6',
    caption: 'Descanso tranquilo e confortável ao final do dia',
    src: MEDIA_ASSETS.suiteAconchego,
    aspect: 'w-[340px] sm:w-[430px] h-[380px] sm:h-[430px]',
  },
];

export const MomentsSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const trackItems = [...MOMENTS, ...MOMENTS];

  return (
    <section
      id="momentos"
      className="relative bg-[#F7EFE2] text-[#4A2B11] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#D98A1B]">
            <span>Nossa Galeria</span>
            <Heart className="w-4 h-4 fill-[#D98A1B]/25 text-[#D98A1B]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#4A2B11]">
            Rotina de alegria, <span className="text-[#D98A1B]">todos os dias!</span>
          </h2>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D98A1B]/30 bg-[#FFFDF9] hover:bg-white text-sm font-medium text-[#4A2B11] transition-colors cursor-pointer whitespace-nowrap"
          aria-pressed={isPaused}
        >
          {isPaused ? <Play className="w-4 h-4 text-[#D98A1B]" /> : <Pause className="w-4 h-4 text-[#4A2B11]" />}
          <span>{isPaused ? 'Retomar galeria' : 'Pausar galeria'}</span>
        </button>
      </div>

      {/* Smooth Horizontal Marquee Gallery */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-2">
        <div className={`animate-marquee gap-5 sm:gap-7 px-3 ${isPaused ? 'paused' : ''}`}>
          {trackItems.map((item, idx) => (
            <figure
              key={`${item.id}-${idx}`}
              className={`${item.aspect} relative shrink-0 rounded-[2.25rem] overflow-hidden shadow-lg bg-[#4A2B11] group`}
            >
              <SmartMedia
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                containerClassName="w-full h-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#3B2112]/90 via-transparent to-transparent opacity-90"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white text-sm sm:text-base font-medium leading-snug">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Wave into Depoimentos */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#D98A1B" />
      </div>
    </section>
  );
};
