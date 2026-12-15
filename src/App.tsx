import React, { useState, useEffect, useMemo } from 'react';
import { SlidersHorizontal, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ActiveTab,
  ArtisanCreation,
  CategoryId,
  GuestCounters,
  SearchProfile,
  TodoItem,
} from './types';
import {
  CATEGORY_DEFINITIONS,
  DEFAULT_TODOS,
  DELIVERY_LABEL_CUSTOM,
  DELIVERY_LABEL_FAST,
  REAL_PARTIES,
} from './data/artisans';
import {
  BalloonArchIcon,
  ColorPaletteIcon,
  GiftBoxBowIcon,
  LocationVillaIcon,
  MagicWandStarsIcon,
  TwoTierCakeIcon,
} from './components/BoutiqueIcons';
import { NeedleThreadIcon } from './components/BoutiqueIcons';
import { LogoMedallion } from './components/LogoMedallion';
import { GuidedSearchModal } from './components/GuidedSearchModal';
import { ArtisanCard } from './components/ArtisanCard';
import { ArtisanDetailSheet } from './components/ArtisanDetailSheet';
import { BottomPillBar } from './components/BottomPillBar';
import { MoodboardView } from './components/MoodboardView';
import { AgendaView } from './components/AgendaView';
import { RealPartiesView } from './components/RealPartiesView';
import { ArtisanPartnerPage } from './components/ArtisanPartnerPage';
import { WelcomeScreen } from './components/WelcomeScreen';
import {
  fetchApprovedArtisans,
  unlockArtisanContactFromSupabase,
} from './lib/supabase';

const STORAGE_KEYS = {
  favorites: 'fsm_favorites_v1',
  unlocked: 'fsm_unlocked_v1',
  todos: 'fsm_todos_v1',
  guests: 'fsm_guests_v1',
  searchProfile: 'fsm_search_profile_v1',
};

