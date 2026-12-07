# CLAUDE.md

## Účel repozitáře

Web **https://www.bohemiacrm.cz** — značka implementačního týmu ESHOpino s.r.o. (Bohemia CRM).
Nahrazuje starý web na Google Sites (do 2026-12). Technicky i vzhledem vychází z repozitáře
`TwentyCRM.cz_v2` (šablona Payday, MIT — `licenses/`).

## Obsahová pravidla (rozhodnutí uživatele 2026-12-07)

- **Hlavní náplň je Twenty.** bohemiacrm.cz = firma a služby (implementace, přechod dat, napojení,
  provoz a podpora, ceník, tým). Detaily o samotném Twenty (funkce, srovnání, obory, Twenty Sales /
  Twenty Servis) se **nezdvojují** — odkazuje se na sesterský www.twentycrm.cz.
- **Microsoft Power Apps (Bohemia CRM Professional, Pojišťovací makléř)** jen v sekci `/microsoft/`
  pro **stávající zákazníky**: popis řešení a návody (`/microsoft/navody/`).
  **Bez cen, bez SLA a balíčků rozvoje, bez demo ukázek, bez nabídky novým zákazníkům** — „pro víc
  informací nás kontaktujte". V hlavním menu jen nenápadný odkaz „Microsoft".
- **Úplně pryč:** služby Microsoft 365, Nástroje na M365, Automatizace a AI na M365, migrace e-mailů
  do M365, blog, novinky. Staré adresy přesměrovává `astro.config.mjs` (+ záchyt v `src/pages/404.astro`).
- Ceny Twenty jsou **shodné s twentycrm.cz** (`src/data/pricing.json`) — při změně upravit oba weby.
- Nevymýšlet čísla, reference ani tvrzení o Twenty. Fakta o Twenty ověřovat v oficiálních zdrojích
  (twenty.com, docs.twenty.com/cs/, GitHub). Jsme nezávislý partner, ne oficiální zastoupení Twenty.
- Voice: pro jednatele a uživatele, ne pro IT — bez anglického žargonu (viz CLAUDE.md v TwentyCRM.cz_v2,
  sekce „Voice na webu"). Microsoft Power Platform nikdy neshazovat.
- **Odlišení: CRM s AI — „AI pomáhá, vy rozhodujete.“** (rozhodnutí 2026-12-07). Agentská budoucnost CRM
  je hlavní téma webu, ale AI je pomocník, ne náhrada lidí. Fakta o AI v Twenty jen z
  `TwentyCRM.cz_v2/src/data/twenty/funkce.json` (rozlišovat „dnes“ / „připravuje se“).
- **Průvodce CRM** (`/pruvodce-crm/`, `/co-je-crm/`, `/jak-vybrat-crm/`, `/kolik-stoji-crm/`, `/slovnik-crm/`,
  `/caste-otazky/`, `/ai-v-crm/`, `/agentni-crm/`, `/crm-a-chatgpt/`, `/automatizace-crm/`, zavedení = `/jak-pracujeme/`): obecný obsah pro vyhledávání, nezávislý na
  dodavateli. Nekopírovat stránky twentycrm.cz (migrace, srovnání, obory, agentske-crm) — jiné dotazy, jiný text.
- Bez výčtů oficiálních zdrojů Twenty a bez opakovaných odkazů na twentycrm.cz.
- Podpora: Po–Pá 8–16 h (`src/data/team.json`). E-maily na doméně @bohemiacrm.cz.

## Barvy a značka

- Navy z původního webu `#02021e` (tmavé sekce, hero, patička), petrolejová z loga `#0097b2`
  (`--bc-brand`); tlačítka a odkazy tmavší `#007a91` kvůli kontrastu AA. Vše v `src/styles/tokens.css`
  (prefix `--bc-`), gradienty `.soumrak` / `.usvit` v `src/styles/komponenty.css`.
- Logo: `public/brand/logo.png` (na světlé), `logo-svetle.png` (na tmavé), `favicon.png`.
  Zdrojové SVG loga zatím chybí.

## Technika

- **Astro 7 (statický výstup) + Tailwind 4**, obsah v Markdownu, bez formulářů (jen `tel:` a `mailto:`
  se šablonami z `src/data/mailto.json`).
- Stránky: `src/content/stranky/` (cesta = URL; složka `microsoft/` → `/microsoft/…` přes
  `src/pages/microsoft/[slug].astro`). Návody: kolekce `src/content/navody/` (složka = oblast,
  `poradi`, `vMenu`), layout `src/layouts/Navod.astro`, vyhledávání Pagefind (index až po `npm run build`).
- Direktivy a zástupné hodnoty (`:::karty`, `::cenovka`, `::obrazek`, `{{cena.…}}`, `{{mailto.…}}` …):
  přehled v hlavičce `src/lib/markdown/remark-bohemia.mjs`. Emoji v Markdownu se mění na ikony Lucide
  podle `src/lib/ikony.mjs` — neznámé emoji shodí build.
- Kontroly: `node scripts/zkontroluj-md.mjs <soubor>`; po buildu `npm run odkazy` (interní odkazy a kotvy).
- Build vytvoří ke každé stránce i `.md` verzi pro AI asistenty (`scripts/markdown-verze.mjs`, `public/llms.txt`).
- Dev server (`npm run dev`, `.claude/launch.json` → astro-dev :4321) **restartovat po změně**
  `astro.config.mjs`, `src/lib/**`, `src/data/*.json`.
- Obrázek pro sdílení: `node scripts/og-obrazek/vykreslit.mjs` → `public/og-image.jpg`
  (po změně zvednout `?v=` v `src/layouts/Base.astro`).
- Umami: id webu v `UMAMI_ID` v `src/layouts/Base.astro` (měří jen produkční build, staging ne).

## Nasazení

GitHub Pages přes `.github/workflows/deploy.yml` při pushi do `main`. **Zatím náhled** (noindex)
v podsložce github.io (`build:staging` + `scripts/docasna-adresa.mjs /BohemiaCRM.cz`). Po přepnutí
domény (GitHub Pages custom domain `www.bohemiacrm.cz`, DNS Cloudflare) workflow změnit na `npm run build`.
