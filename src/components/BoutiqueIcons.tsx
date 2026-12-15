import React from 'react';

interface IconProps {
  className?: string;
  isActive?: boolean;
}

/* 1. Scatolina con fiocco — Bomboniere & Coordinati */
export const GiftBoxBowIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="6" y="13" width="20" height="14" rx="2" />
    <path d="M5 10.5C5 9.67 5.67 9 6.5 9H25.5C26.33 9 27 9.67 27 10.5V13H5V10.5Z" />
    <line x1="16" y1="9" x2="16" y2="27" />
    <path d="M16 9C16 9 13.2 4.5 10.5 5.2C8.4 5.75 9.1 9 12.2 9H16Z" />
    <path d="M16 9C16 9 18.8 4.5 21.5 5.2C23.6 5.75 22.9 9 19.8 9H16Z" />
  </svg>
);

/* 2. Torta a due piani — Torte & Sweet Table */
export const TwoTierCakeIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 26H27" />
    <path d="M7 26V19.5C7 18.67 7.67 18 8.5 18H23.5C24.33 18 25 18.67 25 19.5V26" />
    <path d="M10 18V13C10 12.17 10.67 11.5 11.5 11.5H20.5C21.33 11.5 22 12.17 22 13V18" />
    <path d="M7.2 21.2C8.7 22.4 10.3 22.4 11.6 21.2C12.9 22.4 14.5 22.4 16 21.2C17.5 22.4 19.1 22.4 20.4 21.2C21.7 22.4 23.3 22.4 24.8 21.2" />
    <line x1="16" y1="7" x2="16" y2="11.5" />
    <path d="M16 4.2C16.8 5.2 17 6.2 16 7C15 6.2 15.2 5.2 16 4.2Z" />
  </svg>
);

/* 3. Arco di palloncini — Allestimenti */
export const BalloonArchIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="8" cy="22.5" r="3" />
    <circle cx="8.5" cy="15.8" r="2.8" />
    <circle cx="11.5" cy="10.2" r="2.9" />
    <circle cx="16.5" cy="8.2" r="3.2" />
    <circle cx="21.5" cy="10.8" r="2.7" />
    <circle cx="23.8" cy="16.2" r="2.9" />
    <circle cx="24" cy="22.5" r="3" />
    <path d="M11 26.5H21" />
    <path d="M12.5 19.5C14.2 20.8 17.8 20.8 19.5 19.5" strokeDasharray="1.8 2" />
  </svg>
);

/* 4. Bacchetta magica con stelline — Animazione & Tab Esplora */
export const MagicWandStarsIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6.5 25.5C10.5 21.5 14.5 17.5 18.2 13.8" />
    <path d="M21 6.4C21.5 8.2 22.1 9.1 23.8 9.6L25.6 10.1L23.9 11.4C22.9 12.1 22.7 13 23.2 14.6L23.6 15.6L21.9 14.6C21.1 14.1 20.5 14.1 19.7 14.6L18 15.6L18.5 14C18.9 12.7 18.7 12 17.7 11.2L16.3 10.1L18.1 9.6C19.6 9.2 20.3 8.3 21 6.4Z" />
    <path d="M11.5 7.2V9.8M10.2 8.5H12.8" />
    <path d="M25.2 18.2V20.4M24.1 19.3H26.3" />
    <path d="M12.5 21.5C13.8 22.4 15.2 22.4 16.4 21.3" strokeDasharray="1.5 2" />
  </svg>
);

/* 5. Tavolozza colori — Laboratori bimbi */
export const ColorPaletteIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 5.5C9.8 5.5 5 10.1 5 16C5 21.8 9.6 26.5 15.5 26.5C17.4 26.5 18.8 25.4 18.8 23.8C18.8 22.9 18.4 22.2 18.4 21.4C18.4 20.3 19.3 19.6 20.6 19.6H22.8C25.3 19.6 27 17.9 27 15.3C27 9.8 22.1 5.5 16 5.5Z" />
    <circle cx="10.5" cy="14" r="1.4" />
    <circle cx="14.5" cy="10.5" r="1.4" />
    <circle cx="20" cy="11.2" r="1.4" />
    <circle cx="22.2" cy="15.5" r="1.3" />
    <circle cx="12" cy="20" r="1.6" />
  </svg>
);

