import { getCollection, type CollectionEntry } from 'astro:content';

export type Articol = {
  id: string;
  slug: string;
  title: string;
  date: Date;
  updated?: Date;
  categories: string[];
  cover: string;
  excerpt?: string;
  metaTitle?: string;
  path: string; // URL identic cu WordPress: /aaaa/ll/zz/slug/
  entry: CollectionEntry<'produse'> | CollectionEntry<'ateliere'>;
};

const pad = (n: number) => String(n).padStart(2, '0');

/** Permalink WordPress: data (UTC) + slug. */
export function pathArticol(date: Date, slug: string) {
  return `/${date.getUTCFullYear()}/${pad(date.getUTCMonth() + 1)}/${pad(date.getUTCDate())}/${slug}/`;
}

/** Toate articolele (produse + ateliere), sortate desc după dată. */
export async function getArticole(): Promise<Articol[]> {
  const produse = await getCollection('produse');
  const ateliere = await getCollection('ateliere');
  const toate: Articol[] = [
    ...produse.map((e) => ({ ...e.data, id: e.id, slug: e.id, categories: e.data.categories as string[], path: pathArticol(e.data.date, e.id), entry: e })),
    ...ateliere.map((e) => ({ ...e.data, id: e.id, slug: e.id, categories: ['ateliere-private'], path: pathArticol(e.data.date, e.id), entry: e })),
  ];
  return toate.sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const PE_PAGINA = 10; // ca în WordPress

/** Data în formatul afișat de tema originală (engleză): October 6, 2024 */
export const fmtDataEn = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(d);

/** Text simplu din HTML, pentru meta description. */
export function textScurt(html: string, max = 155) {
  const t = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#8217;|&#8216;/g, '’')
    .replace(/&#8230;/g, '…')
    .replace(/&#8211;/g, '–')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
  return t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t;
}
