// HTML bloky, které se vkládají do Markdownu direktivami (viz remark-bohemia.mjs)
// a zároveň je používají Astro šablony. Jeden zdroj = stejný vzhled všude.
import { marked } from 'marked';
import { KONTAKT, mailtoOdkaz, telOdkaz, escapeHtml as e, team, reference, pricing, formatCena } from './site.mjs';
import { odznakLucide } from './ikony.mjs';

const ikonaTelefon =
  '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
const ikonaMail =
  '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>';

/** Šipka do tlačítka „pilulka se šipkou" (Payday, ikona Lucide arrow-right, ISC). */
export const sipka =
  '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

/** Dvojice tlačítek telefon (se šipkou) + e-mail. */
export function ctaTlacitka({ mailto = 'generic', velikost = '', tmave = false } = {}) {
  const lg = velikost === 'lg' ? ' btn-lg' : '';
  return `<div class="cta-tlacitka${tmave ? ' cta-tlacitka--tmave' : ''}">
  <a href="${telOdkaz()}" class="btn btn-primary btn-sipka${lg} tnum">${KONTAKT.telefonZobrazeni}<span class="btn-sipka__ikona">${ikonaTelefon}</span></a>
  <a href="${e(mailtoOdkaz(mailto))}" class="btn btn-secondary${lg}">${ikonaMail}${KONTAKT.email}</a>
</div>`;
}

/** Seznam s fajfkami (typicky položky z pricing.json). */
export function seznamFajfek(polozky) {
  return `<ul class="fajfky">${polozky.map((p) => `<li>${odznakLucide('check')}<span>${e(p)}</span></li>`).join('')}</ul>`;
}

/** Tým z team.json (/kontakt/, /o-nas/). */
export function tym() {
  return `<div class="karty-blok"><div class="mrizka mrizka--3 reveal">${team.members
    .map(
      (m) => `<div class="karta tym">
  ${m.photo ? `<img class="tym__foto" src="${e(m.photo)}" alt="${e(m.name)}" width="400" height="400" loading="lazy" decoding="async" />` : `<span class="tym__inicialy" aria-hidden="true">${e(m.initials)}</span>`}
  <h3>${e(m.name)}</h3>
  <p class="drobny">${e(m.title)}${m.role ? `, ${e(m.role)}` : ''}</p>
  <p class="tym__citat">„${e(m.tagline)}"</p>
  <p class="tym__kontakt">${m.phone ? `<a href="tel:${e(m.phone_e164)}" class="tnum">📞 ${e(m.phone)}</a>` : ''}
  ${m.email ? `<a href="mailto:${e(m.email)}">📧 ${e(m.email)}</a>` : ''}</p>
</div>`,
    )
    .join('\n')}</div></div>`;
}

/**
 * SLA balíčky jako cenové karty (pricing.json → sla_packages, hourly_rate).
 * U každého: cena, kredit, kolik hodin práce za něj zhruba je, bonus a efektivní sazba za hodinu.
 * Balíček s nejvyšším bonusem dostane výraznější rámeček.
 */
export function slaBalicky() {
  const sazba = pricing.hourly_rate.price;
  const baliky = pricing.sla_packages;
  const maxBonus = Math.max(...baliky.map((b) => b.bonus_pct));
  const cislo = (n) => String(Math.round(n * 10) / 10).replace('.', ',');
  const hodiny = (h) => `${cislo(h)} ${Number.isInteger(h) && h >= 5 ? 'hodin' : 'hodiny'}`;
  const karty = baliky
    .map((b) => {
      const h = b.credit / sazba;
      const efektivne = Math.round(b.price / h);
      const nejvyssi = b.bonus_pct === maxBonus && maxBonus > 0;
      return `<article class="sla-karta${nejvyssi ? ' sla-karta--zvyraznena' : ''}">
<p class="sla-karta__nazev">SLA ${e(b.name)}${nejvyssi ? ' <span class="sla-karta__stitek">nejvyšší bonus</span>' : ''}</p>
<p class="sla-karta__cena tnum">${formatCena(b.price)}</p>
<p class="sla-karta__pozn">jednorázově, bez DPH</p>
<ul class="sla-karta__body">
<li><strong class="tnum">${formatCena(b.credit)}</strong> kreditu — zhruba ${hodiny(h)} práce</li>
<li>${b.bonus_pct ? `bonus <strong>+${b.bonus_pct} %</strong>, ušetříte ${formatCena(b.savings)}` : 'bez bonusu'}</li>
<li>vychází na <strong class="tnum">${formatCena(efektivne)}</strong> za hodinu</li>
</ul>
</article>`;
    })
    .join('\n');
  return `<div class="sla-balicky reveal not-prose not-content">${karty}</div>`;
}

/** Reference: logo pás + citáty klientů (src/data/reference.json). */
export function referenceBlok({ citaty = true } = {}) {
  const loga = reference.loga
    .map((l) => {
      // vyšší (čtvercovější) loga zvětšit, aby opticky nepůsobila menší než široká
      const vyska = (2.5 * Math.min(1.6, Math.max(1, Math.sqrt(3 / (l.sirka / l.vyska))))).toFixed(2);
      return `<li><img src="${e(l.soubor)}" alt="${e(l.nazev)}" width="${l.sirka}" height="${l.vyska}" style="height:${vyska}rem" loading="lazy" decoding="async" /></li>`;
    })
    .join('');
  const cit = citaty
    ? reference.citaty
        .map((c) => `<figure class="citat"><blockquote><p>„${e(c.text)}“</p></blockquote><figcaption><strong>${e(c.autor)}</strong> · ${e(c.firma)}</figcaption></figure>`)
        .join('')
    : '';
  return `<div class="reference reveal not-prose not-content"><ul class="reference__loga" aria-label="Firmy, kterým jsme dodali CRM">${loga}</ul>${cit}</div>`;
}
