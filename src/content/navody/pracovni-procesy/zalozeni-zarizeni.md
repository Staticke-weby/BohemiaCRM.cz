---
title: "Jak založit nové Zařízení (a Pravidlo vytváření zakázek)"
description: "Jak v Bohemia CRM založit nové zařízení a nastavit pravidlo pro automatické vytváření zakázek (servisů a revizí)."
poradi: 150
vMenu: "Založení zařízení"
---

Vážení kolegové, obchodní a servisní experti,

představujeme vám klíčový pracovní postup v našem systému Bohemia CRM, který vám umožní nejen efektivně spravovat naši databázi kávovarů, ale také proaktivně budovat dlouhodobé vztahy s klienty a zajistit jim prémiovou péči. Správná evidence zařízení a automatizace servisu jsou základem pro špičkový zákaznický servis a stabilní růst našeho byznysu.

Pojďme se společně podívat, jak tento proces přeměnit na vaši konkurenční výhodu!

## Pracovní postup: Evidence nového kávovaru a nastavení pravidelné údržby
Tento návod vás provede procesem založení nového zařízení (kávovaru) v CRM po jeho prodeji a instalaci u klienta. Následně nastavíme pravidlo pro automatické vytváření servisních zakázek, čímž zajistíme, že na žádného klienta a jeho stroj nezapomeneme.

## Krok 1: Založení nového zařízení
Po úspěšné instalaci kávovaru u klienta je vaší první a nejdůležitější misí precizní záznam do naší společné databáze.

1. **Navigace:** V levém navigačním panelu přejděte do sekce **REALIZACE A SERVIS** a klikněte na modul **Zařízení**.
2. **Vytvoření záznamu:** V horní liště klikněte na tlačítko **+ Nový**. Otevře se vám formulář pro nové zařízení.
3. **Vyplnění detailů zařízení (karta „Souhrn“):** Pečlivě vyplňte všechny klíčové informace. Každý údaj má svůj význam pro budoucí obchodní i servisní příležitosti.
    - **Název:** Zadejte popisný název, ideálně kombinaci modelu a klienta.
        - *Příklad:* Kávovar La Marzocco Linea PB - Kavárna U Zlatého Zrna
    - **Klient:** Pomocí lupy vyhledejte a přiřaďte existujícího klienta (firmu nebo domácnost), u kterého je zařízení instalováno.
        - *Příklad:* Kavárna U Zlatého Zrna s.r.o.
    - **Kontaktní osoba:** Přiřaďte hlavní kontaktní osobu u klienta, která řeší provoz kávovaru.
        - *Příklad:* Pan Jan Novák
    - **Místo:** Zvolte konkrétní místo (provozovnu, kancelář), kde je zařízení fyzicky umístěno. Toto je klíčové pro plánování výjezdů techniků.
        - *Příklad:* Provozovna Praha 1
    - **Model:** Uveďte přesný model kávovaru.
        - *Příklad:* Linea PB AV 2-Group
    - **Sériové číslo:** Pečlivě opište sériové číslo ze štítku kávovaru. Je to unikátní identifikátor pro záruční i pozáruční servis.
        - *Příklad:* LM12345CZ-2025
    - **Datum instalace:** Zadejte datum, kdy byl kávovar uveden do provozu.
    - **Hlavní technik:** Přiřaďte technika, který provedl instalaci nebo bude mít zařízení primárně na starosti.
        - *Příklad:* Karel Servisní
    - **Vlastník:** Systém automaticky předvyplní vás jako vlastníka záznamu.
4. **Uložení záznamu:** Klikněte na tlačítko **Uložit** v levém horním rohu. Tím se záznam uloží a aktivují se další záložky pro přidávání souvisejících informací (Nabídky, Servisní historie atd.).

## Krok 2: Vytvoření pravidla pro automatickou tvorbu zakázek
Nyní, když máme kávovar pevně v evidenci, zajistíme mu pravidelnou péči. Automatizací tohoto kroku šetříme čas a eliminujeme riziko lidské chyby.

