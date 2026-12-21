# Raport Kontrolera — 21.12.2026 (poniedziałek)

> **717 kliknięć z Polski w tygodniu (102 dziennie), tydzień temu 385.** Poniedziałek–środa 14–16.12 po 129–179
> dziennie — ostatnie dni zamówień z dostawą przed Wigilią; od 18.12 spadek do 35–49. Okno 28 dni **54,9**
> (14.12: 31,3). ChatGPT **82%** (587 z 717), huby 687, strona główna 23, artykuły 2. Empik 386 (54%) i 6 transakcji
> Tradedoublera; **Media Markt — pierwsza transakcja TD w historii (268 zł, 4,03 EUR)**. **Performers zatwierdził pięć
> konwersji z października za 254,40 zł**, w tym 199,96 zł z zamówienia za 9 998 zł — decyzja 1 z 07.12 rozwiązała się sama.

> **Filtr botów przepuścił falę: 930 kliknięć spoza Polski w sześć godzin 19.12, wszystkie z refererem `/wycofania/`**,
> 432 różne zestawy, 12+ krajów (BR, ID, TR, MY, PH, VN…) — scraper przeszedł listę wycofań link po linku, a worker
> uznał to za ruch ludzki, bo `/wycofania/` to prawdziwa strona serwisu. 363 z tych kliknięć poszło do Tradedoublera
> jako Empik, 377 do Allegro. Reguła z 02.11 (strona główna + kraj spoza PL = bot) tego nie łapie. Decyzja 1.

> Boty poza filtrem: 38 367 (tydzień temu 21 456), 16.12 — 19 277 w jeden dzień z USA. **Zrzutu Empiku i x-komu nie
> było drugi poniedziałek z rzędu** — ceny Empiku z 07.12 przy 54% kliknięć. Firecrawl: 29 kredytów do 23.12 10:49 UTC.
> Panel GSC bez odczytu 45 dni. Kontrola w przeglądarce 20.12 drugi miesiąc bez wyniku.

---

## Kto co robi

**Decyzja 1: 19.12 między 05:00 a 11:00 UTC przez filtr workera przeszło 930 kliknięć spoza Polski (BR 169, ID 120, TR 71, MY 42, PH 42, VN 42, ZA 32…) z refererem `https://tylkoklocki.pl/wycofania/` — 432 różne zestawy, po 1–5 kliknięć na numer, Allegro 377, Empik 363, LEGO.com 98 — zaliczonych jako „human" i przekazanych do sieci afiliacyjnych; w tym samym tygodniu z `/wycofania/` przyszło z Polski 1 kliknięcie.**
**Mamy?** — częściowo: filtr odrzuca referer spoza serwisu i (od 02.11) stronę główną przy kraju spoza PL; listy (`/wycofania/`, `/promocje-lego/`, `/serie/…`, `/deale/…`) przy kraju spoza PL przepuszcza, bo to „realne strony serwisu". Prawdziwe kliknięcia spoza Polski przychodzą z hubów przez ChatGPT (105 w tygodniu, DE/GB/LT) — z list w 28 dniach: 930 z `/wycofania/` (jeden dzień), 11 z jednej strony dealowej, 1 z ChatGPT.
**Zrobić:** — zgoda na rozszerzenie reguły z 02.11 w `src/worker.js`: **referer inny niż hub `/zestaw/<ten sam numer>/` przy kraju spoza PL = bot** (strona główna, listy, artykuły, deale); huby zostają, bo tam jest ruch z ChatGPT. Koszt: cudzoziemiec klikający z artykułu albo listy — ląduje na hubie i klika drugi raz. Code wdraża po zgodzie, test lokalny i na produkcji jak 02.11.
**Kto:** — Marek (decyzja, worker)

**Decyzja 2: zrzutu Empiku i x-komu nie było 14.12 ani 21.12 (ostatni 07.12) — ceny Empiku w hubach mają 14 dni, a Empik zebrał w tygodniu 386 z 717 polskich kliknięć (54%) i 6 transakcji; x-kom 41 kliknięć przy cenach z 07.12.**
**Mamy?** — nie: zrzut idzie z przeglądarki Marka (skill `klocki-zrzuty-tygodniowe`), serwer go nie zrobi; Przypomnienie o 08:15 odpaliło oba poniedziałki.
**Zrobić:** — zrzut Empiku i x-komu dziś albo jutro (ok. 40 minut w przeglądarce), zanim Empik zdejmie świąteczne przeceny; w styczniu wrócić do poniedziałków.
**Kto:** — Marek (przeglądarka)

