import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

/**
 * Návody /microsoft/navody/ — struktura z kolekce `navody` (src/content/navody/).
 * Oblast = složka s index.md, článek = další .md v té složce.
 * Koncepty (`draft: true`) jsou vidět jen při vývoji; produkční build je vynechá.
 */

export type Clanek = CollectionEntry<'navody'>;
export interface Oblast {
  uvod: Clanek;
  clanky: Clanek[];
}

/** Koncepty ukazuje vývoj a testovací build (KONCEPTY=1, viz npm run build:staging). */
const ukazatKoncepty = import.meta.env.DEV || process.env.KONCEPTY === '1';
const viditelny = (e: Clanek) => ukazatKoncepty || !e.data.draft;
const podlePoradi = (a: Clanek, b: Clanek) => a.data.poradi - b.data.poradi || a.data.title.localeCompare(b.data.title, 'cs');

export const PREFIX = '/microsoft/navody/';

export function url(e: Clanek | string): string {
  const id = typeof e === 'string' ? e : e.id;
  return id === 'index' ? PREFIX : `${PREFIX}${id}/`;
}

/** Jsou návody zveřejněné? Dokud je úvod koncept, menu a patička na ně neodkazují. */
export async function navodyZverejnene(): Promise<boolean> {
  if (ukazatKoncepty) return true;
  const uvod = await getEntry('navody', 'index');
  return Boolean(uvod && !uvod.data.draft);
}

export async function vsechny(): Promise<Clanek[]> {
  return (await getCollection('navody')).filter(viditelny);
}

/** Úvod návodů + oblasti s články, seřazené podle `poradi`. */
export async function strom(): Promise<{ uvod?: Clanek; oblasti: Oblast[] }> {
  const vse = await vsechny();
  const uvod = vse.find((e) => e.id === 'index');
  const oblasti = vse
    .filter((e) => e.id !== 'index' && !e.id.includes('/'))
    .sort(podlePoradi)
    .map((o) => ({
      uvod: o,
      clanky: vse.filter((e) => e.id.startsWith(`${o.id}/`)).sort(podlePoradi),
    }));
  return { uvod, oblasti };
}

/** Pořadí čtení: úvod → oblast → její články → další oblast … */
export async function poradiCteni(): Promise<Clanek[]> {
  const { uvod, oblasti } = await strom();
  return [...(uvod ? [uvod] : []), ...oblasti.flatMap((o) => [o.uvod, ...o.clanky])];
}

export function oblastClanku(e: Clanek): string | undefined {
  if (e.id === 'index') return undefined;
  return e.id.split('/')[0];
}