function readStorage<T>(
  key: string,
  fallback: T,
  validate?: (val: unknown) => val is T
): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed) return fallback;
    if (validate && !validate(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

const isStringArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === 'string');

const isTodoArray = (v: unknown): v is TodoItem[] => Array.isArray(v);

const isGuestCounters = (v: unknown): v is GuestCounters =>
  typeof v === 'object' &&
  v !== null &&
  typeof (v as GuestCounters).adults === 'number' &&
  typeof (v as GuestCounters).children === 'number' &&
  Array.isArray((v as GuestCounters).entries);

const isSearchProfile = (v: unknown): v is SearchProfile =>
  typeof v === 'object' && v !== null && typeof (v as SearchProfile).city === 'string';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('esplora');
  const [showPartnerPage, setShowPartnerPage] = useState(false);

  const [supabaseArtisans, setSupabaseArtisans] = useState<ArtisanCreation[]>([]);
  const [isLoadingArtisans, setIsLoadingArtisans] = useState(true);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, [], isStringArray)
  );
  const [unlockedIds, setUnlockedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.unlocked, [], isStringArray)
  );
  const [todos, setTodos] = useState<TodoItem[]>(() =>
    readStorage<TodoItem[]>(STORAGE_KEYS.todos, DEFAULT_TODOS, isTodoArray)
  );
  const [guests, setGuests] = useState<GuestCounters>(() =>
    readStorage<GuestCounters>(
      STORAGE_KEYS.guests,
      {
        adults: 14,
        children: 8,
        entries: [
          { id: 'g-1', name: 'Nonni Anna e Marco', type: 'adult' },
          { id: 'g-2', name: 'Piccola Matilde', type: 'child' },
        ],
      },
      isGuestCounters
    )
  );
  const [searchProfile, setSearchProfile] = useState<SearchProfile>(() =>
    readStorage<SearchProfile>(
      STORAGE_KEYS.searchProfile,
      {
        childName: '',
        city: 'Roma',
        eventType: '',
        date: '',
        theme: '',
        deliveryStatus: '',
      },
      isSearchProfile
    )
  );

  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [guidedModalOpen, setGuidedModalOpen] = useState(false);
  const [pendingCategoryForModal, setPendingCategoryForModal] = useState<CategoryId | null>(null);
  const [hasAppliedSearch, setHasAppliedSearch] = useState(false);
  const [selectedArtisan, setSelectedArtisan] = useState<ArtisanCreation | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoriteIds));
    } catch {
      // ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.unlocked, JSON.stringify(unlockedIds));
    } catch {
      // ignore
    }
  }, [unlockedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
    } catch {
      // ignore
    }
  }, [todos]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.guests, JSON.stringify(guests));
    } catch {
      // ignore
    }
  }, [guests]);

  useEffect(() => {
    let active = true;
    setIsLoadingArtisans(true);
    void fetchApprovedArtisans()
      .then((rows) => {
        if (active) {
          setSupabaseArtisans(rows);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoadingArtisans(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.searchProfile, JSON.stringify(searchProfile));
    } catch {
      // ignore
    }
  }, [searchProfile]);

  const allArtisans = supabaseArtisans;

  const validFavoritesCount = useMemo(
    () => allArtisans.filter((a) => favoriteIds.includes(a.id)).length,
    [allArtisans, favoriteIds]
  );

  const filteredArtisans = useMemo(() => {
    return allArtisans.filter((item) => {
      if (activeCategory && item.category !== activeCategory) return false;
      if (
        hasAppliedSearch &&
        searchProfile.eventType &&
        !item.events.includes(searchProfile.eventType)
      ) {
        return false;
      }
      if (
        hasAppliedSearch &&
        searchProfile.theme &&
        !item.themes.includes(searchProfile.theme)
      ) {
        return false;
      }
      if (
        hasAppliedSearch &&
        searchProfile.deliveryStatus &&
        item.deliveryStatus !== searchProfile.deliveryStatus
      ) {
        return false;
      }
      if (
        hasAppliedSearch &&
        searchProfile.city &&
        searchProfile.city.toLowerCase() !== 'roma' &&
        !item.city.toLowerCase().includes('tutta italia') &&
        !item.city.toLowerCase().includes(searchProfile.city.toLowerCase()) &&
        !(item.cittaZona || '').toLowerCase().includes(searchProfile.city.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [allArtisans, activeCategory, hasAppliedSearch, searchProfile]);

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

  const handleCategoryButtonClick = (catId: CategoryId) => {
    setPendingCategoryForModal(catId);
    setGuidedModalOpen(true);
  };

  const handleApplyGuidedSearch = (profile: SearchProfile, category: CategoryId | null) => {
    setSearchProfile(profile);
    setActiveCategory(category);
    setHasAppliedSearch(true);
    setGuidedModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setActiveCategory(null);
    setHasAppliedSearch(false);
    setSearchProfile({
      childName: '',
      city: 'Roma',
      eventType: '',
      date: '',
      theme: '',
      deliveryStatus: '',
    });
  };

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSendQuote = (
    artisanId: string,
    _message: string,
    unlockedContact?: string
  ) => {
    setUnlockedIds((prev) => (prev.includes(artisanId) ? prev : [...prev, artisanId]));
    if (unlockedContact) {
      setSupabaseArtisans((prev) =>
        prev.map((a) =>
          a.id === artisanId ? { ...a, protectedWhatsapp: unlockedContact } : a
        )
      );
    }
  };

  const handleSendMultiQuote = (artisanIds: string[], _message: string) => {
    setUnlockedIds((prev) => Array.from(new Set([...prev, ...artisanIds])));
    artisanIds.forEach((id) => {
      if (id.startsWith('sb-')) {
        void unlockArtisanContactFromSupabase(id).then((contact) => {
          if (contact) {
            setSupabaseArtisans((prev) =>
              prev.map((a) => (a.id === id ? { ...a, protectedWhatsapp: contact } : a))
            );
          }
        });
      }
    });
  };

  const handleToggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleAddTodo = (text: string) => {
    setTodos((prev) => [...prev, { id: `todo-${Date.now()}`, text, done: false }]);
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleUpdateCounter = (kind: 'adults' | 'children', delta: number) => {
    setGuests((prev) => ({
      ...prev,
      [kind]: Math.max(0, prev[kind] + delta),
    }));
  };

  const handleAddGuestEntry = (name: string, type: 'adult' | 'child') => {
    setGuests((prev) => ({
      adults: type === 'adult' ? prev.adults + 1 : prev.adults,
      children: type === 'child' ? prev.children + 1 : prev.children,
      entries: [...prev.entries, { id: `g-${Date.now()}`, name, type }],
    }));
  };

  const handleRemoveGuestEntry = (id: string) => {
    setGuests((prev) => {
      const target = prev.entries.find((e) => e.id === id);
      return {
        adults:
          target?.type === 'adult' ? Math.max(0, prev.adults - 1) : prev.adults,
        children:
          target?.type === 'child' ? Math.max(0, prev.children - 1) : prev.children,
        entries: prev.entries.filter((e) => e.id !== id),
      };
    });
  };

  if (showPartnerPage) {
    return (
      <ArtisanPartnerPage
        onBack={() => {
          setShowPartnerPage(false);
          setActiveTab('esplora');
          void fetchApprovedArtisans().then((rows) => {
            setSupabaseArtisans(rows);
          });
        }}
      />
    );
  }

  if (showWelcome) {
    return (
      <WelcomeScreen
        onEnterBoutique={() => {
          setShowWelcome(false);
          setActiveTab('esplora');
          setHasAppliedSearch(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenArtisanForm={() => {
          setShowPartnerPage(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  const activeCategoryDef = CATEGORY_DEFINITIONS.find((c) => c.id === activeCategory);
  const activeSummaryParts = [
    searchProfile.childName ? `Festa di ${searchProfile.childName}` : '',
    searchProfile.eventType,
    searchProfile.theme ? `Tema ${searchProfile.theme}` : '',
    searchProfile.deliveryStatus === 'veloce'
      ? DELIVERY_LABEL_FAST
      : searchProfile.deliveryStatus === 'su_misura'
      ? DELIVERY_LABEL_CUSTOM
      : '',
    searchProfile.city && hasAppliedSearch ? searchProfile.city : '',
    searchProfile.date ? searchProfile.date : '',
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2F2A25] pb-32">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8">
        {activeTab === 'esplora' && !hasAppliedSearch && (
          <div className="space-y-6 sm:space-y-8">
            {/* 1. HOME — Logo ufficiale circolare trasparente cliccabile per tornare al benvenuto */}
            <section className="text-center">
              <h1 className="sr-only">Festa su Misura</h1>
              <button
                type="button"
                onClick={() => {
                  setShowWelcome(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="Torna alla schermata iniziale di benvenuto"
                className="inline-block mx-auto rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#557A60] cursor-pointer"
              >
                <LogoMedallion size="lg" />
              </button>
              <p className="mt-3 -mx-2 sm:mx-0 font-serif italic font-normal text-[clamp(11px,2.95vw,16px)] sm:text-base md:text-[17px] tracking-[-0.01em] sm:tracking-normal leading-snug text-[#3A332D] whitespace-nowrap text-center">
                La boutique dei tuoi eventi • Ogni dettaglio cucito sui tuoi desideri
              </p>
            </section>

            {/* Linea tratteggiata effetto cucitura sartoriale */}
            <div className="stitch-divider max-w-2xl mx-auto" />

            {/* Categorie principali con illustrazioni dal tratto sottile su cerchi pastello */}
            <section aria-label="Categorie artigianali" className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {CATEGORY_DEFINITIONS.map((cat) => {
                  const Icon = getCategoryIcon(cat.id);
                  const isSelected = activeCategory === cat.id;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryButtonClick(cat.id)}
                      className={`group stitch-card rounded-3xl p-3.5 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#7D9D85]/50 cursor-pointer min-h-[112px] sm:min-h-[88px] ${
                        isSelected
                          ? 'ring-2 ring-[#7D9D85] bg-[#EAF0EB]/35'
                          : ''
                      }`}
                    >
                      <span
                        className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${cat.circleBg} ${cat.iconColor} flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105`}
                      >
                        <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-[15px] sm:text-[19px] font-semibold text-[#2F2A25] leading-snug tracking-normal">
                          {cat.title}
                        </span>
                        <span className="block text-[11px] sm:text-sm text-[#6C635B] mt-0.5 leading-snug">
                          {cat.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 5. Riquadro discreto in fondo alla Home per invitare artigiane e location */}
            <footer className="max-w-4xl mx-auto pt-1 pb-4">
              <button
                type="button"
                onClick={() => {
                  setShowPartnerPage(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group w-full rounded-2xl border border-[#7D9D85]/25 bg-[#FDFBF7]/90 hover:bg-white hover:border-[#7D9D85]/50 shadow-[0_6px_20px_-12px_rgba(47,42,37,0.1)] px-4 sm:px-6 py-3.5 text-center transition-all duration-150 cursor-pointer min-h-[48px] flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs sm:text-sm text-[#6C635B]"
              >
                <span>Sei un&apos;artigiana o hai una location?</span>
                <span className="font-semibold text-[#4F6D56] group-hover:text-[#2F2A25] underline decoration-[#E8B4A2] underline-offset-4 inline-flex items-center gap-1 transition-colors">
                  Candidati per entrare nella boutique
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            </footer>
          </div>
        )}

        {activeTab === 'esplora' && hasAppliedSearch && (
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="min-h-[40px] -ml-2 px-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#4F6D56] hover:text-[#2F2A25] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Torna alla Home</span>
                </button>
                <h1 className="font-serif text-xl sm:text-2xl font-semibold text-[#2F2A25]">
                  {activeCategoryDef ? activeCategoryDef.title : 'Proposte su misura'}
                </h1>
                {activeSummaryParts.length > 0 && (
                  <p className="text-xs sm:text-sm text-[#4F6D56] font-medium">
                    {activeSummaryParts.join(' · ')}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setPendingCategoryForModal(activeCategory);
                  setGuidedModalOpen(true);
                }}
                className="min-h-[44px] px-4 py-2 rounded-2xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Modifica ricerca</span>
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === null
                    ? 'bg-[#2F2A25] text-[#FDFBF7] border-[#2F2A25]'
                    : 'bg-white text-[#6C635B] border-[#2F2A25]/12 hover:text-[#2F2A25]'
                }`}
              >
                Tutte
              </button>
              {CATEGORY_DEFINITIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCategory(c.id)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === c.id
                      ? 'bg-[#7D9D85] text-[#1A261D] border-[#7D9D85] font-bold'
                      : 'bg-white text-[#6C635B] border-[#2F2A25]/12 hover:text-[#2F2A25]'
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>

            {/* Filtro rapido tempi di realizzazione */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() =>
                  setSearchProfile((prev) => ({ ...prev, deliveryStatus: '' }))
                }
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !searchProfile.deliveryStatus
                    ? 'bg-[#2F2A25] text-[#FDFBF7] border-[#2F2A25]'
                    : 'bg-white text-[#6C635B] border-[#2F2A25]/12 hover:text-[#2F2A25]'
                }`}
              >
                Tutti i tempi
              </button>
              <button
                type="button"
                onClick={() =>
                  setSearchProfile((prev) => ({
                    ...prev,
                    deliveryStatus: prev.deliveryStatus === 'veloce' ? '' : 'veloce',
                  }))
                }
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  searchProfile.deliveryStatus === 'veloce'
                    ? 'bg-[#EAF0EB] text-[#2F2A25] border-[#7D9D85]'
                    : 'bg-white text-[#6C635B] border-[#2F2A25]/12 hover:text-[#2F2A25]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#5F9A6E]" aria-hidden="true" />
                <span>{DELIVERY_LABEL_FAST}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setSearchProfile((prev) => ({
                    ...prev,
                    deliveryStatus: prev.deliveryStatus === 'su_misura' ? '' : 'su_misura',
                  }))
                }
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  searchProfile.deliveryStatus === 'su_misura'
                    ? 'bg-[#F5EDE1] text-[#2F2A25] border-[#D9A441]'
                    : 'bg-white text-[#6C635B] border-[#2F2A25]/12 hover:text-[#2F2A25]'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#D9A441]" aria-hidden="true" />
                <span>{DELIVERY_LABEL_CUSTOM}</span>
              </button>
            </div>

            {isLoadingArtisans ? (
              <div className="rounded-3xl bg-[#FDFBF7] border border-[#557A60]/25 p-10 text-center max-w-md mx-auto">
                <p className="font-serif text-base text-[#6C635B]">
                  Caricamento delle proposte selezionate...
                </p>
              </div>
            ) : filteredArtisans.length > 0 ? (
              <div className="columns-2 sm:columns-3 lg:columns-4 gap-4">
                {filteredArtisans.map((artisan) => (
                  <ArtisanCard
                    key={artisan.id}
                    artisan={artisan}
                    isFavorite={favoriteIds.includes(artisan.id)}
                    isUnlocked={unlockedIds.includes(artisan.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onSelect={setSelectedArtisan}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-[#FDFBF7] border border-[#557A60]/35 shadow-[0_12px_30px_-16px_rgba(47,42,37,0.12)] p-7 sm:p-10 text-center max-w-lg mx-auto space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#D4836A]/15 border border-[#D4836A]/45 text-[#B45E44] flex items-center justify-center">
                  <NeedleThreadIcon className="w-6 h-6" />
                </div>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#2F2A25] leading-snug">
                  Nuove realtà selezionate in arrivo a breve in questa categoria ✨
                </p>
                <p className="text-xs sm:text-sm text-[#6C635B] leading-relaxed">
                  Selezioniamo con cura artigiane e location autentiche per garantire alle famiglie
                  solo proposte su misura.
                </p>
                <div className="pt-1 flex flex-col sm:flex-row gap-2.5 justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPartnerPage(true);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-[#557A60] hover:bg-[#486852] text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Candidati per entrare nella boutique</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="min-h-[46px] px-4 py-2.5 rounded-2xl bg-white border border-[#D4836A]/55 text-[#2F2A25] hover:bg-[#D4836A]/10 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Torna alle categorie
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {activeTab === 'moodboard' && (
          <MoodboardView
            artisans={allArtisans}
            favoriteIds={favoriteIds}
            unlockedIds={unlockedIds}
            searchProfile={searchProfile}
            onToggleFavorite={handleToggleFavorite}
            onSelectArtisan={setSelectedArtisan}
            onSendMultiQuote={handleSendMultiQuote}
            onGoExplore={() => setActiveTab('esplora')}
          />
        )}

        {activeTab === 'agenda' && (
          <AgendaView
            todos={todos}
            guests={guests}
            onToggleTodo={handleToggleTodo}
            onAddTodo={handleAddTodo}
            onDeleteTodo={handleDeleteTodo}
            onUpdateCounter={handleUpdateCounter}
            onAddGuestEntry={handleAddGuestEntry}
            onRemoveGuestEntry={handleRemoveGuestEntry}
          />
        )}

        {activeTab === 'feste_reali' && (
          <RealPartiesView
            parties={REAL_PARTIES}
            artisans={allArtisans}
            onSelectArtisan={setSelectedArtisan}
          />
        )}
      </main>

      {/* 4. Barra in basso 'a pillola' leggermente sollevata */}
      <BottomPillBar
        activeTab={activeTab}
        favoritesCount={validFavoritesCount}
        onChangeTab={(tab) => {
          if (tab === 'esplora') {
            setHasAppliedSearch(false);
            setActiveCategory(null);
          }
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Modale Ricerca Guidata */}
      <GuidedSearchModal
        isOpen={guidedModalOpen}
        selectedCategory={pendingCategoryForModal}
        initialProfile={searchProfile}
        onClose={() => setGuidedModalOpen(false)}
        onApply={handleApplyGuidedSearch}
      />

      {/* Scheda Protetta Artigiana + Sblocco Contatti */}
      <ArtisanDetailSheet
        artisan={selectedArtisan}
        searchProfile={searchProfile}
        isFavorite={selectedArtisan ? favoriteIds.includes(selectedArtisan.id) : false}
        isUnlocked={selectedArtisan ? unlockedIds.includes(selectedArtisan.id) : false}
        onClose={() => setSelectedArtisan(null)}
        onToggleFavorite={handleToggleFavorite}
        onSendQuote={handleSendQuote}
      />
    </div>
  );
}