**Decyzja 3: faniklockow 19.12 podał trzy ceny Allegro niższe od naszych tabel o 290–980 zł (10316 Rivendell 1 689 wobec 1 979 zł; 76269 Wieża Avengersów 1 842 wobec 2 826 zł; 60367) — nasz feed Allegro obejmuje tylko sprzedawców z programu partnerskiego, więc najtańsza oferta na Allegro bywa poza nim; wiersz Allegro w tabelach wygląda jak cena sklepu.**
**Mamy?** — częściowo: dane świeże (19.12), wybór minimum z feedu poprawny; brakuje oznaczenia, czym ten wiersz jest.
**Zrobić:** — zgoda na dopisek przy wierszu Allegro w `TabelaCen`: „oferta z programu partnerskiego — na Allegro bywa taniej" (jak Ceneo ma „porównywarka"), bez wyłączania z najniższej ceny; Code wdraża po zgodzie.
**Kto:** — Marek (decyzja), potem Code (komponent)

**Runner Wycofań 21.12 odpalił o 06:10 (SUCCEEDED), ale po raz pierwszy od 30.11 nie zostawił commita (30.11, 07.12 i 14.12 — po jednym); `wycofania.json` ma dane z 14.12.**
**Mamy?** — częściowo: nie wiem, czy przebieg nie znalazł zmian (wtedy brak commita jest w porządku) czy padł — prompt Wycofań nie każe zostawiać śladu przy pustym dniu.
**Zrobić:** — zajrzeć do rozmowy sesji Wycofań z 21.12; jeśli pusty przebieg, dopisać do promptu linię „przy zerze zmian wpis WYCOFANIA · Bez zmian w dzienniku".
**Kto:** — Marek (panel)

**Media Markt: trzy martwe karty (410) w `redirects.mediamarkt` — 21034, 60373 (14.12) i 10473 (21.12) — linki z hubów prowadzą na 410, bo klucz nie jest w wyjątkach od append-only; decyzja 2 z 14.12 bez odpowiedzi.**
**Zrobić:** — zgoda na dopisanie `redirects.mediamarkt` do wyjątków w CLAUDE.md (jak Lidl 03.11); Kontroler zmieni plik, Łowca skasuje trzy wpisy przy najbliższej kontroli.
**Kto:** — Marek (decyzja)

**Kontrola linków w przeglądarce odpaliła 20.12 11:45 (lista `9a50b6b` z 06:50), ale w repo znów nie ma `wyniki-2026-12-20.md` — drugi miesiąc z rzędu Routine Coworka kończy się SUCCEEDED bez pliku i bez wpisu.**
**Mamy?** — nie: ostatni wynik to `wyniki-2026-10-20.md` (Marek wkleił ręcznie).
**Zrobić:** — otworzyć rozmowę Routine „Kontrola linków w przeglądarce" z 20.12 i sprawdzić, czy zadanie czyta `lista.md` z repo i gdzie zapisuje wynik; jeśli nie zapisuje — poprawić prompt (`materialy/kontrola-przegladarkowa/cowork-zadanie.md`) albo wkleić wynik ręcznie.
**Kto:** — Marek (panel)

