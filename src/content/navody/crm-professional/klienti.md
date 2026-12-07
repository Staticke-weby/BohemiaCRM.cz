---
title: "Správa klientů"
description: "Jak v Bohemia CRM Professional založit a spravovat klienty, co najdete na jednotlivých záložkách karty klienta a jak načíst nebo hromadně aktualizovat údaje z registru ARES."
poradi: 10
vMenu: "Klienti"
---

## Vytvoření a správa Klientů

::videonavod{url="https://docs.google.com/videos/d/1EqRlQN46Qr21KdDPyIqRmKUHgmecCfxnxYnwD4-7zF4/edit?usp=sharing" nazev="Vytvoření a správa Klientů"}

Menu > oblast Adresář > Klienti

### Vytvoření Klienta

Vytvoření klienta přes tlačítko „+ Nový“

Otevře se formulář, kde vyplníme název klienta – jméno a příjmení, nebo název firmy

Pokud se jedná o firmu, vyplníme také IČO a přepnutím „Načíst data z ARES“ můžeme využít načtení dat z Registru ekonomických subjektů ARES. Tímto se upřesní název firmy a doplní adresa sídla, DIČ a plátcovství DPH.

Stiskneme „Uložit“, čímž se nám aktivují další pole. Pokud načítáme data z ARES, tak se na pozadí spustí automatizace trvající asi 10 sekund, a po této době stiskneme tlačítko „Aktualizovat“ abychom načtená data viděli.

Nyní můžeme doplnit další údaje jako e-mail, telefon, web, kontaktní adresu apod. a údaje Uložit.

### Správa Klientů

Výpis všech klientů je středobod vaší databáze zákazníků.

Kliknutím na název klienta si otevřete jeho detailní kartu.

Údaje zde můžete upravovat, a pro uložení stisknout tlačítko „Uložit“

### Záložka Souhrn

Nacházíme se na záložce Souhrn, která má tyto oblasti:

- Informace o klientovi – základní informace s názvem a kontakty
- Adresa (sídlo)
- Kontaktní adresa
- Další kontaktní osoby – možnost přidat jednotlivé osoby ve firmě klienta a k nim kontakty
- Nadřazený obchodní vztah – můžete přiřadit nadřazený vztah tomuto vztahu, lze tvořit hierarchie klientů
- Sídlo na interaktivní mapě
- Časová osa aktivit – kdy a co jste s klientem komunikovali a úkoly na klientovi, e-maily, schůzky a co je v plánu, poznámky
- Karta primární kontaktní osoby – primární kontaktní osoba u klienta
- Obchodní případy – seznam otevřených obchodních případů s klientem a možnost přidání nového
- Objednávky – seznam otevřených objednávek s klientem a možnost přidání nové
- Nabídky – seznam otevřených nabídek pro klienta a možnost přidání nové
- Kdo záznam naposledy upravil

### Záložka „Obchodní případy“

Seznam „Otevřených obchodních případů“ a „Dokončených obchodních případů“ s klientem.

Pomocí „+ Nový záznam Obchodní případ“ můžete pro klienta vytvořit nový obchodní případ.

### Záložka „Nabídky a Objednávky“

Oblast se seznamem „Nabídek“

Oblast se seznamem „Objednávek“

Oblast se seznamem „Neaktivních nabídek a Objednávek“

### Záložka „Podrobnosti“

Oblast „Profil firmy“ – evidence typu vztahu klienta (zákazník, konkurent, partner, …), odvětví klienta, popis klienta, logo klienta

Oblast „Podřízené obchodní vztahy“ – seznam podřízených klientů. Můžete přiřadit klienta, který je tomuto klientovi podřízený, například dceřiné firmy. Lze tvořit hierarchie klientů.

Oblast „Kontaktní předvolby“ – evidence klientových preferencí, jaký kontakt upřednostňuje.

Oblast „Fakturace“ – fakturační předvolby, úvěrový limit, platební předvolby

Oblast „Doprava“ – předvolby pro doručení, způsob doručení, dodací podmínky

### Záložka Související

Zobrazení všech typů záznamů souvisejících s tímto záznamem

Související Dokumenty – úložiště souborů a dokumentů vázaných na klienta

Související Obchodní případy – zobrazení s možností filtrování (Otevřené, Dokončené, Moje, Neaktivní, Získané, Ztracené, …) a grafů.

Související Nabídky a Objednávky - zobrazení s možností filtrování (Otevřené, Dokončené, Neaktivní, Moje, …) a grafy

Související Aktivity – výpis aktivit na časové ose s možností hromadných akcí, filtrováním a grafy

Související Kontaktní osoby - zobrazení s možností filtrování

Související Doručovací adresy – správa doručovacích adres pro daného klienta

### Oblast se součtem hodnoty a počtu objednávek

Rychlé zjištění kolik toho máme s klientem za sebou a zdali jej máme upřednostňovat.

## Načtení a aktualizace dat z registru ARES

::videonavod{url="https://docs.google.com/videos/d/1xr9WjBRO2QcxdVwuYkHjBE9kOd2F9v1RtrrrOlAYmHE/edit?usp=sharing" nazev="Načtení a aktualizace dat z registru ARES"}

BohemiaCRM, jako součást ekosystému Microsoft 365, umožňuje efektivní práci s daty z ARES (Administrativní registr ekonomických subjektů). Tento návod vás provede procesem načítání a aktualizace dat pro vaše klienty.

### Co je ARES?

ARES je automatický registr ekonomických subjektů, který poskytuje oficiální a aktuální informace o podnikatelských subjektech v České republice.

### Načtení dat z ARES pro nového klienta

1. Při zakládání nového klienta zadejte jeho IČO.
2. Zapněte přepínač „Načíst data z ARES“.
3. Stiskněte tlačítko „Uložit“.
4. Vyčkejte přibližně 10 sekund, během kterých probíhá načítání dat na pozadí.
5. Stiskněte tlačítko „Aktualizovat“ pro obnovení zobrazení dat.
6. Zkontrolujte časovou osu klienta. Měla by se zde objevit informace o aktualizaci dat z ARES.
7. Posuvník „Načíst data z ARES“ by se měl vrátit do výchozí neaktivní pozice.
8. Nyní můžete doplnit další údaje ke klientovi.

### Aktualizace dat z ARES pro existujícího klienta

1. Otevřete záznam existujícího klienta.
2. Postupujte stejně jako u nového klienta:
    - Zapněte přepínač „Načíst data z ARES“.
    - Stiskněte „Uložit“.
    - Počkejte přibližně 10 sekund.
    - Stiskněte „Aktualizovat“ pro obnovení zobrazení.

### Hromadná aktualizace dat klientů z ARES

1. Přejděte do výpisu klientů.
2. Vyberte klienty, které chcete aktualizovat.
3. Stiskněte tlačítko „Upravit“.
4. Ve zobrazeném formuláři zapněte přepínač „Načíst data z ARES“.
5. Potvrďte akci.
6. Aktualizace proběhne na pozadí pro všechny vybrané klienty.
7. Na časové ose každého aktualizovaného klienta se objeví informace o provedené aktualizaci z ARES.

Tento postup vám umožní efektivně udržovat aktuální a přesná data o vašich klientech v systému BohemiaCRM. Pravidelná aktualizace dat z ARES zajistí, že vždy pracujete s nejnovějšími dostupnými informacemi o vašich obchodních partnerech.
