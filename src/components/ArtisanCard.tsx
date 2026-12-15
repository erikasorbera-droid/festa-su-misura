import React, { useState } from 'react';
import { Heart, MapPin, Check } from 'lucide-react';
import { ArtisanCreation } from '../types';
import {
  CATEGORY_DEFINITIONS,
  DELIVERY_LABEL_CUSTOM,
  DELIVERY_LABEL_FAST,
} from '../data/artisans';
import { NeedleThreadIcon } from './BoutiqueIcons';

interface ArtisanCardProps {
  artisan: ArtisanCreation;
  isFavorite: boolean;
  isUnlocked: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (artisan: ArtisanCreation) => void;
}

export const ArtisanCard: React.FC<ArtisanCardProps> = ({
  artisan,
  isFavorite,
  isUnlocked,
  onToggleFavorite,
  onSelect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const isFastDelivery = artisan.deliveryStatus === 'veloce';
  const deliveryText = isFastDelivery ? DELIVERY_LABEL_FAST : DELIVERY_LABEL_CUSTOM;
  const categoryObj = CATEGORY_DEFINITIONS.find((c) => c.id === artisan.category);

  const locationLabel = artisan.cittaZona || `${artisan.district}, ${artisan.city}`;
  const headlineText = artisan.title || artisan.description;

  return (
    <article className="break-inside-avoid mb-4 stitch-card rounded-2xl overflow-hidden transition-transform duration-150 hover:-translate-y-0.5">
      <div className="relative group">
        <button
          type="button"
          onClick={() => onSelect(artisan)}
          className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D9D85] cursor-pointer"
          aria-label={`Apri scheda di ${artisan.firstName}, ${locationLabel}`}
        >
          <div className={`w-full ${artisan.aspectClass} bg-[#F6F1E7] overflow-hidden`}>
            {!imgFailed && artisan.imageUrl ? (
              <img
                src={artisan.imageUrl}
                alt={`${headlineText || categoryObj?.title || 'Creazione artigianale'} — ${artisan.firstName} (${locationLabel})`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#F7E7E0]/60 to-[#EAF0EB]/70 text-[#5E7D66]">
                <NeedleThreadIcon className="w-8 h-8 mb-2" />
                <span className="font-serif text-sm text-[#2F2A25]">
                  {headlineText || categoryObj?.title}
                </span>
              </div>
            )}
          </div>
        </button>

        {/* Bottone cuore preferiti */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(artisan.id);
          }}
          aria-label={isFavorite ? 'Rimuovi dai preferiti' : 'Salva nella Moodboard'}
          aria-pressed={isFavorite}
          className="absolute top-2.5 right-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-[#FDFBF7]/92 backdrop-blur-xs border border-[#2F2A25]/10 shadow-xs hover:scale-105 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'fill-[#E8B4A2] text-[#B96E58]' : 'text-[#2F2A25]/75'
            }`}
          />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(artisan)}
        className="w-full text-left p-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D9D85] cursor-pointer"
      >
        {/* Categoria + Indicatore tempi di realizzazione */}
        <div className="space-y-1 mb-1.5">
          <span className="block text-[11px] font-semibold text-[#5E7D66] truncate">
            {categoryObj?.title}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6C635B]">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isFastDelivery ? 'bg-[#5F9A6E]' : 'bg-[#D9A441]'
              }`}
              aria-hidden="true"
            />
            <span>{deliveryText}</span>
          </span>
        </div>

        {artisan.title ? (
          <h3 className="font-serif text-[15px] sm:text-base font-semibold text-[#2F2A25] leading-snug">
            {artisan.title}
          </h3>
        ) : (
          <p className="font-serif text-[14px] sm:text-[15px] font-medium text-[#2F2A25] leading-snug line-clamp-3">
            {artisan.description}
          </p>
        )}

        {/* Protezione anti-fuga: solo nome di battesimo e città/zona */}
        <div className="mt-2 pt-2 stitch-divider flex items-center justify-between gap-2 text-xs text-[#6C635B]">
          <span className="inline-flex items-center gap-1 font-semibold text-[#2F2A25] min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#7D9D85] shrink-0" aria-hidden="true" />
            <span className="truncate">{artisan.firstName}</span>
            <span aria-hidden="true">·</span>
            <span className="font-normal text-[#6C635B] truncate">{locationLabel}</span>
          </span>

          {isUnlocked && (
            <span className="inline-flex items-center gap-1 text-[#4F6D56] font-semibold shrink-0">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Richiesta inviata
            </span>
          )}
        </div>
      </button>
    </article>
  );
};
