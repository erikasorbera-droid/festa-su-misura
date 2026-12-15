import React, { useState } from 'react';
import { LOGO_IMAGE_URL } from '../data/artisans';
import { NeedleThreadIcon } from './BoutiqueIcons';

interface LogoMedallionProps {
  size?: 'xl' | 'lg' | 'sm';
}

export const LogoMedallion: React.FC<LogoMedallionProps> = ({ size = 'lg' }) => {
  const [imgError, setImgError] = useState(false);

  const dimensionClass =
    size === 'xl'
      ? 'w-64 h-64 sm:w-80 sm:h-80'
      : size === 'lg'
      ? 'w-44 h-44 sm:w-52 sm:h-52'
      : 'w-20 h-20';

  return (
    <div className={`relative mx-auto select-none shrink-0 ${dimensionClass}`}>
      {!imgError ? (
        <img
          src={LOGO_IMAGE_URL}
          alt="Festa su Misura — La boutique dei tuoi eventi"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain block pointer-events-none mix-blend-multiply"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#FAF6F0] text-[#7D9D85] border border-[#7D9D85]/35 rounded-full">
          <NeedleThreadIcon className="w-8 h-8 mb-1" />
          <span className="font-serif text-xs font-semibold text-[#5C5C5C]">Festa su Misura</span>
        </div>
      )}
    </div>
  );
};
