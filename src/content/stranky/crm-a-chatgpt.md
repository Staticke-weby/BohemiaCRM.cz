---
title: Napojení CRM na ChatGPT a Claude přes MCP | Bohemia CRM
description: Napojení CRM na ChatGPT, Claude i AI chat přímo v CRM. Každý ve firmě používá svého AI asistenta, všichni pracují nad stejnými daty a pod svou rolí.
pageId: crm-a-chatgpt
mailto: napojeni
hero:
  stitek: AI asistenti nad CRM
  nadpis: Napojení CRM na ChatGPT, Claude a další AI asistenty
  perex: >-
    Obchodník píše do Claude, majitel do ChatGPT, dispečerka do AI chatu přímo v CRM.
    Každý si nechal svého asistenta, a přesto všichni pracují nad stejnými daty o klientech.
    AI hledá, shrnuje a připravuje návrhy, rozhodují vaši lidé.
  kontakt: true
zaver:
  nadpis: Chcete svého AI asistenta propojit s CRM?
  text: >-
    Napište nám, jaké AI nástroje vaši lidé používají a nad jakými daty by se s nimi chtěli
    bavit. Řekneme, co jde napojit hned, co se připravuje a jak by to u vás vypadalo.
---

ChatGPT nebo Claude dnes ve firmách používá spousta lidí. Píšou s nimi e-maily, shrnují
dokumenty, připravují podklady. Jedno ale neumí: nevědí nic o vašich klientech. Neznají
rozjednané obchody, poslední reklamaci ani to, co obchodník minulý týden slíbil po telefonu.
Napojení CRM na ChatGPT, Claude nebo jiného AI asistenta tohle mění. Asistent si potřebné
údaje přečte přímo z CRM, pracuje jen s tím, co smí člověk, který se ptá, a než něco změní,
může se zeptat.

Tahle stránka je o **spolupráci lidí s AI asistenty nad jedním CRM**. Co AI v CRM umí obecně
(agenti, automatizace, úlohy v obchodu a servisu), popisujeme v průvodci
[AI v CRM](/ai-v-crm/). Kam celý směr míří, shrnuje stránka [agentní CRM](/agentni-crm/).
Tady jde o to, jak se k jedné firemní databázi připojí různé AI nástroje různých lidí.

:::karty{sloupce="3"}

### 👥 Každý svého asistenta

Nikoho nenutíte přejít na jeden nástroj. Kdo je zvyklý na Claude, zůstane v Claude.
Kdo na ChatGPT, zůstane v ChatGPT.

### 🗄 Jedna databáze

Všichni čtou a zapisují do stejného CRM. Co obchodník uloží z Claude, vidí majitel
v ChatGPT i dispečerka v CRM.

### 🔐 Stejná pravidla

AI pracuje pod rolí toho, kdo se ptá. Nevidí víc než on a změny jdou přes člověka.

:::

## Proč napojit AI asistenta na CRM?

Bez napojení má AI asistent dvě možnosti, jak se o vašem klientovi něco dozvědět, a obě jsou
špatné. Buď si údaje vymyslí podle toho, co zná z internetu, nebo mu je někdo vloží do chatu.

**Kopírování dat do chatu je pohodlné, ale nebezpečné.** Obchodník vyexportuje seznam klientů,
vloží ho do svého osobního ChatGPT a zeptá se, komu zavolat. Firma pak neví, kde ta data
skončila, pod jakým účtem a za jakých podmínek. Často jde o soukromý účet bez firemního
nastavení ochrany dat. A z pohledu GDPR jde o předání osobních údajů, o kterém nikdo nerozhodl.

**Zkopírovaná data navíc hned zastarávají.** Export z pondělí ve středu neplatí. Kolega mezitím
zavolal, klient odmítl nabídku, obchod se posunul. AI pak radí podle stavu, který už neexistuje,
a nikdo si toho nevšimne.