/* Bottom Nav: Esplora — Mongolfiera stilizzata con festone di bandierine (copia fedele 1ª icona) */
export const HotAirBalloonBuntingIcon: React.FC<IconProps> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="#557A60"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`nav-svg-balloon overflow-visible ${className}`}
    aria-hidden="true"
  >
    {/* Base pallone crema */}
    <path
      d="M24 5.5C15 5.5 9.8 11.4 9.8 18C9.8 24.2 15 28.6 18.4 31.6H29.6C33 28.6 38.2 24.2 38.2 18C38.2 11.4 33 5.5 24 5.5Z"
      fill="#FCF8F2"
    />
    {/* Due spicchi interni pesca terracotta simmetrici */}
    <path
      d="M24 5.5C18.2 6.4 14.3 11.5 14.3 18C14.3 23.6 16.9 28.1 19.6 31.6H21.9C20.2 27.1 19.9 22.8 19.9 18C19.9 11.7 21.5 7.4 24 5.5Z"
      fill="#D4836A"
      fillOpacity="0.54"
      stroke="none"
    />
    <path
      d="M24 5.5C26.5 7.4 28.1 11.7 28.1 18C28.1 22.8 27.8 27.1 26.1 31.6H28.4C31.1 28.1 33.7 23.6 33.7 18C33.7 11.5 29.8 6.4 24 5.5Z"
      fill="#D4836A"
      fillOpacity="0.54"
      stroke="none"
    />
    {/* Contorno e nervature verde salvia */}
    <path d="M24 5.5C15 5.5 9.8 11.4 9.8 18C9.8 24.2 15 28.6 18.4 31.6H29.6C33 28.6 38.2 24.2 38.2 18C38.2 11.4 33 5.5 24 5.5Z" />
    <path d="M24 5.5C20 9.1 19.8 23.2 21.8 31.6" />
    <path d="M24 5.5C28 9.1 28.2 23.2 26.2 31.6" />
    <path d="M24 5.5C16.1 7.4 13.7 13.4 14.2 19.6C14.7 24.8 17.1 28.5 19.7 31.6" />
    <path d="M24 5.5C31.9 7.4 34.3 13.4 33.8 19.6C33.3 24.8 30.9 28.5 28.3 31.6" />
    {/* Festone di bandierine */}
    <path d="M9.8 17.6C16.2 21.4 31.8 21.4 38.2 17.6" />
    <path d="M11.6 18.8L13.6 22.8L15.8 19.8Z" fill="#D4836A" fillOpacity="0.7" />
    <path d="M17.2 20.1L19.1 24L21.2 20.4Z" fill="#FCF8F2" />
    <path d="M22.3 20.5L24 24.3L25.7 20.5Z" fill="#D4836A" fillOpacity="0.7" />
    <path d="M26.8 20.4L28.9 24L30.8 20.1Z" fill="#FCF8F2" />
    <path d="M32.2 19.8L34.4 22.8L36.4 18.8Z" fill="#D4836A" fillOpacity="0.7" />
    {/* Fascia pesca sotto il pallone */}
    <rect x="18" y="31.6" width="12" height="2.8" rx="1.1" fill="#D4836A" fillOpacity="0.58" />
    {/* Corde e cestino crema */}
    <line x1="20.2" y1="34.4" x2="20.2" y2="37.2" />
    <line x1="27.8" y1="34.4" x2="27.8" y2="37.2" />
    <rect x="19" y="37.2" width="10" height="5.4" rx="1.9" fill="#FCF8F2" />
    <path d="M19 39.2H29" />
  </svg>
);

/* Bottom Nav: Moodboard — Singolo post-it arrotondato con scotch sopra, angolo piegato e cuoricino (copia fedele 2ª icona) */
export const FabricSwatchPinIcon: React.FC<IconProps> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="#557A60"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`nav-svg-postit overflow-visible ${className}`}
    aria-hidden="true"
  >
    <g transform="rotate(-4 24 25)">
      {/* Post-it arrotondato crema con angolo in basso a destra piegato */}
      <path
        d="M11 14C11 12.1 12.5 10.6 14.4 10.6H34.6C36.5 10.6 38 12.1 38 14V32.6L32.4 38.2H14.4C12.5 38.2 11 36.7 11 34.8V14Z"
        fill="#FAF4E8"
      />
      {/* Angolo inferiore destro ripiegato */}
      <path
        d="M32.4 38.2V34C32.4 33.2 33 32.6 33.8 32.6H38"
        fill="#D4836A"
        fillOpacity="0.28"
      />
      {/* Pezzetto di nastro adesivo sopra con bordi frastagliati */}
      <path
        d="M21.8 6.5L23.1 7.4L24.5 6.5L25.9 7.4L27.2 6.5L27 14.4L25.7 13.7L24.5 14.4L23.2 13.7L22 14.4Z"
        fill="#EFE6D8"
      />
      {/* Cuoricino pesca terracotta al centro */}
      <path
        d="M24.5 29.8C24.5 29.8 18.6 26.1 18.6 22.5C18.6 20.5 20.2 19 22.1 19C23.25 19 24.05 19.6 24.5 20.45C24.95 19.6 25.75 19 26.9 19C28.8 19 30.4 20.5 30.4 22.5C30.4 26.1 24.5 29.8 24.5 29.8Z"
        fill="#D4836A"
        fillOpacity="0.72"
        className="nav-heart-pulse"
      />
    </g>
  </svg>
);

