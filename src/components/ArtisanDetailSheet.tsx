import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  MapPin,
  Lock,
  MessageCircle,
  Copy,
  Check,
  Phone,
  Loader2,
} from 'lucide-react';
import { ArtisanCreation, SearchProfile } from '../types';
import {
  CATEGORY_DEFINITIONS,
  DELIVERY_LABEL_CUSTOM,
  DELIVERY_LABEL_FAST,
} from '../data/artisans';
import { unlockArtisanContactFromSupabase } from '../lib/supabase';

interface ArtisanDetailSheetProps {
  artisan: ArtisanCreation | null;
  searchProfile: SearchProfile;
  isFavorite: boolean;
  isUnlocked: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onSendQuote: (artisanId: string, message: string, unlockedContact?: string) => void;
}

export const ArtisanDetailSheet: React.FC<ArtisanDetailSheetProps> = ({
  artisan,
  searchProfile,
  isFavorite,
  isUnlocked,
  onClose,
  onToggleFavorite,
  onSendQuote,
}) => {
  const [quoteStarted, setQuoteStarted] = useState(false);
  const [momName, setMomName] = useState('');
  const [guestsNote, setGuestsNote] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [unlockedContact, setUnlockedContact] = useState('');
  const [unlocking, setUnlocking] = useState(false);

  useEffect(() => {
    if (!artisan) return;
    setImgFailed(false);
    setCopied(false);
    setActivePhotoIndex(0);
    setQuoteStarted(isUnlocked);
    setUnlockedContact(artisan.protectedWhatsapp || '');

    const categoryObj = CATEGORY_DEFINITIONS.find((c) => c.id === artisan.category);
    const subject = artisan.title || categoryObj?.title?.toLowerCase() || 'le tue creazioni';

    const details: string[] = [];
    if (searchProfile.eventType) details.push(`Evento: ${searchProfile.eventType}`);
    if (searchProfile.childName) details.push(`Per: ${searchProfile.childName}`);
    if (searchProfile.date) details.push(`Data indicativa: ${searchProfile.date}`);
    if (searchProfile.theme) details.push(`Tema: ${searchProfile.theme}`);
    if (searchProfile.city) details.push(`Zona: ${searchProfile.city}`);

    const baseMessage = `Ciao ${artisan.firstName}! Ti contatto tramite l'app Festa su Misura per chiederti un preventivo per ${subject}`;
    setMessage(
      details.length > 0 ? `${baseMessage} (${details.join(' · ')})` : `${baseMessage}...`
    );

    if (isUnlocked && artisan.fromSupabase && !artisan.protectedWhatsapp) {
      setUnlocking(true);
      void unlockArtisanContactFromSupabase(artisan.id)
        .then((contact) => {
          if (contact) setUnlockedContact(contact);
        })
        .finally(() => setUnlocking(false));
    }
  }, [artisan, searchProfile, isUnlocked]);

  if (!artisan) return null;

  const categoryObj = CATEGORY_DEFINITIONS.find((c) => c.id === artisan.category);
  const isFast = artisan.deliveryStatus === 'veloce';
  const deliveryText = isFast ? DELIVERY_LABEL_FAST : DELIVERY_LABEL_CUSTOM;
  const locationLabel = artisan.cittaZona || `${artisan.district}, ${artisan.city}`;

  const gallery =
    artisan.galleryUrls && artisan.galleryUrls.length > 0
      ? artisan.galleryUrls
      : artisan.imageUrl
      ? [artisan.imageUrl]
      : [];
  const activePhotoUrl = gallery[activePhotoIndex] || artisan.imageUrl;

  const activeContact = unlockedContact || artisan.protectedWhatsapp || '';
  const isEmailContact = activeContact.includes('@');
  const encodedMsg = encodeURIComponent(
    message ||
      `Ciao ${artisan.firstName}! Ti contatto tramite l'app Festa su Misura per chiederti un preventivo per ${
        artisan.title || categoryObj?.title?.toLowerCase() || 'le tue creazioni'
      }...`
  );

  const contactHref = activeContact
    ? isEmailContact
      ? `mailto:${activeContact}?subject=${encodeURIComponent(
          `Richiesta preventivo Festa su Misura`
        )}&body=${encodedMsg}`
      : `https://wa.me/${activeContact}?text=${encodedMsg}`
    : '#';

  const formattedContact = !activeContact
    ? 'Disponibile dopo lo sblocco'
    : isEmailContact
    ? activeContact
    : activeContact.startsWith('39')
    ? `+39 ${activeContact.slice(2, 5)} ${activeContact.slice(5)}`
    : `+${activeContact}`;

  const handleOpenQuoteFlow = async () => {
    setQuoteStarted(true);
    let resolvedContact = activeContact;

    if (artisan.fromSupabase && !resolvedContact) {
      setUnlocking(true);
      try {
        const fetched = await unlockArtisanContactFromSupabase(artisan.id);
        if (fetched) {
          resolvedContact = fetched;
          setUnlockedContact(fetched);
        }
      } finally {
        setUnlocking(false);
      }
    }

    onSendQuote(artisan.id, message.trim(), resolvedContact || undefined);
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const composed = [
      message.trim(),
      momName.trim() ? `Nome mamma: ${momName.trim()}` : '',
      guestsNote.trim() ? `Note/Quantità: ${guestsNote.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setMessage(composed);
    onSendQuote(artisan.id, composed, activeContact || undefined);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2F2A25]/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artisan-sheet-title"
    >
      <div className="w-full sm:max-w-2xl bg-[#FDFBF7] rounded-t-3xl sm:rounded-3xl border border-[#2F2A25]/10 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="sm:hidden w-10 h-1.5 bg-[#2F2A25]/15 rounded-full mx-auto mt-3" />

        {/* Header: esclusivamente nome di battesimo, città/zona e categoria */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-dashed border-[#7D9D85]/35">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#7D9D85] truncate">
              {categoryObj?.title}
            </p>
            <h2
              id="artisan-sheet-title"
              className="font-serif text-lg font-semibold text-[#2F2A25] truncate"
            >
              {artisan.firstName} · {locationLabel}
            </h2>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(artisan.id)}
              aria-label={isFavorite ? 'Rimuovi dai preferiti' : 'Salva nella Moodboard'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-[#F6F1E7] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-[#E8B4A2] text-[#B96E58]' : 'text-[#2F2A25]'
                }`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi scheda"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-[#F6F1E7] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-[#2F2A25]" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-5 py-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            <div className="space-y-2.5">
              <div className="rounded-2xl overflow-hidden bg-[#F6F1E7] aspect-[4/5]">
                {!imgFailed && activePhotoUrl ? (
                  <img
                    src={activePhotoUrl}
                    alt={artisan.title || `${categoryObj?.title} — ${artisan.firstName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center font-serif text-[#6C635B]">
                    {artisan.title || categoryObj?.title}
                  </div>
                )}
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                  {gallery.map((photoUrl, idx) => (
                    <button
                      key={`${photoUrl}-${idx}`}
                      type="button"
                      onClick={() => {
                        setImgFailed(false);
                        setActivePhotoIndex(idx);
                      }}
                      className={`aspect-square rounded-xl overflow-hidden border transition-all cursor-pointer ${
                        idx === activePhotoIndex
                          ? 'border-[#557A60] ring-2 ring-[#557A60]/40'
                          : 'border-[#2F2A25]/15 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photoUrl}
                        alt={`Foto ${idx + 1} di ${artisan.firstName}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-3.5">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold text-[#6C635B]">
                  Tempi di realizzazione
                </p>
                <div className="flex items-center gap-2 text-xs text-[#6C635B]">
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      isFast ? 'bg-[#5F9A6E]' : 'bg-[#D9A441]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#2F2A25]">{deliveryText}</span>
                </div>
              </div>

              {artisan.title && (
                <h3 className="font-serif text-xl font-semibold text-[#2F2A25] leading-snug">
                  {artisan.title}
                </h3>
              )}

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#6C635B]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#2F2A25]">
                  <MapPin className="w-4 h-4 text-[#7D9D85]" aria-hidden="true" />
                  {artisan.firstName}
                </span>
                <span aria-hidden="true">·</span>
                <span>{locationLabel}</span>
              </div>

              <p className="text-sm text-[#2F2A25]/85 leading-relaxed">
                {artisan.description}
              </p>

              <div className="pt-2 stitch-divider text-xs text-[#6C635B] space-y-1">
                <p>
                  <strong className="text-[#2F2A25]">Categoria:</strong> {categoryObj?.title}
                </p>
              </div>
            </div>
          </div>

          <div className="stitch-divider pt-5">
            {!quoteStarted && !isUnlocked ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F6F1E7] border border-[#7D9D85]/25">
                  <Lock className="w-4 h-4 text-[#5E7D66] mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-[#2F2A25]/85 leading-relaxed">
                    Per proteggere il lavoro di <strong>{artisan.firstName}</strong>, il nome del
                    brand e i recapiti restano riservati finché non avvii una richiesta di
                    preventivo tramite Festa su Misura.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void handleOpenQuoteFlow()}
                  className="w-full min-h-[50px] px-5 py-3.5 rounded-2xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-base transition-colors cursor-pointer"
                >
                  Chiedi Preventivo Gratis
                </button>
              </div>
            ) : (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#EAF0EB]/70 border border-[#7D9D85]/40 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#4F6D56]">
                      Richiesta tracciata Festa su Misura
                    </p>
                    <h4 className="font-serif text-lg font-semibold text-[#2F2A25]">
                      Contatta {artisan.firstName} ({locationLabel})
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F2A25] bg-white/85 px-3 py-1.5 rounded-xl border border-[#2F2A25]/10 tabular-nums">
                    {unlocking ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#5E7D66]" />
                    ) : (
                      <Phone className="w-3.5 h-3.5 text-[#5E7D66]" aria-hidden="true" />
                    )}
                    {unlocking ? 'Sblocco contatto...' : formattedContact}
                  </span>
                </div>

                <form onSubmit={handleQuoteSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="quote-mom-name"
                        className="block text-xs font-semibold text-[#2F2A25] mb-1"
                      >
                        Il tuo nome
                      </label>
                      <input
                        id="quote-mom-name"
                        type="text"
                        value={momName}
                        onChange={(e) => setMomName(e.target.value)}
                        placeholder="Es. Martina"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#2F2A25]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quote-qty"
                        className="block text-xs font-semibold text-[#2F2A25] mb-1"
                      >
                        Quantità o numero invitati
                      </label>
                      <input
                        id="quote-qty"
                        type="text"
                        value={guestsNote}
                        onChange={(e) => setGuestsNote(e.target.value)}
                        placeholder="Es. 30 bomboniere / 20 bambini"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#2F2A25]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label
                        htmlFor="quote-message"
                        className="block text-xs font-semibold text-[#2F2A25]"
                      >
                        Messaggio pre-compilato per {artisan.firstName}
                      </label>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F6D56] hover:underline min-h-[32px] px-2 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copiato
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copia testo
                          </>
                        )}
                      </button>
                    </div>
                    <textarea
                      id="quote-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#2F2A25]/15 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <a
                      href={contactHref}
                      target={isEmailContact || !activeContact ? undefined : '_blank'}
                      rel={isEmailContact || !activeContact ? undefined : 'noopener noreferrer'}
                      aria-disabled={!activeContact}
                      onClick={(e) => {
                        if (!activeContact) e.preventDefault();
                      }}
                      className={`min-h-[48px] px-4 py-3 rounded-2xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-sm flex items-center justify-center gap-2 transition-colors ${
                        !activeContact ? 'opacity-60 pointer-events-none' : ''
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{isEmailContact ? 'Invia via Email' : 'Invia su WhatsApp'}</span>
                    </a>
                    <button
                      type="submit"
                      className="min-h-[48px] px-4 py-3 rounded-2xl bg-white hover:bg-[#F7E7E0]/60 text-[#2F2A25] border border-[#E8B4A2] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Check className="w-4 h-4 shrink-0 text-[#5E7D66]" />
                      <span>Salva richiesta</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
