# Zadania cykliczne (Routines)

Sekcja „Zrzut" niżej jest **generowana**, nie pisana. Leży między znacznikami
`HARMONOGRAM:START` i `HARMONOGRAM:KONIEC`; wszystko poza nimi to wiedza pisana
ręcznie i generator jej nie dotyka.

Jak powstaje: sesja z konektorem `Claude_Code_Remote` woła `list_triggers`,
zapisuje odpowiedź do pliku i uruchamia `node scripts/harmonogram-z-konta.mjs
<plik>.json`. Routines nie mają API dostępnego dla skryptu w repo, więc odczyt
musi zrobić sesja — skrypt tylko zamienia go na tekst dokumentu. Od 22.09.2026
robi to sesja Code własnym Routine „LEGO pon 07:45 — Harmonogram z konta"
(pierwotnie `trig_01GJ2ecMp3gwtkZ1pFyUPKLH`, od 30.09.2026 `trig_01LU2xZxWqyCmNYv7rPyik3x`); Kontroler (pon 09:30) czyta gotowe pliki
z repo i nie woła API.

**Dlaczego nie ręcznie.** Sprawdzone 14.09.2026: siedem z ośmiu wierszy kolumny
„Ostatnie odpalenie" pokazywało 31.08, gdy konto mówiło 14.09. Zgadzał się
jedyny wiersz ruszony tego dnia ręcznie, a nagłówek twierdził „stan 31.08" nad
treścią opisującą 14.09. Harmonogram pisany ręcznie rozjechał się już cztery
razy (patrz `NARZEDZIA.md`, „Harmonogram: generowany, nie pisany").

**Zmierzone 14.09.2026: konektory są przypięte do Routine, nie do środowiska.**
Wywołanie `list_triggers` zadziała tylko w sesji, która ma konektor
`Claude_Code_Remote`. Rozkład na naszych runnerach *(stan z 14.09.2026;
nieaktualny od 21.09 — patrz uwaga pod tabelą)*:

| Runner | Konektorów | `Claude_Code_Remote` |
|---|---|---|
| Kontroler (raport tygodnia) | 6 | **tak** |
| Łowca promocji | 0 | nie |
| Scout nowości | 0 | nie |
| Radar konkurencji | 0 | nie |
| Wycofania | 0 | nie |
| Backfill cen katalogowych | 0 | nie |

Tak było do 21.09.2026. Tego dnia Kontroler odpalił się już **bez** konektora
`Claude_Code_Remote` (panel nie daje go wybrać, API nie przyjmuje `connectors`),
a od 22.09 jest inną, trwałą sesją. Konektor ma dziś wyłącznie sesja Code — żaden
runner listy nie zobaczy, dlatego sekcję przepisuje Routine „Harmonogram z konta"
z sesji Code. Pole `environment_id` nie jest zwracane
w ogóle, a `session_request.environment_variables` jest puste u wszystkich
dwunastu Routines i niczego o dostępach nie dowodzi.

<!-- HARMONOGRAM:START — generuje scripts/harmonogram-z-konta.mjs, nie edytuj ręcznie -->

## Zrzut — runnery LEGO

**Odczyt z konta: 28.12 07:46 (CET, UTC+1).** Objął **21 Routines** — pełna lista, bez paginacji.

Tej sekcji nie pisze się ręcznie. Generuje ją `scripts/harmonogram-z-konta.mjs`
z odpowiedzi `list_triggers`, a uruchamia sesja Code Routine „Harmonogram z konta" (pon 07:45 PL); Kontroler ją czyta.

| Zadanie | Cron (UTC albo CRON_TZ) | Start PL | Stan | Ostatnie odpalenie (PL) | Status przebiegu | Trigger |
|---|---|---|---|---|---|---|
| LEGO 05:00 — Scout nowości (runner z pushem, Opus 5) | `CRON_TZ=Europe/Warsaw 0 5 * * *` | 05:00 | ✅ | 28.12 05:05 | ✅ SUCCEEDED | `trig_01FgB7rYKqsm7xT4FQkKAdWX` |
| LEGO pon 06:10 — Wycofania (runner z pushem) | `CRON_TZ=Europe/Warsaw 10 6 * * 1` | pon 06:10 | ✅ | 28.12 06:10 | ✅ SUCCEEDED | `trig_018T3NrpmpZTRLX7s942gD6q` |
| LEGO pon 08:15 — Przypomnienie: zrzut Empiku i x-komu | `CRON_TZ=Europe/Warsaw 15 8 * * 1` | pon 08:15 | ✅ | 21.12 08:15 | ✅ SUCCEEDED | `trig_01XaicucSMa3S5xGKhAFBkEk` |
| LEGO 09:17 — Weryfikacja ofert do slajderów (sesja Code, po Łowcy) | `CRON_TZ=Europe/Warsaw 17 9 * * *` | 09:17 | ✅ | 27.12 09:21 | ✅ SUCCEEDED | `trig_01ApTmYLjumFycmtRJgUzXfa` |
| Kolejka GSC — zgłoszenia | `CRON_TZ=Europe/Warsaw 24 10 * * *` | 10:24 | ✅ | 27.12 10:41 | ✅ SUCCEEDED | `trig_01NNqijkQrcpLpD89bVW8ST6` |
| Dane wt 05:30 — katalog LEGO.pl + ceny Ceneo i Smyk (runner z pushem) | `CRON_TZ=Europe/Warsaw 30 5 * * 2` | wt 05:30 | ✅ | 22.12 05:34 | ✅ SUCCEEDED | `trig_011BMbbJSYKiauzGNXUk576y` |
| LEGO pt 05:30 — Smyk: drugi odczyt cen w tygodniu (runner z pushem, do 31.12) | `CRON_TZ=Europe/Warsaw 30 5 * * 5` | pt 05:30 | ❌ wyłączony | 11.12 05:31 | ✅ SUCCEEDED | `trig_01SLg8WTqDmV7GW29RJKpgpG` |
| LEGO 08:30 — Łowca promocji (runner z pushem) | `CRON_TZ=Europe/Warsaw 30 8 * * *` | 08:30 | ✅ | 27.12 08:34 | ✅ SUCCEEDED | `trig_019xWfJ67XhPdnX6GknSYrb3` |
| LEGO pon 09:30 — Kontroler (raport tygodnia, runner z pushem, Opus 5) | `CRON_TZ=Europe/Warsaw 30 9 * * 1` | pon 09:30 | ✅ | 21.12 09:32 | ✅ SUCCEEDED | `trig_01KB8XkPcHyvc5kCRKEKYjri` |
| LEGO 10:32 — Alerty cen (Obserwuj zestaw) | `CRON_TZ=Europe/Warsaw 32 10 * * *` | 10:32 | ✅ | 27.12 10:32 | ✅ SUCCEEDED | `trig_018D4PGvCaYkcDKDfNM3fjLZ` |
| Kontrola linków w przeglądarce | `CRON_TZ=Europe/Warsaw 45 11 20 * *` | 11:45 | ✅ | 21.12 08:42 | ✅ SUCCEEDED | `trig_01NRYdRPRMVTYZTGDf5C8iH6` |
| LEGO 04:45 — Zdjęcia → R2 (stała sesja z repo) | `CRON_TZ=Europe/Warsaw 45 4 * * *` | 04:45 | ✅ | 28.12 04:46 | ✅ SUCCEEDED | `trig_01HFHKLvDpfYPVuCr3KgGG9E` |
| LEGO pon 07:45 — Harmonogram z konta (sesja Code, list_triggers) | `CRON_TZ=Europe/Warsaw 45 7 * * 1` | pon 07:45 | ✅ | 28.12 07:45 | ✅ SUCCEEDED | `trig_01LU2xZxWqyCmNYv7rPyik3x` |
| LEGO 09:45 — Zdjęcia → R2, drugi przebieg po Łowcy (stała sesja z repo) | `CRON_TZ=Europe/Warsaw 45 9 * * *` | 09:45 | ✅ | 27.12 09:46 | ✅ SUCCEEDED | `trig_017c1bZvdNiBr3dKZnGqNZ5R` |
| LEGO 20. dnia miesiąca — lista linków do przeglądarki (Kontroler, push) | `CRON_TZ=Europe/Warsaw 49 7 20 * *` | 07:49 | ✅ | 20.12 07:49 | ✅ SUCCEEDED | `trig_01EePabyXvKUkSkb4bjMoayw` |
| Skrzynka tekstów Piotra | `CRON_TZ=Europe/Warsaw 52 9,14,21 * * *` | 09:52 / 14:52 / 21:52 | ✅ | 27.12 21:52 | ✅ SUCCEEDED | `trig_011U7xwBt1Mp16jRhaMMaiFJ` |
| LEGO 06:53 — Radar konkurencji (runner, Opus 5) | `CRON_TZ=Europe/Warsaw 53 6 * * *` | 06:53 | ✅ | 28.12 06:53 | ✅ SUCCEEDED | `trig_012neuySD2HrJgptvXLe2fN9` |
| Kolejka indeksacji 01:57 — lista do „Poproś o zindeksowanie” (runner z pushem) | `CRON_TZ=Europe/Warsaw 57 1 * * *` | 01:57 | ✅ | 28.12 01:57 | ✅ SUCCEEDED | `trig_01Gh6Payj9QVGDkrKXNzkbCX` |

### Pozostałe Routines na tym samym koncie

Nie dotyczą serwisu, ale **dzielą z runnerami ten sam limit użycia** — a to on
wywrócił harmonogram 21.08. Trzymane tu, żeby obraz obciążenia konta był pełny.

| Zadanie | Cron (UTC albo CRON_TZ) | Start PL | Stan | Ostatnie odpalenie (PL) | Status przebiegu | Trigger |
|---|---|---|---|---|---|---|
| Angielski — tygodniowy plan nauki (pon 7:00) | `0 5 * * 1` | pon 06:00 | ✅ | 28.12 06:04 | — odpalony, bez zapisanego statusu | `trig_018atJTaRWiyA8b7ewyV2zWz` |
| inwestycja IV kwartal | `0 8 * * 1` | pon 09:00 | ✅ | 21.12 09:01 | — odpalony, bez zapisanego statusu | `trig_0151L3p8bvgtK4z2otWCUCSt` |
| Herzfaden — środowy raport tygodniowy (śr 11:00) | `0 9 * * 3` | śr 10:00 | ✅ | 23.12 10:04 | — odpalony, bez zapisanego statusu | `trig_01NNWsc3SwnJ5Ticc86oT8AZ` |

### Kolizje — zadania na tej samej minucie

- brak — żadne dwa włączone zadania nie startują w tej samej minucie

<!-- HARMONOGRAM:KONIEC -->

### Kontroler — jeden trigger *(14.09.2026)*

Rano odpalały się dwa: stary z 11.08 (`trig_01T8AhciW8JD651MrSMuEj7m`) o 07:10
UTC i nowy `[env projektu]` (`trig_01JhfcGMgzv1nBwiguH93m6N`) o 08:57. Oba
`0 7 * * 1`, oba SUCCEEDED — dwa raporty w każdy poniedziałek i podwójne zużycie
limitu w najciaśniejszym oknie tygodnia.

**Stary został skasowany 14.09.** Najpierw tylko wyłączony, jako zapas na wypadek
gdyby nowy okazał się gorszy — ale po przepisaniu promptu ten zapas przestał być
zapasem: stary miał wersję sprzed 14.09 (3840 znaków, bez diagnozy środowiska,
bez filtra botów, bez harmonogramu i bez prowizji zmierzonych), więc włączenie go
cofnęłoby cały dzień pracy. Do tego wyłączony trigger dalej pokazywał
`next_run_at`, co przy pobieżnym czytaniu wygląda jak zaplanowany przebieg.

**Zostaje jeden: `trig_01JhfcGMgzv1nBwiguH93m6N`**, poniedziałek 09:00 PL.
*(Nieaktualne od 22.09.2026: ten trigger też został skasowany; od 22.09 po
południu obowiązywał `trig_0167qmnWn3Qjjz8HTwZU1uEP` na trwałej sesji, a od 12.10.2026
`trig_01XGtqSHKVQ9cL2uERVx3Gmi` w nowej sesji — patrz „Historia zmian".)*

Zmierzona różnica między nimi, zanim stary zniknął: stary miał trzy konektory
(Adobe, Google Calendar, Claude_Code_Remote), nowy ma sześć (dodatkowo Alpha
Vantage, Canva, Firecrawl). Oba miały `Claude_Code_Remote`, więc oba potrafiłyby
odczytać harmonogram.

Czego nie udało się ustalić: w jakim środowisku startował który.
`session_request.environment_variables` jest puste u **wszystkich** Routines na
koncie — to pole trzyma nadpisania, a nie zmienne środowiska, więc niczego nie
dowodzi (pierwsza wersja tego akapitu twierdziła inaczej i była błędna).
`list_triggers` zwraca `session_request.environment_id` **tylko dla triggerów
przypiętych do trwałej sesji** (Scout, Radar, Łowca, Wycofania, Backfill:
`env_01YL3diD2yzP3UGYsU7Txvx7` — to samo środowisko, w którym chodzą sesje
robocze); dla zadań tworzących świeżą sesję pole jest puste — sprawdzone
14.09.2026 na pełnej liście. Poszlaka co do starego Kontrolera jest taka, że
raport starego z 14.09 (`materialy/kontroler-2026-09-14.md`, 07:30 UTC) nie ma
sekcji o kliknięciach, EPC, widoczności ani indeksacji i rekomenduje „przywrócić
poświadczenia" — a w środowisku projektu te poświadczenia są i działają
(sprawdzone 14.09: `kliki-raport.mjs` i `gsc-raport.mjs` zwracają dane).
Raport nie był więc błędny, tylko opisywał środowisko bez dostępów.

**Trigger Radara 13:00 (`trig_01KbUQcgjek5iQFhbyokoLLi`) już nie istnieje** —
był wyłączony od 15.08, zniknął z konta między 30 a 31.08. Nie odtwarzać:
drugi przebieg Radara został wycofany świadomie 21.08 dla oszczędności limitu.

### Poniedziałek rano — wąskie gardło

Poniedziałek to najciaśniejsze okno tygodnia — chodzi wtedy wszystko codzienne
plus trzy zadania tygodniowe, na jednym limicie konta. Rozkład po rozsunięciu
z 14.09.2026 (czas PL):

| PL | UTC | Zadanie |
|---|---|---|
| 05:00 | 03:00 | Scout nowości (codziennie) |
| 06:10 | 04:10 | Wycofania |
| 07:00 | 05:00 | Angielski |
| 08:00 | 06:00 | Radar konkurencji (codziennie) |
| 08:30 | 06:30 | Łowca promocji (codziennie) |
| 09:30 | 07:30 | Kontroler |
| 10:00 | 08:00 | inwestycja IV kwartał |

Poza poniedziałkiem chodzą tylko trzy zadania codzienne (05:00, 08:00, 08:30)
plus **Herzfaden w środę o 11:00**. *(Rozkład z 14.09 — od tego czasu doszły
codzienne Zdjęcia → R2 04:30 i Alerty cen 09:30 (od 30.11.2026 10:32), wtorkowe Dane wt 05:30 oraz
poniedziałkowe Harmonogram z konta 07:45 i Przypomnienie: Empik 08:15; Radar od 09.12.2026 o 06:53 — prośba Piotra, żeby raport był w skrzynce przed jego porannym monitoringiem; aktualny
obraz daje blok generowany wyżej.)*

**Rozsunięcie 14.09.2026.** Były dwie kolizje, obie po cichu dzielące limit
konta w tej samej minucie:

- inwestycja IV kwartał startowała razem z Kontrolerem — przesunięta
  z `0 7 * * 1` na `0 8 * * 1` (10:00 PL);
- Herzfaden startował razem z Radarem — przeniesiony z poniedziałku 08:00
  na **środę 11:00** (`0 6 * * 1` → `0 9 * * 3`), razem z nazwą i jednym
  zdaniem w promptcie, żeby „poniedziałkowy raport" nie kłócił się z cronem.

Po obu zmianach detektor pokazuje **zero kolizji**. Wolne pełne godziny
w poniedziałkowym oknie (stan 14.09): 04:00, 09:00, 10:00, 11:00 UTC.

Aktualną listę kolizji podaje blok generowany wyżej. Detektor rozwija crona na
realne momenty tygodnia, a nie porównuje napisów — inaczej `0 6 * * *`
i `0 6 * * 1` wyglądałyby na rozbieżne, choć w poniedziałki są tą samą minutą.
Tamta kolizja przez to wisiała niezauważona.

### Co zapisuje każdy runner *(stan 16.09.2026, z promptów)*

| Zadanie | Pliki |
|---|---|
| Scout nowości (codziennie 05:00) | `sety.json`, `known_sets.json`, `przecieki.json`; sygnały wycofań do `DZIENNIK.md` |
| Wycofania (pon 06:10) | `wycofania.json` (jedyny autor); adnotacje pod sygnałami Scouta w `DZIENNIK.md` |
| Radar konkurencji (codziennie 06:53; do 08.12.2026 o 08:00) | `konkurencja_baza.json`; wpis „RADAR · Do zrobienia" w `DZIENNIK.md` |
| Łowca promocji (codziennie 08:30) | `oferty_feed.json` (klucze `mediaexpert`, `planetaklockow`, `allegro`, `empik` przy zrzucie; `lidl` codziennie przez `ceneo-feed.mjs`; `smyk` w piątki), `ceny_baza.json`, `redirects.json` (gałęzie `planetaklockow`, `allegro`, `empik` przez `empik-redirects.mjs`), `sety.json` (oferty), `obrazy.json`, `src/pages/deale/*.md`, `src/data/historia-cen/RRRR-MM.jsonl`; w poniedziałek `materialy/kontrola-linkow-RRRR-MM-DD.md` (od 21.09) |
| Dane wt 05:30 (LEGO.pl + Ceneo + Smyk) | `oferty_feed.json` (`lego`, `ceneo`, `smyk`), `sety.json` (oferty `lego`, `smyk`, `ekskluzyw`), `katalog.json` (`status`, `ekskluzyw`, `lego_pl_widziano`, nowe numery z Rebrickable), `rrp_potwierdzone.json`, `redirects.json` (`lego`, `ceneo`), `obrazy.json` |
| Harmonogram z konta (pon 07:45, sesja Code, od 22.09) | `materialy/zadania-cykliczne.md` (sekcja HARMONOGRAM), `materialy/routine-prompty.md` |
| Kontroler (pon 09:30) | `materialy/kontroler-RRRR-MM-DD.md`, archiwum dziennika (do 21.09 także dwa pliki harmonogramu — teraz tylko je czyta) |
| Lista linków do przeglądarki (20. dnia miesiąca 07:49, Kontroler) | `materialy/kontrola-przegladarkowa/lista.md` |
| Kontrola linków w przeglądarce (20. dnia miesiąca 11:45, zadanie z Maca Marka) | nic w repo — oddaje wypełnioną tabelę do rozmowy, Code zapisuje ją jako `materialy/kontrola-przegladarkowa/wyniki-RRRR-MM-DD.md` |
| Alerty cen (codziennie 10:32) | nic w repo — czyta R2 `_obserwuj/`, wysyła maile, kasuje niepotwierdzone zapisy w R2 |
| Zdjęcia → R2 (codziennie 04:45 i 09:45, stała sesja od 04.11.2026) | nic w repo — wgrywa do kubełka R2 `tylkoklocki-obrazy`, ślad `_stan/r2-obrazy.json` |
| Przypomnienie: Empik (pon 08:15) | nic — jeden mail na kontakt@ |
| Backfill (wyłączony) | `katalog.json` → `cena_katalogowa` |

### Uwagi do odczytu

- **`last_run` ze statusem zwracają także triggery przypięte do trwałej sesji.**
  Sprawdzone 14.09.2026 na pełnej liście: Scout, Radar, Łowca i Wycofania mają
  `persist_session: true` i komplet statusów. Wcześniej stało tu, że status
  dostajemy wyłącznie od zadań tworzących świeżą sesję — **to była nieprawda**
  (albo API się zmieniło). Status jest pusty wyłącznie tam, gdzie trigger nigdy
  nie wystrzelił: Backfill i Social. Mimo to `SUCCEEDED` mówi o przebiegu sesji,
  nie o tym, że dane wylądowały w repo — dowodem zapisu jest commit w `main`.
- **Odpalenie ≠ dane na produkcji.** Commity runnerów potrafiły spóźnić się
  7–12 godzin przy zakolejkowaniu na limicie (patrz `RUNBOOK.md`, „Runnery:
  opóźnione commity"). Przy diagnozie „strona ma stare ceny" sprawdzaj czas
  commita, nie czas triggera.
- **Minuty odpalenia dryfują o kilka minut** względem crona (05:05 zamiast
  05:00) — serwer kotwiczy zadania do minuty utworzenia. To normalne, nie usterka.
- **Kontroler działa.** Zarejestrowany przebieg 31.08 09:11 ze statusem
  `SUCCEEDED` zamyka wątek z 30.08, gdy ostatni odczyt pochodził z 17.08
  i wyglądało to na cichą awarię. Był wyłączony 18–24.08, po włączeniu
  odpalił w pierwszy pełny poniedziałek.
- **Backfill wyłączony świadomie** po wyczerpaniu puli setów bez ceny
  katalogowej (import bazy RK domknął większość). Trigger odtworzono 31.08 pod
  nowym ID, bo prompt Routine cudzej sesji da się zmienić tylko przez
  delete+create. Nie włączać bez przeczytania „Bramki sanity" niżej.

### Zmiana czasu — 25.10.2026 *(rozwiązane 30.09.2026)*

Od 30.09.2026 wszystkie crony runnerów LEGO założone przez sesję Code są zapisane
w czasie polskim (`CRON_TZ=Europe/Warsaw …`): Scout, Dane wt, Wycofania,
Harmonogram, Radar, Łowca, Kontroler, Alerty cen i Zdjęcia 09:45. Po przejściu
na CET startują o tych samych godzinach co dziś — Łowca dalej o 08:30, po
wylądowaniu feedu Media Expert (~07:40), a Alerty o 10:32, po Łowcy (do 30.11.2026 o 09:30; przesunięte, bo w poniedziałki startowały razem z Kontrolerem).

Godzinę bez strefy (UTC) mają tylko zadania zapisane w panelu — panel nie
zapisuje strefy. Po 25.10 przesuną się o godzinę wcześniej i to nie szkodzi:

| Zadanie | Dziś (CEST) | Po 25.10 (CET) |
|---|---|---|
| Zdjęcia → R2 (pierwszy przebieg; od 04.11.2026 zastąpiony triggerem z `CRON_TZ`, panelowy do skasowania) | 04:45 | 03:45 |
| Przypomnienie: Empik (mail do Marka) | pon 08:15 | pon 07:15 |
| Angielski / inwestycja / Herzfaden (spoza serwisu) | 07:00 / 10:00 / śr 11:00 | godzinę wcześniej |

Zadanie, którego pora ma znaczenie, zakłada sesja Code z `CRON_TZ`, nie panel.

---

Poniżej część pisana ręcznie. Zrzut jej nie nadpisuje.

## Modele

Podział wynika z charakteru pracy, nie z prestiżu modelu:

- **Opus 5** — Scout (pisze opisy zestawów), Radar (ocenia konkurencję
  i rekomenduje tematy), Kontroler (analiza tygodnia). Zadania wymagające
  sądu i dobrego polskiego.
- **Fable 5** — Łowca, Wycofania (Backfill skasowany 30.09.2026). Po przeniesieniu parsowania do
  skryptów to praca mechaniczna: uruchom, porównaj liczby, zapisz JSON.
- **Sonnet 5** — „Dane wt 05:30" (trwała sesja od 22.09.2026).

Zgodne ze stanem faktycznym sesji na 31.08 (Dane wt i Kontroler jako trwała
sesja Opus 5 dopisane 22.09). Pole `model` na koncie jest puste u wszystkich
Routines LEGO — model to model sesji; sprawdza się go `get_session`
(`session_context.model`), nie `list_triggers`.

Model jest własnością SESJI, nie Routine: `update_trigger --model` działa tylko
dla zadań tworzących świeżą sesję (Alerty cen, Przypomnienie: Empik; Zdjęcia → R2
do 04.11.2026 — od tego dnia stała sesja Sonnet 5.5). Runner przypięty do trwałej sesji
zachowuje jej model — żeby go zmienić, trzeba `create_session` z nowym modelem
i przepiąć trigger (tak zrobiliśmy ze Scoutem i Radarem 21.08).

## Jak edytować zadanie

**Routine założony przez API (`create_trigger`) nie podpina repozytorium** — świeża
sesja startuje z pustym `/home/user` (`session_request.config.sources: []`), a
sesja bez URL-a odmawia szukania repo (klasyfikator blokuje przeszukiwanie
poświadczeń — słusznie). Sprawdzone 15.09.2026 na „Zdjęcia → R2": sesja
zakończyła się czysto, skrypt nie ruszył. Dlatego prompt każdego takiego Routine
zaczyna się od `git clone --depth 1 https://github.com/MarekDOLEW/blogoklockach.git`
(repo jest publiczne) i `npm ci`, gdy skrypt potrzebuje zależności. Routine
z panelu claude.ai też **nie ma** repo w źródłach — sprawdzone 21.09 (Kontroler)
i 22.09 (Dane wt): `sources: None`, push odrzucony; klon działa tylko do odczytu.
Pushować może wyłącznie trwała sesja założona `create_session(source_url)`.
Prompt Routine ze świeżą sesją **da się** zmienić przez `update_trigger` —
ograniczenie delete+create dotyczy tylko trwałych sesji.

Prompt Routine przypiętej do cudzej sesji **nie da się** zmienić przez
`update_trigger` („editing the prompt … is not available via this tool") —
trzeba `delete_trigger` + `create_trigger` z tym samym `persistent_session_id`.
Nazwę, cron i stan `enabled` można zmieniać normalnie. **Potwierdzone
14.09.2026** próbą no-op na Wycofaniach (ten sam prompt, API odmówiło) i
odtworzeniem czterech runnerów przy wpinaniu wysyłki maili. Kolejność
bezpieczna: najpierw `create_trigger` nowego, odczyt z konta, dopiero potem
`delete_trigger` starego — żeby nie było okna bez runnera. Parametr
`connectors` w `create_trigger` jest w tej organizacji niedostępny; pomiń go.

**Nie kasuj i nie archiwizuj sesji runnera.** Trigger straci cel i wyłączy się
sam z `ended_reason: auto_disabled_session_gone` — bez ostrzeżenia i bez błędu.
Jeden taki przypadek jest w tabeli wyżej.

**Po zmianie crona popraw nazwę Routine.** Nazwa jest jedyną rzeczą, którą widać
na liście zadań; rozjazd nazwy z cronem kosztował nas dobę zamieszania (Łowca
nazywał się „07:00", chodząc o 08:00).

## Sesje archiwalne (bez triggerów)

Zostają jako archiwum kontekstu, nie usuwać bez potrzeby:

- `session_0135w54udb1cBHBQ5pYEzYRS` — Scout na Fable, sprzed przesiadki 21.08
- `session_014pPdvW1SE9AFW4TnaBPV3z` — Radar na Fable, sprzed przesiadki 21.08
- `session_01SDwpiHyQchQaiu46Q76Xfr` — duplikat Scouta utworzony omyłkowo 21.08
  przy przepinaniu triggera; zarchiwizowany 30.08
- `session_01UFkqKNwQexnxLN34HotM4G` — Radar na Opus 5, 21.08–12.10.2026; zastąpiony
  sesją `session_01N5Bt5oyhgJzLB1FJff9Q3H` po dojściu do 708 tys. z 1 mln tokenów
  (trigger `trig_012neuySD2HrJgptvXLe2fN9`, ta sama nazwa, cron i prompt)
- `session_01KfWF14fJvwK78sBVG6XAz8` — Wycofania na Fable 5, 16.08–12.10.2026; zastąpione
  sesją `session_01LbKufez6akmviSBqoBRxhC` przy 581 tys. z 1 mln tokenów
  (trigger `trig_01HtJFSA2mKYUk82ppwoBEca`, ta sama nazwa, cron i prompt co do znaku)
- `session_01SdxKtAvW8UmktsuXrsPYga` — Łowca na Fable 5 (sesja 2), 22.09–12.10.2026; zastąpiony
  sesją `session_01Qae65PWcmFBg2VLncXHB8Y` przy 528 tys. z 1 mln tokenów
  (trigger `trig_01WCvLUvL5u2kNKc5GVR7xhj`, ta sama nazwa, cron i prompt co do znaku)
- `session_01M8qMJFfKHEozBSGXjAKP4n` — Kontroler na Opus 5, 22.09–12.10.2026; zastąpiony
  sesją `session_01E7pTLYKdkzz5UgEQ58GMPp` przy 471 tys. z 1 mln tokenów
  (trigger `trig_01XGtqSHKVQ9cL2uERVx3Gmi`, ta sama nazwa, cron i prompt co do znaku)

## Źródła Scouta

Brickset (dane katalogowe, od 23.08 przez API v3 — szczegóły w `RUNBOOK.md`),
PromoBricks i StoneWars (zapowiedzi). **lego.com i BrickLink blokują nasz ruch**
(403/405) — nie próbować. lego.pl jest dostępne przez Firecrawl, patrz `RUNBOOK.md`.

## Feedy: Łowca nie parsuje surowych plików

Od 21.08 robi to `scripts/feedy-lego.py`: pobiera Media Expert, Planetę Klocków
i Allegro, wyciąga wyłącznie oferty LEGO i zapisuje wyciąg ~4 MB zamiast ~630 MB.
Ceneo odświeża osobno `scripts/ceneo-feed.mjs`, ceny Empiku wchodzą ze zrzutu
przez skill `klocki-ceny-empik`. Powód zmiany: konto uderzyło w tygodniowy limit
i sesje Łowcy oraz Backfillu dostawały status `rejected`.

**Empik ma inny rytm niż Łowca.** Łowca chodzi codziennie o 08:30, a zrzut
Empiku robi Cowork **raz w tygodniu, w poniedziałek** — Empik blokuje ruch
serwerowy, więc katalog trzeba przejść lokalną przeglądarką. Import zrzutu jest
więc poza codzienną instrukcją Łowcy: plik idzie **do Code jako załącznik**
(domyślnie, patrz `NARZEDZIA.md` „Co gdzie wrzucać") albo do sesji Łowcy z notką;
importuje go `scripts/empik-import.mjs`, a po nim
`node scripts/empik-redirects.mjs <plik> --usun-martwe` (deeplinki produktowe).
Wniosek praktyczny: zmiany dotyczące Empiku wchodzą do serwisu dopiero przy
najbliższym poniedziałkowym zrzucie, nie następnego dnia.

## Backfill — obowiązkowa bramka sanity *(od 30.08.2026; Backfill skasowany 30.09.2026 — reguła zostaje dla każdej sesji wpisującej ceny katalogowe)*

Przed każdym commitem Backfill MUSI uruchomić `node scripts/kontrola-rrp.mjs`
i przejrzeć sekcję „Test rynkowy": cena rynkowa z feedów poniżej 50% wpisywanej
ceny katalogowej oznacza, że któraś strona jest błędna. Rozstrzyganie:

- RRP potwierdzone (`rrp_potwierdzone.json` / baza RK w `katalog.json`
  z `cena_zrodlo: "RK"`) → wina „rynku" (zaślepka sklepu albo oferta-podszywka);
  wpis zostaje, przypadek zgłosić w raporcie do wiadomości Łowcy;
- RRP bez niezależnego potwierdzenia → ceny NIE zapisywać (brak ceny jest lepszy
  niż fałszywy rabat na stronie).

Audyt z 30.08.2026: wpisy Backfilla po naprawach z 24.08 są poprawne; fałszywe
rabaty (75425 „−76%") produkowały zaślepki cenowe Planety Klocków (79,99 dla
linii SMART Play, 559,99 dla zapowiedzi Icons) — obsługuje je Łowca regułą
„cena PK < 50% RRP → wiersz PK wykluczony".

## Historia zmian harmonogramu

**31.12.2026 (Smyk — piątkowy odczyt włączony; automat Firecrawl przedłużony do 31.01.2027)**
- Powód: decyzja Marka 31.12 (raport Kontrolera 28.12, decyzja 3). Pula Firecrawl po
  odnowieniu 23.12 to **15 029 kredytów/mies.** (było 5 000; 28.12: 13 636 wolnych), a automat
  w `smyk-odswiez.mjs` wygasał 31.12 — od 05.01 wtorkowy Smyk przy blokadzie skończyłby
  się na 0 cen. Blokada bota Smyka trwa (kontrola linków 28.12: 6 z 18 kart „blokada").
- `DO_KIEDY_AUTO` w `scripts/smyk-odswiez.mjs`: `2026-12-31` → `2027-01-31` (RUNBOOK „Smyk",
  `scripts/README.md`). Piątkowy `trig_01SLg8WTqDmV7GW29RJKpgpG` **włączony**
  (`update_trigger enabled=true`), nazwa „(do 31.12)" → „(do 31.01)"; pierwszy przebieg
  pt 01.01.2027 05:30. Koszt: dwa odczyty tygodniowo ≈ 5 600 kredytów/mies. z 15 029.
- Prompt piątkowy („bez Firecrawla, 0 kredytów", „do końca grudnia") jest nieaktualny jak
  prompt „Dane wt" (zapis 01.12) — o źródle decyduje skrypt; zmiana wymagałaby delete+create
  na stałej sesji. Po 31.01.2027 znów decyzja Marka: skasować albo przedłużyć.

**14.12.2026 (Smyk — piątkowy odczyt znów wyłączony; Firecrawl do 23.12 bez zapasu)**
- Blokada bota Smyka wróciła 08.12 (Dane wt: próbka 12 kart czysta, pełny przebieg 611/704
  błędów — blokada narasta w trakcie przebiegu, próbka jej nie łapie); 11.12 piątkowy
  przebieg to samo (621/704). 11.12 Marek zlecił pełny odczyt przez Firecrawl poniżej zapasu
  kredytów (`74c22c8`, 412 cen) — na koncie zostało **402 kredyty** do odnowienia 23.12.
- `smyk-odswiez.mjs` od 14.12 sprawdza udział blokad co 48 kart w trakcie przebiegu i wtedy
  przełącza się na Firecrawl (z tym samym zapasem 800 kredytów); endpoint kredytów
  przepięty na `/v2` (v1 wyłączane 17.12).
- Piątkowy `trig_01SLg8WTqDmV7GW29RJKpgpG` **wyłączony** (`enabled=false`) — przy blokadzie
  nic nie czyta, a po odnowieniu puli podwajałby koszt. Włączyć, gdy próbka curl-em
  w przebiegu wtorkowym przejdzie bez blokad; po 31.12 skasować albo przedłużyć.

**07.12.2026 (Smyk — piątkowy odczyt włączony z powrotem)**
- Blokada bota Smyka puściła: Łowca 04.12 (krok Smyka w `feedy-lego.py`: 470 ofert ze
  świeżą datą) i próbka Kontrolera 07.12 (`smyk-odswiez.mjs --limit 12 --sucho
  --bez-firecrawl`: 0 blokad na 12 kart). Zgodnie z zapisem z 01.12 piątkowy
  `trig_01SLg8WTqDmV7GW29RJKpgpG` **włączony** (`update_trigger enabled=true`), pierwszy
  przebieg pt 11.12; koszt znów 0 kredytów. Przy nawrocie blokady skrypt sam przełączy się
  na Firecrawl (do 31.12) — wtedy piątek trzeba wyłączyć ponownie, żeby nie podwajać kosztu.
- Termin bez zmian: po 31.12.2026 skasować albo przedłużyć decyzją Marka.

**01.12.2026 (Smyk — piątkowy odczyt wyłączony na czas blokady bota, Firecrawl we wtorki)**
- Powód: decyzja Marka 01.12 (raport Kontrolera 30.11, decyzja 2) — smyk.com blokuje
  ruch z kontenera od 17.11 (cztery pomiary: 67–83 karty z ceną na 704), ceny Smyka
  w hubach stały na 12–13.11 przez cały Black Friday. Firecrawl czyta karty za
  1 kredyt (zmierzone 01.12), pełny przebieg ~704 kredyty — dwa razy w tygodniu to
  ~5 600/mies., ponad pulę 5 000.
- `smyk-odswiez.mjs` od 01.12 sam przełącza się na Firecrawl przy blokadzie (RUNBOOK,
  sekcja „Smyk"), do 31.12.2026 i przy zapasie ≥800 kredytów. Wtorkowy „Dane wt"
  (`trig_011BMbbJSYKiauzGNXUk576y`) bez zmian w harmonogramie; jego prompt (krok 6a,
  „bez kredytów Firecrawla") jest nieaktualny, ale nieszkodliwy — zmiana wymagałaby
  delete+create triggera przypiętego do stałej sesji.
- Piątkowy `trig_01SLg8WTqDmV7GW29RJKpgpG` **wyłączony** (`update_trigger enabled=false`,
  nie skasowany). Włączyć z powrotem, gdy próbka curl-em w przebiegu wtorkowym przejdzie
  bez blokad (wtedy drugi odczyt znów kosztuje 0) — albo skasować po 31.12 zgodnie
  z pierwotnym terminem.

**16.11.2026 (Smyk — drugi odczyt cen w tygodniu, piątek)**
- Powód: decyzja Marka 16.11 (raport Kontrolera, decyzja 2) — środowa akcja Smyka
  11.11 (progowa poduszka + obniżki, 42240 719 → 675 zł) była przy jednym odczycie
  w tygodniu dwa dni niewidoczna; ręczny `smyk-odswiez.mjs` 12.11 pokazał Smyk jako
  najtańszy sklep w 8 zestawach.
- Nowy trigger `trig_01SLg8WTqDmV7GW29RJKpgpG` („LEGO pt 05:30 — Smyk: drugi odczyt
  cen w tygodniu (runner z pushem, do 31.12)", `CRON_TZ=Europe/Warsaw 30 5 * * 5`),
  przypięty do **stałej sesji Dane wt** `session_01MLTH67DwV3KKVjpXJox95u` (repo
  w źródłach, push działa). Prompt to skrócony krok 6a wtorkowego przebiegu: tylko
  `smyk-odswiez.mjs` + `--stare`, bramka ≥400 kart z ceną, build, commit „Smyk:
  piątkowe odświeżenie cen <data>”, 0 kredytów Firecrawla. Pierwszy przebieg
  pt 20.11. Zadanie czasowe — po 31.12.2026 skasować albo przedłużyć decyzją Marka.
- Wtorkowy „Dane wt" bez zmian. Uwaga: 10.11 jego przebieg miał SUCCEEDED bez
  commita i wpisu (pozycja Kontrolera 16.11) — piątkowy trigger na tej samej sesji
  jest też testem, czy to problem sesji, czy jednorazowy.

**04.11.2026 (Zdjęcia → R2 przepięte na stałą sesję z repo)**
- Powód: 04.11 o 03:46 PL Routine z panelu (`trig_01EAhU5SKn2GuXxY14WYxNkJ`,
  świeża sesja) miał `last_run` SUCCEEDED, a skryptu nie uruchomił — klasyfikator
  trybu auto odrzucił `node scripts/r2-obrazy.mjs` jako „Code from External"
  (repo klonowane w trakcie nie jest źródłem sesji). Decyzja nie jest powtarzalna:
  03.11 o 09:46 to samo polecenie przeszło. Dowodem przebiegu jest ślad
  `_stan/r2-obrazy.json` w R2 (`kiedy`), nie status Routine.
- Nowa stała sesja `session_01MLTH66y8yzUy9U45avTtAz` (Sonnet 5.5, repo w źródłach,
  bez pushu — skrypt niczego nie zmienia w repo) i dwa triggery przypięte do niej:
  `trig_01HFHKLvDpfYPVuCr3KgGG9E` (`CRON_TZ=Europe/Warsaw 45 4 * * *`, 04:45 PL)
  i `trig_017c1bZvdNiBr3dKZnGqNZ5R` (`CRON_TZ=Europe/Warsaw 45 9 * * *`, 09:45 PL,
  po Łowcy). Stary 09:45 `trig_01XAJy9vca6HUK6YY3XarLWM` skasowany przez sesję Code.
- **Panelowy 04:45 `trig_01EAhU5SKn2GuXxY14WYxNkJ` (cron `45 2 * * *` UTC, czyli od
  zmiany czasu 03:45 PL) kasuje Marek** — API odmawia agentom (`created_via: http_api`),
  `update_trigger enabled=false` też odrzucone. Do skasowania chodzi podwójnie
  (nieszkodliwie: skrypt jest idempotentny, drugi przebieg widzi „brakuje 0").
- Sesja jest stała, więc rośnie — Harmonogram z konta (pon 07:45) liczy ją jak inne
  runnery (alarm powyżej 850 tys. tokenów); dwa krótkie przebiegi dziennie
  to ok. 1–2 tys. tokenów każdy.

**26.10.2026 (Weryfikacja ofert do slajderów — decyzja Marka)**
- Nowe zadanie w sesji Code (`session_011GrNNd6UVQFF1NamoPaQMS`): `trig_01ApTmYLjumFycmtRJgUzXfa`, **codziennie 09:17 PL**,
  po Łowcy. `node scripts/weryfikacja-ofert.mjs` sprawdza Firecrawlem (1 kredyt/kartę, do 40 dziennie) oferty sklepów
  z cenami tygodniowymi, które mogą trafić do slajderów; build, commit, push. Prompt Łowcy bez zmian — `update_trigger`
  odmawia zmiany promptu z innej sesji, a delete+create bez zgody Marka nie robimy.

**02.11.2026 (Skrzynka tekstów Piotra — trzeci kanał: GitHub)**
- Na prośbę Claude'a Piotra (mail 01–02.11) zadanie czyta też repo
  `MarekDOLEW/tylkoklocki-teksty` (`do-publikacji/`, główna gałąź) —
  `scripts/github-teksty.py`, publikacja tą samą ścieżką co mail/panel.
  Kanał śpi, dopóki w środowisku nie ma **GH_TEKSTY_TOKEN** (fine-grained PAT,
  Contents RW tylko do repo tekstów) — dodaje go Marek w ustawieniach środowiska.
- Zmiana promptu = delete + create: stary `trig_01767aXjmBQ1K6B9WijvH3zy`
  skasowany, nowy **`trig_011U7xwBt1Mp16jRhaMMaiFJ`**, ta sama stała sesja
  i godziny (08:52/14:52 PL). Tabela „Zrzut" nadrobi ID przy poniedziałkowym
  przebiegu „Harmonogram z konta".

**06.12.2026 (Skrzynka tekstów Piotra — trzeci przebieg dziennie)**
- Na prośbę Marka dodany przebieg 21:52 PL: `update_trigger` na `trig_011U7xwBt1Mp16jRhaMMaiFJ`,
  cron `CRON_TZ=Europe/Warsaw 52 8,14,21 * * *`. Prompt bez zmian.

**24.10.2026 (Skrzynka tekstów Piotra — decyzja Marka: publikacja bez przeglądu)**
- Nowe zadanie w stałej sesji Code (`session_011GrNNd6UVQFF1NamoPaQMS`, ma konektor Gmail
  na tylkoklockiblog@gmail.com): `trig_01767aXjmBQ1K6B9WijvH3zy`, **codziennie 08:52 i 14:52 PL**.
  Szuka maili z załącznikami wysłanych z tej skrzynki na `tylkoklockiblog+code@gmail.com`
  (tylko etykieta SENT), publikuje je `scripts/skrzynka-tekstow.py`, odpowiedź z linkami idzie
  do Marka, Piotra i `+piotr`. Obsłużone maile dostają etykietę `opublikowane` (Label_1)
  albo `do-poprawy` (Label_2). Instrukcja: `redakcja/skrzynka-instrukcja.md`.

**19.10.2026 po południu (kontrola linków w przeglądarce — wersja ostateczna)**
- Zadanie z Chrome założył Marek na Macu: `trig_01NRYdRPRMVTYZTGDf5C8iH6`, **20. dnia miesiąca 11:45**.
  Trigger z chmury (`trig_01Umoo2wdqxj6u5qTwUjjQqa`) nie miał powiązania z komputerem i został skasowany.
  Generowanie listy (`trig_01EePabyXvKUkSkb4bjMoayw`) przestawione z 1. na **20. dnia 07:49**, żeby lista
  była z tego samego dnia. Pierwszy pełny przebieg: 20.10.2026.
- Prompt „Kolejki GSC — zgłoszenia" z wyjątkiem „ODŚWIEŻENIE" wszedł (zmiana zatwierdzona na Macu,
  `updated_at` 19.10 10:44 UTC) — poniedziałkowe huby działów od 26.10 będą klikane.

**19.10.2026 (kolejka indeksacji: huby działów w poniedziałek; próg kamienia 2)**
- Decyzja Marka: w poniedziałek `scripts/kolejka-indeksacji.mjs` daje pierwsze miejsca (do 8 z 15)
  ośmiu listingom działów, które są w indeksie, ale Google nie odwiedził ich od ≥ 14 dni
  (19.10: siedem z ośmiu, `/serie/` i `/wycofania/` od 15.09). Adresy mają w kolejce znacznik
  „ODŚWIEŻENIE”; prompt zadania Coworka „Kolejka GSC — zgłoszenia” dostał wyjątek: taki adres
  zgłaszać mimo „jest w Google”. Poza poniedziałkiem nic się nie zmienia (`--dzialy` wymusza ręcznie).
- Decyzja Marka: do kamienia 2 liczy się transakcja z obrotem ≥ 10 EUR — zapis w
  `afiliacje_rejestr.json` → `_meta.decyzje.kamien_2_prog`. Kamień 2 = 1 sklep (Empik), Ceneo CPS
  (3 × 0,08 EUR) nie wchodzi do próby.

**19.10.2026 (kontrola linków w przeglądarce — wdrożenie decyzji A)**
- Dwa nowe zadania miesięczne, 1. dnia miesiąca: **07:49** Kontroler losuje 20 adresów
  (`kontrola-linkow.mjs --blokujace`) i pushuje `materialy/kontrola-przegladarkowa/lista.md`
  (`trig_01EePabyXvKUkSkb4bjMoayw`, stała sesja z repo); **11:47** świeża sesja przechodzi tę listę
  w Chrome i oddaje wypełnioną tabelę (`trig_01Umoo2wdqxj6u5qTwUjjQqa`). Rozdzielone, bo listę
  umie zrobić tylko sesja z repo, a sprawdzić tylko sesja z przeglądarką.
- Lista ma **stałą ścieżkę** (`lista.md`, data w nagłówku) — wzorem `materialy/indeksacja/kolejka.md`,
  bo prompt Coworka musi otwierać niezmienny adres. Szczegóły i zasady:
  `materialy/kontrola-przegladarkowa/cowork-zadanie.md`.
- Pierwszy przebieg 01.11.2026 jest sprawdzeniem, czy świeża sesja założona z API dosięga Chrome
  (ostrzeżenie API: trigger nie zapisał konektorów). Jeśli nie — zadanie 11:47 zakłada Marek z panelu.

**19.10.2026 (Kontroler z 09:00 na 09:30; kontrola linków dla sklepów blokujących — decyzja A)**
- Decyzja Marka: Kontroler startuje w poniedziałek o **09:30** PL (`CRON_TZ=Europe/Warsaw 30 9 * * 1`),
  ten sam trigger `trig_01KB8XkPcHyvc5kCRKEKYjri` i ta sama sesja. Powód: 19.10 Łowca wypchnął
  `materialy/kontrola-linkow-2026-10-19.md` o 09:14 PL, czternaście minut po starcie Kontrolera —
  raport przeczytał tabelę tylko dzięki drugiemu `git fetch` w trakcie przebiegu. Teraz Łowca ma
  godzinę zapasu. Kolejność poniedziałku: 07:45 Harmonogram z konta → 08:15 Przypomnienie zrzutów
  → 08:30 Łowca (z kontrolą linków) → **09:30 Kontroler**.
- Jedno zdanie w promptcie Kontrolera jest po tej zmianie nieaktualne („Łowca w poniedziałek
  o 08:30, pół godziny przed Tobą") — do poprawienia przy najbliższej edycji promptu; na przebieg
  nie wpływa, bo Kontroler i tak czyta najnowszy plik kontroli z repo.
- Decyzja Marka (wariant A z raportu 19.10): linki sklepów, które odrzucają ruch serwerowy
  (x-kom, Empik, Media Expert, LEGO.com), sprawdza **raz w miesiącu Cowork w przeglądarce**
  na próbie 20 adresów. `kontrola-linkow.mjs` zostaje bez zmian — nadal losuje ze wszystkich
  sklepów i nadal pisze o blokujących „blokada sklepu", nie „OK". Nowe zadanie miesięczne
  wymaga wpierw listy do sprawdzenia w repo (krok dla Code, patrz `DZIENNIK.md` 19.10).


**18.10.2026 (Łowca: zdjęcia do R2 zaraz po pushu)**
- Decyzja Marka: wszystkie zdjęcia mają leżeć u nas, nie być dociągane ze sklepów przy pierwszym
  wejściu. Nowy krok 3a: po udanym pushu `node scripts/r2-obrazy.mjs` i
  `node scripts/warianty-obrazow.mjs --limit 200`; błąd nie cofa pushu, idzie do „Kto co robi”
  dla Code. W podsumowaniu linijka „zdjęcia do R2 (brakowało / wgrano / błędy)”.
  Nowy trigger `trig_019xWfJ67XhPdnX6GknSYrb3` (ta sama sesja i cron), stary
  `trig_01KHBUideLACkVa8BiJStU56` usunięty. Routine „Zdjęcia → R2” zostaje jako siatka.

**14.10.2026 (nowy runner: Kolejka indeksacji 01:57)**
- Decyzja Marka: osobny runner, w nocy. Stała sesja `session_01XfrPhwbD2bhMwybCoUdATy`
  (Sonnet 5.5, repo z pushem), trigger `trig_01Gh6Payj9QVGDkrKXNzkbCX`, cron
  `CRON_TZ=Europe/Warsaw 57 1 * * *` (01:57 zamiast 02:00 — pełne godziny są najbardziej
  obciążone). Robi `npm run build` i `scripts/kolejka-indeksacji.mjs`, commituje tylko
  `materialy/indeksacja/`. Klikanie „Poproś o zindeksowanie” robi Cowork na komputerze Marka
  (prompt: `materialy/indeksacja/cowork-zadanie.md`) — API Google tego nie umie. Zadanie Coworka
  „Kolejka GSC — zgłoszenia” założone przez Marka: codziennie 10:24, od 15.10, lokalne (nie widać go w `list_triggers`).

**14.10.2026 (Dane wt: awaria LEGO.pl nie zabiera cen sklepów)**
- Decyzja Marka. Przy błędzie w krokach 1–5 (alarm parsera z kodem 3, Firecrawl 402/429, urwany
  listing) runner pomija resztę kroków LEGO.pl, ale robi krok 6 (Ceneo, Lidl, MediaMarkt) i 6a (Smyk),
  build i push. Przedtem każdy błąd przerywał cały przebieg. Przed zaciągiem `rm -f` plików z /tmp —
  w stałej sesji plik z poprzedniego wtorku mógłby zostać wczytany jako dzisiejszy (`lego-ceny.mjs`
  przyjmuje katalog do 8 dni wstecz). Nowy trigger `trig_01XjJhujd8FnXsGWAHQeUBqd` (ta sama sesja
  `session_011Ced7USAHUBBsCPZ1os3F9`, prompt zgodny z wzorcem), skasowany `trig_01AL1JmnJTMZeWaG6Vs1n4MU`.

**13.10.2026 (format „Kto co robi” we wszystkich runnerach)**
- Prośba Marka: raporty mają od razu mówić, kto co ma zrobić, jak w Radarze. Pięć triggerów odtworzonych
  (create w tej samej stałej sesji → diff promptu z plikiem wzorcowym: identyczne → delete starego):
  Scout `trig_01GfdrWd8KXgZnwExzqVB1hY`, Wycofania `trig_018T3NrpmpZTRLX7s942gD6q`,
  Dane wt `trig_01AL1JmnJTMZeWaG6Vs1n4MU` (krok 6: wszystkie feedy TD, w tym MediaMarkt),
  Łowca `trig_01KHBUideLACkVa8BiJStU56` (od 18.10: `trig_019xWfJ67XhPdnX6GknSYrb3`), Kontroler `trig_01KB8XkPcHyvc5kCRKEKYjri`
  (zbiera wpisy „<RUNNER> · Do zrobienia” wszystkich runnerów). Radar bez zmian.
- Skasowane: `trig_013FFv1Aaj5gsCrAn27emwih`, `trig_01QsGEmz7z2pnBgyKH3Nxy9N`, `trig_01PwyDWKRCLydgDxAH8eRzzR`,
  `trig_01WCvLUvL5u2kNKc5GVR7xhj`, `trig_01XGtqSHKVQ9cL2uERVx3Gmi`.

**11–12.10.2026 (nowe prompty i nowe sesje runnerów)**
- 11.10 Scout odtworzony (delete+create, ta sama sesja `session_012AZejbFzsfzkTh4FPaAkVg`):
  `trig_013FFv1Aaj5gsCrAn27emwih` — reguły „opis dla czytelnika" w przeciekach i w `sety.json`.
  12.10 sesja Scouta po automatycznej kompakcji ma 169 tys. tokenów — nowa sesja niepotrzebna.
- 12.10 cztery runnery przeniesione do nowych sesji (create_session → create_trigger z tym samym
  cronem i promptem → diff promptu → delete starego triggera; stare sesje zostają, lista
  „Sesje archiwalne"): Radar `trig_012neuySD2HrJgptvXLe2fN9`, Wycofania `trig_01HtJFSA2mKYUk82ppwoBEca`
  (prompt z działem „Ostatnie zestawy" lego.com), Łowca `trig_01WCvLUvL5u2kNKc5GVR7xhj`,
  Kontroler `trig_01XGtqSHKVQ9cL2uERVx3Gmi`. Test startowy: zmienne, zależności, push — Kontroler bez
  jawnego potwierdzenia pushu, weryfikacja przy przebiegu 19.10.
- 12.10 po południu Wycofania odtworzone jeszcze raz w tej samej nowej sesji: `trig_01QsGEmz7z2pnBgyKH3Nxy9N`
  (poprzedni `trig_01HtJFSA2mKYUk82ppwoBEca` skasowany). Zmienione jedno zdanie (diff sprawdzony):
  zamiast „Pierwszy przebieg po zmianie (12.10) ma do zrobienia ok. 93 potwierdzeń…" — co ten przebieg zrobił
  (1f5b561: 93 potwierdzenia, 24 dopisania).
- Zrzut w sekcji powyżej (12.10 07:47) jest sprzed przeniesienia i pokazuje stare ID — przepisze go
  poniedziałkowy `harmonogram-z-konta.mjs` 19.10.

**02.10.2026 (historia cen we właściwym miejscu)**
- Łowca odtworzony (delete+create, ta sama sesja `session_01SdxKtAvW8UmktsuXrsPYga`, ten sam cron
  `CRON_TZ=Europe/Warsaw 30 8 * * *`): nowy `trig_01RjjGRUpJ8QVvhBQrLXiy7Z`, stary
  `trig_01L8awRzxEbeUSQsad7ye18Y` skasowany. Powód: `update_trigger` nie zmienia promptu z innej
  sesji niż ta, do której Routine wpada („a routine's instructions can be changed only from the
  conversation the routine posts into") — delete+create zostaje jedyną drogą i tak to jest zapisane
  w CLAUDE.md. Kolejność: najpierw create, potem delete, żeby ani na chwilę nie zostać bez Routine'a.
- Co weszło do promptu: `node scripts/historia-cen.mjs` jako trzeci skrypt w kroku PRZED COMMITEM
  (do dziś wołał go `feedy-lego.py`, czyli przed naniesieniem cen — seria spóźniała się o dobę),
  pole `_meta.mediaexpert_karty` do raportu, weryfikacja kart Media Expertu przez Firecrawla
  zamiast WebFetcha (ME oddaje 403) i liczba nowych wpisów historii w podsumowaniu.
- Wiersz Łowcy w sekcji „Zrzut" powyżej ma jeszcze stare ID — przepisze go poniedziałkowy
  `harmonogram-z-konta.mjs`, nie poprawiamy ręcznie.

**30.09.2026 (po audycie Routines)**
- Crony runnerów LEGO przepisane na `CRON_TZ=Europe/Warsaw` z tymi samymi godzinami PL (Scout, Radar, Łowca, Wycofania, Kontroler, Dane wt) — zmiana czasu 25.10 nic nie przesunie.
- Łowca odtworzony (delete+create, ta sama sesja `session_01SdxKtAvW8UmktsuXrsPYga`): nowy `trig_01L8awRzxEbeUSQsad7ye18Y`, prompt z buildem przed pushem, regułą konfliktu dla `historia-cen/` i `seo_tytul`/`seo_opis` w postach.
- Harmonogram z konta przypięty do sesji Code `session_011GrNNd6UVQFF1NamoPaQMS`: `trig_01LU2xZxWqyCmNYv7rPyik3x` (stary `trig_01GJ2ecMp3gwtkZ1pFyUPKLH` skasowany), plus kontrola wielkości sesji runnerów.
- Alerty cen: nowy `trig_018D4PGvCaYkcDKDfNM3fjLZ` (09:30 PL, krok 2 sprawdza datę cen w `oferty_feed.json`), stary z panelu `trig_01BLKenDsuWfNpJ4iFdCN9Vc` skasowany.
- Zdjęcia → R2: drugi przebieg 09:45 PL `trig_01XAJy9vca6HUK6YY3XarLWM` (po Łowcy); pierwszy z panelu przesunięty na 04:45.
- Przypomnienie o zrzutach: nowe wspólne dla Empiku i x-komu (decyzja Marka: x-kom co tydzień jak Empik) — `trig_01XaicucSMa3S5xGKhAFBkEk`, pon 08:15 PL; mail każe napisać w Coworku „zrzuty tygodniowe" (nowy skill `klocki-zrzuty-tygodniowe`). Stare „Przypomnienie: zrzut Empiku" z panelu (`trig_01BWC5ydHBNVE5Q8usmf62PN`) do skasowania przez Marka.
- Skasowane: „Empik co tydzien" (skill w chmurze, Empik blokuje — nic nie dostarczał) i Backfill (wyłączony od 30.08). Przypomnienie o Empiku zostaje — to mail do Marka.

**23.09.2026 (przedpołudnie)**
- Scout: nowy trigger `trig_013QRUCfL8ZAa45eDkQUkWXD` (ta sama sesja, ten sam cron) z regułą `bez_rrp` w Lukach katalogu; stary `trig_01DmDAaz993ddzz61pQj9o9X` wyłączony, do skasowania w panelu przez Marka (sesja Code nie może kasować triggerów — klasyfikator trybu auto).

**23.09.2026 (rano)**
- Łowca odtworzony (delete+create, ta sama sesja `session_01SdxKtAvW8UmktsuXrsPYga`)
  pod ID `trig_017omSdzXXrZQTjBBp4UfVTg`: nowa sekcja „SKRYPTY ROBOCZE POZA REPO"
  — pierwszy przebieg w nowej sesji utknął na 40 minut na pytaniu o uprawnienia,
  bo runner zrobił `cat > lowca-zapisz-dzis.py` w katalogu repo (tryb auto pyta
  o tworzenie plików poza `src/data`, a nikt nie odpowiada). Odblokowany
  jednorazowym Routine do sesji z instrukcją heredoc/scratchpad; commit eba381f
  o 07:15 UTC. Do promptu weszły też oczekiwane rzędy wielkości Allegro po
  zmianie feedu (~6 400; alarm poniżej 4 000 i powyżej 10 000).

**22.09.2026 (po południu, po audycie)**
- Kontroler odtworzony (delete+create, ta sama sesja) pod ID
  `trig_0167qmnWn3Qjjz8HTwZU1uEP`: cel „20 000 zł w grudniu" zastąpiony czterema
  kamieniami milowymi (decyzja Marka 22.09), pomiar Allegro/PK zostawiony bez
  ręcznego odczytu (decyzja Marka), `sitemap-priorytet.xml` zdjęta z repo, punkty
  odniesienia z 22.09, zakaz tezy „zakaz audytu niewdrożony" dla kliknięć sprzed 21.09.
- Łowca w NOWEJ trwałej sesji `session_01SdxKtAvW8UmktsuXrsPYga` (Fable 5,
  repo w źródłach) pod ID `trig_01Fu1fB4ZmZN6daDtHqEDWZy` — poprzednia sesja
  `session_017FKg5b8kSCwbJd8r7xPrwD` miała 753 k z 1 M tokenów kontekstu po
  37 dniach (decyzja Marka 22.09). Prompt bez zmian poza krokiem PRZED COMMITEM:
  `generuj-obrazy.mjs` + `porzadek-ofert.mjs` (audyt 22.09: 905 zestawów po
  cenie zamiast alfabetycznie). Triggery przejściowe z tego dnia
  (`trig_013VvvPKDiN4W8Bmj4qwd9LK`, `trig_01XWKB1HjSS5riTkB37bQK5V`) skasowane.
  Stara sesja zostaje nieużywana do 29.09 (gdyby trzeba było coś z niej odczytać),
  potem do archiwizacji.

**22.09.2026 (po dwóch nieudanych pushach runnerów ze świeżej sesji)**
- „Dane wt 05:30" przeniesiony do trwałej sesji z repo
  (`session_011Ced7USAHUBBsCPZ1os3F9`, Sonnet 5, dry-run pushu OK) pod nowym ID
  `trig_01PwyDWKRCLydgDxAH8eRzzR`. Stary `trig_012JWbmYwHb59sYazo6K9X33`
  (założony z panelu, `sources: None`) przebiegł 22.09 03:36 bez commita —
  sesja Code nie może go skasować ani wyłączyć (Routine z panelu edytuje tylko
  Marek): **do skasowania z panelu**, inaczej we wtorek odpalą się oba
  *(skasowany przez Marka 22.09 przed odczytem z konta 08:50)*.
- Scout odtworzony (delete+create, ta sama sesja) pod ID
  `trig_01DmDAaz993ddzz61pQj9o9X`: sekcja „GIT I PAMIĘĆ" — przy „forced update"
  wkleja reflog zamiast tezy o przepisaniu historii, format `przecieki.json`
  (wcięcie 1) uznany za docelowy, zakaz powtarzania uwag bez dowodu z bieżącego
  przebiegu, sekcja „Luki katalogu" w podsumowaniu.
- Kontroler przeniesiony do trwałej sesji z repo (`session_01M8qMJFfKHEozBSGXjAKP4n`,
  Opus 5) — panel nie daje pola na konektor, więc krok „harmonogram z konta"
  przejęła sesja Code własnym Routine „LEGO pon 08:00 — Harmonogram z konta"
  (`trig_01GJ2ecMp3gwtkZ1pFyUPKLH`, self-bind, godzinę przed Kontrolerem);
  Kontroler czyta pliki z repo, nie woła API. Prompt: `materialy/kontroler-prompt-2026-09-22.md`.
  Do skasowania z panelu przez Marka (sesja Code: jeden z panelu, drugi
  zablokowany przez klasyfikator uprawnień): stary `trig_01JhfcGMgzv1nBwiguH93m6N`
  oraz założony 22.09 z panelu `trig_012F22qZPFRvBhxG2HUG9puV` („Raport kontrolera
  — wynik tygodnia") — ten drugi ma w konfiguracji `sources: null` i sześć
  konektorów bez `Claude_Code_Remote`, więc też nie pushuje ani nie czyta
  harmonogramu. Zostaje wyłącznie `trig_01EDEhtPiW4AVSAiGg9Co1mx`
  *(oba skasowane przez Marka 22.09 przed odczytem z konta 08:50 — na liście
  z konta jest już tylko ten jeden Kontroler)*.
- Harmonogram z konta przesunięty na pon 07:45 PL (`45 5 * * 1`), żeby nie
  kolidował z Radarem o 08:00.

**16.09.2026 (po audycie końcowym, decyzje Marka)**
- Łowca odtworzony (delete+create, ta sama sesja) pod ID
  `trig_013VvvPKDiN4W8Bmj4qwd9LK`: krok IMPORT EMPIKU woła
  `scripts/empik-import.mjs` (reguły w skrypcie, nie w pamięci sesji); nowy
  krok PODEJRZANY RYNEK — `scripts/podejrzany-rynek-mail.mjs` wysyła Markowi
  poranny mail z ofertami poniżej 50% potwierdzonego RRP do sprawdzenia
  (klucz `podejrzane` w raporty_mail.json). Stary `trig_015CVad7UA3mJpXYWxuEwfNo`
  skasowany od razu.
- Kontroler (`update_trigger`, świeża sesja): pomija zadania z linią
  „→ zamknięte" / „→ Wycofania", rozpoznaje wpisy Scouta po „SCOUT ·" + „wycofa",
  sekcję „Zadania bez właściciela" wysyła mailem do Marka i Piotra (klucz
  `kontroler`).
- Wtorkowy Routine przemianowany przez Marka na „Dane wt 05:30 — katalog
  LEGO.pl + ceny Ceneo i Smyk" (krok 6a: Smyk); generator harmonogramu
  rozpoznaje nasze Routine po środowisku i prompcie, nie po prefiksie nazwy.

**15.09.2026 (wieczór, po audycie 2)**
- Łowca odtworzony (delete+create, ta sama sesja) pod ID
  `trig_015CVad7UA3mJpXYWxuEwfNo`: import zrzutu Empiku (ceny z `daty.empik`,
  `empik-redirects.mjs --usun-martwe`), ochrona kluczy `ceneo/lego/empik/smyk`
  przy kasowaniu ofert nieobecnych w feedach, gałąź `allegro` nadpisywana bez
  kasowania (append-only), `daty[sklep]` przy każdej cenie, `generuj-obrazy.mjs`
  przed commitem, walidacja liczby wpisów w każdej gałęzi, format plików bez zmian.
- Wycofania odtworzone pod ID `trig_01NLRxmXX6Y6bMwCV8sevTUs`: diagnoza,
  listing lego.pl (`lego_pl_widziano`) jako arbiter „czy LEGO sprzedaje", zakaz
  edycji katalogu, `audyt-wycofan.mjs` bez `--napraw` po każdym przebiegu,
  adnotacje pod sygnałami Scouta w DZIENNIKU. Stare ID obu skasowane od razu.

**15.09.2026 (późne popołudnie)**
- Scout odtworzony (delete+create, ta sama stała sesja) pod ID
  `trig_01Rvt1kEmrv2Ltis4oYJS5EN`, cron `0 3 * * *`: krok PRZECIEKI — właściciel
  `src/data/przecieki.json` (dopisywanie z drabiną pewności, rozstrzygnięcia po
  premierze), przecieki nie wchodzą do `sety.json`. Stary
  `trig_01VSNGR5PnnobJW9i9x5PAmQ` skasowany od razu. Kontroler (prompt z konta):
  repo najpierw, `routines.json` w /tmp, commit obu generowanych plików, huby
  i inspekcja URL co tydzień, „Zadania bez właściciela". Prompty czterech Routine
  z panelu (LEGO.pl, Alerty, R2, Empik) wymienione przez Marka; Social skasowany.

**15.09.2026 (wieczór)** — Marek założył w panelu (z repo jako źródłem) cztery
Routine ze świeżą sesją: Zdjęcia → R2 `trig_01EAhU5SKn2GuXxY14WYxNkJ` (`0 2 * * *`),
Przypomnienie Empik `trig_01BWC5ydHBNVE5Q8usmf62PN` (`15 6 * * 1`, 08:15 PL),
LEGO.pl katalog `trig_012JWbmYwHb59sYazo6K9X33` (`0 3 * * 2`, wtorek 05:00 PL),
Alerty cen `trig_01BLKenDsuWfNpJ4iFdCN9Vc` (`30 7 * * *`, 09:30 PL). Wersje z API
(`trig_01TSSqtf4ke7wfxwbmkAp6GM`, `trig_01RimXSd1NCqbbRP16MBrjVu`) skasowane —
nic nie chodzi podwójnie. Prompty: `materialy/routine-prompty.md`.

**15.09.2026 (po południu)**
- Łowca ponownie odtworzony (delete+create) pod ID `trig_01HUdmCx3Z57H7VcX2uLLuQp`:
  reguła postów dealowych (≥35% od RRP ≥300 zł w sklepie, historyczne minimum na
  zestawie z wycofań albo akcja sklepu ≥5 zestawów; najwyżej 2 tygodniowo, bez
  powtórki 14 dni) i zakaz dotykania klucza `lego` w feedzie (należy do Routine
  LEGO.pl). Stary `trig_01AdSEcWEMGmYPJyESzoxE6s` skasowany od razu, żeby nie
  odpalił podwójnie o 06:38.
- Zaprojektowany Routine „LEGO wt 05:00 — LEGO.pl katalog" (cron `0 3 * * 2`):
  `firecrawl-legopl.mjs` → `lego-ceny.mjs` → `wczytaj-rrp.mjs` → `lego-redirects.mjs`
  → build → push. Prompt w `materialy/routine-prompty.md` (kopia z konta);
  zakłada go Marek w panelu z repo jako źródłem (Routine z API startuje bez repo
  i wpada na klasyfikator „Code from External"). Godzina 05:00 PL leży przed
  Scoutem (05:06) — zaciąg trwa kilkanaście minut, więc Scout może wystartować
  w trakcie; oba piszą inne pliki (Scout: nowości/dziennik, LEGO.pl: feed, sety,
  katalog, rrp, redirects), a push idzie przez rebase.

**15.09.2026**
- Łowca i Radar **odtworzone** (delete+create): Łowca `trig_01AdSEcWEMGmYPJyESzoxE6s`
  z krokiem 0 (`diagnoza.mjs --szybko`); Radar `trig_01WgDxbN6eB2QzAZha7dWBfx`
  z nowym formatem raportu (najwyżej 5 pozycji × 4 linijki: fakt / mamy? /
  zrobić / kto) i rejestrem „RADAR · Do zrobienia" w DZIENNIK.md. Powód: Marek —
  „radar zasypuje mnie mnóstwem tematów, nieczytelne".
- Nowy Routine „LEGO pon 07:00 — Przypomnienie: zrzut Empiku" (`0 5 * * 1`,
  świeża sesja): mail na kontakt@ przez `wyslij-raport.py --zadanie przypomnienie`.
  Decyzja Marka: zrzut Empiku ręcznie, wystarczy przypominajka.
- Scout i Wycofania **odtworzone** (delete+create, te same sesje i crony):
  Scout `trig_01VSNGR5PnnobJW9i9x5PAmQ` — zakaz edycji `wycofania.json`, sygnały
  wycofań zapisuje do `DZIENNIK.md`; Wycofania `trig_01S5hMfivCCFytZSqces2pYw` —
  jedyny autor pliku, wszystkie serie, czyta sygnały Scouta, źródła + StoneWars
  i PromoBricks. Powód: 15.09 Scout dopisał 16 wycofań bez reguł w promptcie,
  a runner Wycofań (tygodniowy, decyzja Marka) jeszcze nie odpalił.
- Nowy Routine „LEGO 04:00 — Zdjęcia → R2 (Planeta Klocków)"
  (`trig_01TSSqtf4ke7wfxwbmkAp6GM`, cron `0 2 * * *`, świeża sesja na każdy
  przebieg). Uruchamia `node scripts/r2-obrazy.mjs`: listuje kubełek R2
  i dogrywa zdjęcia z Planety, których worker sam nie pobierze. Bez zaległości
  trwa kilkanaście sekund. Godzina 04:00 PL leży przed Scoutem (05:06) i nie
  koliduje z niczym. Powód: audyt 14.09 — 348 z 608 zdjęć galerii dawało 502.

**31.08.2026**
- Łowca przesunięty na 08:30 (cron `30 6 * * *`). Nocny feed ME ląduje na GCS
  ok. 07:40, więc wcześniejsze przebiegi dostawały wczorajszą wieczorną wersję.
  Po drodze był tego dnia krótko ustawiony na 07:00 — to była pomyłka, 08:30
  jest wartością docelową.
- Backfill: trigger odtworzony pod ID `trig_01D5ZK2mHY9CSXAQNnfwaV3q`
  (delete+create), z bramką sanity w promptcie. Pozostaje wyłączony.

**21.08.2026** — konto uderzyło w tygodniowy limit (Łowca i Backfill dostały
`rejected`). Wprowadzono: parsowanie feedów przeniesione do `scripts/feedy-lego.py`,
Backfill i Radar ograniczone do jednego przebiegu dziennie, Scout zawężony do
trzech źródeł, Social zawieszony do startu kanałów.
