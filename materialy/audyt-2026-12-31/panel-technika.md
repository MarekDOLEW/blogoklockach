# Audyt: panel wewnętrzny i stan techniczny tylkoklocki.pl

Stan na 31.12.2026 ok. 12:15 PL, gałąź `audyt` = `origin/main @ 4a5976bb`. Tylko odczyty
(GET) produkcji i API; nic nie zmieniono w repo. Każdy wniosek z dowodem (plik:linia,
polecenie, odpowiedź serwera). Gdzie sprawdzić się nie dało — napisane „nie sprawdzono".

---

## CZĘŚĆ A — PANEL `panel.tylkoklocki.pl`

### A1. Jak jest zbudowany (z kodu)

| Pytanie | Odpowiedź | Dowód |
|---|---|---|
| Skąd dane | **Tylko z repo w chwili builda.** `panel/build.mjs` czyta `src/data/*.json` (sety, oferty_feed, karty_setow, katalog, weryfikacja_ofert, kody_rabatowe, afiliacje_rejestr), `DZIENNIK.md`, `redakcja/skrzynka.json`, `materialy/` (zadania-cykliczne.md, routine-prompty.md, statystyki/*.json, zestawy-gsc.json, nowosci-do-opisania.json, indeksacja/, kontroler-*.md, lista-opisow-dla-piotra-*.xlsx, social/rejestr.json), `.claude/skills/klocki-social/SKILL.md` i `git log -n 400`. Generuje 11 stron HTML + `dane/*.json` do `panel/dist/`. | `panel/build.mjs` 59–99, 135–167, 480–487; komentarz w nagłówku: „Panel nie ma własnej bazy" |
| Brak GitHub API / KV / D1 | Żadnego wywołania sieciowego w buildzie; worker nie ma bindingu KV ani D1 — tylko `ASSETS` i R2 `OBRAZY`. | `panel/wrangler.jsonc` 11–30 |
| Co jest „na żywo" | Wyłącznie zakładka **Wgraj**: `POST /api/wgraj` zapisuje do R2 `_panel/wplywy/<id>/`, `GET /api/wgrane` listuje 50 ostatnich z R2 (stan z `wynik.json`, który dopisuje automat skrzynki). `GET /api/ja` zwraca e-mail z tokenu Access. | `panel/worker.js` 97–147 |
| Logowanie | Każde żądanie (także CSS, JSON) → weryfikacja JWT Cloudflare Access (RS256, `aud`, `exp`), potem druga lista `DOZWOLENI` (2 adresy). Tokeny usług (Service Auth) tylko z listy `TOKENY_ODCZYT` i tylko GET do 7 zakładek + `/static/`, `/dane/`, `/pliki/`. | `panel/worker.js` 29–41, 56–85; `panel/wrangler.jsonc` `vars` |
| Nagłówki | Panel ma `x-frame-options: DENY`, `nosniff`, `no-referrer`, `noindex`, `no-store`. (Produkcja — patrz B2 — nie ma żadnego z nich.) | `panel/worker.js` 22–28 |
| Odpowiada? | `curl -s https://panel.tylkoklocki.pl/` → **302** na `shiny-hill-469d.cloudflareaccess.com/cdn-cgi/access/login/...` — oczekiwane. Z kontenera nie da się zalogować (OTP na maila). | polecenie z 31.12 11:16 |

**Co jest aktualizowane automatycznie, a co ręcznie:**

- Automatycznie (bez człowieka): wszystko, co wynika z pushu na `main` — panel przebudowuje
  się przy każdym commicie (ok. 10–34 commitów/dzień, `git log origin/main --since=14 days`).
  Statystyki: zadanie 09:17 (`scripts/panel-statystyki.mjs`, pod Weryfikacją ofert) dopisuje
  `materialy/statystyki/RRRR-MM-DD.json` — 63 zrzuty od 01.11, ostatni **2026-12-31** (commit
  `Weryfikacja ofert 31.12.2026: 20 kart; statystyki panelu`, 08:24 UTC). `zestawy-gsc.json`
  i `nowosci-do-opisania.json` też z 31.12 11:11.
- Ręcznie / nigdy: panel **niczego nie edytuje** (zasada 1 w `panel/README.md`). Nie ma w nim
  formularza na decyzje (deale do potwierdzenia, kody, statusy afiliacji). Zrzut harmonogramu
  runnerów odświeża się **raz w tygodniu** (pon 07:45, `Harmonogram z konta`) — 31.12 panel
  pokazuje „Ostatnie odpalenie 28.12" dla wszystkich runnerów (`materialy/zadania-cykliczne.md`,
  tabela między `HARMONOGRAM:START/KONIEC`).

### A2. Wdrożenie: Workers Builds panelu **pada w 2/3 buildów**

`gh api repos/MarekDOLEW/blogoklockach/commits/<sha>/check-runs` dla 45 ostatnich commitów
na `main` (30–31.12):

| Check `Workers Builds: tylkoklocki-panel` | Liczba |
|---|---|
| success | 11 |
| **failure** | **22** |
| brak checku (build pominięty, bo przyszedł nowszy commit) | 12 |

Serwis (`Workers Builds: blogoklockach`) w tym samym czasie: same `success`.

- Ostatni commit `4a5976bb` (HEAD): panel **failure** (build `38b3eca5…`, 39 s), serwis success.
  Panel na produkcji jest więc z `f8568c80` (08:53 UTC) — w tym wypadku różnica to tylko CSS
  serwisu, ale 30.12 między 07:52 a 15:28 przeszły tylko 3 z 22 buildów → panel przez większość
  dnia pokazywał stan sprzed kilku godzin, bez żadnego sygnału dla Marka/Piotra.
- Wzorzec: padają commity sesji interaktywnej (zmiany w `src/` — redesign 1320, „Tabele",
  „Mobile", także `DZIENNIK: redesign…` i `Kolejka indeksacji: blok pilne`), przechodzą commity
  runnerów (Łowca, Radar, Kolejka 00:59, Skrzynka). Czas trwania nie różnicuje (fail 31–79 s,
  success 45–64 s).
- **Lokalnie build przechodzi**: `node panel/build.mjs` na HEAD → `11 stron, 10 346 zestawów,
  137 wpisów dziennika, 400 commitów` w 0,46 s. Błąd jest więc po stronie środowiska Cloudflare
  (instalacja zależności — `package.json` serwisu ciągnie `sharp`; albo `npx wrangler deploy`,
  który **nie jest przypięty** w `package.json`, więc każdy build pobiera najnowszego wranglera),
  nie w generatorze.
- Logu nie da się odczytać z kontenera: `GET /accounts/<id>/builds/builds/38b3eca5…/logs`
  → **403, code 12004 Forbidden** — `CF_API_TOKEN` nie ma uprawnienia „Workers Builds: Read".
  Adres do kliknięcia: `https://dash.cloudflare.com/a9ed001e5143106eb3b6b2d013011659/workers/services/view/tylkoklocki-panel/production/builds/38b3eca5-3a80-4e8b-9712-8a90b2cb7644`.
- W dzienniku i RUNBOOK-u **ani jednego wpisu** o padających buildach panelu (grep „Workers
  Builds", „tylkoklocki-panel" — trafienia tylko w `RUNBOOK.md:22` o podglądzie gałęzi). Nikt
  tego nie zauważył, bo panel nie ma kontroli „czy jestem z HEAD".

### A3. Co w dzienniku/RUNBOOK-u o panelu

Przeszukane: `DZIENNIK.md` (2 391 linii), `materialy/dziennik-archiwum-2026-11.md`,
`-12.md`, `RUNBOOK.md` (2 152 linie), `NARZEDZIA.md`.

- 01.11 (archiwum 11, l. 11–17): wersja 1, zakładki Dziś/Runnery/Opisy/Social/Wgraj/Dziennik,
  „Artykuły, Statystyki, Afiliacje, Ceny — w drugim kroku" → **zrobione** (10 zakładek w
  `ZAKLADKI`, `WKROTCE = []`). Decyzja Marka: „bez przychodów na razie" → **nadal nie ma**.
- 06.12 (archiwum 12, l. 10–25): token „Claude Piotr" tylko do odczytu (ważny do 06.12.2027);
  „Nowości od Scouta" dla Piotra (`scripts/nowosci-do-panelu.mjs`).
- 07.12 (archiwum 12, l. 211): prośba Piotra — GSC per `/zestaw/` → zrobione (`gsc-zestawy.mjs`,
  sekcja + CSV).
- Zgłoszeń „nie działa" od Piotra/Marka o panelu: **brak**. Wzmianki o panelu w DZIENNIK-u to
  prawie wyłącznie odsyłacze „lista do opisania czeka w panelu" (l. 658, 757, 920, 954, 1011).
- **Luka logiczna w dzienniku**: pozycje „**Kto:** Marek (decyzja, panel)" przy *potwierdzeniu
  deala w `deale_potwierdzone.json`* (DZIENNIK l. 486–487, 802) — panel **nie ma** takiej funkcji
  (worker przyjmuje tylko pliki). Decyzja wymaga sesji Code albo edycji pliku w GitHubie.
- Drobiazg: `panel/static/panel.js:52` — stan „czeka na automat (8:52 / 14:52)", a automat
  chodzi 9:52 / 14:52 / 21:52 (`zadania-cykliczne.md`, `wgraj.html`).

### A4. Czy to „jedno miejsce, gdzie Marek i Piotr mają wszystko"?

Jest: świeżość cen per sklep, ostatnie commity, 10 wpisów dziennika, runnery (z promptami),
postęp opisów per seria + nowości Scouta + lista Piotra, artykuły z GSC 28 dni, statystyki GSC
i kliknięć, rejestr afiliacji + kontrola linków, ceny, wgrywanie, dziennik 14 dni. Dla Piotra
(opisy, teksty, GSC hubów) — wystarczające. Dla Marka — nie, brakuje:

1. **Statusów runnerów na żywo** — tylko poniedziałkowy zrzut `list_triggers`; w czwartek 31.12
   panel pokazuje „28.12". Dziś (31.12) jedyny ślad przebiegu to commity (kafel Łowca) — reszta
   (Alerty, Zdjęcia→R2, Kolejka GSC) bez śladu w repo = niewidoczna.
2. **Listy „Kto co robi"** — Kontroler co poniedziałek wysyła mail „Zadania bez właściciela"
   (21.12: **108 pozycji** — Piotr 20, Marek 29, Code 57, Cowork 2; DZIENNIK l. 569) jako PDF
   mailem. W panelu tej listy nie ma, choć dziennik ma ustrukturyzowane pola `**Zrobić**`/`**Kto**`.
3. **Przychodów** — Tradedoubler Publisher API i Performers `getStats` są odczytywane przez
   Kontrolera (DZIENNIK l. 964–967), ale panel pokazuje tylko kliknięcia („przychody dojdą
   później", `build.mjs` 540).
4. **Liczby zaindeksowanych stron z GSC „Strony"** — API jej nie daje, odczyt ręczny zalega
   **52 dni** (DZIENNIK l. 1325–1333).
5. **Sygnału „panel nieaktualny"** — brak hasha commitu, z którego zbudowano panel, i brak
   porównania z HEAD (patrz A2).
6. **Jakiejkolwiek akcji** poza wgraniem pliku: potwierdzenie deala, zamknięcie pozycji
   dziennika, decyzja z raportu Kontrolera — wszystko wraca mailem albo rozmową.
7. **Alertów o błędach runnerów** — „Cisza to nie sukces" (`NARZEDZIA.md:401`), a panel
   ciszę pokazuje jako zielony kafel z datą sprzed tygodnia.

Dane w panelu są aktualne **o ile build przeszedł**: statystyki z zrzutu 09:17 (31.12 ✓),
GSC z opóźnieniem ~2 dni (napisane na stronie), harmonogram do 7 dni wstecz.

---

## CZĘŚĆ B — STAN TECHNICZNY

### B1. Worker `src/worker.js` (404 linii)

Trasy w kolejności: `/p/<id>/<id>/<slug>.html` → 410; `/obserwuj*` → alerty cenowe (R2 +
Resend, limit 10/dobę/IP i /e-mail); `/img/<klucz>[.jpg][?w=]` → R2 → wariant WebP
`w/<klucz>/<szer>.webp` (szerokości 130/260/440/600/880/1200, tylko gdy Accept zawiera
image/webp, cache brzegu) → oryginał z R2 → pobranie ze źródła z zapisem do R2; `/idz/<sklep>/<nr>`
→ przekierowanie afiliacyjne; reszta → `ASSETS`. `run_worker_first` tylko dla tych tras
(`wrangler.jsonc` 15).

**Filtr botów `/idz/`** (`worker.js` 108–205): klik idzie do sieci afiliacyjnej, gdy
(a) referer to nasza strona `https://(www.)tylkoklocki.pl/...` z ukośnikiem na końcu, nie `/idz/`,
i albo hub z **tym samym numerem**, albo jedna z list (`/`, `/artykuly/`, `/prezentowniki/`,
`/deale/`, `/serie/`, `/nowosci/`, `/wycofania/`, …) — przy czym od 27.12 referer **inny niż hub
+ kraj ≠ PL = bot**; albo (b) brak naszego referera, ale `Sec-Fetch-Site: same-origin|same-site`.
Odrzucony klik → `302` na `/zestaw/<nr>/?idz=odrzucony&sklep=<sklep>#ceny` (hub pokazuje
komunikat „kliknij ponownie"). Do Analytics Engine zapisuje się każdy klik z `blob6` =
`human|bot|test` (test = nagłówek `x-tk-test` z diagnozy).

Test 31.12 11:16:
- Chrome UA + `Accept` + `Accept-Language` + `Referer: https://tylkoklocki.pl/zestaw/42172/`
  → `302 → https://clk.tradedoubler.com/click?p=289664&a=3494691&url=…empik…` ✓ przepuszczony.
- Ten sam UA **bez referera i bez Sec-Fetch-Site** → `?idz=odrzucony` — poprawnie: prawdziwa
  przeglądarka zawsze wysyła `Sec-Fetch-Site`, curl nie.
- Koszt filtra (świadomy, opisany w kodzie): czytelnik spoza PL klikający z artykułu/listy
  ląduje na hubie i klika drugi raz.

### B2. Nagłówki bezpieczeństwa produkcji — **brak wszystkich**

`curl -sI https://tylkoklocki.pl/` (i `/zestaw/42172/`): `HTTP/2 200`, `content-type: text/html`,
`server: cloudflare`, `cf-cache-status: HIT`, `cache-control: public, max-age=0, must-revalidate`,
`nel`, `report-to`, `alt-svc`. **Nie ma**: `Strict-Transport-Security`, `Content-Security-Policy`,
`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, a także
`ETag`/`Last-Modified`. `public/_headers` ustawia tylko `Cache-Control` dla `/_astro/*` i
`X-Robots-Tag` dla `*.workers.dev`. Panel ma komplet (A1) — serwis nie.
HSTS można też włączyć w panelu Cloudflare (SSL/TLS → Edge Certificates) bez dotykania repo.

### B3. Cache HTML po deployu

Strony HTML: `cache-control: public, max-age=0, must-revalidate` + `cf-cache-status: HIT`,
bez `ETag`/`Last-Modified` w odpowiedzi — to cache warstwy Workers Static Assets. W repo
**nie ma żadnego kroku „purge po deployu"** (grep `purge|stary HTML|cf-cache` w RUNBOOK/DZIENNIK:
0 trafień poza cache obrazów), więc obserwacja z 30.12 (stary HTML kilka minut po wdrożeniu) jest
oczekiwanym zachowaniem, nie awarią. Opcje: zaakceptować (minuty), albo po deployu wołać
`POST /zones/<zone>/purge_cache` (token z „Cache Purge") z sesji po pushu. `CF_API_TOKEN` w
sesji **nie ma** takiego uprawnienia (nie sprawdzono wprost — nie wykonuję zapisu; token nie
czyta nawet listy workerów: `GET /workers/scripts` → pusta lista, R2 → `10000 Authentication error`).

### B4. Analytics Engine: która liczba kliknięć jest prawdziwa

- `scripts/diagnoza.mjs:231` liczy `SELECT SUM(_sample_interval) FROM idz_kliki WHERE timestamp >
  NOW() - 7 DAY` **bez filtra `blob6`** → „13 949 kliknięć" = ludzie + boty + testy.
- `scripts/kliki-raport.mjs:64` i `panel-statystyki.mjs` filtrują `blob6 = 'human'`.
- Zrzut `materialy/statystyki/2026-12-31.json`, 7 dni: `human 41`, `bot 13 900`, `test 25`
  (suma 13 966 ≈ 13 949 z diagnozy o innej godzinie). **Prawdziwa liczba: ~6 ludzkich
  kliknięć dziennie**, zgodna z audytem 06.11 („7 dziennie").
- Ale 28 dni = **2 860 „human"** — to liczba **zanieczyszczona**: trend `h7` ze zrzutów:
  60–70/tydz. w listopadzie → 1 383 (19.12) → **1 933 (23.12)** → 518 (29.12) → **41 (30–31.12)**.
  Skok to fale scraperów z refererem list (`/wycofania/` 930 kliknięć 19.12, komentarz
  `worker.js` 170–183), które do wdrożenia reguły z 27.12 szły jako `human` **i do sieci
  afiliacyjnych**. Dane w Analytics Engine są niezmienne — 28-dniowe liczby w panelu i każde
  EPC liczone z grudnia do ok. 20.01 będą zawyżone ~50×. GSC za ten sam tydzień: 4 kliknięcia,
  434 wyświetlenia.

### B5. Build i bundel klienta

Katalog `dist` z prototypu (ta sama konfiguracja): **11 161 plików, 10 682 HTML, 1,33 GB HTML**,
średnio 125 KB/strona; `dist/zestaw` 1,3 GB (10 361 hubów przy 10 346 pozycjach katalogu i
1 560 zestawach z ofertami).

- **Inline CSS 96,6 KB w każdej stronie** (`<style>` w hubie 42172: 2 569 + 96 641 B;
  `src/styles/global.css` = 145 939 B). Komentarz w `astro.config.mjs` („CSS wspólny (16 KB)
  wkładamy do HTML-a") jest nieaktualny 6×. Skutek: ~1 GB powtórzonego CSS w dist, brak cache
  CSS między stronami, HTML 135–160 KB (po kompresji 34–36 KB — Playwright `transferSize`).
- **Limit Workers Static Assets: 20 000 plików na wersję** — jesteśmy na 11 161 (56 %).
  Każdy nowy zestaw w `katalog.json` to +1 plik; po ~9 000 nowych hubów/stron deploy stanie.
- Klient: JS łącznie **12,5 KB** w 5 plikach (`FiltrSetow` 5,1 KB, `SzukajGlobalne` 2,8 KB…),
  CSS zewnętrzny 0 B (wszystko inline), czcionki w `/_astro/fonts`. **Żaden `src/data/*.json` nie
  trafia do klienta**; jedyny duży JSON w dist to `szukaj-indeks.json` **458 KB** (ładowany przez
  `szukaj-klient.js` dopiero przy wyszukiwaniu — sprawdzić, czy nie na każdej stronie: w HTML
  strony głównej jest tylko `SzukajGlobalne` 2,8 KB, więc indeks idzie na żądanie).
- **Bundel workera** importuje 6,7 MB JSON: `redirects.json` 4,6 MB, `obrazy.json` 1,2 MB,
  `galerie.json` 0,9 MB (`worker.js` 1–4). Limit skryptu Workers: 3 MB po gzipie (Free) /
  10 MB (Paid) — JSON kompresuje się ~5–10×, więc dziś przechodzi, ale rośnie z każdym zrzutem
  Empiku/x-komu (append-only). Alternatywa: `redirects` jako plik w assets czytany `env.ASSETS.fetch`
  albo KV.
- `src/data` razem 36 MB (karty_setow 7,5, redirects 4,4, oferty_feed 2,2, katalog 2,0,
  sety 1,7). Czas `npm run build` nie mierzony ponownie (zgodnie z zadaniem).

### B6. Repo

- `git branch -r`: **11** gałęzi — `main`, `prototyp-1320` (zmergowany 30.12, do skasowania),
  **9 × `claude/*`** z 08.10–06.12 (najstarsza `claude/jpg-to-html-responsive-vcuhlm` 08.10,
  `claude/panel-token-odczyt` 06.12). Kasowanie gałęzi jest w `NARZEDZIA.md:321` na liście
  „co bez Ciebie stoi".
- **Brak testów i CI** poza Workers Builds (`.github/workflows` nie istnieje; `package.json`
  bez `test`). Jedyna bramka to `prebuild` (sprawdz-kategorie, generuj-obrazy) i build Astro.
- `npm audit --omit=dev`: **20 podatności (2 critical, 13 high, 4 moderate, 1 low)** — `astro
  5.18.2` (advisory „astro ≤7.4.6", fix = astro 7.5.5, breaking), `devalue`, `domutils`,
  `css-what`, `fast-xml-parser`, `esbuild`. Wszystkie dotyczą narzędzi builda/dev-servera, nie
  statycznego HTML — ryzyko dla czytelnika niskie, dla sesji budującej z nieufnym wejściem
  (markdown Piotra przez remark) — umiarkowane.
- **Sekrety**: `git grep` po wzorcach (sk-, ghp_, github_pat_, re_, fc-, AKIA, PRIVATE KEY,
  `TOKEN=`…) — **0 trafień**; brak `.env` w repo. Ale `.gitignore` **nie zawiera `.env`** —
  jedno nieuważne `git add .` w sesji z lokalnym `.env` wystarczy.
- **Repo jest publiczne** (`gh api repos/… → "visibility":"public"`), a w nim
  `panel/wrangler.jsonc` z dwoma prywatnymi adresami e-mail, nazwą zespołu Zero Trust, AUD i
  Client ID tokenu „Claude Piotr". To nie są sekrety (README to tłumaczy), ale razem z publicznym
  `DZIENNIK.md` (kto, kiedy, jakie decyzje, identyfikatory maili) to gotowy materiał na
  phishing „zaloguj się do panelu". `.git` = 298 MB, 1 892 commity na `main`.

### B7. Wydajność (Playwright z kontenera, viewport 390×844, bez throttlingu, przez proxy)

| Strona | TTFB | DOMContentLoaded | LCP | CLS | Żądań | Waga |
|---|---|---|---|---|---|---|
| `/` | 119 ms | 604 ms | 624 ms | 0,020 | 28 | **1,72 MB** |
| `/zestaw/42172/` | 61 ms | 285 ms | 180 ms | 0,000 | 29 | 1,02 MB |

Nie porównywać 1:1 z Lighthouse 07.10 (tam 4G z throttlingiem, LCP 5,7 s mobile). Ale skład wagi
pokazuje, co zostało z tamtej listy:
- `https://www.googletagmanager.com/gtag/js` — **552 KB** na każdej stronie (ładowany po `load`,
  `Base.astro` 99–115 — poza ścieżką krytyczną, ale to 1/3 transferu).
- `/img/71043M.jpg?w=440` → **581 KB JPEG** (bez `cf-cache-status`, `x-obraz-zrodlo` nie
  sprawdzono): dla klucza literowego `71043M` **nie ma wariantu WebP w R2**, worker spadł na
  oryginał (Rebrickable 1200 px). Pozostałe miniatury: WebP 20–34 KB ✓ — mechanizm z 08.10
  działa, ale nie dla wszystkich kluczy. `scripts/warianty-obrazow.mjs` uruchamia „sesja po
  zmianie listy szerokości albo po wgraniu zdjęć poza r2-obrazy.mjs" (`scripts/README.md:99`) —
  czyli nowe klucze dostają warianty tylko, jeśli ktoś pamięta.
- CLS hubów 0,00 (w październiku 0,23) ✓; LCP strony głównej to to jedno zdjęcie.
- Cloudflare Web Analytics beacon ładowany **2×** (31,8 KB × 2: `beacon.min.js` i
  `beacon.min.js/vce70…`) — drugi to auto-wstrzyknięcie Cloudflare (RUM w panelu zony) obok
  ręcznego `<script defer>` w `Base.astro:98`. Jeden z dwóch do wyłączenia.

### B8. Ryzyka operacyjne

| Punkt | Stan | Dowód |
|---|---|---|
| **Konto Marka na claude.ai = 17 Routines** (Scout, Wycofania, Weryfikacja, Kolejka GSC, Dane wt, Łowca, Kontroler, Alerty, Kontrola linków, Zdjęcia→R2 ×2, Harmonogram, lista linków, Skrzynka ×3/dzień, Radar, Kolejka indeksacji) + tylko Kontroler ma konektory (6) | Pojedynczy punkt awarii: zmiana hasła, wygaśnięcie planu, zawieszenie konta = stop całego serwisu danych. Routines chodzą po stronie serwera, więc **sama 2-tygodniowa nieobecność Marka ich nie zatrzymuje**. | `materialy/zadania-cykliczne.md` tabela zrzutu |
| Co staje po 2 tygodniach bez Marka | Zrzuty Empiku i x-komu (ceny zamarzają, martwe `redirects.empik` zostają — jedyne klucze kasowane), wgranie `.skill`, odczyt GSC „Strony" (już 52 dni), kasowanie gałęzi, doładowanie Firecrawla, decyzje z raportu Kontrolera (108 pozycji rośnie o ~8/tydz.), potwierdzanie deali. Piotr loguje się do panelu niezależnie (OTP na własny mail) i publikuje przez skrzynkę — to działa. | `NARZEDZIA.md:321–340`, DZIENNIK l. 569, 747, 960 |
| **Firecrawl** | 13 061 / 15 029 kredytów, okres do 23.01.2027; zużycie: X 6 179, XI 6 277, XII 7 186 (scrape 6 974) — plan Hobby 5 000 + dokupione; trend rosnący ~15 %/mies. | `firecrawl_credit_usage` 31.12 |
| **Tradedoubler** | `TD_TOKEN`, `TD_REPORT_TOKEN`, `TD_CLIENT_*` w środowisku sesji; w `afiliacje_rejestr.json` **brak daty ważności** tokenów (grep `wygasa|ważny do|expires` → 0). Nie sprawdzono, czy token żyje (nie wywoływałem API TD). | env (same nazwy) |
| **Planeta Klocków jako źródło zdjęć** | Raz pobrane zdjęcie zostaje w R2 na zawsze (`worker.js` 24–27, 95–104) — zależność tylko dla *nowych* zestawów i galerii. | kod |
| **R2 bez kopii zapasowej** | Kubełek `tylkoklocki-obrazy` trzyma: oryginały, warianty `w/`, **zapisy „Obserwuj zestaw" z e-mailami czytelników** (`_obserwuj/`), wgrania z panelu (`_panel/wplywy/`). Skryptu kopii, lifecycle ani wzmianki w RUNBOOK/NARZEDZIA/scripts/README — **brak** (grep `backup|kopia zapasowa|rclone` → 0). Obrazy da się odtworzyć ze źródeł (`obrazy.json`, `galerie.json`), subskrypcji alertów — nie. | grep 31.12 |
| Dane w gicie | Zabezpieczone przez GitHub (publiczne repo, 1 892 commity); lokalny klon u Marka — nie sprawdzono. | — |
| Panel | Build pada w 2/3 przypadków bez sygnału (A2). | check-runs |
| `CF_API_TOKEN` | Czyta tylko Analytics Engine; nie czyta buildów, R2 ani listy workerów → sesja nie potrafi sama zdiagnozować deployu. | 403/12004, 10000 |

---

## CZĘŚĆ C — LISTA DZIAŁAŃ (według ryzyka × wpływu)

| # | Co | Zrobić | Kto |
|---|---|---|---|
| 1 | Workers Builds panelu pada w 22/33 buildów, panel bywa nieaktualny godzinami bez sygnału | Otworzyć log nieudanego builda `38b3eca5…` w dashboardzie (adres w A2) i wkleić przyczynę do dziennika; równolegle Code przypina `wrangler` w `devDependencies` i dodaje do stopki panelu hash commitu + datę builda, a diagnoza porównuje go z HEAD | Marek (log) / Code (fix) |
| 2 | Statystyki 28-dniowe i EPC za grudzień zanieczyszczone falami „human" (2 860 vs ~170 realnych) | W `panel-statystyki.mjs` i raporcie Kontrolera oznaczyć okres 14–27.12 jako „przed regułą 27.12" i liczyć EPC od 28.12; `diagnoza.mjs` filtrować `blob6='human'` (dziś raportuje 13 949 = boty) | Code |
| 3 | Produkcja bez HSTS / CSP / nosniff / X-Frame-Options / Referrer-Policy | Dopisać blok `/*` do `public/_headers` (HSTS, nosniff, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, CSP w trybie `Report-Only` na start — gtag, cloudflareinsights, fonts); włączyć HSTS także w panelu CF (SSL/TLS) | Code (plik) / Marek (HSTS w CF) |
| 4 | R2 bez kopii — subskrypcje alertów cenowych (dane osobowe) w jednym egzemplarzu | Skrypt `r2-kopia.mjs` na bazie `r2-s3.mjs`: codzienny eksport prefiksów `_obserwuj/` i `_panel/` do repo prywatnego albo drugiego kubełka; obrazy pominąć (odtwarzalne) | Code |
| 5 | Limit 20 000 plików Workers Assets (jesteśmy na 11 161, rośnie z katalogiem) | Ustalić regułę: huby bez oferty i bez karty (noindex) nie dostają własnego pliku albo przechodzą na jeden wspólny szablon z danymi w JSON; dopisać licznik plików do diagnozy z progiem 16 000 | Code |
| 6 | 96,6 KB inline CSS na każdej z 10 682 stron (komentarz mówi 16 KB) | Podzielić `global.css`: krytyczny inline (≤15 KB), reszta jako `/_astro/*.css` z `immutable`; zmierzyć PageSpeed przed/po | Code |
| 7 | Strona główna: `71043M.jpg?w=440` = 581 KB JPEG (brak wariantu WebP dla klucza literowego) | `node scripts/warianty-obrazow.mjs --klucze 71043M` dziś; do `r2-obrazy.mjs` dopisać generowanie wariantów dla każdego nowego klucza (żeby nie zależało od pamięci sesji) | Code |
| 8 | Lista „Kto co robi" (108 pozycji) żyje tylko w mailu/PDF Kontrolera | Zakładka „Zadania" w panelu z parsowania `**Zrobić**/**Kto**/↻` z DZIENNIK.md — Marek i Piotr widzą swoje pozycje bez czytania raportu | Code |
| 9 | Runnery w panelu ze stanem sprzed ≤7 dni | Codzienny zrzut `list_triggers` (Routine Code zamiast poniedziałkowego) albo kafel „ostatni commit runnera X" z `git log` dla każdego runnera z pushem, czerwony po 36 h | Code / Marek (częstotliwość Routine) |
| 10 | `CF_API_TOKEN` bez uprawnień do buildów, R2 i purge | Nowy token w CF: + „Workers Builds: Read", „Workers Scripts: Read", „Cache Purge", R2 read; podmienić w środowisku sesji | Marek |
| 11 | Odczyt GSC „Strony" zalega 52 dni (kamień 4 Kontrolera stoi) | Jedno wejście do GSC, zapis jak `gsc-strony-2026-11-06.md`; albo decyzja, że kamień 4 mierzymy przez API (`kolejka` 773 zaindeksowanych z 850) i zdejmujemy punkt ręczny | Cowork / Marek |
| 12 | 10 gałęzi do skasowania (9 × `claude/*` od 08.10, `prototyp-1320` po merge'u) | `git push origin --delete …` dla 10 gałęzi | Code (po zgodzie Marka) |
| 13 | gtag 552 KB + podwójny beacon Cloudflare | Wyłączyć auto-RUM w panelu zony (zostaje `<script defer>` z Base.astro) albo odwrotnie; rozważyć GA4 tylko na stronach artykułów/hubów z ruchem | Marek (panel CF) / Code |
| 14 | `npm audit`: 20 podatności w narzędziach builda; astro 5.18 → 7.x = breaking | `npm audit fix` (bez `--force`) w sesji z buildem i porównaniem dist; migracja Astro 7 jako osobne zadanie po sezonie | Code |
| 15 | Publiczne repo z prywatnymi adresami e-mail i identyfikatorami Access | Decyzja: repo prywatne (najprościej) albo e-maile `DOZWOLENI` przeniesione do zmiennych w panelu CF (README dziś odradza — deploy nadpisuje; wrangler `vars` można zostawić puste i ustawić secret) | Marek (decyzja) / Code |
| 16 | `.gitignore` bez `.env` | Dopisać `.env*` | Code |
| 17 | Redirects 4,6 MB w bundlu workera (limit 3/10 MB gz) | Dodać do diagnozy rozmiar bundla (`wrangler deploy --dry-run --outdir`); gdy >2 MB gz — `redirects` do KV albo assets | Code |
| 18 | Daty ważności tokenów TD/Adtraction/Performers nieznane | Dopisać do `afiliacje_rejestr.json` pole `token_wazny_do` dla każdej sieci; diagnoza ostrzega 14 dni przed | Marek (odczyt paneli) / Code |
| 19 | Dziennik przypisuje „Marek (panel)" decyzje, których panel nie umie przyjąć (deale) | Albo formularz „Potwierdź deal" w panelu (POST → R2 → sesja dopisuje do `deale_potwierdzone.json`), albo zmiana konwencji w dzienniku na „Marek (odpowiedź w czacie)" | Code / Marek |
| 20 | Drobiazg: godziny automatu w `panel.js` (8:52) ≠ 9:52 | Poprawić tekst `STANY.czeka` | Code |

Nie sprawdzono (świadomie, poza zakresem odczytu): ważność tokenów TD/Adtraction/Performers,
plan Cloudflare (Free/Paid) i realny rozmiar bundla workera po gzipie, zużycie minut Workers
Builds, liczba obiektów w R2.