**Firecrawl: 29 kredytów (07:05 Radar liczył 60) do odnowienia 23.12 10:49 UTC; od 16.12 ubyło ~230, choć Radar wydaje 2 dziennie — Radar wskazuje próby listingu LEGO.pl po alarmie parsera z 15.12 (każda próba kosztuje pełny zaciąg stron).**
**Mamy?** — częściowo: saldo tak, zużycie per skrypt nie; `diagnoza.mjs` nadal pokazuje „ok" bez liczby (pole `remainingCredits`, pozycja z 14.12).
**Zrobić:** — do 23.12 nie uruchamiać listingu LEGO.pl (Radar 21.12); poprawkę parsera (`parser-legopl.mjs`, RUNBOOK „Czwarta pułapka") zrobić na zapisanym markdownie bez kredytów i puścić zaciąg po odnowieniu; przy okazji poprawić pole w `diagnoza.mjs`.
**Kto:** — Code (skrypt)

**Hub `/zestaw/10374/` — najczęściej klikany w tygodniu (32 kliknięcia do Empiku, 42 wejścia z ChatGPT) — ma w Google status „zeskanowany, niezindeksowany" od 04.12; kolejka indeksacji go nie bierze, bo zgłasza tylko adresy ze swojej listy.**
**Mamy?** — częściowo: ruch z ChatGPT nie zależy od indeksu Google, ale hub z 32 kliknięciami bez indeksu to strata pozycji na „lego 10374".
**Zrobić:** — w `kolejka-indeksacji.mjs` dopisać regułę: huby z ≥10 polskimi kliknięciami w 7 dniach (`kliki-raport.mjs`, `top_sety`) sprawdzać API i zgłaszać, gdy nie są zindeksowane; dziś 10374 ręcznie do kolejki.
**Kto:** — Code (skrypt)

Pozostałe pozycje — lista tekstów dla Piotra (20), panel GSC (45 dni), sprzeczności dat (9: +11391, 42248 z kart P07 „4 stycznia"
wobec premiery 1.01), kliknięcia TD w raporcie prowizji (teraz pilniejsze: 363 kliknięcia botów poszły do TD jako Empik),
kolejka redakcyjna z brelokami (Scout 20.12), Rok Kozy 50028 — polski próg (Scout 19.12, Cowork), konwencja zamknięć
Radaru (46) — są w mailu „Zadania bez właściciela" (id `01a297c4`): **108 pozycji, Piotr 20, Marek 29, Code 57, Cowork 2.**

---

## Diagnoza środowiska — 2026-12-21 08:33 UTC

**Repo**
- gałąź `kontroler` @ `550e490`, origin/main @ `550e490` — 0 commitów ponad main, 0 do nadrobienia, 0 plików niezacommitowanych
- node_modules ✓, astro ✓ (nowy kontener — `npm ci` przed diagnozą)

**Zmienne środowiska**
- ustawione: 14/14 — komplet

**Dane**
- oferty_feed zaktualizowane: 2026-12-11 (`_meta`; Łowca odświeża per sklep codziennie — daty 21.12)
- rejestr afiliacji zaktualizowany: 2026-11-06
- import Empiku: **07.12** (diagnoza: „nie sprawdzono — klon płytki"; po `git fetch --deepen` widać: ostatni zrzut 07.12 09:28, 14.12 i 21.12 bez zrzutu)
- oferty: allegro 6 420, **empik 5 126 (z 07.12)**, ceneo 1 808, lego 1 125 (z 08.12 — listing 15.12 padł na alarmie parsera), planetaklockow 757 (−88), **xkom 475 (z 07.12)**, smyk 412 (347 z 11.12, 53 z 18.12), mediaexpert 332 (−124 — po sezonie), mediamarkt 211, lidl 124
- rejestr Scouta (known_sets.json): **1 552/1 552 ✓** (tydzień temu 1 549 — fala 2027 domknięta)

**Dostępy** *(realne wywołania, nie deklaracje)*
- cloudflare: **ok** (kliknięć 7 dni: **40 130**) · r2: **ok**
- tradedoubler: **ok — ROZJAZD Z REJESTREM** (Ceneo: TD ACCEPTED, rejestr `zakonczony`) — pozorny, pozycja Code z 09.11 siódmy tydzień
- search_console: **ok** · adtraction: **ok** · performers: **ok**
- produkcja: **ok** (200) · link sklepu z przeglądarki: **ok** (302)
- firecrawl: **ok, bez liczby** (błąd pola w diagnozie, pozycja 14.12); ręcznie `/v2/team/credit-usage`: **29 kredytów z 5 000**, okres do 23.12 10:49 UTC (14.12: 402)

---

## Cztery kamienie milowe na grudzień 2026

| Kamień | Tydzień temu (14.12) | **Dziś (21.12)** | Kierunek |
|---|---|---|---|
| **1. Zatwierdzona prowizja w każdej z 3 sieci z API** | 2 z 3 — TD, Performers (3 z września) | **2 z 3 — TD (90 dni: Ceneo 10, Empik 2 zatw.), Performers (90 dni: 5 zatw. za 254,40 zł, od września razem 8 za 267,46 zł); Adtraction 0** | **Performers zatwierdza** |
| **2. EPC per sklep na próbie > 1 transakcji (próg 10 EUR)** | 2 sklepy | **2 sklepy: Empik (20 tr., 1 537 EUR, 2 zatw.), Media Expert (8 zatw. + 40 pending); Media Markt — pierwsza transakcja (1)** | bez zmian, MM na progu |
| **3. Kliknięcia z Polski dziennie** | 55,0 (7 dni) / 31,3 (28 dni) | **102,4** (7 dni) / 78,7 (14 dni) / **54,9** (28 dni) | **w górę — czwarty tydzień** |
| **4. Zaindeksowane strony (panel GSC)** | 903 *(06.11, dane z 23.10)* | **903** *(ten sam odczyt, 45 dni)* | brak odczytu — prośba w mailu |

### Kamień 1 — Performers zatwierdził październik

Między 14 a 21.12 Performers zmienił status pięciu konwersjom z października (03, 07, 15, 16, 30.10) na **approved:
254,40 zł**, w tym **199,96 zł** z zamówienia za 9 998 zł z 16.10; jedną (433,90 zł z 15.10) odrzucił. Cykl walidacji
Media Expertu to więc 65–75 dni, nie 60. Oczekujących zostaje 40 za 180,05 zł (listopad i grudzień), 9 nowych w tygodniu
(1 991 zł → 30,75 zł). Razem zatwierdzone od września: **8 konwersji, 267,46 zł** — więcej niż cały Tradedoubler od
września (41,08 EUR brutto, zatwierdzone 12 = Ceneo 10 po groszach + Empik 2 = ok. 5,4 EUR).
Tradedoubler, 7 dni: Empik 6 transakcji (435,60 EUR obrotu, 10,54 EUR) i **Media Markt 1 transakcja (268,37 EUR,
4,03 EUR — pierwsza w historii programu)**. 30 dni: Empik 17 transakcji, 29,42 EUR, zatwierdzonych 0 (Empik zatwierdza
po ~60 dniach). Adtraction: 0 przy 144 polskich kliknięciach do Smyka w 30 dni — Smyk to od tego tygodnia drugi sklep
w kliknięciach (85) i jedyny bez ani jednej transakcji.

### Kamień 2 — Empik próbą, Media Markt na progu

Empik: 20 transakcji w 90 dni (1 537 EUR obrotu) — próba jest, zatwierdzeń dopiero 2. Media Expert: 8 zatwierdzonych.
Media Markt: pierwsza transakcja — druga da EPC. Smyk: 144 kliknięcia w 30 dni i 0 transakcji Adtraction — jedyny
sklep z API, który przy takiej próbie nie dał nic; pytanie, czy deeplink Adtraction w ogóle dowozi (rejestr: „linkujemy
wprost na kartę, bo deeplink nie dowozi" — czyli kliknięcia do Smyka idą bez trackingu?). Do sprawdzenia w rejestrze
afiliacji przed styczniem — pozycja Code w mailu.

### Kamień 3 — 102 dziennie, szczyt przedświąteczny za nami

| Okno | Kliknięć z Polski | Średnio dziennie |
|---|---:|---:|
| 7 dni | 717 | **102,4** |
| 14 dni | 1 102 | 78,7 |
| 28 dni | 1 537 | **54,9** |

Dni 14–20.12: **129, 179, 166, 112**, 49, 35, 47 — do 17.12 (ostatnie zamówienia z dostawą przed Wigilią) ponad sto
dziennie, potem spadek do poziomu sprzed dwóch tygodni. Okno 28 dni: 8,2 → 12,8 → 19,4 → 31,3 → **54,9** w pięć tygodni.
Skąd: **huby 687 (96%), strona główna 23, promocje 3, artykuły 2**, serie 1, wycofania 1. **ChatGPT: 587 z 717 (82%)** —
dni: 107, 151, 131, 88, 41, 31, 38; tydzień temu 68%, miesiąc temu 65%. Google: 6 kliknięć na stronę w tygodniu.
Sklepy: Empik 386, Smyk 85, Allegro 84, ME 60, x-kom 41, LEGO.com 28, MM 17, Lidl 15. Empik dostaje 54% ruchu,
bo ChatGPT podsyła na huby, gdzie po zrzucie z 07.12 Empik był najtańszy — **przy cenach sprzed 14 dni** (decyzja 2).

### Kamień 4 — 903, 45 dni bez odczytu

Prośba w mailu (id `01a297c4`). Kolejka indeksacji zna 724 zaindeksowane adresy (14.12: 673) — to dolna granica, nie liczba.

---

## Harmonogram

**Data odczytu z konta: 21.12 07:46 CET — dzisiejsza.** 21 Routines (18 serwisu + 3 inne). **Kolizji brak.** Zmiana
w tygodniu: Skrzynka tekstów Piotra — poranny przebieg 08:52 → 09:52 (15.12, prośba Marka). Piątkowy Smyk wyłączony
od 14.12 (❌ w zrzucie).

Commity w 7 dniach (od 14.12 09:46): **Łowca 7, Radar 7, Kolejka indeksacji 7, Weryfikacja ofert 7, Scout 7**
(+ 40778, 71054, 11391, 11395 — korekty), **Dane wt 1** (15.12, `82245d4` — Ceneo + Smyk; **LEGO.pl pominięte: ALARM
PARSERA**, pozycja Code), **Wycofania 0** (SUCCEEDED 06:10 bez commita — pozycja wyżej), Smyk pt — wyłączony,
**Kontroler 20.12** (lista do przeglądarki, `9a50b6b`). Skrzynka Piotra: **10 tekstów + 50 kart P07** (20.12 21:52).
**Zrzuty Empiku i x-komu: brak 14.12 i 21.12** (decyzja 2). Razem ok. 65 commitów.

---

## Archiwum dziennika

12 wpisów przeniesionych do **nowego** `materialy/dziennik-archiwum-2026-12.md`; `DZIENNIK.md` 2 184 → 2 031 linii.
Wpis CODE „w toku" z 04.09 nadal zatrzymany (szesnasty tydzień).

---

## Świeżość tekstów

`swiezosc-tekstow.mjs`: **184 teksty** (tydzień temu 171), **0 sprzeczności w tekstach**, 3 do sprawdzenia w
`/zapowiedzi-lego-2027/` (11392, 77094, 30748 — jak tydzień temu). **Przestarzałe — 12** (tydzień temu 11), jedną linijką:
- `/artykuly/lego-star-wars-styczen-2027-przecieki/` (20.10) — 10; `/artykuly/lego-ninjago-styczen-2027-przecieki/` (22.10) — 9.
- `/artykuly/nieoficjalnie-lego-city-na-styczen-2027-…/` (19.11) — 14; `/artykuly/lego-speed-champions-f1-2027-…/` (19.11) — 11.
- `/artykuly/nowosci-lego-na-poczatek-2027-…/` (04.12) — 8; `/artykuly/lego-star-wars-na-50-lecie-sagi-…/` (04.12) — 3.
- `/artykuly/nieoficjalnie-30-seria-minifigurek-lego-71054-…/` (11.12) — 1 (Scout rozstrzygnął 20.12; tekst ma w adresie „nieoficjalnie").
- `/artykuly/lego-fortnite-77084-…/` (27.11) — 2; `/artykuly/nieoficjalnie-lego-architecture-21070-…/` (30.11) — 1; `/artykuly/lego-ninjago-71888-…/` (06.11) — 1; `/artykuly/trzy-upominki-…/` (10.11) — 1.

Dziesięć z dwunastu to teksty o przeciekach rozstrzygniętych jako potwierdzone — plakietki „przeciek" mówią mniej, niż
wiemy, choć nie kłamią. Daty premier (706 zestawów): **9 sprzeczności** (14.12: 7) — nowe 11391 i 42248 z kart P07 z 20.12
(„4 stycznia 2027" — poniedziałek po premierze, data dostępności w sklepach — wobec „1 stycznia"); poza tym 71054 i 77259
(parser: przedsprzedaż i ceny), 43332, 75467, 80122/80123 (piąty tydzień), 11381 (ósmy). Pozycja Code z 14.12 z ↻.

---

## Zadania bez właściciela

**108 pozycji: Piotr 20, Marek 29, Code 57, Cowork 2** (+2 dla Scouta). Mail do Marka i Piotra. Tydzień temu 100.
**Zamknięte od 14.12: 5** — Performers (zatwierdzenia przyszły same), Firecrawl 402 (pula odnawia się 23.12, bez dokupienia),
snippet Botanicals (okno minęło), 71054 (Scout uzupełnił dane), 40778 (w danych). **Decyzja 2 z 14.12 (Media Markt) bez
odpowiedzi; decyzja 3 (lista EOL w aplikacji Insiders) bez śladu.** Pominięte **46 pozycji Radaru „zrobione w tym przebiegu"** (44 → 46).

### Piotr (tekst) — 20
- **Nowe w tygodniu**: Władca Pierścieni 2027 — 40995, 11395, 11399 *(Scout 15.12)*; Rok Kozy 50028 — koniec dwunastoletniej serii *(Scout 19.12, po polskim progu)*; 67003 Doom kontra Thor dołączył do pozycji o 67021 *(Scout 21.12)*.
- **Fala 2027 od Scouta** (DUPLO, Technic, Harry Potter sześć zestawów, kalendarz F1, Doctor Doom, serie kolekcjonerskie — 71054 ma już komplet danych, Disney, Creator, BrickHeadz, Cutelings), **Marvel przed Doomsday** *(Radar 14.12)*; starsze: historia BrickHeadz, Godzilla 21375, Friends 2027, GWP (68 dni), Weekend Insiders (po terminie).
- Z listy Scouta w tym tygodniu powstał jeden tekst (0093 Olifant — przeciek); pięć pozycji z tekstami od 08–11.12 (11391, 11394/31222, 43057, 67021, 71054) Scout nadal trzyma otwarte.

### Marek (decyzja / panel / przeglądarka) — 29
- **Reguła workera — boty z list** (decyzja 1); **zrzut Empiku i x-komu** (decyzja 2); **Allegro w tabelach — oferta z programu partnerskiego** (decyzja 3, Radar 20.12); **Media Markt — wyjątek kasowania, trzy karty** *(Łowca 14.12, 21.12)*; **Wycofania 21.12 bez commita**; **kontrola w przeglądarce — drugi miesiąc bez wyniku**.
- **Lista tekstów dla Piotra — kolejka czy podpowiedź** *(Kontroler 14.12)*; **aplikacja Insiders — lista EOL** *(Scout 09.12)*; **„od kiedy ta cena stoi" w komponencie** *(Radar 13.12)*; **kod Allegro w koszyku** *(Radar 11.12)*; **tematy korporacyjne** *(Radar 13.12)*; **Firecrawl /v1 w skillach Coworka** *(Wycofania 14.12 — termin 17.12 minął)*.
- **Wydarzenia klockowe**, **„oferty miesiąca" i Amazon**, **codzienny zaciąg LEGO.pl w BF 2027**, **panel GSC (45 dni)**, **prompt „Dane wt"**, **prompt Radaru — 46 pozycji**, **prompt Scouta — Education (58 dni)**, **karty Piotra — liczby elementów**, **hub zapowiedzi, kalendarze adwentowe, Black Weeks ME (nieaktualne), 64 zestawy ≥25%, cykl „do szafy" (63 dni)**.

### Code (dane, strona, skrypt) — 57
- **Nowe w tygodniu**: `parser-legopl.mjs` — ALARM PARSERA 15.12 *(Dane wt)*; Firecrawl — bez listingu do 23.12 *(Radar 21.12)*; kolejka redakcyjna — 16 pozycji, które nie są zestawami (breloki, Power Functions) *(Scout 20.12)*; 50028 — regulamin 23 i 26.12 *(Radar 19.12)*; hub 10374 niezindeksowany — reguła w kolejce *(Kontroler 21.12)*; 158 zestawów 2027 bez RRP — większość cen już jest *(Scout 14.12, ↻ 17.12)*.
- **Z poprzednich tygodni**: kliknięcia TD w `prowizje-raport.mjs` *(07.12 — pilniejsze po fali z `/wycofania/`)*; `diagnoza.mjs` — `remainingCredits` *(14.12)*; `swiezosc-tekstow.mjs` — przedsprzedaż i ceny *(14.12)*; sprzeczności dat (9); błędne RRP 40892/40891/40917/40893 *(Łowca 12–20.12)*; serie zamykane w 2027 *(Radar 11.12)*; strona dealowa 10300; Wycofania — 79 nazw; `--stare`; `kontrola-rrp.mjs`; rozjazd Ceneo; 9 zestawów bez strony serii; 71835 (62 dni); notatki Radaru.

### Cowork (przeglądarka / panel) — 2 (+2 wspólne z Markiem)
- **Rok Kozy 50028 — polski próg i data z regulaminu lego.pl** *(Scout 19.12)*; **11388 w koszyku** — nieaktualne, do zamknięcia *(Scout 01.11)*. Wspólne: panel GSC, panel SalesMasters (63 dni; x-kom 54 polskie kliknięcia w 30 dni).

---

## Ruch botów — fala 38 tysięcy i 930, które przeszły

| Rodzaj | Kliknięć | Udział |
|---|---:|---:|
| bot (odrzucony przez filtr) | **38 367** | 95,6% |
| **„human" (przepuszczony do sieci)** | **1 763** | 4,4% |
| w tym z Polski | 717 | |
| **w tym spoza Polski z `/wycofania/` 19.12 — bot, który przeszedł** | **930** | |
| w tym spoza Polski z hubów i deali | 116 | |

Boty odrzucone 21 456 → **38 367**: 16.12 — **19 277 w jeden dzień** (US 25 740 w tygodniu, SG 3 886, NL 3 074);
sklepy Allegro 12 513, Empik 9 016, LEGO.com 8 618. Filtr trzyma się: każdy odrzucony klik ląduje na hubie
z `?idz=odrzucony`. **Ale 19.12 między 05:00 a 11:00 UTC przeszło 930 kliknięć z refererem `/wycofania/`** — ścieżka
na liście stron serwisu, więc „realna strona", kraj spoza PL nie jest tam sprawdzany (reguła z 02.11 obejmuje tylko
stronę główną). 432 różne numery, po 1–5 kliknięć, 12+ krajów, ani jednego z Polski — scraper przeszedł listę wycofań
link po linku. Te 930 poszły do sieci: Allegro 377, **Empik (TD) 363**, LEGO.com 98, Smyk 30, x-kom 25, ME 19.
Decyzja 1. Poza tym: 105 kliknięć spoza PL z hubów (BR 21, ID 8, GB 7… — 18 przez ChatGPT; część to ta sama fala, która
po przejściu `/wycofania/` zajrzała też na huby) i 11 z jednej strony dealowej. **Ze strony głównej spoza PL: 0 — reguła z 02.11
siódmy tydzień bez wyjątku.** „brak-linku": 0 na 1 763.

EPC niżej liczę wyłącznie z 717 kliknięć z Polski.

---

## EPC per sklep

Kliknięcia: ruch ludzki z Polski. Prowizje: z API, Performers z podziałem na statusy. Allegro, Planeta Klocków i x-kom — model.

| Sklep | Kliki PL 7 dni | Kliki PL 30 dni | Prowizja 30 dni | EPC 30 dni | Podstawa |
|---|---:|---:|---:|---:|---|
| Empik | **386** | 799 | **29,42 EUR** (17 tr., niezatw.) | **0,037 EUR** | TD; 90 dni: 20 tr., 36,39 EUR, 2 zatw. |
| Smyk | 85 | 144 | 0,00 zł | **0,00 zł** | Adtraction: 0 — próba 144, do sprawdzenia tracking |
| Allegro | 84 | 217 | — | **model** | panel 06.11: 16,88 zł / 90 dni |
| Media Expert | 60 | 199 | 28,98 zł zatw. (1) / **167,08 zł pending** (34) | **0,15 zł zatw.** / 0,84 zł pending | Performers; 90 dni: 5 zatw. 254,40 zł |
| x-kom | 41 | 54 | — | **model** | SalesMasters; stawka nieznana |
| LEGO.com | 28 | 66 | — | **0 z definicji** | brak programu |
| Media Markt | 17 | 25 | **4,03 EUR** (1 tr.) | 0,16 EUR | TD; pierwsza transakcja |
| Lidl | 15 | 46 | 0,00 EUR | — | TD, 1,82 EUR zatw. (wrzesień) |
| Planeta Klocków | 1 | 4 | — | **model** | webePartners, brak API |
| **Razem** | **717** | **1 554** | **33,45 EUR + 28,98 zł zatw. + 167,08 zł pending** | | 3 sieci z API |

Empik: 17 transakcji w 30 dni na 799 kliknięć (2,1%) — po skoku do 3,3% tydzień temu wrócił do 2%; kliknięć trzy razy
więcej, transakcji dwa razy więcej niż przed tygodniem. Media Expert w 30 dni: 34 oczekujące na 199 kliknięć (17%) —
proporcja stała od miesiąca. **Smyk: 144 kliknięcia i zero** — jedyna taka para w tabeli.

### Performers liczy — dziesiąty tydzień

| Tydzień | Nasze kliknięcia PL do ME | Performers | Udział |
|---|---:|---:|---:|
| 24–30.11 | 48 | 45 | 94% |
| 01–07.12 | 39 | 32 | 82% |
| 08–14.12 | 50 | 40 | 80% |
| 15–21.12 | 60 | 72 | **120%** |

Pierwszy raz Performers liczy więcej niż my — bo my liczymy Polskę, a do Performers doszło też 28 kliknięć spoza PL
(19 z fali `/wycofania/`). 60 + 28 = 88 wobec 72 (82%) — proporcja bez zmian, ale **boty dotarły do licznika sieci.**

---

## Widoczność w Google

| Okres | Kliknięcia | Wyświetlenia | CTR | Pozycja |
|---|---:|---:|---:|---:|
| 7 dni (12–19.12) | **6** | 494 | 1,21% | **9,8** |
| 14 dni (05–19.12) | 8 | 916 | 0,87% | 11,8 |
| Poprzednie 7 dni (05–12.12, raport 14.12) | 7 | 519 | 1,35% | 13,1 |

Pozycja średnia pierwszy raz poniżej 10. Kliknięcia: strona główna 2, hub 43017 (pozycja 2,6), recenzja 60508, 40904
lampion, kalendarz promocji. **Hub `/zestaw/72537/` (KPop Demon Hunters): 90 wyświetleń na pozycji 2,1** — frazy „lego
huntrix" 21 (1,4), „lego kpop demon hunters" 12 (1,3), 0 kliknięć; crawl dziś 05:18. 11394 buldog 38 (5,1), `/wycofania/`
24 (8,9), 11506 22 (5,3), poradnik Insiders 13 (8,9). Google pokazuje nas na pozycjach 1–3 dla nowych fraz, kliknięć
z tego nie ma — wynik wyżej to sklep.

---

## Indeksacja

### Liczby z builda

| Miara | 07.12 | 14.12 | **21.12** | Zmiana t/t |
|---|---:|---:|---:|---:|
| Huby `/zestaw/` w buildzie | 10 136 | 10 191 | **10 193** | +2 |
| Huby w `sitemap-zestawy.xml` | 2 547 | 2 584 | **2 586** | +2 |
| Udział zgłoszonych | 25,1% | 25,4% | **25,4%** | 0 |
| **Zaindeksowane (panel GSC)** | 903 | 903 | **903** | brak odczytu |

Fala 2027 domknięta — przyrost stanął. Build czysty, 10 497 stron w 29 s. Kolejka indeksacji zna 790 adresów:
**724 zaindeksowane** (14.12: 673), 37 wykryte, 25 zeskanowane-niezindeksowane, 4 nieznane.

### Inspekcja adresów przez API Search Console

| Adres | Werdykt | coverageState | Crawl | Wiek |
|---|---|---|---|---:|
| `/` | PASS | Submitted and indexed | 16.12 | 5 dni |
| `/artykuly/` | PASS | Submitted and indexed | 12.12 | 9 dni |
| `/artykuly/zamowienia-na-lego-pl-przed-swietami-…/` (opubl. 18.12) | **PASS** | Submitted and indexed | 19.12 | 2 dni |
| `/artykuly/poczatki-modularow-lego-…/` (opubl. 18.12) | **PASS** | Submitted and indexed | 19.12 | 2 dni |
| `/serie/` | PASS | Submitted and indexed | 07.12 | 14 dni |
| `/wycofania/` | PASS | Submitted and indexed | 19.12 | 2 dni |
| `/ekskluzywne/` | PASS | Submitted and indexed | 14.12 | 7 dni |
| `/promocje-lego/` | PASS | Submitted and indexed | 20.12 | 1 dzień |
| `/aktualnosci/` | PASS | Submitted and indexed | 10.12 | 11 dni |
| `/serie/marvel/` | NEUTRAL | Crawled – currently not indexed | 01.11 | **50 dni** |
| `/zestaw/80056/` (dopisany 16.11) | NEUTRAL | Discovered – currently not indexed | — | 35 dni |
| `/zestaw/72537/` (90 wyświetleń) | PASS | Submitted and indexed | **21.12** | dziś |
| `/zestaw/10374/` (32 kliknięcia, najwięcej w tygodniu) | **NEUTRAL** | **Crawled – currently not indexed** | 04.12 | 17 dni |
| `/zestaw/21368/` | PASS | Submitted and indexed | 08.12 | 13 dni |

Dwa teksty z 18.12 zaindeksowane w jeden dzień. `/serie/` znów 14 dni bez crawla (kolejka odświeży). **Hub 10374 —
najczęściej klikany w tygodniu — Google zeskanował 04.12 i nie zindeksował**; pozycja Code wyżej. `/serie/marvel/` ósmy tydzień
na kopii z 01.11.

---

## Kontrola linków sklepowych

Wykonana przez Łowcę (`materialy/kontrola-linkow-2026-12-21.md`). Próba 150, **20 449 linków w całości (+68)**,
martwych: **1 — Media Markt 10473 (410)**, trzecia martwa karta MM w dwa tygodnie; bez wyjątku kasowania zostaje w hubie.

| Sklep | w próbie | żywe | martwe | blokada sklepu | nierozstrzygnięte |
|---|---:|---:|---:|---:|---:|
| planetaklockow | 53 | 53 | 0 | 0 | 0 |
| ceneo | 47 | 47 | 0 | 0 | 0 |
| smyk | 19 | 19 | 0 | 0 | 0 |
| mediamarkt | 6 | 5 | **1** | 0 | 0 |
| allegro | 5 | 0 | 0 | 1 | 4 |
| empik / mediaexpert / xkom / lego | 5 każdy | 0 | 0 | 5 każdy | 0 |

O 25 linkach (16,7%) nie wolno powiedzieć „OK". Ceneo 47 ze 150 losowań przy programie zakończonym — piąty tydzień bez pozycji.

**Zadanie dla `empik-redirects.mjs --usun-martwe`: brak** (ale i zrzutu brak — decyzja 2).

---

## TOP artykuły

**Po kliknięciach afiliacyjnych** (polski ruch do sklepu): huby `/zestaw/10374/` 42 (Empik 32), 11384 27, 60470 24
(Smyk), 42212 23 (Smyk), 10328 21, 43016 17, 31218 17, 60502 15, 75454 14; strona główna 23; **artykuły 2**
(`/artykuly/najwieksze-zestawy-lego-technic/` → Empik, recenzja 75406 → LEGO.com), `/promocje-lego/` 3, `/serie/` 1,
`/wycofania/` 1 (z Polski). Prezentowniki 0.

**Po Google:** strona główna 2, hub 43017, recenzja 60508, 40904 lampion, kalendarz promocji — po jednym.

W tym tygodniu weszło **10 tekstów Piotra** (poradnik „Jak sortować klocki"; aktualności: 12 zestawów ze skróconym
życiem, przeciek Olifant 11395, Ideas — 15 projektów, Zimowa altanka 40778, zamówienia przed świętami do 21.12;
historia modularów od Cafe Corner; recenzje 75448, 76466, 75406) + **50 kart P07** do hubów fali 2027 (20.12 21:52),
**dwa posty Łowcy** (72160 Arcanine 268 zł, 76471 Śmiertelny Nokturn 249 zł) i kalendarz promocji z czterema zmianami
okien w tygodniu (Radar: 40778 z regulaminu, 50028 jako doniesienie). Wzorzec dziesiąty tydzień: huby przez ChatGPT
(82%) robią cały ruch do sklepów; teksty dają pozycje w Google, nie kliknięcia.

---

## Trzy decyzje na ten tydzień

### 1. Worker — boty z list jako bot *(Marek)*
930 kliknięć spoza PL z `/wycofania/` w sześć godzin przeszło do sieci jako „human". **Zrobić:** zgoda na regułę: referer inny
niż hub z tym samym numerem przy kraju spoza PL = bot (huby zostają dla ChatGPT); Code wdraża i testuje jak 02.11. **Kto:** Marek.

### 2. Zrzut Empiku i x-komu *(Marek, przeglądarka)*
Dwa poniedziałki bez zrzutu, Empik 54% kliknięć na cenach z 07.12. **Zrobić:** zrzut dziś albo jutro, skill
`klocki-zrzuty-tygodniowe`. **Kto:** Marek.

### 3. Allegro w tabelach jako oferta z programu partnerskiego *(Marek)*
Trzy ceny konkurencji niższe od naszego wiersza Allegro o 290–980 zł; feed nie obejmuje całego marketplace'u. **Zrobić:**
zgoda na dopisek przy wierszu Allegro w `TabelaCen`; Code wdraża. **Kto:** Marek.

---

## Czego w tym raporcie nie ma

- **Ręcznego odczytu paneli Allegro, Planety Klocków i SalesMasters** — decyzja 22.09.
- **Mnożnika do 20 000 zł** — cel na 2027.
- **Nowego odczytu liczby zaindeksowanych** — 903 z 06.11, 45 dni.
- **Wyniku kontroli w przeglądarce** — ani z 20.11, ani z 20.12.
- **Kliknięć raportowanych przez Tradedoublera** — pozycja Code z 07.12; po fali z `/wycofania/` (363 do TD) to już nie ciekawostka.
- **Odpowiedzi na decyzje 2 i 3 z 14.12** (Media Markt, lista EOL) — bez śladu.
- **Dzisiejszych cen Empiku i x-komu** — zrzut z 07.12.
- **Listingu LEGO.pl** — alarm parsera 15.12, kredyty 29; ceny LEGO.com z 08.12.
