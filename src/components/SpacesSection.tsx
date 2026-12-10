import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Heart, ArrowRight } from 'lucide-react';
import { SmartMedia } from './SmartMedia';
import { MEDIA_ASSETS } from '../assets/media';

interface SpacesSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

interface SpaceGalleryItem {
  id: string;
  category: string;
  title: string;
  description: string;
  src: string;
  spanClass: string;
}

const SPACES: SpaceGalleryItem[] = [
  {
    id: 'gramado-recreacao',
    category: 'Área externa segura',
    title: 'Gramado Sintético & Recreação',
    description:
      'Quintal amplo com grama sintética, rampas, cerquinhas coloridas e espaço livre para correr e socializar.',
    src: MEDIA_ASSETS.photoBulldogCollie,
    spanClass: 'lg:col-span-7 aspect-[16/11] lg:aspect-[16/10]',
  },
  {
    id: 'salao-interno',
    category: 'Espaço coberto climatizado',
    title: 'Salão de Brincadeiras',
    description:
      'Área interna higienizada com piso seguro, portas de vidro e brinquedos variados para dias de chuva ou sol.',
    src: MEDIA_ASSETS.photoYorkieToy,
    spanClass: 'lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full',
  },
  {
    id: 'caminhas-descanso',
    category: 'Hotel & sonecas',
    title: 'Caminhas Elevadas & Conforto',
    description:
      'Cantinho acolhedor com camas elevadas e temperatura agradável para descansar entre as atividades.',
    src: MEDIA_ASSETS.photoDachshunds,
    spanClass: 'lg:col-span-4 aspect-[4/4]',
  },
  {
    id: 'quintal-arborizado',
    category: 'Bem-estar ao ar livre',
    title: 'Sombra Natural & Quintal',
    description:
      'Árvore no quintal oferecendo sombra natural fresca para momentos tranquilos ao ar livre.',
    src: MEDIA_ASSETS.photoSpitz,
    spanClass: 'lg:col-span-4 aspect-[4/4]',
  },
  {
    id: 'enriquecimento-sensorial',
    category: 'Rotina da creche',
    title: 'Enriquecimento Ambiental',
    description:
      'Circuitos de farejamento, caixas sensoriais e brincadeiras guiadas para estimular a mente do seu cão.',
    src: MEDIA_ASSETS.daycareVideo,
    spanClass: 'lg:col-span-4 aspect-[4/4]',
  },
];

export const SpacesSection: React.FC<SpacesSectionProps> = ({ onOpenWhatsApp }) => {
  const [selectedItem, setSelectedItem] = useState<SpaceGalleryItem | null>(null);
  const isSelectedVideo = selectedItem ? /\.(mp4|webm|ogg)(\?.*)?$/i.test(selectedItem.src) : false;

  return (
    <section id="espaco" className="relative bg-[#F7EFE2] text-[#4A2B11] pt-14 sm:pt-20 pb-20 sm:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#D98A1B]">
            <span>Nossa Estrutura · R. Ibituruna, 556 - Saúde</span>
            <Heart className="w-4 h-4 fill-[#D98A1B]/25 text-[#D98A1B]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#4A2B11]">
            Um ambiente completo, seguro e <span className="text-[#D98A1B]">aconchegante!</span>
          </h2>
          <p className="text-base sm:text-lg text-[#755336] leading-relaxed">
            Cada espaço do Centro de Bem Estar Animal foi planejado para oferecer diversão saudável,
            conforto e tranquilidade para o seu cachorro na região da Saúde.
          </p>
        </motion.div>

        {/* Sophisticated Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {SPACES.map((space, idx) => (
            <motion.div
              key={space.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              className={`${space.spanClass} relative group`}
            >
              <button
                type="button"
                onClick={() => setSelectedItem(space)}
                className="w-full h-full block text-left relative overflow-hidden rounded-[2rem] bg-[#4A2B11] shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D98A1B]"
                aria-label={`Ampliar mídia de ${space.title}`}
              >
                <SmartMedia
                  src={space.src}
                  alt={space.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  containerClassName="w-full h-full min-h-[260px]"
                />

                {/* Measured Contrast Scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#3B2112]/92 via-[#3B2112]/25 to-transparent transition-opacity duration-300"
                  aria-hidden="true"
                />

                {/* Zoom affordance */}
                <span
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-hidden="true"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="block text-xs sm:text-sm font-medium text-[#EEAA3E] mb-1">
                    {space.category}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
                    {space.title}
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed line-clamp-2 max-w-[42ch]">
                    {space.description}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Section Action */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Agendar Visita na Unidade Saúde')}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#D98A1B] hover:bg-[#B86F0D] text-white font-semibold text-sm sm:text-base rounded-full shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A2B11]"
          >
            <span>Agendar Visita pelo WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#2C170B]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#4A2B11] rounded-[2rem] overflow-hidden shadow-2xl border border-white/15"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-[#2C170B]/85 hover:bg-[#D98A1B] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/10] max-h-[68vh] w-full bg-[#2C170B] flex items-center justify-center">
                {isSelectedVideo ? (
                  <video
                    src={selectedItem.src}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <SmartMedia
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    className="w-full h-full object-contain"
                    containerClassName="w-full h-full"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#4A2B11] text-white">
                <div>
                  <span className="text-xs font-semibold text-[#EEAA3E]">{selectedItem.category}</span>
                  <h3 className="font-display font-bold text-2xl mt-0.5">{selectedItem.title}</h3>
                  <p className="text-sm sm:text-base text-white/85 mt-1 max-w-[55ch]">
                    {selectedItem.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedItem.title;
                    setSelectedItem(null);
                    onOpenWhatsApp(`Conhecer: ${title}`);
                  }}
                  className="shrink-0 px-6 py-3 rounded-full bg-[#D98A1B] hover:bg-[#B86F0D] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Falar no WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
