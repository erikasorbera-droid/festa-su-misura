import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { CategoryId, DeliveryStatus, EventType, SearchProfile, ThemeType } from '../types';
import {
  CATEGORY_DEFINITIONS,
  DELIVERY_LABEL_CUSTOM,
  DELIVERY_LABEL_FAST,
  EVENT_OPTIONS,
  THEME_OPTIONS,
} from '../data/artisans';

interface GuidedSearchModalProps {
  isOpen: boolean;
  selectedCategory: CategoryId | null;
  initialProfile: SearchProfile;
  onClose: () => void;
  onApply: (profile: SearchProfile, category: CategoryId | null) => void;
}

export const GuidedSearchModal: React.FC<GuidedSearchModalProps> = ({
  isOpen,
  selectedCategory,
  initialProfile,
  onClose,
  onApply,
}) => {
  const [childName, setChildName] = useState(initialProfile.childName);
  const [city, setCity] = useState(initialProfile.city || 'Roma');
  const [eventType, setEventType] = useState<EventType | ''>(initialProfile.eventType);
  const [date, setDate] = useState(initialProfile.date);
  const [theme, setTheme] = useState<ThemeType | ''>(initialProfile.theme);
  const [deliveryStatus, setDeliveryStatus] = useState<DeliveryStatus | ''>(
    initialProfile.deliveryStatus || ''
  );

  useEffect(() => {
    if (isOpen) {
      setChildName(initialProfile.childName);
      setCity(initialProfile.city || 'Roma');
      setEventType(initialProfile.eventType);
      setDate(initialProfile.date);
      setTheme(initialProfile.theme);
      setDeliveryStatus(initialProfile.deliveryStatus || '');
    }
  }, [isOpen, initialProfile]);

  if (!isOpen) return null;

  const categoryInfo = CATEGORY_DEFINITIONS.find((c) => c.id === selectedCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onApply(
      {
        childName: childName.trim(),
        city: city.trim() || 'Roma',
        eventType,
        date,
        theme,
        deliveryStatus,
      },
      selectedCategory
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2F2A25]/45 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guided-search-title"
    >
      <div className="w-full sm:max-w-lg bg-[#FDFBF7] rounded-t-3xl sm:rounded-3xl border border-[#2F2A25]/10 shadow-xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="sm:hidden w-10 h-1.5 bg-[#2F2A25]/15 rounded-full mx-auto mt-3" />

        <div className="flex items-start justify-between gap-4 px-6 pt-5 pb-4 stitch-divider border-t-0 border-b border-dashed border-[#7D9D85]/35">
          <div>
            <p className="text-xs font-semibold text-[#7D9D85] tracking-wide">
              {categoryInfo ? categoryInfo.title : 'Ricerca guidata'}
            </p>
            <h2
              id="guided-search-title"
              className="font-serif text-xl sm:text-2xl font-semibold text-[#2F2A25] mt-0.5"
            >
              Raccontaci la festa
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi ricerca guidata"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#6C635B] hover:bg-[#F6F1E7] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto px-6 py-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="search-child-name"
                className="block text-sm font-semibold text-[#2F2A25] mb-1.5"
              >
                Nome bambino / bambina
              </label>
              <input
                id="search-child-name"
                type="text"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                placeholder="Es. Sofia o Leonardo"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#2F2A25]/15 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
              />
            </div>

            <div>
              <label
                htmlFor="search-city"
                className="block text-sm font-semibold text-[#2F2A25] mb-1.5"
              >
                Città
              </label>
              <input
                id="search-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Roma"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#2F2A25]/15 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/60 focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-semibold text-[#2F2A25] mb-2">
              Che evento state preparando?
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {EVENT_OPTIONS.map((ev) => {
                const active = eventType === ev;
                return (
                  <button
                    key={ev}
                    type="button"
                    onClick={() => setEventType(active ? '' : ev)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-medium border transition-colors text-center ${
                      active
                        ? 'bg-[#7D9D85] text-white border-[#7D9D85]'
                        : 'bg-white text-[#2F2A25] border-[#2F2A25]/12 hover:border-[#7D9D85]/60'
                    }`}
                  >
                    {ev}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="search-date"
                className="block text-sm font-semibold text-[#2F2A25] mb-1.5"
              >
                Data indicativa
              </label>
              <input
                id="search-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-[#2F2A25]/15 text-sm text-[#2F2A25] focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
              />
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#2F2A25] mb-1.5">
                Tema preferito
              </span>
              <div className="grid grid-cols-3 gap-2">
                {THEME_OPTIONS.map((th) => {
                  const active = theme === th;
                  return (
                    <button
                      key={th}
                      type="button"
                      onClick={() => setTheme(active ? '' : th)}
                      className={`min-h-[44px] px-2 py-2 rounded-xl text-sm font-medium border transition-colors ${
                        active
                          ? 'bg-[#E8B4A2] text-[#2F2A25] border-[#E8B4A2] font-semibold'
                          : 'bg-white text-[#2F2A25] border-[#2F2A25]/12 hover:border-[#E8B4A2]'
                      }`}
                    >
                      {th}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <span className="block text-sm font-semibold text-[#2F2A25] mb-1.5">
              Tempi di realizzazione
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  setDeliveryStatus(deliveryStatus === 'veloce' ? '' : 'veloce')
                }
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  deliveryStatus === 'veloce'
                    ? 'bg-[#EAF0EB] text-[#2F2A25] border-[#7D9D85] font-semibold'
                    : 'bg-white text-[#2F2A25] border-[#2F2A25]/12 hover:border-[#7D9D85]/60'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#5F9A6E] shrink-0" aria-hidden="true" />
                <span>{DELIVERY_LABEL_FAST}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setDeliveryStatus(deliveryStatus === 'su_misura' ? '' : 'su_misura')
                }
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  deliveryStatus === 'su_misura'
                    ? 'bg-[#F5EDE1] text-[#2F2A25] border-[#D9A441] font-semibold'
                    : 'bg-white text-[#2F2A25] border-[#2F2A25]/12 hover:border-[#D9A441]/60'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#D9A441] shrink-0" aria-hidden="true" />
                <span>{DELIVERY_LABEL_CUSTOM}</span>
              </button>
            </div>
          </div>

          <div className="pt-2 stitch-divider flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-base transition-colors cursor-pointer"
            >
              Mostra le creazioni artigianali
            </button>
            <button
              type="button"
              onClick={() =>
                onApply(
                  {
                    childName: '',
                    city: 'Roma',
                    eventType: '',
                    date: '',
                    theme: '',
                    deliveryStatus: '',
                  },
                  selectedCategory
                )
              }
              className="sm:w-auto min-h-[44px] px-4 py-2.5 rounded-2xl bg-transparent text-sm font-semibold text-[#6C635B] hover:text-[#2F2A25] whitespace-nowrap cursor-pointer"
            >
              Vedi tutte
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
