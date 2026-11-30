// Proyectos que se muestran en el bento de Inicio (spec §6.2). Orden = orden en pantalla.
export type ProjectTag = 'app' | 'ia' | 'datos' | 'premio';
export type Bilingual = { es: string; en: string };
export type ProjectMedia =
  | { kind: 'video'; src: string; poster: string }
  | { kind: 'image'; src: string; srcset: string }
  | { kind: 'duo'; items: { src: string; poster: string }[] };
export interface Project {
  slug: string;
  name: string;
  line: Bilingual;
  tags: ProjectTag[];
  badge: Bilingual & { tone?: 'flag' | 'gold' };
  size: 'big' | 'wide' | 'normal';
  url?: string;
  links?: { label: string; url: string }[];
  media: ProjectMedia;
  trace?: boolean;
}

const shot = (slug: string): ProjectMedia => ({
  kind: 'image',
  src: `/trabajo/${slug}-800.webp`,
  srcset: `/trabajo/${slug}-800.webp 800w, /trabajo/${slug}-400.webp 400w`,
});
const app = { es: 'App', en: 'App' };

export const PROJECTS: Project[] = [
  {
    slug: 'tiembla', name: 'Tiembla', size: 'big', tags: ['app', 'datos'], trace: true,
    line: { es: 'Réplicas en vivo y dónde ayudar tras el sismo del 9-oct.', en: 'Live aftershocks and where to help after the Oct 9 quake.' },
    badge: { es: 'Iniciativa de ayuda', en: 'Relief initiative', tone: 'flag' },
    url: 'https://tiembla.ciberpty.com',
    media: { kind: 'video', src: '/trabajo/tiembla.mp4', poster: '/trabajo/tiembla.jpg' },
  },
  {
    // ponytail: sin url mientras el demo dé 530; al volver, poner 'https://agentetvn.ciberpty.com'
    slug: 'agentetvn', name: 'AgenteTVN', size: 'wide', tags: ['ia', 'premio'],
    line: { es: 'Copiloto editorial que no inventa fuentes.', en: 'An editorial copilot that never invents sources.' },
    badge: { es: '🥇 hackIAthon 2026', en: '🥇 hackIAthon 2026', tone: 'gold' },
    media: { kind: 'video', src: '/trabajo/agentetvn.mp4', poster: '/trabajo/agentetvn.jpg' },
  },
  {
    slug: 'canal', name: 'Istmo', size: 'normal', tags: ['app'],
    line: { es: 'El Canal en 3D, barcos en vivo.', en: 'The Canal in 3D, ships live.' },
    badge: { es: '3D', en: '3D' }, url: 'https://canal.ciberpty.com', media: shot('canal'),
  },
  {
    slug: 'plenas507', name: 'Plenas507', size: 'normal', tags: ['app'],
    line: { es: 'Música gratis, sin anuncios.', en: 'Free music, no ads.' },
    badge: app, url: 'https://plenas507.ciberpty.com', media: shot('plenas507'),
  },
  {
    slug: 'stickers507', name: 'Stickers507', size: 'normal', tags: ['app'],
    line: { es: 'Stickers con sonido para WhatsApp.', en: 'Stickers with sound for WhatsApp.' },
    badge: app, url: 'https://stickers507.ciberpty.com', media: shot('stickers507'),
  },
  {
    slug: 'rinde', name: 'Rinde', size: 'normal', tags: ['app', 'datos'],
    line: { es: 'Dónde sale más barata tu canasta.', en: 'Where your grocery basket costs less.' },
    badge: app, url: 'https://rinde.ciberpty.com', media: shot('rinde'),
  },
  {
    slug: 'nivel50', name: 'Nivel 50 · CSS', size: 'wide', tags: ['premio', 'datos'],
    line: { es: 'Cupo Cascada y Cuotas Claras, en un día.', en: 'Cupo Cascada and Cuotas Claras, in one day.' },
    badge: { es: '🥇 Gran Premio · 🥉 3.er lugar', en: '🥇 Grand Prize · 🥉 3rd place', tone: 'gold' },
    links: [
      { label: 'Cupo Cascada', url: 'https://cupocascada.ciberpty.com' },
      { label: 'Cuotas Claras', url: 'https://cuotasclaras.ciberpty.com' },
    ],
    media: { kind: 'duo', items: [
      { src: '/trabajo/cupocascada.mp4', poster: '/trabajo/cupocascada.jpg' },
      { src: '/trabajo/cuotasclaras.mp4', poster: '/trabajo/cuotasclaras.jpg' },
    ] },
  },
  {
    slug: 'tunave', name: 'Tu Nave', size: 'normal', tags: ['app'],
    line: { es: 'Cotiza en varios talleres a la vez.', en: 'Quote several auto shops at once.' },
    badge: app, url: 'https://tunave.ciberpty.com', media: shot('tunave'),
  },
  {
    slug: 'surco', name: 'Surco', size: 'normal', tags: ['datos'],
    line: { es: 'Datos de la NASA para tu parcela.', en: 'NASA data for your plot.' },
    badge: { es: 'NASA Space Apps', en: 'NASA Space Apps' }, url: 'https://surco.ciberpty.com', media: shot('surco'),
  },
  {
    slug: 'tiempoabierto', name: 'Tiempo Abierto', size: 'normal', tags: ['datos'],
    line: { es: 'Lluvia, agua y clima de Panamá.', en: 'Rain, water and climate in Panama.' },
    badge: { es: 'Datos', en: 'Data' }, url: 'https://tiempoabierto.ciberpty.com', media: shot('tiempoabierto'),
  },
  {
    slug: 'hastati', name: 'Hasta Ti', size: 'normal', tags: ['ia'],
    line: { es: 'Servicios de la CSS por voz.', en: 'Social Security services, by voice.' },
    badge: { es: 'Voz + IA', en: 'Voice + AI' }, url: 'https://hastati.ciberpty.com', media: shot('hastati'),
  },
];

/** Apps que se pueden abrir hoy: una por url más cada enlace extra (Nivel 50 = 2). Sin red: se cuenta al construir. */
export const openCount = (list: Project[] = PROJECTS): number =>
  list.reduce((n, p) => n + (p.url ? 1 : 0) + (p.links?.length ?? 0), 0);
