# Audyt 31.12.2026 — afiliacje, ceny i dostępność, brakujące opisy

Stan repo: gałąź `audyt` = `origin/main` @ `4a5976bb`. Tylko odczyt: żaden plik repo nie został zmieniony.
Skrypty repo uruchomione wyłącznie w trybach odczytu: `prowizje-raport.mjs --dni 30/90`, `kliki-raport.mjs --dni 30`,
`diagnoza.mjs` (realne wywołania), `oferty-przeterminowane.mjs --sucho`. Własne odczyty: SQL do Analytics Engine
(dataset `idz_kliki`, te same zapytania co `kliki-raport.mjs` plus filtr `blob5='PL'`), `curl` na 12 kart produktów.
Punkt odniesienia: `materialy/audyt-2026-11-06/afiliacje.md` i `ceny-oferty-spojnosc.md` (stan 06.11).

Nie sprawdzono (brak API albo klucza w kontenerze): panele Allegro Affiliate, SalesMasters (x-kom/al.to), webePartners
(Planeta Klocków), Awin (Proshop), Admitad; kliknięcia liczone po stronie Tradedoublera (skrypt czyta tylko transakcje).

---

## Najważniejsze (w jednym ekranie)

1. **Pieniądze ruszyły, ale wyłącznie w Empiku i Media Expercie.** 90 dni: Performers (ME) **5 zatwierdzonych 254,40 zł
   + 42 oczekujące 185,91 zł**; Tradedoubler **35,56 EUR** (Empik 18 tr., Media Markt 1, Ceneo 10 mikro). 30 dni: TD 29,70 EUR
   (Empik 13 tr./1 061 EUR obrotu, 2,42 %), Performers 24 oczekujące 82,12 zł. Adtraction (Smyk, Egmont): 0 od początku pomiaru.
   Razem zmierzone 90 dni ≈ **590–640 zł** (254 zł zatwierdzone + 186 zł pending + ~150 zł z EUR) wobec ~63 zł w audycie 06.11.
2. **Ruch ludzki z PL: 1 347 kliknięć w 30 dniach (45/dzień), 1 976 w 90 dniach** — 06.11 było 200/28 dni. Szczyt 13–17.12
   (139–179/dzień, 207 różnych zestawów, referery z ChatGPT), po 21.12 spadek do 3–18/dzień. Ostatnie 7 dni: **39**.
   Empik 699 (52 %), Allegro 180, Media Expert 147, Smyk 133, LEGO.com 65, x-kom 53, Lidl 43, MediaMarkt 24, PK 3.
3. **Empik — nr 1 w kliknięciach — pokazuje ceny systematycznie niższe niż sklep.** `weryfikacja_ofert.json` od 18.12:
   z 47 sprawdzonych kart Empiku **40 ma inną cenę, 39 wyżej na stronie, mediana +34 zł**; od początku pomiaru 145 zmian
   na 187 kart (136 drożej). Zrzut Empiku to ręczny skill w przeglądarce Marka; w grudniu robiony 07.12 → 22.12 → 30.12,
   czyli w szczycie sezonu (12–17.12) tabele miały ceny Empiku sprzed 5–10 dni.
4. **Bez prowizji idzie 15 % polskich kliknięć** (Smyk 133 + LEGO.com 65 z 1 347). Smyk linkuje wprost na kartę (decyzja
   28.08), Adtraction 0 transakcji; LEGO.com — odmowa Rakuten 15.09. Marek 31.12: „pierwszą sprawdzę w panelu" (test deeplinku).
5. **Rejestr afiliacji stoi od 07.11** (`afiliacje_rejestr.json`, `zaktualizowano: 2026-11-06`): nie ma w nim zatwierdzeń
   Performers (16.11, 21.12), transakcji Media Markt, programu Ceneo.pl 300324, stawki Lidla 4 %, ani wyników testu Smyka.
   `diagnoza.mjs` co tydzień zgłasza „ROZJAZD" Ceneo (TD ACCEPTED vs `zakonczony`) — zadanie z 09.11 (Code) wciąż otwarte.
6. **Filtr botów puszcza fale z list:** 30 dni „human" spoza PL = 1 563 (BR 308, ID 133, TR 94…), z czego 1 063 z refererem
   `/wycofania/` i 326 z `/nowosci/` (fale 19.12 i 22.12). Reguła z 27.12 (`worker.js`) to zamyka; od 27.12 odrzuciła 162.
   Te kliknięcia poszły do Allegro (543), Empiku (411) i Performers (245) — psują CR w panelach sieci.
