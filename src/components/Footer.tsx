import React from 'react';
import { MessageCircle, MapPin, Heart } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#D98A1B] text-white pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/25">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={60} />
              <div>
                <p className="font-display font-bold text-xl text-white leading-tight">
                  Centro de Bem Estar Animal
                </p>
                <p className="text-xs font-semibold text-[#4A2B11] tracking-wide">
                  A melhor Creche e Hotel para Cães do Brasil
                </p>
              </div>
            </div>
            <p className="text-sm text-white/90 leading-relaxed max-w-[40ch]">
              Cuidado que conecta: mais que cuidado, conexão e amor todos os dias. Um lar longe de
              casa na Saúde, São Paulo.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-sm text-[#4A2B11] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-white/95">
              <li>
                <a href="#inicio" className="hover:text-[#4A2B11] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#4A2B11] transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#4A2B11] transition-colors">
                  Nossos Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#4A2B11] transition-colors">
                  Nossa Estrutura
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#4A2B11] transition-colors">
                  Nossa Galeria
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#4A2B11] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-bold text-sm text-[#4A2B11] tracking-wide">
              Unidade & Atendimento
            </h3>
            <div className="space-y-3 text-sm text-white/95">
              <a
                href="https://www.google.com/maps/search/?api=1&query=R.+Ibituruna,+556+-+Sa%C3%BAde,+S%C3%A3o+Paulo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-[#4A2B11] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#4A2B11] shrink-0 mt-0.5" />
                <span className="font-semibold">R. Ibituruna, 556 - Saúde, São Paulo - SP</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#4A2B11] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#4A2B11] shrink-0" />
                <span>Pré-cadastro & Avaliação pelo WhatsApp</span>
              </button>

              <div className="flex items-center gap-3 text-white/95">
                <Heart className="w-4 h-4 text-[#4A2B11] shrink-0" />
                <span>Creche Canina · Hotel para Cães · Enriquecimento</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/85">
          <p>© {currentYear} Centro de Bem Estar Animal. Todos os direitos reservados.</p>
          <p>R. Ibituruna, 556 - Saúde · Cuidado que conecta</p>
        </div>
      </div>
    </footer>
  );
};
