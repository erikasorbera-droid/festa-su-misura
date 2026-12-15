import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ArtisanCreation, RealParty } from '../types';
import { PolaroidTwoStarsIcon } from './BoutiqueIcons';

interface RealPartiesViewProps {
  parties: RealParty[];
  artisans: ArtisanCreation[];
  onSelectArtisan: (artisan: ArtisanCreation) => void;
}

export const RealPartiesView: React.FC<RealPartiesViewProps> = ({
  parties,
  artisans,
  onSelectArtisan,
}) => {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-8">
      <header className="text-center max-w-xl mx-auto space-y-2">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#F5EDE1] text-[#7C674E] flex items-center justify-center">
          <PolaroidTwoStarsIcon className="w-6 h-6" />
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2F2A25]">
          Feste Reali
        </h1>
        <p className="text-sm sm:text-base text-[#6C635B]">
          Racconti veri di feste curate dalle nostre artigiane tra i giardini e le case di Roma.
        </p>
      </header>

      <div className="stitch-divider" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {parties.map((party) => {
          const linkedArtisan = artisans.find((a) => a.id === party.featuredArtisanId);
          return (
            <article
              key={party.id}
              className="stitch-card rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4"
            >
              <div>
                {/* Cornice stile Polaroid */}
                <div className="bg-white p-2.5 pb-4 rounded-2xl border border-[#2F2A25]/8 shadow-xs">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F6F1E7]">
                    {!brokenImages[party.id] ? (
                      <img
                        src={party.imageUrl}
                        alt={party.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [party.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-4 font-serif text-[#6C635B]">
                        {party.title}
                      </div>
                    )}
                  </div>
                  <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs text-[#6C635B]">
                    <span>
                      {party.eventType} · Tema {party.theme}
                    </span>
                    <span>{party.district}</span>
                  </div>
                </div>

                <div className="mt-4 px-1 space-y-2">
                  <h2 className="font-serif text-xl font-semibold text-[#2F2A25]">
                    {party.title}
                  </h2>
                  <p className="text-sm text-[#2F2A25]/80 leading-relaxed">
                    {party.story}
                  </p>
                  <p className="text-xs text-[#6C635B] pt-1">
                    Hanno collaborato: {party.categoriesUsed.join(' · ')}
                  </p>
                </div>
              </div>

              {linkedArtisan && (
                <div className="pt-3 stitch-divider flex items-center justify-between gap-2 px-1">
                  <span className="text-xs text-[#6C635B]">
                    Creazione di <strong className="text-[#2F2A25]">{linkedArtisan.firstName}</strong> ({linkedArtisan.district})
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectArtisan(linkedArtisan)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold text-[#4F6D56] hover:bg-[#EAF0EB] inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Chiedi Preventivo Gratis</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