7. **Opisy: luka praktycznie zamknięta.** 1 507 z 1 560 śledzonych zestawów ma kartę P07 (97 %), wszystkie **144 huby
   z wyświetleniami Google w 28 dniach mają kartę**. Czeka 30 pozycji w kolejce dla Piotra (najstarsza 09.11), w tym
   10294 Titanic i 10316 Rivendell — jedyne drogie zestawy bez karty. 280 zestawów ma dubel (karta + nasz opis).
8. **Kody rabatowe wygasłe**: wszystkie 6 wpisów w `kody_rabatowe.json` mają `do` ≤ 30.11.2026 (ostatnia zmiana 20.11);
   ME Black-Weeksowe kody nie były odświeżane w grudniu, choć ME był najtańszy m.in. na 43018 (199 zł 24.12).

---

## A. Afiliacje

### A1. Tabela sklepów (stan 31.12.2026)

Kliki = ruch ludzki z Polski (`blob6='human' AND blob5='PL'`), okna 7 / 30 / 90 dni. Transakcje z API (TD w EUR; Performers
i Adtraction w PLN). Linki = wpisy w `redirects.json`.

| Sklep | Sieć / program | Status w rejestrze | Status w API (diagnoza 31.12) | Prowizja (zmierzona) | Linki | Kliki PL 7/30/90 | Transakcje 30 d | Transakcje 90 d |
|---|---|---|---|---|---:|---|---|---|
| Empik | Tradedoubler 289664 | aktywny | ACCEPTED | **2,42 %** efekt. (1 275 EUR obrotu / 30,84 EUR) | 5 215 | 7 / **699** / 862 | 13 tr., 25,65 EUR (0 zatw.) | 18 tr., 30,84 EUR (3 zatw.) |
| Media Expert | Performers 1860 | aktywny | ok (API) | 2 % (kat. LEGO); zatwierdzanie ~60 dni | 996 | 8 / 147 / 338 | 24 pending, 82,12 zł | **5 zatw. 254,40 zł** + 42 pending 185,91 zł + 1 odrzucona |
| Allegro | własny program (+ TD 288386) | aktywny | TD ACCEPTED | nieznana (panel); TD 1,03 % | 7 907 (2 kampanie: 7 356 + 551) | 11 / 180 / 308 | **nie sprawdzono** (brak API) | nie sprawdzono; IX wg panelu 10,08 zł |
| Smyk | Adtraction (Smyk PL) | aktywny, **bez prowizji** (28.08) | ok (API), feed=false | 2,10 % nominalnie, **0 zmierzone** | 704 (wprost smyk.com) | 2 / 133 / 174 | 0 | 0 |
| LEGO.com | Rakuten | odmowa 15.09 | — | — | 1 142 (wprost) | 6 / 65 / 99 | — | — |
| x-kom | SalesMasters (`sm=Y74rgdCO`) | aktywny | — (brak API) | **nie odczytana** (panel nigdy nie czytany) | 590 (zrzut 30.12: 382 ceny; 19.10 było 726) | 1 / 53 / 82 | nie sprawdzono | nie sprawdzono |
| Lidl | Tradedoubler 298327 | aktywny | ACCEPTED | 4,00 % (1 tr. 06.11; w 90 dniach 0 nowych) | 119 | 1 / 43 / 60 | 0 | 0 |
| MediaMarkt | Tradedoubler 229227 | aktywny | ACCEPTED | 1,50 % (1 tr., 269,75 EUR → 4,05 EUR) | 211 | 2 / 24 / 34 | 1 tr., 4,05 EUR | 1 tr. |
| Planeta Klocków | webePartners | aktywny | — (brak API) | 3 % nominalnie, 0 zmierzone (panel 06.11) | 1 937 | 1 / 3 / 8 | nie sprawdzono | nie sprawdzono |
| Ceneo | TD 385881 (zakończony 03.11) / **300324 „Ceneo.pl"** | zakonczony | **ACCEPTED (Ceneo.pl)** | mikro: 10 tr. = 0,67 EUR (90 d) | 1 835 (martwe pdt.*) | 0 / 0 / 11 | 0 | 10 tr., 0,67 EUR |
| Egmont | Adtraction | aktywny | ok | 6 % | 0 (0 użyć w `src/pages`) | 0 | 0 | 0 |
| al.to | SalesMasters | aktywny | — | ok. 2 % | 0 | 0 | — | — |
| RTV Euro AGD | TD 118512 | odrzucony 03.09 | REJECTED | — | 0 | 0 | — | — |
| Proshop | Awin | **wyslane 19.08** (134 dni bez odpowiedzi) | nie sprawdzono | 3 % nominalnie | 0 | 0 | — | — |
| Amazon.pl | Associates | do zgloszenia | — | — | 0 (4 wzmianki w tekstach, bez linku afil.) | 0 | — | — |
| Zalando / Komputronik / Erli / dadada | Awin / Admitad / TD / BuyBox | do zgloszenia (od sierpnia) | — | — | 0 | 0 | — | — |

