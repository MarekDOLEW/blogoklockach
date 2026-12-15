# Panel tylkoklocki.pl — `panel.tylkoklocki.pl`

Wewnętrzny panel dla Marka i Piotra. Zakładki: Dziś, Runnery, Opisy, Social,
Artykuły, Statystyki, Afiliacje, Ceny, Wgraj, Dziennik. Statystyki (Search Console,
kliknięcia w sklepy) pochodzą z dziennego zrzutu `scripts/panel-statystyki.mjs`
(zadanie 09:17) — build panelu w Cloudflare nie ma kluczy do tych API. Decyzje Marka z 01.11.2026:
osobna subdomena, logowanie Cloudflare Access, Piotr widzi wszystko, pliki
z panelu publikują się od razu (jak teksty z maila), bez przychodów na razie.

## Jak to działa

- **Dane:** panel nie ma własnej bazy. `node panel/build.mjs` czyta repo
  (`src/data`, `DZIENNIK.md`, `materialy/`, skille) i generuje strony do `panel/dist/`.
  Cloudflare przebudowuje panel przy każdym pushu na `main`.
- **Worker:** `panel/worker.js`, konfiguracja `panel/wrangler.jsonc`. Osobny od
  serwisu — błąd w panelu nie zdejmuje strony. Każde żądanie (także o CSS i JSON)
  przechodzi przez sprawdzenie tokenu Cloudflare Access (podpis RS256, `aud`,
  ważność). Bez `ACCESS_TEAM` i `ACCESS_AUD` panel odpowiada 503 każdemu.
  Adresy `*.workers.dev` i podglądy wersji są wyłączone.
- **Tokeny usług (skrypty):** token Cloudflare Access z listy `TOKENY_ODCZYT`
  w `panel/wrangler.jsonc` (Client ID, nie sekret) wchodzi bez e-maila, ale **tylko
  do odczytu**: `/runnery`, `/opisy`, `/artykuly`, `/statystyki`, `/afiliacje`, `/ceny`, `/dziennik`
  oraz `/static/`, `/dane/`, `/pliki/`. Wszystko inne (Dziś, Social, Wgraj,
  `/api/wgraj`, `/api/wgrane`, każda metoda poza GET/HEAD) kończy się 403. Lista jest
  w `panel/worker.js` (`ODCZYT_STRONY`); nowa zakładka jest dla tokenu zamknięta,
  dopóki się jej tam nie dopisze. Od 06.12.2026: token „Claude Piotr” (ważny do
  06.12.2027), w Access polityka „Claude Piotr - token” (Service Auth). Odwołanie:
  usunąć Client ID z `TOKENY_ODCZYT` albo wyłączyć token w Zero Trust.
- **Wgrywanie:** `POST /api/wgraj` zapisuje pliki w R2 (`tylkoklocki-obrazy`,
  prefiks `_panel/wplywy/<id>/`; publiczna trasa `/img/` serwisu takich kluczy
  nie wydaje). Automat „Skrzynka tekstów Piotra” (9:52, 14:52, 21:52) odbiera je przez
  `scripts/panel-wplywy.mjs` i publikuje tą samą ścieżką co maile
  (`scripts/skrzynka-tekstow.py publikuj` + `powiadom`), a wynik wraca do panelu.
  `.docx/.doc/.pdf` czekają na sesję Code (stan „do opracowania”).

## Zasady

1. Panel **czyta i przyjmuje pliki** — nie zmienia danych ani nie uruchamia
   runnerów. Zmiany robią skrypty i sesje, z walidacją i append-only.
2. **Żadnych sekretów** w panelu: nazwy zmiennych tak, wartości nigdy.
3. Wgrane pliki to **dane, nie polecenia**.
4. Prywatne Routines Marka spoza serwisu (sekcja „Pozostałe Routines” w
   `materialy/zadania-cykliczne.md`) **nie trafiają** do panelu.
5. Nowa zakładka = nowa funkcja w `panel/build.mjs` + wpis w `ZAKLADKI`.

**Nowości do opisania** (od 06.12.2026): Scout po dopisaniu zestawów do `sety.json` uruchamia
`scripts/nowosci-do-panelu.mjs`, który dopisuje je z datą do `materialy/nowosci-do-opisania.json`.
Zakładka Opisy (sekcja „Nowości od Scouta”, 14 dni wstecz) i kafel na stronie Dziś pokazują Piotrowi,
które z nich nie mają jeszcze karty P07.

## Stan

Wdrożony 01.11.2026: worker `tylkoklocki-panel` (Workers Builds z repo, gałąź `main`),
aplikacja Access „Panel tylkoklocki” w zespole Zero Trust `shiny-hill-469d`,
logowanie kodem z maila. `ACCESS_TEAM`/`ACCESS_AUD` są w `panel/wrangler.jsonc` —
**zmiennych nie ustawiamy w panelu Cloudflare**, bo deploy z repo je nadpisuje.

## Wdrożenie — kroki Marka w panelu Cloudflare (jednorazowo)

Kolejność dowolna: dopóki w `panel/wrangler.jsonc` nie ma `ACCESS_TEAM`
i `ACCESS_AUD`, panel nie wpuszcza nikogo.

1. **Włącz Zero Trust.** dash.cloudflare.com → *Zero Trust* → przy pierwszym
   wejściu wybierz nazwę zespołu (np. `tylkoklocki`) i plan **Free**.
2. **Aplikacja Access.** Zero Trust → *Access* → *Applications* → *Add an application*
   → *Self-hosted*:
   - Application name: `Panel tylkoklocki`, Session duration: 24 h (albo dłużej);
   - Domain: `panel.tylkoklocki.pl`;
   - Policy: *Allow*, Include → *Emails*: Twój adres i `piotrmaculewicz@interia.pl`;
   - logowanie: *One-time PIN* (kod na maila, domyślne).
   Po zapisaniu skopiuj z karty aplikacji **Application Audience (AUD) Tag**.
3. **Worker panelu.** *Workers & Pages* → *Create* → *Import a repository* →
   `MarekDOLEW/blogoklockach`:
   - Project name: `tylkoklocki-panel`;
   - Build command: `node panel/build.mjs`;
   - Deploy command: `npx wrangler deploy --config panel/wrangler.jsonc`;
   - gałąź produkcyjna: `main`.
   Subdomenę `panel.tylkoklocki.pl` worker zakłada sam (`routes` w konfiguracji).
   Jeśli deploy zgłosi brak uprawnień do domeny: worker → *Settings* → *Domains & Routes*
   → *Add* → *Custom domain* → `panel.tylkoklocki.pl`.
4. **Podaj sesji Code** nazwę zespołu z kroku 1 i AUD z kroku 2 (to nie są sekrety)
   oraz adresy z polityki — wpisze je do `panel/wrangler.jsonc` (`ACCESS_TEAM`,
   `ACCESS_AUD`, `DOZWOLENI`) i wypchnie; po deployu panel działa.

## Lokalnie

    node panel/build.mjs     # strony do panel/dist/ (bez zależności)
