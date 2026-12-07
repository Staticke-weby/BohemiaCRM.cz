# Zadání: sladit twentycrm.cz s novým bohemiacrm.cz

**Repozitář:** `C:\Users\balou\Documents\AAA_GitHub\TwentyCRM.cz_v2` (Astro, obsah v `src/content/stranky/`, data v `src/data/`).

## Proč

Web bohemiacrm.cz se přestavuje (repozitář `BohemiaCRM.cz`). Bohemia CRM už **není agentura pro Microsoft
Power Platform**. Je to značka týmu (ESHOpino s.r.o.), který dnes nasazuje hlavně **Twenty**:
implementace na míru, převod dat, napojení, provoz. Bohemia CRM na Microsoft Power Apps (Professional,
Pojišťovací makléř) se **nenabízí novým zákazníkům**. O stávající zákazníky se tým stará dál, jejich sekce
je na `https://www.bohemiacrm.cz/microsoft/`.

Twentycrm.cz dnes na několika místech tvrdí opak: bohemiacrm.cz = „Microsoft Power Platform / MDA"
a „pro velké podniky doporučíme Power Platform na bohemiacrm.cz". To je potřeba opravit.

## Nové vymezení obou webů

- **twentycrm.cz:** produktový web o Twenty a dvou hotových řešeních (Twenty Sales, Twenty Servis). Beze změny zaměření.
- **bohemiacrm.cz:** web týmu a služeb (implementace na míru, přechod dat, napojení, provoz a podpora,
  reference, tým). Odkazuje na twentycrm.cz kvůli detailům o Twenty.
- Microsoft Power Platform se na twentycrm.cz **nedoporučuje jako alternativa** pro nové klienty. Zmínka
  zůstává jen jako historie týmu (zkušenosti s datovými modely a procesy z let na Power Apps). Dál platí,
  že se Microsoft neshazuje.

## Co upravit

1. **`src/components/Footer.astro` ř. ~63–64:** „Sesterská značka: bohemiacrm.cz — Microsoft Power Platform / MDA"
   → např. „Sesterský web: bohemiacrm.cz — implementace na míru a provoz CRM".
2. **`src/content/stranky/o-nas.md`:**
   - perex: „Twenty je naše druhá platforma vedle Microsoft Power Platform" → Twenty je dnes naše hlavní
     platforma, s CRM pracujeme dlouhodobě (dřív na Microsoft Power Apps);
   - sekce „Náš příběh" (ř. ~20–28): přepsat z „paralelně provozujeme agenturu…" na minulost
     („začínali jsme s CRM na Microsoft Power Apps…"), zachovat přenos know-how;
   - sekce `## bohemiacrm.cz` (ř. ~66–88): místo „Power Platform implementace" popsat bohemiacrm.cz jako
     web týmu (implementace na míru, převod dat včetně přechodu z Power Apps, reference). Odstranit větu
     „Power Platform je stále silná volba".
3. **`src/content/stranky/index.md` ř. ~305–320** („Náš příběh"): stejný posun, z „paralelně provozujeme"
   na „začínali jsme".
4. **`src/content/stranky/pro-servisni-firmy/index.md` ř. ~272:** „Velké podniky s propojením na Microsoft 365
   … doporučíme spíš Power Platform na bohemiacrm.cz" — odebrat doporučení Power Platform. Buď celou
   odrážku vypustit, nebo přeformulovat bez odkazu na Power Platform (rozhodnout podle kontextu sekce
   „Pro koho to není").
5. **`public/llms.txt` ř. 3 a 36:** „sesterský brand bohemiacrm.cz (Microsoft Power Platform / Model-Driven Apps)"
   → „sesterský web bohemiacrm.cz (implementace na míru, převod dat a provoz CRM na Twenty)".
6. **`CLAUDE.md`:** aktualizovat ř. 7 (bohemiacrm.cz už není „parallel Microsoft MDA business"), ř. 123 a 127
   (MDA historie zůstává jako zdroj důvěryhodnosti, ale jako minulost), ř. 189 (pravidlo „neshazovat"
   ponechat, vypustit „pro velkého klienta je Power Platform pořád správná odpověď"). Připsat datum
   rozhodnutí 2026-12-07.
7. **Pracovní doba podpory: 8–16 h** (rozhodnutí uživatele 2026-12-07, sjednoceno s bohemiacrm.cz):
   - `src/data/team.json` `support.hours` → „Po–Pá 8:00–16:00";
   - `src/content/stranky/kontakt.md` ř. 18;
   - `src/content/stranky/sla-balicky.md` ř. ~118;
   - `src/content/stranky/obchodni-podminky.md` ř. 70 **jsou obchodní podmínky (smluvní text)**. Změnu
     provést jen po výslovném potvrzení uživatele.
8. **Reference (volitelné, po potvrzení uživatele):** bohemiacrm.cz nově ukazuje loga klientů (Noibit, digilive,
   Teplo Chlad, Climtech, Mikros Tech, COPIA, PO Služby, Megawatt, HKTOP, SPH Elektro, Klima Style, Paricz, Energotherm Praha, MAKPAK) a citaci POFIS bez ohledu na technologii (`BohemiaCRM.cz/src/data/reference.json`,
   loga v `public/reference/`). Na twentycrm.cz pravidlo zatím zní „MDA reference anonymizovaně na /o-nas/".
   Zeptat se, zda je převzít i sem.

## Hotovo, když

- `grep -rn "Power Platform\|MDA\|Model.Driven" src public/llms.txt` vrací jen historické zmínky
  („začínali jsme…"), žádné doporučení ani popis bohemiacrm.cz jako Microsoft agentury.
- `npm run build` projde, `node scripts/odkazy.mjs` bez chyb, `node scripts/parita.mjs --vse` bez nových ztrát.
- Nic se necommituje ani nenasazuje bez souhlasu uživatele.