1. **Přepnutí na záložku:** V otevřeném záznamu zařízení klikněte na kartu **Pravidla zakázek**.
2. **Nové pravidlo:** Klikněte na **+ Nový záznam typu Pravidlo…**. Otevře se formulář pro definici pravidla.
3. **Definice pravidla:** Nastavte parametry pro automatické generování servisních úkolů.
    - **Název zakázky:** Zadejte srozumitelný název pravidla.
        - *Příklad:* Pravidlo - Roční servis La Marzocco
    - **Typ zakázky:** Z rozbalovací nabídky vyberte typ práce.
        - *Příklad:* Servis (další možnosti mohou být Revize, Kontrola atd.)
    - **Termín:** Zadejte datum a čas, kdy má být **první** servisní zakázka dle tohoto pravidla vytvořena.
        - *Příklad:* 10.09.2025 10:00 (rok po instalaci)
    - **Doba trvání:** Odhadněte časovou náročnost servisního úkonu v hodinách.
        - *Příklad:* 3,5 hod
    - **Opakování:** Zvolte frekvenci servisu. Pro profesionální kávovary je standardem pravidelná údržba.
        - *Příklad:* Ročně (na výběr je také Měsíčně, Kvartálně, Pololetně)
    - **Den v týdnu:** Určete preferovaný den pro servis.
        - *Příklad:* Pondělí
    - **Kolikátý v měsíci:** Specifikujte, který týden v měsíci se má zakázka plánovat.
        - *Příklad:* První (výsledkem je tedy „první pondělí“ v daném měsíci opakování)
    - **Popis zakázky:** Vytvořte stručný, ale výstižný popis práce pro technika. Bude se automaticky propisovat do každé vygenerované zakázky.
        - *Příklad:* Roční preventivní servis: odvápnění, kontrola tlaku, výměna těsnění hlavy, čištění odpadů.
    - **Poznámka k pravidlu:** Zde můžete uvést interní informace, které se nepropisují do zakázky.
        - *Příklad:* Klient preferuje dopolední hodiny, volat týden předem.
4. **Uložení pravidla:** Klikněte na **Uložit a zavřít**.

**Hotovo!** Právě jste nejen zaevidovali nový kávovar, ale také jste nastavili inteligentní automat, který bude v budoucnu pracovat za vás. Systém Bohemia CRM nyní automaticky vytvoří a naplánuje servisní zakázku každý rok, přesně dle vámi zadaných parametrů.

## Další postup v životním cyklu
- **Vytvořená zakázka:** V určený čas se v modulu **Zakázky** automaticky objeví nový úkol s popisem, který jste definovali, a bude přiřazen ke správnému zařízení a klientovi.
- **Plánování a realizace:** Manažer servisu přiřadí zakázku konkrétnímu technikovi a naplánuje přesný termín výjezdu.
- **Servisní historie:** Po dokončení práce technik označí zakázku jako „Hotová“. Ta se automaticky propíše do karty **Servisní historie** u daného zařízení. Máte tak okamžitě dokonalý přehled o všech provedených zásazích.
- **Fakturace:** Z dokončené zakázky lze v případě placeného servisu snadno vytvořit objednávku a podklady pro fakturaci.

## Zlatá pravidla
1. **Konzistence je klíč:** Používejte jednotnou a srozumitelnou terminologii v názvech zařízení i pravidel.
2. **Detailnost se vyplácí:** Čím podrobnější informace zadáte (sériová čísla, specifikace), tím snazší bude budoucí servis a prodej příslušenství.
3. **Vždy propojujte:** Dbejte na správné propojení zařízení s Klientem a Místem. Předejdete tak zmatkům a duplicitám.
4. **Důvěřuj, ale prověřuj:** Pravidelně kontrolujte automaticky vytvořené zakázky, abyste se ujistili, že vše funguje dle očekávání.
5. **Historie je poklad:** Důsledně evidujte všechny servisní zásahy. Kompletní servisní historie zvyšuje hodnotu zařízení i důvěru klienta.

## Výjimky
- **Mimořádný servis (porucha):** Pokud klient nahlásí poruchu, zakládá se nová, jednorázová zakázka typu „Servis“ přímo z karty zařízení. Nevytváří se pro ni pravidlo.
- **Přesun zařízení:** Pokud klient přestěhuje kávovar na jinou provozovnu, je nutné v CRM aktualizovat pole **Místo** na kartě zařízení.
- **Vyřazení zařízení:** Pokud je zařízení odepsáno nebo odprodáno, ne mažte záznam! Použijte funkci **Deaktivovat**. Záznam zmizí z aktivních přehledů, ale jeho historie zůstane pro budoucí analýzy zachována.
- **Změna majitele:** V případě, že klient kávovar prodá, stačí na kartě zařízení změnit pole **Klient** na nového majitele. Celá servisní historie tak přehledně přejde pod nový účet.
