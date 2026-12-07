// /sitemap.xml — obvyklá adresa, kterou zkoušejí vyhledávače i lidé.
// @astrojs/sitemap vytváří sitemap-index.xml + sitemap-N.xml; při jediném dílu je sitemap.xml
// jeho kopií (přímý seznam stránek), při více dílech kopií indexu.
import { copyFileSync, readdirSync } from 'node:fs';

const dily = readdirSync('dist').filter((f) => /^sitemap-\d+\.xml$/.test(f));
const zdroj = dily.length === 1 ? dily[0] : 'sitemap-index.xml';
copyFileSync(`dist/${zdroj}`, 'dist/sitemap.xml');
console.log(`sitemap.xml ← ${zdroj}`);
