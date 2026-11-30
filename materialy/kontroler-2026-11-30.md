# Raport Kontrolera — 30.11.2026 (poniedziałek, Cyber Monday)

> **Tydzień Black Friday zrobił swoje: 202 kliknięcia z Polski (28,9 dziennie), tydzień temu 57.** Niedziela
> 29.11 sama dała 60 — więcej niż cały tydzień 10–16.11. Okno 28 dni skoczyło z 8,2 na **12,8 dziennie**.
> Kliknięcia poszły w 160 przypadkach z hubów (64% przez ChatGPT), 35 ze strony głównej, **1 z artykułu** —
> trzy teksty o Black Weeks i Black Friday nie dały bezpośrednio ani jednego kliknięcia do sklepu. Pieniądze
> za tym idą z opóźnieniem: Performers ma **24 oczekujące konwersje za 359,93 zł** (12 nowych w tygodniu,
> 13 047 zł sprzedaży), Tradedoubler trzy transakcje Empiku (3,46 EUR) — zatwierdzonych nic nowego.

> Na minusie: **żadna z trzech decyzji z 23.11 nie dostała odpowiedzi** (Smyk, kupon Allegro, Messi), a Smyk
> stoi na cenach z 12–13.11 trzeci tydzień. Od 27.11 konektor Firecrawl na koncie claude.ai wymaga ponownego
> logowania — Radar i Łowca nie czytają stron przez MCP (skrypty z kluczem API działają). Panel GSC bez
> odczytu 24 dni. Lista zadań bez właściciela urosła z 48 do 65.

---

## Kto co robi

