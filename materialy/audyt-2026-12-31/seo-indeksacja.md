# Audyt 31.12.2026 — pozycjonowanie i indeksacja tylkoklocki.pl

Tylko odczyt. Repo `audyt` = origin/main `4a5976bb`. Build z 31.12 w `scratchpad/wt-proto/dist`
(10 682 plików HTML, w tym `404.html`). Odczyty 31.12 10:40–12:10 UTC:

- skan `dist/` własnym skryptem (`scratchpad/audyt/skan_dist.py`): robots, canonical, title,
  description, H1, JSON-LD, alt, linki wewnętrzne, głębokość BFS, mapy witryn;
- Search Console API (`webmasters.readonly`, ten sam klucz co `scripts/gsc-raport.mjs`), zapis
  wyłącznie do scratchpadu: `gsc-28-90.json` (sumy, frazy, strony, urządzenia, kraje, typy
  wyników, wymiar data za 90 dni), `inspekcja-probka.json` (URL Inspection, 100 adresów);
- GA4 przez `scripts/ga4-raport.mjs --dni 28` (stdout → `ga4-28.json`);
- `materialy/statystyki/2026-11-01…12-31.json` (63 dzienne zrzuty), `zestawy-gsc.json` + 4 kopie
  tygodniowe, `materialy/indeksacja/historia.json` i `kolejka.md`;
- `curl` na produkcję (nagłówki, czasy, przekierowania, 20 losowych adresów z sitemap, `/img/?w=`);
- Firecrawl: 4 wyszukiwania z lokalizacją Polska (8 kredytów).

