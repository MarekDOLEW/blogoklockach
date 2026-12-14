# Raport Kontrolera — 14.12.2026 (poniedziałek)

> **385 kliknięć z Polski w tygodniu (55 dziennie), niedziela 13.12 — 139.** Tydzień temu 233, dwa tygodnie temu 202.
> Okno 28 dni **31,3** dziennie (07.12: 19,4). ChatGPT 68%, huby 319, slajder na stronie głównej 65 (52 do Empiku),
> artykuły 0. **Empik: 215 kliknięć i 7 transakcji Tradedoublera za 14,98 EUR — najlepszy tydzień Empiku** (3,3%
> konwersji, tydzień temu 1,8%). Performers: 7 nowych oczekujących, razem **37 za 405,44 zł, zatwierdzeń od września zero.**

> **Firecrawl: 402 kredyty do odnowienia 23.12.** Blokada bota Smyka wróciła 08.12, a próbka w skrypcie jej nie łapała
> (12 czystych kart, potem 611 błędów na 704); 11.12 ręczny odczyt przez Firecrawl na polecenie Marka poszedł poniżej
> zapasu i zjadł 704 kredyty. Skrypt od dziś przełącza się także w trakcie przebiegu, ale do 23.12 nie przełączy się
> wcale (zapas 800) — ceny Smyka zostają z 11.12. Piątkowy odczyt znów wyłączony. Decyzja 1.

> Boty: 21 456 odrzuconych kliknięć (tydzień temu 20 905), filtr bez wyjątku szósty tydzień. Scout domknął styczniową
> falę 2027 (known_sets +37, razem +131 w dwa tygodnie), Piotr dał 16 tekstów. **Lista zadań dla Piotra urosła z 9 do 18**
> — to teksty o fali 2027 od Scouta. Panel GSC bez odczytu 38 dni.

---

## Kto co robi

**Decyzja 1: Firecrawl ma 402 kredyty z 5 000 do odnowienia 23.12 — po ręcznym pełnym odczycie Smyka 11.12 (704 kredyty, poniżej zapasu 800); ceny Smyka w hubach zostaną z 11.12 (412 cen) przez dziewięć dni, bo `smyk-odswiez.mjs` nie przełączy się na Firecrawl bez zapasu, a curl dostaje 85% blokad.**
**Mamy?** — częściowo: 402 kredyty wystarczą na listing LEGO.pl jutro (~75) i codzienne odczyty Radaru/Łowcy (~15/dzień) do 23.12 — pod warunkiem, że nikt nie zleci odczytu Smyka ręcznie.
**Zrobić:** — wybrać: (a) Smyk stoi do 23.12 (0 zł, ceny sprzed świątecznego szczytu w jednym sklepie z dziesięciu), albo (b) dokupić kredyty w panelu Firecrawl (plan ma Pay-as-you-go do 20 USD/mies. — budżet z 06.11) i wtedy Code zleci jeden odczyt. Do tego reguła: pełny odczyt Smyka przez Firecrawl poniżej zapasu tylko decyzją w dzienniku, z kwotą.
**Kto:** — Marek (decyzja, kredyty)

**Decyzja 2: kontrola linków 14.12 znalazła dwie martwe karty Media Markt (410): 21034 Londyn i 60373 Łódź strażacka — `redirects.mediamarkt` nie jest w wyjątkach od append-only (są: empik, xkom, lidl), więc linki z hubów prowadzą na 410.**
**Mamy?** — tak: raport `materialy/kontrola-linkow-2026-12-14.md`, wpisy w `redirects.mediamarkt` (208 ofert z feedu TD).
**Zrobić:** — zgoda na dopisanie `redirects.mediamarkt` do wyjątków w CLAUDE.md (jak Lidl 03.11: kasuje tylko karta 404/410 z poniedziałkowej kontroli); po zgodzie Kontroler zmienia CLAUDE.md, Łowca kasuje oba wpisy przy następnej kontroli.
**Kto:** — Marek (decyzja)

**Decyzja 3: aplikacja LEGO Insiders od 08.12 pokazuje oficjalną listę EOL (terminy wycofań) — nasz `wycofania.json` (438 numerów) opiera się na listach serwisów i obserwacji sklepu, oficjalnej listy LEGO nie ma; z kontenera aplikacji nie zobaczymy.**
**Mamy?** — nie.
**Zrobić:** — otworzyć listę EOL w aplikacji Insiders na telefonie i sprawdzić trzy rzeczy: czy są numery zestawów, czy są daty, czy da się ją skopiować/wyeksportować; zrzuty ekranu albo tekst do panelu (Wgraj) — runner Wycofań dostanie z tego najlepsze źródło, jakie istnieje.
**Kto:** — Marek (telefon)

