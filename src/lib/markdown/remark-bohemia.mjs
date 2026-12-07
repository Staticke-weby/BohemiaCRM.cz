// Remark plugin: direktivy a zástupné hodnoty pro obsah v Markdownu.
// Tahle hlavička je kompletní přehled syntaxe — při přidání direktivy ji aktualizujte.
//
// Bloky s obsahem (:::)
//   :::sekce{pozadi="svetle|tmave|usvit"}   celá šíře stránky, vlastní pozadí (usvit = světlý gradient Payday)
//   :::karty{sloupce="1|2|3|4"}       každý ### nadpis uvnitř začíná novou kartu
//   :::sloupce{sloupce="2|3"}         jako karty, ale bez rámečku
//   :::zvyrazneni                     podbarvený blok
//   :::poznamka[Nadpis]{ton="info|varovani|uspech"}   podbarvený blok se štítkem a ikonou tónu
//   :::otazky                         časté otázky v článku: ### Otázka + odpověď (rozbalovací, FAQPage)
//   :::pripadova-studie{ikona="🏢" nazev="…" podtitul="…"}
//        #### Před / #### Co jsme nastavili / #### Po  (tři sloupce) + > citát
//
// Samostatné bloky (::)
//   ::cta{mailto="implementace" velikost="lg"}
//   ::obrazek{src="/microsoft/img/x.webp" alt="…" popis="…"}   snímek obrazovky s rámečkem
//   ::seznam{data="implementation.includes"}        položky z pricing.json
//   ::cenovka{klic="retainer_selfhost" pozn="/měs bez DPH"}   velká cena z pricing.json
//   ::stitek[Adaptační program]                      malý modrý nadpisek nad blokem
//   ::reference{bezcitatu}                         loga klientů + citáty (reference.json)
//   ::tym                                            karty týmu (team.json)
//   ::sla-balicky                                    SLA balíčky jako cenové karty (pricing.json → sla_packages)
//   ::video{youtube="ILmFLiFd16A" nazev="…"}         video z YouTube (youtube-nocookie)
//   ::videonavod{url="https://…" nazev="…" stitek="Videonávod"}   odkaz na video s tlačítkem play (nové okno)
//
// Nadpisy
//   ## Nadpis {#kotva}                               vlastní id nadpisu pro odkazy /stranka/#kotva
//
// Hodnoty v textu
//   {{cena.implementation}}            → 34 990 Kč   (pricing.json → .price)
//   {{cena.retainer_selfhost|mesicne}} → 4 990 Kč/měs
//   {{data.microsoft.licence_m365}} → hodnota z pricing.json
//   {{kontakt.telefon}} / {{kontakt.email}}  (bez dvojtečky — :slovo je syntaxe direktiv)
//   [Zavolejte]({{kontakt.tel}})            → tel: odkaz
//   [Napište]({{mailto.otazka}})            → mailto: s předvyplněným předmětem a textem (mailto.json)
//
// remark-directive (syntaxe) je v astro.config.mjs před tímto pluginem.
// Text „:slovo" uprostřed věty by se četl jako direktiva — neznámé textové direktivy
// proto vracíme zpátky na obyčejný text.

import { visit, SKIP } from 'unist-util-visit';
import { toString } from 'mdast-util-to-string';
import { slug } from 'github-slugger';
import { zPricing, dosadHodnoty, escapeHtml } from '../site.mjs';
import { EMOJI_RE, odznak, nahradEmojiVHtml, stitekPoznamky, svgIkony } from '../ikony.mjs';
import { ctaTlacitka, seznamFajfek, tym, slaBalicky, referenceBlok } from '../komponenty.mjs';

function chyba(file, node, zprava) {
  const kde = `${file?.path ?? '?'}:${node.position?.start?.line ?? '?'}`;
  throw new Error(`[obsah] ${kde} — ${zprava}`);
}

const html = (value) => ({ type: 'html', value });

/**
 * Číslo kroku v řádku před nadpisem („1 Nadpis"), ne nad ním (rozhodnutí uživatele 2026-11-13).
 * Kotva nadpisu zůstává podle textu bez čísla — jako před změnou.
 */
