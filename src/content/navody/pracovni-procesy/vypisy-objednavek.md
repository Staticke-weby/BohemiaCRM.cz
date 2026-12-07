---
title: "Jak pracovat se zobrazeními (výpisy) Objednávek"
description: "Jak v Bohemia CRM pracovat se zobrazeními (výpisy) objednávek: zobrazení, filtrování, řazení a hromadné akce."
poradi: 100
vMenu: "Výpisy objednávek"
---

vstupujete do světa Bohemia CRM, nástroje, který je navržen tak, aby vám nejen usnadnil práci, ale především vám pomohl dosahovat mimořádných výsledků. Každý den jednáte s klienty, od malých kaváren po velké hotelové řetězce, a vaším cílem je poskytnout jim ten nejlepší produkt a servis. Bohemia CRM je váš partner na této cestě.

Tento návod vás provede klíčovou součástí vaší každodenní práce: efektivní správou objednávek. Naučíte se, jak si přizpůsobit zobrazení dat tak, abyste měli vždy okamžitý přehled o tom nejdůležitějším. Ovládnutí těchto postupů vám ušetří čas, pomůže vám lépe plánovat a ve výsledku uzavřít více obchodů a poskytnout špičkový servis. Pojďme na to!

## Pracovní proces: Jak mistrovsky pracovat se zobrazeními objednávek
Zobrazení v CRM je v podstatě váš osobní filtr na všechna data. Umožňuje vám rychle zobrazit přesně ten výsek informací, který právě potřebujete, aniž byste se museli probírat desítkami či stovkami irelevantních záznamů.

## 1. Seznámení se základním zobrazením
Po přechodu do modulu **Objednávky** uvidíte výchozí zobrazení, například „Objednávky - Otevřené“. Jedná se o seznam aktivních objednávek, který obsahuje klíčové sloupce:

- **Kód Objednávky:** Unikátní identifikátor každé objednávky.
- **Název:** Stručný a jasný popis objednávky. Např. „Instalace kávovaru La Cimbali M26“ nebo „Pravidelný servis Franke A600 - Hotel Imperial“.
- **Fáze:** Aktuální stav, ve kterém se objednávka nachází (např. 1. Vytvoření, 2. Zpracování, 3. Fakturace).
- **Klient:** Název společnosti nebo jméno zákazníka, ke kterému se objednávka váže.
- **Cena bez DPH:** Finanční hodnota objednávky.
- **Datum fakturace / Datum splatnosti:** Důležité termíny pro účetní oddělení.
- **Vytvořeno:** Datum a čas založení záznamu.
- **Vlastník:** Obchodník nebo technik zodpovědný za objednávku.

## 2. Využití předdefinovaných systémových zobrazení
CRM vám nabízí sadu připravených zobrazení pro nejčastější situace. Mezi nimi můžete snadno přepínat.

## Postup
1. Klikněte na název aktuálního zobrazení (např. **„Objednávky - Otevřené“**).
2. Rozbalí se nabídka, kde si můžete vybrat jiné zobrazení.

## Příklady z praxe
- **Potřebujete vidět všechny své rozpracované objednávky?**
    - Zvolte zobrazení **„Objednávky - Moje Otevřené“**. Zobrazí se pouze ty otevřené objednávky, kde jste vy uvedeni jako „Vlastník“.
- **Chcete si na konci měsíce zkontrolovat, za co už klienti zaplatili?**
    - Zvolte **„Objednávky - Uhrazené“**.
- **Chcete se podívat na přehled objednávek z minulého týdne pro poradu týmu?**
    - Zvolte **„Objednávky - Za minulý týden“**.
- **Hledáte starší, již uzavřenou objednávku?**
    - Zvolte **„Objednávky - Všechny“** a použijte vyhledávání.

## 3. Rychlé filtrování a třídění aktuálního zobrazení
I v rámci jednoho zobrazení můžete data rychle upravovat, aniž byste měnili jeho podstatu.

- **Třídění:** Kliknutím na záhlaví libovolného sloupce (např. „Cena bez DPH“ nebo „Datum splatnosti“) seřadíte záznamy vzestupně či sestupně.
- **Rychlé vyhledávání:** Použijte pole **„Rychle najít“** v pravé horní části seznamu pro fulltextové vyhledávání napříč všemi záznamy v aktuálním zobrazení.
- **Pokročilý filtr:** Pro detailnější filtrování klikněte na tlačítko **„Upravit filtry“**. Otevře se panel, kde můžete definovat přesné podmínky.