**Lista tekstów dla Piotra urosła w tydzień z 9 do 18 pozycji — Scout zostawia 1–2 propozycje dziennie o fali 2027 (11391 Wieża Zegarowa, DUPLO, Technic, Harry Potter — sześć zestawów, kalendarz F1 43057, 67021 Doctor Doom, serie kolekcjonerskie, Disney, Creator, BrickHeadz, Cutelings), a Piotr publikuje 16 tekstów tygodniowo według własnego wyboru; z 18 pozycji w tym tygodniu powstał jeden tekst (11391).**
**Mamy?** — częściowo: dane i huby dla wszystkich tych fal są; lista „do opisania" w panelu działa od 08.12.
**Zrobić:** — ustalić z Piotrem, czy lista Scouta jest dla niego kolejką czy podpowiedzią; jeśli podpowiedzią — Kontroler zamyka pozycje Scouta dla Piotra po 14 dniach bez tekstu, zamiast nosić je w mailu miesiącami. Propozycja trzech pierwszych, gdyby kolejką: Marvel przed „Doomsday" (film w tym tygodniu, teza z naszych danych), Harry Potter — dopisek sześciu zestawów do tekstu 0060, 67021 Doctor Doom.
**Kto:** — Marek (decyzja z Piotrem)

**Scout 14.12: 158 zestawów z premierą w 2027 nie ma polskiej ceny katalogowej, a karty stoją już na LEGO.pl ze statusem „Wkrótce dostępne" i ceną (11518 — 84,99 zł); bez RRP hub nie liczy drabiny cenowej ani progu zakupu.**
**Mamy?** — częściowo: numery, nazwy, elementy i ceny w euro są; polskie ceny ma 31 wpisów z 2027.
**Zrobić:** — jutrzejszy listing LEGO.pl („Dane wt", ~75 kredytów) sprawdzić pod kątem kart „Wkrótce dostępne" — jeśli listing je niesie, `wczytaj-rrp.mjs` weźmie ceny bez dodatkowego kosztu; jeśli nie, zaciąg kart czeka na odnowienie puli 23.12 (158 kredytów) albo zrzut z przeglądarki.
**Kto:** — Code (dane), ewentualnie Cowork (przeglądarka)

**`prowizje-raport.mjs` nadal nie czyta kliknięć Tradedoublera (pozycja z 07.12): Empik dostał w tygodniu 215 naszych kliknięć i dał 7 transakcji — nie wiemy, ile z tych 215 TD w ogóle policzył.**
**Zrobić:** — jak 07.12: odczyt kliknięć per program z Publisher API TD za okno `--dni`, obok transakcji.
**Kto:** — Code (skrypt)

**Daty premier: 7 sprzeczności (tydzień temu 6) — nowa 71054 (tekst: przedsprzedaż „11 grudnia 2026" wobec premiery 1.01.2027), ta sama klasa co 77259 (ceny „z grudnia 2026"): `swiezosc-tekstow.mjs` liczy datę przedsprzedaży i datę cen jako datę wejścia do sprzedaży; 43332 i 75467 (karty P07) bez zmian, 80122/80123 czwarty tydzień, 11381 siódmy.**
**Zrobić:** — w `swiezosc-tekstow.mjs` pomijać daty w zdaniach z „przedsprzedaż", „ceny z", „cena z" (71054, 77259 znikną), a 43332 i 75467 rozstrzygnąć na Bricksecie — jedna poprawka zamiast siedmiu tygodniowych alarmów.
**Kto:** — Code (dane, skrypt)

**Panel GSC („Strony") bez odczytu od 06.11 — 38 dni; kamień 4 stoi na 903 z danych z 23.10, sitemapa hubów 2 584.**
**Zrobić:** — odczytać raport „Strony" w panelu GSC i zapisać jak `materialy/indeksacja/gsc-strony-2026-11-06.md`.
**Kto:** — Cowork (panel) albo Marek (panel)

**Smyk: piątkowy odczyt (`trig_01SLg8WTqDmV7GW29RJKpgpG`) znów wyłączony 14.12; `smyk-odswiez.mjs` sprawdza od dziś udział blokad co 48 kart w trakcie przebiegu (08.12 i 11.12 próbka 12 kart wyszła czysta, pełny przebieg 611 i 621 błędów) i czyta kredyty z `/v2` (v1 wyłączane 17.12).**
**Zrobić:** — nic; zapis w historii harmonogramu i RUNBOOK; włączyć piątek, gdy próbka wtorkowa przejdzie bez blokad.
**Kto:** — Kontroler (zrobione)

Pozostałe pozycje z dziennika — Performers (37 oczekujących, bez śladu odpowiedzi opiekuna po zgodzie z 07.12),
kontrola w przeglądarce 20.11 bez wyniku (następna 20.12), prompt Radaru — 44 pozycje „zrobione" bez linii, Wydarzenia
klockowe, „oferty miesiąca" i Amazon, Merlin/LEGOLAND (tematy korporacyjne — Radar 13.12), kod Allegro w koszyku
(Radar 11.12), „od kiedy ta cena stoi" w komponencie ceny (Radar 13.12), błędne RRP 40892/40891/40917 (Łowca 12–13.12),
Firecrawl /v1 w skillach Coworka przed 17.12 (Wycofania 14.12) — są w mailu „Zadania bez właściciela" (id `01a273b6`):
**100 pozycji, Piotr 18, Marek 27, Code 54, Cowork 1** (we wstępie maila podałem 102/29/53 — prawidłowe liczby są te).

---

## Diagnoza środowiska — 2026-12-14 08:33 UTC

**Repo**
- gałąź `kontroler` @ `d31b301`, origin/main @ `d31b301` — 0 commitów ponad main, 0 do nadrobienia, 0 plików niezacommitowanych
- node_modules ✓, astro ✓

**Zmienne środowiska**
- ustawione: 14/14 — komplet

**Dane**
- oferty_feed zaktualizowane: 2026-12-11 (Smyk ręcznie 11.12; feed Łowcy ma daty 14.12 per sklep)
- rejestr afiliacji zaktualizowany: 2026-11-06
- import Empiku: **07.12** (zrzut Empik + x-kom; dzisiejszego nie ma do 09:40 PL — diagnoza pokazuje „2026-12-11 — Weryfikacja ofert", bo bierze ostatni commit dotykający danych Empiku)
- oferty: allegro 6 411, empik 5 126, ceneo 1 808, lego 1 125 (+93 — listing 08.12 z falą 2027), planetaklockow 845 (−79), xkom 475, mediaexpert 456 (−61), **smyk 415 (−55; daty 11.12)**, mediamarkt 208, lidl 121
- rejestr Scouta (known_sets.json): **1 549/1 549 ✓ (tydzień temu 1 512, +37)**

**Dostępy** *(realne wywołania, nie deklaracje)*
- cloudflare: **ok** (kliknięć 7 dni: **21 873**) · r2: **ok**
- tradedoubler: **ok — ROZJAZD Z REJESTREM** (Ceneo: TD ACCEPTED, rejestr `zakonczony`) — pozorny, pozycja Code z 09.11 szósty tydzień
- search_console: **ok** · adtraction: **ok** · performers: **ok**
- produkcja: **ok** (200) · link sklepu z przeglądarki: **ok** (302)
- firecrawl: **ok, ale bez liczby kredytów** — diagnoza pyta `/v2/team/credit-usage` (poprawka 653f8c0 z dzisiejszego poranka), a czyta pole `remaining_credits`, które w v2 nazywa się `remainingCredits`; ręczne wywołanie v2: **402 kredyty z 5 000, okres do 23.12 10:49 UTC** (tydzień temu 2 112). Pozycja Code niżej.

Media Expert 517 → 456 i Planeta Klocków 924 → 845: po sezonie niedostępne odpadają z feedów. LEGO.com 1 032 → 1 125:
listing 08.12 wziął karty „Wkrótce dostępne" fali 2027 (z ceną? — pozycja Scouta wyżej).

---

## Cztery kamienie milowe na grudzień 2026

| Kamień | Tydzień temu (07.12) | **Dziś (14.12)** | Kierunek |
|---|---|---|---|
| **1. Zatwierdzona prowizja w każdej z 3 sieci z API** | 2 z 3 — TD, Performers | **2 z 3 — TD (14 zatwierdzonych, 90 dni: Ceneo 11, Lidl 1, Empik 2), Performers (3 z września — poza oknem 90 dni; 37 pending za 405,44 zł, 0 nowych zatwierdzeń); Adtraction 0** | bez zmian |
| **2. EPC per sklep na próbie > 1 transakcji (próg 10 EUR)** | 2 sklepy | **2 sklepy: Empik (14 tr., 1 102 EUR, 2 zatw.), Media Expert (37 pending)** | bez zmian |
| **3. Kliknięcia z Polski dziennie** | 33,3 (7 dni) / 19,4 (28 dni) | **55,0** (7 dni) / 44,1 (14 dni) / **31,3** (28 dni) | **w górę — trzeci tydzień wzrostu** |
| **4. Zaindeksowane strony (panel GSC)** | 903 *(06.11, dane z 23.10)* | **903** *(ten sam odczyt, 38 dni)* | brak odczytu — prośba wyżej |

### Kamień 1 — Empik dowozi transakcje, Performers nie zatwierdza

Tradedoubler, 7 dni: **7 transakcji Empiku, 620,44 EUR obrotu, 14,98 EUR prowizji** — więcej niż w całym listopadzie.
30 dni: Empik 11 transakcji, 18,88 EUR (0 zatwierdzonych — Empik zatwierdza po ~60 dniach, 2 z września przeszły).
90 dni: 27 transakcji, 28,47 EUR, zatwierdzone 14 (Ceneo 11 po groszach, Lidl 1, Empik 2 = 4,91 EUR). Performers:
7 nowych oczekujących w tygodniu (4 456 zł sprzedaży → 24,93 zł), razem **37 oczekujących za 405,44 zł** (34 572 zł
sprzedaży); najstarsza z 03.10 ma 72 dni, trzy wrześniowe zatwierdzono po ~60. Marek 07.12 zgodził się sprawdzić panel
i zapytać opiekuna — w dzienniku śladu odpowiedzi nie ma. Adtraction: 0 przy 60 polskich kliknięciach do Smyka w 30 dni.

### Kamień 2 — dwa sklepy; Empik konwertuje już 3,3%

| Sklep (7 dni) | Kliknięcia PL | Zakupy w sieci | Konwersja |
|---|---:|---:|---:|
| Empik (TD) | 215 | 7 | 3,3% |
| Media Expert (Performers) | 50 | 7 | 14% |

Różnica spadła z 10× do 4× — przy 215 kliknięciach jeden tydzień to już próba. Pytanie z 07.12 („czy TD widzi nasze
kliknięcia") stoi dalej: pozycja Code.

### Kamień 3 — 55 dziennie, trzeci tydzień wzrostu

| Okno | Kliknięć z Polski | Średnio dziennie |
|---|---:|---:|
| 7 dni | 385 | **55,0** |
| 14 dni | 618 | 44,1 |
| 28 dni | 877 | **31,3** |

Dni 07–13.12: 18, 17, 18, 39, 54, 83, **139** — weekend przed świętami robi to, co Black Friday, tylko mocniej.
Okno 28 dni: 8,2 → 12,8 → 19,4 → **31,3** w cztery tygodnie. Skąd: **huby 319, strona główna 65** (Empik 52, ME 6,
Allegro 3), **prezentowniki 1** (`/prezentowniki/lego-star-wars/` → Empik), **artykuły 0**, strony serii 0.
**ChatGPT: 262 z 385 (68%)** — dni: 12, 10, 10, 26, 37, 52, **101**. Google: 7 kliknięć na stronę w tygodniu.
Empik zbiera 56% ruchu do sklepów (215): ChatGPT podsyła na huby, gdzie po zrzutach Empik jest najtańszy, a slajder
na stronie głównej w 52 z 65 kliknięć prowadzi do Empiku.

### Kamień 4 — 903, 38 dni bez odczytu

Prośba w „Kto co robi". Sitemapa hubów od tamtego odczytu +655 adresów (1 929 → 2 584).

---

## Harmonogram

**Data odczytu z konta: 14.12 07:46 CET — dzisiejsza.** 21 Routines (18 serwisu + 3 inne). **Kolizji brak.**
Zmiana w tygodniu: **Radar przeniesiony z 08:00 na 06:53** (08.12, prośba Piotra — raport ma być przed jego porannym
monitoringiem). Piątkowy Smyk odpalił 11.12 (SUCCEEDED, bramka nie przeszła), dziś wyłączony.

Commity w 7 dniach (od 07.12 09:46): **Łowca 7, Radar 7, Kolejka indeksacji 7, Weryfikacja ofert 7, Scout 7** (+ korekta
11518 dziś; 08–12.12 fala 2027 domknięta: DUPLO, Classic, Technic, Harry Potter, serie kolekcjonerskie, 11391, 11394,
31222, 67021, 43057), **Wycofania 1** (14.12 + „do zrobienia" + poprawka Firecrawl v1→v2 `653f8c0`), **Dane wt 1**
(08.12, `81c33a4` — LEGO.pl 971 cen; Smyk w nim padł), **Smyk pt** 11.12 bez commita danych (wpis „do zrobienia"),
**Smyk ręczny** 11.12 (`74c22c8`, Marek). Skrzynka Piotra: **16 nowych tekstów** + aktualizacje w 7 dni; od 09.12 raporty
runnerów idą też na Gmail Piotra. **Zrzuty Empiku i x-komu: ostatni 07.12, dzisiejszego nie ma do 09:40.** Razem ok. 80 commitów.

---

## Archiwum dziennika

8 wpisów przeniesionych do `materialy/dziennik-archiwum-2026-11.md`; `DZIENNIK.md` 2 055 → 2 003 linii.
Wpis CODE „w toku" z 04.09 nadal zatrzymany (piętnasty tydzień).

---

## Świeżość tekstów

`swiezosc-tekstow.mjs`: **171 tekstów** (tydzień temu 153), **0 sprzeczności w tekstach**, 3 do sprawdzenia w
`/zapowiedzi-lego-2027/` (11392, 77094, 30748 — plakietka „przeciek" przy numerach, które są w `sety.json`; 11392 ma od
02.12 tekst Piotra i cenę 669,99 zł — plakietka do zdjęcia). **Przestarzałe — 11** (jak tydzień temu), jedną linijką:
- `/artykuly/lego-star-wars-styczen-2027-przecieki/` (20.10) — 10; `/artykuly/lego-ninjago-styczen-2027-przecieki/` (22.10) — 9.
- `/artykuly/nieoficjalnie-lego-city-na-styczen-2027-…/` (19.11) — 14; `/artykuly/lego-speed-champions-f1-2027-…/` (19.11) — 11.
- `/artykuly/nowosci-lego-na-poczatek-2027-…/` (04.12) — 7; `/artykuly/lego-star-wars-na-50-lecie-sagi-…/` (04.12) — 3.
- `/artykuly/lego-fortnite-77084-…/` (27.11) — 2; `/artykuly/nieoficjalnie-lego-architecture-21070-angkor-wat-…/` (30.11) — 1.
- `/artykuly/lego-ninjago-71888-…/` (06.11) — 1; `/artykuly/trzy-upominki-na-lego-pl-…/` (10.11) — 1.
- `/zapowiedzi-lego-2027/` (10.12) — przestało być przestarzałe po przepisaniu 08–10.12 (Radar), zostały trzy plakietki.

Dziewięć z jedenastu to teksty o przeciekach, które Scout rozstrzygnął jako potwierdzone — plakietki „przeciek" mówią
mniej, niż wiemy. Daty premier (687 zestawów): **7 sprzeczności** — pozycja Code wyżej (71054 nowa; parser bierze
przedsprzedaż i ceny za datę premiery).

---

## Zadania bez właściciela

**100 pozycji: Piotr 18, Marek 27, Code 54, Cowork 1** (+2 dla Scouta). Mail do Marka i Piotra (od 09.12 także Gmail
Piotra), id `01a273b6`. Tydzień temu 77. **Zamknięte od 07.12: 5** — prompt Scouta (decyzja 2 z 07.12, działa od 08.12),
zapowiedzi 2027 (decyzja 3: „olej"), Scout 30.11 (14/14 dni z commitem), kupon Allegro i tekst 0073 (runnery).
**Decyzja 1 z 07.12 (Performers) bez śladu odpowiedzi.** Pominięte **44 pozycje Radaru „zrobione w tym przebiegu"** (38 → 44).

### Piotr (tekst) — 18
- **Fala 2027 od Scouta, 11 pozycji z 08–11.12**: 11391 Wieża Zegarowa (tekst 0079 jest — pozycja do zamknięcia), DUPLO
  (10 zestawów, trzy 1+), Technic poza Ferrari (5), 11394 buldog i 31222 van Gogh (teksty 0082/0083 są — do zamknięcia),
  Harry Potter sześć zestawów (dopisek do 0060), kalendarz F1 43057 (tekst 0084 jest — do zamknięcia), 67021 Doctor Doom
  (tekst 0085 jest — do zamknięcia), serie kolekcjonerskie 71054/71055 (tekst 0052 zaktualizowany — do zamknięcia).
- **Marvel przed „Doomsday": gdzie są prawdziwe rabaty** *(Radar 14.12 — film w tym tygodniu)*; **Disney 2027, Creator 3-w-1,
  BrickHeadz 10 lat, Cutelings** *(Scout 02–07.12)*; starsze: historia BrickHeadz, Godzilla 21375, Friends 2027, GWP (61 dni), Weekend Insiders (po terminie).

Pięć z osiemnastu pozycji ma już tekst Piotra, którego Scout nie zamknął — Kontroler zamknie je w przyszłym tygodniu,
jeśli nikt nie zrobi tego wcześniej; dziś zostawiam, bo lista jest w mailu w tej postaci.

### Marek (decyzja / panel / telefon) — 27
- **Firecrawl — 402 kredyty** (decyzja 1); **MediaMarkt — wyjątek kasowania** (decyzja 2, Łowca 14.12); **aplikacja Insiders — lista EOL** (decyzja 3, Scout 09.12); **lista tekstów Piotra** (Kontroler 14.12).
- **Performers — 37 oczekujących** *(Kontroler 07.12, zgoda bez wyniku)*; **Firecrawl /v1 w skillach Coworka przed 17.12** *(Wycofania 14.12)*; **„od kiedy ta cena stoi" w komponencie ceny** *(Radar 13.12)*; **kod Allegro naliczany w koszyku — komunikat** *(Radar 11.12)*; **tematy korporacyjne (Merlin/LEGOLAND)** *(Radar 13.12)*.
- **Wydarzenia klockowe 2027** *(Radar 29.11, 04.12)*; **„oferty miesiąca" i Amazon** *(04.12, 27.11)*; **codzienny zaciąg LEGO.pl w BF 2027** *(30.11)*; **panel GSC** *(23.11)*; **kontrola w przeglądarce 20.11** *(23.11)*; **prompt „Dane wt"** *(01.12)*; **prompt Radaru — 44 pozycje** *(16.11)*; **prompt Scouta — Education** *(24.10, 51 dni)*; **karty Piotra — liczby elementów** *(03.11)*; **hub zapowiedzi, kalendarze adwentowe, Black Weeks ME (nieaktualne), 64 zestawy ≥25%, cykl „do szafy"** *(29.10–06.11)*.

### Code (dane, strona, skrypt) — 54
- **Nowe w tygodniu**: 158 zestawów 2027 bez RRP *(Scout 14.12)*; błędne RRP 40892, 40891, 40917 *(Łowca 12–13.12)*; serie zamykane w 2027 z `wycofania.json` *(Radar 11.12)*; strona dealowa 10300 *(Radar 07.12)*; 11395/11399 Władca Pierścieni — przecieki *(Radar 09–10.12)*; nawyki Radaru (Ceneo poza minimum, asercje przy podmianach, przecieki kontra strona zapowiedzi).
- **Skrypty**: kliknięcia TD w `prowizje-raport.mjs` *(Kontroler 07.12)*; `diagnoza.mjs` — pole `remainingCredits` *(Kontroler 14.12)*; `swiezosc-tekstow.mjs` — przedsprzedaż i ceny *(Kontroler 14.12)*; `--stare` po Firecrawlu *(01.12)*; `kontrola-rrp.mjs` w obie strony *(16.11)*; rozjazd Ceneo w diagnozie *(09.11)*.
- **Dane i strona**: sprzeczności dat (7); Botanicals — snippet (okno zamknięte, do zamknięcia); Wycofania — 79 nazw *(28.11)*; 30718, 11518/60533/11098/5010808 *(Radar 30.11, 01.12)*; 9 zestawów bez strony serii *(02.11)*; 71835 *(20.10, 55 dni)*; reszta to notatki Radaru o regulaminach.

### Cowork (przeglądarka / panel) — 1 (+2 wspólne z Markiem)
- **11388 w koszyku lego.com** — nieaktualne, do zamknięcia *(Scout 01.11)*. Wspólne: **panel GSC**, **panel SalesMasters** *(19.10, 56 dni; x-kom 20 polskich kliknięć w 30 dni)*.

---

## Ruch botów — druga fala rekordowa, filtr bez wyjątku

| Rodzaj | Kliknięć | Udział |
|---|---:|---:|
| bot (odrzucony przez filtr) | **21 456** | 98,1% |
| **„human" (przepuszczony do sieci)** | **417** | 1,9% |

Boty 20 905 → 21 456: dni 2 394, 3 607, 3 487, **4 175** (10.12), 3 210, 1 969, 2 191; kraje **BR 4 941**, US 3 788,
AR 1 112, CO 533, BD 520, PK 496; sklepy Allegro 6 590, LEGO.com 5 951, Empik 5 394, PK 1 095. Druga taka fala z rzędu —
to nowy poziom tła, nie incydent; każdy odrzucony klik ląduje na hubie z `?idz=odrzucony`, nie w sieci. Z 417 kliknięć
„human" **385 z Polski, 32 spoza** (DE 10 — jedna osoba na 43281 ×9, UA 5, GB 5, SE 3, NL 2, DK 2, LV 2, IE 2, CZ 1) —
wszystkie z hubów albo strony dealowej (`/deale/deal-42240-…/` z Czech przez ChatGPT), **0 ze strony głównej spoza PL** —
reguła z 02.11 szósty tydzień bez wyjątku. „brak-linku": 0 na 417 — trzynasty tydzień. Bez kliknięć „test".

---

## EPC per sklep

Kliknięcia: ruch ludzki z Polski. Prowizje: z API, Performers z podziałem na statusy. Allegro, Planeta Klocków i x-kom — model.

| Sklep | Kliki PL 7 dni | Kliki PL 30 dni | Prowizja 30 dni | EPC 30 dni | Podstawa |
|---|---:|---:|---:|---:|---|
| Empik | **215** | 432 | **18,88 EUR** (11 tr., niezatw.) | **0,044 EUR** | TD; 90 dni: 14 tr., 25,85 EUR, 2 zatw. |
| Media Expert | 50 | 155 | 0 zatw. / **139,01 zł pending** (28 konw.) | 0 / **0,90 zł pending** | Performers; 13,06 zł zatw. z września |
| Allegro | 53 | 140 | — | **model** | panel 06.11: 16,88 zł / 90 dni |
| Smyk | 26 | 60 | 0,00 zł | **0,00 zł** | Adtraction: 0; ceny z 11.12 |
| Lidl | 21 | 33 | 0,00 EUR | — | TD, 1,82 EUR zatw. (wrzesień); 11506 ×7 w tygodniu |
| LEGO.com | 16 | 43 | — | **0 z definicji** | brak programu |
| x-kom | 2 | 20 | — | **model** | SalesMasters; stawka nieznana |
| Media Markt | 1 | 12 | 0,00 EUR | — | TD ACCEPTED, 0 transakcji; 2 martwe karty |
| Planeta Klocków | 1 | 5 | — | **model** | webePartners, brak API |
| Ceneo | 0 | — | 0,00 EUR | — | program zakończony |
| **Razem** | **385** | **900** | **18,88 EUR + 139,01 zł pending** | **0,021 EUR/klik (niezatw.)** | 3 sieci z API |

EPC Empiku urósł w tydzień z 0,017 na 0,044 EUR na kliknięcie — pierwszy raz ten sklep liczy się w pieniądzach.
Lidl pierwszy raz z 21 kliknięciami (11506 Botanicals — 7 przez ChatGPT), bez transakcji TD.

### Performers liczy — dziewiąty tydzień

| Tydzień | Nasze kliknięcia PL do ME | Performers | Udział |
|---|---:|---:|---:|
| 10–16.11 | 14 | 13 | 93% |
| 17–23.11 | 14 | 11 | 79% |
| 24–30.11 | 48 | 45 | 94% |
| 01–07.12 | 39 | 32 | 82% |
| 08–14.12 | 50 | 40 | **80%** |

---

## Widoczność w Google

| Okres | Kliknięcia | Wyświetlenia | CTR | Pozycja |
|---|---:|---:|---:|---:|
| 7 dni (05–12.12) | **7** | 519 | 1,35% | 13,1 |
| 14 dni (28.11–12.12) | 10 | 1 052 | 0,95% | 14,1 |
| Poprzednie 7 dni (28.11–05.12, raport 07.12) | 3 | 597 | 0,50% | 14,5 |

Kliknięcia 3 → 7, wyświetlenia 597 → 519, pozycja 14,5 → 13,1. Kliknięcia: strona główna 2, recenzja 60508, 40904
lampion, 40888 Godzilla, **hub 76473 — pozycja 1,0 (8 wyświetleń)**, hub 43017. Huby na numery rosną dalej:
**21368 — 77 wyświetleń, pozycja 5,2** (tydzień temu 42), 11506 — 20 (5,7), 11394 buldog — 17 (5,2), 72118 SMART Play
— 16 (4,3), `/wycofania/` 28 (15,3). Frazy: „lego botanicals bujające się roślinki 11506" 13 (6,5), **„lego huntrix" 10
na pozycji 1,3**, „72119 lego" 8 (3,5). Google daje pozycje 1–6 na numery i nowe serie, kliknięcia nadal pojedyncze.

---

## Indeksacja

### Liczby z builda

| Miara | 30.11 | 07.12 | **14.12** | Zmiana t/t |
|---|---:|---:|---:|---:|
| Huby `/zestaw/` w buildzie | 10 029 | 10 136 | **10 191** | +55 |
| Huby w `sitemap-zestawy.xml` | 2 454 | 2 547 | **2 584** | +37 |
| Udział zgłoszonych | 24,5% | 25,1% | **25,4%** | +0,3 pkt |
| **Zaindeksowane (panel GSC)** | 903 | 903 | **903** | brak odczytu |

Build czysty. Kolejka indeksacji zna 728 adresów: **673 zaindeksowane** (tydzień temu 596), 22 wykryte, 22
zeskanowane-niezindeksowane, 10 nieznane; dziś 15 adresów (5 powtórek).

### Inspekcja adresów przez API Search Console

| Adres | Werdykt | coverageState | Crawl | Wiek |
|---|---|---|---|---:|
| `/` | PASS | Submitted and indexed | 11.12 | 3 dni |
| `/artykuly/` | PASS | Submitted and indexed | 12.12 | 2 dni |
| `/artykuly/lego-insiders-jak-dziala-program-…/` (opubl. 08.12) | **PASS** | Submitted and indexed | 10.12 | 4 dni |
| `/artykuly/lego-botanicals-11518-…/` (opubl. 13.12) | NEUTRAL | URL is unknown to Google | — | 1 dzień |
| `/serie/` | PASS | Submitted and indexed | 07.12 | 7 dni |
| `/wycofania/` | PASS | Submitted and indexed | 04.12 | 10 dni |
| `/ekskluzywne/` | PASS | Submitted and indexed | 03.12 | 11 dni |
| `/promocje-lego/` | PASS | Submitted and indexed | 06.12 | 8 dni |
| `/aktualnosci/` | PASS | Submitted and indexed | 10.12 | 4 dni |
| `/serie/marvel/` | NEUTRAL | Crawled – currently not indexed | 01.11 | **43 dni** |
| `/zestaw/80056/` (dopisany 16.11) | NEUTRAL | Discovered – currently not indexed | — | 28 dni |
| `/zestaw/76473/` (pozycja 1 w Google) | PASS | Submitted and indexed | 10.12 | 4 dni |
| `/zestaw/21368/` (77 wyświetleń) | PASS | Submitted and indexed | 08.12 | 6 dni |
| `/zestaw/77242/` (12 kliknięć w tygodniu) | PASS | Submitted and indexed | 27.11 | 17 dni |
| `/zestaw/11506/` (12 kliknięć) | PASS | Submitted and indexed | 27.11 | 17 dni |

Poradnik o Insiders zaindeksowany w 2 dni. Wszystkie działy z crawlem z ostatnich 11 dni. `/serie/marvel/` siódmy
tydzień na kopii z 01.11; 80056 wrócił z „nieznany" do „wykryty" — Google kręci się w kółko na adresie z 16.11.

---

## Kontrola linków sklepowych

Wykonana przez Łowcę (`materialy/kontrola-linkow-2026-12-14.md`). Próba 150, **20 381 linków w całości (+350)**,
martwych: **2 — Media Markt 21034 Londyn i 60373 Łódź strażacka (410)**; `redirects.mediamarkt` nie jest w wyjątkach
kasowania, więc wpisy zostają i linki prowadzą na 410 — **decyzja 2**.

| Sklep | w próbie | żywe | martwe | blokada sklepu | nierozstrzygnięte |
|---|---:|---:|---:|---:|---:|
| planetaklockow | 49 | 49 | 0 | 0 | 0 |
| ceneo | 43 | 43 | 0 | 0 | 0 |
| smyk | 22 | 22 | 0 | 0 | 0 |
| mediamarkt | 8 | 6 | **2** | 0 | 0 |
| lidl | 3 | 3 | 0 | 0 | 0 |
| allegro | 5 | 0 | 0 | 1 | 4 |
| empik / xkom / lego / mediaexpert | 5 każdy | 0 | 0 | 5 każdy | 0 |

O 25 linkach (16,7%) nie wolno powiedzieć „OK" — pięć sklepów odrzuca ruch serwerowy. Smyk: 22 „żywych" to kod 200,
przy blokadzie bota często bez ceny. Ceneo 43 ze 150 losowań przy programie zakończonym — czwarty tydzień bez pozycji.

**Zadanie dla `empik-redirects.mjs --usun-martwe`: brak.**

---

## TOP artykuły

**Po kliknięciach afiliacyjnych** (polski ruch do sklepu): huby `/zestaw/11506/` 12 (Lidl 7, Empik), 77242 10, 31168 9,
31218 8, 42208 7, 42179 7, 42704 7, 21595 7, 43281 6 (LEGO.com), 43020 6; strona główna 65; **prezentowniki 1**
(`/prezentowniki/lego-star-wars/` → Empik); **artykuły 0** przy 16 nowych tekstach w tygodniu.

**Po Google:** strona główna 2, recenzja 60508, 40904 lampion, 40888 Godzilla, huby 76473 i 43017 — po jednym.

W tym tygodniu weszło **16 tekstów Piotra** (poradnik „LEGO Insiders — jak działa program"; premiery 11391 Wieża
Zegarowa, 11394 buldog, 31222 van Gogh, 43057 kalendarz F1, 67021 Doctor Doom, Spidey 11222/11223, 11518 Botanicals;
porównanie zwierząt 3-w-1; aktualności 40904, BrickLink do Danii, Merlin/LEGOLAND; historia 6285 Black Seas Barracuda;
recenzje 11509, 42704, 21272) + aktualizacje 0052 i 0085, **dwa posty Łowcy** (Przeceny na święta w ME — 14 minimów;
42207 Ferrari SF-24 za 629 zł) i przepisana `/zapowiedzi-lego-2027/` (Radar 08–10.12). Wzorzec dziewiąty tydzień bez
zmian — i coraz wyraźniejszy: teksty budują huby (Google wyświetla huby na numery, ChatGPT z nich linkuje), kliknięcia
do sklepów idą z hubów i slajdera.

---

## Trzy decyzje na ten tydzień

### 1. Firecrawl — 402 kredyty do 23.12, Smyk stoi *(Marek)*
Ręczny odczyt 11.12 poszedł poniżej zapasu; do odnowienia skrypt na Firecrawl się nie przełączy. **Zrobić:** (a) Smyk
z 11.12 do 23.12, albo (b) dokupić kredyty i jeden odczyt; plus reguła: odczyt poniżej zapasu tylko decyzją w dzienniku.
**Kto:** Marek.

### 2. Media Markt — wyjątek kasowania martwych kart *(Marek)*
Dwie karty 410 (21034, 60373) wiszą w hubach, bo `redirects.mediamarkt` nie jest w wyjątkach. **Zrobić:** zgoda na dopisanie
do CLAUDE.md jak Lidl 03.11; Kontroler zmieni plik, Łowca skasuje. **Kto:** Marek.

### 3. Aplikacja Insiders — oficjalna lista EOL *(Marek, telefon)*
Od 08.12 aplikacja pokazuje terminy wycofań; `wycofania.json` ma 438 numerów z serwisów. **Zrobić:** sprawdzić w aplikacji
numery, daty i możliwość eksportu; zrzuty do panelu. **Kto:** Marek.

---

## Czego w tym raporcie nie ma

- **Ręcznego odczytu paneli Allegro, Planety Klocków i SalesMasters** — decyzja 22.09.
- **Mnożnika do 20 000 zł** — cel na 2027.
- **Nowego odczytu liczby zaindeksowanych** — 903 z 06.11, prośba w „Kto co robi".
- **Wyniku kontroli w przeglądarce z 20.11** — następny przebieg 20.12.
- **Kliknięć raportowanych przez Tradedoublera** — pozycja Code z 07.12, niezrobiona.
- **Odpowiedzi Performers** — zgoda Marka z 07.12 bez śladu wyniku.
- **Dzisiejszych cen Empiku i x-komu** — zrzut z 07.12; dzisiejszego nie ma do 09:40.
- **Zużycia Firecrawla per skrypt** — tylko saldo (402); 937 w tygodniu 30.11–07.12 i 1 710 w tym tygodniu (w tym 704 Smyk 11.12).