function cisloPredNadpis(nadpis, cislo) {
  const props = { ...(nadpis.data?.hProperties ?? {}) };
  props.id ??= slug(toString(nadpis));
  nadpis.data = { ...nadpis.data, hProperties: props };
  nadpis.children.unshift(
    { type: 'cisloNadpisu', data: { hName: 'span', hProperties: { className: ['cislo-nadpisu'] } }, children: [{ type: 'text', value: cislo }] },
    { type: 'text', value: ' ' },
  );
}

/** mdast uzel, který se vykreslí jako <tag class="…"> s danými potomky. */
function obal(tag, className, children, props = {}) {
  return { type: 'paragraph', data: { hName: tag, hProperties: { className, ...props } }, children };
}

/** Rozdělí potomky podle ### nadpisů na skupiny (úvod před prvním nadpisem zůstane zvlášť). */
function rozdelPodleH3(children) {
  const uvod = [];
  const skupiny = [];
  for (const ch of children) {
    if (ch.type === 'heading' && ch.depth === 3) skupiny.push([ch]);
    else if (skupiny.length) skupiny.at(-1).push(ch);
    else uvod.push(ch);
  }
  return { uvod, skupiny };
}

function dosad(text, file, node) {
  try {
    return dosadHodnoty(text);
  } catch (err) {
    return chyba(file, node, err.message);
  }
}