## Příklad z praxe: Hledání velkých B2B objednávek
*Chcete najít všechny otevřené objednávky na nové kávovary (ne servis) pro firemní klienty s hodnotou nad 150 000 Kč.*

1. Ujistěte se, že máte aktivní zobrazení „Objednávky - Otevřené“.
2. Klikněte na **„Upravit filtry“**.
3. Přidejte podmínku: Cena bez DPH | Je větší než | 150000.
4. Přidejte druhou podmínku: Název | Neobsahuje data | servis.
5. Aplikujte filtr. Zobrazí se vám přesně ty objednávky, které hledáte.

## 4. Vytvoření a správa vlastního osobního zobrazení
Největší síla CRM spočívá v přizpůsobení. Vytvořte si vlastní zobrazení, které bude přesně odpovídat vašim potřebám.

## Příklad z praxe: Vytvoření zobrazení „Moje B2B instalace tento měsíc“
*Jste obchodník a chcete mít neustálý přehled o instalacích nových kávovarů u firemních klientů naplánovaných na tento měsíc, které máte na starost.*

## Postup
1. Začněte z existujícího zobrazení, které je vašemu cíli nejblíže, například **„Objednávky - Moje Otevřené“**.
2. Klikněte na **„Upravit filtry“** a nastavte podmínky:
    - Vlastník | Rovná se | Aktuální uživatel (tato podmínka už tam pravděpodobně bude).
    - Název | Obsahuje data | Instalace.
    - Datum fakturace | Tento měsíc.
3. Nyní upravíme sloupce. Klikněte na **„Upravit sloupce“**. Můžete přidat sloupce, které vás zajímají (např. telefonní kontakt na klienta) a odebrat ty, které nepotřebujete. Seřaďte je přetažením.
4. Nyní, když máte zobrazení nastavené, klikněte na šipku dolů u názvu zobrazení a zvolte **„Uložit jako nové zobrazení“**.
5. Pojmenujte ho výstižně, např. **„Moje B2B instalace tento měsíc“**, a uložte.

Toto zobrazení nyní najdete ve svém seznamu a můžete jej kdykoliv jedním klikem aktivovat. Můžete si ho dokonce nastavit jako výchozí, pokud je to váš primární pracovní pohled.

## Další postup v životním cyklu
Správa zobrazení objednávky je klíčový krok, ale práce zde nekončí. Jakmile je objednávka ve fázi realizace, typicky z ní vzniká **Zakázka**. V modulu Zakázky pak servisní technici plánují konkrétní termíny instalace nebo servisu, přiřazují si práci a sledují historii zásahů na konkrétním **Zařízení** (kávovaru) u klienta. Po dokončení zakázky se stav objednávky aktualizuje a přechází do fáze fakturace a úhrady.

## Zlatá pravidla
1. **Data jsou váš poklad – udržujte je čistá.** Správně vyplněný název, fáze a cena objednávky jsou základem pro funkční filtrování a přehledy.
2. **Vytvořte si 2-3 osobní zobrazení, která používáte denně.** Nezahlcujte se desítkami pohledů. Méně je někdy více.
3. **Nastavte si nejčastější pohled jako výchozí.** Ušetříte si tak každé ráno jeden klik.
4. **Sdílejte užitečná zobrazení s týmem.** Pokud vytvoříte pohled, který může pomoci i kolegům, využijte funkci „Spravovat a sdílet zobrazení“. Týmová práce začíná sdílením informací.

## Výjimky
- **Systémová vs. Osobní zobrazení:** Pamatujte, že systémová zobrazení (ta, která jsou v CRM od začátku) nemůžete smazat ani trvale změnit. Vaše uložené filtry a sloupce se projeví pouze jako vaše osobní zobrazení.
- **Oprávnění:** Možnost upravovat a sdílet zobrazení může být omezena vašimi uživatelskými právy. Pokud vám některá z výše uvedených možností chybí, obraťte se na svého CRM administrátora.
- **Funkce „Odstranit“:** Buďte opatrní při používání tlačítka „Odstranit“. Smazání objednávky je ve většině případů nevratná akce. Pokud chcete objednávku pouze zneaktivnit (např. byla stornována), použijte k tomu určené stavy nebo fáze procesu.
