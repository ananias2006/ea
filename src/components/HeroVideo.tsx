import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo do Centro de Bem Estar Animal"
      className="relative w-full aspect-video lg:h-[min(100svh,58vw)] min-h-[260px] bg-gradient-to-b from-[#FCF8F2] via-[#F7EFE2] to-[#D98A1B] overflow-hidden flex items-center justify-center"
    >
      <video
        src={MEDIA_ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-center block"
      />

      {/* Seamless organic bottom transition into the warm amber trust band */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-10 pointer-events-none">
        <WaveDivider fill="#D98A1B" accentLayer accentColor="#EEAA3E" />
      </div>
    </section>
  );
};
