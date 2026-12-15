export type CategoryId =
  | 'bomboniere'
  | 'location'
  | 'torte'
  | 'allestimenti'
  | 'animazione'
  | 'laboratori';

export type EventType =
  | 'Nascita'
  | 'Baby Shower'
  | 'Battesimo'
  | '1° Compleanno'
  | 'Compleanno'
  | 'Comunione';

export type ThemeType = 'Bosco' | 'Orsetti' | 'Pastello';

export type DeliveryStatus = 'veloce' | 'su_misura';

export type ActiveTab = 'esplora' | 'moodboard' | 'agenda' | 'feste_reali';

export interface SearchProfile {
  childName: string;
  city: string;
  eventType: EventType | '';
  date: string;
  theme: ThemeType | '';
  deliveryStatus?: DeliveryStatus | '';
}

export interface ArtisanCreation {
  id: string;
  category: CategoryId;
  firstName: string;
  district: string;
  city: string;
  cittaZona?: string;
  title: string;
  description: string;
  imageUrl: string;
  galleryUrls?: string[];
  aspectClass: string;
  deliveryStatus: DeliveryStatus;
  deliveryLabel: string;
  events: EventType[];
  themes: ThemeType[];
  protectedBrandName: string;
  protectedWhatsapp: string;
  protectedInstagram: string;
  fromSupabase?: boolean;
}

export interface RealParty {
  id: string;
  title: string;
  childFirstName: string;
  eventType: EventType;
  district: string;
  theme: ThemeType;
  imageUrl: string;
  story: string;
  categoriesUsed: string[];
  featuredArtisanId: string;
}

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

export interface GuestEntry {
  id: string;
  name: string;
  type: 'adult' | 'child';
}

export interface GuestCounters {
  adults: number;
  children: number;
  entries: GuestEntry[];
}

export interface QuoteRecord {
  artisanId: string;
  sentAt: string;
  message: string;
}
