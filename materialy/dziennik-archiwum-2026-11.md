# Dziennik — archiwum 2026-11

Wpisy przeniesione z `DZIENNIK.md` po przekroczeniu progu wieku.
Treść jest niezmieniona. Bieżące wpisy i ustalenia trwałe: `DZIENNIK.md`.

## 2026-11-01 14:55 · CODE · Skrzynka (mail): 0035 opublikowany, 0034 za duży dla automatu

**0035 „Listopadowe premiery LEGO” na stronie: https://tylkoklocki.pl/artykuly/listopadowe-premiery-lego-sagrada-familia-upominek-do-weneckiej/ (`3668728`, adres poprawiony w `20a551d` przed wysłaniem linków — slugify robiło z „Família” „fam-lia”; teraz zdejmuje wszystkie znaki diakrytyczne).** 0034 „Historia płyt drogowych LEGO” (md + 13 zdjęć) — mail ma 10,6 MB, konektor Gmail go nie przenosi (zrywa połączenie), IMAP z kontenera zablokowany; mail ma etykietę „do-poprawy”, Piotr i Marek dostali prośbę o wgranie przez panel (Wgraj, do 25 MB na plik) albo ponowną wysyłkę z mniejszymi zdjęciami.
**Dla drugiej strony:** limit ~9 MB na mail dopisany do `redakcja/skrzynka-instrukcja.md` i do promptu automatu skrzynki (sprawdza `sizeEstimate` przed RAW).

## 2026-11-01 · CODE · Panel panel.tylkoklocki.pl — wersja 1 w repo, czeka na Access

**Panel wewnętrzny dla Marka i Piotra jest w `panel/`: zakładki Dziś, Runnery, Opisy, Social, Wgraj, Dziennik (Artykuły, Statystyki, Afiliacje, Ceny — w drugim kroku).** Decyzje Marka: osobna subdomena, logowanie Cloudflare Access, Piotr widzi wszystko, pliki z panelu publikują się od razu, bez przychodów na razie. Osobny worker (`panel/wrangler.jsonc`) — serwisu i `src/worker.js` nie dotyka. Bez `ACCESS_TEAM`/`ACCESS_AUD` panel odpowiada 503 każdemu.
- Wgrane pliki → R2 `_panel/wplywy/` → automat „Skrzynka tekstów Piotra” (prompt rozszerzony 01.11 o `scripts/panel-wplywy.mjs`) → ta sama publikacja co z maila; `.docx/.pdf` czekają na sesję Code.
- Nowy rejestr social: `materialy/social/rejestr.json` (5 publikacji od 15.10); skill `klocki-social` każe dopisywać każdą publikację — **paczkę skilla trzeba wgrać ponownie na claude.ai** (`node scripts/spakuj-skille.mjs`), żeby Cowork też dopisywał.
- Social po terminie: karuzela z 15.10 (przypomnienie poszło 29.10, archiwizacja niepotwierdzona); post i rolka Grogu z kodem black-weeks2 — kod ważny do 01.11, do zdjęcia od 02.11 (przypomnienie stoi na 09.11).
**Dla drugiej strony:** Marek — 4 kroki w panelu Cloudflare z `panel/README.md` (Zero Trust Free, aplikacja Access dla panel.tylkoklocki.pl, worker `tylkoklocki-panel` z repo, potem nazwa zespołu + AUD do sesji Code).

## 2026-11-01 10:20 · DANE WT · Do zrobienia