Punkt odniesienia: `materialy/audyt-2026-11-06/seo-indeksacja.md` i `audyt-2026-11-06.md` („Liczby").
Dane GSC mają 2 dni opóźnienia — ostatni pełny dzień to 29.12.

---

## Najważniejsze

1. **Wyświetlenia w Google ×3,5, kliknięcia stoją.** 28 dni (02–29.12): **16 kliknięć, 1 614
   wyświetleń, CTR 1,0%, poz. 13,0**; poprzednie 28 dni: 15 / 1 201 / poz. 15,1; audyt 06.11
   (08.10–04.11): 6 / 460 / poz. 23,6. 90 dni: 40 / 3 337 wobec 20 / 642 w poprzednich 90.
   Szczyt tygodniowy 23–29.11 (484 wyśw.), od 14.12 spadek: 381 → 296 → 168 (tydzień niepełny).
2. **Widoczność jest, kliknięć nie ma, bo wygrywają sklepy.** Frazy z nazwą zestawu stoją na
   poz. 1–7 z zerowym CTR: „lego snoopy” 74 wyśw./poz. 5,4/0 kl., „lego huntrix” 28/1,4/0,
   „lego 21368” 18/6,2/0, „szczeniak buldoga francuskiego lego” 18/4,3/0, „lego 75449” 11/4,9/0.
   W top 10 na „lego 21368 cena” każdy wynik (Planeta, zklocków, Allegro, Media Expert, Ceneo,
   promoklocki…) ma title zaczynający się od „LEGO 21368” i cenę w opisie; nasz title to
   „LEGO Fistaszki: Buda Snoopy’ego (21368) – cena i promocje”. Rekomendacja 5.4 z 06.11 (numer
   na początku) niewdrożona: **3 z 2 593** hubów ma numer na początku title.
3. **Indeks hubów nie drgnął od 06.11.** Losowa inspekcja 70 hubów z `sitemap-zestawy.xml`:
   **11 w indeksie (16%)**, 24 „noindex” ze starego odczytu (wszystkie crawl wrzesień 2026),
   23 „wykryta, niezindeksowana”, 6 zeskanowane-niezindeksowane, 6 nieznane. 06.11 było 14/60 (23%).
   Strony poza hubami: 24 z 30 w indeksie. Szacunek: ok. **640 z 2 881 indeksowalnych (22%)**.
   Panel GSC „Strony” ostatnio odczytany 06.11 (903) — **55 dni bez odczytu**.
4. **Kolejka indeksacji działa (91% zgłoszonych w indeksie), ale 55% grudniowych zgłoszeń to
   powtórki**, bo Google nie odwiedził adresu po zgłoszeniu (Cowork nie kliknął albo limit).
   465 zgłoszeń w grudniu = 215 adresów. Pula hubów, które Google trzyma jako „noindex” z września,
   to ok. 34% × 2 593 ≈ **880 adresów** — przy 15 dziennie to 2 miesiące.
5. **`lastmod` nadal codziennie na 80% hubów**: 2 067 z 2 572 dat w `sitemap-zestawy.xml` to 31.12.
   Google nie wraca na huby (mediana crawla zaindeksowanych hubów 52 dni; 24 z 70 nieodwiedzone od
   września) — sygnał z mapy jest szumem. Rekomendacja z 06.11 niewdrożona.
6. **ChatGPT 1 206 sesji vs Google 21 (GA4, 28 dni)** — 06.11 było 310 vs 36. AI ×3,9, Google −42%.
   Bing 45 sesji (22). Marka: **0 wyszukiwań „tylkoklocki” w 28 dniach** w GSC.
7. **Sezonowe strony zbiorcze wiszą z zeszłym rokiem.** `/wycofania/` ma title „Wycofania LEGO 2026”
   (139 wyśw., poz. 11,1, 0 kl.; w poprzednich 28 dniach 3 kl.), a top 10 na „lego wycofane 2027”
   to już klockinews, fanklocków, klockoradar z listami 2027. `/kalendarz-promocji-lego/`:
   „Kalendarz promocji LEGO 2026: wrzesień–grudzień”. `/black-friday-lego/` → 404 (plan ~15.10
   w `architektura-seo.md`). `/zapowiedzi-lego-2027/` (4 908 słów) — „zeskanowana, niezindeksowana”,
   crawl 29.11; na „lego nowości 2027” top 10: lego.com, fanklocków ×3, Planeta, klockinews,
   faniklocków, promoklocki, zklocków — nas brak.
8. **Strony serii wypadły z wyników**: 86 wyśw./18 stron (XI) → 7 wyśw./4 strony (XII). Inspekcja:
   `/serie/super-mario/`, `/serie/harry-potter/`, `/serie/duplo/` „zeskanowana, niezindeksowana”.
   `/serie/city/` to 1,47 MB HTML i 1 097 linków do hubów, większość do noindex.

---

## 1. Ruch i trend

### 1.1 Google (GSC API, 31.12)

| Okno | Zakres | Kliknięcia | Wyświetlenia | CTR | Pozycja |
|---|---|---:|---:|---:|---:|
| 28 dni | 02–29.12 | **16** | **1 614** | 1,0% | 13,0 |
| poprzednie 28 | 04.11–01.12 | 15 | 1 201 | 1,2% | 15,1 |
| audyt 06.11 (28 dni) | 08.10–04.11 | 6 | 460 | 1,3% | 23,6 |
| 90 dni | 01.10–29.12 | 40 | 3 337 | 1,2% | 15,4 |
| poprzednie 90 | 03.07–30.09 | 20 | 642 | 3,1% | 18,4 |

Tygodnie (pon., kliknięcia / wyświetlenia): 05.10 0/107 · 12.10 2/122 · 19.10 2/113 · 26.10 2/94 ·
02.11 1/168 · 09.11 3/216 · 16.11 4/236 · **23.11 5/484** · 30.11 4/462 · 07.12 6/455 · 14.12 3/381 ·
21.12 4/296 · 28.12 (2 dni) 1/168.

- Urządzenia 28 dni: mobile 12 kl. / 1 054 wyśw. / poz. 8,5; desktop 4 / 547 / poz. 22,0.
  Mobile rankuje o 13 pozycji wyżej — tam są wyniki produktowe.
- Kraj: Polska 1 548 z 1 614 wyśw.
- Typy wyników (90 dni): web 40/3 337; grafika 1/104; wiadomości 0/6; Discover 0.
  Fragmenty produktu 28 dni: 2 kl., 143 wyśw., poz. 42,8 (06.11, 90 dni: 244 wyśw., 0 kl.).
- Frazy: 378 fraz / 829 wyśw. — **49% wyświetleń bez frazy (anonimizacja)**. Podział wyśw.
  z frazą: nazwa zestawu/licencji 62%, numer zestawu 31%, operatory (scrapery) 3% (06.11: 20%),
  „cena/ile kosztuje” 2%, prezenty 1%, promocje 1%, wycofania 0,2%, nowości 0,1%, marka 0%.
- Top strony 28 dni (kl./wyśw./poz.): `/` 3/49/17,9; `/artykuly/lego-insiders-jak-dziala-program…/`
  1/44/13,0; `/zestaw/76473/` 1/34/2,5; `/artykuly/lego-smart-play-72118…/` 1/21/7,4;
  `/artykuly/historia-kalendarzy-adwentowych…/` 1/19/5,9; `/zestaw/43017/` 1/10/2,8;
  `/kalendarz-promocji-lego/` 1/9/7,7. Bez kliknięć: `/wycofania/` 0/139/11,1; `/zestaw/21368/`
  0/122/5,2; `/zestaw/72537/` 0/115/2,0; `/zestaw/11506/` 0/46/5,5.
- Według typu strony (kl./wyśw./stron z wyśw.): huby **6/900/144** (poprz. 1/443/82); artykuły
  **6/455/75** (6/351/53); `/wycofania/` 0/139 (3/160); serie **0/7/4** (0/86/18); główna 3/49 (4/58);
  prezentowniki 0/3/2; deale 0 (sekcja ma noindex poza 3 stronami).
- Huby z wyświetleniami: 144 z 2 593 indeksowalnych (5,6%); **2 449 hubów ma 0 wyświetleń**.
  Top 10 hubów = 435 z 900 wyśw. (`zestawy-gsc.json`). Kopie tygodniowe: 07.12 92 huby/538 wyśw.,
  14.12 118/740, 21.12 119/877, 28.12 138/909, 31.12 144/900 — liczba widocznych hubów rośnie
  o ~13 tygodniowo.

### 1.2 Inne źródła (GA4, 28 dni, `properties/550318964`)

| Źródło | Sesje | 06.11 (28 dni) |
|---|---:|---:|
| chatgpt.com / ai-assistant | **1 206** | 310 |
| bing / organic | 45 | 22 |
| google / organic | **21** | 36 |
| duckduckgo / organic | 9 | – |
| (direct) | 1 824 | 6 147 (boty) |

Sesje razem 3 188. Google to 0,7% sesji, ChatGPT 38%. Perplexity i inne asystenty nie występują
w top 12 źródeł (nie sprawdzono dalej — raport GA4 zwraca 12 źródeł).

### 1.3 Kliknięcia do sklepów (Cloudflare, `blob6 = human`, 7 dni, z Polski)

08.11 **49** · 15.11 39 · 22.11 65 · 29.11 156 · 06.12 256 · 13.12 265 · 20.12 **832** (z 1 892
„human” — 1 060 spoza PL to fale botów 19 i 22.12, które przeszły filtr; udokumentowane przez
Kontrolera 21 i 28.12, reguła z 27.12) · 27.12 90 · 31.12 **39**. Liczby 28-dniowe (2 860 „human”)
są zawyżone przez te fale. Sezon dał ×5 wobec listopada, po świętach wróciło do poziomu z 08.11.

---

## 2. Indeksacja

### 2.1 Build 31.12 wobec 06.11

| | 06.11 | **31.12** |
|---|---:|---:|
| stron HTML | 10 149 | **10 682** |
| indeksowalne / noindex | 2 179 / 7 970 | **2 881 / 7 801** |
| huby `/zestaw/` wszystkie / indeksowalne | 9 940 / 1 972 | **10 361 / 2 593** |
| artykuły / serie / prezentowniki / nowości / deale (indeksowalne) | 70 / 71 / 22 / 13 / 21 | **165 / 71 / 21 / 14 / 3** |
| URL-i w mapach | 2 177 | **2 880** |
| w indeksie wg panelu GSC | 903 (odczyt 06.11) | **nie odczytano od 06.11** |

Deale: 31 z 34 ma noindex — reguła „zakończony deal = noindex” (`src/lib/deal-zakonczony.js`,
D12 z 06.11) działa zgodnie z zamiarem; sekcja `/deale/` → 301 na `/promocje-lego/`.
Mapy: 7 plików + indeks, 2 880 adresów = dokładnie indeksowalne minus `/polityka-prywatnosci/`;
0 adresów noindex w mapach. GSC: 0 błędów, 0 ostrzeżeń, pobrania 26–29.12, `indexed: 0`
(znana wada API). 20 losowych adresów z mapy na produkcji: **20 × 200**, 0,20–0,44 s.

### 2.2 Inspekcja losowej próbki (31.12, 100 adresów)

| Typ | W indeksie | „noindex” (stary odczyt) | Wykryta, niezindeks. | Zeskanowana, niezindeks. | Nieznana |
|---|---:|---:|---:|---:|---:|
| Huby z mapy (70) | **11 (16%)** | **24 (34%)** | 23 (33%) | 6 | 6 |
| Pozostałe (30) | **24 (80%)** | 0 | 0 | 6 | 0 |
| 06.11: huby (60) | 14 (23%) | 17 (28%) | 22 | 0 | 7 |

- Wszystkie 24 huby „noindex” mają ostatni crawl z **września 2026** (np. 10793, 76232, 71429,
  10781, 21354, 60474). Google nie wrócił od 3,5 miesiąca, więc nie wie, że strony się otworzyły.
- Wiek crawla hubów w indeksie: 1, 18, 26, 26, 33, 33, 39, 43, 58, 118, 118 dni. Stron pozostałych:
  mediana 27 dni.
- „Zeskanowane, niezindeksowane” poza hubami: `/serie/super-mario/` (crawl 14.12),
  `/serie/harry-potter/` (06.12), `/serie/duplo/` (16.10), `/nowosci/sierpien-2026/`,
  `/nowosci/marzec-2026/`, `/artykuly/historia-licencji-lego-poczatki/` (28.11).
- Fragmenty rozszerzone: 11 z 11 zaindeksowanych hubów = „Product snippets + Breadcrumbs”.
  Canonical Google = nasz w 100 przypadkach.

Ekstrapolacja: ok. 410 hubów (95% CI ok. 200–650) + ok. 230 pozostałych ≈ **640 z 2 881 (22%)**.
06.11 szacunek wynosił 650–700 z 2 179 przy panelu 903. Indeksowalnych przybyło 700,
w indeksie — nie widać przyrostu. **Nie sprawdzono** liczby z panelu „Strony” (wymaga przeglądarki).

### 2.3 Kolejka „Poproś o zindeksowanie” (`historia.json`, `kolejka.md`)

- 79 dni, 1 116 zgłoszeń, **502 unikalne adresy; 456 (91%) dziś w indeksie**. Zgłoszone
  w listopadzie: 167 z 181 w indeksie; w grudniu: 190 z 215.
- **Grudzień: 465 zgłoszeń, 215 adresów — 258 (55%) to powtórki** (adres wraca, bo Google go nie
  odwiedził po zgłoszeniu; skrypt traktuje to jako „Cowork nie kliknął”). W listopadzie 424 → 181.
- Dziś (31.12): 15 adresów, w tym 10 PILNE (premiery I 2027) i 5 powtórek z 30.12. Sprawdzono
  159 adresów z budżetu 2 000; kandydaci: wykryte 93, nieznane 63, zeskanowane 2, noindex 1.
- Pamięć PASS (rek. 5.1 z 06.11) wdrożona: 1 037 adresów ze stanem, PASS 801 (huby 523, inne 278),
  wykryte 135, nieznane 64, zeskanowane-nie 35. Ale kolejka **nie dociera do ~880 hubów ze starym
  odczytem noindex** — w dzisiejszym przebiegu widzi 1 taki adres, bo sprawdza 159 adresów dziennie
  w kolejności „liczba sklepów”, a nie „wiek ostatniego crawla”.

### 2.4 Co blokuje

1. Brak popytu Google na crawl hubów: lastmod bez wartości informacyjnej (80% dat = dziś),
   47% hubów (1 219 z 2 593) ma ≤1 link z indeksowalnej strony (tylko lista serii), listy serii
   po 1–1,5 MB z ~1 000 linków, w większości do noindex (10 826 linków z indeksowalnych stron
   do 7 799 hubów noindex).
2. Limit 15 ręcznych zgłoszeń dziennie i 55% powtórek — realnie ~7 nowych adresów dziennie.
3. Szablonowość hubów z kartą (06.11, pkt 1.4) — **nadal nie sprawdzono** podobieństwa tekstów
   (n-gramy). 23 z 70 „wykrytych, niezindeksowanych” i 6 „zeskanowanych, niezindeksowanych” to
   sygnał, że Google część hubów ocenia i odrzuca.

---

## 3. Techniczne SEO — lista problemów z dowodami

| # | Problem | Dowód | Waga |
|---|---|---|---|
| T1 | **Title hubów bez numeru na początku i bez ceny** | 3 z 2 593 zaczyna się od „LEGO <nr>”; wzorzec w `src/pages/zestaw/[nr].astro:285` (` – cena i promocje` / ` – ceny`); SERP „lego 21368 cena” — 10/10 konkurentów z numerem na przodzie, zklocków w opisie „możesz kupić za 238,79 zł… o 30%” | W |
| T2 | **`lastmod` zmienia się codziennie** | 2 067 z 2 572 dat w `sitemap-zestawy.xml` = 2026-12-31; `src/lib/sitemapy.js` (lastmod = data ostatniej oferty) | W |
| T3 | **Sezonowe tytuły z 2026** | `/wycofania/` „Wycofania LEGO 2026 – pełna lista (EOL)”; `/kalendarz-promocji-lego/` „Kalendarz promocji LEGO 2026: wrzesień–grudzień”; `/black-friday-lego/` 404 | W (sezon) |
| T4 | **Listy serii 1–1,5 MB, linki do archiwum noindex** | `/serie/city/` 1 470 KB (cf-cache MISS, 0,46 s), 1 097 linków do hubów; `/serie/star-wars/` 1 380 KB; `/wycofania/` 852 KB; `/serie/duplo/`, `/harry-potter/`, `/super-mario/` „zeskanowane, niezindeksowane” | Ś–W |
| T5 | **Brak `gtin13` w Product** | JSON-LD huba 10374: `sku`, `brand`, `offers` (AggregateOffer), bez `gtin13`; `src/data/ean.json` ma ~6 800 kodów; `grep gtin src/` — 0 trafień | Ś |
| T6 | **Kanibalizacja „promocje lego”** | home: title „Promocje LEGO dziś – prawdziwe rabaty”, H1 „Prawdziwe promocje na klocki LEGO…”; `/promocje-lego/`: „Promocje LEGO – rabaty liczone od cen katalogowych”; bez zmian od 06.11; w top 10 na „promocje lego” (lego.com, Planeta, ME, FB, fanklocków, MediaMarkt, Pepper, Empik, Proshop) nas brak | Ś |
| T7 | **E-E-A-T**: `/o-nas/` 112 słów, bez JSON-LD; brak `Organization`/`Person` (home ma tylko `WebSite`); autor z `AUTOR` na wszystkich 165 Article + 21 prezentownikach | skan JSON-LD; `src/layouts/Artykul.astro:57,131`; `grep Organization\|Person\|sameAs src/` — 0 | Ś |
| T8 | **`llms.txt` 503 KB** (06.11: 366 KB), 2 815 linii, 2 594 wpisy hubów; `/llms-full.txt` → 404 | `curl`; `dist/llms.txt` | Ś (dla AI) |
| T9 | **Brak nagłówka `Strict-Transport-Security`** | nagłówki `/`: `cf-cache-status`, `cache-control: public, max-age=0, must-revalidate`, NEL, `alt-svc` — bez HSTS | N |
| T10 | Hub bez ukośnika → **307** zamiast 301 | `/zestaw/10359` → 307 → `/zestaw/10359/` (jak 06.11) | N |
| T11 | Alias Venatora: sierota, canonical na inny adres, duplikat title | `/deale/deal-75367-venator-ponizej-2000/` — jedyne 2 odstępstwa canonical poza `/404.html` (06.11 zalecane 301) | N |
| T12 | Duplikaty description: 8 grup / 21 stron; description < 70 zn.: 20 (10 poniżej 50) | „Dziś bez rabatu: od 24,99 zł w 1 sklepie…” ×5 (breloki 854xxx); `/zestaw/910069/` 21 zn. „LEGO 910069 Fisherman”; `/zestaw/40799/` 34 zn. | N |
| T13 | Title > 60 zn.: 39 (max 64), > 70: 3 | np. `/zestaw/45520/` 64 zn. | N |
| T14 | 69 z 71 stron serii bez `BreadcrumbList` (jak 06.11); `/o-nas/`, `/polityka-prywatnosci/` bez JSON-LD | skan | N |
| T15 | Cienkie strony: `/serie/cutelings/` 176 słów, `/serie/shrek/` 355, `/serie/horizon-adventures/` 359, huby BDP 910069–910073 419–436 słów | skan | N |

Co jest w porządku: canonical na 10 682 stronach (100%), 0 duplikatów title wśród indeksowalnych,
0 stron z H1 ≠ 1 (poza `/404.html`), 0 obrazów bez `alt`, 0 błędnych bloków JSON-LD, 0 sierot
w mapach, 0 noindex w mapach, głębokość ≤3 dla 2 850 z 2 881 (31 na głębokości 4), `lang="pl"` wszędzie
(hreflang niepotrzebny), robots.txt (`Disallow: /idz/`, wskazuje indeks map), przekierowania
http/www/`/sitemap.xml` 301, `/img/?w=` działa (260 → WebP 13,5 KB, 440 → 30 KB, `x-obraz-zrodlo: r2`;
szerokości spoza listy 130/260/440/600/880/1200 oddają oryginał 1 200 px / 136 KB), czasy odpowiedzi
0,13–0,46 s, HTML z cache brzegu (HIT). JSON-LD per typ: huby Product 2 593 + BreadcrumbList 2 593
+ FAQPage 2 539; artykuły Article 165 + Breadcrumb 165 + FAQ 49; prezentowniki Article 21 + ItemList 18
+ FAQ 21; serie ItemList 70; nowości ItemList 14 + Breadcrumb 14; home WebSite.
Wdrożone z 06.11: pamięć PASS w kolejce (5.1), „Podobne zestawy z serii” na hubie (część 5.2),
noindex dla zakończonych deali (D12), `/nowosci/styczen-2027/` (2 632 słowa) i `/marzec-2027/`.

---

## 4. Treść — czego szukają ludzie, a czego nie mamy

Z GSC (28 dni) i z SERP (Firecrawl, PL):

| Potrzeba | Co widać | Czego brakuje |
|---|---|---|
| **„lego <numer>” / „lego <nazwa>”** (93% wyśw. z frazą) | poz. 1–7, CTR 0: snoopy 74, huntrix 28, 11506 20, 21368 18, buldog 18, 75449 11, 75448 8, revuelto 7, 21582 5, 71872 5 | snippet, który konkuruje ze sklepem: numer na początku title, najniższa cena i rabat w title/description („LEGO 21368 Buda Snoopy’ego – od 239 zł (−30%), 16 sklepów”) — T1 |
| **„lego wycofane 2027” / EOL** | `/wycofania/` 139 wyśw., 0 kl., title z 2026; top 10: klockinews (#1, #8), fanklocków (#2), klockoradar (#4, #7 — osobne strony per miesiąc), FBM, Brick Fanatics | title i H1 „Wycofania LEGO 2027”, podział na miesiące (07.2027, 12.2027) jak klockoradar, lżejsza strona (852 KB) |
| **„lego nowości 2027” / zapowiedzi** | `/zapowiedzi-lego-2027/` niezindeksowana (crawl 29.11, lastmod 10.12); top 10: fanklocków ×3, Planeta, klockinews, faniklocków, promoklocki, zklocków | realna aktualizacja 2× w tygodniu z widoczną datą, link z menu i strony głównej, zgłoszenie po każdej aktualizacji (jest w kolejce jako PILNE) |
| **„promocje lego” / „lego promocja”** | 8 wyśw., 1% fraz; top 10 same sklepy + Pepper + grupa FB + fanklocków | jedna strona docelowa (`/promocje-lego/`), strona główna pod markę — T6; argument „rabat od ceny katalogowej” jako unikalny, ale potrzebuje linków z zewnątrz |
| **prezenty / wiek** | „lego prezent” → `/prezentowniki/` poz. 49; 9 wyśw. w klasie prezentów; mamy `lego-dla-7-latka` i `lego-za-200-zl-dla-10-latka` | strony „lego dla 5/6/8/9/12-latka”, „dla nastolatka”, „dla dorosłego” (rek. 5.7 z 06.11, niewdrożona); sezon XI–XII minął — publikować do IX 2027 |
| **kalendarz adwentowy 2027** | 3 wyśw. trafiają na artykuł o F1 43057 (poz. 38,7); `deal-kalendarze-adwentowe-lego-2026` ma noindex (zakończony) | evergreen `/kalendarze-adwentowe-lego/` z rokiem w title, zamiast deala z noindex |
| **„ile kosztuje” / cena** | „ile kosztuje” 6 wyśw. poz. 10,8, „cena” 3/9,3 — frazy ucięte (anonimizacja) | w FAQ huba pytanie „Ile kosztuje LEGO <nr>?” z odpowiedzią liczbową (jest FAQPage na 2 539 hubach — sprawdzić treść pytań) |
| **marka** | 0 wyszukiwań „tylkoklocki” | podpis źródła w cytowaniach AI, social, PR (5.12 z 06.11) |

Tempo publikacji: artykuły 16 (VIII), 21 (IX), 24 (X), 49 (XI), **55 (XII)**; 75 ze 165 miało
wyświetlenia w 28 dniach, artykuły dają 6 z 16 kliknięć. Artykuły wchodzą do indeksu w dni
(crawl mediana 27 dni dla stron poza hubami), huby — nie. Treść, która rankuje, to teksty
„jak działa / historia / co wiadomo” (Insiders 44 wyśw., kalendarze adwentowe 19, Smart Play 21).

Szybkie wygrane w klasycznym sensie (poz. 8–20, ≥3 wyśw., bez operatorów) są nieliczne:
„lego eevee” 8 wyśw./13,5; „ile kosztuje” 6/10,8; „lego 21070” 6/9,7; „lego grand hotel” 5/19,6;
„lego 77084” 4/13,0; „olifant lego” 3/11,0. Większy potencjał jest w CTR na poz. 1–7 (pkt T1).

---

## 5. AI search (ChatGPT, Perplexity, Bing)

Co już działa (dowody):
- GA4: ChatGPT 1 206 sesji / 28 dni, 100 s na sesję (Google 21 sesji). Bing 45 sesji, 336 s/sesję.
- `llms.txt` z zasadami czytania danych, zakazem cytowania `/idz/`, listą działów, artykułów,
  prezentowników i 2 594 hubów; generowany przy każdym buildzie (`src/pages/llms.txt.js`).
- Dane strukturalne: Product + AggregateOffer (cena od/do, liczba ofert, dostępność) na 2 593 hubach,
  FAQPage na 2 539, Article + dateModified na tekstach; w nagłówku huba zdanie-fakt
  („od 194,47 zł w 3 sklepach −22% Allegro”), które modele cytują.
- Strony sezonowe mają `dateModified` (`/wycofania/` 28.12, `/zapowiedzi-lego-2027/` 10.12).

Czego brakuje:
- **Bing Webmaster Tools + IndexNow** — ChatGPT search i Copilot czerpią z indeksu Bing; IndexNow
  jest tylko wzmianką w komentarzu `scripts/lista-do-indeksacji.mjs`, brak klucza i wysyłki po
  buildzie. **Nie sprawdzono**, czy domena jest w Bing Webmaster (brak dostępu w sesji).
- Krótki `llms.txt` (zasady + działy + evergreen) i pełna lista w `llms-full.txt` (rek. 5.11
  z 06.11; plik rośnie: 366 → 503 KB).
- `Organization` (logo, `sameAs`, `contactPoint`) na stronie głównej i `Person` dla autorów —
  modele i Google składają z tego „kim jest źródło”; `/o-nas/` ma 112 słów.
- `gtin13` z `ean.json` — dopasowanie do produktu w Zakupach Google, Bing Shopping i u asystentów.
- Monitoring cytowań: w GA4 nie widać Perplexity/Gemini/Copilot (poza top 12 albo brak) —
  dodać raport źródeł z filtrem `ai|perplexity|copilot|gemini|claude` do `ga4-raport.mjs` i do
  dziennego zrzutu (`panel-statystyki.mjs`).
- Podpis marki w danych: w `llms.txt` i w FAQ zdanie „źródło: tylkoklocki.pl, stan na <data>”,
  żeby cytat niósł nazwę (0 wyszukiwań marki w Google).

---

## 6. Działania — według wpływu i kosztu

Wpływ W/Ś/N, koszt N (godziny) / Ś (1–3 dni) / W (tydzień+).

| # | Działanie | Wpływ | Koszt | Zrobić | Kto |
|---|---|---|---|---|---|
| 1 | **Title i description hubów pod SERP sklepowy** | W | N | wzorzec `LEGO <nr> <nazwa> – od <cena> zł (−<rabat>%) w <n> sklepach`; bez oferty: `LEGO <nr> <nazwa> – cena katalogowa, premiera, porównanie`; H1 bez zmian; description z najniższą ceną i datą; w `src/pages/zestaw/[nr].astro:285` | Code (decyzja wzorca: Marek) |
| 2 | **`lastmod` tylko przy realnej zmianie** | W | N | w `src/lib/sitemapy.js`: data = max(import karty/opisu, zmiana najniższej ceny ≥5%, zmiana statusu EOL/premiery); nie „ostatnia oferta”; po wdrożeniu pierwsza mapa będzie miała stare daty — to pożądane | Code |
| 3 | **Kolejka: priorytet „stary odczyt noindex” i więcej sprawdzeń** | W | N | w `kolejka-indeksacji.mjs` sprawdzać dziennie 600–800 adresów (budżet 2 000), huby sortować po wieku crawla z `historia.json` (najstarsze/„brak” pierwsze), stany „noindex” i „unknown” przed „discovered”; raport dzienny: ile powtórek | Code |
| 4 | **Klikanie kolejki codziennie, z potwierdzeniem** | W | N | 55% powtórek w XII = adresy nieklikane; codzienne 15 kliknięć w GSC + wpis „zgłoszono N, limit przy M” (instrukcja w `kolejka.md`); gdy nie da się codziennie — Marek raz dziennie z telefonu | Cowork / Marek |
| 5 | **Strony sezonowe na 2027** | W (sezon) | N | `/wycofania/` → „Wycofania LEGO 2027” + sekcje per miesiąc (07.2027, 12.2027) + „jeszcze w 2026”; `/kalendarz-promocji-lego/` → „2027: styczeń–…”; `/zapowiedzi-lego-2027/` aktualizacja 2×/tydz. z datą; wszystkie trzy jako ODŚWIEŻENIE w kolejce w każdy poniedziałek | Code (dane) + Piotr (wstępy) |
| 6 | **Odczyt panelu GSC „Strony”** (liczba w indeksie, przyczyny, 404, „zeskanowane”) | W (wiedza) | N | wg `materialy/gsc-checklista-2026-09-15.md`, raz na 2 tygodnie, wynik do `materialy/indeksacja/gsc-strony-<data>.md`; ostatni z 06.11 | Cowork / Marek |
| 7 | **Bing Webmaster Tools + IndexNow** | W (AI) | N–Ś | dodać domenę (import z GSC), klucz IndexNow w `public/`, skrypt po buildzie wysyłający zmienione adresy (`scripts/indexnow.mjs`), raport w zrzucie dziennym | Marek (konto) + Code |
| 8 | **Lżejsze listy serii** | Ś–W | Ś | na `/serie/<x>/` linkować wprost huby indeksowalne i bieżące (≤150), archiwum na `/serie/<x>/archiwum/` (noindex, follow) albo stronicowanie; to samo dla `/wycofania/` (852 KB) | Code |
| 9 | **`gtin13` + `Organization` + `Person`** | Ś | N | `gtin13` z `ean.json` w Product; `Organization` (nazwa, logo, url, sameAs: FB/IG/TikTok) na home; `Person` dla Piotra i Marka z `/o-nas/#autor`; `/o-nas/` rozbudowane do ~600 słów o metodologii cen (rek. 5.6 z 06.11) | Code + Marek/Piotr (biogramy) |
| 10 | **Strona główna pod markę, `/promocje-lego/` pod frazę** | Ś | N | home: „tylkoklocki.pl – ceny, promocje i wycofania LEGO liczone od cen katalogowych”; H1 o serwisie; `/promocje-lego/` zostaje jedyną stroną na „promocje LEGO” | Code (zgoda: Marek) |
| 11 | **Krótki `llms.txt` + `llms-full.txt`** | Ś (AI) | N | zasady + działy + 20 hubów evergreen + linki do `llms-full.txt` (pełna lista); podpis źródła z datą w obu | Code |
| 12 | **Prezentowniki wiekowe** (5/6/8/9/12-latek, nastolatek, dorosły) + evergreen `/kalendarze-adwentowe-lego/` | Ś | Ś | 7 stron wg wzoru `lego-dla-7-latka`, publikacja do końca IX 2027; kalendarze adwentowe jako stała strona z rokiem w title zamiast deala | Piotr (treść) + Code (szablon) |
| 13 | **Test szablonowości kart** | Ś (diagnoza) | N | policzyć powtarzalne zdania (n-gramy 8+) w `karty_setow.json` wśród hubów „wykryta/zeskanowana, niezindeksowana” vs zaindeksowanych; jeśli >30% wspólnych — przeredagować schemat karty | Code |
| 14 | **Monitoring źródeł AI** | Ś | N | w `ga4-raport.mjs` osobna sekcja `ai` (chatgpt, perplexity, copilot, gemini, claude); w `panel-statystyki.mjs` zapis dzienny; tydzień do tygodnia u Kontrolera | Code |
| 15 | HSTS, 301 zamiast 307 dla adresów bez ukośnika, 301 dla aliasu Venatora, BreadcrumbList na seriach, 21 duplikatów description, 20 krótkich description, 39 title > 60 zn. | N | N | HSTS w `public/_headers` (`max-age=31536000`); 307→301 i alias w `_redirects`/workerze (dotyka przekierowań — pytanie przed pushem); description breloków z nazwą zestawu | Code (zgoda na przekierowania: Marek) |
| 16 | **Linki zewnętrzne i marka** | W (długo) | W | „Indeks cen LEGO w Polsce” (miesięczny raport: średni rabat od RRP, liczba wycofań) jako materiał dla mediów; wpisy na forach/grupach AFOL z linkiem do `/wycofania/` i kalendarza; profile social z linkami do hubów (06.11 rek. 5.12 — bez zmian) | Marek |

### Czego potrzebuję od Marka

1. **Panel Search Console** — odczyt „Strony” (Cowork wg checklisty) albo dostęp do przeglądarki
   z GSC; API nie podaje liczby w indeksie.
2. **Bing Webmaster Tools** — konto/weryfikacja domeny (import z GSC trwa minutę) i klucz IndexNow.
3. **GA4** — działa z obecnym kluczem (usługa 550318964); nic nie trzeba.
4. **Narzędzie do pozycji konkurencji** (Senuto/Ahrefs/Semrush) — brak; wtyczki ahrefs/similarweb
   w sesji nieautoryzowane. Bez tego pozycje konkurencji liczę z Firecrawl (przybliżenie SERP).
5. **Klucz PageSpeed Insights API** — 06.11 wspólny projekt zwracał 429; CWV **nie sprawdzono**.
6. Decyzje: wzorzec title hubów (dz. 1), strona główna pod markę (dz. 10), przekierowania 301 (dz. 15).

### Nie sprawdzono

Liczba stron w indeksie z panelu; przyczyny „zeskanowana, niezindeksowana” dla hubów (treść vs
budżet) — bez testu n-gramów; Core Web Vitals; stan domeny w Bing; podobieństwo kart; ruch z
Perplexity/Gemini poza top 12 źródeł GA4.

Pliki robocze: `scratchpad/audyt/skan_dist.py`, `dist-idx.json`, `gsc_odczyt.mjs`, `gsc-28-90.json`,
`gsc_inspekcja.mjs`, `inspekcja-probka.json`, `ga4-28.json`, `probka20.txt`.
