# Raport Kontrolera — 28.12.2026 (poniedziałek)

> **59 kliknięć z Polski w tygodniu (8,4 dziennie), tydzień temu 717 (102,4).** Koniec okna zamówień przed Wigilią
> i święta: 21.12 — 18, 22.12 — 11, 23–24.12 po 3, 25–27.12 po 6–9. ChatGPT 35 z 59 (59%), huby 52, `/nowosci/` 6,
> artykuły 1. **Empik 4 kliknięcia (tydzień temu 386) i 0 transakcji Tradedoublera w 7 dniach** (tydzień temu 6).
> Okno 28 dni **49,8/dzień** (21.12: 54,9). Google: 6 kliknięć / 332 wyświetlenia (tydzień temu 6 / 494).

> **Reguła z 27.12 działa:** od wdrożenia (27.12 ok. 09:20 UTC) worker odrzucił **162 kliknięcia spoza Polski z naszym
> refererem** (27.12 — 95, 28.12 — 67) jako bot. Zanim weszła, **22.12 między 19:00 a 20:00 UTC przeszła jeszcze jedna
> fala: 472 kliknięcia „human" spoza PL** (BR 113, AR 26, IQ 20, PK 20, TR 20, BD 15… — 70 krajów) z refererami
> `/nowosci/` i `/wycofania/`, 135 zestawów, Media Expert 214, Allegro 151, x-kom 56, Smyk 24, LEGO 21, Empik 6.
> **Performers zobaczył w tygodniu 211 kliknięć — 95% z nich to ta fala**; nasze prawdziwe polskie do Media Expertu: 9.