Źródła: `prowizje-raport.mjs --dni 30/90` (31.12), SQL `idz_kliki`, `diagnoza.mjs` 31.12, `redirects.json`, `afiliacje_rejestr.json`.

**Porównanie z 06.11:** przychód 90-dniowy ~56 zł → ~600 zł; kliknięcia PL 28-dniowe 200 → 1 347; Media Expert z „0 konwersji"
zrobił się najlepiej płacącym programem (problem z 06.11 był po stronie `getStats` liczącego tylko zatwierdzone — poprawione
07.11 w `prowizje-raport.mjs`). Empik: CR 13 tr. / 699 klik. = **1,9 %** (06.11 szacowano 6–7 % na n=4); ME: 24 pending / 147 = 16 %
(to konwersje liczone u nich, nasze kliknięcia to 82–94 % ich licznika).

### A2. Jak działa link (`src/worker.js`, linie 103–290)

- `/idz/<sklep>/<nr>` → wpis z `redirects.json`, a bez wpisu fallback: LEGO karta produktu, x-kom wyszukiwarka + `sm=`,
  Allegro strona główna w kampanii, Smyk deeplink Adtraction do kategorii, Empik wyszukiwarka w deeplinku TD, Ceneo zwykły
  link na wyszukiwarkę (nadpisuje też martwe `pdt.tradedoubler.com` z `redirects.ceneo`), reszta `sklepy.json → szukaj`.
- `?idz=odrzucony` = **filtr botów**: klik bez poprawnego referera z naszej domeny (albo spoza PL z listy/strony głównej,
  reguły 02.11 i 27.12) nie idzie do sieci, tylko wraca na hub `#ceny` z komunikatem. 30 dni: **98 133 boty / 2 910 human / 29 test**.
- **SubID nie jest używany w żadnej sieci**: Empik 0 linków z `epi=`, Lidl/MediaMarkt 0 z `epi(`, Media Expert stały
  `aff_sub=tylkoklocki` (996/996). Nie da się więc z paneli odczytać, który hub/artykuł sprzedaje. To tani krok do zrobienia
  w `zrzut-redirects.mjs`/`ceneo-feed.mjs` (dokleić numer zestawu) — bez dotykania workera.
- `rel`: `relLinku()` daje `nofollow` dla LEGO i Smyka, `sponsored` reszcie (`src/lib/oferty.js` 231–251). **Dalej nienaprawione
  z 06.11 (P2.5):** `remark-linki-sklepow.mjs` ma `REL_DOMYSLNY = 'sponsored nofollow noopener'` dla każdego `/idz/` w markdownie
  (także LEGO i Smyk). **P2.6 też nie:** `src/pages/polityka-prywatnosci*` wymienia tylko Rakuten (1 trafienie), żadnej sieci,
  z której realnie korzystamy.

### A3. Gdzie tracimy pieniądze (30 dni, kliknięcia PL)

