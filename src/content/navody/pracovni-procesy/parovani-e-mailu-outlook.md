---
title: "Jak párovat emaily a schůzky pomocí doplňku App for Outlook"
description: "Jak v Bohemia CRM párovat e-maily a schůzky z Outlooku pomocí doplňku App for Outlook, jak funguje synchronizace schůzek a úkolů a kdy je lepší informaci jen zkopírovat."
poradi: 160
vMenu: "Párování e-mailů a schůzek"
---

Tento dokument popisuje, jak správně a efektivně používat doplněk pro Outlook, který propojuje vaši e-mailovou schránku přímo s Bohemia CRM. Cílem je zjednodušit vaši práci, ušetřit čas a zajistit, aby všechny důležité informace o klientech byly na jednom místě – v CRM.

## Základní princip: „Párování“ a „Sledování“
Klíčovou funkcí doplňku je možnost **„párovat“** (v doplňku často označeno jako **„Nastavit Týká se“** nebo **„Track“**) e-maily a schůzky z Outlooku ke konkrétním záznamům v CRM (např. ke Klientovi, Obchodnímu případu, Zakázce atd.).

Jakmile je položka „sledována“, stává se součástí historie (časové osy) daného záznamu v CRM.

## 1. Oboustranná synchronizace schůzek
Synchronizace kalendáře zajišťuje, že máte vždy přehled o plánovaných aktivitách jak v CRM, tak ve vašem Outlook kalendáři.

### A) Schůzka vytvořená v CRM se automaticky propíše do Outlooku
Tento proces je plně automatický a je základem plánování práce v CRM.

- **Proces:**
    1. V Bohemia CRM vytvoříte nový záznam typu **„Schůzka“**.
    2. Vyplníte předmět, povinné a volitelné účastníky (kolegy i externí kontakty), čas a místo konání.
    3. Schůzku **„Nastavíte týkající se“** konkrétního záznamu (např. Obchodního případu „Tvorba nového webu“ pro Klienta ABC s.r.o.).
    4. Po uložení schůzky v CRM systém automaticky:
        - Odešle pozvánky všem účastníkům.
        - Vytvoří událost ve vašem Outlook kalendáři i v kalendářích pozvaných kolegů.
- **Výhoda:** Všichni zúčastnění mají schůzku okamžitě v kalendáři a vy máte zároveň záznam o plánované aktivitě na časové ose příslušného klienta nebo obchodního případu v CRM.

### B) Napárovaná schůzka z Outlooku se propíše do CRM
Tento postup použijete, když schůzku vytváříte přímo v Outlooku (např. přijmete pozvánku od klienta).

- **Proces:**
    1. Vytvořte nebo přijměte schůzku ve svém Outlook kalendáři.
    2. Otevřete detail schůzky a v horní liště klikněte na ikonu **Bohemia CRM**.
    3. Otevře se panel doplňku. Zde uvidíte možnost **„Nastavit Týká se“**.
    4. Do vyhledávacího pole zadejte název klienta, obchodního případu, zakázky nebo jiného záznamu, ke kterému chcete schůzku přiřadit.
    5. Vyberte správný záznam ze seznamu.
    6. Doplněk potvrdí, že schůzka je nyní „sledována“.
- **Výsledek:** Schůzka se okamžitě objeví na časové ose vybraného záznamu v Bohemia CRM. Celá historie komunikace tak zůstává kompletní.

## 2. Synchronizace úkolů z CRM do Microsoft To Do a Planneru
Propojení Bohemia CRM s ekosystémem Microsoft 365 umožňuje synchronizovat úkoly, které vám byly přiděleny.

- **Proces:**
    1. V Bohemia CRM je vytvořen záznam typu **„Úkol“** (např. „Zavolat klientovi ohledně specifikace“ na kartě Obchodního případu).
    2. Tento úkol je v CRM přiřazen vám jako „Vlastníkovi“.
    3. Díky propojení se tento úkol automaticky objeví ve vaší aplikaci **Microsoft To Do**.
    4. Pokud používáte **Microsoft Planner**, úkol se rovněž zobrazí v sekci **„Přiřazeno mně“**.
- **Výhoda:** Všechny své pracovní úkoly, ať už pocházejí z CRM nebo odjinud, vidíte na jednom místě a můžete si lépe plánovat den.

## 3. Práce s e-maily: Sledování a párování
Správné párování e-mailů je klíčové pro udržení přehledné historie komunikace v CRM.

