import React, { useEffect, useRef, useState } from 'react';
import { ActiveTab } from '../types';
import {
  HotAirBalloonBuntingIcon,
  FabricSwatchPinIcon,
  BoundNotebookRibbonIcon,
  PolaroidTwoStarsIcon,
} from './BoutiqueIcons';

interface BottomPillBarProps {
  activeTab: ActiveTab;
  favoritesCount: number;
  onChangeTab: (tab: ActiveTab) => void;
}

export const BottomPillBar: React.FC<BottomPillBarProps> = ({
  activeTab,
  favoritesCount,
  onChangeTab,
}) => {
  const [tappedState, setTappedState] = useState<{ id: ActiveTab; seq: number } | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleTabPress = (id: ActiveTab) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setTappedState((prev) => ({ id, seq: (prev?.seq ?? 0) + 1 }));
    timerRef.current = window.setTimeout(() => {
      setTappedState(null);
    }, 460);
    onChangeTab(id);
  };

  const items: {
    id: ActiveTab;
    label: string;
    icon: React.FC<{ className?: string; isActive?: boolean }>;
    badge?: number;
  }[] = [
    { id: 'esplora', label: 'Esplora', icon: HotAirBalloonBuntingIcon },
    {
      id: 'moodboard',
      label: 'Moodboard',
      icon: FabricSwatchPinIcon,
      badge: favoritesCount > 0 ? favoritesCount : undefined,
    },
    { id: 'agenda', label: 'Agenda', icon: BoundNotebookRibbonIcon },
    { id: 'feste_reali', label: 'Feste Reali', icon: PolaroidTwoStarsIcon },
  ];

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 pointer-events-none flex justify-center">
      <nav
        aria-label="Navigazione principale"
        className="pointer-events-auto relative w-full max-w-lg rounded-[24px] p-[4px] border border-[#557A60] bg-[#FAF6F0] shadow-[0_-10px_28px_-6px_rgba(42,54,46,0.16),0_12px_26px_-8px_rgba(42,54,46,0.24),inset_0_1.5px_0_rgba(255,255,255,0.9)]"
      >
        <div className="relative rounded-[20px] px-2 py-1.5 bg-[#FAF6F0]">
          <div className="relative z-10 grid grid-cols-4 items-center gap-1.5">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const isJustTapped = tappedState?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabPress(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative min-h-[54px] flex flex-col items-center justify-center rounded-[15px] transition-all duration-200 ease-out active:scale-95 cursor-pointer px-1.5 py-1.5 ${
                    isActive
                      ? '-translate-y-[3px] bg-gradient-to-b from-[#FAF7F0] via-[#E9F1EA] to-[#D4E2D7] text-[#1D2B22] border border-[#557A60]/75 shadow-[0_6px_14px_-4px_rgba(42,54,46,0.26),0_2px_5px_-1px_rgba(85,122,96,0.22),inset_0_1.5px_2px_rgba(255,255,255,0.95),inset_0_-2px_5px_rgba(85,122,96,0.22)]'
                      : 'text-[#2A362E]/85 hover:bg-[#557A60]/10 hover:text-[#1D2B22]'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-5 h-[2.5px] rounded-full bg-[#557A60] mb-0.5 opacity-85 transition-all duration-200"
                    />
                  )}
                  <div className="relative flex items-center justify-center">
                    {isJustTapped && (
                      <span
                        key={`glow-${tappedState.seq}`}
                        aria-hidden="true"
                        className="absolute inset-0 -m-1.5 rounded-full bg-[#D4836A]/25 nav-glow-burst pointer-events-none"
                      />
                    )}
                    <span
                      key={isJustTapped ? `bounce-${tappedState.seq}` : 'idle'}
                      className={`inline-flex items-center justify-center transition-transform duration-200 ${
                        isActive ? 'scale-105' : ''
                      } ${isJustTapped ? 'nav-icon-bounce' : ''}`}
                    >
                      <Icon
                        isActive={isActive}
                        className={isActive ? 'w-[30px] h-[30px]' : 'w-[28px] h-[28px]'}
                      />
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className="absolute -top-1.5 -right-3 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums border bg-[#D4836A] text-[#FDFBF7] border-[#FAF6F0] shadow-xs transition-transform duration-200"
                        aria-label={`${item.badge} salvate`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[11px] leading-none mt-1 whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? 'font-extrabold text-[#1D2B22] tracking-tight'
                        : 'font-semibold text-[#2A362E]/85'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};
