import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const idZCesty = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '').replace(/\/index$/, '');

/**
 * Stránky webu. Adresa = cesta k souboru:
 *   stranky/index.md                  → /   (id "index")
 *   stranky/cenik.md                  → /cenik/
 *   stranky/microsoft/index.md        → /microsoft/
 *   stranky/microsoft/cenik.md        → /microsoft/cenik/
 */
const stranky = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stranky', generateId: idZCesty }),
  schema: z.object({
    /** <title> — včetně „| Bohemia CRM". */
    title: z.string(),
    description: z.string().max(300),
    /** Identifikátor stránky (sticky CTA se nevykreslí na kontaktu apod.). */
    pageId: z.string().optional(),
    /** Klíč šablony e-mailu ze src/data/mailto.json. */
    mailto: z.string().default('generic'),
    noindex: z.boolean().default(false),
    /** Úvodní blok stránky. Bez něj začíná stránka rovnou obsahem. */
    hero: z
      .object({
        nadpis: z.string(),
        stitek: z.string().optional(),
        /** Kulaté „pilulky" pod perexem. */
        stitky: z.array(z.string()).default([]),
        perex: z.string().optional(),
        /** Další odstavce pod perexem (smí obsahovat Markdown a {{…}}). */
        text: z
          .union([z.string(), z.array(z.string())])
          .optional()
          .transform((v) => (v === undefined ? [] : Array.isArray(v) ? v : [v])),
        pozadi: z.enum(['tmave', 'svetle']).default('tmave'),
        /** Vyšší hero s větším odsazením (úvodní stránka). */
        velke: z.boolean().default(false),
        tlacitka: z
          .array(z.object({ text: z.string(), odkaz: z.string(), styl: z.enum(['hlavni', 'vedlejsi']).default('hlavni') }))
          .default([]),
        /** Vykreslí dvojici tlačítek telefon + e-mail (podle `mailto` stránky). */
        kontakt: z.boolean().default(false),
      })
      .optional(),
    /** Závěrečný tmavý blok s telefonem a e-mailem. */
    zaver: z
      .object({
        nadpis: z.string(),
        text: z.string().optional(),
        /** Drobný text pod tlačítky (smí obsahovat Markdown a {{…}}). */
        poznamky: z.array(z.string()).default([]),
      })
      .optional(),
  }),
});

/**
 * Návody pro zákazníky Bohemia CRM na Microsoft Power Apps — /microsoft/navody/…
 *   navody/index.md                        → /microsoft/navody/            (id "index")
 *   navody/crm-professional/index.md       → /microsoft/navody/crm-professional/   (úvod oblasti)
 *   navody/crm-professional/klienti.md     → /microsoft/navody/crm-professional/klienti/
 * Oblasti = složky; pořadí v navigaci řídí `poradi`.
 */
const navody = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/navody', generateId: idZCesty }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(300),
    /** Koncept: vidět jen při vývoji, do produkčního buildu nejde. */
    draft: z.boolean().default(false),
    /** Pořadí v navigaci (oblasti i články v oblasti). */
    poradi: z.number().default(100),
    /** Kratší název do boční navigace. */
    vMenu: z.string().optional(),
  }),
});

export const collections = { stranky, navody };
