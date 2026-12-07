---
title: 'Automatizace CRM: co nechat systému a co AI | Bohemia CRM'
description: 'Automatizace CRM prakticky: pevná pravidla, kroky s AI a agenti. Příklady pro obchod, servis i fakturaci a jak je nastavit, aby nezlobily.'
pageId: automatizace-crm
mailto: napojeni
hero:
  stitek: Automatizace CRM
  nadpis: 'Automatizace CRM: rutina se děje sama, rozhodujete vy'
  perex: >-
    Přidělit poptávku, připomenout nabídku, založit servisní zakázku, upozornit vedení.
    Automatizace v CRM tohle udělá včas a pokaždé stejně. AI k tomu přidá čtení a posouzení
    textu. Poslední slovo u důležitých kroků má vždy člověk.
  kontakt: true
zaver:
  nadpis: Kterou rutinu byste nejraději předali CRM?
  text: >-
    Popište jednu nebo dvě situace, které se u vás opakují a zdržují. Řekneme, jak by
    automatizace vypadala, co z toho dnes funguje a co se připravuje.
---

Automatizace CRM znamená, že systém sám udělá to, co by jinak musel někdo udělat ručně
a hlavně si na to vzpomenout. Nová poptávka se přidělí obchodníkovi. Tři dny po odeslání
nabídky přijde připomínka. Když se obchod uzavře, založí se zakázka a dispečink o ní ví.
Nikdo nic nepřepisuje a nic nezůstane viset jen proto, že měl obchodník plnou hlavu.

Firmy automatizaci obchodu a servisu nechtějí kvůli módě. Chtějí ji proto, že **ztracené
peníze jsou většinou zapomenuté kroky**: nabídka, na kterou nikdo nenavázal, revize, která
propadla, faktura, která se vystavila o týden později. Automatizované CRM tyhle kroky hlídá
každý den a pokaždé stejně. Lidé se mezitím věnují tomu, co stroj neudělá — rozhovoru
s klientem a rozhodnutí.

Na tom, na čem CRM stavíme, tedy na otevřeném Twenty, běží automatizace přímo v CRM.
Není to další program ani další licence. U každého příkladu níže píšeme, jestli v Twenty
**dnes funguje**, nebo se **připravuje**.

:::karty{sloupce="4"}

### ⏰ Včas

Připomínky, termíny revizí, konce smluv. Systém si vzpomene, i když lidé ne.

### 🔁 Pokaždé stejně

Stejný postup u každé poptávky a každé zakázky, bez ohledu na to, kdo má zrovna službu.

### 📝 Bez přepisování

Údaje z ARES, ze schůzky nebo z přílohy se do CRM dostanou samy. Člověk je jen zkontroluje.

### 👀 Pod dohledem

U každého běhu je vidět, co proběhlo. Důležité kroky schvaluje člověk.

:::

## Jaké jsou úrovně automatizace v CRM?

Slovo „workflow“ (česky pracovní postup) uslyšíte často. V CRM znamená řadu kroků, které
proběhnou samy, když nastane určitá situace. Té situaci se říká **spouštěč**: vznik nebo
změna záznamu, čas podle plánu, tlačítko, na které někdo klepne, nebo zpráva z jiného systému.

Automatizace se dnes dá postavit na třech úrovních. Liší se tím, kolik si systém
rozmýšlí sám.

| | Pevné pravidlo | Pravidlo s krokem AI | AI agent |
|---|---|---|---|
| Jak to funguje | Když se stane X, udělej Y. Vždy stejně. | Pevný postup, v jednom kroku AI přečte text, zařadí ho nebo doplní údaje | Dostane úkol a sám odvede řadu kroků, podle toho, co najde |
| Příklad | Obchod přejde do fáze „Vyhráno“ a vznikne servisní zakázka | Přijde e-mail, AI pozná, že jde o reklamaci, a automatizace ho pošle na servis | Přijde poptávka s PDF, agent ji přečte, najde nebo založí firmu a připraví návrh pro obchodníka |
| Kdy se hodí | Postup je pokaždé stejný a rozhoduje se podle jasných údajů | Je potřeba rozumět textu, ale zbytek postupu je pevný | Situace se liší a je potřeba číst, posoudit a jednat |
| Kde je člověk | Nastaví pravidlo a kontroluje výsledky | Kontroluje, jak AI třídí, a opravuje chyby | Schvaluje důležité kroky, agent zpočátku jen navrhuje |
| V Twenty | Dnes funguje | Dnes funguje | Dnes funguje |