**Napojení obojí řeší.** Asistent se pro údaje sáhne do CRM ve chvíli, kdy je potřebuje,
takže pracuje s aktuálním stavem. A sáhne jen tam, kam smí člověk, za kterého pracuje.
Nikdo nic nekopíruje a firma ví, kudy data tečou.

## Jak propojení AI s CRM funguje, když nejste programátor?

Stačí pochopit čtyři věci.

**MCP je zásuvka pro AI nástroje.** MCP (moderní napojení pro AI nástroje) je otevřený
standard, kterému rozumí Claude, ChatGPT i další AI nástroje. Funguje jako zásuvka: když ji
CRM má, zapojíte do ní ten nástroj, který vaši lidé používají. Zítra ho můžete vyměnit a zásuvka
zůstane stejná. Twenty, na kterém CRM stavíme, má MCP vestavěné a **dnes funguje**. Pojem
podrobněji vysvětluje [slovník CRM](/slovnik-crm/#mcp).

**AI pracuje pod vaší rolí.** Při připojení se každý přihlásí svým vlastním účtem do CRM.
Asistent pak vidí a mění jen to, co smí tento člověk. Když se obchodník zeptá na marže
a jeho [role](/slovnik-crm/#role-a-opravneni) je nevidí, nevidí je ani jeho asistent.
Neexistuje žádný „AI účet s přístupem ke všemu“, přes který by se dalo něco obejít.

**AI ví, co jen čte a co mění.** Twenty každou akci, kterou AI nástroji nabízí, označí:
buď data jen čte (najít klienta, shrnout historii), nebo je mění (založit úkol, upravit obchod).
AI nástroj se díky tomu může před změnou zeptat. To, jak přesně se ptá, záleží na konkrétním
nástroji a jeho nastavení. Při zavádění to nastavíme tak, aby se změny potvrzovaly.

**Asistent umí spustit i připravený postup.** Kromě čtení a zápisu dokáže asistent připojený
přes MCP spustit automatizaci, kterou v CRM předem nastavíme. Třeba „založ nabídku podle
šablony“. Postup je pak pokaždé stejný a AI ho jen odstartuje.

:::poznamka[Co se dnes ještě neumí]{ton="info"}

Krok, kdy AI připraví změnu, pošle ji ke schválení a počká na odpověď člověka, se v Twenty
připravuje. Dnes schvalování stojí na tom, že se asistent před změnou zeptá, e-maily od AI
zůstávají jako koncepty a AI může místo změny jen navrhnout (založit úkol, vyplnit návrh).

:::

::::sekce{pozadi="svetle"}

## Kdo ve firmě používá jakého AI asistenta?

Ukázka z typické české firmy, která prodává a servisuje technologie. Čtyři lidé, čtyři různé
nástroje, jedno CRM. Dialogy jsou ilustrační, takhle ale práce s napojeným asistentem
opravdu vypadá.

:::karty{sloupce="2"}

### 💼 Obchodník v Claude

> **Obchodník:** Zítra v devět mám schůzku s firmou Kovostroj. Připrav mi podklad.
>
> **Claude:** Kovostroj je u nás od loňského jara. Mají dvě zakázky, poslední servis
> proběhl v září. Rozjednaný je obchod na rozšíření linky, fáze „Nabídka“, bez reakce
> tři týdny. Technik u posledního výjezdu poznamenal, že starší stroj bude brzy potřebovat
> výměnu. Mám po schůzce založit úkol na follow-up?

**Přínos:** obchodník přijde připravený za dvě minuty, ne po půlhodině proklikávání karet.
Navíc se dozví i o poznámce technika, kterou by jinak nenašel.

### 👔 Majitel v ChatGPT

> **Majitel:** Které obchody nad půl milionu se tento měsíc neposunuly a kdo je má
> na starosti?
>
> **ChatGPT:** Jsou tři. Dva má Petr, oba ve fázi „Jednání“, poslední aktivita před
> pěti týdny. Jeden má Jana, čeká na schválení rozpočtu u klienta. Chcete, abych Petrovi
> založil úkoly s termínem na pátek?
>
> **Majitel:** Ano, ale jen u toho většího.

**Přínos:** majitel má odpověď hned a z prostředí, které zná. Nemusí se učit CRM
ani čekat na report. O dalším kroku rozhoduje on.

### 📞 Dispečerka v AI chatu v CRM

> **Dispečerka:** Pan Novák z Hotelu Lipno hlásí, že nejde chlazení. Co u nich máme?
>
> **AI chat:** Hotel Lipno má dvě chladicí jednotky. U jedné byla v březnu výměna
> ventilátoru, záruka do příštího března. Poslední výjezd dělal Tomáš.
> Mám založit servisní zakázku a přiřadit ji Tomášovi?

**Přínos:** dispečerka nepotřebuje žádný další nástroj ani účet. Ví hned, jestli jde
o záruku, a technik dostane zakázku s historií.

### 🏢 Firma na Microsoft 365

Lidé pracují v Outlooku a Teams a firma používá Copilot. E-maily a schůzky z Microsoft 365
se do CRM ukládají ke klientovi a přepisy schůzek z Teams se shrnutím AI se dostanou
ke kartě klienta. To **dnes funguje**. Kdo chce s daty z CRM mluvit přes AI, použije
AI chat přímo v CRM, případně Claude nebo ChatGPT.

**Přínos:** firma nemusí měnit zavedené prostředí. Asistent Twenty přímo v Teams
se **připravuje**. Viz otázka o Copilotu níže.

:::

Podstatné je, co mají všechny čtyři situace společné. Úkol, který majitel nechá založit
v ChatGPT, vidí Petr ve svém Claude i dispečerka v CRM. Nikdo nic nepřepisuje z jednoho
nástroje do druhého, protože pravda je jen na jednom místě, v CRM.

::::

## Co musí umět CRM, aby se k němu dal připojit AI asistent?

Ne každé CRM je na tohle připravené. Při výběru se vyplatí ověřit pět věcí. Podrobněji
o výběru píšeme v článku [jak vybrat CRM](/jak-vybrat-crm/).

:::karty{sloupce="2"}

### 🔌 Otevřené napojení pro AI

CRM by mělo mít MCP nebo podobné otevřené napojení, ke kterému připojíte různé AI nástroje.
Když CRM nabízí jen vlastní vestavěnou AI, jste odkázaní na ni.

### 👥 Role, které platí i pro AI

AI asistent má pracovat pod rolí člověka, který se ptá. V Twenty to tak je, a samostatný
AI agent na pozadí má vlastní, omezenou roli. Viz [oprávnění pro AI](/slovnik-crm/#opravneni-pro-ai).

### 🖥 Data na serveru, o kterém víte

U nás CRM běží na vyhrazeném serveru v Německu. Víte, kde data leží, a do AI nástroje
odchází jen to, na co se člověk zrovna ptá.

### 🔑 Vlastní klíče k AI

Pro AI chat přímo v CRM zadáte na vlastním serveru své klíče k AI
([BYOK](/slovnik-crm/#byok)) od Anthropic, OpenAI, Google, Mistral nebo xAI. Za spotřebu
platíte přímo poskytovateli, bez přirážky.

### 👀 Záznam změn

Dohledat, kdo co a kdy změnil, umí Twenty ve vyšším placeném tarifu. U automatizací
je vidět každý běh krok po kroku. Jestli záznam změn potřebujete, probereme při návrhu.

:::

## Co je potřeba na straně AI nástroje?

Tady jsou rozhodnutí na vás a my vám s nimi pomůžeme. Konkrétní tarify a ceny AI nástrojů
se často mění, proto je tu neuvádíme a ověřujeme je s vámi v době zavádění.

- **Firemní nebo týmový účet, ne soukromý.** Kdo pracuje s daty klientů, měl by používat
  účet, který spravuje firma. Firma pak ví, kdo má přístup, a může ho odebrat, když člověk
  odejde.
- **Tarif, který napojení podporuje.** U některých nástrojů závisí rozsah napojení na tarifu.
  Například u ChatGPT je plné napojení včetně zápisu do CRM v tarifech pro firmy. Co přesně
  který tarif umí, ověříme pro váš nástroj.
- **Nastavení ochrany dat.** U firemních účtů AI nástrojů se obvykle dá nastavit, zda
  poskytovatel smí konverzace používat ke zlepšování svých modelů a jak dlouho je uchovává.
  Projdeme to s vámi a vybereme přísnější variantu.
- **Jasná pravidla pro lidi.** Kdo smí AI asistenta k CRM připojit, k čemu ho používat
  a co do chatu nepatří. Stačí jedna strana textu, ale má být napsaná.

:::poznamka[Bez předplatného to jde také]{ton="uspech"}

Kdo nechce platit předplatné AI nástroje, může používat AI chat přímo v CRM. Na vlastním
serveru funguje s vašimi klíči a platíte jen to, co se spotřebuje.

:::

::::sekce{pozadi="svetle"}

## Je napojení ChatGPT na CRM bezpečné a v souladu s GDPR?

Férová odpověď: může být, pokud se nastaví vědomě. Napojení je samo o sobě bezpečnější
než kopírování dat do chatu, ale není to kouzlo, které vyřeší všechno.

**Kdo vidí jaká data.** AI asistent vidí jen to, co vidí přihlášený člověk. Když obchodník
nemá přístup k mzdám nebo k cizím klientům, nedostane se k nim ani přes AI. Proto se
vyplatí mít [role a oprávnění](/slovnik-crm/#role-a-opravneni) nastavené dřív, než AI
připojíte.

**Kde se data zpracovávají.** CRM běží na vašem vyhrazeném serveru. Když se ale člověk
zeptá ChatGPT nebo Claude, údaje potřebné k odpovědi odchází k poskytovateli daného
AI nástroje a zpracovávají se tam. To je potřeba vědět a vzít v úvahu. U AI chatu přímo
v CRM vidíte u každého modelu, kde se data zpracovávají. Nastavení, že AI smí data
zpracovávat jen v EU a poskytovatel je nesmí uchovávat, se v Twenty **připravuje**.

**GDPR.** Poskytovatel AI nástroje je pro osobní údaje z CRM dalším zpracovatelem. Patří
do evidence zpracování a měla by s ním být uzavřená smlouva o zpracování osobních údajů,
kterou firemní tarify obvykle nabízejí. Pomůžeme s výběrem a podklady, právní posouzení
je na vás nebo vašem právníkovi.

**Na co si dát pozor.** Na soukromé účty, přes které se k CRM připojuje firemní člověk.
Na široké role „pro jistotu všechno“. A na to, že AI se může splést: shrnutí je návrh,
ne hotová pravda, a člověk ho má zkontrolovat.

::::

## Jak napojení AI asistentů na CRM nastavujeme my?

Napojení AI nástrojů je u nás součástí [napojení](/napojeni/), u nových zákazníků rovnou
součástí [implementace](/implementace/). Postup je vždy podobný.

:::karty{sloupce="2"}

### 🧭 1. Zjistíme, kdo co používá

Kdo ve firmě pracuje s Claude, kdo s ChatGPT, kdo s ničím. Na jakých účtech a s jakými
daty by se chtěli bavit. Nikoho nenutíme měnit nástroj.

### 👥 2. Nastavíme role

Než připojíme jakoukoli AI, zkontrolujeme role a oprávnění v CRM. AI pak zdědí přesně to,
co smí člověk.

### 🔌 3. Připojíme nástroje

Každý člověk si svého asistenta připojí ke CRM a přihlásí se vlastním účtem. Pro AI chat
přímo v CRM s vámi zaregistrujeme klíče k AI a vybereme model.

### ⚙ 4. Připravíme postupy

Automatizace, které může asistent spustit (založení nabídky, servisní zakázky), a firemní
postupy, jak má AI shrnovat schůzky nebo připravovat podklady. Aby výsledek byl pokaždé stejný.

### 🎓 5. Ukážeme lidem, jak na to

Na jejich vlastních klientech a situacích: na co se ptát, co AI nechat udělat a co
vždy zkontrolovat.

### 🔁 6. Hlídáme, co přibývá

Když se funkce ze seznamu „připravuje se“ stane hotovou, řekneme vám, jestli se u vás
vyplatí, a zapneme ji. Podporu máme Po–Pá 8–16 h.

:::

Technické detaily o tom, jak napojení AI nástrojů v Twenty funguje, najdete na sesterském
webu v článku [Agentské CRM](https://www.twentycrm.cz/agentske-crm/). Jak AI navazuje
na pevná pravidla a automatizace, popisuje stránka [automatizace v CRM](/automatizace-crm/).

## Časté otázky o propojení CRM s ChatGPT a Claude

:::otazky

### Potřebujeme placený ChatGPT nebo Claude?

Ne nutně. AI chat přímo v CRM funguje na vlastním serveru s vašimi klíči k AI a platíte
jen spotřebu přímo poskytovateli. Placený firemní účet dává smysl lidem, kteří v ChatGPT
nebo Claude pracují každý den a chtějí v něm mít i data z CRM. Rozsah napojení se u některých
nástrojů liší podle tarifu, konkrétní tarif proto ověříme pro váš případ.

### Uvidí AI data, která nemám vidět já?

Ne. AI asistent připojený ke CRM pracuje pod vaší rolí, protože se při připojení
přihlašujete vlastním účtem. Vidí a mění jen to, co smíte vy.

### Funguje to s Microsoft Copilotem?

Copilot dnes nepřipojujeme jako hotovou funkci, kterou bychom vám mohli slíbit. Z Microsoft 365
dnes funguje ukládání e-mailů a schůzek ke klientovi a přepisy schůzek z Teams se shrnutím
AI. Asistent Twenty přímo v Teams se připravuje. Pokud vaše firma Copilot používá a chce
ho s CRM propojit, posoudíme konkrétní možnosti individuálně.

### Může asistent v CRM něco změnit bez mého vědomí?

Twenty AI nástrojům označuje, které akce data jen čtou a které je mění, takže se asistent
před změnou může zeptat. Napojení nastavujeme tak, aby se změny potvrzovaly, a e-maily
od AI zůstávají jako koncepty, které odešlete sami.

### Můžou různí lidé používat různé AI nástroje?

Ano, to je hlavní smysl napojení přes MCP. Jeden používá Claude, druhý ChatGPT, třetí
AI chat v CRM. Všichni pracují nad stejnými daty.

### Co když ve firmě někdo skončí?

Odeberete mu přístup do CRM a jeho asistent ztratí přístup k datům také. Proto doporučujeme
firemní účty AI nástrojů, které firma spravuje.

### Funguje to i ze Slacku?

Ano. Twenty má aplikaci pro Slack: ze Slacku se zeptáte CRM a asistent jedná za člověka,
který ho označil. Automatizace také mohou do Slacku posílat zprávy.

### Jsou naše data v bezpečí, když se ptáme ChatGPT?

CRM běží na vašem vyhrazeném serveru. Údaje, na které se ptáte, ale odchází k poskytovateli
AI nástroje. Rozhodující je proto firemní účet, nastavení ochrany dat a smlouva o zpracování.
Podrobněji výše v části o bezpečnosti a v [častých otázkách](/caste-otazky/).

### Co je CRM pro AI agenty?

CRM, ke kterému se dají bezpečně připojit nejen lidé, ale i AI asistenti a samostatní
AI agenti, a to podle stejných pravidel. Víc v článku [agentní CRM](/agentni-crm/)
a ve slovníku u hesla [AI agent](/slovnik-crm/#ai-agent).

### Máme CRM teprve vybírat. Kde začít?

Nejdřív data a procesy, AI až potom. Začněte [průvodcem CRM](/pruvodce-crm/). Když budete
chtít, ukážeme, jak by CRM s napojenými AI asistenty vypadalo u vás.

:::
