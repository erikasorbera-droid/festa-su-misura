import { ArtisanCreation, CategoryId, EventType, RealParty, ThemeType } from '../types';

export const LOGO_IMAGE_URL = '/assets/logo-festa-su-misura-v2.png';

export const DELIVERY_LABEL_FAST = 'Consegna rapida: 7-15 giorni';
export const DELIVERY_LABEL_CUSTOM = 'Su misura: 15-35 giorni';

export const CATEGORY_DEFINITIONS: {
  id: CategoryId;
  title: string;
  subtitle: string;
  circleBg: string;
  iconColor: string;
}[] = [
  {
    id: 'bomboniere',
    title: 'Bomboniere & Coordinati',
    subtitle: 'bomboniere, torte scenografiche, inviti, segnaposti e gadget',
    circleBg: 'bg-[#F7E7E0]',
    iconColor: 'text-[#8C5A4C]',
  },
  {
    id: 'location',
    title: 'Location',
    subtitle: 'giardini privati, casali e spazi raccolti per bimbi',
    circleBg: 'bg-[#EAF0EB]',
    iconColor: 'text-[#4F6D56]',
  },
  {
    id: 'torte',
    title: 'Torte & Sweet Table',
    subtitle: 'torte su misura, biscotti decorati, cupcake e confettate',
    circleBg: 'bg-[#EAF0EB]',
    iconColor: 'text-[#4F6D56]',
  },
  {
    id: 'allestimenti',
    title: 'Allestimenti',
    subtitle: 'archi di palloncini, scenografie a tema e tavola coordinata',
    circleBg: 'bg-[#F5EDE1]',
    iconColor: 'text-[#7C674E]',
  },
  {
    id: 'animazione',
    title: 'Animazione',
    subtitle: 'truccabimbi, bolle di sapone, spettacoli e giochi di gruppo',
    circleBg: 'bg-[#F7E7E0]',
    iconColor: 'text-[#8C5A4C]',
  },
  {
    id: 'laboratori',
    title: 'Laboratori bimbi',
    subtitle: 'pittura, ceramica, pasta di sale e laboratori creativi',
    circleBg: 'bg-[#EAF0EB]',
    iconColor: 'text-[#4F6D56]',
  },
];

export const EVENT_OPTIONS: EventType[] = [
  'Nascita',
  'Baby Shower',
  'Battesimo',
  '1° Compleanno',
  'Compleanno',
  'Comunione',
];

export const THEME_OPTIONS: ThemeType[] = ['Bosco', 'Orsetti', 'Pastello'];

export const INITIAL_ARTISANS: ArtisanCreation[] = [];

export const REAL_PARTIES: RealParty[] = [
  {
    id: 'party-1',
    title: 'Il primo anno di Gregorio in giardino',
    childFirstName: 'Gregorio',
    eventType: '1° Compleanno',
    district: 'Appia Antica, Roma',
    theme: 'Bosco',
    imageUrl: '/src/assets/images/foto_festa_reale_1796490147922.jpg',
    story:
      'Una lunga tavolata sotto gli ulivi romani con lino avorio, tovaglioli salvia legati col rosmarino, vasetti di miele come bomboniere e una torta rustica decorata a mano.',
    categoriesUsed: ['Allestimenti', 'Torte & Sweet Table', 'Bomboniere & Coordinati'],
    featuredArtisanId: 'art-8',
  },
  {
    id: 'party-2',
    title: 'La festa pastello di Luna tra rose e legno',
    childFirstName: 'Luna',
    eventType: 'Compleanno',
    district: 'Parioli, Roma',
    theme: 'Pastello',
    imageUrl: '/src/assets/images/foto_allestimenti_1796490146806.jpg',
    story:
      'Nel cortile di pietra del quartiere Parioli, un fondale ad arco in betulla naturale con bandierine cucite e una cascata morbida di palloncini salvia e cipria.',
    categoriesUsed: ['Allestimenti', 'Torte & Sweet Table'],
    featuredArtisanId: 'art-3',
  },
  {
    id: 'party-3',
    title: 'Il Battesimo di Maya tema Orsetti',
    childFirstName: 'Maya',
    eventType: 'Battesimo',
    district: 'Monteverde, Roma',
    theme: 'Orsetti',
    imageUrl: '/src/assets/images/foto_torte_sweet_table_1796490145365.jpg',
    story:
      'Colori tenui, camomilla di campo, orsetti modellati a mano e scatoline in lino con segnaposti scritti in calligrafia per accogliere nonni e amici.',
    categoriesUsed: ['Torte & Sweet Table', 'Bomboniere & Coordinati'],
    featuredArtisanId: 'art-2',
  },
  {
    id: 'party-4',
    title: 'Pomeriggio di acquerelli e fiabe',
    childFirstName: 'Tommaso',
    eventType: 'Compleanno',
    district: 'Trieste, Roma',
    theme: 'Bosco',
    imageUrl: '/src/assets/images/foto_animazione_lab_1796490147056.jpg',
    story:
      'Tavolini bassi in legno, grembiuli in lino per tutti i piccoli invitati e una tenda di cotone all’ombra per ascoltare storie e dipingere fiori pressati.',
    categoriesUsed: ['Laboratori bimbi', 'Animazione'],
    featuredArtisanId: 'art-4',
  },
];

export const DEFAULT_TODOS = [
  { id: 'todo-1', text: 'Scegliere il tema e i colori della festa', done: true },
  { id: 'todo-2', text: 'Richiedere i preventivi per bomboniere e inviti', done: false },
  { id: 'todo-3', text: 'Confermare gusto e decorazione della torta', done: false },
  { id: 'todo-4', text: 'Prenotare allestimento o laboratorio bimbi', done: false },
  { id: 'todo-5', text: 'Inviare gli inviti definitivi agli ospiti', done: false },
];