> **Smyk: `/idz/smyk/<nr>` prowadzi wprost na kartę smyk.com, bez trackera Adtraction** — sprawdzone na produkcji.
> To decyzja Marka z 28.08.2026 (deeplink gubił produkt), zapisana w rejestrze — nie awaria. Skutek dla kamieni:
> Adtraction nie ma czego zatwierdzać, więc **kamień 1 („trzy sieci") jest nieosiągalny, dopóki Smyk nie przejdzie
> przez tracker**. Decyzja 1. Firecrawl: pula odnowiona — **13 636 z 15 029 kredytów**; Radar 24.12 naprawił parser
> LEGO.pl i puścił listing (1 510/1 510). Panel GSC bez odczytu 52 dni. Zrzut Empiku i x-komu zrobiony 22.12.

---

## Kto co robi

**Decyzja 1: 133 polskie kliknięcia do Smyka w 30 dniach (10 w tym tygodniu, 704 karty w `redirects.smyk`) idą wprost na `smyk.com/pl/pl/p/…` bez trackera Adtraction — sprawdzone 28.12 na produkcji (`/idz/smyk/10311` z refererem hubu → karta Orchidei, bez `go.adt256.com`); od początku pomiaru Adtraction ma 0 transakcji.**
**Mamy?** — tak, świadomie: decyzja Marka z 28.08.2026 w `afiliacje_rejestr.json` („LINKUJEMY BEZ PROWIZJI" — deeplink Adtraction w handoffie do netSalesMedia gubił `trg=` i klient lądował na stronie głównej Smyka). Tracker dostaje tylko numery bez karty (link na listing LEGO w Smyku). Cztery miesiące później nikt tego nie sprawdził ponownie.
**Zrobić:** — w panelu Adtraction (generator linków, program Smyk PL) wygenerować deeplink do jednej karty, np. `https://www.smyk.com/pl/pl/p/lego-botanicals-orchidea-kwiaty-10311-i7089503`, i kliknąć go raz we własnej przeglądarce: jeśli ląduje na karcie Orchidei — „tak", Code owija cele z `redirects.smyk` w ten format w `src/worker.js` (po zgodzie, test jak 27.12); jeśli dalej na stronie głównej — „nie", Smyk dostaje w rejestrze i w tabeli EPC stały status „bez prowizji" jak LEGO.com, a kamień 1 liczymy dla dwóch sieci.
**Kto:** — Marek (panel Adtraction, decyzja)

**Decyzja 3: Firecrawl ma 13 636 z 15 029 kredytów (odnowienie 23.12), ale `scripts/smyk-odswiez.mjs` przestaje sam przełączać się na Firecrawl po 31.12 (`DO_KIEDY_AUTO = '2026-12-31'`), a piątkowy odczyt Smyka (`trig_01SLg8WTqDmV7GW29RJKpgpG`) jest wyłączony od 14.12 — blokada Smyka trwa (kontrola linków 28.12: 6 z 18 kart Smyka „blokada sklepu").**
**Mamy?** — częściowo: wtorkowy Dane wt zrobi Smyka 29.12 jeszcze z automatem; od 05.01 przy blokadzie przebieg skończy się na 0 cen, chyba że ktoś poda `--firecrawl` ręcznie. Koszt jednego odczytu Smyka przez Firecrawl: ok. 700 kredytów.
**Zrobić:** — zgoda na przesunięcie `DO_KIEDY_AUTO` na `2027-01-31` (Code, jedna stała) i włączenie piątkowego triggera od 02.01 (Kontroler) — dwa odczyty tygodniowo to ok. 5 600 kredytów miesięcznie z 15 029; albo „tylko wtorek" (ok. 2 800) i piątek zostaje wyłączony.
**Kto:** — Marek (decyzja), potem Code (stała) i Kontroler (trigger)

**Decyzja 2: cztery adresy poza indeksem Google na cztery dni przed premierą fali styczniowej — `/zestaw/11391/` Wieża zegarowa (1 119,99 zł, tekst z 15.12, gratis 50029) i `/zestaw/43036/` Yamal (tekst 23.12): „URL is unknown to Google" mimo obecności w `sitemap-zestawy.xml`; `/zestaw/10374/` (najczęściej klikany hub tygodnia 21.12) „Crawled – currently not indexed" od 04.12 — 24 dni; `/zapowiedzi-lego-2027/` to samo od 29.11 — 29 dni.**
**Mamy?** — częściowo: kolejka indeksacji zgłasza 15 adresów dziennie ze swojej listy (zna 850 adresów, 773 zaindeksowane), ale żadnego z tych czterech nie zgłosiła 21–28.12; pozycja z 21.12 (reguła „≥10 kliknięć") nie weszła.
**Zrobić:** — dziś dopisać te cztery adresy na początek `materialy/indeksacja/kolejka.md` (ręcznie, jak 10374 miało być 21.12) i w `scripts/kolejka-indeksacji.mjs` dodać regułę: huby zestawów z `premiera` w najbliższych 14 dniach obecne w sitemapie — sprawdzić API i zgłosić, gdy nie są zaindeksowane; razem z regułą „≥10 polskich kliknięć w 7 dniach" z 21.12.
**Kto:** — Code (skrypt)

**SPRZECZNOŚĆ: `/zapowiedzi-lego-2027/` (zaktualizowano 10.12) nazywa 11392 Diuna: Szej-Hulud przeciekiem, a `sety.json` ma go jako potwierdzony — premiera 2027-01, polska cena katalogowa 669,99 zł; tekst mówi czytelnikowi nieprawdę o zestawie, który za cztery dni wchodzi do sprzedaży.**
**Mamy?** — częściowo: dane prawidłowe, hub `/zestaw/11392/` poprawny; błąd tylko w tekście strony. Do tego 77094 i 30748 z plakietką „przeciek" są w `sety.json`, ale LEGO ich nie wystawiło — do rozstrzygnięcia przy okazji.
**Zrobić:** — w `src/pages/zapowiedzi-lego-2027.md` przenieść 11392 z listy przecieków do potwierdzonych (cena 669,99 zł, styczeń), sprawdzić 77094 i 30748 wobec `przecieki.json`, podnieść `zaktualizowano`.
**Kto:** — Code (dane, strona)

Pozostałe pozycje — lista tekstów dla Piotra (24, w tym trzy nowe Scouta: tytuł „Nieoficjalnie…" przy oficjalnym już
50029, krótka forma o styczniowych gratisach 50038/50029, dopisek do tekstu o 11391), panel GSC (52 dni), MediaMarkt
(trzy martwe karty, bez decyzji trzeci tydzień), Allegro w tabelach (decyzja 3 z 21.12 bez odpowiedzi), kontrola
w przeglądarce (20.12 bez wyniku), sprzeczności dat (9, bez zmian), kalendarz promocji na 2027 (Radar 28.12 — decyzja
Marka o adresie), pole Firecrawl w `diagnoza.mjs` — są w mailu „Zadania bez właściciela": **117 pozycji, Piotr 24,
Marek 30, Code 61, Cowork 2** (tydzień temu 108). Zamknięte od 21.12: reguła workera (27.12), zrzut Empiku i x-komu
(22.12), runner Wycofań (28.12 zostawił commit), alarm parsera LEGO.pl (Radar 24.12), Firecrawl 60 kredytów (pula
odnowiona), Smyk 144 kliknięcia (wyjaśnione — decyzja 28.08; nowa pozycja wyżej).

---

## Diagnoza środowiska — 2026-12-28 08:33 UTC

**Repo**
- gałąź `kontroler` @ `ed66d0b7`, origin/main @ `ed66d0b7` — 0 commitów ponad main, 0 do nadrobienia, 0 plików niezacommitowanych
- node_modules ✓, astro ✓

**Zmienne środowiska**
- ustawione: 14/14 — komplet

**Dane**
- oferty_feed zaktualizowane: 2026-12-11 (`_meta`; daty per sklep: Empik, Allegro, Planeta Klocków, Media Expert, Lidl — 28.12; Media Markt, x-kom — 26.12; Smyk — 25.12; **LEGO.com — 24.12** (listing po naprawie parsera); Ceneo — 27.10)
- rejestr afiliacji zaktualizowany: 2026-11-06
- import Empiku: **2026-12-22** — Zrzuty Empik i x-kom 22.12.2026: 4 833 + 285 cen, linki kart
- oferty: allegro 6 513, empik 4 833, ceneo 1 808, lego 1 149, planetaklockow 777, smyk 332, mediaexpert 325, xkom 285, mediamarkt 211, lidl 124
- rejestr Scouta (known_sets.json): **1 559/1 559 ✓** (tydzień temu 1 552)

**Dostępy** *(realne wywołania, nie deklaracje)*
- cloudflare: **ok** (kliknięć 7 dni: **14 973**) · r2: **ok** (kubełki: tylkoklocki-obrazy)
- tradedoubler: **ok — ROZJAZD Z REJESTREM** (programy: RTV EURO AGD REJECTED; Media Markt, Allegro.pl, Empik, Lidl Sklep Online, Ceneo.pl ACCEPTED; rozjazd Ceneo: TD ACCEPTED, rejestr „zakończony") — pozorny, pozycja Code z 09.11
- search_console: **ok** (sc-domain:tylkoklocki.pl) · adtraction: **ok** · performers: **ok**
- produkcja: **ok** (200) · link sklepu z przeglądarki: **ok** (302)
- firecrawl: **ok** (bez liczby — pozycja z 14.12); ręcznie `/v2/team/credit-usage` 08:40 UTC: **13 636 z 15 029 kredytów**, okres 23.12–23.01 10:49 UTC

---

## Cztery kamienie milowe na grudzień 2026

| Kamień | Tydzień temu (21.12) | **Dziś (28.12)** | Kierunek |
|---|---|---|---|
| **1. Zatwierdzona prowizja w każdej z 3 sieci z API** | 2 z 3 — TD, Performers; Adtraction 0 | **2 z 3** — TD (90 dni: Ceneo 10, Empik 2 zatw.), Performers (8 zatw. za 267,45 zł od września; w tym tygodniu 0 nowych, 3 nowe pending 9,38 zł); **Adtraction 0 — Smyk bez trackera z decyzji 28.08** | bez zmian; trzecia sieć nieosiągalna bez decyzji 1 |
| **2. EPC per sklep na próbie > 1 transakcji (próg 10 EUR)** | 2 sklepy | **2 sklepy: Empik (90 dni: 18 tr., 30,69 EUR, 2 zatw.), Media Expert (8 zatw. + 42 pending); Media Markt 1 tr.** | bez zmian |
| **3. Kliknięcia z Polski dziennie** | **102,4** (7 dni) / 78,7 (14) / 54,9 (28) | **8,4** (7 dni) / 55,4 (14 dni) / **49,8** (28 dni) | **w dół — święta; okno 28 dni −9%** |
| **4. Zaindeksowane strony (panel GSC)** | 903 *(06.11, dane z 23.10)* | **903** *(ten sam odczyt, 52 dni)* | brak odczytu — prośba w mailu |

### Kamień 1 — Adtraction nie ma czego zatwierdzać

Performers: 8 zatwierdzonych konwersji za 267,45 zł od września (5 za 254,40 zł w oknie 90 dni), 42 oczekujące za
185,91 zł, 1 odrzucona. W tygodniu trzy nowe oczekujące: 21.12 08:43 (176,22 zł → 3,52 zł), 21.12 13:18 (169,99 zł
→ 0,68 zł), 22.12 19:09 (259 zł → 5,18 zł). Tradedoubler w 7 dniach: **0 transakcji** (tydzień temu 6 Empiku) — kliknięć
do Empiku było 4. Adtraction: 0 od początku — i wiadomo dlaczego (Smyk wprost na kartę, decyzja 1).

### Kamień 3 — koniec sezonu w liczbach

| Dzień | 14.12 | 15.12 | 16.12 | 17.12 | 18.12 | 19.12 | 20.12 | 21.12 | 22.12 | 23.12 | 24.12 | 25.12 | 26.12 | 27.12 | 28.12* |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Kliknięcia PL | 129 | 179 | 166 | 112 | 49 | 35 | 47 | **18** | **11** | **3** | **3** | **9** | **6** | **8** | 1 |
| w tym Empik | 72 | 100 | 84 | 63 | 26 | 18 | 23 | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 0 |

\* do 08:30 UTC. Szczyt 14–17.12 to zamówienia z dostawą przed Wigilią, prawie w całości przez ChatGPT do Empiku
(referery hubów z `utm_source=chatgpt.com`: 10374 — 42, 11384 — 27, 60470 — 24, 42212 — 23, 10328 — 21). Po 20.12
ten strumień zniknął: ChatGPT w tym tygodniu 35 kliknięć, Empik 4. To sezon, nie awaria — worker, huby i linki
Empiku działają (zrzut 22.12), a Google pokazuje nas w wynikach jak tydzień temu (pozycje 1–3 dla nowych fraz).
Punkt odniesienia: 22.09 — 7,4 dziennie; dziś 8,4; okno 28 dni 49,8.

---

## Harmonogram

**Data odczytu z konta: 28.12 07:46 CET — dzisiejsza.** 21 Routines (18 serwisu + 3 inne), 17 serwisowych włączonych,
**piątkowy Smyk wyłączony od 14.12** (❌ w zrzucie — decyzja 3). **Kolizji brak.** Zmian w cronach w tygodniu: brak.
Wszystkie włączone zadania odpaliły się w terminie (ostatnie odpalenia 27–28.12; tygodniowe: Wycofania 28.12 06:10,
Harmonogram 28.12 07:45, Dane wt 22.12 05:34, Przypomnienie o zrzucie 21.12 08:15 — dzisiejsze 08:15 po odczycie).

Commity w 7 dniach (od 21.12 08:43): **Łowca 7, Radar 7 (+ parser LEGO.pl 24.12), Kolejka indeksacji 7, Weryfikacja
ofert 7, Scout 6** (bez 25–26.12 — święta), **Dane wt 1** (22.12, Ceneo + Smyk; LEGO.pl pominięte — alarm; Radar
nadrobił 24.12), **Wycofania 1** (28.12, `3169953`, 263 zmiany — po tygodniu bez commita), **Zrzuty Empiku i x-komu
1** (22.12, `b7baaec`), **Worker 2** (27.12: reguła `be74a63` + RUNBOOK `9951166`), Kontroler 21.12. Skrzynka Piotra:
**10 nowych tekstów + 25 kart P07 + 8 recenzji zaktualizowanych ze zdjęciami** (21–27.12). Razem ok. 60 commitów.

---

## Archiwum dziennika

`archiwum-dziennika.mjs`: przeniesione **13 wpisów** — 12 do `materialy/dziennik-archiwum-2026-12.md`, 1 do
`-2026-11.md`; `DZIENNIK.md` 2 281 → 2 179 linii. Zatrzymane mimo wieku (otwarte „Do zrobienia" bez „→ zamknięte"):
8 pozycji z października (Scout 24.10, 29.10; Code 20.10; Dane wt 20.10; Kontroler 19.10; Radar 06.10, 14.10, 19.10)
i 3 wpisy Code „w toku" z września. Bez błędu sekcji stałej.

---

## Świeżość tekstów

`swiezosc-tekstow.mjs`: **195 tekstów** (tydzień temu 184), **1 SPRZECZNOŚĆ** (tydzień temu 0): `/zapowiedzi-lego-2027/`
nazywa przeciekiem 11392 Szej-Hulud, który w `sety.json` ma premierę 2027-01 i cenę 669,99 zł — pozycja Code wyżej;
do sprawdzenia 77094, 30748 (jak tydzień temu). **Przestarzałe — 11** (tydzień temu 12), jedną linijką:
- `/artykuly/lego-star-wars-styczen-2027-przecieki/` (20.10) — 10 rozstrzygnięć nowszych (75463, 75464, 75476, 30749, 75470, 75466, 75478, 75480…)
- `/artykuly/lego-ninjago-styczen-2027-przecieki/` (22.10) — 9 (71876–71889 potwierdzone 03.12)
- `/artykuly/nieoficjalnie-lego-city-na-styczen-2027-modulowy-posterunek-policji/` (19.11) — 14
- `/artykuly/lego-speed-champions-f1-2027-jedenascie-bolidow-z-dwoma-kierowcami/` (19.11) — 11
- `/artykuly/nowosci-lego-na-poczatek-2027-spider-man-hogwart-formula-1-ninjago-bmw/` (04.12) — 8
- `/artykuly/lego-star-wars-na-50-lecie-sagi-siedem-zestawow-od-1-stycznia-2027/` (04.12) — 3
- `/artykuly/lego-fortnite-77084-p-1000-i-77088-guacos-tacos-oficjalnie-dwa-zestawy/` (27.11) — 2
- `/artykuly/lego-ninjago-71888-ivos-ninja-dojo-oficjalnie-3495-elementow/` (06.11) — 1 (71888 „zmieniony" 07.11)
- `/artykuly/trzy-upominki-na-lego-pl-od-9-do-15-listopada-batman-z-retro-gry-wideo/` (10.11) — 1
- `/artykuly/nieoficjalnie-lego-architecture-21070-angkor-wat-swiatynia-z-kambodzy/` (30.11) — 1
- `/artykuly/nieoficjalnie-30-seria-minifigurek-lego-71054-w-styczniu-2027-rycerz/` (11.12) — 1

**Sprzeczności dat premier — 9 zestawów, bez zmian:** 71054 (przedsprzedaż 11.12 jako data), 77259, 80122, 80123,
11381, 11391, 42248, 43332, 75467 (`opis` „1 stycznia" wobec kart P07 „4 stycznia" albo FAQ „1 marca"). Pozycje Code
z 02.11, 23.11, 07.12 z „↻".

---

## Zadania bez właściciela

Mail „Zadania bez właściciela — 28.12.2026": **117 pozycji** (tydzień temu 108) — **Piotr 24, Marek 30, Code 61,
Cowork 2**. Nowe od 21.12: Scout ×7 (Spider-Man 22.12, Yamal 23.12, 50029 ×2, 50038, tytuł „Nieoficjalnie…"),
Radar ×6 (kalendarz promocji 2027 — decyzja o adresie; kalendarz eventów; dystrybucja fali 2027; okazje cenowe),
Łowca 24.12 (43018 Messi 199 zł — okno zamknęło się po dniu), Kontroler 21.12 ×2 (10374, Smyk — ta druga dziś
zamknięta i zastąpiona decyzją 1). Zamknięte od 21.12: **6** (reguła workera, zrzut, Wycofania, parser LEGO.pl,
Firecrawl 60, Smyk 144). Najstarsze otwarte: Radar 14.10 (minicykle GwP — Piotr), Kontroler 19.10 (SalesMasters),
Code 20.10 (Star Wars a `przecieki.json`), Dane wt 20.10 (71835 Lidl bez katalogu).

---

## Ruch botów — 14 tysięcy i 472, które przeszły

| Grupa | 7 dni | Tydzień temu |
|---|---:|---:|
| **human** (po filtrze) | **533** | 1 763 |
| z tego z Polski | **59** | 717 |
| z tego spoza Polski — fala 22.12 19:00–20:00 UTC | **472** | 930 (19.12) |
| z tego spoza Polski — reszta (26.12, 2 kliknięcia) | 2 | 116 |
| **bot** | **14 417** | 38 367 |
| test (`x-tk-test`, testy reguły 27.12) | 22 | — |
| nieoznaczone (sprzed 14.09) | 0 | 0 |

Boty: SG 4 687, US 3 274, BR 1 104, FR 458, JP 418, GB 409; bez referera 12 207, strona główna 717, `/serie/technic`
202, `/serie/seasonal` 134, `/serie/harry-potter` 128; sklepy: Allegro 4 351, LEGO 4 211, Empik 3 242, Planeta 676.
Dni: 21.12 — 912, 22.12 — 2 827, 23–27.12 po 1 400–2 400. Udział „brak-linku" po ruchu ludzkim: **0%** (533 ok).

**Fala 22.12** — ten sam skrobak co 19.12, tym razem z refererami `/nowosci/` i `/wycofania/` (po 5 kliknięć na numer,
135 zestawów, 70 krajów przez proxy). Przeszła, bo reguła z 27.12 jeszcze nie istniała. Konsekwencja widoczna u sieci:
**Performers zarejestrował 211 kliknięć w tygodniu przy 9 prawdziwych** (214 z fali poszło na tracker Media Expertu),
Allegro dostało 151, SalesMasters (x-kom) 56, Tradedoubler 6. Od 27.12 09:20 UTC worker odrzuca takie kliknięcia:
**95 (27.12) + 67 (28.12 do 08:30)** — bot z naszym refererem i krajem spoza PL ląduje na hubie z `?idz=odrzucony`.
Nic do zrobienia — reguła jest; gdyby Performers zapytał o jakość kliknięć z 22.12, odpowiedź jest w tym akapicie.

---

## EPC per sklep

Kliknięcia: ruch ludzki z Polski. Prowizje: z API, Performers z podziałem na statusy. Allegro, Planeta Klocków i x-kom — model.

| Sklep | Kliki PL 7 dni | Kliki PL 30 dni | Prowizja 30 dni | EPC 30 dni | Podstawa |
|---|---:|---:|---:|---:|---|
| Empik | **4** | 752 | **28,00 EUR** (15 tr., 0 zatw.) | **0,037 EUR** | TD; 90 dni: 18 tr., 30,69 EUR, 2 zatw. |
| Allegro | 19 | 213 | — | **model** | panel 06.11: 16,88 zł / 90 dni |
| Media Expert | 9 | 182 | 0 zatw. / **159,81 zł pending** (29) | **0 zatw.** / 0,88 zł pending | Performers; 60 dni: 1 zatw. 28,98 zł; 90 dni: 5 zatw. 254,40 zł |
| Smyk | 10 | 133 | 0,00 zł | **bez prowizji** | linki wprost na kartę, bez trackera (decyzja 28.08) — decyzja 1 |
| LEGO.com | 8 | 72 | — | **0 z definicji** | brak programu |
| x-kom | 2 | 55 | — | **model** | SalesMasters; stawka nieznana |
| Lidl | 3 | 48 | 0,00 EUR | — | TD, 1,82 EUR zatw. (wrzesień) |
| Media Markt | 4 | 28 | **4,03 EUR** (1 tr.) | 0,14 EUR | TD; nadal jedna transakcja |
| Planeta Klocków | 0 | 4 | — | **model** | webePartners, brak API |
| **Razem** | **59** | **1 487** | **32,03 EUR + 159,81 zł pending** | | 3 sieci z API; 90 dni: 35,38 EUR + 254,39 zł zatw. |

Empik: 15 transakcji w 30 dni na 752 kliknięcia (2,0%) — ale w tym tygodniu 4 kliknięcia i 0 transakcji; 30-dniowe
liczby to echo 14–17.12. Media Expert: 29 oczekujących na 182 kliknięcia (16%) — proporcja stała; nowe zatwierdzenia
Performers wrzuca partiami (ostatnia 14–21.12, październik), kolejna partia — listopad — powinna przyjść w połowie
stycznia (cykl 65–75 dni). **Smyk przestaje być zagadką:** 133 kliknięcia bez trackera to 0 zł z definicji.

### Performers liczy — jedenasty tydzień

| Tydzień | Nasze kliknięcia PL do ME | Performers | Udział |
|---|---:|---:|---:|
| 01–07.12 | 39 | 32 | 82% |
| 08–14.12 | 50 | 40 | 80% |
| 15–21.12 | 60 | 72 | 120% |
| 22–28.12 | **9** | **211** | **2 344%** — fala 22.12 (214 na tracker) |

---

## Widoczność w Google

| Okres | Kliknięcia | Wyświetlenia | CTR | Pozycja |
|---|---:|---:|---:|---:|
| 7 dni (19–26.12) | **6** | 332 | 1,81% | 17,3 |
| 14 dni (12–26.12) | 12 | 787 | 1,52% | 12,9 |
| Poprzednie 7 dni (12–19.12, raport 21.12) | 6 | 494 | 1,21% | 9,8 |

Wyświetlenia −33% tydzień do tygodnia (święta), pozycja średnia z 9,8 na 17,3 — ubyło wyświetleń huba 72537 na
pozycji 2 (90 → poza TOP). Kliknięcia: strona główna (14 wyświetleń), poradnik Insiders (21 wyświetleń, pozycja 14,6),
72118 Smart Play, huby 21063, 71871 (pozycja 2), 72166 (pozycja 4) — po jednym. Frazy z pozycją 1–3 bez kliknięcia:
„11395 lego" (1), „75449" (1), „21368 lego" (2), „76473 lego" (2,5). W 14 dniach strona główna 3 kliknięcia / 23
wyświetlenia, hub 43017 1 / 9 (pozycja 2,6).

---

## Indeksacja

### Liczby z builda

| Miara | 14.12 | 21.12 | **28.12** | Zmiana t/t |
|---|---:|---:|---:|---:|
| Huby `/zestaw/` w buildzie | 10 191 | 10 193 | **10 197** | +4 |
| Huby w `sitemap-zestawy.xml` | 2 584 | 2 586 | **2 593** | +7 |
| Udział zgłoszonych | 25,4% | 25,4% | **25,4%** | 0 |
| **Zaindeksowane (panel GSC)** | 903 | 903 | **903** | brak odczytu (52 dni) |

Build czysty. Kolejka indeksacji zna **850 adresów: 773 zaindeksowane** (21.12: 724 z 790), 38 wykryte, 30 zeskanowane-
niezindeksowane, 9 nieznane; zgłasza 15 dziennie bez przerwy (21–28.12 codziennie).

### Inspekcja adresów przez API Search Console

| Adres | Werdykt | coverageState | Crawl | Wiek |
|---|---|---|---|---:|
| `/` | PASS | Submitted and indexed | 24.12 | 4 dni |
| `/artykuly/` | PASS | Submitted and indexed | 23.12 | 5 dni |
| `/artykuly/lego-42232-koenigsegg-…-recenzja/` (opubl. 23.12) | **PASS** | Submitted and indexed | 26.12 | 2 dni |
| `/artykuly/lego-76463-zamek-hogwart-…-recenzja/` (zaktualiz. 26.12) | PASS | Submitted and indexed | 20.11 | **38 dni** |
| `/serie/` | PASS | Submitted and indexed | 27.12 | 1 dzień |
| `/wycofania/` | PASS | Submitted and indexed | 19.12 | 9 dni |
| `/ekskluzywne/` | PASS | Submitted and indexed | 26.12 | 2 dni |
| `/nowosci/` | PASS | Submitted and indexed | 20.12 | 8 dni |
| `/zapowiedzi-lego-2027/` | **NEUTRAL** | **Crawled – currently not indexed** | 29.11 | **29 dni** |
| `/zestaw/10374/` | **NEUTRAL** | **Crawled – currently not indexed** | 04.12 | **24 dni** |
| `/zestaw/72537/` | PASS | Submitted and indexed | 21.12 | 7 dni |
| `/zestaw/11391/` (Wieża zegarowa, premiera 01.01) | **NEUTRAL** | **URL is unknown to Google** | — | — |
| `/zestaw/43036/` (Yamal, tekst 23.12) | **NEUTRAL** | **URL is unknown to Google** | — | — |

Nowa recenzja z 23.12 zaindeksowana w trzy dni; stara recenzja 76463 zaktualizowana 26.12 ze zdjęciami — Google
na kopii z 20.11 (kolejka powinna ją odświeżyć). **Cztery adresy poza indeksem — decyzja 2.** `sitemap-priorytet.xml`
— bez zmian wobec poprzednich tygodni (API nie zwraca listy map; prośba do Marka z 22.09 stoi).

---

## Kontrola linków sklepowych

Plik Łowcy `materialy/kontrola-linkow-2026-12-28.md` (08:30 PL) — próba 150 z 20 247 linków, **martwych: 1**.

| Sklep | w próbie | żywe | martwe (404/410) | blokada sklepu | nierozstrzygnięte |
|---|---:|---:|---:|---:|---:|
| planetaklockow | 53 | 53 | 0 | 0 | 0 |
| ceneo | 44 | 44 | 0 | 0 | 0 |
| smyk | 18 | 12 | 0 | **6** | 0 |
| lidl | 6 | 5 | **1** | 0 | 0 |
| mediamarkt | 4 | 4 | 0 | 0 | 0 |
| empik | 5 | — | — | 5 | 0 |
| allegro | 5 | — | — | 3 | 2 |
| mediaexpert | 5 | — | — | 5 | 0 |
| lego | 5 | — | — | 5 | 0 |
| xkom | 5 | — | — | 5 | 0 |

Empik, Allegro, Media Expert, LEGO.com i x-kom: **nie sprawdzone** (blokada ruchu serwerowego, 29 linków). Martwy:
**Lidl 10954 Pociąg z cyferkami (404)** — Łowca sam skasował wpis z `redirects.lidl` w tym samym commicie (`fee7f99a`,
wyjątek od append-only z 03.11; 119 wpisów Lidla). Smyk: 6 z 18 w blokadzie — bot nadal zasłania część kart (decyzja 3).
Trzy martwe karty MediaMarkt (21034, 60373, 10473) nie trafiły do próby — wpisy stoją, bez decyzji.

---

## TOP artykuły

**Po kliknięciach afiliacyjnych** (polski ruch do sklepu, 59): huby 52 — `/zestaw/10374/` 7 (ChatGPT), 43029 4
(ChatGPT), 10311 3, 10367 2, 10334 2, 11375 2, 72045 2, 71432 2; **`/nowosci/` 6**; artykuły 1 (recenzja 76463 Hogwart
→ sklep); strona główna 0; prezentowniki 0. Nowość tygodnia: po raz pierwszy lista `/nowosci/` daje kliknięcia z Polski
(6 — 10% tygodnia).

**Po Google:** strona główna, poradnik Insiders, 72118 Smart Play, huby 21063, 71871, 72166 — po jednym.

W tygodniu weszło **10 tekstów Piotra**: recenzje 31376 chomik, 42232 Koenigsegg, 11504 skrzydłokwiat, 11506 bujające
się roślinki; aktualności 43036 Yamal, wyprzedaż LEGO.pl do 31.12, 40776 Stoisko z gorącą czekoladą gratis, 50029 Kasa
biletowa (tytuł do poprawki — Scout 28.12); historyczne: 10 lat BrickHeadz, Castle 1978–1992. Do tego **25 kart P07**
(27.12) i **8 recenzji ze zdjęciami** (26.12: 21276, 42646, 77256, 42682, 75461, 31169, 77248, 76463). Radar dopisał
do kalendarza promocji sekcje o gratisie 40776 (próg 705 zł, do 31.12), styczniowych upominkach (50029, 50038, 50028)
i pięć odczytów wyprzedaży LEGO.pl (127 → 125 pozycji, 15 po −50%). Wzorzec jedenasty tydzień: huby przez ChatGPT
robią ruch do sklepów (59% także w pustym tygodniu); teksty dają pozycje w Google.

---

## Trzy decyzje na ten tydzień

### 1. Smyk przez tracker Adtraction — test deeplinku *(Marek, panel)*
133 polskie kliknięcia miesięcznie idą wprost na karty Smyka bez prowizji (decyzja 28.08, od tamtej pory bez ponownego
testu); Adtraction nie ma czego zatwierdzać, więc kamień 1 stoi na dwóch sieciach. **Zrobić:** wygenerować w panelu
Adtraction deeplink do karty 10311 i kliknąć raz: ląduje na karcie → Code owija cele w workerze; strona główna →
Smyk „bez prowizji" na stałe. **Kto:** Marek.

### 2. Cztery adresy poza indeksem przed premierą 01.01 *(Code)*
Huby 11391 i 43036 nieznane Google, 10374 i `/zapowiedzi-lego-2027/` zeskanowane bez indeksu od 24–29 dni; kolejka
ich nie zgłasza. **Zrobić:** dziś ręcznie do `kolejka.md`, reguła „premiera w 14 dni + sitemapa" i „≥10 kliknięć"
w `kolejka-indeksacji.mjs`. **Kto:** Code.

### 3. Smyk przez Firecrawl po 31.12 *(Marek)*
Pula 13 636 kredytów, a automat w `smyk-odswiez.mjs` wygasa 31.12; piątkowy trigger wyłączony od 14.12; blokada Smyka
trwa. **Zrobić:** zgoda na `DO_KIEDY_AUTO = '2027-01-31'` i piątek od 02.01 (ok. 5 600 kredytów/mies.) albo „tylko
wtorek" (ok. 2 800). **Kto:** Marek, potem Code i Kontroler.

---

## Czego w tym raporcie nie ma

- **Ręcznego odczytu paneli Allegro, Planety Klocków i SalesMasters** — decyzja 22.09.
- **Mnożnika do 20 000 zł** — cel na 2027.
- **Nowego odczytu liczby zaindeksowanych** — 903 z 06.11, 52 dni; prośba o odczyt raportu „Strony" w panelu GSC.
- **Wyniku kontroli w przeglądarce** — ani z 20.11, ani z 20.12; następna 20.01.
- **Kliknięć raportowanych przez Tradedoublera** — pozycja Code z 07.12 (6 kliknięć fali 22.12 poszło do TD).
- **Odpowiedzi na decyzje z 14.12 (MediaMarkt, lista EOL) i decyzję 3 z 21.12 (Allegro w tabelach)** — bez śladu.
- **Zweryfikowanej przyczyny spadku kliknięć** poza sezonem — ChatGPT przestał kierować do nas po 20.12; czy wróci
  w styczniu, pokaże raport 04.01.
- **Konwersji z fali 22.12** — konwersja Performers z 22.12 19:09 (259 zł) wypada w godzinie fali; czy to klient
  czy bot, rozstrzygnie status (bot nie kupuje — jeśli zostanie zatwierdzona, była prawdziwa).
