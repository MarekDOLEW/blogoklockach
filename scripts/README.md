# Skrypty — co jest do czego

Spis powstał 14.09.2026, przy porządkach po audycie. Audyt twierdził, że do
usunięcia jest **pięć martwych skryptów**. Sprawdzenie tego twierdzenia:
osiem skryptów nie ma ani jednego odwołania w repo ani w promptach runnerów,
ale **wszystkie osiem uruchomiłem i wszystkie działają**, dając sensowny wynik.
Żaden nie jest martwy — po prostu nigdzie nie były opisane i dlatego wyglądały
na porzucone. Stąd ten plik: tańszy niż kasowanie działających narzędzi
i odtwarzanie ich za miesiąc.

Kolumna „kto uruchamia" jest ważniejsza od opisu — mówi, czy coś chodzi samo,
czy czeka, aż ktoś je wywoła.

## Runnery cykliczne

| Skrypt | Kto uruchamia | Do czego |
|---|---|---|
| `feedy-lego.py` | Łowca, codziennie | Wyciąga z feedów sklepowych wyłącznie oferty LEGO (~4 MB zamiast ~630 MB); Allegro tylko z kategorii `LEGO > Zestawy` z filtrem części i akcesoriów, PK z kontrolą `OutOfStock` na karcie produktu (od 23.09.2026 — feed nie niesie dostępności, numery odrzucone w `_meta.planetaklockow_niedostepne`; od 29.09.2026 karta nierozstrzygnięta po trzech próbach też wypada — `_meta.planetaklockow_nierozstrzygniete_usuniete` — bo benefit wątpliwości trzy dni z rzędu wpuszczał martwe minima; od 28.10.2026 pamięć OutOfStock w `src/data/pk_oos.json`: numer po 3 kolejnych przebiegach OutOfStock sprawdzany już tylko raz w tygodniu, w dniu `nr % 7` — po zmianie feedu PK archiwum ~4 300 kart nie odpada po kategorii i było odpytywane codziennie od nowa; plik to pamięć robocza skryptu, wpis znika przy powrocie do sprzedaży, append-only go nie obejmuje); ceny ME z `<g:sale_price>`, gdy jest — `<g:price>` zostaje wtedy ceną regularną (od 02.10.2026; wcześniej promocje ME przez cały czas trwania pokazywały się jako cena wyższa od sklepowej), a ceny wątpliwe sprawdza na kartach `me-ceny-stron.mjs`; ME i PK z sitem spójności numer↔link (od 26.09.2026 — feedy miewają przesunięte wiersze z tytułem jednego produktu i linkiem/ceną innego; odrzucone pary w `_meta.<sklep>_niespojne`). Dodatkowo: **nadpisuje adresy kart w `redirects.json`** (ME, PK, Allegro) świeżymi z feedu — wpisów nie kasuje, przerywa gdyby liczba zmalała; uruchamia importery feedów TD oznaczonych `"odswiezanie": "codziennie"`, **zadania tygodniowe z mapy `ZADANIA_TYGODNIOWE`** (dziś: kontrola linków w poniedziałki, Smyk w piątki — wtorek robi Routine „Dane wt 05:30"). **Nie woła `historia-cen.mjs`** — od 02.10.2026 robi to Łowca na końcu przebiegu, bo stąd skrypt widział `oferty_feed.json` jeszcze bez dzisiejszych cen i spisywał wczorajsze zmiany. `--tylko`, `--tylko-td`, `--bez-td` |
| `lego-ostatnie.mjs` | **runner Wycofań** (poniedziałek, od 12.10.2026); Code na żądanie | **Dział „Ostatnie zestawy” lego.com/pl-pl przez Firecrawl** (~16 kredytów) → lista numerów i porównanie z `wycofania.json`: do potwierdzenia, do dopisania, „potwierdzone” spoza działu. Niczego nie zapisuje w repo. 10.10.2026: 343 produkty, 93 zestawy „przewidywane” w dziale, 27 brakujących |
| `me-kody.mjs` | Code na żądanie (gdy Media Expert ogłasza akcję z kodem) | **Kody rabatowe ME → `src/data/kody_rabatowe.json`.** Feed ME podaje cenę po kodzie, karta w sklepie – przed kodem; plik każe tabelom cen i promocjom pokazać kod przy takiej cenie (do daty końca). 3 kredyty Firecrawla. `--sucho` tylko wypisuje |
| `me-ceny-stron.mjs` | `feedy-lego.py` sam, zaraz po sparsowaniu feedu ME (a więc Łowca codziennie); ręcznie `--plik <wyciąg> [--sucho]` | **Kontrola cen Media Expertu na kartach produktów** — feed ME rozjeżdża się z kartą w obie strony (02.10.2026: 10440 feed 84,99 / karta 52,89; 71513 feed 219,99 / karta 146,36; 10300 feed 849,99 / karta 775), a karta jest tym, co czytelnik zapłaci. Sprawdza tylko wąski podzbiór ofert, bo karta to 1 kredyt Firecrawla przy budżecie 5 000/mies.: (a) cena z feedu różni się od zapisanej o więcej niż `--prog` (15%), (b) ME byłby najtańszy z przewagą powyżej `--przewaga` (10%); limit `--limit` (pełny 80, domyślny według daty z `budzet-firecrawla.mjs`: 80 do 30.11, od 01.12 40 — decyzja Marka 06.11.2026) obcina od najmniej ważnych. Cena z karty to `product:sale_price:amount`, a gdy go nie ma — `product:price:amount` (tak samo jak w feedzie; `original_price` NIE jest ceną regularną, powtarza `price`). Nigdy nie odpytuje linku trackingowego — adres karty bierze z parametru `url=`. Brak `FIRECRAWL_KEY` nie jest błędem: przepuszcza wyciąg bez zmian i pisze powód w `_meta.mediaexpert_karty` |
| `ceneo-feed.mjs` | Routine „Dane wt 05:30 — katalog LEGO.pl + ceny Ceneo i Smyk" (krok 6) | **Wszystkie feedy Tradedoublera z `feedy.json`** (Ceneo fid 256472; Lidl fid 259772 po akcepcie — `aktywny: true`): linki do `redirects.<sklep>`, ceny do feedu z datą per sklep, dla sklepów (nie Ceneo) także oferta w `sety.json`. `--sklep x`, `--sucho` |
| `kontrola-rrp.mjs` | sesja po każdym imporcie cen (nikt cyklicznie — Backfill skasowany 30.09.2026) | Bramka sanity: cena rynkowa poniżej 50% RRP oznacza błąd po którejś stronie. Od 16.09 „Test rynkowy" mówi też, czy oferta jest potwierdzona przez człowieka (`deale_potwierdzone.json`) i widoczna, czy ukryta przez sito `filtrujOferty`. Od 25.09 licznik „PUSTYCH, A ŹRÓDŁO ZNA CENĘ” (pusty wpis w `katalog.json`, cena znana z `rrp_potwierdzone`/`sety`/`ceny_baza`) liczy się do kodu wyjścia jak rozbieżność; `--napraw` uzupełnia i zachowuje wcięcie pliku. Od 16.11.2026 test rynkowy działa też **w drugą stronę**: najtańsza z co najmniej dwóch ofert powyżej 200% ceny katalogowej, liczona tylko dla bieżącej oferty (premiera z ostatnich 24 miesięcy albo rocznik katalogowy bez statusu „eol") — bez tej granicy zgłaszał 848 wycofanych zestawów z premią kolekcjonerską, z nią daje 7. Chodzi po feedzie, nie po katalog.json, i bierze RRP tą samą drogą co strona, więc łapie też numery spoza katalogu (powód: 40887 z ceną katalogową 81,99 zł przy 299 zł w Empiku). Trafienia mają trzy przyczyny — zaniżone RRP, upominek GWP odsprzedawany powyżej wyceny, podszywka — i tylko pierwsza jest błędem do poprawienia |
| `kliki-raport.mjs` | Kontroler, tygodniowo | Kliknięcia z Analytics Engine. **Domyślnie liczy tylko ludzi** (blob6) |
| `gsc-raport.mjs` | Kontroler | Widoczność w Search Console |
| `kolejka-indeksacji.mjs` | **Routine „Kolejka indeksacji 01:57”** (codziennie, od 15.10.2026); klika Cowork rano według `materialy/indeksacja/cowork-zadanie.md`; Code na żądanie | **Dzienna lista do 15 adresów do „Poproś o zindeksowanie” w GSC** (10 do 19.10.2026). Sprawdza stan w URL Inspection API w kolejności: listingi → artykuły i prezentowniki → serie → świeże deale → nowości → huby (więcej sklepów = wyżej); pomija zindeksowane, `noindex` w buildzie i zgłoszone w ciągu 14 dni — poza adresami, których Google nie odwiedził od dnia zgłoszenia (Cowork ich nie kliknął): te wracają następnego dnia, przed nowymi. **Od 31.12.2026 (decyzja Marka) najpierw „pilne”: huby zestawów z premierą w ciągu 14 dni (pole `premiera` w `sety.json`) i huby z ≥10 polskimi kliknięciami afiliacyjnymi w 7 dniach (Analytics Engine; bez `CF_*` tylko premiery) — sprawdzane przed resztą, do 6 miejsc dziennie, oznaczone „PILNE”.** Samo klikanie robi człowiek albo Cowork — API Google tego nie umie (Indexing API tylko dla ofert pracy i transmisji). Wymaga `npm run build` i `GSC_KEY_JSON_B64`; `--ile`, `--api` (budżet sprawdzeń, domyślnie 300 z 2 000 dziennie), `--sucho`. Wynik: `materialy/indeksacja/kolejka.md` i `historia.json`. Od 19.10.2026 w poniedziałek (albo `--dzialy`) pierwsze miejsca dostają huby działów z crawlem ≥ 14 dni, oznaczone „ODŚWIEŻENIE” — Cowork zgłasza je mimo „jest w Google” **Od 06.11.2026:** budżet API 800 (było 300), pamięć stanu per adres w `historia.json` → `stany` (adres z PASS nie jest sprawdzany przez 30 dni), w obrębie klasy najpierw adresy, które Google ostatnio widział z noindex albo których nie zna |
| `known-sets-sync.mjs` | człowiek albo sesja Code po ręcznym dopisaniu zestawów do `sety.json`; rozjazd wykrywa `diagnoza.mjs` (także `--szybko`) | Dociąga rejestr Scouta `known_sets.json` do stanu `sety.json`: dopisuje brakujące numery, przelicza `liczba_setow`, ustawia `data_aktualizacji`; niczego nie kasuje — numer obecny w rejestrze, a nieobecny w `sety.json`, tylko zgłasza (kod wyjścia 1). `--sucho` pokazuje różnice |
| `nowosci-do-panelu.mjs` | **Scout** (codziennie 5:00, przed commitem „Scout: nowości”; od 06.12.2026) | Dopisuje do `materialy/nowosci-do-opisania.json` (append-only) numery, które pojawiły się w `sety.json`, z dniem dopisania. Panel pokazuje z tego w zakładce Opisy listę „Nowości od Scouta — do opisania” dla Piotra (status liczy się z `karty_setow.json`). `--sucho` podgląd; `--inicjuj [dni]` jednorazowo odtwarza daty z historii git (zrobione 06.12, okno 30 dni) |
| `gsc-zestawy.mjs` | **zadanie 09:17 „Weryfikacja ofert”** (sesja Code, od 07.12.2026, krok 3b, z `--teksty`) | Search Console per strona `/zestaw/<nr>/` (28 dni; `--dni N`): wyświetlenia, kliknięcia, CTR, średnia pozycja, czy jest karta P07. Zapis: `materialy/statystyki/zestawy-gsc.json` (panel → Statystyki → „Strony zestawów w Google”, z CSV do pobrania) i kopia tygodniowa `materialy/statystyki/zestawy-gsc/<data>.json`. `--teksty` wypycha CSV do repo tylkoklocki-teksty: `listy/gsc-zestawy-28dni.csv` + kopia tygodniowa `listy/gsc-zestawy/<data>.csv` (prośba Piotra 07.12: porównanie stron z nowymi i starymi kartami). Wymaga `GSC_KEY_JSON_B64`, dla `--teksty` `GH_TEKSTY_TOKEN` |
| `prowizje-raport.mjs` | Kontroler | Prowizje zmierzone: Adtraction, Performers, Tradedoubler |
| `diagnoza.mjs` | Kontroler (pełna, KROK 0); Łowca, Wycofania i Dane wt (`--szybko`, krok 0). Scout, Radar i Routine ze świeżą sesją nie wołają jej wcale (stan promptów 30.09.2026) | Co widzi środowisko — zmienne, repo, dane, realne wywołania (od 14.09 także R2) |
| `harmonogram-z-konta.mjs` | sesja Code, Routine „LEGO pon 07:45 — Harmonogram z konta" (`trig_01LU2xZxWqyCmNYv7rPyik3x`, sesja Code od 30.09.2026; od 22.09 inna sesja Code, wcześniej Kontroler; rozumie `CRON_TZ=Europe/Warsaw`) | Przepisuje sekcję „Zrzut" w `materialy/zadania-cykliczne.md` i cały plik `materialy/routine-prompty.md` (prompty Routines LEGO, kopia z konta) z `list_triggers` |
| `wyslij-raport.py` | **Łowca, Scout, Radar, Wycofania** (od 14.09.2026, ostatni krok promptu); Kontroler (od 16.09 sekcja „Zadania bez właściciela", `--zadanie kontroler`); Routine „Przypomnienie: Empik" (`--zadanie przypomnienie`); pośrednio `podejrzany-rynek-mail.mjs` i `kontrola-linkow.mjs` | Mail z PDF do redakcji przez Resend (`RESEND_API_KEY`), adresy z `src/data/raporty_mail.json`. PDF przez Chromium, bez zależności. `--do` do testów, `--tylko-pdf` bez wysyłki. Pełny raport Kontrolera idzie do Marka przez `SendUserFile`, nie tym skryptem |

## Build i treść

| Skrypt | Kto uruchamia | Do czego |
|---|---|---|
| `generuj-obrazy.mjs` | **npm prebuild**, automatycznie | Tworzy `src/data/obrazy.json` — mapę numer → URL zdjęcia. Patrz uwaga niżej |
| `generuj-og.py` | sesja, po nowych tekstach | Obrazy OG dla artykułów i prezentowników |
| `generuj-logo.py` | człowiek na żądanie, gdy zmienia się logo | **Logo jako SVG na krzywych** (Rubik ExtraBold z `assets/fonts/`): `public/logo.svg`, `logo-biale.svg`, `favicon.svg` i źródła rastrów w `assets/logo/`. Wymaga `fonttools` i `uharfbuzz` z `requirements.txt`; zasady w `redakcja/system-wizualny.md` |
| `logo-rastry.mjs` | zaraz po `generuj-logo.py` | Rastry logo przez `sharp`: `public/og.png`, `apple-touch-icon.png`, `favicon.ico` (16+32 px), `assets/logo/logo-og-stopka.png` dla `generuj-og.py` |
| `remark-ceny.mjs` | Astro przy budowaniu | Tabela cen w treści artykułu. **Od 06.11.2026 sito ofert wspólne z hubami** (`src/lib/sito-ofert.js`: data per sklep, 14 dni / `wazne_do`, „podejrzany rynek”, LEGO wyprzedane/EOL, sklepy wyłączone, plakietka kodu) — 125 tabel w artykułach zgodnych 1:1 z hubami |
| `remark-karty-okazji.mjs` | build automatycznie (plugin markdownu, od 06.11.2026) | **Kafelki okazji w artykułach dealowych**: `<div class="karty-okazji" data-sklep="xkom" data-sety="…" data-o<nr>="zdanie redakcji">` → zdjęcie, cena sklepu (z plakietką kodu), rabat od ceny katalogowej, werdykt „najtaniej dziś / taniej w X / tyle samo w X”, przyciski; grupy według rabatu (>40%, 30–40, 20–30, mniejsze). Bez `data-sklep` — najtańsza oferta dziś; `data-bez-grup` — jedna siatka. Dane i sito te same co tabele cen (`remark-ceny.mjs`) |
| `rolka-deal.mjs` | Code na żądanie (Cowork zleca numer zestawu + hook) | **Rolka „Deal alert" 9:16 z jednego zestawu → MP4** (od 14.10.2026). Dane z `ceny_baza.json` + `oferty_feed.json` + `sety.json`, zdjęcie pudełka wycięte z białego tła (ffmpeg; model `hyperframes remove-background` tylko dla innych teł), podkład syntezowany albo z katalogu HeyGen (`HEYGEN_API_KEY`), efekty z biblioteki Pixabay, `npx hyperframes check` + render 1080×1920. Szablon: `materialy/rolki/szablon-deal/`, wyjście `materialy/rolki/wyjscie/<nr>/` (poza gitem). `--hook1/--hook2`, `--sklepy`, `--muzyka`, `--bez-renderu` |
| `remark-galeria.mjs` | Astro przy budowaniu | Slajder ze zdjęciami |
| `remark-nazwy-setow.mjs` | Astro przy budowaniu | Numery i nazwy zestawów — wyróżnione i linkowane |
| `sprawdz-kategorie.mjs` | **npm prebuild**, automatycznie | Waliduje pole `kategoria` we frontmatterze wszystkich tekstów: siedem kategorii z `src/data/kategorie_artykulow.json` + `Prezentownik` i `Deal`; build pada przy każdej innej wartości (decyzja Marka 15.09.2026) |
| `remark-linki-sklepow.mjs` | Astro przy budowaniu | Ręczne linki `/idz/…` w markdownie dostają `target="_blank"` + `rel` z `noopener` (decyzja 16.09.2026: sklepy w nowej karcie) |
| `remark-pod-lupa.mjs` | Astro przy budowaniu (pierwszy w kolejce pluginów) | Znaczniki tekstów „Zestawy pod lupą” (od 30.10.2026): `[tabela: ceny-setu, set N]` → znacznik tabeli cen dla `remark-ceny`, `[moduł ceny: cena-pod-lupa, set N]` znika (moduł renderuje layout z frontmattera, `src/lib/pod-lupa.js`), sekcja `## Do weryfikacji` do końca pliku nie trafia na stronę |

## Importery linków i cen — uruchamiane z plikiem na wejściu

Wszystkie biorą zrzut albo feed jako argument i dopisują do `redirects.json`
lub do ofert. Żaden nie chodzi sam.

| Skrypt | Sklep | Uwaga |
|---|---|---|
| `zrzut-import.mjs` | Code (załącznik od Marka) albo Łowca z notką; co tydzień po zrzucie | **Ceny ze zrzutu lokalną przeglądarką do feedu, sety.json i ceny_baza** — jeden skrypt dla Empiku i x-komu (`--sklep empik\|xkom`), reguły importu w jednym miejscu (gadżety, obce marki — `OBCE_MARKI`, numer 4–7 cyfr, konflikt numeru z nazwą, sanity 40% RRP, tylko zestawy z hubem, świeżość nadrzędna, `daty.<sklep>` z pliku; x-kom: `available: false` odpada). Zawsze najpierw `--sucho` |
| `empik-import.mjs`, `xkom-import.mjs` | jw. | Nakładki na `zrzut-import.mjs` (ustawiają `--sklep`) — polecenia w promptach i skillach zostają bez zmian |
| `zrzut-redirects.mjs` | Code / Łowca, po imporcie | Linki kart produktu ze zrzutu: Empik → deeplink Tradedoublera, x-kom → adres + kod SalesMasters. **Jedyny skrypt, który wolno kasować wpisy** (`--usun-martwe`, gałęzie `empik` i `xkom`) — patrz CLAUDE.md |
| `empik-redirects.mjs`, `xkom-redirects.mjs` | jw. | Nakładki na `zrzut-redirects.mjs` |
| `akcesoria.mjs` | moduł (`zrzut-redirects.mjs`, `zrzut-import.mjs`) | Wspólny filtr akcesoriów innych firm pod numerem zestawu (gabloty Blacked Brick, uchwyty Saures, instrukcje, LED, Playmobil, zamienniki) — po adresie karty i nazwie. Od 06.11.2026 (D3): taki produkt nie dostaje ceny ani linku, a `zrzut-redirects.mjs` usuwa przy każdym przebiegu stare linki do akcesoriów; samo czyszczenie bez zrzutu: `node scripts/zrzut-redirects.mjs --sklep empik --tylko-akcesoria` |
| `budzet-firecrawla.mjs` | moduł (`weryfikacja-ofert.mjs`, `me-ceny-stron.mjs`) | Domyślne limity kart Firecrawla według daty (06.11.2026): pełne do 30.11 (pula odnawia się 23.11, Black Friday), od 01.12 połowa |
| `me-redirects.mjs` | Media Expert | |
| `lego-redirects.mjs` | LEGO.com | Wejściem jest katalog z `firecrawl-legopl.mjs` |
| `smyk-ceny.mjs` | Smyk | Wczytanie katalogu ze zrzutu: `node scripts/smyk-ceny.mjs <plik.json>` (pierwsze wejście sklepu, adresy kart do `redirects.smyk`) |
| `smyk-odswiez.mjs` | Routine „Dane wt 05:30 — katalog LEGO.pl + ceny Ceneo i Smyk" (krok 6a); Routine „LEGO pt 05:30 — Smyk: drugi odczyt" (`trig_01SLg8WTqDmV7GW29RJKpgpG`, do 31.01.2027; wyłączony 01–07.12 i 14–31.12 na czas blokady bota, włączony 31.12 decyzją Marka przy puli 15 029 kredytów) | **Cotygodniowe odświeżenie cen wprost ze stron produktów** — Adtraction nie daje feedu (`feed: false`). Czyta adresy z `redirects.smyk`, zapisuje `oferty.smyk` + `daty.smyk`; wyprzedany zestaw traci cenę. Domyślnie curl (0 kredytów); **od 01.12.2026 (decyzja Marka) sam przełącza się na Firecrawl (`proxy: basic`, 1 kredyt/kartę, ~704 na przebieg), gdy curl dostaje większość blokad — w próbce 12 kart albo w trakcie przebiegu (kontrola co 48 kart, od 14.12)** — do 31.01.2027 (`DO_KIEDY_AUTO`, przedłużone 31.12.2026), przy zapasie ≥800 kredytów na koncie. `--firecrawl` wymusza, `--bez-firecrawl` zabrania, `--stare` domyka błędy, `--limit N --sucho` to próbka |
| `wczytaj-rrp.mjs` | — | Potwierdzone ceny katalogowe do `rrp_potwierdzone.json` |
| `lego-ceny.mjs` | LEGO.com | **Routine „Dane wt 05:30 — katalog LEGO.pl + ceny Ceneo i Smyk" (kroki 1–5)**. Wejściem jest katalog z `firecrawl-legopl.mjs`: cena LEGO.com do `oferty_feed` (klucz `lego` + `daty.lego`) i do `sety.json`, status `dostepny` + flaga `ekskluzyw` + `lego_pl_widziano` w `katalog.json`. Nic nie kasuje. Zawsze najpierw `--sucho` |
| `katalog-z-rebrickable.mjs` | sesja, gdy `--sucho` pokaże nowe numery spoza katalogu | Dopisuje do `katalog.json` zestawy wycenione w feedach, których katalog nie zna (Rebrickable CSV, nazwy EN, bez RRP). Append-only. Patrz RUNBOOK „Hub dla każdego zestawu" |

## Alerty cenowe „Obserwuj zestaw"

| Skrypt | Kto uruchamia | Do czego |
|---|---|---|
| `podejrzany-rynek-mail.mjs` | Łowca, codziennie po zapisie danych | Lista ofert ukrytych przez sito „podejrzany rynek" (< 50% potwierdzonego RRP bez wpisu w `deale_potwierdzone.json`) z linkami do sklepu i huba — mail do Marka przez `wyslij-raport.py --zadanie podejrzane`; pusta lista = brak maila. `--sucho` tylko wypisuje |
| `kontrola-linkow.mjs` | Łowca, co tydzień w poniedziałek (mapa `ZADANIA_TYGODNIOWE` w `feedy-lego.py`, `--ile 150`; od 21.09.2026 — wcześniej Kontroler, który teraz tylko czyta wynik) | Losowa próba linków z `redirects.json`: wyciąga z linku **adres docelowy sklepu** i sprawdza jego kod HTTP. **Nigdy nie odpytuje linku trackingowego** — to byłby sztucznie nabity klik w sieci afiliacyjnej. Raport **zawsze** do `materialy/kontrola-linkow-RRRR-MM-DD.md` (także przy zerze martwych); martwe karty (404/410) idą mailem (`--zadanie linki`); Allegro, Empik, Media Expert, LEGO.com i (od 19.10.2026) x-kom odrzucają ruch serwerowy i wchodzą do próby tylko po 5 linków kontrolnych, do kolumny „blokada sklepu", nie do „żywe". `--ile N`, `--sklep x`, `--sucho`. Tryb **`--blokujace [N]`** (domyślnie 20, `--sklepy a,b`) nie wysyła ŻADNEGO zapytania — losuje adresy sklepów nieweryfikowalnych z serwera (allegro, empik, mediaexpert, lego, xkom; Allegro od 20.10.2026 tylko spośród wpisów bez bieżącej oferty w feedzie — tam kryją się martwe linki) i nadpisuje `materialy/kontrola-przegladarkowa/lista.md` (stała ścieżka, data w nagłówku) do przejścia w przeglądarce (decyzja Marka 19.10.2026, wariant A); uruchamia Kontroler 20. dnia miesiąca o 07:49 (`trig_01EePabyXvKUkSkb4bjMoayw`), listę przechodzi o 11:45 zadanie z Maca Marka (`trig_01NRYdRPRMVTYZTGDf5C8iH6`) |
| `sprawdz-oferte.mjs` | człowiek na żądanie | `node scripts/sprawdz-oferte.mjs <nr> [<nr>…]` — dla jednego zestawu: każda oferta z ceną, datą odczytu, wiekiem w dniach, informacją czy przechodzi sito serwisu (czyli czy widać ją na stronie) i kodem HTTP karty produktu. Nie odpytuje trackingu. |
| `linki-cel.mjs` | (biblioteka) | Wyciąga adres docelowy sklepu z linku trackingowego; wspólne dla `kontrola-linkow.mjs` i `sprawdz-oferte.mjs`, żeby żaden z nich nie wszedł przypadkiem na tracker. Trzyma też `SKLEPY_BLOKUJACE` (allegro, empik, mediaexpert, lego, od 19.10.2026 także xkom) — steruje losowaniem próby tygodniowej, trybem `--blokujace` i tym, których sklepów `sprawdz-oferte.mjs` nie odpytuje z serwera; `SKLEPY_BEZ_WERYFIKACJI` to alias tego samego zbioru. |
| `historia-cen.mjs` | Łowca, codziennie — **krok PRZED COMMITEM w jego promptcie, po zapisaniu `oferty_feed.json`** (do 02.10.2026 wołał go `feedy-lego.py`, czyli przed naniesieniem cen; seria spóźniała się o dobę) | Dopisuje cenę **każdej pary (zestaw, sklep)** do `src/data/historia-cen/RRRR-MM.jsonl` — **tylko zmiany**, format JSON Lines; zniknięcie oferty jako `c: null`, z bezpiecznikiem na padnięty feed (sklep, który stracił ponad połowę ofert, nie generuje „zniknięć"). W `src/data`, bo runnery commitują ten katalog; buildowi nie ciąży, bo `.jsonl` nikt nie importuje. `--sucho` |
| `alerty-cen.mjs` | Routine „Alerty cen" codziennie 10:32 (po Łowcy; do 30.11.2026 o 09:30 — kolidowało z poniedziałkowym Kontrolerem) | Listuje zapisy z R2 (`_obserwuj/`), kasuje niepotwierdzone po 7 dniach, wysyła mail (Resend), gdy cena jest ≥20% poniżej katalogowej i niższa od ostatnio wysłanej. `--sucho` pokazuje, co by wysłał. Zapisy zakłada worker (`/obserwuj`) |

## Firecrawl — tylko tam, gdzie nas blokują

| Skrypt | Kto uruchamia | Do czego |
|---|---|---|
| `firecrawl.mjs` | (biblioteka: `firecrawl-legopl`, `opisy-legopl`, `lego-strony`); człowiek z konsoli do diagnostyki | Cienki klient API |
| `weryfikacja-ofert.mjs` | Routine „LEGO 09:17 — Weryfikacja ofert do slajderów” w sesji Code, codziennie po Łowcy (od 27.10.2026; `trig_01ApTmYLjumFycmtRJgUzXfa`) | **Karty produktów przed slajderami** (decyzja Marka 26.10.2026): Firecrawl, 1 kredyt na kartę; pełny limit 40, domyślny według daty z `budzet-firecrawla.mjs` (40 do 30.11, od 01.12 20 — decyzja Marka 06.11.2026; `--limit` wygrywa). Sprawdza oferty sklepów z cenami tygodniowymi (Empik, x-kom, Ceneo, LEGO.com, Smyk, Lidl, MediaMarkt), które są tańsze od najtańszej oferty z codziennego feedu (ME, Allegro, PK — tych nie sprawdza) i mają rabat ≥10%. Inna cena na karcie → poprawka w `sety.json`/`oferty_feed.json` (zapis Pythonem, żeby nie przestawić kolejności kluczy). Strona główna (slajder, „Dziś w dobrej cenie”) i slajder `/promocje-lego/` biorą ofertę takiego sklepu tylko z potwierdzeniem z dziś/wczoraj albo z aktywnego kodu (`src/lib/weryfikacja.js`). `--sucho` = lista kandydatów bez pobierania; `--zestawy 10967,43303` = ręczna kontrola wszystkich ofert sklepów tygodniowych wskazanych zestawów, bez progu rabatu i sita (od 06.11.2026). Wymaga `FIRECRAWL_KEY` | `src/data/weryfikacja_ofert.json` |
| `firecrawl-legopl.mjs` | Routine „Dane wt 05:30" (krok 1); sesja na żądanie | Zaciąg katalogu lego.com/pl-pl (lego.com oddaje nam 403) |
| `parser-legopl.mjs` | (biblioteka, woła go `firecrawl-legopl.mjs`) | Parser markdownu listingu — **5× tańszy** niż ekstrakcja modelem (1 kredyt wobec 5) |
| `lego-strony.mjs` | sesja na żądanie | Czy karta produktu na lego.pl jeszcze istnieje (zasada Marka 16.09.2026: link z huba po EOL zostaje, dopóki żyje karta) — `node scripts/lego-strony.mjs <nr>…` albo `--kandydaci N [--sucho]`; prowadzi `src/data/lego_strony_brak.json`. 1 kredyt na zestaw |
| `opisy-legopl.mjs` | sesja na żądanie | Opisy producenta z kart lego.pl (sekcje „Funkcje" i „Szczegóły produktu") jako materiał do researchu dla zestawów w sprzedaży bez opisu i bez karty — `materialy/opisy-lego/lego-pl/<nr>.md`, opcjonalnie PDF `<nr>.pdf` (`--pdf <katalog>`). 1 kredyt na kartę. Tekst LEGO nie jest treścią do publikacji |

## Zdjęcia w R2

| Skrypt | Kto uruchamia | Do czego |
|---|---|---|
| `warianty-obrazow.mjs` | Sesja po zmianie listy szerokości albo po wgraniu zdjęć do R2 poza `r2-obrazy.mjs`; pełny przebieg 8.10.2026 | Generuje (sharp) warianty WebP `w/<klucz>/<szerokość>.webp` w R2 dla oryginałów bez kompletu — worker oddaje je pod `?w=`. `--klucze a,b` wskazane klucze, `--limit N`, `--glowne` bez galerii. Zastąpił Cloudflare Image Transformations (limit 5 000/mies.). Wymaga `CF_R2_TOKEN` |
| `r2-s3.mjs` | biblioteka (import z `warianty-obrazow.mjs` i `r2-obrazy.mjs`) | Klient S3 dla kubełka R2 bez zależności (list/get/put, SigV4) — bez limitu 1 200 żądań/5 min, który ma REST API Cloudflare |
| `r2-obrazy.mjs` | Routine „Zdjęcia → R2" codziennie 04:45 i 09:45 (od 04.11.2026 stała sesja z repo), Łowca po pushu + sesja od razu po dopisaniu galerii do `galerie.json` | Wgrywa do R2 każde zdjęcie z danych, które nie ma jeszcze kopii (od 27.09.2026 wszystkie źródła, nie tylko Planeta Klocków, która odrzuca fetch z workera — decyzja Marka: wszystkie zdjęcia mają być u nas). Klucze także literowe i warianty (`ARENDELLE`, `4496-2`). Rejestrem wgranych jest sam kubełek (listowanie R2), więc bez zaległości przebieg trwa sekundy. Każdy plik przechodzi przez sharp (≤1200 px, JPEG q80) — `--optymalizuj` robi to samo z tym, co już leży w R2. `--limit N` = najwyżej N wgrań, `--sprawdz` = audyt HEAD produkcji (~15 min, widzi też martwe źródła), `--galerie` = tylko galerie. Wymaga `CF_R2_TOKEN`. Patrz RUNBOOK „Zdjęcia: Planeta Klocków odrzuca fetch z workera" |

Budżet: 1000 kredytów miesięcznie. Szczegóły w `NARZEDZIA.md`.

## Kontrola i listingi — uruchamiasz, gdy coś podejrzewasz

Te nie mają odwołań w dokumentach i właśnie dlatego wyglądały na martwe.
Wszystkie uruchomione i sprawdzone 14.09.2026. Liczb z wyników tu nie ma —
zmieniają się co przebieg, a ten plik ma być prawdziwy za miesiąc.

**Kto uruchamia:** człowiek (sesja) na żądanie — z jednym wyjątkiem:
`audyt-wycofan.mjs` (bez `--napraw`) woła też runner Wycofań po każdym przebiegu.

| Skrypt | Do czego | Zapisuje |
|---|---|---|
| `audyt-wycofan.mjs` | Porównuje trzy źródła prawdy o statusie EOL | stdout |
| `oferty-przeterminowane.mjs` | Usuwa z `sety.json` oferty starsze niż 14 dni (`--dni N`, `--sucho`); strona i tak ich nie pokazuje (`filtrujOferty`), ale dane nie mają udawać oferty | `src/data/sety.json` |
| `kontrola-ofert.mjs` | Oferty odrzucone przez odsiew — te same reguły co w serwisie | stdout |
| `ceny-powyzej-rrp.mjs` | Zestawy z najniższą ofertą powyżej ceny katalogowej; `--lego` rozdziela EOL od błędu statusu | stdout |
| `lista-do-indeksacji.mjs` | Adresy z autorską treścią do ręcznego zgłoszenia w GSC | stdout |
| `zestawy-bez-ceny.py` | W sprzedaży, z podstroną, bez znanej ceny katalogowej | `materialy/zestawy-bez-ceny.xlsx` |
| `karty-poza-kolejka.py` | Karty Piotra, które wypadają z kolejki redakcyjnej | `materialy/karty-poza-kolejka.xlsx` |
| `bez-opisu-od-najnowszych.py` | Zestawy bez opisu, od najnowszych; od 22.09.2026 zestawy bez RRP wchodzą z najniższą ceną z rynku i dopiskiem „bez RRP — cena z rynku" | `materialy/zestawy-bez-opisu.xlsx` |
| `noindex-do-opisania.py` | **Kolejka hubów z `noindex`** (ok. 8 350 pozycji), sortowana: najpierw zestawy z ≥3 sklepami (do indeksu wystarczy im własny opis), potem z ofertami, potem od najnowszych. Przy każdym: sklepy, długość opisu, karta Piotra, które z 4 warunków brakuje i **najkrótsza droga do indeksu**. Regułę bierze z `ocenaHubu()` (`src/lib/seo.js`) przez `ocena-hubow.mjs` — nie trzyma własnej kopii (od 12.10.2026). Wymaga `npm run build`. `--ile N` = podgląd w konsoli | `materialy/zestawy-noindex.xlsx` |
| `ocena-hubow.mjs` | Wynik `ocenaHubu()` dla każdego huba z `dist/zestaw` do JSON-a (vite + konfiguracja Astro); sprawdza zgodność z `noindex` w buildzie. Woła go `noindex-do-opisania.py`; człowiek/sesja na żądanie | `/tmp/ocena-hubow.json` |
| `kolejka-redakcyjna.py` | Kolejka redakcyjna; od 22.09.2026 liczy też zestawy bez RRP po najniższej cenie z rynku (dopisek „bez RRP — cena z rynku") | `materialy/kolejka-redakcyjna.xlsx` |
| `macierz-cen.py` | człowiek na żądanie (Marek 23.09.2026) | Macierz zestawy × sklepy: cena z datą w każdej komórce, zielony = pokazywana (sito 14 dni), żółty = przeterminowana, pusto = brak; arkusz „Źródła” mówi, skąd i jak często bierze się cena każdego sklepu i jaka jest afiliacja | `materialy/macierz-cen-sklepy.xlsx` |
| `import-karty.py` | Import kart zestawów z paczek Piotra (człowiek na żądanie; od 30.10.2026 także automat skrzynki dla załączników .md) | **DOCX albo Markdown** w jednym układzie („# LEGO <nr> <nazwa>”, „## Opis zestawu”, „## Metryka zestawu” jako tabela, „## FAQ” z pytaniami „###”); argumentem katalog, zip, .docx albo .md. Bramka RRP blokuje kartę przy rozjeździe z danymi serwisu; `--nadpisz` zastępuje istniejącą kartę, `--sucho` tylko raport (linie `karta/BLOKADA/uwaga` czyta `skrzynka-tekstow.py`) | `src/data/karty_setow.json` |
| `import-pod-lupa.mjs` | Code, gdy Cowork odda paczkę tekstów „Zestawy pod lupą” (format: `redakcja/wzorce/zestawy-pod-lupa.md`) | **Paczka Coworka → `src/pages/deale/`**: frontmatter briefu (url, set, progi, tytul_seo, hak, meta_description, alias_url…) na pola layoutu, H1 → `title`, hak → `opis`, data publikacji z dotychczasowego pliku pod tym adresem (URL zostaje), `zaktualizowano` = dziś, tagi z persony; sekcja „Do weryfikacji” odkładana do `materialy/zestawy-pod-lupa-weryfikacja-<data>.md`. `--sucho` tylko wypisuje | pliki w `src/pages/deale/`, notatki w `materialy/` |
| `import-artykul.py` | człowiek przy materiale Piotra | **DOCX → markdown z niczym zgubionym**: akapity, nagłówki, tabele w ich miejscu oraz **obrazy osadzone** zapisane do `materialy/obrazy-artykulow/<slug>/` ze znacznikiem `<!-- OBRAZ n -->` w treści. Nie pisze frontmattera ani slajderów — to decyzje redakcyjne. `--slug`, `--wyjscie`, `--sucho` |
| `import-artykul-md.py` | człowiek przy materiale Piotra (od 20.10.2026 teksty przychodzą jako .md) | **Markdown Piotra → artykuł serwisu**: `# Tytuł` i blok `[DANE DLA SERWISU]` → frontmatter (opis, seo_tytul, kategoria, zestawy + okładka z pierwszego, faq, `Ważne do` → wazne_do, `Cykl` → cykl/czesc/czesci); kilka plików naraz (`--do-repo`) linkuje części cyklu między sobą; `[ZDJĘCIE: …]` + `NNNN_zdjecie_K.jpg` → `public/zdjecia/artykuly/<slug>/K.webp`; znaczniki `[TABELA CENOWA]`, `[TABELA CENOWA 42215, 42216]` (zbiorcza), linki do huba i serii; obrazy `obrazy/…` jak przy DOCX. Format: `redakcja/przekazywanie-tekstow.md` | wynik na stdout / `--wyjscie` |
| `skrzynka-tekstow.py` | zadanie „Skrzynka tekstów Piotra” w sesji Code (codziennie 9:52, 14:52 i 21:52 — poranny przebieg do 15.12.2026 o 8:52; od 24.10.2026) | **Teksty Piotra z maila prosto na stronę, bez przeglądu**: `wyciagnij <msgId> <kat>` rozpakowuje załączniki `.md`, zdjęcia i ZIP-y (płasko, bez folderów) z wyniku Gmail `get_message` (RAW), `publikuj <kat>` importuje artykuły .md (`import-artykul-md.py`) oraz opisy zestawów P07 .md (plik z nagłówkiem „## Metryka zestawu” → `import-karty.py --nadpisz`, link `/zestaw/<nr>/`; od 30.10.2026), buduje, commituje i pushuje na main — przy błędzie importu albo buildu nic nie publikuje; `powiadom <wynik.json>` wysyła same linki (albo listę problemów) do odbiorców `teksty` z `raporty_mail.json`. Rejestr numer tekstu → adres: `redakcja/skrzynka.json` (poprawka o tym samym numerze zastępuje tekst). Instrukcja dla Piotra: `redakcja/skrzynka-instrukcja.md` | artykuł w `src/pages/artykuly/`, commit na main, mail |
| `panel-wplywy.mjs` | zadanie „Skrzynka tekstów Piotra” (9:52, 14:52 i 21:52), obok maili, od 01.11.2026 | **Pliki wgrane w panelu** (`panel.tylkoklocki.pl` → Wgraj, R2 `_panel/wplywy/<id>/`): `lista` (wgrania bez wyniku), `pobierz <id> <kat>` (zip rozpakowany przez `skrzynka-tekstow.py rozpakuj`, `.docx/.doc/.pdf` do `<kat>/_inne/`), `wynik <id> <wynik.json>` albo `--do-opracowania` — stan wraca do panelu. Publikacja tą samą ścieżką co maile (`skrzynka-tekstow.py publikuj` + `powiadom`). Wymaga `CF_ACCOUNT_ID`, `CF_R2_TOKEN` | stan w R2 (`wynik.json`) |
| `github-teksty.py` | zadanie „Skrzynka tekstów Piotra” (9:52, 14:52 i 21:52), obok maili i panelu, od 02.11.2026 | **Pliki z repo `MarekDOLEW/tylkoklocki-teksty`** (`do-publikacji/`, główna gałąź): `lista` (świeży płytki klon, pliki .md/.zip/.docx czekające), `pobierz <kat>` (zip rozpakowany przez `skrzynka-tekstow.py rozpakuj`, .docx do `_inne_`), `wynik <wynik.json>` (status ok → `opublikowane/` z linkiem na górze, artykuły z kopią wersji ze strony `…__wersja-ze-strony.md`; inny status → `do-poprawki/` z plikiem uwag; commit+push do repo tekstów). Publikacja tą samą ścieżką co maile. Wymaga **GH_TEKSTY_TOKEN** (fine-grained PAT, Contents RW tylko do tego repo) — bez niego `lista` zwraca `{"blad": …}` i kanał śpi | repo `tylkoklocki-teksty` |
| `lista-brakow-opisow.mjs` | człowiek/sesja na żądanie (prośba Claude’a Piotra: świeża lista co ~5 paczek) | CSV zestawów bez karty P07: priorytet 1 = bieżący rocznik, 2 = starsze ze statusem „dostepny” albo ofertą w sklepie pierwszej ręki (bez Allegro/Ceneo); EOL bez oferty pomijane. Układ jak lista z 31.08.2026, na której pracuje Piotr | stdout (CSV) |
| `panel-statystyki.mjs` | zadanie „Weryfikacja ofert do slajderów” (codziennie 09:17, sesja Code), od 01.11.2026 | **Dzienny zrzut statystyk dla panelu**: `gsc-raport.mjs` (7 i 28 dni: kliknięcia, wyświetlenia, frazy, strony) i `kliki-raport.mjs` (kliknięcia ludzi w `/idz/` per sklep i zestaw). Błąd jednego źródła zapisuje `blad`, drugiego nie blokuje. Wymaga `GSC_KEY_JSON_B64`, `CF_ACCOUNT_ID`, `CF_API_TOKEN` | `materialy/statystyki/RRRR-MM-DD.json` |

Uwaga do plików `.xlsx`: po każdym uruchomieniu git pokazuje je jako zmienione,
nawet gdy dane są identyczne — zip zapisuje czas. Zanim zacommitujesz, porównaj
`xl/worksheets/sheet1.xml` po rozpakowaniu; sam `docProps/core.xml` to szum.

## Raporty analityczne

Uruchamia człowiek na żądanie — żaden prompt runnera ich nie woła (stan 22.09.2026).

| Skrypt | Stan na 14.09.2026 |
|---|---|
| `ga4-raport.mjs` | **działa** — usługa `properties/550318964` |
| `gtm-raport.mjs` | działa, ale **konto serwisowe nie widzi żadnego kontenera GTM** — do nadania dostępu w GTM → Administracja → Zarządzanie dostępem |

## Skille

| Skrypt | Kto uruchamia | Do czego |
|---|---|---|
| `eksport-skilli.mjs` | `npm prebuild` (sprawdzenie składni) i sesja po zmianie w `redakcja/` | `redakcja/` → `.claude/skills/`. Code czyta od razu |
| `spakuj-skille.mjs` | sesja po każdej zmianie skilla | `.claude/skills/` → `skille/*.skill` do wgrania na claude.ai (wgrywa człowiek) |

**Nie edytuj wygenerowanych skilli.** Poprawka przepada przy najbliższym
eksporcie — zdarzyło się to 09.09 i wyszło dopiero 14.09.

## Pozostałe

| Skrypt | Kto uruchamia | Do czego |
|---|---|---|
| `swiezosc-tekstow.mjs` | **Kontroler co poniedziałek** (od 19.10.2026); człowiek na żądanie | Czy teksty nie rozjechały się z danymi. Trzy ustalenia: **sprzeczność** (numer z plakietką „przeciek" ma już potwierdzoną polską cenę albo stoi w listingu lego.com — czyli tekst mówi nieprawdę) i **przestarzałe** (`zaktualizowano` starsze niż wpis albo rozstrzygnięcie w `przecieki.json` dla numeru, który tekst wymienia). Powód: 19.10.2026 `/zapowiedzi-lego-2027/` siedem tygodni twierdziła, że LEGO niczego na 2027 nie potwierdziło, mając w danych cztery zestawy z ceną. Cen z `rrp_potwierdzone.json` skrypt celowo nie liczy jako starzenia — standard zabrania kwot w treści, a sierpniowy zrzut katalogu zapalał każdy starszy tekst. Trzecie ustalenie to **daty premier** (ten sam zestaw ma w dwóch naszych tekstach dwie różne daty wejścia do sprzedaży; zbierane z `opis` i person w `sety.json`, kart w `karty_setow.json` i tekstów .md o jednym zestawie — dopisane 02.11.2026, bo hub 11390 mówił jednocześnie „Premiera 1 listopada” w `opis` i „trafi do sprzedaży 4 listopada” w tytule artykułu, a `opis` idzie do JSON-LD). Daty zapowiedzi, przedsprzedaży i wczesnego dostępu dla Insiders są rozpoznawane i wyłączone z porównania; porównania z polem `premiera` skrypt celowo NIE robi — na pełnych danych daje 46 rozjazdów z kartami i nikt nie rozstrzygnął, co znaczy data w karcie. `--kod` kończy się jedynką przy sprzeczności (do CI) |
| `archiwum-dziennika.mjs` | **Kontroler co poniedziałek** (od 14.09.2026); sesja może odpalić ręcznie w każdej chwili | Wpisy starsze niż 14 dni z `DZIENNIK.md` do archiwum miesięcznego |
| `md-na-pdf.py` | człowiek na żądanie | Markdown → HTML do wydruku; PDF robi headless Chromium (użycie na końcu pliku) |
| `json-kolejnosc.mjs` | (biblioteka) — importują ją `lego-ceny`, `ceneo-feed`, `empik-import`, `smyk-odswiez`, `katalog-z-rebrickable`, `oferty-przeterminowane`, `porzadek-ofert` | Zapis `sety.json` i `oferty_feed.json` z JS z zachowaniem kolejności kluczy i wcięcia pliku (`JSON.stringify` sortuje klucze numeryczne i przepisywał 37 tys. linii). Każdy nowy skrypt piszący te pliki z JS ma jej używać |
| `porzadek-ofert.mjs` | Łowca przed commitem (od 22.09.2026); `--sucho` pokazuje, ile wpisów wymaga zmiany | Stała kolejność ofert w `sety.json`: alfabetycznie po sklepie (decyzja Marka 16.09.2026 — sortowanie po cenie dawało 76 tys. linii diffu dziennie; strona sortuje po cenie sama) |

---

## Uwaga: `src/data/obrazy.json` zostaje w gicie

Audyt proponował wrzucić go do `.gitignore`, bo powstaje w `prebuild`. **Nie
robimy tego**, dopóki nie wiadomo, jaką komendą buduje Cloudflare.

Powód: `src/worker.js` importuje ten plik **statycznie** (`import obrazy from
'./data/obrazy.json'`), a `wrangler.jsonc` nie ma własnej komendy build. Skoro
`dist/` jest ignorowane, a worker serwuje z niego assety, deploy musi coś
budować — ale `prebuild` odpala się tylko przy `npm run build`. Gdyby w panelu
Cloudflare stało `astro build`, plik by nie powstał i **cały `/img/` przestałby
działać**.

Koszt trzymania go w gicie jest zresztą znikomy: 1,1 MB i **cztery commity
w całej historii**. Ryzyko jest asymetryczne, więc zostaje.

## Błędne zdjęcie zestawu: korekta w `zdjecia.json` *(od 06.11.2026)*

Feed sklepu potrafi przypiąć do numeru zdjęcie innego produktu (10001 Metroliner
dostawał z Planety Klocków grę planszową DOT10001 „Monkey Palace”, 60086 — puzzle
62278). Poprawka w feedzie nie przetrwa, bo Łowca odnawia go co przebieg. Zamiast
tego wpis w `src/data/zdjecia.json` z polem `"pierwszenstwo": true` (i `korekta`
z powodem) — wygrywa ze wszystkimi źródłami w `generuj-obrazy.mjs` i
`src/lib/media.js`. Worker czyta R2 przed źródłem, więc po zmianie trzeba
nadpisać kopię: `node scripts/r2-obrazy.mjs --klucze <nr>` (wgrywa oryginał
i warianty WebP).

Automatyczne odrzucanie po numerze w nazwie pliku Planety się nie sprawdza: z
czterech hubów, w których numer w nazwie pliku różnił się od numeru zestawu, dwa
miały dobre zdjęcie z literówką w nazwie (30690 „LEGO-30665-…-pisanek”, 76285
„LEGO-76286-…-Maska-Spider-Mana”). Kandydatów wskazuje heurystyka, rozstrzyga oko.

| `zdjecia-modeli.mjs` | Człowiek na żądanie (albo Łowca po dopisaniu zestawów). Sprawdza w Rebrickable zdjęcia ZŁOŻONYCH modeli dla zestawów z `sety.json` i dopisuje je do `src/data/zdjecia_modeli.json` (append-only). `generuj-obrazy.mjs` dokłada z nich klucz `<nr>M` do `obrazy.json`, worker serwuje `/img/<nr>M.jpg`; karty „Nasze propozycje” na stronach serii pokazują model zamiast pudełka. |
| `galerie-planeta.mjs` | Człowiek na żądanie (sesja). Dla zestawów z kartą redakcyjną bez wpisu w `galerie.json` szuka strony produktu w planetaklockow.pl, bierze do 8 zdjęć TEGO zestawu (bez głównego z `obrazy.json`, bez plików < 30 KB) i dopisuje je do `src/data/galerie.json` (append-only). Po przebiegu wgrać do R2: `node scripts/r2-obrazy.mjs --galerie` (Planeta odrzuca pobrania z workera). Hub pokazuje je w taśmie hero z miniaturami. |
