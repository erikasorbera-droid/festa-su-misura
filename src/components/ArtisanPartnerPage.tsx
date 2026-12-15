import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ImagePlus,
  Loader2,
  Lock,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { CategoryId } from '../types';
import { CATEGORY_DEFINITIONS } from '../data/artisans';
import {
  BalloonArchIcon,
  ColorPaletteIcon,
  GiftBoxBowIcon,
  LocationVillaIcon,
  MagicWandStarsIcon,
  NeedleThreadIcon,
  TwoTierCakeIcon,
} from './BoutiqueIcons';
import { submitArtisanApplication } from '../lib/supabase';

interface ArtisanPartnerPageProps {
  onBack: () => void;
}

interface UploadedPhoto {
  id: string;
  dataUrl: string;
  name: string;
}

const MAX_PHOTOS = 5;
const MAX_IMAGE_WIDTH = 800;
const JPEG_QUALITY = 0.75;

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Errore nella lettura del file immagine.'));
    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        reject(new Error('File immagine vuoto.'));
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Formato immagine non supportato.'));
      img.onload = () => {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width > MAX_IMAGE_WIDTH) {
          height = Math.round((height * MAX_IMAGE_WIDTH) / width);
          width = MAX_IMAGE_WIDTH;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Impossibile elaborare immagine su canvas.'));
          return;
        }

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
        resolve(compressedDataUrl);
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const ArtisanPartnerPage: React.FC<ArtisanPartnerPageProps> = ({ onBack }) => {
  const [firstName, setFirstName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [instagram, setInstagram] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [shipsEverywhere, setShipsEverywhere] = useState(false);
  const [city, setCity] = useState('Roma');
  const [district, setDistrict] = useState('');
  const [category, setCategory] = useState<CategoryId>('bomboniere');
  const [deliveryStatus, setDeliveryStatus] = useState<'veloce' | 'su_misura'>('su_misura');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [photoError, setPhotoError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const getCategoryIcon = (id: CategoryId) => {
    switch (id) {
      case 'bomboniere':
        return GiftBoxBowIcon;
      case 'location':
        return LocationVillaIcon;
      case 'torte':
        return TwoTierCakeIcon;
      case 'allestimenti':
        return BalloonArchIcon;
      case 'animazione':
        return MagicWandStarsIcon;
      case 'laboratori':
        return ColorPaletteIcon;
    }
  };

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setPhotoError('');
    setSubmitError('');

    const imageFiles = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setPhotoError('Seleziona solo file immagine (JPG, PNG, WEBP).');
      return;
    }

    const remainingSlots = MAX_PHOTOS - photos.length;
    if (remainingSlots <= 0) {
      setPhotoError('Puoi caricare al massimo 5 foto dei tuoi lavori migliori.');
      return;
    }

    if (imageFiles.length > remainingSlots) {
      setPhotoError(
        `Sono state aggiunte le prime ${remainingSlots} foto (massimo 5 foto consentite).`
      );
    }

    const filesToProcess = imageFiles.slice(0, remainingSlots);
    const processed: UploadedPhoto[] = [];

    for (const file of filesToProcess) {
      try {
        const dataUrl = await compressImageToDataUrl(file);
        processed.push({
          id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          dataUrl,
          name: file.name,
        });
      } catch {
        // skip unreadable file
      }
    }

    if (processed.length > 0) {
      setPhotos((prev) => [...prev, ...processed].slice(0, MAX_PHOTOS));
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    setPhotoError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (photos.length === 0) {
      setPhotoError('Carica almeno 1 foto dei tuoi lavori migliori (fino a 5).');
      return;
    }

    const trimmedContact = contactInfo.trim();
    const isEmail = trimmedContact.includes('@');
    const normalizedContact = isEmail
      ? trimmedContact
      : trimmedContact.replace(/\D/g, '');

    if (!normalizedContact) {
      setSubmitError('Inserisci un numero WhatsApp valido oppure un indirizzo email.');
      return;
    }

    const cleanedIg = instagram.trim()
      ? instagram.trim().startsWith('@')
        ? instagram.trim()
        : `@${instagram.trim().replace(/^@/, '')}`
      : '';

    const selectedCategory = CATEGORY_DEFINITIONS.find((c) => c.id === category);
    const cittaZona = shipsEverywhere
      ? district.trim()
        ? `${district.trim()} · Spedizione in tutta Italia`
        : 'Spedizione in tutta Italia'
      : [district.trim(), city.trim() || 'Roma'].filter(Boolean).join(', ');

    const tempiConsegna =
      deliveryStatus === 'veloce'
        ? 'Consegna rapida 7-15 giorni'
        : 'Su misura 15-35 giorni';

    setIsSubmitting(true);

    try {
      await submitArtisanApplication({
        nomeBattesimo: firstName.trim(),
        brandInstagram: `${brandName.trim()}${cleanedIg ? ` (${cleanedIg})` : ''}`,
        contattoPrivato: normalizedContact,
        cittaZona,
        categoria: selectedCategory?.title ?? 'Bomboniere & Coordinati',
        tempiConsegna,
        descrizione: description.trim(),
        fotoUrls: photos.map((p) => p.dataUrl),
      });

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Si è verificato un errore durante l'invio della candidatura. Riprova.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForNewApplication = () => {
    setFirstName('');
    setBrandName('');
    setInstagram('');
    setContactInfo('');
    setShipsEverywhere(false);
    setCity('Roma');
    setDistrict('');
    setCategory('bomboniere');
    setDeliveryStatus('su_misura');
    setDescription('');
    setPhotos([]);
    setPhotoError('');
    setSubmitError('');
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedCategoryDef = CATEGORY_DEFINITIONS.find((c) => c.id === category);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2F2A25] pb-16">
      {/* Top bar di ritorno */}
      <header className="sticky top-0 z-30 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#557A60]/30">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-2 text-sm font-semibold text-[#2F2A25] hover:text-[#557A60] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Torna alla Home</span>
          </button>
          <span className="font-serif text-sm font-semibold text-[#557A60]">
            Entra nella Boutique
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-7 sm:pt-9 space-y-6">
        {/* Intestazione boutique */}
        <section className="text-center space-y-2.5">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#D4836A]/15 border border-[#D4836A]/55 text-[#B45E44] flex items-center justify-center shadow-xs">
            <NeedleThreadIcon className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#2F2A25]">
            Entra nella Boutique
          </h1>
          <p className="text-sm sm:text-base text-[#6C635B] max-w-xl mx-auto leading-relaxed">
            Raccontaci chi sei e cosa realizzi con cura artigianale. Ogni candidatura viene
            valutata con attenzione prima della pubblicazione in vetrina.
          </p>
        </section>

        {submitted ? (
          <section className="rounded-3xl bg-[#FDFBF7] border border-[#557A60]/50 shadow-[0_14px_34px_-16px_rgba(47,42,37,0.14)] p-6 sm:p-9 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#557A60]/15 border-2 border-[#557A60] text-[#557A60] flex items-center justify-center">
              <Check className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4836A]/15 border border-[#D4836A]/50 text-[#A8543B] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Candidatura ricevuta
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2F2A25]">
                Grazie di cuore, {firstName}!
              </h2>
              <p className="text-sm sm:text-base text-[#6C635B] max-w-md mx-auto leading-relaxed">
                Abbiamo salvato la tua candidatura per <strong>{selectedCategoryDef?.title}</strong>{' '}
                e le tue foto. Una volta approvata, comparirà nella vetrina di Festa su Misura
                mostrando alle mamme solo nome di battesimo, zona, tempi, descrizione e lavori.
              </p>
            </div>

            {/* Riepilogo elegante della candidatura */}
            <div className="max-w-md mx-auto rounded-2xl bg-[#FAF6F0] border border-[#557A60]/30 p-4 text-left space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-[#6C635B]">Nome pubblico:</span>
                <span className="font-semibold text-[#2F2A25]">{firstName}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6C635B]">Zona / Copertura:</span>
                <span className="font-semibold text-[#2F2A25]">
                  {shipsEverywhere
                    ? 'Spedizione in tutta Italia'
                    : `${district ? `${district}, ` : ''}${city}`}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6C635B]">Tempi:</span>
                <span className="font-semibold text-[#2F2A25]">
                  {deliveryStatus === 'veloce'
                    ? 'Consegna rapida 7-15 giorni'
                    : 'Su misura 15-35 giorni'}
                </span>
              </div>
              {photos.length > 0 && (
                <div className="pt-2 border-t border-dashed border-[#D4836A]/45">
                  <p className="text-xs text-[#6C635B] mb-2">
                    Foto caricate ({photos.length}/{MAX_PHOTOS}):
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {photos.map((photo) => (
                      <img
                        key={photo.id}
                        src={photo.dataUrl}
                        alt={photo.name}
                        className="w-full aspect-square object-cover rounded-xl border border-[#557A60]/35"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={onBack}
                className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#557A60] hover:bg-[#486852] text-[#FDFBF7] font-bold text-sm transition-colors cursor-pointer"
              >
                Torna alla Home della boutique
              </button>
              <button
                type="button"
                onClick={resetForNewApplication}
                className="min-h-[48px] px-5 py-3 rounded-2xl bg-white border border-[#D4836A]/60 text-sm font-semibold text-[#2F2A25] hover:bg-[#D4836A]/10 transition-colors cursor-pointer"
              >
                Invia un&apos;altra candidatura
              </button>
            </div>
          </section>
        ) : (
          <section className="rounded-3xl bg-[#FDFBF7] border border-[#557A60]/45 shadow-[0_14px_34px_-16px_rgba(47,42,37,0.12)] p-5 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Nome di battesimo (visibile alle mamme sull'app) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="boutique-first-name"
                    className="text-sm font-semibold text-[#2F2A25]"
                  >
                    Nome di battesimo
                  </label>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#557A60]/12 text-[#557A60] border border-[#557A60]/30">
                    Visibile alle mamme sull&apos;app
                  </span>
                </div>
                <input
                  id="boutique-first-name"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Es. Lavinia"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-white border border-[#557A60]/40 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 focus:outline-none focus:ring-2 focus:ring-[#557A60] focus:border-[#557A60]"
                />
              </div>

              {/* 2. Nome attività e profilo Instagram (solo per uso interno, mai pubblicato) */}
              <div className="rounded-2xl bg-[#D4836A]/10 border border-[#D4836A]/45 p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#A8543B]">
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Dati riservati — Solo per uso interno, mai pubblicato</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="boutique-brand"
                      className="block text-xs font-semibold text-[#2F2A25] mb-1.5"
                    >
                      Nome attività
                    </label>
                    <input
                      id="boutique-brand"
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="Es. Nastro di Lino Atelier"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#557A60]/35 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 focus:outline-none focus:ring-2 focus:ring-[#557A60]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="boutique-instagram"
                      className="block text-xs font-semibold text-[#2F2A25] mb-1.5"
                    >
                      Profilo Instagram
                    </label>
                    <input
                      id="boutique-instagram"
                      type="text"
                      required
                      value={instagram}
                      onChange={(e) => setInstagram(e.target.value)}
                      placeholder="Es. @nastrodilino.atelier"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#557A60]/35 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 focus:outline-none focus:ring-2 focus:ring-[#557A60]"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Numero WhatsApp o Email per ricevere i preventivi */}
              <div>
                <label
                  htmlFor="boutique-contact"
                  className="block text-sm font-semibold text-[#2F2A25] mb-1.5"
                >
                  Numero WhatsApp o Email per ricevere i preventivi
                </label>
                <input
                  id="boutique-contact"
                  type="text"
                  required
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="Es. +39 347 0000000 oppure atelier@esempio.it"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-white border border-[#557A60]/40 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 focus:outline-none focus:ring-2 focus:ring-[#557A60]"
                />
              </div>

              {/* 4. Città e Quartiere (o spedizione in tutta Italia) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#2F2A25]">
                    Città e Quartiere
                  </span>
                  <button
                    type="button"
                    onClick={() => setShipsEverywhere((prev) => !prev)}
                    aria-pressed={shipsEverywhere}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                      shipsEverywhere
                        ? 'bg-[#557A60]/12 border-[#557A60] text-[#2F2A25]'
                        : 'bg-white border-[#D4836A]/55 text-[#6C635B] hover:bg-[#D4836A]/10'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 text-[#557A60]" aria-hidden="true" />
                    <span>Spedizione in tutta Italia</span>
                    <span
                      className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                        shipsEverywhere
                          ? 'bg-[#557A60] border-[#557A60] text-white'
                          : 'border-[#557A60]/45 bg-white'
                      }`}
                    >
                      {shipsEverywhere && <Check className="w-3 h-3" />}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="boutique-city"
                      className="block text-xs font-semibold text-[#6C635B] mb-1"
                    >
                      Città {shipsEverywhere ? '(opzionale con spedizione)' : ''}
                    </label>
                    <input
                      id="boutique-city"
                      type="text"
                      required={!shipsEverywhere}
                      value={shipsEverywhere ? 'Tutta Italia' : city}
                      onChange={(e) => {
                        if (shipsEverywhere) setShipsEverywhere(false);
                        setCity(e.target.value);
                      }}
                      placeholder="Es. Roma"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#557A60]/40 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 focus:outline-none focus:ring-2 focus:ring-[#557A60]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="boutique-district"
                      className="block text-xs font-semibold text-[#6C635B] mb-1"
                    >
                      Quartiere {shipsEverywhere ? '(opzionale)' : ''}
                    </label>
                    <input
                      id="boutique-district"
                      type="text"
                      required={!shipsEverywhere}
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder={
                        shipsEverywhere
                          ? 'Es. Spedizione in tutta Italia'
                          : 'Es. Prati, San Giovanni, EUR'
                      }
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#557A60]/40 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 focus:outline-none focus:ring-2 focus:ring-[#557A60]"
                    />
                  </div>
                </div>
              </div>

              {/* 5. Categoria */}
              <div className="space-y-2.5">
                <span className="block text-sm font-semibold text-[#2F2A25]">Categoria</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {CATEGORY_DEFINITIONS.map((cat) => {
                    const Icon = getCategoryIcon(cat.id);
                    const selected = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`relative min-h-[60px] p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#557A60]/12 border-[#557A60] ring-1 ring-[#557A60] text-[#2F2A25]'
                            : 'bg-white border-[#557A60]/30 hover:border-[#557A60]/60 text-[#2F2A25]'
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-full ${cat.circleBg} ${cat.iconColor} flex items-center justify-center shrink-0`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="font-serif text-xs sm:text-sm font-semibold leading-tight flex-1">
                          {cat.title}
                        </span>
                        {selected && (
                          <span className="w-4 h-4 rounded-full bg-[#557A60] text-white flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Tempi di realizzazione */}
              <div className="space-y-2.5">
                <span className="block text-sm font-semibold text-[#2F2A25]">
                  Tempi di realizzazione
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryStatus('veloce')}
                    className={`min-h-[48px] px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-medium flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                      deliveryStatus === 'veloce'
                        ? 'bg-[#557A60]/12 border-[#557A60] ring-1 ring-[#557A60] text-[#2F2A25] font-semibold'
                        : 'bg-white border-[#557A60]/30 text-[#6C635B] hover:border-[#557A60]/60'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full bg-[#557A60] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Consegna rapida 7-15 giorni</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryStatus('su_misura')}
                    className={`min-h-[48px] px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-medium flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                      deliveryStatus === 'su_misura'
                        ? 'bg-[#D4836A]/15 border-[#D4836A] ring-1 ring-[#D4836A] text-[#2F2A25] font-semibold'
                        : 'bg-white border-[#557A60]/30 text-[#6C635B] hover:border-[#D4836A]'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full bg-[#D4836A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Su misura 15-35 giorni</span>
                  </button>
                </div>
              </div>

              {/* 7. Breve descrizione dei lavori */}
              <div>
                <label
                  htmlFor="boutique-description"
                  className="block text-sm font-semibold text-[#2F2A25] mb-1.5"
                >
                  Breve descrizione dei lavori
                </label>
                <textarea
                  id="boutique-description"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Racconta i materiali che usi, lo stile delle tue creazioni o dei tuoi laboratori e cosa puoi personalizzare su misura..."
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#557A60]/40 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#557A60]"
                />
              </div>

              {/* 8. Caricamento fino a 5 foto dei lavori migliori con anteprima */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#2F2A25]">
                    Foto dei tuoi lavori migliori (fino a 5)
                  </span>
                  <span className="text-xs font-semibold text-[#557A60] tabular-nums">
                    {photos.length}/{MAX_PHOTOS} caricate
                  </span>
                </div>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    void handleFilesSelected(e.dataTransfer.files);
                  }}
                  onClick={() => {
                    if (photos.length < MAX_PHOTOS && !isSubmitting) {
                      fileInputRef.current?.click();
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (
                      (e.key === 'Enter' || e.key === ' ') &&
                      photos.length < MAX_PHOTOS &&
                      !isSubmitting
                    ) {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
                    photos.length >= MAX_PHOTOS
                      ? 'border-[#557A60]/30 bg-[#FAF6F0]/60 cursor-default'
                      : isDragging
                      ? 'border-[#557A60] bg-[#557A60]/10 cursor-pointer'
                      : 'border-[#557A60]/45 hover:border-[#D4836A] bg-[#FAF6F0] cursor-pointer'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={isSubmitting}
                    onChange={(e) => void handleFilesSelected(e.target.files)}
                    className="hidden"
                  />

                  <div className="w-11 h-11 mx-auto mb-2.5 rounded-full bg-[#D4836A]/15 border border-[#D4836A]/55 text-[#B45E44] flex items-center justify-center">
                    <ImagePlus className="w-5 h-5" />
                  </div>

                  {photos.length < MAX_PHOTOS ? (
                    <>
                      <p className="text-sm font-semibold text-[#2F2A25]">
                        Tocca o trascina qui le tue foto
                      </p>
                      <p className="text-xs text-[#6C635B] mt-1">
                        Puoi selezionare fino a {MAX_PHOTOS - photos.length} altr
                        {MAX_PHOTOS - photos.length === 1 ? 'a foto' : 'e foto'} (JPG, PNG, WEBP)
                      </p>
                    </>
                  ) : (
                    <p className="text-xs sm:text-sm font-semibold text-[#557A60]">
                      Hai raggiunto il limite di 5 foto. Rimuovine una se vuoi sostituirla.
                    </p>
                  )}
                </div>

                {photoError && (
                  <p className="text-xs font-medium text-[#A84D35]">{photoError}</p>
                )}

                {photos.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
                    {photos.map((photo, index) => (
                      <div
                        key={photo.id}
                        className="relative group rounded-2xl overflow-hidden border border-[#557A60]/45 bg-white aspect-square shadow-xs"
                      >
                        <img
                          src={photo.dataUrl}
                          alt={`Anteprima lavoro ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {index === 0 && (
                          <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-[#FAF6F0]/95 border border-[#D4836A] text-[10px] font-bold text-[#A8543B]">
                            Copertina
                          </span>
                        )}
                        <button
                          type="button"
                          disabled={isSubmitting}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemovePhoto(photo.id);
                          }}
                          aria-label={`Rimuovi foto ${index + 1}`}
                          className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-[#2F2A25]/75 hover:bg-[#2F2A25] text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-2xl bg-[#D4836A]/12 border border-[#D4836A]/65 px-4 py-3 text-xs sm:text-sm text-[#8F3E28] leading-relaxed"
                >
                  {submitError}
                </div>
              )}

              {/* 9. Pulsante finale */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#557A60] hover:bg-[#486852] disabled:opacity-70 text-[#FDFBF7] font-bold text-base border border-[#557A60] shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                      <span>Invio candidatura in corso...</span>
                    </>
                  ) : (
                    <span>Invia la mia candidatura</span>
                  )}
                </button>
              </div>
            </form>
          </section>
        )}
      </main>
    </div>
  );
};