### A) Jak funguje přeposílání a riziko duplicitních záznamů
Když je e-mail jednou „sledován“ a napárován k záznamu v CRM, systém si tuto konverzaci pamatuje. Pokud však více uživatelů sleduje stejný e-mail, může dojít k duplicitě.

- **Scénář:**
    1. Obdržíte e-mail od klienta, na kterém jste v kopii vy i váš kolega.
    2. Vy otevřete doplněk a napárujete e-mail k **Obchodnímu případu XYZ**. E-mail se objeví na časové ose v CRM.
    3. Váš kolega, který neví, že jste to již udělal, udělá totéž. Napáruje stejný e-mail ke stejnému **Obchodnímu případu XYZ**.
    4. **Výsledek:** Na časové ose v CRM se nyní tento e-mail objeví **dvakrát**.
- **Doporučení a řešení:**

- V týmu se domluvte, kdo je zodpovědný za párování komunikace u konkrétních obchodních případů či zakázek (obvykle vlastník záznamu).
- Před párováním si rychle zkontrolujte časovou osu v CRM, zda tam již e-mail není.

### B) Sledovat (Track) vs. Zrušit sledování (Untrack)
- **Sledovat (Track / Nastavit Týká se):**
    - Kliknutím na toto tlačítko propojíte vybraný e-mail (a celou budoucí konverzaci v tomto vlákně) s konkrétním záznamem v CRM.
    - Všechny odpovědi v tomto e-mailovém vlákně se budou **automaticky párovat ke stejnému záznamu**. To je užitečné pro souvislou komunikaci, ale může být i nevýhodné (viz další bod).
- **Zrušit sledování (Untrack):**
    - Tímto tlačítkem zrušíte propojení mezi e-mailovou konverzací a záznamem v CRM.
    - E-mail zmizí z časové osy v CRM.
    - **Důležité:** Další odpovědi v tomto vlákně se již nebudou automaticky párovat.

### C) Jak ukončit sledování vlákna a napárovat jen jeden e-mail jinam
Často se stává, že e-mailová konverzace začne o jednom tématu (např. Obchodní případ) a postupně se stočí k jinému (např. konkrétní Servisní zakázka). V takovém případě nechcete celé vlákno párovat k oběma záznamům.

- **Proces:**
    1. Máte e-mailové vlákno, které je automaticky sledováno a párováno např. k **Obchodnímu případu A**.
    2. V tomto vlákně přijde nová odpověď, která se týká už **Zakázky B**.
    3. Otevřete panel Bohemia CRM. Uvidíte, že konverzace je sledována k **Obchodnímu případu A**.
    4. Klikněte na možnost **„Zrušit sledování“ (Untrack)**. Tím se přeruší automatické párování celého vlákna.
    5. Nyní vyberte v Outlooku **pouze ten jeden konkrétní e-mail**, který se týká **Zakázky B**.
    6. Znovu otevřete panel Bohemia CRM a klikněte na **„Nastavit Týká se“**.
    7. Vyhledejte a vyberte **Zakázku B**.
- **Výsledek:** Dosáhli jste toho, že původní část konverzace je u Obchodního případu A, automatické sledování bylo přerušeno a pouze jeden relevantní e-mail byl ručně přiřazen k Zakázce B.

## 4. Zlaté pravidlo: Kdy je lepší kopírovat než párovat
Párování celých e-mailových konverzací může časovou osu v CRM znepřehlednit. Často obsahuje mnoho nerelevantních zpráv („Děkuji“, „Rozumím“, „Souhlasím“).

## Doporučený postup pro klíčové informace
1. Místo párování celého e-mailu si z něj **zkopírujte jen tu nejdůležitější část** (např. "Klient finálně potvrdil technickou specifikaci a odsouhlasil navýšení ceny o 10 000 Kč.").
2. Přejděte přímo do Bohemia CRM na kartu příslušného klienta, obchodního případu nebo zakázky.
3. Na časové ose vytvořte nový záznam typu **„Komunikace“** nebo **„Poznámka“**.
4. Do popisu vložte zkopírovaný text a uložte.

## Proč je to lepší?
- **Přehlednost:** Na časové ose jsou jen klíčová a akční sdělení.
- **Rychlost:** Kdokoli si otevře záznam v CRM, okamžitě vidí souhrn důležitých bodů a nemusí pročítat desítky e-mailů.
- **Kvalita dat:** Udržujete CRM čisté a plné hodnotných informací.

Správným používáním doplňku App for Outlook se vaše efektivita výrazně zvýší a Bohemia CRM se stane ještě mocnějším nástrojem pro řízení vztahů se zákazníky.