| Wyciek | Skala | Dowód | Co zrobić |
|---|---|---|---|
| Smyk bez trackera | 133 klik. (10 %) | `redirects.smyk` → wprost `smyk.com/pl/pl/p/…`; Adtraction 0 tr. od 08.2026; test produkcyjny 28.12 (DZIENNIK) | test deeplinku w panelu Adtraction (Marek, zadeklarowane 31.12); przy „nie" — rejestracja w netSalesMedia (plan B z rejestru) |
| LEGO.com bez programu | 65 klik. (5 %) | odmowa Rakuten 15.09; GA4 pokazało audyt Rakutena 7–14.09 | ponowne zgłoszenie dopiero przy stabilnych >1 000 klik./mies. i stronie „o nas"; alternatywa: Dognet/Takeads (rejestr) |
| Empik — zaniżone ceny w tabelach | 699 klik., 40/47 kart z inną ceną | `weryfikacja_ofert.json` od 18.12 (39 drożej, mediana +34 zł) | zrzut co tydzień bez wyjątku + weryfikacja top-50 klikanych zestawów Empiku codziennie zamiast losowych 20 |
| Allegro: najniższa stawka, krótkie cookie, dwie kampanie | 180 klik.; feed = podzbiór marketplace'u (Radar 19.12: Rivendell 1 689 vs 1 979 u nas) | `redirects.allegro`: `utm_campaign` 39967a61… ×7 356 i 497662bc… ×551; prowizja nieznana | Cowork: odczyt panelu Allegro (stawka, które kampanie żyją); rozważyć notkę „oferta z programu partnerskiego" |
| Performers: 42 pending 185,91 zł, cykl ~60 dni | — | `prowizje-raport.mjs --dni 90`; decyzja Marka 16.11 „nie pilnujemy" | nic — raportować tygodniowo |
| x-kom bez stawki i z malejącym pokryciem | 53 klik.; 726 cen (19.10) → 382 (30.12) | rejestr `xkom`; commity zrzutów | Cowork/Marek: jeden odczyt panelu SalesMasters (`/prowizje`, saldo); zrzut x-komu pełny, nie częściowy |
| Boty w sieciach | 1 563 klik. „human" spoza PL / 30 d | SQL: referer `/wycofania/` 1 063, `/nowosci/` 326 | zrobione 27.12 (reguła w workerze); sprawdzić w panelu Performers, czy nie zgłaszają jakości ruchu |
| Programy bez linków | Egmont 6 % (0 użyć), al.to | grep `src/pages` | Egmont do prezentowników (komiksy SW/HP); al.to niepotrzebne |
| Zgłoszenia „od miesięcy" | Proshop 134 dni „wysłane", Erli/Komputronik/Zalando/dadada „do zgłoszenia" od 08.2026 | rejestr | Marek: ping do Awin o Proshop albo wycofanie; Erli (TD, cookie 60 dni) zgłosić po sprawdzeniu feedu pod LEGO |
| Amazon.pl | 0 w danych; konkurencja (fanklockow) linkuje Amazon w każdym zestawieniu | DZIENNIK 26.11, 04.12 — decyzja wciąż otwarta | Marek: decyzja tak/nie; przy „tak" Associates bez API (ręczne linki w artykułach) |

### A4. Czy Ceneo ma wrócić

- Fakty: TD program **300324 „Ceneo.pl" ACCEPTED** (diagnoza 31.12; CPS 385881 zakończony 03.11). W 90 dniach 10 transakcji
  po 0,07 EUR = **0,67 EUR**, w 30 dniach 0. Kliknięcia PL do Ceneo: 11 w 90 dniach, 0 od 11.11 (wiersz wyłączony D1 06.11,
  `SKLEPY_WYLACZONE = {'ceneo'}` w `src/lib/sito-ofert.js`).
- Dane: 1 835 martwych linków `pdt.tradedoubler.com` w `redirects.ceneo` (worker nadpisuje je wyszukiwarką), 1 808 cen Ceneo
  z 27.10 w `oferty_feed` (ukryte sitem 14 dni).
- Ocena: **nie wracać jako sklep**. Ceneo to porównywarka — zarabia 0,07 EUR za klik przekazany dalej, a w tabeli psuje
  „najniższą cenę" (dwa fałszywe alarmy Radaru 12.12 i 10.11 wynikały właśnie z tego). Jedyny sensowny użytek: **feed Ceneo jako
  źródło danych** (ceny referencyjne min/max dla hubów bez ofert), bez wiersza i bez linku — ale to wymaga sprawdzenia, czy
  program 300324 ma w TD feed produktowy (`feedy.json` zna tylko fid 256472 z programu 385881). Decyzja: Marek; sprawdzenie
  feedu: Code (jeden GET do `productFeeds` z `TD_TOKEN`).
- Porządki niezależne od decyzji: wpisać 300324 do rejestru i uznać w `diagnoza.mjs` parę „ACCEPTED / zakonczony" za zgodną
  (zadanie Code z 09.11).

### A5. Do czego ma dostęp sesja Code, a co wymaga Coworka/Marka

| Dostęp | Code (API/klucze, sprawdzone 31.12) | Cowork / Marek (przeglądarka) |
|---|---|---|
| Tradedoubler | transakcje (Publisher API, OAuth password), lista programów, feedy produktowe (`TD_TOKEN`) | panel: saldo, wypłaty, stawki per kategoria, deeplinki Ceneo.pl 300324, zgłoszenie Erli |
| Performers | kliki, konwersje ze statusami (HasOffers) | panel: powód odrzucenia 1 konwersji, jakość ruchu, pełny feed LEGO (mail do opiekuna) |
| Adtraction | programy, transakcje, feedy (Egmont) | generator deeplinków Smyk PL + test w przeglądarce |
| Cloudflare Analytics Engine | kliknięcia per sklep/zestaw/kraj/referer | — |
| Search Console | tak (gsc-raport, gsc-zestawy) | — |
| Allegro Affiliate | **brak API** | panel: prowizja, kampanie 39967a61/497662bc, konwersje |
| SalesMasters (x-kom/al.to) | brak API; x-kom odrzuca ruch serwerowy (curl 403) | panel `salesmasters.x-kom.pl/prowizje` — **nigdy nie odczytany** |
| webePartners | brak API | panel (06.11: 2 798 klik., 0 tr.) |
| Awin / Admitad / Amazon | brak kont w kontenerze | panele i zgłoszenia |
| Empik, x-kom ceny | 403 „Just a moment" z kontenera | zrzut lokalną przeglądarką (skille `klocki-ceny-empik/xkom`) |