**Decyzja 1: konektor Firecrawl_Scrape na koncie claude.ai od 27.11 odrzuca połączenie („wymaga ponownego logowania") — Radar trzy dni nie czytał u źródła żadnej strony (konkurencja tylko wyszukiwarką, promoklocki pominięte), Łowca nie weryfikuje gorących dealów ME przed pushem.**
**Mamy?** — częściowo: skrypty w repo (`firecrawl.mjs`, `firecrawl-legopl.mjs`, `me-ceny-stron.mjs`) biorą klucz z env i działają — tą drogą Radar odczytał dziś regulamin Cyber Monday; blokada dotyczy tylko narzędzia MCP w sesjach.
**Zrobić:** — zalogować konektor ponownie: claude.ai → Settings → Connectors → Firecrawl (jedna czynność, tylko człowiek może ją wykonać).
**Kto:** — Marek (panel)

**Decyzja 2: Smyk — drugi tydzień bez decyzji; czwarty pomiar (pt 27.11: 71 kart z ceną na 704, bramka 400) potwierdza stałą blokadę bota, ceny Smyka w hubach: 348 z 12.11, 152 z 13.11, 67 z 24.11; w tym tygodniu Smyk dostał 18 polskich kliknięć (29 w 30 dni) przy zerze transakcji Adtraction.**
**Mamy?** — częściowo: dane bezpieczne (błąd nie usuwa starej ceny), piątkowy trigger zostaje, ale czytelnik widzi w tabeli ceny sprzed Black Friday, a my nie wiemy, czy 29 kliknięć poszło na dobre oferty.
**Zrobić:** — zgoda na odczyt przez Firecrawl raz w tygodniu (ok. 570 kart; koszt zmierzyć na 10 kartach — 570 albo 2 850 kredytów na przebieg; pula 3 876 po tygodniu zaciągów LEGO.pl) do końca blokady albo do 31.12; Code dopisze tryb `--firecrawl` do `smyk-odswiez.mjs`. Albo: wyłączyć Smyka z tabel do odblokowania — też decyzja, nie stan zawieszenia.
**Kto:** — Marek (decyzja, kredyty)

**Decyzja 3: faniklockow zbudował w tydzień drabinę prezentowników progowych („do 200 zł" 23.11, „200–500 zł" 26.11); nasz `/prezentowniki/wedlug-budzetu/` ma progi „do 100", „150–250" i „do 600 zł", więc żaden nie odpowiada na te dwie frazy; Radar prosił o decyzję „do środy 26.11", odpowiedzi nie było, a prezentowniki dały w tym tygodniu 0 kliknięć afiliacyjnych przy 202 z całego serwisu.**
**Mamy?** — częściowo: dane do obu progów są (950 zestawów do 50 zł, 159 z hubami; dla 200 i 200–500 zł do przeliczenia jednym skryptem), brak samych stron.
**Zrobić:** — jedna z dwóch: (a) przepisać progi na „do 100 / do 200 / 200–500 / 500+ zł" i rozbić istniejący „150–250" — przekierowania starych adresów; (b) zostawić obecne i dopisać dwa nowe teksty progowe (do 200 zł, 200–500 zł) do 7.12, bo po 15.12 ruch prezentowy spada. Wraz z otwartym od 11.11 „do 50 zł".
**Kto:** — Marek (decyzja)

**43018 Lionel Messi: ME 299 zł (−62% od RRP 779,99) od 25.11, trzynasty dzień bez decyzji w panelu — hub `/zestaw/43018/` ukrywa jedyną ofertę regularnego sklepu poniżej 50% RRP, a w tygodniu BF nie napisaliśmy o tym ani zdania.**
**Mamy?** — częściowo: cena w danych, blok ofert ukryty sitem 50% RRP, link do panelu w mailach Łowcy z 17 i 25.11.
**Zrobić:** — potwierdzić albo odrzucić w `deale_potwierdzone.json` (panel); jeśli decyzji nie będzie, Kontroler za tydzień zaproponuje zmianę sita (np. 40% RRP przy ofercie z feedu ME), żeby panel nie był wąskim gardłem.
**Kto:** — Marek (decyzja, panel)

**Panel GSC („Strony") bez odczytu od 06.11 — 24 dni; kamień 4 stoi na 903 z danych z 23.10, a sitemapa hubów ma 2 454 adresy (06.11: 1 929).**
**Mamy?** — nie: API URL Inspection nie daje liczby zbiorczej; `historia.json` zna 524 zaindeksowane adresy, ale tylko z kolejki zgłoszeń.
**Zrobić:** — odczytać raport „Strony" w panelu GSC i zapisać jak `materialy/indeksacja/gsc-strony-2026-11-06.md`.
**Kto:** — Cowork (panel) albo Marek (panel)

**Kontrola linków w przeglądarce z 20.11: Routine odpalił (SUCCEEDED), wyniku nie ma ani w repo (`wyniki-2026-11-20.md`), ani w dzienniku — drugi tydzień.**
**Zrobić:** — wkleić wynik z rozmowy Coworka z 20.11 albo napisać, że przebieg nie dał wyniku; następna lista 20.12.
**Kto:** — Marek (przeglądarka)

**Scout 30.11 odpalił się 05:05 (SUCCEEDED), ale do 09:33 nie zostawił commita — trzeci taki przebieg w listopadzie (15.11, 22.11, 30.11); w pozostałe dni commit „Scout: nowości" wchodzi 04:08–04:15 UTC.**
**Mamy?** — częściowo: nie wiem, czy Scout nic nie znalazł (wtedy brak commita jest w porządku) czy przebieg padł po SUCCEEDED; prompt Scouta nie każe zostawiać śladu przy pustym dniu.
**Zrobić:** — sprawdzić w sesji Scouta przebieg z 30.11; jeśli pusty dzień — dopisać do promptu jedną linię: przy zerze nowości wpis „SCOUT · Bez nowości" w dzienniku, żeby Kontroler odróżniał pusty dzień od awarii.
**Kto:** — Marek (panel)

**80122 Pixiu i 80123 Noworoczny rejs: `opis` w `sety.json` nadal podaje dwie daty (23.12.2026 i 1.01.2027) — drugi tydzień; 11381 Jaguar E-Type — piąty tydzień tej samej sprzeczności dat.**
**Zrobić:** — 80122/80123: jedna data dzienna w `opis`, wcześniejszy dostęp słowami; 11381: potwierdzić datę na lego.com i poprawić `karty_setow.json`.
**Kto:** — Code (dane)

**Hub `/zestaw/10698/` (Classic, 9 kliknięć do Smyka przez ChatGPT — najczęściej klikany hub tygodnia) ma ostatni crawl Google z 10.09 — 81 dni; `/serie/` 16 dni, `/prezentowniki/` 17 dni (kolejka oznacza oba jako ODŚWIEŻENIE).**
**Mamy?** — częściowo: hub zaindeksowany, ale Google widzi wersję sprzed Black Friday; kolejka indeksacji nie bierze hubów już zaindeksowanych.
**Zrobić:** — w `kolejka-indeksacji.mjs` dopisać regułę ODŚWIEŻENIE także dla hubów `/zestaw/` z ≥3 polskimi kliknięciami w tygodniu i crawlem starszym niż 30 dni (lista z `kliki-raport.mjs`), nie tylko dla hubów działów.
**Kto:** — Code (skrypt)

**Tekst o Botanicals 2027 (piwonie, storczyk, gałązki wiśni): 83 wyświetlenia w Google na pozycji 2,3 i 0 kliknięć — fraza „lego piwonie" 77 wyświetleń, pozycja 2,2.**
**Mamy?** — częściowo: podium bez kliknięcia; tytuł i opis nie odpowiadają wprost na to, czego szuka fraza (numer, cena, data).
**Zrobić:** — przejrzeć `title` i `description` pod „lego piwonie" (numer zestawu, cena katalogowa, premiera), bez zmiany treści.
**Kto:** — Code (strona)

Pozostałe pozycje dla Marka z dziennika (Amazon jako sklep, codzienny zaciąg LEGO.pl w tygodniu BF/CM na przyszły rok,
hub zapowiedzi 2027, kalendarze adwentowe, cykl „do szafy", prompt Radaru — konwencja zamknięć: 35 pozycji bez linii)
są w mailu „Zadania bez właściciela" (id `01a22b9e`): 65 pozycji, Piotr 5, Marek 20, Code 39, Cowork 1.

---

## Diagnoza środowiska — 2026-11-30 08:33 UTC

**Repo**
- gałąź `kontroler` @ `6bdefc2`, origin/main @ `6bdefc2` — 0 commitów ponad main, 0 do nadrobienia, 0 plików niezacommitowanych
- node_modules ✓, astro ✓

**Zmienne środowiska**
- ustawione: 14/14 — komplet

**Dane**
- oferty_feed zaktualizowane: 2026-11-30
- rejestr afiliacji zaktualizowany: 2026-11-06
- import Empiku: **2026-11-25** (wtorek, `3ca4206`: 4 813 cen Empiku, 628 x-komu, −46 martwych Empiku); dzisiejszego nie ma do 09:33 PL
- oferty: allegro 6 215, empik 4 813, ceneo 1 808, lego 1 031, planetaklockow 984, xkom 628, mediaexpert 581, **smyk 568 (348 z 12.11, 152 z 13.11, 67 z 24.11)**, mediamarkt 208, lidl 120
- rejestr Scouta (known_sets.json): 1 418/1 418 ✓ (tydzień temu 1 408)

**Dostępy** *(realne wywołania, nie deklaracje)*
- cloudflare: **ok** (kliknięć 7 dni: 5 673 — tydzień temu 4 568) · r2: **ok**
- tradedoubler: **ok — ROZJAZD Z REJESTREM** (Ceneo: TD ACCEPTED, rejestr `zakonczony`) — pozorny, pozycja Code z 09.11 czwarty tydzień
- search_console: **ok** · adtraction: **ok** · performers: **ok**
- produkcja: **ok** (200) · link sklepu z przeglądarki: **ok** (302) · firecrawl (klucz API): **ok** (3 876 kredytów — pula 5 000 odnowiona 23.11, **1 124 zużyte w tydzień**: trzy ręczne zaciągi listingu LEGO.pl 28–30.11 i pętla po stronie kampanii, którą Radar zatrzymał na 35. stronie)

Diagnoza sprawdza Firecrawl **kluczem API z env** — i ten działa. Konektor MCP na koncie claude.ai to inna ścieżka
i tej diagnoza nie widzi; o jego blokadzie piszą Radar i Łowca (28.11), decyzja 1.

---

## Cztery kamienie milowe na grudzień 2026

| Kamień | Tydzień temu (23.11) | **Dziś (30.11)** | Kierunek |
|---|---|---|---|
| **1. Zatwierdzona prowizja w każdej z 3 sieci z API** | 2 z 3 — TD, Performers | **2 z 3 — TD (9 zatwierdzonych, 90 dni), Performers (3 zatwierdzone, 13,06 zł; 24 pending za 359,93 zł); Adtraction 0** | bez zmian |
| **2. EPC per sklep na próbie > 1 transakcji (próg 10 EUR)** | 2 sklepy | **2 sklepy: Empik (7 tr., 513 EUR, 3 zatw.), Media Expert (3 zatw. + 24 pending)** | bez zmian |
| **3. Kliknięcia z Polski dziennie** | 8,1 (7 dni) / 8,2 (28 dni) | **28,9** (7 dni) / 18,5 (14 dni) / **12,8** (28 dni) | **w górę ×3,5 — Black Friday** |
| **4. Zaindeksowane strony (panel GSC)** | 903 *(06.11, dane z 23.10)* | **903** *(ten sam odczyt, 24 dni)* | brak odczytu — prośba wyżej |

### Kamień 1 — bez zmian; Performers zbiera, nie zatwierdza

Tradedoubler, 90 dni: 20 transakcji, 14,42 EUR, **zatwierdzone 9** (Empik 3, Ceneo 5, Lidl 1) — tydzień temu 7
(Ceneo +2, zamknięty program dalej zatwierdza stare). W 7 dniach **3 transakcje Empiku** (142,79 EUR obrotu,
3,46 EUR prowizji, stawka 2,42%) — pierwsze od tygodnia 9–16.11. Performers: **12 nowych oczekujących
konwersji w tygodniu** (13 047 zł sprzedaży → 90,82 zł), razem **24 pending za 359,93 zł** (28 235 zł sprzedaży);
zatwierdzone wciąż te same 3 z września. Najstarsza oczekująca z 03.10 ma 58 dni — rytm z września
(zatwierdzenie po ~60 dniach) wskazuje na pierwsze zatwierdzenia w tygodniu 1–7.12. Adtraction: 0 przy 29
polskich kliknięciach do Smyka w 30 dni.

### Kamień 2 — dwa sklepy, Smyk rośnie jako próba bez transakcji

Empik 7 transakcji (513 EUR), Media Expert 3 zatwierdzone + 24 oczekujące. Smyk ma już 29 kliknięć w 30 dni
i 0 transakcji — próba, która zaczyna coś mówić, tylko nie wiemy o czym, bo ceny Smyka w naszych tabelach
są z 12–13.11 (decyzja 2).

### Kamień 3 — 28,9 dziennie; okno 28 dni 12,8

| Okno | Kliknięć z Polski | Średnio dziennie |
|---|---:|---:|
| 7 dni | 202 | **28,9** |
| 14 dni | 259 | 18,5 |
| 28 dni | 359 | **12,8** |

Dni 23–29.11: 21, 24, 11, 19, 34, 33, **60**. Poprzedni tydzień 57 → 202. Okno 28 dni: 7,5 → 8,2 → **12,8**.
Skąd: **huby 160, strona główna 35, `/promocje-lego/` 4, strony serii 2, artykuły 1, prezentowniki 0.**
**ChatGPT: 130 z 202 (64%)** — tydzień temu 37 (65%): udział ten sam, liczba ×3,5; ChatGPT dni: 17, 20, 7, 9,
19, 23, 35. Google: 8 kliknięć na stronę w tygodniu. Strona główna: 35 kliknięć, z tego 23 do Empiku
(slajder ofert). Jedyne kliknięcie z artykułu: `/artykuly/x-kom-black-weeks-2026-lego/` → x-kom.
**Trzy teksty o Black Friday/Black Weeks (LEGO.pl, Allegro, ME) nie dały bezpośrednio żadnego kliknięcia do sklepu.**

### Kamień 4 — 903, 24 dni bez odczytu

Prośba w „Kto co robi". Od tamtego odczytu sitemapa hubów urosła o 525 adresów (1 929 → 2 454).

---

## Harmonogram

**Data odczytu z konta: 30.11, dzisiejsza** (sekcja Zrzut: „30.11 08:55 CET"; commit `fd8f0da` 07:48 PL).
21 Routines (18 serwisu + 3 inne; tydzień temu 22 — zniknął jednorazowy). **Kolizji brak** — „Alerty cen"
przesunięte dziś 08:55 PL z 09:30 na 10:32 (`13648aa`), **koniec kolizji z Kontrolerem po sześciu tygodniach.**

Commity w 7 dniach (od 23.11 09:46): **Łowca 7, Radar 7, Kolejka indeksacji 7, Weryfikacja ofert 7, Scout 6**
(24–29.11; **30.11 SUCCEEDED 05:05 bez commita do 09:33** — pozycja wyżej), **Wycofania 1** (30.11, `15d0bf3`),
**Dane wt 1** (24.11, `81bbc8a` — Smyk w nim nie wszedł: 67 kart z ceną, przebieg commitowany, bo wtorek nie ma bramki),
**Smyk pt 1** (27.11, wpis „do zrobienia", bramka 400 nie przeszła: 71 kart). Skrzynka Piotra: 10 tekstów w 5 dni.
Zrzuty Empiku i x-komu: **wtorek 25.11** 09:10 PL (Marek), dzisiejszych nie ma do 09:33. Do tego **trzy ręczne zaciągi
listingu LEGO.pl** (28, 29, 30.11 — sesje Code, bo Routine „Dane wt" czyta LEGO.pl raz w tygodniu, a tabele hubów
pokazywały w weekend BF ceny LEGO.com z 24.11; Radar zostawił Markowi decyzję, czy w tygodniu BF/CM 2027 zaciąg ma być
codzienny). Razem ok. 75 commitów.

---

## Archiwum dziennika

9 wpisów przeniesionych do `materialy/dziennik-archiwum-2026-11.md`; `DZIENNIK.md` 1 585 → 1 519 linii.
Dwa wpisy CODE „w toku" (25.09, 04.09) nadal zatrzymane.

---

## Świeżość tekstów

`swiezosc-tekstow.mjs`: **136 tekstów** (tydzień temu 125), **0 sprzeczności w tekstach**, 1 do sprawdzenia
(77094 w `/zapowiedzi-lego-2027/`, jak co tydzień). **Przestarzałe — 6**, jedną linijką:
- `/artykuly/lego-star-wars-styczen-2027-przecieki/` (20.10) — 6 numerów potwierdzonych 13.11 (siódmy tydzień).
- `/artykuly/lego-ninjago-71888-ivos-ninja-dojo-oficjalnie-3495-elementow/` (06.11) — 71888 „zmieniony" 07.11.
- `/artykuly/trzy-upominki-na-lego-pl-od-9-do-15-listopada-batman-z-retro-gry-wideo/` (10.11) — 30762 potwierdzony 12.11.
- `/artykuly/lego-speed-champions-f1-2027-jedenascie-bolidow-z-dwoma-kierowcami/` (19.11) — 11 rozstrzygnięć z 20.11; formalność.
- `/artykuly/lego-fortnite-77084-p-1000-i-77088-guacos-tacos-oficjalnie-dwa-zestawy/` (27.11) — oba numery potwierdzone 29.11 (Scout); formalność.
- `/zapowiedzi-lego-2027/` (29.10) — Botanicals, Seasonal, Technic, Gabi, Ninjago, Friends 42717, Fortnite, **sekcja Harry Potter nieprawdziwa od 25.11** (Scout 26.11: cztery zestawy serialowe ogłoszone, strona pisze „nic nie potwierdzono"); pozycja Radaru/Scouta, piąty tydzień.

Tekst o Weekendzie Insiders zniknął z listy — Radar zaktualizował go 26.11.
Daty premier (589 zestawów): **3 sprzeczności** — 11381 (piąty tydzień), 80122 i 80123 (drugi tydzień); pozycja Code.

---

## Zadania bez właściciela

**65 pozycji: Piotr 5, Marek 20 (w tym 2 wspólne z Coworkiem), Code 39, Cowork 1** (+1 dla Scouta). Mail do Marka
i Piotra, id `01a22b9e`. Tydzień temu 48. **Zamknięte od 23.11: 5**, z czego 4 zamknął Kontroler dziś (tekst 0058
pokrył krótką formę o 5011174; INSIDERS10 i kupon Allegro — okna minęły; progi Cyber Monday — Radar rozstrzygnął
u źródła; zrzuty — weszły 25.11). **Żadna z trzech decyzji z 23.11 nie dostała odpowiedzi.** Pominięte **33 pozycje
Radaru „zrobione w tym przebiegu"** bez linii zamknięcia (25 → 33).

### Piotr (tekst) — 5
- **Tekst historyczny: dziesięć lat BrickHeadz** (od 41585 z 2017; 195 zestawów w katalogu) *(Scout 24.11)*.
- **Godzilla 21375: „czego nie widać na karcie"** *(Scout 06.11)*; **Friends 2027 — cztery zestawy** (↻ 29.11: 42717 domyka czwórkę) *(Scout 29.10)*; **„Czy warto zbierać GWP"** *(Radar 14.10, 47 dni)*; **tekst o Weekend Insiders −20% z przecieków** *(Radar 21.11)*.

### Marek (decyzja / panel / przeglądarka) — 20
- **Konektor Firecrawl — ponowne logowanie** *(Łowca 28.11, Radar 28.11)* — decyzja 1.
- **Smyk w czasie blokady** *(Radar 17.11)* — decyzja 2; **prezentowniki progowe do 200 zł i 200–500 zł** *(Radar 24.11, 26.11)* — decyzja 3; **43018 Messi 299 zł** *(Łowca 17.11, ↻ 25.11)*.
- **Amazon jako sklep** *(Radar 27.11)* — rejestr: Amazon Associates „do zgłoszenia", Creators API wymaga 10 sprzedaży w 30 dniach — temat na realną sprzedaż, nie na grudzień.
- **Codzienny zaciąg LEGO.pl w tygodniu BF/CM** *(Radar 30.11)* — decyzja na 2027, nie teraz.
- **Prompt Radaru — konwencja zamknięć** (35 pozycji) *(Kontroler 16.11)*; **prompt Scouta — Education** *(Scout 24.10, 37 dni)*; **karty Piotra: liczby elementów** *(Code 03.11)*.
- **Hub zapowiedzi 2027** *(Radar 06.11)*, **kalendarze adwentowe** *(05.11)*, **Black Weeks ME — tekst zbiorczy** *(03.11 — po BF nieaktualne, do zamknięcia)*, **prezentownik do 50 zł** *(11.11)*, **64 zestawy ≥25%** *(29.10)*, **cykl „do szafy"** *(19.10, 42 dni)*.
- Nowe od Kontrolera: **panel GSC** *(23.11)*, **wynik kontroli w przeglądarce 20.11** *(23.11)*, **Scout 30.11 bez commita** *(dziś)*.

### Code (dane, strona, skrypt) — 39
- **Cyber Monday 30.11**: 30718 do `sety.json` (40778/40788 w polskich regulaminach nie ma — Radar 09:05); **75192, 21333, 10335, 21353, 75367** zniknęły z listingów LEGO.pl — ustalić u źródła (wyprzedane?) *(Radar 28–30.11)*; **reguła do RUNBOOKA**: gdy konektor Firecrawl odmawia, czytać `node scripts/firecrawl.mjs scrape` *(Radar 30.11)*.
- **Wycofania: 79 zestawów z inną nazwą niż w `sety.json`** — nazwę brać z `sety.json` w szablonie *(Scout 28.11)*.
- **Kalendarz: 5010881 Warsztat Mikołaja (2 400 pkt) i 40903 Mini gwiazdy betlejemskie (2–8.12, nieoficjalnie)** *(Scout 27–28.11)*; **BrickLink Designer Program — treść bannera** *(Radar 25.11, 13.11)*.
- **`/zapowiedzi-lego-2027/`** — Botanicals, Seasonal, City, Disney, Technic, Gabi, Ninjago, Friends, Fortnite, **Harry Potter** *(Radar 07.11…, Scout 18–29.11)*.
- **Smyk w `feedy-lego.py`** *(Łowca 13.11)*; **`smyk-odswiez.mjs --firecrawl`** *(Dane wt 17.11, po decyzji 2)*; **5011174 do `sety.json`** *(Radar 23.11)*; **40918 „którego nazwy nie znamy"** w tekście *(Scout 21.11)*; **42717, 77084, 77088, 30720** — 42717/77084/77088 weszły 29.11 (Scout), 30720 nie *(Radar 11.11)*.
- **40887 RRP 81,99 wobec rynku 299 zł**, **`kontrola-rrp.mjs` test w jedną stronę** *(Radar 16.11)*; **przedsprzedaż ME 72306** *(Radar 19.11)*; **gratis 43018 w ME od 2 000 zł** *(Radar 15.11)*.
- **Diagnoza: rozjazd Ceneo** *(Kontroler 09.11)*; **11381**, **80122/80123** *(Kontroler)*; **9 zestawów bez strony serii** *(Scout 02.11)*; **71835** *(Dane wt 20.10, 41 dni)*; **Firecrawl `maxAge` → RUNBOOK** *(Scout 05.11)*; **kontrola linków wewnętrznych** *(Scout 07.11)*; nowe dziś: **ODŚWIEŻENIE hubów z kliknięciami w kolejce indeksacji**.

### Cowork (przeglądarka / panel) — 1 (+2 wspólne z Markiem)
- **11388 w koszyku lego.com** — oba okna minęły; do zamknięcia jako nieaktualna *(Scout 01.11)*.
- Wspólne: **panel GSC „Strony"** *(Kontroler 23.11)*; **panel SalesMasters** — stawka x-komu *(Kontroler 19.10, 42 dni)*; x-kom ma 17 polskich kliknięć w 30 dni.

---

## Ruch botów — fala BF, filtr bez wyjątku

| Rodzaj | Kliknięć | Udział |
|---|---:|---:|
| bot (odrzucony przez filtr) | 5 453 | 96,1% |
| test | 1 | — |
| **„human" (przepuszczony do sieci)** | **222** | 3,9% |

Boty 4 509 → 5 453, z pikiem 28–29.11 (1 164, 1 772 — scrapery cen w weekend BF); kraje **US 2 076 (38%)**,
BR 588, AR 188, DE 168; sklepy Allegro 1 216, **Planeta Klocków 1 037** (tydzień temu poza pierwszą trójką),
Empik 764, LEGO.com 711. Z 222 kliknięć „human" **202 z Polski, 20 spoza** (NL 7, NO 4, CZ 3, GB 3, BE 2, LT 1) —
wszystkie 20 z hubów (15 przez ChatGPT, pary kliknięć tej samej osoby na 10374, 10354, 60316, 42179),
**0 ze strony głównej spoza PL** — reguła z 02.11 czwarty tydzień bez wyjątku. Udział „brak-linku": 0 na 222 —
jedenasty tydzień. Jedno kliknięcie „test" 30.11 — ktoś sprawdzał link dziś rano (diagnoza Kontrolera robi 302 na
`link_sklepu_z_przegladarki`; to najpewniej ono).

---

## EPC per sklep

Kliknięcia: ruch ludzki z Polski. Prowizje: z API, Performers z podziałem na statusy. Allegro, Planeta Klocków
i x-kom — model (brak API).

| Sklep | Kliki PL 7 dni | Kliki PL 30 dni | Prowizja 30 dni | EPC 30 dni | Podstawa |
|---|---:|---:|---:|---:|---|
| Empik | **77** | 121 | 3,46 EUR (3 tr., niezatw.) | **0,029 EUR** | TD; 90 dni: 7 tr., 11,80 EUR, 3 zatw. |
| Media Expert | 48 | 107 | 0 zatw. / **103,79 zł pending** (18 konw.) | 0 / **0,97 zł pending** | Performers; 13,06 zł zatw. z września poza oknem |
| Allegro | 42 | 69 | — | **model** | panel 06.11: 16,88 zł / 90 dni |
| Smyk | 18 | 29 | 0,00 zł | **0,00 zł** | Adtraction: 0; ceny z 12–13.11 |
| x-kom | 3 | 17 | — | **model** | SalesMasters; stawka nieznana |
| LEGO.com | 5 | 14 | — | **0 z definicji** | brak programu |
| Lidl | 5 | 8 | 0,00 EUR | — | TD, 1,82 EUR zatw. (wrzesień) |
| Media Markt | 2 | 7 | 0,00 EUR | — | TD ACCEPTED, 0 transakcji |
| Planeta Klocków | 2 | 5 | — | **model** | webePartners, brak API |
| Ceneo | 0 | 3 | 0,25 EUR (4 tr.) | — | program zakończony; cookies |
| **Razem** | **202** | **380** | **3,71 EUR + 103,79 zł pending** | **0,010 EUR/klik zatw.** | 3 sieci z API |

Empik wygrał tydzień z 77 kliknięciami (23 ze slajdera na stronie głównej, 39 przez ChatGPT) i dał trzy transakcje —
pierwsze od 16.11. Media Expert: 48 kliknięć, 12 oczekujących konwersji o wartości 13 047 zł — **jedna konwersja na
cztery kliknięcia**; jeśli Performers zatwierdzi je w rytmie z września, w grudniu ME przegoni Empik o rząd wielkości.

### Performers liczy — siódmy tydzień

| Tydzień | Nasze kliknięcia PL do ME | Performers | Udział |
|---|---:|---:|---:|
| 13–19.10 | 29 | 18 | 62% |
| 20–26.10 | 18 | 12 | 67% |
| 27.10–02.11 | 25 | 16 | 64% |
| 03–09.11 | 20 | 16 | 80% |
| 10–16.11 | 14 | 13 | 93% |
| 17–23.11 | 14 | 11 | 79% |
| 24–30.11 | 48 | 45 | **94%** |

Przy większej próbie udział rośnie do 94% — różnica to kliknięcia, które nie doszły do strony ME (zamknięta karta
przed przekierowaniem). Pomiar, nie problem.

---

## Widoczność w Google

| Okres | Kliknięcia | Wyświetlenia | CTR | Pozycja |
|---|---:|---:|---:|---:|
| 7 dni (21–28.11) | **8** | 446 | 1,79% | 16,6 |
| 14 dni (14–28.11) | 10 | 661 | 1,51% | 16,9 |
| Poprzednie 7 dni (14–21.11, raport 23.11) | 4 | 253 | 1,58% | 19,2 |

Kliknięcia 4 → 8, wyświetlenia 253 → 446, **96 podstron z wyświetleniami** (86). **`/wycofania/` — 3 kliknięcia na 48
wyświetleń, pozycja 7,1 — dziś najlepsza strona serwisu w Google, drugi tydzień z rzędu z kliknięciem** (cykl „do szafy" czeka od 19.10).
Pozostałe kliknięcia: strona główna 2, historia kalendarzy adwentowych (pozycja 4), klasyczny LEGO Space cz. 1
(„lego kosmos lata 90"), premiera 11390. **Tekst o Botanicals 2027: 83 wyświetlenia na pozycji 2,3 i 0 kliknięć**
(fraza „lego piwonie" 77 wyświetleń, pozycja 2,2) — tytuł/opis do przejrzenia pod tę frazę, bo stoimy na podium bez
kliknięcia. Huby na frazy z numerem: 75448 (25 wyświetleń, 6,7), 42236 (12, 5,3), 40812 (8, 5,1).

---

## Indeksacja

### Liczby z builda

| Miara | 16.11 | 23.11 | **30.11** | Zmiana t/t |
|---|---:|---:|---:|---:|
| Huby `/zestaw/` w buildzie | 9 980 | 10 003 | **10 029** | +26 |
| Huby w `sitemap-zestawy.xml` | 2 106 | 2 444 | **2 454** | +10 |
| Udział zgłoszonych | 21,1% | 24,4% | **24,5%** | +0,1 pkt |
| **Zaindeksowane (panel GSC)** | 903 | 903 | **903** | brak odczytu |

Po skoku o 338 tydzień temu (karty P07) przyrost wrócił do zwykłego rytmu. Build czysty, 57 s.

### Inspekcja adresów przez API Search Console

| Adres | Werdykt | coverageState | Crawl | Wiek |
|---|---|---|---|---:|
| `/` | PASS | Submitted and indexed | 25.11 | 5 dni |
| `/artykuly/` | PASS | Submitted and indexed | 20.11 | 10 dni |
| `/artykuly/lego-11514-kosmosy-recenzja/` (opubl. 28.11) | NEUTRAL | URL is unknown to Google | — | w kolejce od 29.11 |
| `/artykuly/lego-harry-potter-wedlug-serialu-hbo-…/` (opubl. 25.11) | **PASS** | Submitted and indexed | **28.11** | 2 dni |
| `/serie/` | PASS | Submitted and indexed | 14.11 | **16 dni** |
| `/wycofania/` | PASS | Submitted and indexed | 21.11 | 9 dni |
| `/ekskluzywne/` | PASS | Submitted and indexed | 19.11 | 11 dni |
| `/promocje-lego/` | PASS | Submitted and indexed | 21.11 | 9 dni |
| `/aktualnosci/` | PASS | Submitted and indexed | 29.11 | 1 dzień |
| `/serie/marvel/` | **NEUTRAL** | **Crawled – currently not indexed** | 01.11 | 29 dni |
| `/zestaw/10280/` | PASS | Submitted and indexed | 22.11 | 8 dni |
| `/zestaw/80056/` (dopisany 16.11) | NEUTRAL | Discovered – currently not indexed | — | 14 dni w kolejce |
| `/zestaw/10698/` (najwięcej kliknięć w tygodniu) | PASS | Submitted and indexed | **10.09** | **81 dni** |
| `/zestaw/42179/` (4 kliknięcia) | PASS | Submitted and indexed | 27.10 | 34 dni |

Tekst o Harrym Potterze według HBO **zaindeksowany w 3 dni od publikacji** — najszybciej w pomiarze. `/serie/marvel/`
po raz trzeci zmienił stan bez nowego crawla (16.11 niezindeksowany, 23.11 zindeksowany, dziś znów nie) — Google
przeklasyfikuje tę samą kopię z 01.11; nic do zrobienia poza odświeżeniem przez kolejkę. `/serie/` 16 dni bez crawla
— kolejka oznacza ją dziś jako ODŚWIEŻENIE. **Hub 10698 z 9 kliknięciami ma crawl z 10.09** — pozycja dla Code wyżej.

Dzisiejsza kolejka: 15 adresów (13 powtórek z 29.11: 4 teksty Piotra i deal 76474 „nieznane", `/nowosci/grudzien-2026/`,
6 hubów „wykryte"; 2 ODŚWIEŻENIA: `/serie/`, `/prezentowniki/`). Stan 558 adresów z historii kolejki: 524 zindeksowane,
22 wykryte, 4 zeskanowane-niezindeksowane, 6 nieznane, 2 „noindex" (stary odczyt).

---

## Kontrola linków sklepowych

Wykonana przez Łowcę (`materialy/kontrola-linkow-2026-11-30.md`). Próba 150 linków, **19 867 w całości (+286)**,
martwych: **0** (tydzień temu 1 — Lidl 43270, usunięty). Nic dla ludzi.

| Sklep | w próbie | żywe | martwe | blokada sklepu | nierozstrzygnięte |
|---|---:|---:|---:|---:|---:|
| ceneo | 49 | 49 | 0 | 0 | 0 |
| planetaklockow | 49 | 49 | 0 | 0 | 0 |
| smyk | 20 | 20 | 0 | 0 | 0 |
| mediamarkt | 6 | 6 | 0 | 0 | 0 |
| lidl | 1 | 1 | 0 | 0 | 0 |
| allegro | 5 | 0 | 0 | 1 | 4 |
| mediaexpert / empik / lego / xkom | 5 każdy | 0 | 0 | 5 każdy | 0 |

O 25 linkach (16,7%) nie wolno powiedzieć „OK" — Allegro, Empik, Media Expert, LEGO.com i x-kom odrzucają ruch
serwerowy. Smyk: 20 „żywych" to kod 200 ze stroną blokady, nie karta z ceną. **Ceneo 49 z 150 losowań** przy
programie zakończonym od 06.11 — próba marnuje trzecią część na sklep, którego linków nie ma na stronie; drobiazg
dla Code w `kontrola-linkow.mjs` (wyłączyć klucze bez sklepu w `afiliacje_rejestr`), bez pozycji.

**Zadanie dla `empik-redirects.mjs --usun-martwe`: brak** (zrzut 25.11 sam zdjął 46 martwych).

---

## TOP artykuły

**Po kliknięciach afiliacyjnych** (polski ruch do sklepu): huby zjadły wszystko — `/zestaw/10698/` 10 (Smyk 9),
`/zestaw/11206/` 6 (Smyk), `/zestaw/11384/` 5, `/zestaw/42179/` 4, `/zestaw/11508/` 4; `/promocje-lego/` 4,
`/serie/friends/` 2, **`/artykuly/x-kom-black-weeks-2026-lego/` — 1, jedyny artykuł**. Prezentowniki 0.

**Po Google:** `/wycofania/` 3, strona główna 2, historia kalendarzy adwentowych 1, klasyczny LEGO Space cz. 1 — 1,
premiera 11390 — 1.

W tym tygodniu weszło **dziesięć tekstów Piotra** (gratis 5011174; BrickLink — dwie wersje, w tym „wrócił po pięciu
dniach"; Harry Potter według serialu HBO; recenzje 60480 i 11514; poczwórne punkty Insiders przedłużone; Marvel 67023
Jeff the Land Shark; Fortnite 77084/77088; Black Friday na LEGO.pl do 30.11; historia Technic 8880), **jeden deal
Łowcy** (76474 Rośliny z Hogwartu, 228,99 zł) i sekcja `#listopad-bf` w kalendarzu z regulaminami u źródła (Radar).
Wzorzec w tygodniu BF ostrzejszy niż zwykle: **artykuły budują widoczność w Google i wiarygodność, kliknięcia do
sklepów idą z hubów przez ChatGPT i ze slajdera na stronie głównej.** Teksty o promocjach (BF LEGO.pl, Allegro BW,
ME BW) nie przyniosły bezpośrednio ani jednego kliknięcia — czytelnik, który z nich klika, trafia na hub, a nie do
sklepu, więc zasługa tekstów może być pośrednia; tego pomiar refererów nie rozróżnia.

---

## Trzy decyzje na ten tydzień

### 1. Konektor Firecrawl — zalogować ponownie *(Marek, panel claude.ai)*
Od 27.11 Radar i Łowca nie czytają stron przez MCP; Radar trzy dni pisał „nie sprawdzono", zanim przeszedł na
skrypt z kluczem. **Zrobić:** Settings → Connectors → Firecrawl → zaloguj. **Kto:** Marek.

### 2. Smyk na czas blokady — drugi tydzień *(Marek)*
Cztery pomiary, ceny z 12–13.11 w tabelach, 29 polskich kliknięć w 30 dni bez jednej transakcji. **Zrobić:** zgoda
na Firecrawl (koszt zmierzyć na 10 kartach) albo wyłączenie Smyka z tabel do odblokowania. **Kto:** Marek.

### 3. Prezentowniki progowe do 200 zł i 200–500 zł *(Marek)*
Konkurencja ma oba, my żadnego; nasze prezentowniki dały 0 z 202 kliknięć tygodnia. **Zrobić:** przepisać progi
albo dopisać dwa teksty do 7.12 (razem z „do 50 zł" z 11.11). **Kto:** Marek.

---

## Czego w tym raporcie nie ma

- **Ręcznego odczytu paneli Allegro, Planety Klocków i SalesMasters** — decyzja 22.09.
- **Mnożnika do 20 000 zł** — cel na 2027.
- **Nowego odczytu liczby zaindeksowanych** — 903 z 06.11, prośba w „Kto co robi".
- **Cen Smyka z tego tygodnia** — blokada bota od 17.11; decyzja 2.
- **Wyniku kontroli w przeglądarce z 20.11** — drugi tydzień.
- **Dzisiejszych cen Empiku i x-komu** — zrzuty z wtorku 25.11; dzisiejszych nie ma do 09:33.
- **Odpowiedzi, czy przebieg Scouta 30.11 był pusty czy padł** — pozycja dla Marka.
- **Pośredniego wpływu tekstów na kliknięcia** (tekst → hub → sklep) — referer pokazuje tylko ostatni krok.
