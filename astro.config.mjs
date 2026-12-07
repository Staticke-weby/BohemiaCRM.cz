// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkDirective from 'remark-directive';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync } from 'node:fs';

import remarkBohemia from './src/lib/markdown/remark-bohemia.mjs';

// Staging build: NOINDEX=1 npm run build → noindex na všech stránkách, robots Disallow, bez Umami.
const SITE = process.env.SITE_URL ?? 'https://www.bohemiacrm.cz';

// Staré adresy (Google Sites) → nové. Návody mapuje src/data/presmerovani-navody.json.
const PRESMEROVANI = {
  '/bohemia-crm': '/',
  '/crm': '/microsoft/',
  '/crm/bohemia-crm-professional': '/microsoft/crm-professional/',
  '/crm/bohemia-crm-pojišťovací-makléř': '/microsoft/pojistovaci-makler/',
  '/crm/doplňky-crm': '/microsoft/',
  '/proc': '/microsoft/',
  '/proc/funkce': '/microsoft/',
  '/proc/technologie': '/microsoft/',
  '/ceník': '/microsoft/',
  '/služby': '/',
  '/služby/konfigurace-crm': '/microsoft/',
  '/služby/microsoft-365': '/',
  '/služby/nástroje-na-m365': '/',
  '/služby/automatizace-a-ai': '/napojeni/',
  '/služby/migrace-e-mailů-do-microsoft-365': '/',
  '/návody': '/microsoft/navody/',
  '/blog': '/',
  '/blog/blog-2025': '/',
  '/proc/příběhy': '/o-nas/',
  '/služby/nástroje-na-m365/evidence-majetku': '/',
  '/služby/nástroje-na-m365/evidence-problémů': '/',
  '/novinky': '/',
  '/zpracování-osobních-údajů': '/zasady-zpracovani-osobnich-udaju/',
  ...(existsSync('./src/data/presmerovani-navody.json')
    ? JSON.parse(readFileSync('./src/data/presmerovani-navody.json', 'utf8'))
    : {}),
};

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // Všechny adresy s lomítkem na konci.
  trailingSlash: 'always',
  build: { format: 'directory' },

  // Adresy starého webu na Google Sites (do 2026-12) → nové stránky. GitHub Pages neumí přesměrování
  // na serveru, Astro vytvoří stránku s meta refresh. Co tu chybí, dochytá skript v src/pages/404.astro.
  redirects: PRESMEROVANI,

  markdown: {
    // Bloky ``` jsou na webu ASCII diagramy, ne kód — bez zvýrazňování (to jim dávalo tmavé pozadí).
    syntaxHighlight: false,
    // Klasický remark/rehype engine (ne výchozí satteri) — kvůli vlastním direktivám.
    processor: unified({
      remarkPlugins: [remarkDirective, remarkBohemia],
      smartypants: false,
    }),
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      // přesměrovací stránky ze starého webu do sitemapy nepatří
      filter: (page) => !Object.keys(PRESMEROVANI).some((stara) => decodeURI(new URL(page).pathname) === `${stara}/`),
    }),
  ],
});