**Kdy co použít?** Začínáme vždy pevným pravidlem. Je levné, předvídatelné a snadno se
kontroluje. Krok s AI přidáme jen tam, kde pravidlo naráží na text, kterému nerozumí —
e-mail, poptávku, poznámku technika. Samostatného agenta nasazujeme až na úlohy, kde se
postup nedá předem popsat krok za krokem. Rozdíly mezi pojmy podrobně vysvětluje
[slovník CRM](/slovnik-crm/#automatizace) a o AI agentech píšeme na stránce
[agentní CRM](/agentni-crm/).

:::poznamka[AI pomáhá, vy rozhodujete]{ton="info"}

Tam, kde na kroku záleží — e-mail klientovi, změna ceny, smazání záznamu — nastavujeme
automatizaci tak, aby připravila návrh a rozhodl člověk. E-mail od AI zůstane jako koncept
k odeslání, agent založí úkol místo přímé změny. Samostatný krok, kdy agent počká
na schválení člověkem a pak pokračuje, se v Twenty připravuje.

:::

::::sekce{pozadi="svetle"}

## Které automatizace se v české firmě vyplatí nejvíc?

Knihovna příkladů, ze kterých vycházíme při návrhu. U každého je spouštěč, co se stane,
přínos a stav v Twenty. Neberte to jako nákupní seznam — u vás začneme jednou až
dvěma, které nejvíc bolí.

::stitek[Obchod]

:::karty{sloupce="2"}

### 📥 Nová poptávka se přidělí

- **Spouštěč:** poptávka přijde z webového formuláře nebo e-mailu.
- **Co se stane:** AI ji zařadí (nový zákazník, servis, dotaz na cenu) a automatizace ji
  přidělí obchodníkovi — podle oboru, regionu, dokola nebo podle vytížení. Založí se úkol.
- **Přínos:** poptávka nečeká ve společné schránce a práce se dělí spravedlivě.
- **V Twenty:** dnes funguje (třídění AI i rozdělování mezi lidi).

### ⏳ Připomínka po nabídce

- **Spouštěč:** obchod přejde do fáze „Nabídka odeslána“.
- **Co se stane:** automatizace počká nastavený čas, třeba tři dny. Když se mezitím nic
  nezměnilo, AI připraví text připomínky jako koncept e-mailu a obchodník dostane úkol.
- **Přínos:** nabídky neusínají a klientovi nic neodejde bez kontroly člověkem.
- **V Twenty:** dnes funguje (čekání na událost i koncept e-mailu).

### 🔔 Hlídání neaktivního obchodu

- **Spouštěč:** plán, třeba každé pondělí ráno.
- **Co se stane:** automatizace najde obchody, u kterých podle pošty a kalendáře dlouho
  nikdo s klientem nemluvil, a upozorní jejich vlastníka.
- **Přínos:** rozjednané obchody se včas vrátí na stůl.
- **V Twenty:** dnes funguje (plánované spuštění a datum posledního kontaktu).

### 📝 Zápis schůzky ke klientovi

- **Spouštěč:** skončí schůzka.
- **Co se stane:** přepis a shrnutí ze záznamu schůzky nebo z nástroje, který už používáte,
  se uloží ke klientovi. AI navrhne úkoly z toho, co se domluvilo.
- **Přínos:** dohody nezůstanou v bloku a kolega, který klienta převezme, ví, co bylo slíbeno.
- **V Twenty:** dnes funguje. Podrobněji na stránce [AI v CRM](/ai-v-crm/).

:::

::stitek[Servis a zakázky]

:::karty{sloupce="2"}

### 🔧 Opakovaná servisní zakázka

- **Spouštěč:** plán, třeba prvního v měsíci.
- **Co se stane:** automatizace projde zařízení se blížící se revizí nebo pravidelnou
  údržbou a dopředu založí zakázky, aby je dispečink stihl naplánovat.
- **Přínos:** žádná revize nepropadne a klient nemusí volat sám.
- **V Twenty:** dnes funguje (plánované spuštění).

### 🤝 Vyhraný obchod předá práci dál

- **Spouštěč:** obchod přejde do fáze „Vyhráno“.
- **Co se stane:** vznikne zakázka s údaji z obchodu a odpovědná osoba dostane úkol.
- **Přínos:** nic se nepřepisuje a realizace začne hned.
- **V Twenty:** dnes funguje.

### 📄 Hlášení závady s přílohou

- **Spouštěč:** k záznamu přibude hlášení s fotkou nebo PDF.
- **Co se stane:** agent přílohu přečte, dohledá zařízení a historii zásahů a připraví
  technikovi shrnutí, co se u klienta dělo naposledy.
- **Přínos:** technik přijede připravený a dispečerka nedohledává ručně.
- **V Twenty:** dnes funguje. Přímé napojení agenta na sklad nebo plánování se připravuje.

### ⏰ Konec záruky nebo smlouvy

- **Spouštěč:** plán, s předstihem před datem v záznamu.
- **Co se stane:** odpovědná osoba dostane úkol a připomínku.
- **Přínos:** prodloužení smlouvy nebo nabídka servisu přijde včas, ne po termínu.
- **V Twenty:** dnes funguje.

:::

::stitek[Back-office a fakturace]

:::karty{sloupce="2"}

### 🏛 Doplnění údajů z ARES

- **Spouštěč:** někdo zadá IČO u nové firmy.
- **Co se stane:** doplní se název, DIČ a adresa. Viz [ARES ve slovníku](/slovnik-crm/#ares).
- **Přínos:** žádné překlepy v adresách a fakturačních údajích.
- **V Twenty:** dnes funguje, nastavujeme v každém nasazení.

### 🧾 Podklad pro fakturu

- **Spouštěč:** zakázka se uzavře nebo se schválí výkaz práce.
- **Co se stane:** podklad přeteče do fakturačního programu, který používáte.
- **Přínos:** faktura se vystaví hned, ne až při měsíční uzávěrce.
- **V Twenty:** automatizace umí volat jiný systém dnes; napojení na konkrétní program
  nastavujeme na požadavek (viz [napojení](/napojeni/)).

### ✅ Kontrola neúplných záznamů

- **Spouštěč:** plán, třeba každý pátek.
- **Co se stane:** automatizace najde firmy bez IČO, obchody bez fáze nebo kontakty
  bez e-mailu a založí úkol tomu, kdo je vlastní.
- **Přínos:** data zůstanou použitelná pro přehledy i pro AI.
- **V Twenty:** dnes funguje. Pravidla, která neúplný záznam vůbec nepustí, má Twenty
  ve vyšším placeném tarifu.

### 📋 Souhrn z výkazů

- **Spouštěč:** zakázka se uzavře.
- **Co se stane:** krok s AI shrne výkazy techniků do přehledu pro klienta nebo pro fakturaci.
  Člověk ho zkontroluje.
- **Přínos:** nikdo neskládá text z deseti poznámek.
- **V Twenty:** dnes funguje (krok AI v automatizaci).

:::

::stitek[Vedení]

:::karty{sloupce="2"}

### 📊 Týdenní přehled

- **Spouštěč:** plán, každé pondělí ráno.
- **Co se stane:** agent projde obchody a zakázky a připraví krátký přehled — co hoří,
  co se neposunulo, kdo čeká na odpověď. Přijde e-mailem nebo do Slacku.
- **Přínos:** vedení ví, co se děje, bez čekání na report.
- **V Twenty:** dnes funguje. Asistent Twenty přímo v Microsoft Teams se připravuje.

### 🤖 Spuštění z ChatGPT nebo Claude

- **Spouštěč:** pokyn v AI nástroji, který používáte.
- **Co se stane:** asistent připojený k CRM spustí připravenou automatizaci — třeba
  založení nabídky. Víc na stránce [CRM a ChatGPT](/crm-a-chatgpt/).
- **Přínos:** lidé pracují tam, kde jsou zvyklí, a postup v CRM zůstává stejný.
- **V Twenty:** dnes funguje.

:::

::::

## Jak navrhnout automatizace, aby nezlobily?

Automatizace, která jednou za čas udělá něco divného, je horší než žádná. Lidé jí přestanou
věřit a začnou všechno kontrolovat ručně. Proto se držíme šesti zásad.

:::karty{sloupce="2"}

### 🎯 Začít jednou

Jedna automatizace, která funguje, naučí tým víc než deset rozjetých najednou. Vybíráme
takovou, která se často opakuje a dá se snadno zkontrolovat.

### 🧭 Nejdřív popsat proces

Než cokoli nastavíme, sepíšeme běžnou řečí, co se má stát, kdy a komu. Když se lidé
neshodnou, kdo poptávku řeší, automatizace to nevyřeší za ně.

### ⚠️ Myslet na výjimky

Co když klient nemá e-mail? Co když je obchodník na dovolené? Co když přijde stejná poptávka
dvakrát? Výjimky řešíme předem, ne ve chvíli, kdy se objeví.

### 👤 Každá má svého vlastníka

U každé automatizace je jasné, kdo ve firmě odpovídá za to, co dělá, a koho se zeptat,
když se něco změní. Bez vlastníka se z automatizací stane neprůhledná změť.

### 🔍 Záznam běhu a opakování

V Twenty je u každého běhu vidět krok po kroku, co proběhlo. Když jiný systém zrovna
neodpoví, automatizaci spustíme znovu od kroku, kde se zastavila. Dnes funguje.

### 🛡️ Vyzkoušet před spuštěním

Novou automatizaci nejdřív pouštíme na zkušebních záznamech a na krátkou dobu jen
s upozorněním pro nás, než začne posílat cokoli lidem nebo klientům.

:::

## Jak se automatizace liší od napojení na jiné systémy?

Automatizace řídí, **co se má stát a kdy**. Napojení zajišťuje, **s kým si CRM vymění data**
— fakturační program, firemní e-mail a kalendář, web, e-shop. V praxi jdou ruku v ruce:
automatizace rozhodne, že je čas vystavit fakturu, a napojení podklad do fakturace doručí.

Automatizace v Twenty umí zavolat jiný systém a jiný systém může automatizaci spustit
zprávou do CRM. Krok, ve kterém automatizace použije nástroje jiného systému přes MCP
(moderní napojení pro AI nástroje), se připravuje. Co všechno propojujeme a jak, popisuje
stránka [napojení CRM](/napojeni/).

::::sekce{pozadi="svetle"}

## Jakým chybám se při automatizaci CRM vyhnout?

:::sloupce{sloupce="2"}

### ❌ Všechno najednou

Dvacet pravidel spuštěných v jednom týdnu znamená, že nikdo neví, které co udělalo.
Přidáváme postupně a každou novou automatizaci necháme chvíli běžet, než přijde další.

### ❌ Automatizace nad špatnými daty

Když jsou firmy v CRM dvakrát a obchody bez fáze, automatizace chybu jen rychleji
rozešle dál. Nejdřív [přechod a vyčištění dat](/migrace-dat/), potom pravidla.

### ❌ Spam zákazníkům

Automatický e-mail po každé změně v CRM klienta otráví. E-maily ven necháváme jako
koncepty nebo je posíláme jen v jasně domluvených situacích a s rozumnými odstupy.

### ❌ AI tam, kde stačí pravidlo

AI je dobrá na text a nejasné situace. Kde stačí „když fáze = Vyhráno, založ zakázku“,
je pevné pravidlo spolehlivější a levnější.

### ❌ Nikdo nehlídá výsledky

Proces se mění, automatizace zůstává. Jednou za čas projdeme, co běží, co se už nepoužívá
a co by mělo vypadat jinak.

### ❌ AI s příliš velkým oprávněním

Agent, který třídí poptávky, nepotřebuje vidět marže ani mazat záznamy. Dáváme mu
vlastní roli jen s tím, co pro úlohu opravdu potřebuje.

:::

::::

## Jak automatizace CRM nastavujeme my?

Automatizace jsou u nás součástí [implementace](/implementace/), ne samostatný produkt.
Postup je pokaždé podobný:

- **Projdeme, kde se ztrácí čas a peníze.** Ne „co by šlo automatizovat“, ale které
  zapomenuté kroky vás dnes stojí zakázky nebo nervy.
- **Navrhneme jednu až dvě automatizace** a popíšeme je běžnou řečí: spouštěč, co se stane,
  výjimky, kdo je vlastník a kde rozhoduje člověk.
- **Nastavíme je ve vašem Twenty** nad standardním systémem, bez úprav jeho kódu. Nové verze
  Twenty proto přicházejí bez rizika, že se automatizace rozbije.
- **Vyzkoušíme je** na zkušebních datech a pak krátce v ostrém provozu pod dohledem.
- **Staráme se o ně dál** v rámci [provozu a podpory](/podpora/) — hlídáme záznamy běhů,
  upravujeme je, když se změní proces, a přidáváme další.
- **Říkáme, co přibývá.** Když se funkce ze seznamu „připravuje se“ stane hotovou,
  řekneme vám, jestli se u vás vyplatí.

Kolik to stojí, záleží na rozsahu. Orientaci dává průvodce [kolik stojí CRM](/kolik-stoji-crm/),
konkrétní cenu řekneme po krátké konzultaci. Kdo CRM teprve vybírá, ať začne
[průvodcem CRM](/pruvodce-crm/). Podrobnosti o tom, co umí samotná platforma Twenty,
najdete na sesterském webu [twentycrm.cz](https://www.twentycrm.cz/co-umi/).

## Časté otázky o automatizaci CRM

:::otazky

### Co je workflow v CRM?

Pracovní postup, který proběhne sám. Má spouštěč (nový záznam, změna, čas, tlačítko)
a řadu kroků, které po něm následují — založit úkol, změnit stav, poslat e-mail,
zavolat jiný systém. V češtině mu klidně říkejte automatizace.

### Potřebujeme k automatizaci v CRM programátora?

Na běžné automatizace ne. Twenty je skládá v nastavení bez programování. Programování
přijde ke slovu u napojení na méně obvyklé systémy nebo u výpočtů na míru — to řešíme my.

### Platí se za automatizace zvlášť?

V Twenty ne. Automatizace jsou součástí systému, žádný další nástroj ani licence. Platíte
naši práci na návrhu a nastavení, a pokud automatizace používá AI, spotřebu AI přímo
poskytovateli s vašimi klíči.

### Jak fungují automatické připomínky v CRM?

Automatizace buď počká určitou dobu po události (tři dny po odeslání nabídky), nebo se
spustí podle plánu a projde termíny (revize, konce smluv). Pak založí úkol, pošle
upozornění nebo připraví koncept e-mailu. Obojí v Twenty dnes funguje.

### Může automatizace sama poslat e-mail klientovi?

Technicky ano. U e-mailů, které píše AI, ale nastavujeme, aby zůstaly jako koncept
a odeslal je člověk. Pevné šablony (potvrzení přijetí poptávky) mohou odcházet samy,
pokud se na tom domluvíme.

### Jaký je rozdíl mezi automatizací a AI agentem?

Automatizace dělá vždy totéž podle pevného postupu. Agent v rámci zadání sám posoudí
situaci a zvolí kroky. Často se kombinují — automatizace drží kostru a agent dostane
jen část, kde je potřeba číst a posoudit. Víc na stránce [AI v CRM](/ai-v-crm/).

### Co když automatizace selže?

U každého běhu je vidět, který krok proběhl a který ne. Po opravě příčiny se automatizace
spustí znovu od chybného kroku. V rámci podpory záznamy běhů hlídáme.

### Dají se automatizovat i procesy v servisu?

Ano. Opakované revize, předání vyhraného obchodu do realizace, příprava technika na výjezd
nebo upozornění na konec záruky patří k nejčastějším automatizacím, které nastavujeme.

### Může automatizaci spustit ChatGPT nebo Claude?

Ano. AI nástroj připojený k Twenty přes MCP umí spustit připravenou automatizaci. Postup
v CRM tak zůstává stejný, ať ho spustí člověk tlačítkem, nebo pokynem v AI nástroji.

### Kolik automatizací je dobré mít na začátku?

Jednu až dvě. Až se osvědčí a lidé jim věří, přidáváme další. Další odpovědi najdete
v [častých otázkách](/caste-otazky/).

:::