export default function remarkBohemia() {
  return (tree, file) => {
    // otázky ze všech bloků :::otazky na stránce → jeden FAQPage na konci (Google chce jeden na stránku)
    const faq = [];
    // 1) Zástupné hodnoty v textu i v odkazech
    visit(tree, 'link', (node) => {
      node.url = dosad(node.url, file, node);
    });
    visit(tree, 'text', (node) => {
      node.value = dosad(node.value, file, node);
    });

    // 2) Nadpisy sekcí se při scrollu jednou vynoří (Payday)
    //    + vlastní kotva: „## Nadpis {#princip}" → id="princip" (odkazy /co-umi/#princip)
    visit(tree, 'heading', (node) => {
      const props = { ...(node.data?.hProperties ?? {}) };
      if (node.depth === 2) props.className = ['reveal'];
      const posledni = node.children.at(-1);
      const kotva = posledni?.type === 'text' && posledni.value.match(/\s*\{#([\w-]+)\}\s*$/);
      if (kotva) {
        posledni.value = posledni.value.slice(0, kotva.index);
        props.id = kotva[1];
      }
      node.data = { ...node.data, hProperties: props };
    });

    // 3) Direktivy
    visit(tree, (node, index, parent) => {
      if (!parent || index === undefined) return;
      const a = node.attributes ?? {};

      if (node.type === 'containerDirective') {
        switch (node.name) {
          case 'sekce': {
            const pozadi = a.pozadi ?? 'svetle';
            if (!['svetle', 'tmave', 'usvit', 'bile'].includes(pozadi)) chyba(file, node, `:::sekce pozadi="${pozadi}" — povoleno svetle | tmave | usvit | bile`);
            node.data = { hName: 'section', hProperties: { className: ['sekce', `sekce--${pozadi}`] } };
            node.children = [obal('div', ['sekce__vnitrek'], node.children)];
            return;
          }
          case 'karty':
          case 'sloupce': {
            const sloupce = Number(a.sloupce ?? 3);
            const { uvod, skupiny } = rozdelPodleH3(node.children);
            if (!skupiny.length) chyba(file, node, `:::${node.name} — uvnitř chybí ### nadpisy, podle kterých se dělí na ${node.name}`);
            const trida = node.name === 'karty' ? 'karta' : 'sloupec';
            // ### 01 + #### Nadpis → jeden nadpis „01 Nadpis" (číslo před nadpisem, ne nad ním — 2026-11-13)
            for (const s of skupiny) {
              const [h3, h4] = s;
              const cislo = h3.children.length === 1 && h3.children[0].type === 'text' && h3.children[0].value.trim().match(/^\d{1,2}\.?$/);
              if (cislo && h4?.type === 'heading' && h4.depth === 4) {
                cisloPredNadpis(h4, cislo[0]);
                s.shift();
              } else if (cislo) {
                // ### 12 + popis → statistika: velké číslo, pod ním popis
                h3.data = { ...h3.data, hProperties: { ...(h3.data?.hProperties ?? {}), className: ['karta__cislo', 'tnum'] } };
              }
            }
            node.data = { hName: 'div', hProperties: { className: [`${node.name}-blok`] } };
            node.children = [
              ...uvod,
              obal('div', ['mrizka', `mrizka--${sloupce}`, 'reveal'], skupiny.map((s) => obal('div', [trida], s))),
            ];
            return;
          }
          case 'poznamka': {
            const prvni = node.children[0];
            let stitek = 'Poznámka';
            if (prvni?.data?.directiveLabel) {
              stitek = prvni.children.map((c) => c.value ?? '').join('');
              node.children = node.children.slice(1);
            }
            const ton = a.ton ?? 'info';
            if (!['info', 'varovani', 'uspech'].includes(ton)) chyba(file, node, `:::poznamka ton="${ton}" — povoleno info | varovani | uspech`);
            node.data = { hName: 'aside', hProperties: { className: ['poznamka', `poznamka--${ton}`] } };
            let hlavicka;
            try {
              hlavicka = stitekPoznamky(stitek, ton);
            } catch (err) {
              chyba(file, node, err.message);
            }
            node.children = [html(hlavicka), ...node.children];
            return;
          }
          case 'pripadova-studie': {
            // #### Před / #### Co jsme nastavili / #### Po → tři sloupce; > citát pod nimi
            const citat = node.children.filter((c) => c.type === 'blockquote');
            const zbytek = node.children.filter((c) => c.type !== 'blockquote');
            const sloupce = [];
            for (const ch of zbytek) {
              if (ch.type === 'heading' && ch.depth === 4) sloupce.push([ch]);
              else if (sloupce.length) sloupce.at(-1).push(ch);
            }
            if (sloupce.length !== 3) chyba(file, node, ':::pripadova-studie čeká tři části: #### Před, #### Co jsme nastavili, #### Po');
            const hlavicka = html(
              `<header class="studie__hlavicka">${a.ikona ? ikonaNeboChyba(a.ikona, 'velka', file, node) : ''}<div><p class="stitek stitek--sedy">Případová studie</p><h3>${escapeHtml(a.nazev ?? '')}</h3><p class="drobny">${escapeHtml(a.podtitul ?? '')}</p></div></header>`,
            );
            node.data = { hName: 'article', hProperties: { className: ['studie', 'reveal'] } };
            node.children = [hlavicka, obal('div', ['studie__sloupce'], sloupce.map((s) => obal('div', ['studie__sloupec'], s))), ...citat];
            return;
          }
          case 'zvyrazneni':
            node.data = { hName: 'div', hProperties: { className: ['zvyrazneni'] } };
            return;
          case 'otazky': {
            // Časté otázky přímo v článku: ### Otázka + odpověď (Markdown). Vykreslí se jako ::faq
            // včetně strukturovaných dat FAQPage.
            const { uvod, skupiny } = rozdelPodleH3(node.children);
            if (!skupiny.length || uvod.length) chyba(file, node, ':::otazky — uvnitř patří jen ### otázky a pod nimi odpovědi');
            const polozky = skupiny.map(([nadpis, ...odpoved]) => {
              if (!odpoved.length) chyba(file, node, `:::otazky — otázka „${toString(nadpis)}" nemá odpověď`);
              return { otazka: toString(nadpis), odpoved };
            });
            faq.push(
              ...polozky.map((p) => ({
                '@type': 'Question',
                name: p.otazka,
                acceptedAnswer: { '@type': 'Answer', text: p.odpoved.map((n) => toString(n)).join('\n\n') },
              })),
            );
            node.data = { hName: 'div', hProperties: { className: ['faq', 'not-prose', 'not-content'] } };
            node.children = polozky.map((p) =>
              obal('details', ['faq__polozka'], [obal('summary', [], [{ type: 'text', value: p.otazka }]), obal('div', ['faq__odpoved'], p.odpoved)]),
            );
            return;
          }
          default:
            return chyba(file, node, `neznámý blok :::${node.name}`);
        }
      }

      if (node.type === 'textDirective') {
        // není naše — vrátit jako text (např. „Cena:Kč")
        const label = node.children?.length ? '[' + node.children.map((c) => c.value ?? '').join('') + ']' : '';
        parent.children[index] = { type: 'text', value: ':' + node.name + label };
        return SKIP;
      }

      if (node.type === 'leafDirective') {
        let vystup;
        switch (node.name) {
          case 'cta':
            vystup = ctaTlacitka({ mailto: a.mailto, velikost: a.velikost, tmave: a.tmave !== undefined });
            break;
          case 'cenovka': {
            if (!a.klic) chyba(file, node, '::cenovka potřebuje klic="…" z pricing.json');
            const castka = dosad(`{{cena.${a.klic}}}`, file, node);
            vystup = `<p class="cenovka"><span class="cenovka__castka tnum">${castka}</span>${a.pozn ? ` <span class="cenovka__pozn">${escapeHtml(a.pozn)}</span>` : ''}</p>`;
            break;
          }
          case 'stitek': {
            const text = node.children?.map((c) => c.value ?? '').join('') || a.text;
            if (!text) chyba(file, node, '::stitek[Text štítku] — chybí text v hranatých závorkách');
            // ::stitek[1] + ### Otázka → číslo v řádku před nadpisem, ne nad ním (2026-11-13)
            const dalsi = parent.children[index + 1];
            if (/^\d{1,2}\.?$/.test(text.trim()) && dalsi?.type === 'heading') {
              cisloPredNadpis(dalsi, text.trim());
              parent.children.splice(index, 1);
              return [SKIP, index];
            }
            vystup = `<p class="stitek">${escapeHtml(dosad(text, file, node))}</p>`;
            break;
          }
          case 'seznam': {
            const polozky = zPricing(a.data ?? '');
            if (!Array.isArray(polozky)) chyba(file, node, `::seznam data="${a.data}" není seznam`);
            vystup = seznamFajfek(polozky);
            break;
          }
          case 'tym':
            vystup = tym();
            break;
          case 'reference':
            vystup = referenceBlok({ citaty: a.bezcitatu === undefined });
            break;
          case 'sla-balicky':
            vystup = slaBalicky();
            break;
          case 'obrazek': {
            // snímek obrazovky ze starého webu (public/microsoft/img/…)
            if (!a.src || !a.alt) chyba(file, node, '::obrazek potřebuje src="…" a alt="…"');
            const popis = a.popis ? `<figcaption>${escapeHtml(a.popis)}</figcaption>` : '';
            vystup = `<figure class="obrazek reveal"><img src="${escapeHtml(a.src)}" alt="${escapeHtml(a.alt)}" loading="lazy" decoding="async" />${popis}</figure>`;
            break;
          }
          case 'video': {
            // YouTube přes youtube-nocookie (bez cookies), načítá se až při scrollu
            if (!/^[\w-]{6,20}$/.test(a.youtube ?? '')) chyba(file, node, '::video potřebuje youtube="ID videa"');
            const nazev = escapeHtml(a.nazev ?? 'Video');
            vystup = `<div class="video reveal"><iframe src="https://www.youtube-nocookie.com/embed/${a.youtube}?rel=0" title="${nazev}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
            break;
          }
          case 'videonavod': {
            // odkaz na video (Canva, Google Vids) s výrazným tlačítkem play; video se otevře v novém okně
            if (!/^https:\/\//.test(a.url ?? '')) chyba(file, node, '::videonavod potřebuje url="https://…"');
            const stitek = escapeHtml(a.stitek ?? 'Videonávod');
            const nazev = escapeHtml(a.nazev ?? 'Přehrát video');
            vystup = `<p class="videonavod reveal"><a class="videonavod__odkaz" href="${escapeHtml(a.url)}" target="_blank" rel="noopener"><span class="videonavod__tlacitko" aria-hidden="true">${svgIkony('play')}</span><span class="videonavod__text"><span class="videonavod__stitek">${stitek} · otevře se v novém okně</span><span class="videonavod__nazev">${nazev}</span></span></a></p>`;
            break;
          }
          default:
            return chyba(file, node, `neznámý blok ::${node.name}`);
        }
        parent.children[index] = html(vystup);
        return SKIP;
      }
    });

    // 4) Tabulky do obalu .tabulka — na úzké obrazovce se posouvá obal, tabulka sama vyplní šířku
    visit(tree, 'table', (node, index, parent) => {
      if (!parent || index === undefined) return;
      parent.children[index] = obal('div', ['tabulka'], [node]);
      return [SKIP, index + 1];
    });

    // 5) Emoji → ikony Lucide ve stylu Payday (tabulka v src/lib/ikony.mjs)
    nahradEmoji(tree, file);

    // 6) Jeden FAQPage za celou stránku
    if (faq.length) {
      const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq };
      tree.children.push(html(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`));
    }
  };
}

function ikonaNeboChyba(emoji, velikost, file, node) {
  try {
    return odznak(emoji, velikost);
  } catch (err) {
    return chyba(file, node, err.message);
  }
}

const EMOJI_JEDEN = new RegExp(EMOJI_RE.source, 'u');

function nahradEmoji(tree, file) {
  // a) Nadpis začínající emoji: má-li text → malý odznak v řádku před textem nadpisu;
  //    nadpis jen z emoji (karta bez nadpisu) → velký odznak místo nadpisu.
  visit(tree, 'heading', (node, index, parent) => {
    const prvni = node.children[0];
    if (!parent || prvni?.type !== 'text') return;
    const m = prvni.value.match(new RegExp(`^\\s*(${EMOJI_RE.source})\\s*`, 'u'));
    if (!m) return;
    prvni.value = prvni.value.slice(m[0].length);
    const zbyvaText = node.children.some((c) => (c.type === 'text' ? c.value.trim() : true));
    if (zbyvaText) {
      node.children.unshift(html(ikonaNeboChyba(m[1], 'stredni', file, node)));
      return;
    }
    const ikona = html(ikonaNeboChyba(m[1], 'velka', file, node));
    // Karta bez nadpisu začíná tučnou větou → ta stojí vedle ikony jako název, zbytek odstavce pod ní
    // (ikona vedle názvu, ne nad ním — rozhodnutí uživatele 2026-11-13).
    const dalsi = parent.children[index + 1];
    if (dalsi?.type === 'paragraph' && dalsi.children[0]?.type === 'strong') {
      const [tucne, ...zbytek] = dalsi.children;
      if (zbytek[0]?.type === 'text') zbytek[0] = { ...zbytek[0], value: zbytek[0].value.replace(/^\s+/, '') };
      if (zbytek[0]?.type === 'text' && !zbytek[0].value) zbytek.shift();
      const nazev = obal('div', ['karta__nazev', 'karta__nazev--uvod'], [ikona, obal('p', [], [tucne])]);
      const nove = zbytek.length ? [nazev, { ...dalsi, children: zbytek }] : [nazev];
      parent.children.splice(index, 2, ...nove);
      return [SKIP, index + nove.length];
    }
    parent.children[index] = ikona;
    return [SKIP, index + 1];
  });

  // b) Emoji v běžném textu (odrážky, tabulky, odstavce) → malý odznak
  visit(tree, 'text', (node, index, parent) => {
    if (!parent || index === undefined || !EMOJI_JEDEN.test(node.value)) return;
    const casti = [];
    let posledni = 0;
    // samotná ikona v buňce tabulky (✓, ✗) — bez mezery za sebou, ať sedí podle zarovnání sloupce
    const sama = parent.type === 'tableCell' && parent.children.length === 1 && node.value.replace(EMOJI_RE, '').trim() === '';
    for (const m of node.value.matchAll(EMOJI_RE)) {
      if (m.index > posledni) casti.push({ type: 'text', value: node.value.slice(posledni, m.index) });
      const ikona = ikonaNeboChyba(m[0], 'mala', file, node);
      casti.push(html(sama ? ikona.replace('class="ikona ', 'class="ikona ikona--sama ') : ikona));
      posledni = m.index + m[0].length;
      // mezera hned za emoji patří k ikoně
      if (node.value[posledni] === ' ') posledni++;
    }
    if (posledni < node.value.length) casti.push({ type: 'text', value: node.value.slice(posledni) });
    parent.children.splice(index, 1, ...casti);
    return [SKIP, index + casti.length];
  });

  // c) HTML z direktiv a komponent
  visit(tree, 'html', (node) => {
    try {
      node.value = nahradEmojiVHtml(node.value);
    } catch (err) {
      chyba(file, node, err.message);
    }
  });
}
