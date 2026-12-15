import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { ArtisanCreation, CategoryId, DeliveryStatus } from '../types';
import {
  CATEGORY_DEFINITIONS,
  DELIVERY_LABEL_CUSTOM,
  DELIVERY_LABEL_FAST,
} from '../data/artisans';

const SUPABASE_URL = 'https://qechshheiojiapoeztsl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_Uvg_mf2R-zSe1LrWxVJJ3Q_fY_hciL-';

export const ARTISANS_TABLE = 'artigiane';

export const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: false,
  },
});

const SAFE_IMAGE_DATA_URL_RE = /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i;

function isSafeDisplayUrl(url: string): boolean {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (SAFE_IMAGE_DATA_URL_RE.test(trimmed)) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function normalizeCategoryId(rawCategory: unknown): CategoryId {
  if (typeof rawCategory !== 'string') return 'bomboniere';
  const val = rawCategory.trim().toLowerCase();

  const exactId = CATEGORY_DEFINITIONS.find((c) => c.id === val);
  if (exactId) return exactId.id;

  if (val.includes('bombonier') || val.includes('coordinat')) return 'bomboniere';
  if (val.includes('location') || val.includes('spaz') || val.includes('giardin')) return 'location';
  if (val.includes('tort') || val.includes('sweet')) return 'torte';
  if (val.includes('allestiment') || val.includes('palloncin')) return 'allestimenti';
  if (val.includes('animazion') || val.includes('spettacol')) return 'animazione';
  if (val.includes('laborator')) return 'laboratori';

  return 'bomboniere';
}

function normalizeDeliveryStatus(rawDelivery: unknown): DeliveryStatus {
  if (typeof rawDelivery !== 'string') return 'su_misura';
  const val = rawDelivery.trim().toLowerCase();
  if (val === 'veloce' || val.includes('rapida') || val.includes('7-15')) {
    return 'veloce';
  }
  return 'su_misura';
}

function parsePhotoUrls(rawPhotos: unknown): string[] {
  let list: unknown[] = [];
  if (Array.isArray(rawPhotos)) {
    list = rawPhotos;
  } else if (typeof rawPhotos === 'string') {
    const trimmed = rawPhotos.trim();
    if (trimmed.startsWith('[')) {
      try {
        const parsed: unknown = JSON.parse(trimmed);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
    } else if (trimmed.length > 0) {
      list = [trimmed];
    }
  }

  return list
    .filter((item): item is string => typeof item === 'string' && isSafeDisplayUrl(item))
    .map((u) => u.trim());
}

function parseCityAndDistrict(cittaZona: string): { city: string; district: string } {
  const clean = cittaZona.trim();
  if (!clean) return { city: 'Roma', district: '' };
  if (clean.toLowerCase().includes('tutta italia')) {
    return { city: 'Tutta Italia', district: clean };
  }
  const parts = clean.split(',').map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { district: parts[0], city: parts.slice(1).join(', ') };
  }
  return { district: clean, city: clean };
}

interface PublicArtisanRow {
  id: string | number;
  nome_battesimo: string | null;
  citta_zona: string | null;
  categoria: string | null;
  tempi_consegna: string | null;
  descrizione: string | null;
  foto_urls: unknown;
}

export async function fetchApprovedArtisans(): Promise<ArtisanCreation[]> {
  // Protezione anti-fuga: selezioniamo SOLO i campi pubblici e mai brand_instagram o contatto_privato
  const { data, error } = await supabase
    .from(ARTISANS_TABLE)
    .select('id, nome_battesimo, citta_zona, categoria, tempi_consegna, descrizione, foto_urls')
    .eq('approvata', true);

  if (error || !Array.isArray(data)) {
    return [];
  }

  const aspectVariants = ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-square'];

  return (data as PublicArtisanRow[]).map((row, idx) => {
    const category = normalizeCategoryId(row.categoria);
    const deliveryStatus = normalizeDeliveryStatus(row.tempi_consegna);
    const fotoUrls = parsePhotoUrls(row.foto_urls);
    const cittaZona = (row.citta_zona || '').trim() || 'Roma';
    const { city, district } = parseCityAndDistrict(cittaZona);
    const firstName = (row.nome_battesimo || '').trim() || 'Artigiana';
    const description = (row.descrizione || '').trim();

    return {
      id: `sb-${String(row.id)}`,
      category,
      firstName,
      district: district || cittaZona,
      city,
      cittaZona,
      title: '',
      description,
      imageUrl: fotoUrls[0] || '',
      galleryUrls: fotoUrls,
      aspectClass: aspectVariants[idx % aspectVariants.length],
      deliveryStatus,
      deliveryLabel:
        deliveryStatus === 'veloce' ? DELIVERY_LABEL_FAST : DELIVERY_LABEL_CUSTOM,
      events: ['Nascita', 'Baby Shower', 'Battesimo', '1° Compleanno', 'Compleanno', 'Comunione'],
      themes: ['Bosco', 'Orsetti', 'Pastello'],
      protectedBrandName: '',
      protectedWhatsapp: '',
      protectedInstagram: '',
      fromSupabase: true,
    };
  });
}

export async function unlockArtisanContactFromSupabase(
  artisanId: string
): Promise<string | null> {
  if (!artisanId.startsWith('sb-')) return null;
  const rawId = artisanId.slice(3);
  if (!rawId) return null;

  const { data, error } = await supabase
    .from(ARTISANS_TABLE)
    .select('contatto_privato')
    .eq('id', rawId)
    .eq('approvata', true)
    .maybeSingle();

  if (error || !data || typeof data.contatto_privato !== 'string') {
    return null;
  }

  return data.contatto_privato.trim() || null;
}

export interface SubmitArtisanApplicationInput {
  nomeBattesimo: string;
  brandInstagram: string;
  contattoPrivato: string;
  cittaZona: string;
  categoria: string;
  tempiConsegna: string;
  descrizione: string;
  fotoUrls: string[];
}

export async function submitArtisanApplication(
  input: SubmitArtisanApplicationInput
): Promise<void> {
  const safePhotoDataUrls = input.fotoUrls.filter((u) => isSafeDisplayUrl(u));

  const { error } = await supabase.from(ARTISANS_TABLE).insert({
    nome_battesimo: input.nomeBattesimo,
    brand_instagram: input.brandInstagram,
    contatto_privato: input.contattoPrivato,
    citta_zona: input.cittaZona,
    categoria: input.categoria,
    tempi_consegna: input.tempiConsegna,
    descrizione: input.descrizione,
    foto_urls: safePhotoDataUrls,
    approvata: false,
  });

  if (error) {
    throw new Error(`Errore nel salvataggio della candidatura: ${error.message}`);
  }
}