---

## B. Ceny i dostępność

### B1. Liczby bazowe (31.12.2026)

- `sety.json`: **1 560** zestawów śledzonych; `oferty_feed.json`: 9 408 numerów, 7 258 z ≥1 ceną; `katalog.json`: 10 346 pozycji
  (977 `dostepny`, 9 369 `eol`); `wycofania.json`: 439 wpisów (228 „wycofany", 210 z terminem, 1 odwołany).
- Z 1 560 śledzonych **1 541 ma ≥1 aktualną ofertę** (sito 14 dni, bez Ceneo), **19 ma 0**: 7 to EOL/wycofane (m.in. 10335,
  40894, 76313), **12 to premiery 2027 / BDP / GWP** (77094, 50028, 50029, 50038, 910069–73, 43058, 30762…) — wiersz pusty
  jest tu poprawny, nie błąd.
- 76313 (17 klik. PL w 90 d) ma dziś pusty hub: LEGO 439,99 z 24.11 i Lidl 319,99 z 14.10 odpadły sitem — przykład zestawu
  z ruchem, który stracił wszystkie oferty.

### B2. Świeżość ofert per sklep (wiek najnowszej oferty na zestaw, dni)

| Sklep | Zestawów | Mediana | Maks | >7 dni | >14 dni (ukryte) | >30 dni | Źródło odświeżania |
|---|---:|---:|---:|---:|---:|---:|---|
| Allegro | 1 448 | 0 | 0 | 0 | 0 | 0 | feed, Łowca codziennie (30/30 dni grudnia commit w `oferty_feed`) |
| Empik | 1 381 | 1 | 1 | 0 | 0 | 0 | **zrzut ręczny** (07.12, 22.12, 30.12 — przerwa 15 dni) |
| LEGO.com | 1 127 | 2 | 93 | 205 | 205 | 101 | Dane wt (katalog lego.pl); 205 starych = zestawy znikające z listingu |
| Planeta Klocków | 599 | 0 | 0 | 0 | 0 | 0 | feed, codziennie |
| x-kom | 378 | 1 | 1 | 0 | 0 | 0 | zrzut ręczny 30.12 (382 ceny; 19.10: 726) |
| Media Expert | 297 | 0 | 0 | 0 | 0 | 0 | feed codziennie (podzbiór: 297 z 1 560) |
| Smyk | 280 | 2 | 2 | 0 | 0 | 0 | `smyk-odswiez.mjs` wt (+pt wyłączony od 14.12); 704 karty w mapie, **0/152 premier 2027** |
| MediaMarkt | 202 | 23 | 79 | 140 | 128 | 71 | feed TD co wtorek (29.12); 128 ofert już ukrytych |
| Lidl | 123 | 25 | 100 | 87 | 82 | 52 | feed TD codziennie; asortyment sezonowy — 82 ukryte |

Ofert **pokazywanych** (przeszły sito) a starszych niż 7 dni: Lidl 10, MediaMarkt 24 — reszta zero. `oferty-przeterminowane.mjs
--sucho`: **414 ofert >14 dni** siedzi w `sety.json` (06.11 było 39) — strona ich nie pokazuje, ale dane „udają ofertę".
`wazne_do` nie jest używane (0 ofert).

### B3. Zgodność z ceną na żywo (curl 31.12, 12 kart)

| Sklep | Zestaw | U nas | Na stronie | Wynik |
|---|---|---|---|---|
| Planeta Klocków | 76459 / 43282 / 42231 | 71,60 / 71,60 / 639,99 (31.12) | 71,60 / 71,60 / 639,99 | 3/3 zgodne |
| Lidl | 75443 / 11039 | 55,90 / 31,99 (31.12) | 55,90 / 31,99 | 2/2 zgodne |
| MediaMarkt | 10344 / 10280 | 80,99 / 165,99 (29.12) | 80,99 / 165,99 | 2/2 zgodne |
| Smyk | 31384 | 83,79 (29.12) | 83,79 | zgodne |
| Smyk | 42176 | 559,00 (29.12) | **„Produkt niedostępny"** | niezgodne (wyprzedany w 2 dni) |
| Empik | 42686 / 77117 | 203,99 / 41,99 (30.12) | HTTP 403 (Cloudflare) | nie da się z kontenera |
| x-kom | 60527 | 229,99 (30.12) | HTTP 403 | nie da się z kontenera |

Do tego systematyczny pomiar z Firecrawla (`weryfikacja_ofert.json`, 341 kart od 27.10): Empik 145 zmian / 187 (136 drożej),
MediaMarkt 16/31 (wszystkie drożej), x-kom 21/30 (20 drożej), Smyk 5/46, Lidl 4/14, LEGO 3/33 + 11 niedostępne.
**Wniosek:** feedy dzienne (Allegro, PK, ME) i TD (Lidl, MM) są wiarygodne; **sklepy ze zrzutów ręcznych (Empik, x-kom)
są przeciętnie zaniżone**, bo cena w sklepie rośnie między zrzutami, a tabela trzyma starą.

### B4. Ceny katalogowe (RRP)

- `rrp_potwierdzone.json`: 1 280 wpisów (write-once). **378 zestawów ma RRP w `sety.json`, ale bez potwierdzenia** w tym pliku
  (tam RRP pochodzi z katalogu/Scouta). **36 zestawów bez RRP z żadnego źródła i bez `bez_rrp`** — to niemal wyłącznie
  saszetki 2027 (30737–30761), 11391/11394/11098/11100, 42245/42248, 43057–43059, 67021, 71055, 75463/75464 (premiery
  styczniowe bez polskiego cennika) oraz 66813, 77094. Przy 1 stycznia wejdą na strony z pustym nagłówkiem RRP.
- `ceny_baza.json`: 1 282 zestawy, `_meta.zaktualizowano = 2026-10-12` mimo zapisów z 24.12 (pole meta nieutrzymywane);
  282 śledzone zestawy bez wpisu.

### B5. Status „w sprzedaży" vs EOL

- Pole `eolLego` nie istnieje; status liczy `src/lib/status.js` z `wycofania.json` (kiedy=„wycofany") + `katalog.json`
  (status) + `lego_pl_widziano` (listing 14 dni).
- 1 351 śledzonych bez wpisu „wycofany"; z nich **386 ma w katalogu `status: eol`** — ale **0** z nich ma aktualną ofertę
  LEGO.com i 0 było na listingu lego.pl w 14 dniach, więc to zestawy, które LEGO już nie sprzedaje, a sklepy mają zapasy
  (badge „w sprzedaży + EOL" — zgodnie z zasadą). Odwrotnych sprzeczności (wycofany u nas, a LEGO sprzedaje) **0**.
- Spójność jest dobra; jedyna szara strefa to 386 zestawów z etykietą „brak w lego.pl" bez potwierdzenia EOL — temat Scouta,
  nie błąd danych.

### B6. Kody rabatowe

`kody_rabatowe.json` (`zaktualizowano 2026-11-20`): ME `R0211-301126` do 30.11 (41 zestawów), `BW3010-0511` do 05.11,
x-kom `black-weeks1–5` do 25.10–22.11. **Wszystkie 6 wygasłe, żaden aktywny na 31.12.** `me-kody.mjs` uruchamia Code
„na żądanie" (scripts/README) — w grudniu nikt go nie uruchomił, a akcja ME z gratisem 43018 (do 31.12) była opisana
tylko w kalendarzu. Jeśli ME ma styczniowe kody, tabele pokażą cenę „po kodzie" bez kodu (albo cenę sprzed kodu — zależnie
od feedu), czyli dokładnie to, przed czym plik ma chronić.

---

## C. Opisy i treść

### C1. Pokrycie kartami P07

| Zbiór | Razem | Karta P07 | Tylko opis generowany / persony | Nic |
|---|---:|---:|---:|---:|
| `sety.json` (śledzone) | 1 560 | **1 507 (97 %)** | 53 | 0 |
| katalog `dostepny` | 977 | 934 (96 %) | 30 | 13 |
| huby z wyświetleniami Google 28 d (`zestawy-gsc.json`, 144 stron, 900 wyśw., 6 klik.) | 144 | **144** | 0 | 0 |

- `karty_setow.json`: 2 620 kart, z czego 1 113 dla zestawów spoza `sety.json` i 1 684 dla EOL wg katalogu (Piotr opisuje
  także archiwum). `opisy.json` (7 712 generowanych tekstów) nie zmienia się od 31.08 — to teksty z katalogu, nie Piotra.
- **Dubel: 280 zestawów ma kartę i jednocześnie nasz `opis` w `sety.json`** (arkusz kolejki: 94 „dubel — wyczyścić nasz opis";
  różnica wynika z filtra roczników 2020–2026 w arkuszu). Zadanie czyszczenia nikt nie wykonuje.
- Arkusz `kolejka-redakcyjna.xlsx` (11.12): 910 wierszy — gotowe 785, dubel 94, do person 14, nasz opis czeka na kartę 12,
  **do opisania 5** (5007061, 88013, 5007851, 854114, 854115 — bundle, silnik PF, puzzle, breloki: do pominięcia).
  Priorytet w `kolejka-redakcyjna.py` = najwyższa cena katalogowa, roczniki 2020–2026, status `dostepny`.

### C2. Czego brakuje (lista do zrobienia)

**„Huby z ruchem Google bez karty" — lista pusta** (0 z 144). Zamiast niej realne luki:

1. **Drogie zestawy bez karty (jedyne dwa):** 10294 Titanic (RRP 2 899,99, 3 oferty, 1 klik PL/90 d), 10316 Rivendell
   (2 149,99, 3 oferty; 19.12 Radar porównywał jego cenę z fanklockow). Oba w `sety.json`, bez karty P07, bez wpisu w kolejce
   (rok 2021/2023 → tylko generowany opis).
2. **Kolejka `nowosci-do-opisania.json`: 30 pozycji bez karty** (269 pozycji ogółem, 239 już ma kartę), najstarsza 09.11,
   wg miesiąca dopisania XI: 11, XII: 19. Treść: 40179 Mosaic, 30762, 75478 Y-Wing (premiera 01.2027), 5× Braille 40655/
   40656/40722–24, 40914/40918/5010881 (GWP), **16 saszetek 2027** (30737–30761), 50028/50029/50038. Z tego sensowne dla Piotra:
   75478, 50029, 50038, 50028, 40914, 40918 (reszta to polybagi i Braille — niski priorytet).
3. **Premiery 1 stycznia 2027 (152 zestawy):** karty ma większość (grudniowe paczki Piotra 05–06.12 i 20.12), ale 36 zestawów
   bez RRP (B4) i 0 ofert Smyka / 94 x-komu / 133 Empiku (DZIENNIK 29–30.12) — tu brakuje **danych**, nie tekstów.
4. **Serie z zestawami `dostepny` bez żadnego artykułu (po `zestawy:`) i bez prezentownika:** Gadżety (12), **One Piece (10)**,
   Sonic (6), Power Functions (6), Bluey (5), Education (4), Nike x LEGO (2), Zelda (1), Shrek (1), Looney Tunes (1).
   One Piece i Sonic to licencje z realnym popytem — reszta nieistotna. 48 serii ma zestawy dostępne; 21 prezentowników
   pokrywa 13 serii.
5. **Zestawy z największym ruchem afiliacyjnym (90 d, PL):** 10374 (68), 11384 (63), 31218 (33), 42212 (30), 10328 (30), 42704 (29),
   60470 (25), 42179 (23), 31168 (23), 21595 (22) — wszystkie mają kartę; żaden z top 10 nie ma własnej recenzji w `/artykuly/`
   poza 11384 (artykuł o zwierzętach 10.12). To kandydaci na recenzje/„pod lupą", bo ruch tam już jest (ChatGPT).

### C3. Produkcja tekstów

- `/artykuly/`: **165 plików .md**; kategorie: Recenzje 44, Aktualności 42, Premiery 42, Historyczne 17, Rankingi 7, Poradniki 6,
  Prezentownik 3, Porównania 2, Kalendarze 2. Z `zestawy:` 132, bez 33. Mediana 1 030 słów. Pole `autor` nie występuje
  (165/165 → JSON-LD bierze `AUTOR` z `config.js`; autorstwo Piotra nie jest oznaczone na stronie).
- Wg miesiąca publikacji: VIII 16, IX 21, X 24, **XI 49, XII 55**.
- **Tempo Piotra** (commity „Teksty Piotra ze skrzynki" + „Karty P07"): IX ≈ 100 kart (1 099 → 1 199), X 524 karty + 7 tekstów,
  **XI 722 karty + 61 tekstów, XII 185 kart + 79 tekstów** (pozycje tekstowe ze skrzynki — część to aktualności i poprawki,
  w repo przybyło 55 artykułów). Grudzień: przesunięcie z kart na artykuły, bo kolejka kart się wyczerpała.

---

## Proponowane działania (według wpływu)

| # | Działanie | Zrobić | Kto | Czego potrzeba |
|---|---|---|---|---|
| 1 | **Empik: ceny zgodne ze sklepem** (52 % kliknięć, 39/40 zmian „drożej") | zrzut Empiku **co tydzień bez przerw** (skill `klocki-ceny-empik`, poniedziałek) + `weryfikacja-ofert.mjs` codziennie na 50 najczęściej klikanych zestawach Empiku (lista z `idz_kliki`), nie na losowych | Marek (zrzut) + Code (lista top-50 do skryptu) | decyzja Marka o budżecie Firecrawla (~50 kredytów/dzień) |
| 2 | **Smyk: tracker albo jasny status** (133 klik./mies. bez prowizji) | wygenerować deeplink Smyk PL w panelu Adtraction i kliknąć; „tak" → Code owija `redirects.smyk` w workerze; „nie" → rejestracja wydawcy w netSalesMedia | Marek (test, zadeklarowany 31.12) → Code | wynik testu |
| 3 | **Rejestr afiliacji na bieżąco** (stoi od 07.11) | dopisać: Performers 5 zatw./42 pending, MM 1 tr., Ceneo.pl 300324, Lidl 4 %, x-kom 382 cen, Smyk test; `diagnoza.mjs`: para ACCEPTED/zakonczony = zgodna | Code | nic |
| 4 | **SubID w linkach** (dziś 0 — nie wiemy, co sprzedaje) | `epi=<nr>` w linkach TD (Empik, Lidl, MM) i `aff_sub2=<nr>` w Performers, budowane w `zrzut-redirects.mjs` / `ceneo-feed.mjs`; worker bez zmian | Code | zgoda Marka (zmiana w mapach linków, nie w workerze) |
| 5 | **Decyzja Amazon.pl** (konkurencja linkuje w każdym zestawieniu, u nas 0 danych) | tak/nie; przy „tak" konto Associates i ręczne linki w artykułach dealowych, bez tabel (brak API) | Marek | decyzja |
| 6 | **Kody rabatowe** (6/6 wygasłe) | `me-kody.mjs` w cyklu tygodniowym (wtorek, Dane wt) zamiast „na żądanie"; x-kom kody przy zrzucie | Code (prompt runnera) | nic |
| 7 | **Panele bez API — jeden odczyt kwartalny** | SalesMasters `/prowizje` (stawka x-kom, nigdy nie czytana), Allegro (stawka, 2 kampanie), webePartners, Awin (Proshop 134 dni) | Cowork | prompt z 12.10 (kroki 2–4, 6) |
| 8 | **Ceneo: nie jako sklep; sprawdzić feed 300324** | GET `productFeeds` dla programu 300324; jeśli jest — tylko dane referencyjne dla hubów bez ofert, bez wiersza | Marek (decyzja) + Code (GET) | decyzja |
| 9 | **Porządki w danych** | `oferty-przeterminowane.mjs` na ostro (414 ofert >14 dni); 280 dubli opis+karta wyczyścić; `_meta` w `ceny_baza.json`; 36 zestawów bez RRP — `rrp_potwierdzone` po 1.01 z lego.pl | Code | dla RRP: Firecrawl ~36 kredytów |
| 10 | **Treść: recenzje tam, gdzie jest ruch** | „pod lupą"/recenzje dla top-10 klikanych (10374, 31218, 42212, 10328, 42704, 60470, 42179, 31168, 21595); karty 10294 Titanic i 10316 Rivendell; pierwszy tekst One Piece | Piotr (karty, recenzje) + Code (lista) | lista top-10 z `idz_kliki` co tydzień w raporcie Kontrolera |
| 11 | **`rel` i polityka prywatności** (zaległe P2.5/P2.6 z 06.11) | `remark-linki-sklepow.mjs` bierze `rel` z `relLinku()`; polityka wymienia TD, Performers, Adtraction, webePartners, SalesMasters, Allegro | Code (po akceptacji treści przez Marka) | akceptacja tekstu polityki |
| 12 | **Zgłoszenia zalegające** | Proshop: ping do Awin albo zamknąć jako „bez odpowiedzi"; Erli (TD, cookie 60 dni) po sprawdzeniu feedu pod LEGO; Egmont 6 % do 2 prezentowników | Marek (Awin/TD) + Code (feed Erli, Egmont) | logowanie do paneli |

Czego potrzebuję od Marka/Coworka, żeby domknąć „nie sprawdzono": odczyt panelu SalesMasters (stawka x-kom, saldo),
panelu Allegro (stawka, konwersje XII, status kampanii 497662bc…), webePartners (XII), Awin (Proshop); decyzje: Ceneo (A4),
Amazon (5), budżet Firecrawla na weryfikację Empiku (1), zgoda na SubID (4).
