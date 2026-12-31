# Audyt zadań cyklicznych (runnerów) i procesów — tylkoklocki.pl

Stan na 31.12.2026 (czwartek), ok. 12:00 UTC. Repo `blogoklockach`, gałąź `audyt` = `origin/main` @ `4a5976bb`.
Źródła: `materialy/zadania-cykliczne.md` (zrzut z konta 28.12), `materialy/routine-prompty.md`,
`scripts/README.md`, `RUNBOOK.md`, `NARZEDZIA.md`, `DZIENNIK.md` (2 391 linii), `materialy/kontroler-2026-12-28.md`,
`materialy/audyt-2026-11-06/runnery-piotr-social.md`, `git log origin/main` od 30.11 (360 commitów),
`list_triggers` 31.12 (plik koordynatora `triggery-konto-2026-12-31.md`), `get_session` 9 sesji runnerów (31.12).
Nic w repo nie zmieniono (tylko odczyt).

Konwencja: „ost. push" = ostatni commit runnera na `main` wg `git log`; „SUCCEEDED" w `last_run` znaczy tylko
„prompt dostarczony do sesji" (Ustalenia trwałe, DZIENNIK). Koszty USD to **szacunki z `get_session.usage.cost_usd`**
(pole opisane jako „estimate, not a bill"; Marek płaci abonament) — służą do porównania runnerów między sobą, nie do faktury.

---

## 1. Tabela runnerów (18 Routines LEGO)

| # | Runner (cron PL) | Model sesji (`get_session` 31.12) | Co robi | Ost. push / dowód | Koszt | Werdykt |
|---|---|---|---|---|---|---|
| 1 | **Scout nowości** 05:00 codz. | Opus 5 · ctx 556k/1M · szac. 629 USD od 29.10 | nowości i przecieki → `sety.json`, `przecieki.json`, `nowosci-do-opisania.json`; mail przy zmianach | 31.12 (34 commity, 25/31 dni; „brak nowości = brak commita") | 0 kredytów FC; Opus codziennie | **ZMIEŃ**: przenieść na Sonnet 5.5 — od 06.12 opisy pisze Piotr z listy w panelu (`nowosci-do-panelu.mjs`), Scout głównie porównuje źródła i dopisuje JSON; Opus zostawić tylko jeśli Scout nadal pisze `opis` czytelnikowi |
| 2 | **Dane wt** wt 05:30 | Sonnet 5 · **ctx 750k/1M** · 81 USD | listing LEGO.pl (Firecrawl ~75), Ceneo (feed martwy od 03.11), Lidl, MM, Smyk | 29.12 (5/5 wtorków; 15 i 22.12 **bez LEGO.pl** — ALARM PARSERA, naprawił Radar 24.12) | ~75 kredytów/tydz. | **ZOSTAW**, ale nowa sesja (750k, próg 850k wypadnie w styczniu) i prompt do odświeżenia (krok 6a „bez kredytów", Ceneo „tygodniowo" — feed zamknięty) |
| 3 | **Smyk drugi odczyt pt** pt 05:30 „do 31.01" | ta sama sesja co Dane wt (Sonnet 5) | `smyk-odswiez.mjs` + push | **brak commitu kiedykolwiek**: jedyne odpalenie 11.12 → bramka 50/704 nie przeszła; wyłączony 14.12, włączony 31.12 | przy auto-Firecrawl **~704 kredyty/przebieg** (`smyk-odswiez.mjs` linie 33–59) | **SKASUJ** — **Łowca robi Smyka w piątki od 20.09** (`feedy-lego.py:542,552` `ZADANIA_TYGODNIOWE={'smyk':{4}}`; commity Łowcy 04.12 „krok Smyka znów działa", 18.12 „Smyk odświeżony curl-em"). Dwa odczyty tego samego dnia (05:30 i 08:30), oba mogą przełączyć się na Firecrawl → do 1 400 kredytów w piątek. Prompt nieaktualny („0 kredytów", „do końca grudnia") |
| 4 | **Zdjęcia → R2** 04:45 codz. | Sonnet 5.5 (stała sesja od 04.11) · **ctx 772k/1M** · 220 USD | `r2-obrazy.mjs` → R2; bez pushu | brak śladu w repo; `post_turn_summary` 31.12: „19 515 obiektów vs 19 477 zdjęć, 0 brakujących" | 0 FC; sesja mechaniczna zjadła 772k tokenów w 8 tygodni | **ZMIEŃ**: jeden przebieg dziennie (09:45, po Łowcy) albo wcale — Łowca ma krok 3a `r2-obrazy.mjs` po pushu; 04:45 nic nie wnosi (Scout 05:00 nie dodaje zdjęć). Nowa sesja albo przejść na Haiku/świeżą sesję bez repo |
| 5 | **Zdjęcia → R2** 09:45 codz. | j.w. | j.w. | j.w. | j.w. | **ZOSTAW jako jedyny** przebieg (albo skasować oba i polegać na kroku 3a Łowcy + Scout wołający skrypt) |
| 6 | **Wycofania** pon 06:10 | Fable 5 · ctx 679k · 186 USD | `wycofania-skan.mjs`, `lego-ostatnie.mjs` (~16 FC), raport, mail przy zmianach | 28.12 (`3169953`; 5 poniedziałków: 30.11?/07/14/28 + adnotacje) | ~16 kredytów/tydz. | **ZOSTAW**; Fable → Sonnet 5.5 możliwe (praca skryptowa) |
| 7 | **Radar konkurencji** 06:53 codz. | Opus 5 · ctx 554k · **928 USD od 12.10** | `konkurencja_baza.json` (564 wpisy, +113 w grudniu), max 5 pozycji, mail przy zmianach, czasem strony (31.12 `/kalendarz-promocji-lego-2027/`) | 31.12 (34 commity, 31/31 dni) | 0 FC (RSS + Firecrawl `--swiezo` sporadycznie); Opus codziennie | **ZMIEŃ**: Opus → Sonnet 5.5 i rytm 3×/tydz. (pon/śr/pt). Radar wytwarza najwięcej otwartych „Do zrobienia" (41 z 97) i robi robotę Code (naprawa parsera LEGO.pl 24.12, nowe strony) — poza swoim promptem |
| 8 | **Harmonogram z konta** pon 07:45 | sesja Code „Aktualne prace" · **Opus 5.5, effort high** | `list_triggers`/`get_session` → `zadania-cykliczne.md`, `routine-prompty.md`; alarm ctx >850k | 28.12 (4/4 pon.) | 1 przebieg/tydz. na najdroższym modelu | **ZMIEŃ**: przenieść do taniej stałej sesji „Obsługa konta" (Sonnet/Haiku) razem z Weryfikacją i Skrzynką — jedyny warunek to konektor `Claude_Code_Remote`, nie model |
| 9 | **Przypomnienie: zrzut Empiku i x-komu** pon 08:15 | świeża sesja | mail do Marka (Resend) | brak śladu w repo (z założenia); zrzuty wykonane 22.12, 30.12 | 1 mail/tydz. | **SKASUJ** — treść jest już w mailu Kontrolera 09:30 („zrzuty stoją na…") i w panelu; dwa maile o tym samym w 75 minut |
| 10 | **Łowca promocji** 08:30 codz. | Fable 5 · ctx 504k · **1 641 USD od 12.10** (najdroższy) | `feedy-lego.py` (ME/PK/Allegro/TD), posty dealowe, `historia-cen`, R2, mail **„zawsze"**, pon. kontrola 150 linków, pt. Smyk | 31.12 (33 commity, 31/31 dni) | ME-ceny do 40 FC/dzień; pt Smyk 0–704 FC | **ZOSTAW rdzeń, ZMIEŃ**: mail → `przy_zmianach` (audyt 06.11 rek. B, niewdrożona — 09.12 dopisano Piotra, czyli odwrotnie); **31.12 08:04 sesja stanęła z pytaniem** „Pisać post o Messim…?" (`status_bucket: BLOCKED`, `open_ask`) — runner nie może kończyć pytaniem, bo nikt go nie czyta |
| 11 | **Kontroler** pon 09:30 | **Fable 5.1** (`user_switched_model`; dokumentacja i tytuł sesji mówią „Opus 5") · ctx 359k · 353 USD | pełna `diagnoza.mjs`, archiwum dziennika, świeżość tekstów, kliki, prowizje, GSC, PDF, mail „Zadania bez właściciela" | 28.12 (4/4 pon.; raport 356 linii) | jedyny runner z pełną diagnozą | **ZOSTAW**; poprawić `zadania-cykliczne.md` sekcja „Modele" (mówi Opus 5); raport skrócić do 1 strony decyzji (rek. C z 06.11, niewdrożona: 117 pozycji, 28.12) |
| 12 | **Weryfikacja ofert** 09:17 codz. | sesja Code · **Opus 5.5 high** | `weryfikacja-ofert.mjs` (20 kart; prompt mówi 40), `panel-statystyki.mjs`, `gsc-zestawy.mjs --teksty`, commit | 31.12 (31/31 dni; commity „20 kart; statystyki panelu") | 20 FC/dzień (`budzet-firecrawla.mjs` od 01.12); codziennie +~2 600 linii `materialy/statystyki/<data>.json` | **ZMIEŃ**: praca czysto skryptowa → Sonnet 5.5/Haiku w osobnej stałej sesji; uaktualnić prompt (40→20) |
| 13 | **Skrzynka tekstów Piotra** 09:52/14:52/21:52 | sesja Code · **Opus 5.5 high** | Gmail + panel + GitHub `tylkoklocki-teksty` → publikacja | 42 commity „Teksty Piotra ze skrzynki", 30/31 dni | 3×/dzień na Opus 5.5; większość przebiegów „brak nowych" | **ZMIEŃ**: 2 przebiegi (09:52, 15:52) na tańszej sesji; publikacja tekstu to redakcja → tu Opus ma sens, ale sprawdzenie skrzynki nie |
| 14 | **Alerty cen** 10:32 codz. | świeża sesja | `alerty-cen.mjs` → Resend | brak śladu w repo ani w `materialy/` (z założenia) | 0 FC | **ZMIEŃ**: dopisać do skryptu zapis `materialy/alerty-cen/<data>.json` (liczba zapisów, wysłanych) — dziś nikt nie wie, czy ktoś obserwuje jakikolwiek zestaw |
| 15 | **Kolejka indeksacji** 01:57 codz. | Sonnet 5.5 · ctx 630k · 156 USD | build + `kolejka-indeksacji.mjs` (≤300 inspekcji API, od 31.12 blok „pilne") → `materialy/indeksacja/kolejka.md`, `historia.json` (79 zgłoszeń) | 31.12 (32 commity, 31/31) | 0 FC; build 10 682 stron co noc | **ZOSTAW**; Haiku wystarczy (prompt: uruchom, commit) |
| 16 | **Kolejka GSC — zgłoszenia** 10:24 codz. | **Opus 5.5 w Chrome Marka** (bound_device), 8 konektorów | klika „Poproś o zindeksowanie" ≤10 adresów | **brak jakiegokolwiek śladu w repo** (`historia.json` zapisuje inspekcje API, nie kliknięcia Coworka) | ~10 min/dzień Chrome + Opus 5.5 | **ZMIEŃ**: wynik (ile zgłoszono, „przekroczono limit") do pliku w repo albo maila; model → Sonnet (klikanie wg listy) |
| 17 | **Lista linków do przeglądarki** 20. dnia 07:49 | sesja Kontrolera | lista linków sklepów blokujących → `materialy/kontrola-przegladarkowa/lista.md` | 20.12 | 1×/mies. | **ZOSTAW** |
| 18 | **Kontrola linków w przeglądarce** 20. dnia 11:45 | **Opus 5.5 w Chrome Marka** | sprawdza linki Allegro/Empik/ME/LEGO w przeglądarce | jedyny wynik w repo: `wyniki-2026-10-20.md`; **brak wyników 20.11 i 20.12** (katalog ma 3 pliki) | 1×/mies. | **ZMIEŃ**: albo zapis wyniku do `wyniki-<data>.md` jest warunkiem „zrobione", albo skasować — od dwóch miesięcy chodzi bez dowodu |

Poza LEGO, ten sam limit konta (`seven_day`, reset 1798981200 = 03.01.2027 13:00 UTC): „Angielski" pon 06:00, „inwestycja IV kw." pon 09:00,
„Herzfaden" śr 10:00, jednorazowe XTB 07.01. Poniedziałek 08:15–10:32: 8 sesji w 2,5 h (Przypomnienie, Łowca+linki, Weryfikacja,
Kontroler, Skrzynka, XTB, Kolejka GSC, Alerty) — 21.08 konto już raz uderzyło w limit tygodniowy, 23.08 RUNBOOK opisuje 7–12 h opóźnień commitów.

### Co z rekomendacji audytu 06.11 wdrożono (`materialy/audyt-2026-11-06/runnery-piotr-social.md`, 1.4)

| Rekomendacja 06.11 | Stan 31.12 | Dowód |
|---|---|---|
| A „Lista Marka" — 1 mail/tydz. z ≤5 decyzjami i domyślną odpowiedzią | **nie** | mail Kontrolera 28.12: 117 pozycji (108 tydzień wcześniej); raport 356 linii |
| B mniej maili: Łowca `przy_zmianach`, bez Piotra; Scout/Radar digest tygodniowy | **nie, odwrotnie** | `raporty_mail.json`: Łowca `wysylka: zawsze`; 09.12 „+piotr" dopisany do wszystkich raportów (archiwum 12) |
| C Kontroler: 1 strona decyzji na górze | **częściowo** | sekcja „Decyzje" jest, ale raport 356 linii |
| D1 alarm budżetu Firecrawla | **częściowo** | `budzet-firecrawla.mjs` tnie limity od 01.12; `diagnoza.mjs:455–466` pobiera `credit-usage`, ale raport 28.12 mówi „ok (bez liczby — pozycja z 14.12)" |
| D2 alert ruchu/botów | **częściowo** | reguła workera 27.12 odrzuca kliknięcia spoza PL; wykrycie 717→59 nadal tylko tygodniowe |
| D3 monitor przychodów codzienny | **nie** | 09:17 liczy GSC i statystyki panelu, nie prowizje |
| D5 dowód wykonania zadań bez pushu | **nie** | Alerty, Zdjęcia, Kolejka GSC, Kontrola w przeglądarce — bez śladu (tabela wyżej) |
| E1 skasować panelowy `trig_01EAhU5…` | **tak (prawdopodobnie)** | nie ma go w zrzucie 28.12 ani 31.12 |
| E2 ujednolicić budżet Firecrawla w dokumentach | **nie** | `scripts/README.md` „1000 kredytów", `NARZEDZIA.md` „5 000 (Hobby)", RUNBOOK/`smyk-odswiez.mjs` „15 029" |

---

## 2. Z czym się nie wyrabiamy

**Zaległości „Do zrobienia" w DZIENNIKU** (zliczone skryptem po formacie „Kto co robi", wpisy od linii `WPISY PONIŻEJ`):
150 pozycji, **53 zamknięte, 97 otwartych**. Wg „Kto": **Code 50, Piotr 23, Marek 17, Cowork 4, Scout 3**.
Wg autora: **Radar 41, Scout 36**, Kontroler 14, Łowca 3, inne 3. Wiek: październik 7, listopad 35, grudzień 55 —
**lista rośnie ~2 pozycje/dzień, zamyka się ~0,7/dzień**. Najstarsze otwarte: Kontroler 19.10 (odczyt panelu GSC, SalesMasters),
Code 20.10 (75474/75483 w `przecieki.json`), Dane wt 20.10 (71835 Lidl bez katalogu), Scout 24/29/30.10.
Kontroler liczy to samo inaczej (117 pozycji 28.12, bo liczy też adnotacje „↻") — liczba rośnie w obu metodach.
Wniosek: **największym producentem zadań dla Code jest Radar (Opus, codziennie)**, a Code (sesja interaktywna) nie ma rytmu ich zamykania.

**Opisy zestawów**: `materialy/nowosci-do-opisania.json` — 269 pozycji od 06.11 (listopad 127, grudzień 142), z czego **30 bez karty P07** w `karty_setow.json`
(2 621 kart; `sety.json` 1 560 zestawów, 53 bez karty, 6 bez opisu i karty — pomiar z pierwszej części audytu). Piotr nadąża (06.12: 79→10 po 69 kartach),
ale lista ma tylko panel jako wyjście — brak alarmu, gdy przekroczy np. 50.

**Panel GSC**: odczyt ręczny (liczba zaindeksowanych) **52 dni bez odczytu** (Kontroler 28.12); pozycja otwarta od 19.10. Punkt ręczny bez alarmu
(`NARZEDZIA.md` „Punkty ręczne — żaden z nich nie zgłasza, że zalega").

**Zrzuty Empik/x-kom** (Marek, poniedziałki): w grudniu wykonane 22.12 i 30.12 (commity Code) — czyli 2 z 5 poniedziałków; w międzyczasie Empik 5 015 cen stoi na dacie zrzutu.

**Pracy, której nikt nie czyta**:
- Łowca mail **codziennie** do kontakt@, Interia Piotra i Gmaila Piotra (`raporty_mail.json`, `wysylka: zawsze`) — 7 maili/tydz. per adres; audyt 06.11 liczył 30–38 maili automatycznych/tydz. do Marka, od 09.12 Piotr dostaje tyle samo;
- Kontroler 356 linii + PDF co poniedziałek; sekcja „Zadania bez właściciela" 117 pozycji — nikt nie zamyka (patrz wyżej);
- `materialy/statystyki/<data>.json` ~2 600 linii dziennie (31 plików w grudniu) — czyta je tylko panel; brak podsumowania trendu poza Kontrolerem;
- `konkurencja_baza.json` +113 wpisów w grudniu, w większości `ocena: POMIJAMY` („Kontrola strukturalna 31.12 — bez zmian" dopisywana codziennie jako wpis).

**Runnery zdublowane**:
- Smyk piątek 05:30 **i** Łowca piątek 08:30 (ten sam `smyk-odswiez.mjs`, patrz tabela #3);
- Zdjęcia → R2 04:45 **i** 09:45 **i** Łowca krok 3a (`r2-obrazy.mjs` 3×/dzień; 31.12: 0 brakujących);
- Przypomnienie 08:15 **i** Kontroler 09:30 (ten sam komunikat o zrzutach);
- `historia-cen`/`_ostatnie.json` dopisują Łowca 08:30 i Weryfikacja 09:17 — 47 minut odstępu, dwa pushe na `main` z tym samym plikiem (konflikty rozwiązuje rebase, ale to codzienne ryzyko).

---

## 3. Dziury logiczne w procesach

1. **Brak dowodu wykonania dla zadań bez pushu** (Alerty cen, Zdjęcia → R2, Kolejka GSC, Kontrola w przeglądarce). `last_run: SUCCEEDED` to tylko dostarczenie promptu.
   Kontrola w przeglądarce: jeden plik wyników (20.10) na trzy przebiegi. Zasada „Cisza to nie sukces" (`NARZEDZIA.md`) nie ma mechanizmu.
2. **Brak alarmu „runner nie pushował N dni"**. Kontroler sprawdza to raz w tygodniu (sekcja „Runnery" w raporcie); Scout nie commituje, gdy brak nowości —
   więc 6 dni bez commita (13, 16, 25, 26, 30, 31.12) jest nieodróżnialne od awarii. Panel pokazuje ostatni commit, ale nikt nie dostaje powiadomienia.
3. **Runner może skończyć pytaniem do człowieka**: Łowca 31.12 08:04 `status: need_input`, `open_ask` „Pisać post o Messim…?" — sesja czeka, odpowiedzi nie będzie;
   następny trigger 01.01 wejdzie w tę samą sesję z wiszącym pytaniem. Prompty mają „Kto co robi", ale nie mają reguły „nie pytaj, zapisz jako Do zrobienia".
4. **Firecrawl**: `diagnoza.mjs` pobiera `credit-usage`, a raport 28.12 pokazuje „ok (bez liczby)" — liczba nie dochodzi do raportu. Budżet w trzech dokumentach ma trzy wartości
   (1 000 / 5 000 / 15 029). Gdy pula się skończy: Dane wt (listing LEGO.pl) i Weryfikacja ofert stają bez komunikatu innego niż błędy skryptu; `budzet-firecrawla.mjs` tnie limity po dacie, nie po realnym stanie kredytów.
   Smyk piątek + Łowca piątek mogą zużyć do ~1 400 kredytów jednego dnia (DO_KIEDY_AUTO przedłużony do 31.01).
5. **Ceny bez daty ważności w tabelach**: 1 808 cen Ceneo z **27.10** nadal w `oferty_feed.json` (feed zamknięty 03.11 — TD zakończył program), wyświetlane na hubach
   (DZIENNIK 792, 1742: fałszywe alarmy „najtańsza oferta" z Ceneo). Dla czytelnika cena sprzed 2 miesięcy wygląda jak dzisiejsza. Append-only nie ma reguły „ukryj po X dniach".
6. **Sesje runnerów zbliżają się do limitu 1M**: Zdjęcia → R2 772k, Dane wt 750k (autokompakcja od 784k, reguła nowej sesji 850k), Wycofania 679k, Kolejka 630k.
   Przy ~20k/dzień (DZIENNIK 119) Zdjęcia i Dane wt przekroczą 850k w styczniu; nową sesję zakłada ręcznie sesja Code (delete+create triggera), nie automat.
7. **Dokumentacja modeli rozjechana z kontem**: `zadania-cykliczne.md` „Kontroler — Opus 5", `get_session` 31.12: **Fable 5.1** (`user_switched_model`). Sesja Code
   (Weryfikacja, Skrzynka, Harmonogram) — Opus 5.5 effort high, czego dokument nie wymienia wcale.
8. **Nieaktualne prompty bez możliwości edycji** (stała sesja = delete+create): Dane wt krok 6a „bez kredytów Firecrawla", Smyk pt „0 kredytów, do końca grudnia",
   Weryfikacja „do 40 kart" (skrypt robi 20), Kontroler „Łowca pół godziny przed Tobą" (godzina). Zasada „decyzja = zmiana promptu tego samego dnia" (Ustalenia trwałe) nie jest dotrzymywana.
9. **`diagnoza.mjs` nie chodzi** w Scout, Radar, Weryfikacja, Skrzynka, Zdjęcia, Alerty, Przypomnienie, Harmonogram, Kolejka GSC (CLAUDE.md „Zanim postawisz tezę o dostępach").
   Skutek praktyczny: 15 i 22.12 Dane wt dwa tygodnie zgłaszał ALARM PARSERA LEGO.pl i nikt poza Radarem (poza promptem) tego nie naprawił.
10. **Pliki append-only bez właściciela cyklicznego**: `kontrola-rrp.mjs` (RRP) — nikt od skasowania Backfillu 30.09; `known_sets.json` synchronizowany tylko przez diagnozę;
    `ga4-raport.mjs` działa, żaden runner go nie woła; `gtm-raport.mjs` — service account nie widzi kontenera (`scripts/README.md`).
11. **Smyk bez trackera Adtraction** (`/idz/smyk/` prosto do sklepu, decyzja 28.08) — kamień 1 „prowizja w 3 sieciach" nieosiągalny, a Smyk kosztuje najwięcej kredytów ze wszystkich sklepów.
12. **Punkty ręczne bez terminu i alarmu**: panel GSC (52 dni), zrzuty Empik/x-kom (2/5 poniedziałków), wgranie `.skill`, kasowanie gałęzi, MediaMarkt 3 martwe karty (3 tygodnie bez decyzji), Allegro w tabelach (decyzja bez odpowiedzi).
13. **Smyk `--stare` w trybie Firecrawl** (~217 kredytów, `feedy-lego.py:568`) — pozycja Code otwarta od 01.12 (archiwum 12), nadal w kodzie.

---

## 4. Optymalizacja modeli i czasu

Zasada: Opus tylko tam, gdzie runner **pisze tekst dla czytelnika albo ocenia źródła**; wszystko „uruchom skrypt, porównaj liczby, commit" — Sonnet 5.5 lub Haiku.
Model to własność sesji → zmiana = `create_session` z nowym modelem + przepięcie triggera (delete+create), jak 21.08 ze Scoutem i Radarem.

| Runner | Dziś | Propozycja | Uzasadnienie |
|---|---|---|---|
| Scout | Opus 5, codz. | **Sonnet 5.5**, codz. | od 06.12 opisy pisze Piotr z panelu; Scout porównuje źródła i dopisuje JSON. Jeśli ma dalej pisać `opis` — Opus, ale wtedy 1 przebieg tygodniowo „opisy" + codzienny Sonnet „skan" |
| Radar | Opus 5, codz., szac. 928 USD | **Sonnet 5.5, pon/śr/pt** | 5-pozycyjny limit i baza 564 wpisów; grudzień: 113 wpisów, większość POMIJAMY; produkuje 41/97 otwartych zadań — mniej przebiegów = mniej szumu |
| Kontroler | Fable 5.1, pon | **zostaw** (Fable/Opus) | jedyny runner z sądem o całości; skrócić raport, nie model |
| Łowca | Fable 5, codz., szac. 1 641 USD | **Sonnet 5.5** | „Ty tylko uruchamiasz skrypty" (prompt); posty dealowe wg szablonu; największy koszt w systemie |
| Wycofania | Fable 5, pon | Sonnet 5.5 | skryptowy |
| Dane wt | Sonnet 5, wt | Sonnet 5.5 + **nowa sesja** | ctx 750k |
| Zdjęcia → R2 | Sonnet 5.5 ×2/dzień, ctx 772k | **Haiku ×1/dzień** (09:45) albo skasować | skrypt bez decyzji; 0 brakujących w 31.12 |
| Kolejka indeksacji | Sonnet 5.5 | Haiku | build + skrypt + commit |
| Weryfikacja ofert, Skrzynka ×3, Harmonogram | **sesja Code Opus 5.5 high** | osobna stała sesja „Obsługa konta" **Sonnet 5.5** (repo + `tylkoklocki-teksty` + konektory Gmail/Remote); Skrzynka 2×/dzień | 5 przebiegów dziennie na najdroższym modelu dla pracy skryptowej; sesja Code ma okno 400k i miesza runnery z pracą interaktywną |
| Kolejka GSC, Kontrola w przeglądarce | Opus 5.5 w Chrome | Sonnet 5.5 | klikanie po liście |
| Alerty, Przypomnienie | świeża sesja, domyślny | Haiku; Przypomnienie skasować | — |
| Smyk pt | Sonnet 5 | **skasować** (dubel Łowcy) | #3 w tabeli |

**Łączenie przebiegów**: (a) Zdjęcia 04:45 + 09:45 → jeden; (b) Przypomnienie → do Kontrolera; (c) Smyk pt → Łowca; (d) Skrzynka 3→2;
(e) Radar 7→3 dni. Daje to **~10 mniej odpaleń dziennie/tygodniowo** (z 12 dziennych zostaje 8) i rozładowuje poniedziałkowe okno 08:15–10:32.
**Rozsunięcie**: Weryfikacja 09:17 → 11:30 (po Łowcy i Kontrolerze; brak dwóch pushy `_ostatnie.json` w 47 minut).

---

## 5. Lista działań (wg wpływu)

| # | Zrobić | Kto |
|---|---|---|
| 1 | Skasować Routine „Smyk drugi odczyt pt 05:30" (Łowca robi Smyka w piątki od 20.09; ryzyko ~1 400 kredytów/piątek do 31.01) | Code (sesja z konektorem) |
| 2 | Reguła dla runnerów bez pushu: każdy przebieg zapisuje `materialy/<runner>/<data>.md` (Alerty, Zdjęcia, Kolejka GSC, Kontrola w przeglądarce) — bez pliku = nie było przebiegu; Kontroler to sprawdza | Code |
| 3 | Przenieść Weryfikację ofert, Skrzynkę (2×/dzień) i Harmonogram z sesji Code (Opus 5.5) do nowej stałej sesji Sonnet 5.5 | Code |
| 4 | Radar: nowa sesja Sonnet 5.5, cron pon/śr/pt; w prompcie zakaz prac poza `konkurencja_baza.json` (naprawy parserów i nowe strony → „Do zrobienia" dla Code) | Code |
| 5 | Scout: nowa sesja Sonnet 5.5 (jeśli opisy pisze Piotr) — decyzja, czy Scout ma jeszcze pisać `opis` | Marek (decyzja) → Code |
| 6 | Łowca: `wysylka: przy_zmianach` w `raporty_mail.json`, Piotr tylko w raporcie tygodniowym; prompt: „nigdy nie kończ pytaniem — zapisz Do zrobienia" (31.12 sesja BLOCKED) | Code |
| 7 | Kontroler: raport = 1 strona „Decyzje (≤5, z domyślną odpowiedzią)" + załącznik; lista „bez właściciela" tylko pozycje <30 dni, starsze automatycznie „→ przedawnione" z adnotacją | Code |
| 8 | Zamknąć 50 otwartych pozycji Code z DZIENNIKA jedną sesją porządkową (od 20.10), reszta → „przedawnione" | Code |
| 9 | Piotr: 23 otwarte pozycje (najstarsza Sanrio 06.10, minicykle GwP 14.10) — przejrzeć w panelu, zamknąć lub odrzucić | Piotr |
| 10 | Marek: 17 pozycji — w tym panel GSC (52 dni), MediaMarkt 3 martwe karty, Allegro w tabelach, zrzuty Empik/x-kom co poniedziałek | Marek |
| 11 | Liczba kredytów Firecrawla do raportu Kontrolera (dziś „ok (bez liczby)") + alarm <2 000; `budzet-firecrawla.mjs` ma czytać realny stan, nie datę | Code |
| 12 | Nowe sesje dla Zdjęcia → R2 (772k, jeden przebieg 09:45, Haiku) i Dane wt (750k) przed przekroczeniem 850k; przy okazji odświeżyć prompty (krok 6a, Ceneo, 40→20 kart) | Code |
| 13 | Ceny Ceneo z 27.10 (1 808): ukryć w tabelach hubów wiersze starsze niż 30 dni albo oznaczyć datą — reguła w komponencie tabeli, dane zostają (append-only) | Code |
| 14 | Skasować „Przypomnienie: zrzut Empiku i x-komu" (dubel Kontrolera); zrzuty jako jedna pozycja w „Decyzjach" Kontrolera | Code |
| 15 | Ujednolicić budżet Firecrawla w `scripts/README.md`, `NARZEDZIA.md`, RUNBOOK (15 029, odnowienie 23.) i sekcję „Modele" w `zadania-cykliczne.md` (Kontroler = Fable 5.1, sesja Code = Opus 5.5) | Code |
| 16 | `diagnoza.mjs --szybko` w promptach Scout/Radar/Weryfikacja przy najbliższym delete+create | Code |
| 17 | Smyk `--stare` tylko w trybie curl (nie Firecrawl) w `feedy-lego.py`/`smyk-odswiez.mjs` (pozycja z 01.12) | Code |
| 18 | Decyzja: Smyk przez tracker Adtraction (kamień 1) albo przyjąć, że Smyk to sklep bez prowizji i ograniczyć jego odczyt do curl | Marek |
| 19 | Kontrola linków w przeglądarce: zapis wyniku do `materialy/kontrola-przegladarkowa/wyniki-<data>.md` jako warunek przebiegu; model Sonnet | Cowork |
| 20 | `kontrola-rrp.mjs` i `ga4-raport.mjs` dopiąć do Kontrolera (raz w tygodniu) albo oznaczyć w `scripts/README.md` jako „na żądanie, bez właściciela" | Code |