/* Bottom Nav: Agenda — Calendario da tavolo ad anelli con fascia superiore pesca e spunta al centro (copia fedele 3ª icona) */
export const BoundNotebookRibbonIcon: React.FC<IconProps> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="#557A60"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`nav-svg-calendar overflow-visible ${className}`}
    aria-hidden="true"
  >
    {/* Supporto a cavalletto laterale sinistro (bianco/crema pulito come da immagine) */}
    <path d="M11.8 13.5L6.8 35.4C6.5 36.7 7.3 37.9 8.6 38.2L14.5 39.4" fill="#FCF8F2" />
    <path d="M6.8 35.4L13.5 34.1" />

    {/* Pagine sottostanti che sporgono */}
    <path
      d="M12.2 37.5L15.6 40.1C16.3 40.6 17.3 40.8 18.3 40.6L38.2 37.1C39.3 36.9 40 35.9 39.8 34.7L39.4 32.7"
      fill="#FCF8F2"
    />

    {/* Pagina frontale arricciata in basso a destra */}
    <path
      d="M11.2 13.4C11 12.1 11.9 11 13.2 10.8L32.8 8.8C34.1 8.6 35.3 9.5 35.5 10.8L39.2 30.6C39.6 32.6 38.2 34.2 36.2 34.6L18 38C15.7 38.4 14 37.2 13.6 35L11.2 13.4Z"
      fill="#FCF8F2"
    />
    {/* Fascia superiore pesca terracotta */}
    <path
      d="M11.2 13.4C11 12.1 11.9 11 13.2 10.8L32.8 8.8C34.1 8.6 35.3 9.5 35.5 10.8L36.2 14.8L11.9 17.3L11.2 13.4Z"
      fill="#D4836A"
      fillOpacity="0.6"
    />

    {/* Quattro anelli superiori della spirale */}
    <path d="M14.7 13C14.2 9.5 15.4 7.5 17 7.6C18.5 7.7 19.1 9.5 18.4 11.8" />
    <path d="M20.3 12.4C19.8 8.9 21 6.9 22.6 7C24.1 7.1 24.7 8.9 24 11.2" />
    <path d="M25.8 11.8C25.3 8.3 26.5 6.3 28.1 6.4C29.6 6.5 30.2 8.3 29.5 10.6" />
    <path d="M31.3 11.2C30.8 7.7 32 5.7 33.6 5.8C35.1 5.9 35.7 7.7 35 10" />

    {/* Segno di spunta morbido e pieno al centro */}
    <path
      d="M19.5 25.3C18.8 24.6 18.8 23.4 19.6 22.8C20.3 22.2 21.4 22.3 22 23L24 25.3L29.6 19.3C30.3 18.6 31.4 18.6 32.1 19.2C32.8 19.9 32.8 21 32.1 21.7L25.3 29C24.6 29.7 23.5 29.7 22.8 29L19.5 25.3Z"
      fill="#D4836A"
      fillOpacity="0.78"
      className="nav-check-animate"
    />
  </svg>
);