**Feed Ceneo (Tradedoubler, fid 256472) odpowiada `PF_392 „Requester is not connected to Feed"` — ten sam wzorzec, co Lidl przed akceptem 17–18.09.2026 (RUNBOOK, „Lidl przez Tradedoubler").**
**Mamy?** — częściowo: feed działał jeszcze 27.10.2026 (`feedy.json.ceneo.ostatnie_pobranie`), dziś dwa niezależne wywołania (pełny przebieg i `--sklep ceneo` osobno) zwróciły ten sam błąd 400.
**Zrobić:** — zgłosić w panelu Tradedoublera / do wsparcia TD, że program Ceneo CPS (385881, konto a=3494691) nie jest podłączony do feedu 256472; po potwierdzeniu podpięcia samo się naprawi, kodu nic nie trzeba zmieniać.
**Kto:** — Marek (konto Tradedoubler)
↻ 2026-11-03: nadal aktualne — trzeci przebieg rzędu (01.11, dwa wywołania tego dnia, i teraz 03.11) z tym samym błędem PF_392, nic się nie zmieniło.
→ zamknięte 2026-11-03 (mail Tradedoublera do Marka, wklejony w czacie): przyczyna nie jest usterką podpięcia jak przy Lidlu — **program Ceneo CPS 385881 został trwale zakończony przez Tradedoublera**. Zaległe prowizje mają być wypłacone, nowych nie będzie. `feedy.json.ceneo.aktywny` ustawiony na `false` (Dane wt od teraz pomija ten feed), status w `afiliacje_rejestr.json` zmieniony na „zakonczony", dane w `redirects.json`/`oferty_feed.json` zostają jako ostatni znany stan (append-only). Nowy wpis niżej: decyzja o linku w `worker.js` i wierszu Ceneo w tabelach cen.

## 2026-11-01 · CODE · Karty P07, paczki 26–28: wgrana tylko 28

**Paczka 28 wgrana: 25 nowych kart (21245–76961), rejestr ma teraz 1749 kart, wszystkie 25 hubów indeksowalnych.** Paczki 26 i 27 (50 zestawów, m.in. 10312, 10314, 71037–71039, 76995) **pominięte**: każdy z tych zestawów miał już pełną kartę (2–4 akapity, 5–6 FAQ, hub w indeksie). Nowe teksty to inne, krótsze wersje (ok. 600–1400 zn. wobec 760–1970 zn. obecnych), więc ich nie nadpisywaliśmy.
**Dla drugiej strony:** lista „noindex”, z której Piotr wybiera zestawy, jest nieaktualna — przed kolejną paczką warto dać mu świeżą listę zestawów bez karty. Gdyby nowe wersje 26–27 miały jednak zastąpić stare, wystarczy `import-karty.py <zip> --nadpisz --krotkie` (decyzja Marka).

## 2026-11-08 · Code · Maile do Piotra wysłane; Performers czeka

Wysłane do Piotra: odpowiedź o teście 404 i nowościach oraz lista poprawek w kartach/FAQ po audycie (stary szkic z autolinkami Gmaila usunięty). Mail do Performers (termin zatwierdzania 11 konwersji pending od 03.09, 2/3 kliknięć) — decyzja Marka 08.11: czekamy, nie wysyłamy.

## 2026-11-08 · Code · Piotr: korekta testu z 404

Claude Piotra zgłosił, że test z 06.11 nie działa — każdy `/zestaw/<nr>/` się otwiera (huby bez treści mają noindex). Prawda: hub powstaje dla każdego numeru z katalogu; ostrzeżenie „BRAK HUBA” w `import-karty.py` było nieaktualne — poprawione (ostrzega tylko o numerze spoza katalogu i sety.json). Nowa zasada: Piotr opisuje tylko zestawy z naszych list (01.11: 444, partie 38–55), reszty rejestru (~6900) nie. Odpowiedź do Piotra — szkic w Gmailu, do wysłania przez Marka. `redakcja/skrzynka-instrukcja.md` poprawione.

## 2026-11-07 14:55 · Skrzynka tekstów Piotra (GitHub)

- 3 pliki + 7 zdjęć; opublikowane (commit `95c20af1`), linki wysłane, źródła w `opublikowane/`.
- 0039 i 0040 — nowe wersje już opublikowanych premier (te same adresy): https://tylkoklocki.pl/artykuly/lego-botanicals-na-poczatek-2027-roku-piwonie-storczyk-galazki-wisni/ , https://tylkoklocki.pl/artykuly/lego-na-swieto-wiosny-2027-80123-spring-festival-voyage-i-80122/
- Recenzje_018 77256 Wehikuł czasu — https://tylkoklocki.pl/artykuly/lego-77256-wehikul-czasu-z-powrotu-do-przyszlosci-recenzja/

## 2026-11-07 · Code · Media Expert: zakup testowy przypisany; 11 konwersji pending od IX

Zakup testowy Marka 11505 (06.11 12:03, 233,42 zł) jest w Performers jako konwersja pending (4,67 zł, aff_sub `Partner_ID` — kupione przed `65b65789`). `getStats` liczy tylko zatwierdzone; `getConversions` pokazuje od 03.09 **11 konwersji pending: 14 410,90 zł sprzedaży, 276,24 zł prowizji** (16.10: 9 998 zł → 199,96 zł). Wniosek audytu „ME 0 konwersji” odwołany. `scripts/prowizje-raport.mjs` dostał `konwersje_wg_statusu`; rejestr afiliacji i audyt poprawione. Sprawdzenie 09.11 niepotrzebne.

## 2026-11-06 · Code · Piotr: bez kart dla zestawów bez huba

Decyzja Marka: Piotr nie opisuje zestawów bez strony `/zestaw/<nr>/`. Mail do Piotra wysłany 06.11 (test: strona otwiera się / 404; priorytet z listy opisów z 01.11). Reguła dopisana w `redakcja/skrzynka-instrukcja.md`. Osobno w Gmailu czeka szkic „kilka poprawek w kartach i FAQ (audyt 6.11)” — do wysłania przez Marka.

## 2026-11-06 14:55 · Skrzynka tekstów Piotra (GitHub) — 89 kart P07

- Paczka 94 kart w `tylkoklocki-teksty`. 4 zablokowane — importer nie rozpoznaje numeru (6614229-2, LANDDUCK, MCPIG, PONDDUCK) i przy zasadzie „wszystko albo nic” wstrzymywały całość; odłożone do `do-poprawki/` z plikiem uwag (to zestawy bez huba). Opublikowane **89 kart** (commit `4a9e6400`), powiadomienie wysłane, źródła w `opublikowane/` (`9267e1e`).
- 58 z 89 kart to zestawy **bez huba** `/zestaw/` (gratisy, polybagi z gazet, nagrody, BAM, L000…) — karty są w danych, ale nie są widoczne na stronie. Do decyzji: czy dla takich numerów robić huby, czy prosić Piotra, żeby ich nie opisywał.

## 2026-11-06 · Code · Kafelki okazji zamiast listy (BW tyg. 3)

Marek o tekście Black Weeks tyg. 3: „nie da się czytać… pokazać w boxach ze zdjęciami, w 3–4 kategoriach rabatów”. Nowy plugin `scripts/remark-karty-okazji.mjs` + style `.ko-*` w `global.css`: kafelki jak w sklepie (zdjęcie, cena, rabat, kod, werdykt „gdzie najtaniej dziś”, przycisk), grupy według rabatu, wszystko liczone przy buildzie z tych samych danych co tabele. Tekst BW3 przepisany: jedna linijka wstępu, kafelki 5 zestawów z kodem, kafelki 8 zestawów, które wypadły z akcji (gdzie dziś najtaniej). Wzorzec dla kolejnych tekstów dealowych (BW tydzień 4, Black Friday).

## 2026-11-06 · Code · Tabele w artykułach = huby; 4 ceny x-kom

- Marek: „tabele w artykułach powinny brać te same rzeczy i tak samo często co huby”. Nowy `src/lib/sito-ofert.js` (bez importu danych) — jedno źródło reguł dla `src/lib/oferty.js` i `scripts/remark-ceny.mjs`: data per sklep, 14 dni / `wazne_do`, podejrzany rynek, LEGO wyprzedane i EOL (z nadpisaniem przez listing), sklepy wyłączone, plakietka kodu; wiersz LEGO.com po EOL z linkiem do karty jak na hubie. Kontrola na buildzie: 125 tabel w artykułach, 125 zgodnych z hubem (sklepy i ceny). Częstotliwość: obie tabele powstają przy każdym buildzie (po każdym pushu runnera).
- Ceny x-kom sprawdzone na kartach (`weryfikacja-ofert.mjs --zestawy`, nowa opcja): 10967 46,90, 43285 74,90, 76336 74,90, 43303 46,90 zł (były 19,99/49,99 ze zrzutu 03.11); przy okazji 10967 Empik 28,00, 43285 Empik 71,99 i MediaMarkt 82,15 zł.

## 2026-11-06 · Code · Audyt: punkty 5, 7, 8

- **5 Black Weeks** (`1854a9d3`): tyg. 1–2 z `wazne_do` (baner „Akcja zakończona”), tyg. 3 z „Aktualizacją 6 listopada” — kod black-weeks3 nie obejmuje już 8 z 13 zestawów (76454 809,90 zł bez kodu; 42175 niedostępny); `kody_rabatowe.json` zawęża `zestawy` do 5 działających. Huby bez linków do zakończonych akcji: 50 → 0 (`src/lib/artykuly-setow.js`). Otwarte: tabele w artykułach (`remark-ceny.mjs`) nie mają sita `podejrzanyRynek`/14 dni; ceny x-kom 10967, 43285, 76336, 43303 nieaktualne do zrzutu 09.11.
- **7 Boty** (`addc8e57`, `materialy/audyt-2026-11-06/boty-klikniecia.md`): spadek ludzi = wypadnięcie piku 26–27.10; fala 05.11 (13 301, 89 krajów) nie przeszła do sieci; reguły filtra bez zmian; propozycja łatki diagnostycznej workera czeka na zgodę Marka.
- **8 Fakty i zdjęcia:** 145 RRP z kart P07 w `rrp_potwierdzone.json` (994 → 1139), 6 RRP wyrównanych (10338, 31147, 43269, 75328, 76326, 76327), 15 liczb elementów w katalogu wg Bricksetu, 8 × Super Mario premiera 2027-01, 72168 = 1083 el., 18+; zdjęcia 10001 i 60086 z Rebrickable (`pierwszenstwo` w `zdjecia.json`); JSON-LD i metryka karty biorą elementy i RRP z danych huba (tekst karty bez zmian).
- **Dla Piotra (karty i teksty nietknięte):** elementy w tekście kart — 40686 261 → 262, 42643 102 → 110, 43242 2228 → 2208, 41758 230 → 231, 77259 216 → 215; 72168 w metryce 1183 → 1083; RRP w kartach/FAQ — 10338 399,99 → 379,99, 75328 309,99 → 299,99, 43269 619,99 → 599,99, 76326 i 76327 269,99 → 249,99, 31147 84,99 → 81,99; polybagi 30715, 30722, 30723, 30724, 30728, 30735 w FAQ 16,49 → 16,99 zł; artykuł `lego-pokemon-premiera` tabela 72168 „1183 | 0,47 zł” → „1083 | 0,52 zł”. Prezentownik „Święta dla dzieci” poleca 72168 (18+) dla 10–12 lat — decyzja redakcyjna.

## 2026-11-06 · Code · D12: zakończone deale z noindex

GSC 06.11: cała sekcja `/deale/` „wykryta – niezindeksowana”. Decyzja Marka: zakończone deale noindex i poza mapą. `src/lib/deal-zakonczony.js`: zakończony = po `wazne_do`, a bez niej 14 dni od `data`; `Artykul.astro` daje noindex, `sitemapy.js` pomija w `sitemap-deale.xml`. Z 20 deali 15 z noindex; w mapie: 10330, 42689, 75192, 75446 i kalendarze adwentowe (`wazne_do` 2026-12-24 — żyje do Wigilii). Deal, który ma być dłużej w Google, dostaje jawne `wazne_do`. D10 (Awin) czeka do wzrostu ruchu, D11 (boost) — osobna rozmowa.

## 2026-11-06 · Code · Firecrawl: pełne limity przywrócone

Odczyt konta (C4): Hobby 5 000/mies., odnowienie 23.11, Pay-as-you-go do 20 USD/mies., 3 043 kredyty 06.11. Cięcie z D2 oszczędzałoby kredyty, które przy odnowieniu mogą przepaść — Marek: „przywróć”. `budzet-firecrawla.mjs`: pełne limity (Weryfikacja 40, karty ME 80) do 30.11, od 01.12 połowa.

## 2026-11-06 · Code · Media Expert: subID w linkach (zgoda Marka)

- Test Coworka (C1): tracker Performers działa (`transaction_id` wypełniony), ale `Partner_ID=Partner_ID` — `feedy-lego.py` codziennie nadpisywał linki ME surowymi z feedu. Teraz `link_me_nasz()` podstawia `tylkoklocki` (makr `{date}`, `{transaction_id}` nie rusza); 826 z 878 istniejących linków poprawione, liczba wpisów bez zmian.
- **Zakup testowy Marka 06.11:** 11505 Botanicals Grzyby leśne w Media Expercie przez hub `/zestaw/11505/` (ME najtańszy, 233,42 zł). Sprawdzić w panelu/API Performers za 1–3 dni, czy pojawi się konwersja (offer 1860, aff_sub `tylkoklocki`) — to rozstrzyga, czy zero konwersji to problem trackingu.

## 2026-11-06 08:55 · Skrzynka tekstów Piotra (GitHub)

- Źródło: repo `tylkoklocki-teksty`, 4 artykuły + 19 zdjęć; opublikowane (commit `08b56d13`), linki wysłane, źródła ze zdjęciami w `opublikowane/`.
- 0037 Historyczne — https://tylkoklocki.pl/artykuly/jedna-ciezarowka-trzy-pudelka-lego-2148-3442-california-truck-i-10156/
- 0038 Premiery — https://tylkoklocki.pl/artykuly/lego-ninjago-71888-ivos-ninja-dojo-oficjalnie-3495-elementow/
- 0039 Premiery — https://tylkoklocki.pl/artykuly/lego-botanicals-na-poczatek-2027-roku-piwonie-storczyk-galazki-wisni/
- 0040 Premiery — https://tylkoklocki.pl/artykuly/lego-na-swieto-wiosny-2027-80123-spring-festival-voyage-i-80122/
- Naprawione po drodze: `github-teksty.py pobierz` brał tylko `.md` (zdjęcia `NNNN_zdjecie_K.jpg` zostawały w repo → pierwszy przebieg „brak pliku”, nic nie wyszło); slug: apostrof sklejany („ivos”, nie „ivo-s”), ucięta data po przyimku znika („…-od-1”, „…-od-27”). Uwaga nieblokująca: tytuł SEO 0037 ma 61 znaków.

## 2026-11-06 · Code · Audyt 06.11 i decyzje D1–D4

Audyt: `materialy/audyt-2026-11-06.md` + 6 raportów w `materialy/audyt-2026-11-06/` (commit 9d22c64d). Decyzje Marka tego samego dnia:
- **D1 Ceneo — usunięte ze strony.** `SKLEPY_WYLACZONE` w `src/lib/oferty.js` (jedno sito `filtrujOferty` + link zastępczy), tabele w artykułach (`remark-ceny.mjs`). Dane cen zostają. W buildzie 0 linków `/idz/ceneo/`, indeksowalnych dalej 2 179.
- **D2 Firecrawl — tniemy.** `scripts/budzet-firecrawla.mjs`: Weryfikacja ofert 15 kart i karty ME w Łowcy 30 do 20.11; 21–30.11 pełne 40/80 (Black Friday); od 01.12 20/40. Stan 06.11: 3 081 kredytów.
- **D3 Empik — filtr akcesoriów.** `scripts/akcesoria.mjs` w `zrzut-redirects.mjs` i `zrzut-import.mjs`; usunięte 300 linków `redirects.empik` do gablot, uchwytów, instrukcji, LED, Playmobilu i zamienników (zestaw wraca na wyszukiwarkę Empiku) oraz ceny Empiku 71430 (Playmobil) i 45303 (zamiennik) w `oferty_feed.json`.
- **D4 Social: TikTok i Pinterest tak, Shorts nie.** Skill `klocki-social` zaktualizowany (kanały, rytm tygodnia, role, UTM, Pinterest), paczka w `skille/klocki-social.skill` — **Marek wgrywa na claude.ai**.

## 2026-11-04 14:55 · Skrzynka tekstów Piotra (GitHub)

- Źródło: repo `tylkoklocki-teksty`, 2 pliki; opublikowane bez przeglądu (commit `794ab34`), linki wysłane Markowi i Piotrowi, źródła przeniesione do `opublikowane/` (ca5d26c w repo tekstów).
- 0036 Premiery — https://tylkoklocki.pl/artykuly/lego-ideas-21375-godzilla-oficjalnie-5363-elementy-za-1699-99-zl-od-27/
- Recenzje_017 — https://tylkoklocki.pl/artykuly/lego-42646-pokoj-autumn-recenzja/
- Mail i panel: puste.

## 2026-11-04 08:10 · CODE · Zdjęcia → R2: nocny przebieg zablokował klasyfikator „Code from External"

**Routine „LEGO 04:45 — Zdjęcia → R2" (`trig_01EAhU5SKn2GuXxY14WYxNkJ`, cron `45 2 * * *` = od zmiany czasu 03:45 PL) 04.11 o 03:46 ma status SUCCEEDED, ale skryptu nie uruchomił.** Transkrypt sesji `cse_01MLTH64w1w3Ln4Ai5nENWAX`: klon repo i `npm ci` przeszły, a `node scripts/r2-obrazy.mjs` odrzucił klasyfikator trybu auto z powodem „Code from External" (Routine ze świeżą sesją nie ma repo w źródłach — klonuje je w trakcie, więc skrypt z klonu jest dla klasyfikatora kodem z zewnątrz; ten sam mechanizm opisany 15.09 przy LEGO.pl). Sesja wysłała push na telefon i zakończyła się czysto, dlatego `last_run` mówi SUCCEEDED. Dowodem przebiegu jest wyłącznie ślad `_stan/r2-obrazy.json` w R2, a ten miał datę 03.11 08:47 UTC (przebieg 09:45). Decyzja klasyfikatora nie jest powtarzalna: 03.11 o 09:46 identyczne polecenie w świeżej sesji przeszło (11 723 obiekty, brakowało 0).
- Skutek: żaden. Uruchomione z tej sesji (repo w źródłach, `CF_R2_TOKEN` jest): „W R2: 11723 obiektów, zdjęć w danych 11720 (z Planety 5649), brakuje w R2: 0" — krok 3a Łowcy (zdjęcia zaraz po pushu) i przebieg 09:45 pokrywają to, co nocny przebieg by dograł. Ślad w R2 odświeżony.
- Co sprawdzać, gdy runner „nie rusza": nie `last_run` (SUCCEEDED = sesja się skończyła), tylko pole `kiedy` w `_stan/r2-obrazy.json` (`curl` na REST API R2 z `CF_R2_TOKEN`) i `permission_denials` w `list_events` sesji z `last_run.session_id`.
**Mamy?** — częściowo: oba przebiegi Zdjęcia → R2 (03:45 i 09:45) są Routine ze świeżą sesją i każdy może trafić na tę samą blokadę; siatka działa tylko wtedy, gdy klasyfikator przepuści.
**Zrobić:** — przepiąć „Zdjęcia → R2" na trwałą sesję z repo w źródłach, jak Łowca i Kolejka indeksacji: `create_session(source_url)` + nowy `create_trigger(persistent_session_id)` z tym samym cronem (jeden trigger na 03:45 i jeden na 09:45 PL, albo jeden o 09:45, bo nocny dogrywa tylko to, co zostawiły sesje ręczne); stary 09:45 `trig_01XAJy9vca6HUK6YY3XarLWM` kasuje sesja Code, panelowy 04:45 `trig_01EAhU5SKn2GuXxY14WYxNkJ` kasuje Marek (`claude.ai/code/routines/trig_01EAhU5SKn2GuXxY14WYxNkJ`). Alternatywa bez nowej sesji: zostawić jak jest i przyjąć, że pojedyncze przebiegi wypadają — Łowca i tak wgrywa zdjęcia po każdym pushu.
**Kto:** — Marek (decyzja), wykonanie Code
→ zamknięte 04.11.2026 (decyzja Marka: przepiąć): stała sesja `session_01MLTH66y8yzUy9U45avTtAz` + triggery `trig_01HFHKLvDpfYPVuCr3KgGG9E` (04:45 PL) i `trig_017c1bZvdNiBr3dKZnGqNZ5R` (09:45 PL); stary 09:45 skasowany. **Zostaje dla Marka:** skasować panelowy `trig_01EAhU5SKn2GuXxY14WYxNkJ` (https://claude.ai/code/routines/trig_01EAhU5SKn2GuXxY14WYxNkJ) — API odmawia agentom, do tego czasu nocny przebieg chodzi podwójnie (nieszkodliwie).

## 2026-11-04 05:14 · SCOUT · Do zrobienia

**LEGO odsłoniło 3 listopada Ideas Godzilla (21375): 5363 elementy, 399,99 euro, 18+, premiera 27 listopada w dniu Black Friday, ponad 70 cm wysokości, z gratisem 40888 Logo Godzilli ze śladem stopy (359 elementów, wycena 24,99 euro). W dziale Artykuły nie ma o tym ani jednego tekstu.**
**Mamy?** — częściowo: huby `/zestaw/21375/` i `/zestaw/40888/` stoją z oficjalnymi danymi i są indeksowalne, zestaw wchodzi do `/nowosci/listopad-2026/` i na `/serie/ideas/`, a rozstrzygnięcie widać na `/przecieki/`. Brakuje tekstu.
**Zrobić:** — napisać tekst premierowy o 21375 w kategorii Premiery, na podstawie huba: największy zestaw w historii linii Ideas, ruchomy ogon, głowa, ramiona i palce, wyjmowany język i wpinany promień cieplny, projekt fana MattE720, wersja z filmów Legendary Monsterverse. Teza, która odróżni tekst od zapowiedzi konkurencji: premiera w dniu Black Friday nie jest okazją — zestaw wchodzi po cenie katalogowej, a jedyną realną korzyścią z kupna na premierę jest gratis 40888. Polskiej ceny katalogowej jeszcze nie ma, więc albo tekst czeka na nią, albo podaje 399,99 euro i zostawia miejsce na złotówki.
**Kto:** — Piotr (tekst)
→ zamknięte 05.11.2026: tekst jest — Piotr przysłał go skrzynką 04.11 po południu i Code opublikował go bez przeglądu (`794ab34`): https://tylkoklocki.pl/artykuly/lego-ideas-21375-godzilla-oficjalnie-5363-elementy-za-1699-99-zl-od-27/ . Polska cena katalogowa też już jest: 1699,99 zł w `rrp_potwierdzone.json` i w `sety.json` (wpis Radaru `1400046`), więc tytuł i treść podają złotówki, nie euro.

**LEGO.pl podaje już polskie ceny dwóch zestawów rocznika 2027, które u nas mają `cena_katalogowa: null`: 42254 Planety Układu Słonecznego na orbicie za 429,99 zł i 11227 Koci domek Gabi i buda Doozie za 84,99 zł (oba w `oferty_feed.json` ze sklepu `lego`, data 3.11.2026).**
**Mamy?** — częściowo: huby pokazują te kwoty jako ofertę sklepu, ale w `sety.json` nie ma ceny katalogowej, a `rrp_potwierdzone.json` nie zna żadnego z tych numerów — więc rabat nie ma od czego się liczyć.
**Zrobić:** — potwierdzić obie kwoty na kartach produktów na lego.pl w przeglądarce i wczytać je do rejestru: `node scripts/wczytaj-rrp.mjs` z wejściem `{"42254": 429.99, "11227": 84.99}`. Sam tego nie zrobię — serwer dostaje z lego.pl 403, a rejestr RRP z założenia uzupełnia człowiek albo Cowork z prawdziwą przeglądarką.
**Kto:** — Cowork (przeglądarka)
→ zamknięte 04.11.2026: Marek potwierdził obie kwoty i polecił je wczytać. W rejestrze `rrp_potwierdzone.json` są wpisy 42254 = 429,99 zł i 11227 = 84,99 zł, źródło „lego.pl — karty produktów, potwierdzone przez Marka"; huby obu zestawów podają już cenę katalogową. Cowork nie musi tego robić.

## 2026-11-03 15:00 · CODE · Skrzynka (GitHub): 69 kart P07, numery z literą, katalog wg Brickseta

**69 nowych kart z kanału GitHub na stronie (`2d22213`), w tym 49 zestawów w sprzedaży (Minecraft 21591–21598, Creator 31383–31393, Pokémon 72150–72168, Marvel/DC 67005–67012, BrickLink 910055–910067, L0002220–L0002223).** Żaden nie miał wcześniej karty. Źródła przeniesione do `opublikowane/` w tylkoklocki-teksty.
- Pierwszy przebieg blokował się na 4 kartach L000222x — importer czytał tylko numery z cyfr; `import-karty.py` przyjmuje teraz numer z literą (`24358c7`). Poranna poprawka skrzynki (zgłaszanie blokad) zadziałała: paczka czekała zamiast zgubić karty po cichu.
- Liczby elementów: Brickset potwierdził Piotra, poprawiony nasz katalog (`3841ec0`): 72168 Rayquaza 1083 (było 1183 w katalog.json i sety.json), 910055 3382, 910064 3960, 910065 2384.

## 2026-11-03 10:30 · CODE · Po pierwszym przebiegu GitHub: liczby elementów + slugify recenzji

**Domknięte „Zrobić” z wpisu 08:55 (decyzja Marka: poprawiamy u nas).** W `karty_setow.json` poprawione liczby elementów w akapitach i polu `elementy`: 40519 253→254, 80056 755→757 (zgodnie z metryką i Bricksetem). Treści w repo Piotra bez zmian.
**Slugify naprawione w `import-artykul-md.py`:** (1) recenzje dostają slug z konwencji `lego-<nr>-<nazwa>-recenzja` (nazwa z `sety.json`, bez dopisku „SMART Play:”, limit 70 zachowany), zamiast ucinanego tytułu; (2) przy ucięciu długiego tytułu slug nie kończy się już spójnikiem/przyimkiem („…-dla-fanow-ktorzy”). Opublikowana recenzja 21276 zostaje pod starym adresem — rejestr skrzynki trzyma jej slug, więc nic się nie przemianowuje.

## 2026-11-03 08:55 · CODE · Skrzynka (GitHub): 25 kart P07 + recenzja 21276 Creeper

**Pierwszy przebieg kanału GitHub (`tylkoklocki-teksty`): 25 kart z partii 29–31 listy dla Piotra (`25a2f78` + `381ac91`) i recenzja Recenzje_016 https://tylkoklocki.pl/artykuly/lego-minecraft-21276-creeper-duza-zielona-figurka-dla-fanow-ktorzy/ (`25a2f78`).** Rejestr kart: 1849. Źródła w repo tekstów przeniesione do `opublikowane/` (`add64d5` w tylkoklocki-teksty — repo dodane do sesji z prawem zapisu, wcześniej proxy odmawiało pushu).
- Naprawione w automacie: karty 30638, 30660, 30726 (jeden akapit) blokował importer, a skrzynka gubiła linię „BLOKADA” (wzorzec nie przewidywał nazwy pliku po numerze) i raportowała „ok”. Teraz automat przekazuje `--krotkie` (jak ręczne importy P07) i zgłasza każdą blokadę jako problem.
**Dla drugiej strony:** w tekście kart Piotra błędne liczby elementów — 40519 „253 elementy” (Brickset i katalog: 254), 80056 „755 elementów” (757). Treści Piotra nie poprawiałem.
**Mamy?** — częściowo: karty na stronie z błędną liczbą w akapicie
**Zrobić:** — poprawić liczbę w akapicie kart 40519 i 80056 w `src/data/karty_setow.json` (albo przysłać poprawione pliki)
**Kto:** — Marek (decyzja: poprawka w Code czy przez Piotra)

## 2026-11-02 08:55 · CODE · Skrzynka (panel): 0034 opublikowany

**0034 „Ulice miasta LEGO. Jak płyty drogowe zmieniały się od 1978 roku do dziś” (Historyczne, 13 zdjęć) — https://tylkoklocki.pl/artykuly/ulice-miasta-lego-jak-plyty-drogowe-zmienialy-sie-od-1978-roku-do-dzis/ (`94335d1`).** Pierwszy tekst wgrany przez panel (Piotr, 01.11 15:25) — po tym, jak mail z 10,6 MB nie przeszedł przez konektor Gmail. Wynik zapisany w panelu (Wgraj → opublikowane), powiadomienie poszło.
**Dla drugiej strony:** kanał GitHub (`github-teksty.py`) pominięty — brak `GH_TEKSTY_TOKEN` w środowisku tej sesji.

## 2026-11-02 09:20 · ŁOWCA · Do zrobienia

**Poniedziałkowa kontrola linków: karta Lidla dla 10427 (interaktywny pociąg DUPLO) zwraca 404 — jedyny martwy link na 150 sprawdzonych (raport: materialy/kontrola-linkow-2026-11-02.md)**
**Mamy?** — tak: wpis w `redirects.lidl`, worker przy wejściu odeśle czytelnika na nieistniejącą kartę
**Zrobić:** — zdecydować o usunięciu wpisu `10427` z gałęzi `lidl` w `src/data/redirects.json` (mapy poza Empikiem/x-komem są append-only, kasowanie wymaga decyzji)
**Kto:** — Marek (decyzja)
→ zamknięte 02.11.2026: Marek zdecydował („lidla usuń") — wpis 10427 usunięty z `redirects.lidl`, worker spada na wyszukiwarkę Lidla.

## 2.11.2026 — Kanał GitHub dla tekstów Piotra + odpowiedzi na jego maile (Claude Code)

**Zrobione (decyzje Marka z tej sesji):**
- **Trzeci kanał skrzynki tekstów: repo `MarekDOLEW/tylkoklocki-teksty`** —
  `scripts/github-teksty.py` (lista/pobierz/wynik, wzór panel-wplywy). Claude
  Piotra commituje do `do-publikacji/` w głównej gałęzi; publikacja tą samą
  ścieżką co mail, wynik mailem jak dziś. Po publikacji źródła przenoszą się
  do `opublikowane/` (link na górze pliku; artykuły z kopią wersji ze strony
  `…__wersja-ze-strony.md` — „wspólna wersja", pyt. e Piotra), błędy do
  `do-poprawki/` z plikiem uwag. **Kanał śpi do czasu, aż Marek doda
  `GH_TEKSTY_TOKEN`** (fine-grained PAT, Contents RW tylko do repo tekstów)
  w ustawieniach środowiska.
- Zadanie „Skrzynka tekstów Piotra" przepięte (delete+create): nowy trigger
  `trig_011U7xwBt1Mp16jRhaMMaiFJ`, ta sama sesja i godziny; prompt z punktami
  3b/5b (GitHub). Instrukcja dla Piotra uzupełniona (sekcja „Kanał GitHub",
  pole „Sposób uzyskania" w metryce — importer znał je od dawna).
- `scripts/lista-brakow-opisow.mjs` — świeża lista zestawów bez karty
  (prośba Piotra: co ~5 paczek). Stan 2.11: 147 z rocznika bieżącego,
  3092 starsze w sprzedaży.
- Ustalenia do odpowiedzi Piotrowi: porządki w repo tekstów robi Piotr
  (do-poprawki/ 576 i do-publikacji/ 75 — wszystkie 75 już na stronie);
  4 blokady cen z partii 26 (76995, 71037–71039) są nieaktualne — dziś nie
  mamy dla nich żadnej ceny, ponowna wysyłka przejdzie; 10 „brakujących"
  numerów z listy Piotra JEST już w katalogu (Monkie Kid/Archiwum/promocyjne),
  7 z nich bez RRP — bramka ich nie zablokuje.

**Dla drugiej strony:** nic — czeka tylko token od Marka.

## 2026-11-03 · DANE WT · Do zrobienia

**Program Ceneo CPS 385881 (Tradedoubler) zakończony — `src/worker.js` (linie ok. 232–238, `/idz/ceneo/<nr>`) wciąż buduje link przez ten program (`clk.tradedoubler.com?p=385881&a=3494691&url=...`), tak samo linki w `redirects.ceneo` z feedu. Kliki nie przyniosą już prowizji, a sam przekierowywacz może z czasem zacząć błądzić (TD bywa, że wygasza martwe programy).**
**Mamy?** — tak: dokładne miejsce w kodzie (`worker.js` ~232–238) i pełny opis w `afiliacje_rejestr.json._meta.decyzje.ceneo_zakonczony`.
**Zrobić:** — decyzja Marka, co dalej z `/idz/ceneo/`: (a) zostawić jak jest — link i tak trafia na ceneo.pl, tylko bez prowizji; (b) zamienić na zwykły link bez wrappera TD (bezpośrednio na ceneo.pl); (c) zdjąć wiersz Ceneo z tabel cen w ogóle (dotyczy wielu szablonów: `TabelaCen.astro`, `KartaOferty.astro`, `PasekCeny.astro` i innych — do rozpisania po decyzji). To zmiana w `src/worker.js` i/albo szablonach, więc zgodnie z CLAUDE.md wymaga potwierdzenia przed pushem.
**Kto:** — Marek (decyzja), potem Code (wdrożenie)
→ zamknięte 09.11.2026 (Kontroler): zrobione w dwóch krokach — (b) 03.11 `834e724` worker kieruje `/idz/ceneo/` bezpośrednio na ceneo.pl bez wrappera TD, (c) 06.11 decyzja D1 audytu: Ceneo zdjęte z tabel cen (`SKLEPY_WYLACZONE`), 0 linków `/idz/ceneo/` w buildzie.

## 2026-11-14 14:58 · SKRZYNKA · GitHub: 0048 (aktualizacja), 0049, Recenzje_021
Źródło: repo tylkoklocki-teksty, commit fe623dfa.
- 0048 (poprawka) → https://tylkoklocki.pl/artykuly/lego-star-wars-na-50-lecie-sagi-siedem-zestawow-od-1-stycznia-2027/
- 0049 → https://tylkoklocki.pl/artykuly/upominek-restauracje-swiata-japonia-na-lego-pl-dluzej-do-20-listopada/
- Recenzje_021 (31169) → https://tylkoklocki.pl/artykuly/lego-31169-maszyna-do-pisania-z-kwiatami-recenzja/ (1 zdjęcie)

## 2026-11-13 08:58 · SKRZYNKA · GitHub: 0041, 0042, 0048
Źródło: repo tylkoklocki-teksty, commit dbdefee4 (3 teksty, 9 zdjęć Piotra).
- 0041 → https://tylkoklocki.pl/artykuly/klasyczny-lego-space-1978-1987-czesc-1-rakiety-bazy-i-flagowce/ (4 zdjęcia)
- 0042 → https://tylkoklocki.pl/artykuly/klasyczny-lego-space-1978-1987-czesc-2-od-skutera-do-starfleet/ (5 zdjęć)
- 0048 → https://tylkoklocki.pl/artykuly/lego-star-wars-na-50-lecie-sagi-siedem-zestawow-od-1-stycznia-2027/

## 2026-11-13 05:30 · SCOUT · Do zrobienia

**LEGO pokazało 12 listopada całą styczniową falę Star Wars na pięćdziesięciolecie serii: siedem zestawów z kartami produktów, od 39,99 do 299,99 euro. Największy to 75467 Plakat filmowy „Nowa nadzieja" — 3209 elementów za 299,99 euro.**
**Mamy?** — tak: wszystkie siedem (75466, 75467, 75470, 75478, 75480, 75482, 75495) jest od dziś w `sety.json`, z hubami i danymi z Bricksetu, a siedem przecieków o nich rozstrzygniętych. W dziale Artykuły o tej fali nie ma nic.
**Zrobić:** — napisać tekst o styczniowej fali Star Wars (kategoria Premiery) na podstawie siedmiu hubów. Teza odróżniająca od zapowiedzi konkurencji: rocznicowa fala nie jest falą rabatów — zestawy wchodzą 1 stycznia po cenie katalogowej, polskich cen LEGO jeszcze nie ogłosiło, więc jedyne, co dziś da się porównać, to stawka za element (0,09 euro przy plakacie, 0,12 przy Y-Wingu). Warto osobno wspomnieć 75495: to hełm z concept artu McQuarrie’ego, nie wersja filmowa.
**Kto:** — Piotr (tekst)
→ zamknięte 14.11.2026: Piotr napisał ten tekst tego samego dnia — https://tylkoklocki.pl/artykuly/lego-star-wars-na-50-lecie-sagi-siedem-zestawow-od-1-stycznia-2027/ (kategoria Premiery, wszystkie siedem numerów w metadanych).

## 2026-11-12 14:58 · SKRZYNKA · GitHub: Recenzje_020 (opublikowana), 0047 (do poprawki)
Źródło: repo tylkoklocki-teksty, commit 4aea9e75.
- Recenzje_020 (75461) → https://tylkoklocki.pl/artykuly/lego-75461-powiekszona-minifigurka-dartha-vadera-recenzja/ — z 1 zdjęciem Piotra.
- 0047 „BrickLink wciąż niedostępny” — nie poszedł: tekst z Aktualności bez zestawu i bez zdjęcia nie ma okładki, więc build by go odrzucił. Plik leży w `do-poprawki/` z uwagami (commit a824b2c w repo tekstów), a Piotr dostał mail. Recenzję opublikowaliśmy osobno, żeby nie czekała.

## 2026-11-10 14:58 · SKRZYNKA · GitHub: 0035 (aktualizacja) + 92 karty P07
Źródło: repo tylkoklocki-teksty, commit ffa1b89a. Liczba kart w `karty_setow.json` wzrosła z 2033 do 2108: 75 nowych i 17 nadpisanych nowszą wersją, czyli z poprawkami z maila z 06.11 (40686, 42643, 43242, 41758, 77259, 10338, 75328, 43269, 76326, 76327, 31147, polybagi 30715–30735). Sprawdzone: wszystkie liczby z maila stoją w nowych kartach. 72168 nie przyszła.
- 0035 → https://tylkoklocki.pl/artykuly/listopadowe-premiery-lego-sagrada-familia-upominek-do-weneckiej/ — dostała aktualizację: upominek 40898 do 20.11 (tylko online) i `wazne_do: 2026-11-20` od Piotra. Po tym dniu nad tekstem stanie komunikat „akcja zakończona”.
Uwagi bez blokady: liczba elementów u Piotra i w katalogu różni się dla 21057 (827 vs 830), 41946 (118 vs 108), 41957 (486 vs 478), 41958 (115 vs 105) i 41964 (669 vs 659) — do sprawdzenia w Bricksecie. Seria „Avatar” (75573) jest nieznana w `katalog.json`. Karty 30435, 30503, 30584, 30650 i 40567 weszły jako krótkie.

## 2026-11-10 08:55 · SKRZYNKA · GitHub: 0043 (aktualizacja), 0044, 0045, 0046
Źródło: repo tylkoklocki-teksty, commit cf9de41d.
- 0043 (poprawka, +3 linie) → https://tylkoklocki.pl/artykuly/trzy-upominki-na-lego-pl-od-9-do-15-listopada-batman-z-retro-gry-wideo/
- 0044 → https://tylkoklocki.pl/artykuly/weekend-lego-insiders-i-black-friday-2026-na-lego-pl-terminy-godzilla/
- 0045 → https://tylkoklocki.pl/artykuly/lego-ideas-zatwierdza-trzy-nowe-zestawy-interstellar-wiatrak-wsrod/
- 0046 → https://tylkoklocki.pl/artykuly/nieoficjalnie-seria-lego-monkie-kid-zniknie-z-oferty-pod-koniec-2026/

## 2026-11-10 05:25 · SCOUT · Sygnały wycofań dla runnera Wycofań

- **Cała linia Monkie Kid** — StoneWars, https://www.stonewars.de/news/lego-monkie-kid-wird-eingestellt/ (09.11.2026): linia schodzi z rynku, koniec produkcji bieżących zestawów, EOL 31.12.2026 na większości rynków, w Azji 31.12.2027 (z powodu otwarcia LEGOLAND w Szanghaju). Serwis podaje jako powód rozstanie z studiem animacji i zwrot LEGO w stronę własnych serii oraz Dragon Balla. Uwaga: tytuł tekstu to pytanie, a konkluzja „dla nas: tak" jest oceną serwisu — komunikatu LEGO nie ma, więc to sygnał do weryfikacji, nie fakt.
  Nasz stan: w `katalog.json` dziesięć zestawów Monkie Kid ze statusem `dostepny` (80040, 80045, 80051, 80054, 80055, 80056, 80057, 80058, 80065, 80066), w `wycofania.json` **ani jednego** wpisu z tej serii. Wszystkie dziesięć siedzi też na liście zestawów w sprzedaży poza `sety.json`.
→ Wycofania 2026-11-16: dopisane — wszystkie dziesięć weszło na listę jako „przewidywane,
grudzień 2026". W dziale „Ostatnie zestawy" żadnego nie ma (sprawdzone 16.11), więc bez
potwierdzenia LEGO; dwa źródła: StoneWars (EOL 31.12.2026 poza Azją, w Azji 31.12.2027)
i Brickset/brickonomics (terminy 07/2027 i 12/2027 — wg StoneWars to daty azjatyckie).
Rozbieżność dat odnotowana w polu `zrodlo`; gdy LEGO oznaczy zestawy w dziale albo
znikną z listingu, statusy pójdą w górę zwykłym trybem.

## 2026-11-09 14:58 · SKRZYNKA · GitHub: 25 kart P07
Źródło: repo tylkoklocki-teksty, commit 91e4ad85. Karty: 10320, 10991, 10992, 10993, 10994, 11028, 21375, 30635, 30651, 30652, 31133, 31144, 40597, 40598, 40646, 41738, 41741, 43211, 43213, 43223, 60397, 76243, 76410, 76423, 76959 (huby /zestaw/<nr>/).
Pierwszy przebieg zatrzymała cena 40646 Żonkile (Piotr 69,99 zł, katalog 59,99 zł). Rację miał Piotr (promoklocki: 69,99 zł), więc w `katalog.json` poprawiliśmy cenę na 69,99 zł, z adnotacją w `cena_zrodlo`. Karty 30635, 30651 i 30652 mają po jednym akapicie, więc weszły jako krótkie (--krotkie).

## 2026-11-09 08:55 · SKRZYNKA · GitHub: 0043 i Recenzje_019
Źródło: repo tylkoklocki-teksty (do-publikacji/), 2 teksty + 5 zdjęć, commit 89eee676.
- 0043 → https://tylkoklocki.pl/artykuly/trzy-upominki-na-lego-pl-od-9-do-15-listopada-batman-z-retro-gry-wideo/
- Recenzje_019 (42682) → https://tylkoklocki.pl/artykuly/lego-42682-domek-na-luksusowym-kempingu-recenzja/
Pierwszy przebieg zatrzymał recenzję („brak pliku None_zdjecie_1.jpg”): zdjęcia recenzji przychodzą jako `019_zdjecie_K.jpg`, a importer znał tylko `NNNN_`. `numer_pliku()` w `scripts/import-artykul-md.py` rozumie teraz też `Recenzje_NNN_`.

## 2026-11-21 14:58 · SKRZYNKA · GitHub: 0056, 0057, Recenzje_024
Źródło: repo tylkoklocki-teksty, commit 9b26303.
- 0056 → https://tylkoklocki.pl/artykuly/bricklink-znow-niedostepny-powrot-planowany-na-wtorek-24-listopada/ (1 zdjęcie)
- 0057 → https://tylkoklocki.pl/artykuly/weekend-lego-insiders-podwojne-i-poczworne-punkty-ceny-insiders/
- Recenzje_024 (75441) → https://tylkoklocki.pl/artykuly/lego-75441-krazownik-szturmowy-typu-venator-recenzja/ (5 zdjęć). Tytuł ma 107 znaków, a blok nie podaje „Tytuł SEO” — uwaga, nie blokuje.

## 2026-11-20 14:58 · SKRZYNKA · GitHub: 0055 + karty 21241 i 41379 (poprawione)
Źródło: repo tylkoklocki-teksty, commit c997a048.
- 0055 → https://tylkoklocki.pl/artykuly/historia-kalendarzy-adwentowych-lego-od-jednego-pudelka-w-1998-roku/ (6 zdjęć)
- 21241 Pszczeli ul i 41379 Restauracja w Heartlake — Piotr poprawił ceny na 99,99 zł i 259,99 zł, zgodne z katalogiem. Karty są na hubach, a stare wersje usunięte z `do-poprawki/` (commit bde3622 w repo tekstów).

## 2026-11-19 14:58 · SKRZYNKA · GitHub: 0052–0054 (aktualizacje ze zdjęciami) + 124 karty; 41379 i 21241 wstrzymane
Źródło: repo tylkoklocki-teksty, commit 48a53e30.
- Artykuły 0052, 0053 i 0054 dostały poprawioną wersję i 4 zdjęcia Piotra.
- 124 karty P07 na hubach /zestaw/<nr>/.
Wstrzymane, obie w `do-poprawki/` (commit e5f583b w repo tekstów), Piotr dostał mail:
- 41379 Restauracja w Heartlake — drugi raz z ceną 269,99 zł (katalog i promoklocki.pl: 259,99 zł).
- 21241 Pszczeli ul — Piotr 89,99 zł, katalog i promoklocki.pl 99,99 zł, zklockow.pl 89,99 zł. Rozbieżność do rozstrzygnięcia przez Marka.
Uwagi bez blokady:
- Liczba elementów: 10996 (29 vs 23), 41803 (115 vs 105), 41807 (388 vs 379), 75397 (3943 vs 3942), 80047 (605 vs 612).
- 31 kart krótkich (1 akapit).

## 2026-11-19 08:58 · SKRZYNKA · GitHub: 0054
Źródło: repo tylkoklocki-teksty, commit 059404c9.
- 0054 → https://tylkoklocki.pl/artykuly/lego-speed-champions-f1-2027-jedenascie-bolidow-z-dwoma-kierowcami/

## 2026-11-19 05:15 · SCOUT · Do zrobienia

**Sklep Smyths Toys wystawił przed zapowiedzią LEGO całą falę Speed Champions 2027: jedenaście bolidów Formuły 1 na 1 marca (77267–77277) i Lamborghini Fenomeno na 1 stycznia (77280), wszystkie po 29,99 euro — i każdy bolid ma teraz DWIE minifigurki kierowców zamiast jednej.**
**Mamy?** — częściowo: wszystkie dwanaście numerów stoi od dziś w `src/data/przecieki.json` i na `/przecieki/` z pewnością „średnią" (jedno źródło branżowe plus listing sklepu), z liczbami elementów, nazwiskami kierowców i oznaczeniami wiekowymi. W dziale Artykuły nie ma o tym nic.
**Zrobić:** — napisać tekst „nieoficjalnie" o fali Speed Champions 2027 na podstawie tych dwunastu wpisów. Teza odróżniająca: para kierowców w każdym pudełku to zmiana formuły serii (dotąd jeden bolid = jedna figurka), a cena 29,99 euro jest **jednakowa dla całej jedenastki**, więc jedyne, co różnicuje bolidy, to liczba elementów (198 przy McLarenie, 231 przy Williamsie). Wart wzmianki wyjątek: 77280 Lamborghini Fenomeno ma 280 elementów w tej samej cenie i wchodzi dwa miesiące wcześniej.
**Kto:** — Piotr (tekst)
→ zamknięte 20.11.2026: Piotr napisał ten tekst tego samego dnia — https://tylkoklocki.pl/artykuly/lego-speed-champions-f1-2027-jedenascie-bolidow-z-dwoma-kierowcami/ (kategoria Premiery, wszystkie jedenaście numerów w metadanych). Jedenaście bolidów jest od dziś także w `sety.json`, a przecieki o nich rozstrzygnięte jako potwierdzone.

## 2026-11-18 14:58 · SKRZYNKA · GitHub: 0052, 0053, Recenzje_023
Źródło: repo tylkoklocki-teksty, commit b62dfd79.
- 0052 → https://tylkoklocki.pl/artykuly/nieoficjalnie-30-seria-minifigurek-lego-71054-w-styczniu-2027-rycerz/ (tytuł SEO 62 znaki, limit 60 — uwaga, nie blokuje)
- 0053 → https://tylkoklocki.pl/artykuly/nieoficjalnie-lego-city-na-styczen-2027-modulowy-posterunek-policji/
- Recenzje_023 (76463) → https://tylkoklocki.pl/artykuly/lego-76463-zamek-hogwart-skrzydlo-szpitalne-recenzja/ (bez zdjęć Piotra)

## 2026-11-18 08:58 · SKRZYNKA · GitHub: 124 karty P07 (41379 do poprawki)
Źródło: repo tylkoklocki-teksty, commit f5288c35 — 124 karty na hubach /zestaw/<nr>/.
- Pierwszy przebieg zatrzymały dwie ceny katalogowe:
  - 31058 Potężne dinozaury: Piotr 64,99 zł, katalog 69,99 zł (RK). Rację miał Piotr (promoklocki.pl i zklockow.pl: 64,99 zł) — poprawiony `katalog.json`.
  - 41379 Restauracja w Heartlake: Piotr 269,99 zł, katalog 259,99 zł. Rację ma katalog (promoklocki.pl: 259,99 zł) — karta w `do-poprawki/` z uwagami (commit 3ddfb30 w repo tekstów), Piotr dostał mail.
- Uwagi bez blokady:
  - Seria „Avatar” (75575–75578) i „Unikitty!” (41452) nie ma w katalogu, więc linki do tych serii mogą prowadzić donikąd.
  - Liczba elementów różni się o 1–3 przy 10786, 41452, 60215, 60229, 70419, 70420, 75575, 75576, 75578 i 76054.
  - Krótkie karty (1 akapit): 30545, 30630, 30639, 30640, 40616–40618, 5008897, 562401, 562406 i 912510.

## 2026-11-17 14:58 · SKRZYNKA · GitHub: 50 kart P07
Źródło: repo tylkoklocki-teksty, commit ff2c74d7. 50 kart na hubach /zestaw/<nr>/ (m.in. 10270, 10273, 21051, 21052, 75978, 76191, 76193).
Uwagi bez blokady — liczba elementów u Piotra i w katalogu różni się dla:
- 41916 (109 vs 99)
- 71741 (5686 vs 5685)
- serii VIDIYO 43102–43107, 43113 i 43114 — wszędzie u Piotra o 13–14 więcej (najpewniej liczone z kafelkami BeatBit)
Do sprawdzenia w Bricksecie.

## 2026-11-17 08:58 · SKRZYNKA · GitHub: 0050, 0051
Źródło: repo tylkoklocki-teksty, commit 47cf6610.
- 0050 → https://tylkoklocki.pl/artykuly/weekend-lego-insiders-21-22-listopada-upominki-40914-szafa-grajaca/
- 0051 → https://tylkoklocki.pl/artykuly/smart-play-czy-super-mario-jak-zmienilo-sie-interaktywne-lego/ (2 zdjęcia)

## 2026-11-17 08:50 · ŁOWCA · Do zrobienia

**43018 Lionel Messi — cieszynka spadł w Media Expert do 349 zł (−55% od RRP 779,99) — pierwszy raz regularny sklep schodzi poniżej 50% RRP na tym zestawie; strona ukrywa ofertę do potwierdzenia.**
**Mamy?** — częściowo: cena w danych i w hubie /zestaw/43018/, ale blok ofert ukrywa ją jako niepotwierdzoną (<50% RRP)
**Zrobić:** — potwierdzić ofertę w panelu (deale_potwierdzone), link w dzisiejszym mailu „podejrzany rynek"; po potwierdzeniu to mocny kandydat na post dealowy (kryterium a)
**Kto:** — Marek (decyzja, panel)
↻ 2026-11-23 (Kontroler): nadal aktualne, szósty dzień — **decyzja 3 w raporcie 23.11**; hub dalej ukrywa 349 zł, ME dokłada 43018 jako gratis od 2 000 zł (Radar 15.11), Black Friday za cztery dni.
↻ 2026-11-30 (Kontroler): nadal aktualne, trzynasty dzień — ME 299 zł (−62%), hub dalej ukrywa ofertę; w tygodniu BF to był jedyny regularny sklep poniżej 50% RRP na tym zestawie i nie napisaliśmy o tym ani zdania.

↻ 2026-11-25: nadal aktualne — ME zszedł do 299 zł (−62%, rabat urósł z 431 do 481 zł), karta zweryfikowana; dziewiąty dzień bez decyzji w panelu.

→ zamknięte 01.12.2026: promocja wygasła bez potwierdzenia — karta ME wróciła do 550,51 zł (z 299), oferta nie jest już <50% RRP, więc strona pokazuje ją normalnie. Przy następnym zjeździe poniżej ~390 zł mail „podejrzany rynek" wyśle się ponownie.

## 2026-11-17 08:30 · RADAR · Do zrobienia

**`smyk-odswiez.mjs` · 17.11** — Zadanie z dzisiejszego wpisu DANE WT (adresowane do „Code") **zrobione**: skrypt rozpoznaje stronę blokady bota (`Gcore`, „Browser Validation Page", „Please enable cookies") i zwraca ją jako **błąd**, nie jako „niedostępny" — cena z poprzedniego przebiegu zostaje, oferta nie znika.
**Mamy?** — zmierzone na próbce 12 kart: przed poprawką takie karty dałyby **8 „niedostępnych"** (osiem zdjętych ofert), po poprawce idą jako 8 błędów i **0 zdjętych**.
**Zrobić:** — druga sugestia z tamtego wpisu, mniejsza równoległość, **nie pomaga** i to też jest zmierzone: dodałem flagę `--rownolegle N`, przy 2 było 7 blokad na 12, przy 1 pięć. Domyślne 6 zostaje. Zostaje decyzja, jak czytać Smyka na czas blokady: **Firecrawl z proxy „basic" przechodzi** (12.11 karta 42240 odczytała się z ceną 675 zł), ale 5 kredytów za kartę × 704 to za dużo na cały katalog — albo punktowe sprawdzenia wybranych zestawów, albo zrzut z przeglądarki jak przy Empiku i x-komie.
**Kto:** — Marek (decyzja)
↻ 2026-11-20 (pierwszy piątkowy przebieg „Smyk: drugi odczyt"): gorzej, nie lepiej — 604/704 blokad, tylko **83 kart z ceną** (bramka tego zadania to 400 — 12.11 było 569). `--stare` dobił resztę: 621/621 ponownych prób, 0 sukcesów, 100% blokady. Bramka nie przeszła, przebieg NIE commitowany (dane zostają takie, jak po ostatnim dobrym odczycie) — decyzja nadal czeka na Marka, teraz z mocniejszym dowodem, że to nie jest zjawisko przejściowe.
↻ 2026-11-23 (Kontroler): nadal aktualne — **decyzja 1 w raporcie 23.11**: proponuję odczyt przez Firecrawl raz w tygodniu (ok. 570 kart; koszt 570–2 850 kredytów zależnie od stawki za kartę — Radar liczył 5, zmierzyć na 10 kartach; pula 5 000 odnawia się dziś), do końca blokady albo do 31.12; Code dopisze tryb `--firecrawl` do `smyk-odswiez.mjs`. Ceny Smyka w hubach stoją na 12–13.11, Smyk ma 18 polskich kliknięć w 30 dni.
↻ 2026-11-24 (Dane wt, zwykły wtorkowy przebieg): nadal aktualne, bez poprawy — 618/704 błędów (blokada), 67 kart z ceną, `--stare` dobił 637/637 ponownych prób i 0 sukcesów. Tryb `--firecrawl` z decyzji Kontrolera jeszcze nie wdrożony. Dane bezpieczne (błąd nie usuwa starej ceny), więc przebieg wtorkowy normalnie commitowany — to zadanie nie ma własnej bramki liczbowej jak piątkowe.
↻ 2026-11-27 (drugi piątkowy przebieg „Smyk: drugi odczyt"): trzeci tydzień bez zmiany — 610/704 błędów, 71 kart z ceną (bramka 400), `--stare` 633/633 ponownych prób, 0 sukcesów. Bramka nie przeszła, przebieg NIE commitowany. Tryb `--firecrawl` z decyzji Kontrolera 23.11 wciąż niewdrożony, więc źródło na piątki nadal nie istnieje — to już czwarty pomiar (12.11, 20.11, 24.11, 27.11) potwierdzający stałą blokadę, nie przejściową usterkę.
↻ 2026-11-30 (Kontroler): nadal aktualne, **drugi tydzień bez decyzji** — czwarty pomiar (27.11: 71 kart z ceną na 704) potwierdza stałą blokadę; ceny Smyka w hubach: 348 z 12.11, 152 z 13.11, 67 z 24.11; Smyk miał w tym tygodniu 18 polskich kliknięć (29 w 30 dni) przy zerze transakcji Adtraction. Decyzja 2 w raporcie 30.11.
↻ 2026-12-01 (Dane wt, zwykły wtorkowy przebieg): nadal aktualne, bez poprawy — 619/704 błędów, 57 kart z ceną, `--stare` 647/647 bez sukcesu (piąty pomiar: 12.11, 20.11, 24.11, 27.11, 01.12). Dodatkowa komplikacja dla ewentualnego trybu `--firecrawl`: **konektor Firecrawl_Scrape jest dziś sam zablokowany** (wymaga ponownego logowania — patrz wpis Łowcy 28.11), więc nawet po decyzji Marka ten obejście nie zadziała, dopóki ktoś nie zaloguje konektora. Dane bezpieczne, przebieg normalnie commitowany.
→ zamknięte 01.12.2026 (decyzja Marka 01.12, raport Kontrolera 30.11, decyzja 2): `smyk-odswiez.mjs` przełącza się przy blokadzie na Firecrawl (1 kredyt/kartę, zmierzone — nie 5); pierwszy pełny odczyt 01.12: 487 kart z ceną, 216 wyprzedanych (OutOfStock sprawdzone u źródła na próbce), 1 błąd, 704 kredyty, 14,5 min; piątkowy trigger wyłączony na czas blokady. RUNBOOK, sekcja „Smyk".

**dane · 17.11** — Wpis DANE WT mówi, że ceny Smyka „przywrócone ręcznie do stanu z 10.11.2026". **W danych tego nie ma** i warto to wiedzieć, zanim ktoś oprze na tym decyzję.
**Mamy?** — sprawdzone, zanim czegokolwiek „przywróciłem": w `oferty_feed.json` nie ma ani jednej oferty Smyka z datą 10.11 — jest **368 z 12.11 i 203 z 13.11**, a 579 z 583 wartości zgadza się z moim odświeżeniem z 12.11 (42240 nadal 675 zł). Dane są więc świeższe, niż zapowiada ten wpis.
**Zrobić:** — nic w danych; gdybym poszedł za notatką, nadpisałbym świeższe dane starszymi. Przy następnym wycofywaniu przebiegu warto w opisie podać **datę odczytu, która naprawdę została w plikach**.
**Kto:** — Code (dane, strona)

## 2026-11-17 05:16 · DANE WT · Do zrobienia

**`smyk-odswiez.mjs` dostał dziś od smyk.com stronę blokady bota (Gcore „Browser Validation Page" / „Please enable cookies i JavaScript") zamiast karty produktu — HTTP 200, więc skrypt nie liczy tego jako błąd sieci, tylko jako brak `schema.org/InStock` i usuwa ofertę. Skok z ~125 niedostępnych (10.11) do 558 z 704 w tym przebiegu nie jest realną zmianą stanu magazynowego: ręcznie sprawdzone 2 karty (10280, 10300) po przebiegu — obie dały tę samą stronę blokady, nie prawdziwą kartę produktu.**
**Mamy?** — częściowo: mechanizm `InStock`/`OutOfStock` działa (sprawdzone wcześniej na 75192, RUNBOOK), ale nie rozpoznaje strony blokady jako błędu.
**Zrobić:** — w `scripts/smyk-odswiez.mjs`, funkcja `zeStrony` (linia ok. 50–58): dodać wykrywanie strony blokady (np. `/Gcore|Browser Validation Page|Please enable cookies/.test(html)`) i w takim przypadku zwracać `błąd` (jak przy nieudanym fetchu), nie `niedostępny` — żeby wczorajsza cena zostawała, nie znikała. Do rozważenia też mniejsza równoległość (`ROWNOLEGLE`), jeśli blokada włącza się po liczbie żądań, nie od razu.
**Kto:** — Code
→ zamknięte 01.12.2026 (Kontroler): wykrywanie strony blokady dopisał Radar 17.11 (stan „błąd", cena zostaje); od 01.12 skrypt przy blokadzie przełącza się na Firecrawl (decyzja Marka 01.12) — RUNBOOK, sekcja „Smyk".

**Przebieg 17.11 NIE wczytał wyniku `smyk-odswiez.mjs` do danych** — ceny i dostępność Smyka w `sety.json`/`oferty_feed.json` przywrócone ręcznie do stanu z 10.11.2026 (ostatni znany dobry odczyt), żeby blokada bota nie zdjęła ~430 prawdziwych ofert ze strony. Commit `cff338a` zawiera tę korektę razem z resztą przebiegu (LEGO.pl, Rebrickable, MediaMarkt, Lidl — te źródła działały normalnie).

## 2026-11-17 05:15 · SCOUT · Do zrobienia

**LEGO pokazało 16.11 oba gratisy na Insiders Weekend i Black Friday: 40914 Szafa grająca w stylu retro (287 elementów, 18+) i 40918 Zimowa kula śnieżna (231 elementów, 10+), oba do zdobycia od 21 do 29 listopada 2026.**
**Mamy?** — częściowo: oba zestawy są od dziś w `sety.json` z polem `bez_rrp`, mają huby `/zestaw/40914/` i `/zestaw/40918/`, a przecieki o nich (z 31.10, pewność „niska") rozstrzygnięte jako potwierdzone. W `kalendarz-promocji-lego.md` wiersz „21–30.11" stoi jako „przewidywane" i nie wymienia żadnego z tych numerów.
**Zrobić:** — dopisać 40914 i 40918 do kalendarza promocji (wiersz „21–30.11" w tabeli okien i sekcja listopadowa): okno 21–29.11.2026 z Bricksetu, progi niemieckie 250 euro dla 40914 (wymagane Insiders) i 170 euro dla 40918, z zastrzeżeniem, że polskich progów LEGO nie podało.
**Kto:** — Code (dane, strona)
↻ 21.11.2026: nadal aktualne — `grep -c "40914\|40918" src/pages/kalendarz-promocji-lego.md` daje dziś 0, a akcja ruszyła w nocy z 20 na 21 listopada. Doszedł trzeci upominek do dopisania: **5011174** (zestaw do majsterkowania z filcowymi zawieszkami, nie zestaw klockowy), według StoneWars w oknie 23–26.11, próg nieoficjalny 65 euro.
→ zamknięte 23.11.2026: kalendarz ma oba upominki w trzech miejscach (tabela okien, sekcja listopadowa i wiersz „Co trwa teraz"), z **polskimi** progami z regulaminów LEGO.pl: 40914 od 1070 zł i 40918 od 705 zł, oba dla członków Insiders, z wyceną LEGO 124,99 zł i 104,99 zł. Te polskie liczby przeniosłem dziś do opisów obu zestawów w `sety.json` — stało tam „polskiego progu LEGO nie podało". 5011174 to gadżet (nie zestaw klockowy) i do rejestru nie wchodzi; w kalendarzu zostaje po stronie Code, jeśli akcja 23–26.11 się potwierdzi.

## 2026-11-16 14:58 · SKRZYNKA · GitHub: Recenzje_022 + 50 kart P07
Źródło: repo tylkoklocki-teksty, commit 9b75a458.
- Recenzje_022 (77248) → https://tylkoklocki.pl/artykuly/lego-77248-bolid-f1-bwt-alpine-team-a524-recenzja/ (bez zdjęć Piotra)
- 50 kart P07 na hubach /zestaw/<nr>/ (m.in. 10278, 10283, 76178, 76240, 76911).
Uwagi bez blokady:
- Liczba elementów u Piotra i w katalogu różni się dla 41931 (105 vs 91), 41932 (120 vs 110), 45345 (449 vs 453), 76178 (3789 vs 3772) i 76183 (581 vs 590) — do sprawdzenia w Bricksecie.
- Karty 30495, 30592 i 40564 weszły jako krótkie.
- 45345 i 45681 to LEGO Education SPIKE (seria z katalogu: „Archiwum”).

## 2026-11-28 14:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (9525d61):** 0065 (Historyczne) [LEGO Technic 8880 Super Car](/artykuly/lego-technic-8880-super-car-samochod-ktory-mial-wszystko-i-granica/) (8 zdjęć).
**Kto:** — Code (automat skrzynki)

## 2026-11-28 08:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (20064cc):** 0064 [Black Friday na LEGO.pl do 30 listopada](/artykuly/black-friday-na-lego-pl-do-30-listopada-upominki-40914-i-40918/) (4 zdjęcia) i recenzja 027 [11514](/artykuly/lego-11514-kosmosy-recenzja/) (3 zdjęcia).
**Kto:** — Code (automat skrzynki)

## 2026-11-28 08:50 · ŁOWCA · Do zrobienia

**Konektor Firecrawl_Scrape na koncie claude.ai odrzuca połączenie (wymaga ponownego logowania) — sesja Łowcy nie może weryfikować kart ME przez MCP.**
**Mamy?** — częściowo: kontrola kart `me-ceny-stron.mjs` działa (własny klucz API w env) i dziś poprawiła 4 ceny, ale ręczna weryfikacja 3 gorących dealów przed pushem stoi
**Zrobić:** — zalogować ponownie konektor Firecrawl w claude.ai → Settings → Connectors
**Kto:** — Marek (decyzja, panel)
↻ 2026-12-01 (Dane wt): nadal aktualne, trzy dni później — krok 2a (sprawdzenie 3 nowych rozbieżności ekskluzywów: 40725, 40743, 31163) odrzucony tym samym komunikatem „connected again with its existing sign-in and was refused". Flagi `ekskluzyw` dla tych trzech numerów zostają niesprawdzone do następnego przebiegu.
↻ 2026-12-01 (Kontroler): Marek 01.12 zaakceptował decyzję 1 z raportu 30.11 (logowanie konektora); sesja Kontrolera nadal widzi konektor Firecrawl jako „wymaga logowania" — pozycję zamknie Radar albo Łowca po pierwszym działającym odczycie przez MCP.

→ zamknięte 05.12.2026: konektor Firecrawl znów wpuszcza sesję (przelogowanie Marka dotarło) — ręczna weryfikacja kart ME przez MCP przywrócona.

## 2026-11-27 08:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (6d147d5):** 0063 [LEGO Fortnite 77084 P-1000 i 77088 Guaco's Tacos](/artykuly/lego-fortnite-77084-p-1000-i-77088-guacos-tacos-oficjalnie-dwa-zestawy/) (3 zdjęcia).
**Kto:** — Code (automat skrzynki)

## 2026-11-26 09:05 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (8afc246, 968f06b):** nowe 0061 [Poczwórne punkty LEGO Insiders przedłużone do 30.11](/artykuly/poczworne-punkty-lego-insiders-na-trzy-zestawy-przedluzone/) (3 zdjęcia) i 0062 [LEGO Marvel 67023 Jeff the Land Shark](/artykuly/lego-marvel-67023-jeff-the-land-shark-oficjalnie-pierwszy-zestaw-z-gry/) (4 zdjęcia); poprawki z dołożonymi zdjęciami: 0060 [Harry Potter według serialu HBO](/artykuly/lego-harry-potter-wedlug-serialu-hbo-cztery-zestawy-od-1-stycznia-2027/) (3) i recenzja 026 [60480](/artykuly/lego-60480-zolta-koparko-ladowarka-recenzja/) (5).
**Wyścig:** zdjęcia do 0061/0062 Piotr wypchnął w trakcie przebiegu — teksty poszły najpierw bez nich, push repo tekstów został odrzucony. Po rebase oba .md wróciły do `do-publikacji/` i przeszły drugi raz razem ze zdjęciami (968f06b); Piotr i Marek dostali dwa maile z linkami.
**Kto:** — Code (automat skrzynki)

## 2026-11-25 14:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (619c46e):** 0060 [LEGO Harry Potter według serialu HBO — cztery zestawy od 1 stycznia 2027](/artykuly/lego-harry-potter-wedlug-serialu-hbo-cztery-zestawy-od-1-stycznia-2027/), recenzja 026 [60480 Żółta koparko-ładowarka](/artykuly/lego-60480-zolta-koparko-ladowarka-recenzja/) (bez zdjęć Piotra) oraz nowa wersja 0059 — Piotr przepisał tekst na „BrickLink znów działa” (powrót 24.11).
**Uwaga:** 0059 zachował adres `/artykuly/aktualizacja-bricklink-wciaz-niedostepny-serwis-nie-potwierdza-juz/` (data 24.11, `zaktualizowano: 25.11`), więc slug mówi „wciąż niedostępny”, a tytuł — że działa. Zmiana adresu = przekierowanie, decyzja Marka. Ta sama lekcja co przy tekście z 21.11: datowany stan w tytule starzeje się w kilka dni.
**Kto:** — Code (automat skrzynki)

## 2026-11-24 08:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (3df70cd):** 0058 [Świąteczny zestaw artystyczny 5011174 gratis na LEGO.pl](/artykuly/swiateczny-zestaw-artystyczny-5011174-gratis-na-lego-pl-od-310-zl/) (3 zdjęcia), 0059 [BrickLink wciąż niedostępny](/artykuly/aktualizacja-bricklink-wciaz-niedostepny-serwis-nie-potwierdza-juz/) (1 zdjęcie) oraz poprawka recenzji 025 [71866](/artykuly/lego-71866-ozdoba-z-postaciami-ninja-15-lecie-recenzja/) — Piotr dołożył 5 zdjęć; data 23.11 zostaje, `zaktualizowano: 24.11`.
**Poprawka importera (90565a0):** Piotr odesłał 025 z kopii w `opublikowane/`, z naszym znacznikiem `<!-- Opublikowane: … -->` w pierwszej linii — importer odrzucał plik („Pierwszy wiersz … # Tytuł”). Teraz znacznik jest pomijany.
**Uwaga:** 0059 i nasz tekst z 21.11 o BrickLinku opisują tę samą przerwę — warto je podlinkować wzajemnie.
**Kto:** — Code (automat skrzynki)

## 2026-11-23 08:58 · SKRZYNKA · GitHub: Recenzje_025
Źródło: repo tylkoklocki-teksty, commit ba2e4d6.
- Recenzje_025 (71866) → https://tylkoklocki.pl/artykuly/lego-71866-ozdoba-z-postaciami-ninja-15-lecie-recenzja/ (bez zdjęć Piotra)

## 2026-11-30 14:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (237a7b9):** 0066 [Cyber Monday na LEGO.pl tylko 30 listopada](/artykuly/cyber-monday-na-lego-pl-tylko-30-listopada-hold-dla-leonarda-da-vinci/) (2 zdjęcia), 0067 [Nieoficjalnie: LEGO Architecture 21070 Angkor Wat](/artykuly/nieoficjalnie-lego-architecture-21070-angkor-wat-swiatynia-z-kambodzy/) (1 zdjęcie) i recenzja 028 [75402 Myśliwiec ARC-170](/artykuly/lego-75402-mysliwiec-arc-170-recenzja/) (bez zdjęć Piotra).
**Kto:** — Code (automat skrzynki)

## 2026-11-30 09:05 · RADAR · Uzupełnienie dnia

**lego.com/pl-pl · 30.11 · rozstrzygnięte u źródła** — Regulamin odczytałem **skryptem** (`node scripts/firecrawl.mjs scrape`, klucz API), bo konektor Firecrawl nadal odmawia. Cyber Monday ma dwa własne upominki: **30719 Gokart wyścigowy** i **30718 Śnieżna przygoda Cataclaws**, oba przy zakupach **od 210 zł**, wyłącznie online i wyłącznie 30.11 — **30719 wymaga Insiders, 30718 nie**. Do tego trzecia lista 4× punktów: 75457, 72306, 76476, 76355, 11385, 11387 od 28.11.
**Mamy?** — tak: kalendarz ma teraz tabelę z regulaminu w miejsce doniesienia, które wpisałem rano.
**Zrobić:** — zrobione. **Progi z serwisów branżowych (625 zł i 165 zł) są błędne**, a numerów 40778 i 40788 w polskich regulaminach nie ma w ogóle — oba serwisy podały zgodnie tę samą nieprawdziwą liczbę, co jest najlepszą ilustracją zasady „próg z regulaminu albo wcale".
**Kto:** — Code (dane, strona)

**wniosek narzędziowy · 30.11** — Trzy dni pisałem „nie sprawdzono, bo konektor nie działa", a kartę promocji można było przez cały ten czas przeczytać **skryptem z kluczem API** — tą samą ścieżką, którą odpalałem zaciągi cen.
**Mamy?** — nie dotyczy: to błąd w moim procesie, nie w danych.
**Zrobić:** — reguła na przyszłość, do RUNBOOKA przy najbliższej okazji: **gdy konektor Firecrawl odmawia, czytam strony `node scripts/firecrawl.mjs scrape <url> --format markdown`** i dopiero gdy i to zawiedzie, piszę „nie sprawdzono".
**Kto:** — Code (dane, strona)

## 2026-11-30 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-11-30.md` (PDF u Marka). Mail „Zadania bez właściciela — 30.11.2026" (id `01a22b9e`): 65 pozycji — Piotr 5, Marek 20, Code 39, Cowork 1 (tydzień temu 48; żadna z trzech decyzji z 23.11 bez odpowiedzi). Archiwum: 9 wpisów → `materialy/dziennik-archiwum-2026-11.md`. Kamienie: 1 = 2 z 3 (bez zmian; Performers 24 pending za 359,93 zł), 2 = 2 sklepy, 3 = **28,9/dzień** (7 dni, Black Friday; okno 28 dni **12,8**), 4 = 903 (odczyt z 06.11, 24 dni). Kliknięcia z Polski 202: huby 160, strona główna 35, artykuły 1, prezentowniki 0; ChatGPT 64%. Boty 4 509 → 5 453; reguła z 02.11 czwarty tydzień bez wyjątku. Zamknięte dziś przez Kontrolera 4 pozycje (5011174 — tekst 0058; INSIDERS10 i kupon Allegro — okna minęły; progi Cyber Monday — Radar rozstrzygnął; zrzuty 25.11). ↻ dopisane przy: Smyk (Radar 17.11), Messi (Łowca 17.11), panel GSC, kontrola w przeglądarce, 80122/80123, 11381, konwencja zamknięć Radaru. Pozycje poniżej są nowe.

**Scout 30.11 odpalił się 05:05 (SUCCEEDED), ale do 09:33 nie zostawił commita — trzeci taki przebieg w listopadzie (15.11, 22.11, 30.11); w pozostałe dni commit „Scout: nowości" wchodzi 04:08–04:15 UTC.**
**Mamy?** — częściowo: nie wiadomo, czy Scout nic nie znalazł (wtedy brak commita jest w porządku), czy przebieg padł po SUCCEEDED; prompt Scouta nie każe zostawiać śladu przy pustym dniu.
**Zrobić:** — sprawdzić w sesji Scouta przebieg z 30.11; jeśli pusty dzień — dopisać do promptu jedną linię: przy zerze nowości wpis „## <data> · SCOUT · Bez nowości" w dzienniku, żeby Kontroler odróżniał pusty dzień od awarii.
**Kto:** — Marek (panel)
↻ 2026-12-07 (Kontroler): w tygodniu 01–07.12 Scout zostawił commit każdego dnia (7/7, fala 2027), więc 30.11 był najpewniej pustym dniem; zostaje tylko prośba o linię „Bez nowości" w prompcie — niska pilność.
→ zamknięte 14.12.2026 (Kontroler): Scout zostawił commit każdego dnia od 01.12 (14/14); 30.11 był pustym dniem, linia „Bez nowości" w prompcie nie jest warta osobnej pozycji.

**Hub `/zestaw/10698/` — najczęściej klikany hub tygodnia (10 kliknięć, 9 do Smyka przez ChatGPT) — ma ostatni crawl Google z 10.09 (81 dni); `/zestaw/42179/` (4 kliknięcia) z 27.10; kolejka indeksacji oznacza ODŚWIEŻENIE tylko dla hubów działów (`/serie/` 16 dni, `/prezentowniki/` 17 dni).**
**Mamy?** — częściowo: huby zaindeksowane, ale Google trzyma wersję sprzed Black Friday; `kolejka-indeksacji.mjs` nie bierze hubów już zaindeksowanych.
**Zrobić:** — w `scripts/kolejka-indeksacji.mjs` dopisać regułę ODŚWIEŻENIE także dla hubów `/zestaw/` z ≥3 polskimi kliknięciami w 7 dniach (lista z `kliki-raport.mjs`, `top_sety`) i crawlem starszym niż 30 dni; maks. 3 takie adresy dziennie, żeby nie wypychać nowych tekstów.
**Kto:** — Code (skrypt)
→ zamknięte 07.12.2026 (Kontroler): Google sam odwiedził 10698 03.12 (crawl po 84 dniach) i 21368 03.12; reguła ODŚWIEŻENIE dla klikanych hubów zostaje jako pomysł bez pozycji — kolejka ma dziś 15 adresów dziennie i limit GSC, nowe teksty mają pierwszeństwo.

**Tekst `/artykuly/lego-botanicals-na-poczatek-2027-roku-piwonie-storczyk-galazki-wisni/`: 83 wyświetlenia w Google na pozycji 2,3 (fraza „lego piwonie" — 77 wyświetleń, pozycja 2,2) i 0 kliknięć w tygodniu 21–28.11.**
**Mamy?** — częściowo: stoimy na podium, snippet nie zachęca — tytuł i opis nie mówią nic o piwoniach wprost (numer, cena, data), czego szuka ta fraza.
**Zrobić:** — przejrzeć `title` i `description` tego tekstu pod frazę „lego piwonie" (numer zestawu 11532/11533, cena katalogowa, data premiery w opisie); bez zmiany treści.
**Kto:** — Code (strona)
↻ 2026-12-07 (Kontroler): nadal aktualne — tydzień 28.11–05.12: 28 wyświetleń na pozycji 2,9 (fraza „lego piwonie" 25, pozycja 2,8), nadal 0 kliknięć; wyświetlenia spadają, więc okno na poprawkę snippetu się zamyka.
↻ 2026-12-14 (Kontroler): 14 dni 28.11–12.12: 31 wyświetleń na pozycji 3,6, 0 kliknięć — wyświetlenia spadły z 83 do 31, okno się zamknęło; pozycja do zamknięcia przy następnym przebiegu, jeśli nic się nie zmieni.
→ zamknięte 21.12.2026 (Kontroler): okno się zamknęło — wyświetlenia spadły z 83 (21–28.11) do 31 (28.11–12.12), 0 kliknięć; bez poprawki snippetu, jak zapowiedziano 14.12.
