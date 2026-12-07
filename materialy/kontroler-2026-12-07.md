# Raport Kontrolera — 07.12.2026 (poniedziałek)

> **Tydzień po Black Friday nie opadł: 233 kliknięcia z Polski (33,3 dziennie), tydzień temu 202.** Okno 28 dni
> **19,4** dziennie — tydzień temu 12,8, miesiąc temu 8,2. Dalej robią to huby (182) przez ChatGPT (65%) i slajder
> na stronie głównej (48); teksty 1, prezentowniki 1. Empik zebrał 111 kliknięć i dał **jedną** transakcję;
> Media Expert 39 kliknięć i **6 konwersji** — Performers ma już **30 oczekujących za 380,51 zł**, najstarsza
> z 3 października (65 dni), zatwierdzonych od września nic. Decyzja 1.

> **Boty: 20 905 odrzuconych kliknięć w tygodniu — rekord, 3,8× więcej niż tydzień temu**, z Brazylii, USA,
> Argentyny, Wietnamu, Bangladeszu i Pakistanu; filtr przepuścił 248 „ludzi", żaden spoza Polski ze strony głównej.
> **Smyk: blokada bota puściła** (Łowca 04.12, próbka Kontrolera 07.12: 0 blokad na 12) — piątkowy odczyt włączony
> z powrotem, Firecrawl kosztował jeden przebieg (704 kredyty, 01.12). Scout wprowadził w tydzień **94 zestawy
> fali 2027**, Piotr dał 15 tekstów i 110 kart P07. Panel GSC bez odczytu 31 dni.

---

## Kto co robi

**Decyzja 1: Performers (Media Expert) ma 30 oczekujących konwersji za 380,51 zł (sprzedaż 30 116 zł), najstarsza z 03.10 — 65 dni; trzy wrześniowe zatwierdził po ~60 dniach, od tamtej pory ani jednej. W tym 9 998 zł z 16.10 (199,96 zł prowizji) i 10 477 zł z 29.11 (41,91 zł).**
**Mamy?** — częściowo: API pokazuje statusy, nie powód; `getStats` (zatwierdzone) od września stoi na 13,06 zł.
**Zrobić:** — w panelu Performers (Raporty → Konwersje, oferta 1860) sprawdzić status walidacji i napisać do opiekuna programu jedno pytanie: jaki jest cykl zatwierdzania konwersji ME i czy dwie duże (9 998 i 10 477 zł) nie czekają na zwrot; odpowiedź do rejestru afiliacji (`performers.uwagi`).
**Kto:** — Marek (panel)