/* Bottom Nav: Feste Reali — Macchina fotografica tradizionale arrotondata con fascia centrale pesca e due stelline (copia fedele 4ª icona) */
export const PolaroidTwoStarsIcon: React.FC<IconProps> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="#557A60"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`nav-svg-camera overflow-visible ${className}`}
    aria-hidden="true"
  >
    {/* Pulsante di scatto in alto a sinistra */}
    <rect x="9.5" y="13" width="4.4" height="2.4" rx="1" fill="#D4836A" fillOpacity="0.68" />
    {/* Corpo fotocamera tradizionale arrotondata con mirino superiore centrale */}
    <path
      d="M10 15.4H16.2L17.8 11.8C18.2 11 18.8 10.6 19.7 10.6H23.3C24.2 10.6 24.8 11 25.2 11.8L26.8 15.4H33C35.2 15.4 37 17.2 37 19.4V33.6C37 35.8 35.2 37.6 33 37.6H10C7.8 37.6 6 35.8 6 33.6V19.4C6 17.2 7.8 15.4 10 15.4Z"
      fill="#FCF8F2"
    />
    {/* Fascia centrale pesca terracotta */}
    <rect
      x="6.6"
      y="20.6"
      width="29.8"
      height="13.2"
      fill="#D4836A"
      fillOpacity="0.54"
      stroke="none"
    />
    {/* Linee di contorno della fascia centrale */}
    <path d="M6.4 20.6H36.6" />
    <path d="M6.4 33.8H36.6" />
    {/* Dettagli fascia superiore: puntino a sinistra e flash a destra */}
    <circle cx="12.2" cy="18" r="1.2" fill="#D4836A" fillOpacity="0.6" />
    <rect x="29.2" y="16.9" width="4.4" height="2.3" rx="0.8" fill="#D4836A" fillOpacity="0.5" />
    {/* Obiettivo circolare centrale */}
    <circle cx="21.5" cy="27.2" r="7.2" fill="#FCF8F2" />
    <circle cx="21.5" cy="27.2" r="4.5" fill="#FCF8F2" />
    <path d="M18.9 25.4C19.6 24.5 20.8 24.1 22 24.3" strokeOpacity="0.7" strokeWidth="1.4" />
    {/* Due stelline in alto a destra */}
    <path
      d="M39.5 8.5L40.6 11.4L43.5 12.5L40.6 13.6L39.5 16.5L38.4 13.6L35.5 12.5L38.4 11.4L39.5 8.5Z"
      fill="#FCF8F2"
      className="nav-star-twinkle"
    />
    <path
      d="M42.8 16.5L43.5 18.2L45.2 18.9L43.5 19.6L42.8 21.3L42.1 19.6L40.4 18.9L42.1 18.2L42.8 16.5Z"
      fill="#D4836A"
      fillOpacity="0.7"
      className="nav-star-twinkle-delay"
    />
  </svg>
);

/* Bottom Nav: Moodboard — Cuoricino intrecciato con nastro morbido */
export const HeartRibbonIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 25.2C16 25.2 6.8 19.6 6.8 12.8C6.8 9.8 9.1 7.6 11.9 7.6C13.7 7.6 15.2 8.6 16 10.1C16.8 8.6 18.3 7.6 20.1 7.6C22.9 7.6 25.2 9.8 25.2 12.8C25.2 19.6 16 25.2 16 25.2Z" />
    <path d="M5.5 16.5C9.5 14.5 13 17.2 16 15.2C19 13.2 22.5 15.8 26.5 13.8" />
    <path d="M13.5 23.2C12.8 24.8 12.3 26.1 11.8 27" />
    <path d="M18.5 23.2C19.2 24.8 19.7 26.1 20.2 27" />
  </svg>
);

/* Bottom Nav: Agenda — Taccuino con piccolo fiocco */
export const NotebookBowIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="7.5" y="7" width="17" height="19.5" rx="3" />
    <line x1="11.5" y1="7" x2="11.5" y2="26.5" />
    <path d="M14.8 13H21" />
    <path d="M14.8 17H21" />
    <path d="M14.8 21H18.8" />
    <path d="M16 7C16 7 13.8 4 11.8 4.6C10.4 5 11.1 7 13.6 7H16Z" />
    <path d="M16 7C16 7 18.2 4 20.2 4.6C21.6 5 20.9 7 18.4 7H16Z" />
  </svg>
);

/* Bottom Nav: Feste Reali — Macchina fotografica Polaroid con stelline */
export const PolaroidStarsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="6" y="9.2" width="20" height="16.8" rx="3.2" />
    <circle cx="16" cy="16.4" r="3.9" />
    <circle cx="16" cy="16.4" r="1.4" />
    <path d="M10.5 9.2V7.8C10.5 7.25 10.95 6.8 11.5 6.8H14.5C15.05 6.8 15.5 7.25 15.5 7.8V9.2" />
    <path d="M10.5 22.5H21.5" />
    <path d="M25.5 5.4V7.6M24.4 6.5H26.6" />
    <path d="M5.5 5.6V7.2M4.7 6.4H6.3" />
  </svg>
);

/* 6. Villa & Giardino — Location */
export const LocationVillaIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 14L16 6L27 14" />
    <path d="M7.5 12.5V25.5H24.5V12.5" />
    <path d="M13 25.5V19C13 17.34 14.34 16 16 16C17.66 16 19 17.34 19 19V25.5" />
    <path d="M3.5 25.5H28.5" />
    <path d="M10 10.5V8.5H12" />
  </svg>
);

/* Decorative tailoring needle & stitch motif */
export const NeedleThreadIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M19.5 4.5L5.5 18.5" />
    <path d="M17.5 6.5C19 8 20.5 10.5 18.5 13C16.5 15.5 12 14.5 10.5 17C9 19.5 12 21.5 15 20.5" strokeDasharray="2 2" />
    <circle cx="19.5" cy="4.5" r="1" />
  </svg>
);
