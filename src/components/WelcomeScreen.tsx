import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LogoMedallion } from './LogoMedallion';

interface WelcomeScreenProps {
  onEnterBoutique: () => void;
  onOpenArtisanForm: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onEnterBoutique,
  onOpenArtisanForm,
}) => {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2F2A25] flex flex-col items-center justify-center px-4 py-10">
      <main className="w-full max-w-xl mx-auto flex flex-col items-center text-center">
        {/* Logo circolare statico + frase distintiva */}
        <h1 className="sr-only">Festa su Misura</h1>
        <LogoMedallion size="xl" />

        <p className="mt-4 -mx-2 sm:mx-0 font-serif italic font-normal text-[clamp(11px,2.95vw,16px)] sm:text-base md:text-[17px] tracking-[-0.01em] sm:tracking-normal leading-snug text-[#3A332D] whitespace-nowrap text-center">
          La boutique dei tuoi eventi • Ogni dettaglio cucito sui tuoi desideri
        </p>

        {/* Divisorio discreto stile cucitura */}
        <div className="stitch-divider w-48 sm:w-64 my-7 sm:my-8" />

        {/* Due pulsanti d'ingresso */}
        <div className="w-full max-w-sm flex flex-col gap-3.5">
          <button
            type="button"
            onClick={onEnterBoutique}
            className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#557A60] hover:bg-[#486852] active:scale-[0.99] text-white font-bold text-base shadow-[0_10px_24px_-10px_rgba(85,122,96,0.55)] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Entra nella Boutique</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenArtisanForm}
            className="w-full min-h-[50px] px-5 py-3 rounded-2xl bg-[#FDFBF7] hover:bg-[#D4836A]/10 active:scale-[0.99] text-[#2F2A25] border border-[#D4836A] font-semibold text-xs sm:text-sm transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Sei un&apos;artigiana o hai una location? Candidati</span>
          </button>
        </div>
      </main>
    </div>
  );
};