**Decyzja 2: Scout od 06.12 ma skrypt `nowosci-do-panelu.mjs` (lista „do opisania" dla Piotra w panelu), ale jego prompt go nie wywołuje — Piotr widzi w panelu nowości tylko do stanu odtworzonego z gita 06.12, a od tego czasu Scout dopisał 17 zestawów (Creator 3-w-1 i BrickHeadz, 07.12).**
**Mamy?** — częściowo: skrypt, plik `materialy/nowosci-do-opisania.json` i zakładka panelu działają; brakuje jednej linii w prompcie Scouta.
**Zrobić:** — wkleić treść `materialy/scout-regula-nowosci-do-panelu.md` do rozmowy Scouta („LEGO 05:00 — Scout nowości"), jak prosił wpis CODE z 06.12.
**Kto:** — Marek (panel)

**Decyzja 3: `/zapowiedzi-lego-2027/` miała 01.12 komplet (41 pozycji), a od 02.12 Scout dopisał 94 zestawy fali 2027 (City 21, Friends i Disney 21, Creator i BrickHeadz 17, Minecraft i Star Wars 13, Ninjago 9, Cutelings 7…), których strona nie ma; fanklockow ma 30 osobnych stron „zapowiedzi 2027" per seria, my jedną zbiorczą.**
**Mamy?** — częściowo: dane kompletne (`sety.json`, huby, 110 kart P07), strona zbiorcza o tydzień za danymi — ten sam rozjazd co 07.11 i 01.12, bo tabel nie generuje build.
**Zrobić:** — decyzja o architekturze na styczeń: (a) jedna strona zbiorcza z tabelami generowanymi z `sety.json` przy buildzie (Code, bez decyzji treściowych), albo (b) do tego podstrony per seria `/zapowiedzi-lego-2027/<seria>/` dla serii z ≥8 pozycjami (City, Friends, Disney, Creator, Ninjago, Speed Champions, Botanicals, Minecraft) — pod frazy „zapowiedzi LEGO 2027 Ninjago", które dziś zbiera konkurencja. (a) i tak jest warunkiem (b).
**Kto:** — Marek (decyzja), wykonanie Code

**Empik: 227 polskich kliknięć w 30 dni i 4 transakcje Tradedoublera (1,8%); Media Expert: 121 kliknięć i 22 konwersje Performers (18%). Nie wiemy, czy kliknięcia Empiku dochodzą do Tradedoublera — `prowizje-raport.mjs` czyta tylko transakcje.**
**Mamy?** — częściowo: dla Performers liczymy co tydzień nasze kliknięcia wobec ich licznika (82–94%); dla TD nie liczymy wcale.
**Zrobić:** — w `scripts/prowizje-raport.mjs` dopisać odczyt kliknięć per program z Publisher API Tradedoublera (raport kliknięć za okno `--dni`) i wypisać je obok transakcji; Kontroler doda tabelę „TD liczy" jak dla Performers.
**Kto:** — Code (skrypt)

**Trzy nowe sprzeczności dat premier w kartach P07 Piotra wobec `sety.json`: 43332 Judy i Nick — `opis` „1 stycznia 2027", karta (FAQ) „1 marca 2027"; 75467 Plakat „Nowa nadzieja" — `opis` „1 stycznia", karta „4 stycznia 2027"; 77259 Audi R26 — karta „1 marca 2026", recenzja „grudnia 2026" (to drugie wygląda na frazę o cenach, nie o premierze — fałszywy alarm parsera do potwierdzenia).**
**Mamy?** — częściowo: obie wersje w naszych plikach; `opis` idzie do JSON-LD huba, karta do treści tej samej strony.
**Zrobić:** — 43332 i 75467: sprawdzić datę na Bricksecie/lego.com i poprawić przegrany plik (`karty_setow.json` albo `sety.json` `opis`); 77259: jeśli to „ceny z grudnia 2026", nauczyć `swiezosc-tekstow.mjs` pomijać daty bez dnia w zdaniach o cenach. Do tego 80122/80123 (trzeci tydzień) i 11381 (szósty).
**Kto:** — Code (dane)

**Panel GSC („Strony") bez odczytu od 06.11 — 31 dni; kamień 4 stoi na 903 z danych z 23.10, sitemapa hubów ma 2 547 adresów (06.11: 1 929), a kolejka indeksacji zna 596 zaindeksowanych adresów tylko ze swojej listy.**
**Zrobić:** — odczytać raport „Strony" w panelu GSC i zapisać jak `materialy/indeksacja/gsc-strony-2026-11-06.md`.
**Kto:** — Cowork (panel) albo Marek (panel)

**Firecrawl: 3 049 → 2 112 kredytów w tygodniu bez odczytu Smyka (jedyny przebieg Smyka: 01.12, 704) — 937 kredytów zużyły odczyty Radaru (konkurencja z `maxAge: 0` od 02.12), Łowcy (karty ME) i Dane wt (listing 01.12); pula odnawia się 23.12, do tego czasu zostaje ~130 dziennie.**
**Mamy?** — częściowo: diagnoza pokazuje saldo, nikt nie liczy zużycia per skrypt.
**Zrobić:** — nic na dziś (Smyk z powrotem na curl-u, więc 704 nie wraca); Kontroler 14.12 sprawdzi saldo — jeśli spadnie poniżej 1 200, pozycja dla Code: zużycie per skrypt z nagłówków odpowiedzi API.
**Kto:** — Kontroler (następny przebieg)

**Smyk: piątkowy odczyt (`trig_01SLg8WTqDmV7GW29RJKpgpG`) włączony z powrotem 07.12 — blokada bota puściła (Łowca 04.12: 470 ofert ze świeżą datą; próbka 07.12: 0 blokad na 12 kart), pierwszy przebieg pt 11.12, koszt 0 kredytów; przy nawrocie skrypt sam przełączy się na Firecrawl do 31.12.**
**Zrobić:** — nic; zapis w historii harmonogramu i RUNBOOK.
**Kto:** — Kontroler (zrobione)

Pozostałe pozycje z dziennika — m.in. kontrola w przeglądarce z 20.11 bez wyniku (Marek), prompt Radaru — 38 pozycji
„zrobione" bez linii zamknięcia (Marek), Wydarzenia klockowe i strona „oferty miesiąca" (Radar 29.11, 04.12 — Marek),
Amazon (Radar 27.11), snippet tekstu o Botanicals (Code) — są w mailu „Zadania bez właściciela" (id `01a24faa`):
77 pozycji, Piotr 9, Marek 22, Code 45, Cowork 1.

---

## Diagnoza środowiska — 2026-12-07 08:32 UTC

**Repo**
- gałąź `kontroler` @ `0076b8b`, origin/main @ `0076b8b` — 0 commitów ponad main, 0 do nadrobienia, 0 plików niezacommitowanych
- node_modules ✓, astro ✓

**Zmienne środowiska**
- ustawione: 14/14 — komplet

**Dane**
- oferty_feed zaktualizowane: 2026-12-07
- rejestr afiliacji zaktualizowany: 2026-11-06
- import Empiku: **2026-12-07** (poniedziałek 09:28 PL, `0076b8b` — zrzut Empik + x-kom, pierwszy raz od 16.11 w poniedziałek)
- oferty: allegro 6 233, **empik 5 126 (+313)**, ceneo 1 808, lego 1 032, planetaklockow 924 (−60), mediaexpert 517 (−64), **xkom 475 (−153)**, **smyk 470 (−98, 82 wyprzedane po BF)**, mediamarkt 208, lidl 120
- rejestr Scouta (known_sets.json): **1 512/1 512 ✓ (tydzień temu 1 418 — +94, fala 2027)**

**Dostępy** *(realne wywołania, nie deklaracje)*
- cloudflare: **ok** (kliknięć 7 dni: **21 156** — tydzień temu 5 673; patrz „Ruch botów") · r2: **ok**
- tradedoubler: **ok — ROZJAZD Z REJESTREM** (Ceneo: TD ACCEPTED, rejestr `zakonczony`) — pozorny, pozycja Code z 09.11 piąty tydzień
- search_console: **ok** · adtraction: **ok** · performers: **ok**
- produkcja: **ok** (200) · link sklepu z przeglądarki: **ok** (302) · firecrawl: **ok** (2 112 kredytów — tydzień temu 3 049; pula odnawia się 23.12)

x-kom 628 → 475: zrzut z 07.12 zdjął karty niedostępne (`xkom-redirects.mjs --usun-martwe`); Media Expert 581 → 517
— niedostępne odpadają z feedu po sezonie.

---

## Cztery kamienie milowe na grudzień 2026

| Kamień | Tydzień temu (30.11) | **Dziś (07.12)** | Kierunek |
|---|---|---|---|
| **1. Zatwierdzona prowizja w każdej z 3 sieci z API** | 2 z 3 — TD, Performers | **2 z 3 — TD (12 zatwierdzonych, 90 dni), Performers (3 z września; 30 pending za 380,51 zł, 0 nowych zatwierdzeń); Adtraction 0** | bez zmian |
| **2. EPC per sklep na próbie > 1 transakcji (próg 10 EUR)** | 2 sklepy | **2 sklepy: Empik (8 tr., 531 EUR, 3 zatw.), Media Expert (3 zatw. + 30 pending)** | bez zmian |
| **3. Kliknięcia z Polski dziennie** | 28,9 (7 dni) / 12,8 (28 dni) | **33,3** (7 dni) / 31,1 (14 dni) / **19,4** (28 dni) | **w górę — drugi tydzień ponad 200** |
| **4. Zaindeksowane strony (panel GSC)** | 903 *(06.11, dane z 23.10)* | **903** *(ten sam odczyt, 31 dni)* | brak odczytu — prośba wyżej |

### Kamień 1 — Performers zbiera (30 pending), nie zatwierdza

Tradedoubler, 90 dni: 21 transakcji, 14,86 EUR, **zatwierdzone 12** (Empik 3, Ceneo 8, Lidl 1) — tydzień temu 9; nowe
zatwierdzenia to Ceneo (program zamknięty, zatwierdza stare grosze). W 7 dniach **1 transakcja Empiku** (18,13 EUR
obrotu, 0,44 EUR) na 111 polskich kliknięć. Performers: **6 nowych oczekujących w tygodniu** (1 880 zł → 20,58 zł),
razem **30 pending za 380,51 zł** (30 116 zł sprzedaży); zatwierdzone wciąż tylko trzy wrześniowe (03, 07, 14.09 —
zatwierdzone po ~60 dniach). Oczekująca z 03.10 ma 65 dni, z 16.10 (9 998 zł) 52 dni — rytm z września już nie
działa. Decyzja 1. Adtraction: 0 przy 40 polskich kliknięciach do Smyka w 30 dni (ceny Smyka znów świeże od 04.12).

### Kamień 2 — dwa sklepy, Empik próbą rozczarowującą

Empik 8 transakcji (531 EUR) na 227 kliknięć w 30 dni — 1,8%; Media Expert 22 oczekujące na 121 kliknięć — 18%.
Dziesięciokrotna różnica konwersji między dwoma sklepami z API przy podobnych koszykach (LEGO) to albo tracking
(kliknięcia Empiku nie dochodzą do TD), albo profil ruchu (ChatGPT podsyła Empik jako najtańszy, kupujący porównuje
dalej). Pozycja dla Code wyżej: policzyć kliknięcia TD.

### Kamień 3 — 33,3 dziennie, drugi tydzień ponad 200

| Okno | Kliknięć z Polski | Średnio dziennie |
|---|---:|---:|
| 7 dni | 233 | **33,3** |
| 14 dni | 435 | 31,1 |
| 28 dni | 544 | **19,4** |

Dni 30.11–06.12: 52, 28, 26, 37, 34, 16, **39**. Poprzedni tydzień 202 → 233 — po Black Friday nie było spadku, tylko
rozłożenie na tydzień. Okno 28 dni: 8,2 → 12,8 → **19,4**. Skąd: **huby 182, strona główna 48** (Empik 24, Allegro 10,
LEGO.com 6, ME 6), **artykuły 1** (`/artykuly/lego-jesien-swieta-2026-premiery/` → Empik), **prezentowniki 1**
(`/prezentowniki/na-mikolaja/` → Allegro — pierwsze kliknięcie z prezentownika od 23.11), strony serii 1.
**ChatGPT: 151 z 233 (65%)** — trzeci tydzień ten sam udział przy rosnącej liczbie (37 → 130 → 151). Google: 3 kliknięcia
na stronę w tygodniu — ruch do sklepów nie idzie z Google.

### Kamień 4 — 903, 31 dni bez odczytu

Prośba w „Kto co robi". Od tamtego odczytu sitemapa hubów urosła o 618 adresów (1 929 → 2 547).

---

## Harmonogram

**Data odczytu z konta: 07.12 07:46 CET — dzisiejsza.** 21 Routines (18 serwisu + 3 inne). **Kolizji brak** (drugi
tydzień po przesunięciu „Alertów cen" na 10:32).

Commity w 7 dniach (od 30.11 09:46): **Łowca 7, Radar 7, Kolejka indeksacji 7, Weryfikacja ofert 7, Scout 7** (01–07.12,
codziennie z commitem — fala 2027: Cutelings, Ninjago, City, Minecraft, Star Wars, Friends, Disney, Creator, BrickHeadz),
**Wycofania 1** (07.12, `4b10b21` — adnotacja do sygnału Scouta: odrzucone, jedno źródło), **Dane wt 1** (01.12,
`c629924` — Smyk wtedy jeszcze w blokadzie), **Smyk pt — wyłączony 01–07.12** (decyzja 01.12), dziś włączony.
Skrzynka Piotra: **15 nowych tekstów, 2 aktualizacje, 110 kart P07** w 7 dni, od 06.12 trzeci przebieg o 21:52.
Zrzuty Empiku i x-komu: **poniedziałek 07.12 09:28 PL** — rytm wrócił. Sesje Code (Marek): Smyk przez Firecrawl
(01.12), Zapowiedzi 2027 domknięte (01.12), panel — token tylko do odczytu dla Piotra i lista nowości od Scouta
(06.12), statystyki Google per hub `/zestaw/` z CSV dla Piotra (07.12, codziennie w zadaniu 09:17). Razem ok. 85 commitów.

---

## Archiwum dziennika

14 wpisów przeniesionych do `materialy/dziennik-archiwum-2026-11.md`; `DZIENNIK.md` 1 885 → 1 762 linii.
Wpis CODE „w toku" z 04.09 nadal zatrzymany (czternasty tydzień).

---

## Świeżość tekstów

`swiezosc-tekstow.mjs`: **153 teksty** (tydzień temu 136), **0 sprzeczności w tekstach**, 2 do sprawdzenia (77094 i 30748
w `/zapowiedzi-lego-2027/` — rejestr wyprzedza producenta). **Przestarzałe — 11** (tydzień temu 6), jedną linijką:
- `/artykuly/lego-star-wars-styczen-2027-przecieki/` (20.10) — 10 rozstrzygnięć (ósmy tydzień).
- `/artykuly/lego-ninjago-styczen-2027-przecieki/` (22.10) — 9 rozstrzygnięć z 03.12 (fala Ninjago weszła do danych).
- `/artykuly/nieoficjalnie-lego-city-na-styczen-2027-modulowy-posterunek-policji/` (19.11) — 14 rozstrzygnięć z 04.12 (fala City).
- `/artykuly/lego-speed-champions-f1-2027-jedenascie-bolidow-z-dwoma-kierowcami/` (19.11) — 11 z 20.11.
- `/artykuly/nowosci-lego-na-poczatek-2027-spider-man-hogwart-formula-1-ninjago-bmw/` (04.12) — 5 późniejszych rozstrzygnięć.
- `/artykuly/lego-star-wars-na-50-lecie-sagi-siedem-zestawow-od-1-stycznia-2027/` (04.12) — 3 (75463, 75464, 75476 z 05.12).
- `/artykuly/lego-fortnite-77084-p-1000-i-77088-guacos-tacos-oficjalnie-dwa-zestawy/` (27.11) — 2; formalność.
- `/artykuly/nieoficjalnie-lego-architecture-21070-angkor-wat-swiatynia-z-kambodzy/` (30.11) — 1.
- `/artykuly/lego-ninjago-71888-ivos-ninja-dojo-oficjalnie-3495-elementow/` (06.11) — 1; `/artykuly/trzy-upominki-na-lego-pl-od-9-do-15-listopada-…/` (10.11) — 1.
- `/zapowiedzi-lego-2027/` (01.12) — 1 rozstrzygnięcie po aktualizacji; realny problem to 94 zestawy spoza strony (decyzja 3).

Większość „przestarzałych" to teksty o przeciekach, które Scout w tym tygodniu rozstrzygnął jako potwierdzone —
plakietki „przeciek" w pięciu tekstach mówią dziś mniej, niż wiemy, choć nie kłamią. Daty premier (662 zestawy, tydzień
temu 589): **6 sprzeczności** — 11381 (szósty tydzień), 80122/80123 (trzeci), **nowe 43332, 75467, 77259** (karty P07
wobec `opis`; pozycja Code wyżej).

---

## Zadania bez właściciela

**77 pozycji: Piotr 9, Marek 22, Code 45, Cowork 1** (+1 dla Scouta). Mail do Marka i Piotra, id `01a24faa`. Tydzień temu
65. **Zamknięte od 30.11: 9** — w tym wszystkie trzy decyzje z 30.11 (Smyk: wdrożone 01.12; prezentowniki progowe: „olej";
konektor Firecrawl: przelogowany, Łowca zamknął 05.12), Messi (promocja wygasła), krótka forma 21330 (tekst istnieje od
sierpnia — Radar odwołał), tempo Scouta (94 zestawy w tydzień), hub 10698 (Google sam odwiedził 03.12), zrzuty Empiku,
blokada w `smyk-odswiez.mjs`. Pominięte **38 pozycji Radaru „zrobione w tym przebiegu"** bez linii zamknięcia (33 → 38).

### Piotr (tekst) — 9
- **Fala 2027, cztery teksty**: start serii **Cutelings** i 11392 Diuna *(Scout 02.12 — Diuna i Cutelings mają już teksty 0071/0072, Cutelings-tekst zrobiony)*, **Disney styczeń 2027** — 11 zestawów, 43324 Lady i Tramp 18+ obok 43332 bez 18+ *(Scout 06.12)*, **Creator 3-w-1** — 10 zestawów i 4 saszetki, 0,06–0,12 euro/element *(Scout 07.12)*, **BrickHeadz na 10-lecie** — 40992–40995 *(Scout 07.12)*.
- **Tekst historyczny: dziesięć lat BrickHeadz** *(Scout 24.11)*; **Godzilla 21375** *(Scout 06.11)*; **Friends 2027 — czternaście zestawów** *(Scout 29.10, ↻ 06.12)*; **„Czy warto zbierać GWP"** *(Radar 14.10, 54 dni)*; **Weekend Insiders −20% z przecieków** *(Radar 21.11 — po terminie)*.

### Marek (decyzja / panel / przeglądarka) — 22
- **Performers — 30 pending** — decyzja 1 *(Kontroler 07.12)*; **prompt Scouta — `nowosci-do-panelu.mjs`** — decyzja 2 *(Code 06.12)*; **architektura zapowiedzi 2027** — decyzja 3 *(Radar 02.12, 01.12)*.
- **Strona „Wydarzenia klockowe 2027"** *(Radar 29.11, 04.12)*; **strona „najlepsze oferty miesiąca" i Amazon** *(Radar 04.12, 27.11)*; **codzienny zaciąg LEGO.pl w tygodniu BF/CM 2027** *(Radar 30.11)*.
- **Panel GSC** *(Kontroler 23.11, 31 dni)*; **wynik kontroli w przeglądarce 20.11** *(Kontroler 23.11)*; **Scout 30.11 bez commita — linia „Bez nowości"** *(Kontroler 30.11; w tym tygodniu 7/7, niska pilność)*; **prompt „Dane wt" — opis kroku 6a** *(Kontroler 01.12; blokada puściła, mniej pilne)*.
- **Prompt Radaru — konwencja zamknięć** (38 pozycji) *(Kontroler 16.11)*; **prompt Scouta — Education** *(Scout 24.10, 44 dni)*; **karty Piotra: liczby elementów** *(Code 03.11)*.
- **Hub zapowiedzi 2027** *(Radar 06.11)*, **kalendarze adwentowe** *(05.11)*, **Black Weeks ME — tekst zbiorczy** *(03.11 — nieaktualne, do zamknięcia)*, **64 zestawy ≥25%** *(29.10)*, **cykl „do szafy"** *(19.10, 49 dni)*.

### Code (dane, strona, skrypt) — 45
- **Fala 2027 na stronie**: `/zapowiedzi-lego-2027/` bez 94 zestawów z 02–07.12 *(Radar 01.12, decyzja 3)*; 11518, 60533, 11098, 5010808 z promoklocki *(Radar 01.12)*; 40904 — próg z regulaminu 9.12 *(Radar 03.12, 05.12)*; 30718 do `sety.json` *(Radar 30.11)*.
- **Dealowe**: strona dla 10300 (ME 629 zł, −27%) *(Radar 07.12)*; 75192, 21333, 10335, 21353, 75367 — co się stało na LEGO.pl *(Radar 28–29.11)*.
- **Wycofania: 79 nazw niezgodnych z `sety.json`** *(Scout 28.11)*; liczba wycofań w kalendarzu z danych, nie ręcznie *(Radar 07.12)*; **`gsc-zestawy.mjs`** — pierwszy odczyt: 92 huby z wyświetleniami, 538 wyświetleń, 1 kliknięcie *(Code 07.12, informacja)*.
- **Skrypty**: TD — kliknięcia per program *(Kontroler 07.12)*; `smyk-odswiez.mjs --stare` po Firecrawlu *(Kontroler 01.12, bez pilności)*; RUNBOOK — `firecrawl.mjs scrape` zamiast konektora *(Radar 30.11)*; `kontrola-rrp.mjs` test w obie strony i 40887 *(Radar 16.11)*; diagnoza — rozjazd Ceneo *(Kontroler 09.11)*.
- **Daty**: 43332, 75467, 77259, 80122/80123, 11381 *(Kontroler)*; 11390 `opis` *(Radar 02.11)*.
- **Reszta**: Botanicals — snippet (28 wyświetleń, 0 kliknięć) *(Kontroler 30.11)*; BrickLink Designer Program *(Radar 25.11)*; 9 zestawów bez strony serii *(Scout 02.11)*; 71835 *(Dane wt 20.10, 48 dni)*; kontrola linków wewnętrznych *(Scout 07.11)*; Firecrawl `maxAge` → RUNBOOK *(Scout 05.11 — Radar 02.12 dodał `--swiezo`, do zamknięcia)*; notatki Radaru o regulaminach.

### Cowork (przeglądarka / panel) — 1 (+2 wspólne z Markiem)
- **11388 w koszyku lego.com** — nieaktualne, do zamknięcia *(Scout 01.11)*. Wspólne: **panel GSC**, **panel SalesMasters** *(Kontroler 19.10, 49 dni; x-kom 19 polskich kliknięć w 30 dni)*.

---

## Ruch botów — rekordowa fala, filtr bez wyjątku

| Rodzaj | Kliknięć | Udział |
|---|---:|---:|
| bot (odrzucony przez filtr) | **20 905** | 98,8% |
| test | 1 | — |
| **„human" (przepuszczony do sieci)** | **248** | 1,2% |

Boty 5 453 → **20 905** (×3,8; poprzedni rekord 13 301 w jednym dniu 05.11): dni 1 203, 2 115, 3 198, 3 600, **4 305**
(04.12), 2 250, 2 990, 1 244 (do 09:30); kraje **BR 4 085**, US 3 701, AR 1 086, VN 580, BD 507, PK 503 — rozproszona
sieć, nie jeden skaner; sklepy Allegro 6 468, **LEGO.com 5 388**, Empik 4 945, ME 1 175, x-kom 1 054, PK 829. Każdy
odrzucony klik trafia na hub z `?idz=odrzucony`, nie do sieci — EPC tego nie widzi. Z 248 kliknięć „human" **233 z Polski,
15 spoza** (LT 6, GB 4, NO 2, LV 2, CH 1) — wszystkie z hubów (11 przez ChatGPT; pięć kliknięć jednej osoby z Litwy
na 60337), **0 ze strony głównej spoza PL** — reguła z 02.11 piąty tydzień bez wyjątku. „brak-linku": 0 na 248 — dwunasty
tydzień. Jedno kliknięcie „test" 07.12 — diagnoza Kontrolera.

---

## EPC per sklep

Kliknięcia: ruch ludzki z Polski. Prowizje: z API, Performers z podziałem na statusy. Allegro, Planeta Klocków i x-kom — model.

| Sklep | Kliki PL 7 dni | Kliki PL 30 dni | Prowizja 30 dni | EPC 30 dni | Podstawa |
|---|---:|---:|---:|---:|---|
| Empik | **111** | 227 | 3,90 EUR (4 tr., niezatw.) | **0,017 EUR** | TD; 90 dni: 8 tr., 12,24 EUR, 3 zatw. |
| Media Expert | 39 | 121 | 0 zatw. / **117,27 zł pending** (22 konw.) | 0 / **0,97 zł pending** | Performers; 13,06 zł zatw. z września |
| Allegro | 36 | 96 | — | **model** | panel 06.11: 16,88 zł / 90 dni |
| Smyk | 12 | 40 | 0,00 zł | **0,00 zł** | Adtraction: 0; ceny świeże od 04.12 |
| LEGO.com | 17 | 29 | — | **0 z definicji** | brak programu |
| x-kom | 8 | 19 | — | **model** | SalesMasters; stawka nieznana |
| Lidl | 5 | 13 | 0,00 EUR | — | TD, 1,82 EUR zatw. (wrzesień) |
| Media Markt | 5 | 11 | 0,00 EUR | — | TD ACCEPTED, 0 transakcji |
| Planeta Klocków | 0 | 5 | — | **model** | webePartners, brak API |
| Ceneo | 0 | — | 0,07 EUR (1 tr.) | — | program zakończony; cookies |
| **Razem** | **233** | **561** | **3,97 EUR + 117,27 zł pending** | **0,007 EUR/klik zatw.** | 3 sieci z API |

Empik bierze połowę ruchu (111 z 233: 24 ze slajdera na stronie głównej, 73 przez ChatGPT z hubów, gdzie po zrzutach
jest najtańszy w setkach zestawów) i daje jedną transakcję na sto kliknięć. LEGO.com z 17 kliknięciami pierwszy raz
w pierwszej piątce — grudniowe okno punktowe i gratis 40903.

### Performers liczy — ósmy tydzień

| Tydzień | Nasze kliknięcia PL do ME | Performers | Udział |
|---|---:|---:|---:|
| 27.10–02.11 | 25 | 16 | 64% |
| 03–09.11 | 20 | 16 | 80% |
| 10–16.11 | 14 | 13 | 93% |
| 17–23.11 | 14 | 11 | 79% |
| 24–30.11 | 48 | 45 | 94% |
| 01–07.12 | 39 | 32 | **82%** |

---

## Widoczność w Google

| Okres | Kliknięcia | Wyświetlenia | CTR | Pozycja |
|---|---:|---:|---:|---:|
| 7 dni (28.11–05.12) | **3** | 597 | 0,50% | 14,5 |
| 14 dni (21.11–05.12) | 11 | 959 | 1,15% | 14,9 |
| Poprzednie 7 dni (21–28.11, raport 30.11) | 8 | 446 | 1,79% | 16,6 |

Wyświetlenia 446 → **597** (+34%, drugi tydzień wzrostu), kliknięcia 8 → 3, 100 podstron z wyświetleniami (limit
raportu). Kliknięcia: historia kalendarzy adwentowych (24 wyświetlenia, pozycja 6,7), Ninjago styczeń 2027 przecieki,
hub 10476. `/wycofania/` 60 wyświetleń na pozycji 10,9 bez kliknięcia (tydzień temu 3 na 48). Huby na frazy z numerem
rosną: **21368 — 42 wyświetlenia, pozycja 5,3**, 40812 — 21 (5,2), 42234 — 17, 42236 — 15; `/serie/one-piece/` 22 (5,9),
`/przecieki/` 14 (5,7). Fraza „lego snoopy" 26 wyświetleń na pozycji 5,3; „lego 75448" 34 (6,8). Botanicals: 28 wyświetleń
na pozycji 2,9, 0 kliknięć (tydzień temu 83). Google daje wyświetlenia na numery zestawów, nie kliknięcia — hub w wynikach
jest trzeci–szósty za sklepami.

---

## Indeksacja

### Liczby z builda

| Miara | 23.11 | 30.11 | **07.12** | Zmiana t/t |
|---|---:|---:|---:|---:|
| Huby `/zestaw/` w buildzie | 10 003 | 10 029 | **10 136** | **+107** |
| Huby w `sitemap-zestawy.xml` | 2 444 | 2 454 | **2 547** | **+93** |
| Udział zgłoszonych | 24,4% | 24,5% | **25,1%** | +0,6 pkt |
| **Zaindeksowane (panel GSC)** | 903 | 903 | **903** | brak odczytu |

Największy tygodniowy przyrost hubów w pomiarze — fala 2027 Scouta (94 zestawy) i 110 kart P07. Build czysty, 10 409 stron w 36 s.

### Inspekcja adresów przez API Search Console

| Adres | Werdykt | coverageState | Crawl | Wiek |
|---|---|---|---|---:|
| `/` | PASS | Submitted and indexed | 06.12 | 1 dzień |
| `/artykuly/` | PASS | Submitted and indexed | 01.12 | 6 dni |
| `/artykuly/lego-77259-bolid-audi-…-recenzja/` (opubl. 05.12) | NEUTRAL | URL is unknown to Google | — | w kolejce od 07.12 |
| `/artykuly/zestawy-lego-wycofywane-z-koncem-2026-…/` (opubl. 01.12) | **PASS** | Submitted and indexed | 03.12 | 4 dni |
| `/serie/` | PASS | Submitted and indexed | 30.11 | 7 dni |
| `/prezentowniki/` | PASS | Submitted and indexed | 30.11 | 7 dni |
| `/wycofania/` | PASS | Submitted and indexed | 04.12 | 3 dni |
| `/ekskluzywne/` | PASS | Submitted and indexed | 03.12 | 4 dni |
| `/promocje-lego/` | PASS | Submitted and indexed | 06.12 | 1 dzień |
| `/aktualnosci/` | PASS | Submitted and indexed | 04.12 | 3 dni |
| `/serie/marvel/` | NEUTRAL | Crawled – currently not indexed | 01.11 | **36 dni** |
| `/zestaw/80056/` (dopisany 16.11) | **NEUTRAL** | **URL is unknown to Google** | — | spadł z „wykryty" |
| `/zestaw/10698/` | PASS | Submitted and indexed | **03.12** | 4 dni |
| `/zestaw/11384/` (12 kliknięć w tygodniu) | PASS | Submitted and indexed | 13.11 | 24 dni |
| `/zestaw/21368/` (42 wyświetlenia) | PASS | Submitted and indexed | 03.12 | 4 dni |

Wszystkie działy z crawlem z ostatnich 7 dni — najlepszy stan w pomiarze; `/serie/` i `/prezentowniki/` odświeżone
30.11 po zgłoszeniu z kolejki (ODŚWIEŻENIE działa). Poradnik o wycofaniach zaindeksowany w 2 dni. **`/zestaw/80056/`
po trzech tygodniach „wykryty" wrócił do „nieznany"** — Google porzucił adres; w kolejce dziś pięć takich „nieznanych"
hubów fali 2027 (72150–72152, 75432, 75643). `/serie/marvel/` szósty tydzień na kopii z 01.11.

Kolejka 07.12: 15 adresów (5 powtórek z 06.12, 10 nowych: recenzja 77259 i huby fali 2027). Stan 648 adresów z historii:
**596 zaindeksowane** (tydzień temu 524), 25 wykryte, 21 zeskanowane-niezindeksowane, 6 nieznane.

---

## Kontrola linków sklepowych

Wykonana przez Łowcę (`materialy/kontrola-linkow-2026-12-07.md`). Próba 150, **20 031 linków w całości (+164)**,
martwych: **2 — Lidl 76443 i 10363 (404), usunięte przez Łowcę w tym samym przebiegu** (`586694e`, wyjątek `redirects.lidl`).
Nic dla ludzi.

| Sklep | w próbie | żywe | martwe | blokada sklepu | nierozstrzygnięte |
|---|---:|---:|---:|---:|---:|
| ceneo | 53 | 53 | 0 | 0 | 0 |
| planetaklockow | 52 | 52 | 0 | 0 | 0 |
| smyk | 11 | 11 | 0 | 0 | 0 |
| mediamarkt | 7 | 7 | 0 | 0 | 0 |
| lidl | 2 | 0 | **2** | 0 | 0 |
| allegro | 5 | 0 | 0 | 0 | 5 |
| empik / lego / xkom / mediaexpert | 5 każdy | 0 | 0 | 5 każdy | 0 |

O 25 linkach (16,7%) nie wolno powiedzieć „OK" — Allegro, Empik, Media Expert, LEGO.com i x-kom odrzucają ruch
serwerowy. Smyk: 11 „żywych" to dziś prawdziwe karty (blokada puściła). Ceneo 53 ze 150 losowań przy programie
zakończonym — drobiazg dla Code w `kontrola-linkow.mjs` (wyłączyć klucze bez sklepu w rejestrze), trzeci tydzień bez pozycji.

**Zadanie dla `empik-redirects.mjs --usun-martwe`: brak** (zrzut 07.12 robi to sam).

---

## TOP artykuły

**Po kliknięciach afiliacyjnych** (polski ruch do sklepu): huby `/zestaw/11384/` 12 (Empik), 10374 7, 31386 6, 76313 6
(LEGO.com), 42236 5, 31381 5, 42154 5; strona główna 48; **artykuły 1** (`/artykuly/lego-jesien-swieta-2026-premiery/` → Empik),
**prezentowniki 1** (`/prezentowniki/na-mikolaja/` → Allegro). Teksty o fali 2027 (15 w tygodniu) nie dały kliknięcia do
sklepu — i nie miały dać: to zestawy w przedsprzedaży albo bez ceny, ruch z nich idzie na huby.

**Po Google:** historia kalendarzy adwentowych 1, Ninjago styczeń 2027 przecieki 1, hub 10476 1.

W tym tygodniu weszło **15 tekstów Piotra** (Cyber Monday; Angkor Wat nieoficjalnie; recenzje 75402, 10362, 77259;
40888 Godzilla do 8.12; 71887 Oni Demon Mech; **poradnik „Zestawy wycofywane z końcem 2026"**; 11392 Diuna; Cutelings;
nowości 2027 — Spider-Man, Hogwart, F1, Ninjago, BMW; 40903 gratis od 625 zł; SMART Play 72118; Technic 42248 Ferrari F80;
historia świątecznych zestawów) + 2 aktualizacje (Star Wars 50-lecie, Harry Potter HBO) + **110 kart P07** (41 + 69 do
hubów fali 2027), **dwa deale Łowcy** (21367 Tintin 399 zł, 42240 Aston Martin 579 zł), sekcja grudniowa kalendarza
z regulaminów (Radar) i przepisana `/zapowiedzi-lego-2027/` (Code, 01.12 — już znów za danymi). Wzorzec ósmy tydzień
bez zmian: kliknięcia afiliacyjne z hubów przez ChatGPT i ze strony głównej; teksty budują huby i widoczność.

---

## Trzy decyzje na ten tydzień

### 1. Performers — 30 oczekujących za 380,51 zł, najstarsza 65 dni *(Marek, panel)*
Trzy wrześniowe konwersje zatwierdzono po ~60 dniach; od tamtej pory żadnej. **Zrobić:** panel Performers → status
walidacji oferty 1860 i jedno pytanie do opiekuna o cykl zatwierdzania (i o dwie konwersje po ~10 000 zł). **Kto:** Marek.

### 2. Prompt Scouta — krok `nowosci-do-panelu.mjs` *(Marek, panel)*
Funkcja dla Piotra działa od 06.12, ale Scout jej nie wywołuje, więc lista „do opisania" w panelu stoi na stanie z 06.12.
**Zrobić:** wkleić `materialy/scout-regula-nowosci-do-panelu.md` do rozmowy Scouta. **Kto:** Marek.

### 3. Zapowiedzi 2027 — jedna strona z danych czy podstrony per seria *(Marek)*
Strona domknięta 01.12 jest tydzień później 94 zestawy za danymi; konkurencja ma 30 stron per seria. **Zrobić:** wybrać
(a) tabele generowane z `sety.json` przy buildzie, albo (a)+(b) podstrony dla serii z ≥8 pozycjami. **Kto:** Marek.

---

## Czego w tym raporcie nie ma

- **Ręcznego odczytu paneli Allegro, Planety Klocków i SalesMasters** — decyzja 22.09.
- **Mnożnika do 20 000 zł** — cel na 2027.
- **Nowego odczytu liczby zaindeksowanych** — 903 z 06.11, prośba w „Kto co robi".
- **Wyniku kontroli w przeglądarce z 20.11** — trzeci tydzień; następny przebieg 20.12.
- **Zużycia Firecrawla per skrypt** — tylko saldo (2 112); Kontroler sprawdzi 14.12.
- **Kliknięć raportowanych przez Tradedoublera** — pozycja dla Code.
- **Pośredniego wpływu tekstów na kliknięcia** (tekst → hub → sklep) — referer pokazuje tylko ostatni krok.
