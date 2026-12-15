import React, { useState } from 'react';
import { Check, MessageCircle, Send, Phone } from 'lucide-react';
import { ArtisanCreation, SearchProfile } from '../types';
import { CATEGORY_DEFINITIONS } from '../data/artisans';
import { ArtisanCard } from './ArtisanCard';
import { FabricSwatchPinIcon } from './BoutiqueIcons';

interface MoodboardViewProps {
  artisans: ArtisanCreation[];
  favoriteIds: string[];
  unlockedIds: string[];
  searchProfile: SearchProfile;
  onToggleFavorite: (id: string) => void;
  onSelectArtisan: (artisan: ArtisanCreation) => void;
  onSendMultiQuote: (artisanIds: string[], message: string) => void;
  onGoExplore: () => void;
}

export const MoodboardView: React.FC<MoodboardViewProps> = ({
  artisans,
  favoriteIds,
  unlockedIds,
  searchProfile,
  onToggleFavorite,
  onSelectArtisan,
  onSendMultiQuote,
  onGoExplore,
}) => {
  const favoriteArtisans = artisans.filter((a) => favoriteIds.includes(a.id));
  const lockedFavorites = favoriteArtisans.filter((a) => !unlockedIds.includes(a.id));
  const unlockedArtisans = artisans.filter((a) => unlockedIds.includes(a.id));

  const [selectedForQuote, setSelectedForQuote] = useState<string[]>(() =>
    lockedFavorites.map((a) => a.id)
  );
  const [momName, setMomName] = useState('');
  const [note, setNote] = useState(() => {
    const parts = [
      "Ciao! Ti contatto tramite l'app Festa su Misura per chiederti un preventivo per la festa.",
    ];
    if (searchProfile.eventType) parts.push(`Evento: ${searchProfile.eventType}`);
    if (searchProfile.childName) parts.push(`Per: ${searchProfile.childName}`);
    if (searchProfile.date) parts.push(`Data: ${searchProfile.date}`);
    if (searchProfile.theme) parts.push(`Tema: ${searchProfile.theme}`);
    return parts.join(' · ');
  });
  const [sentSuccess, setSentSuccess] = useState(false);

  const toggleSelectForQuote = (id: string) => {
    setSelectedForQuote((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMultiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetIds =
      selectedForQuote.length > 0
        ? selectedForQuote.filter((id) => lockedFavorites.some((a) => a.id === id))
        : lockedFavorites.map((a) => a.id);

    if (targetIds.length === 0) return;

    const fullMsg = [
      note.trim(),
      momName.trim() ? `Mamma: ${momName.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    onSendMultiQuote(targetIds, fullMsg);
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 4000);
  };

  return (
    <div className="space-y-8">
      <header className="text-center max-w-xl mx-auto space-y-2">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#F7E7E0] text-[#8C5A4C] flex items-center justify-center">
          <FabricSwatchPinIcon className="w-6 h-6" />
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2F2A25]">
          La tua Moodboard
        </h1>
        <p className="text-sm sm:text-base text-[#6C635B]">
          Raccogli le creazioni che ami e invia una richiesta di preventivo multipla alle artigiane
          selezionate.
        </p>
      </header>

      <div className="stitch-divider" />

      {favoriteArtisans.length === 0 && unlockedArtisans.length === 0 ? (
        <div className="stitch-card rounded-3xl p-8 text-center max-w-md mx-auto space-y-4">
          <p className="font-serif text-lg font-semibold text-[#2F2A25]">
            Nessuna ispirazione salvata ancora
          </p>
          <p className="text-sm text-[#6C635B] leading-relaxed">
            Tocca il cuore sulle creazioni che ti piacciono per raccoglierle qui e richiedere un
            preventivo coordinato.
          </p>
          <button
            type="button"
            onClick={onGoExplore}
            className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-sm transition-colors cursor-pointer"
          >
            Esplora le categorie
          </button>
        </div>
      ) : (
        <>
          {sentSuccess && (
            <div className="p-4 rounded-2xl bg-[#EAF0EB] border border-[#7D9D85]/45 text-sm text-[#2F2A25] flex items-center gap-2.5 max-w-2xl mx-auto">
              <Check className="w-5 h-5 text-[#4F6D56] shrink-0" />
              <span>
                Richiesta avviata! Qui sotto trovi i recapiti WhatsApp pronti con il messaggio
                tracciato per ogni artigiana.
              </span>
            </div>
          )}

          {/* Preventivo multiplo */}
          {lockedFavorites.length > 0 && (
            <section className="stitch-card rounded-3xl p-5 sm:p-6 space-y-4 max-w-3xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#2F2A25]">
                    Chiedi Preventivo Gratis (multiplo)
                  </h2>
                  <p className="text-xs sm:text-sm text-[#6C635B]">
                    Seleziona le artigiane salvate per sbloccare il contatto WhatsApp con messaggio
                    pre-compilato.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#4F6D56] tabular-nums">
                  {lockedFavorites.length} da contattare
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {lockedFavorites.map((art) => {
                  const checked = selectedForQuote.includes(art.id);
                  const categoryObj = CATEGORY_DEFINITIONS.find((c) => c.id === art.category);
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => toggleSelectForQuote(art.id)}
                      className={`min-h-[52px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#EAF0EB]/70 border-[#7D9D85]'
                          : 'bg-[#FDFBF7] border-[#2F2A25]/10'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#2F2A25] truncate">
                          {art.firstName} · {art.district}, {art.city}
                        </p>
                        <p className="text-xs text-[#6C635B] truncate">
                          {categoryObj?.title} · {art.title}
                        </p>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-[#7D9D85] border-[#7D9D85] text-white'
                            : 'border-[#2F2A25]/25 bg-white'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleMultiSubmit} className="space-y-3 pt-2 stitch-divider">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="multi-mom-name"
                      className="block text-xs font-semibold text-[#2F2A25] mb-1"
                    >
                      Il tuo nome
                    </label>
                    <input
                      id="multi-mom-name"
                      type="text"
                      required
                      value={momName}
                      onChange={(e) => setMomName(e.target.value)}
                      placeholder="Es. Chiara"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#2F2A25]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="multi-quote-note"
                      className="block text-xs font-semibold text-[#2F2A25] mb-1"
                    >
                      Messaggio tracciato
                    </label>
                    <input
                      id="multi-quote-note"
                      type="text"
                      required
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#2F2A25]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Chiedi Preventivo Gratis</span>
                </button>
              </form>
            </section>
          )}

          {/* Griglia preferiti */}
          {favoriteArtisans.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#2F2A25]">
                Le tue preferite ({favoriteArtisans.length})
              </h2>
              <div className="columns-2 sm:columns-3 lg:columns-4 gap-4">
                {favoriteArtisans.map((artisan) => (
                  <ArtisanCard
                    key={artisan.id}
                    artisan={artisan}
                    isFavorite={true}
                    isUnlocked={unlockedIds.includes(artisan.id)}
                    onToggleFavorite={onToggleFavorite}
                    onSelect={onSelectArtisan}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Contatti telefonici/WhatsApp sbloccati dopo richiesta preventivo */}
          {unlockedArtisans.length > 0 && (
            <section className="space-y-4 pt-4 stitch-divider">
              <h2 className="font-serif text-xl font-semibold text-[#2F2A25]">
                Richieste avviate ({unlockedArtisans.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {unlockedArtisans.map((art) => {
                  const categoryObj = CATEGORY_DEFINITIONS.find((c) => c.id === art.category);
                  const subject = art.title || categoryObj?.title?.toLowerCase() || 'le tue creazioni';
                  const prefilled = `Ciao ${art.firstName}! Ti contatto tramite l'app Festa su Misura per chiederti un preventivo per ${subject}...`;
                  const contact = art.protectedWhatsapp || '';
                  const isEmail = contact.includes('@');
                  const contactUrl = !contact
                    ? '#'
                    : isEmail
                    ? `mailto:${contact}?subject=${encodeURIComponent(
                        'Richiesta preventivo Festa su Misura'
                      )}&body=${encodeURIComponent(prefilled)}`
                    : `https://wa.me/${contact}?text=${encodeURIComponent(prefilled)}`;
                  const formattedContact = !contact
                    ? 'Apri scheda per sbloccare'
                    : isEmail
                    ? contact
                    : contact.startsWith('39')
                    ? `+39 ${contact.slice(2, 5)} ${contact.slice(5)}`
                    : `+${contact}`;
                  const locationText = art.cittaZona || `${art.district}, ${art.city}`;

                  return (
                    <div
                      key={art.id}
                      className="stitch-card rounded-2xl p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#4F6D56]">
                          {categoryObj?.title} · {locationText}
                        </p>
                        <h3 className="font-serif text-base font-semibold text-[#2F2A25] mt-0.5">
                          {art.firstName}
                        </h3>
                        <p className="text-xs text-[#6C635B] mt-0.5 line-clamp-2">
                          {art.title || art.description}
                        </p>
                        <p className="text-xs text-[#2F2A25] mt-1.5 inline-flex items-center gap-1 tabular-nums">
                          <Phone className="w-3.5 h-3.5 text-[#5E7D66]" aria-hidden="true" />
                          <span>{formattedContact}</span>
                        </p>
                      </div>
                      {contact ? (
                        <a
                          href={contactUrl}
                          target={isEmail ? undefined : '_blank'}
                          rel={isEmail ? undefined : 'noopener noreferrer'}
                          className="min-h-[44px] w-full px-3.5 py-2 rounded-xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-xs flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>{isEmail ? 'Scrivi via Email' : 'Scrivi su WhatsApp'}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectArtisan(art)}
                          className="min-h-[44px] w-full px-3.5 py-2 rounded-xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Apri contatto</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};
