# Dziennik pracy

Jedyny kanał komunikacji między Claude Code a Cowork. Oba narzędzia czytają
ostatnie wpisy na starcie sesji i dopisują własny na końcu.

**Append-only.** Nie kasuj i nie przepisuj cudzych wpisów — historia jest tu po
to, żeby druga strona wiedziała, co się działo.

**Gdzie pisać:** nowy wpis wstawiaj **bezpośrednio pod linią znacznika**
`<!-- WPISY PONIŻEJ … -->`, na początku listy wpisów. Wszystko NAD znacznikiem

## 8.10.2026 — Warianty zdjęć bez Cloudflare Image Transformations (Claude Code)

**Zrobione:**
- Limit 5 000 darmowych transformacji skończył się po jednym dniu (11,5 tys.
  zdjęć × szerokości × formaty). Marek: nie płacimy. Worker miał zabezpieczenie,
  więc strona oddawała oryginały — bez awarii, ale z wynikiem PageSpeed sprzed audytu.
- Nowe: `scripts/warianty-obrazow.mjs` generuje WebP w 6 szerokościach do R2
  (`w/<klucz>/<szerokość>.webp`), `scripts/r2-s3.mjs` to klient S3 do R2
  (bez limitu REST API). `r2-obrazy.mjs` po wgraniu nowego oryginału od razu
  robi jego warianty, więc Routine „Zdjęcia → R2" nie wymaga zmiany promptu.
- Worker oddaje `?w=` z R2 (Accept z WebP) z cache brzegu; brak wariantu →
  oryginał. Image Transformations nie są już wołane.
- Pełny przebieg generowania 8.10 (ok. 40 min, 69 tys. obiektów, ~1,5 GB w R2).

- Po pomiarze: preload czcionek zdjęty (`b23243b`) — Chrome wstrzymywał pierwszy
  render do czasu pobrania woff2; czcionki zastępcze z metrykami trzymają układ.
- Wynik mobile po wszystkim (Lighthouse 12): główna 91, hub 89, listing 86,
  deal 95, artykuł 96, seria 90; desktop 100. Tabela w raporcie, sekcja 7.

**Stan:** wdrożone na `main` (worker `132d210` za zgodą Marka, czcionki `b23243b`),
69 474 warianty w R2 (2,1 GB).

**Dla drugiej strony:** po ręcznym wgraniu lub podmianie zdjęcia w R2 uruchomić
`node scripts/warianty-obrazow.mjs --klucze <klucz>`; lista szerokości żyje
w trzech miejscach (worker, media.js, skrypt) — RUNBOOK „Obrazy skalowane".
(ta instrukcja, ustalenia trwałe, indeks archiwum) zostaje w pliku na stałe
i archiwizacja tego nie rusza. Wpis wstawiony nad znacznikiem nie zostanie
zarchiwizowany nigdy — skrypt zgłosi to ostrzeżeniem.

Format wpisu:

```
## RRRR-MM-DD HH:MM · [CODE|COWORK] · krótki tytuł

**Zrobione:** co faktycznie zmienione, z nazwami plików
**Stan:** gotowe / w toku / zablokowane
**Dla drugiej strony:** co ma zrobić, albo „nic"
**Uwagi:** co poszło nie tak, czego nie ruszać
```

Pole **Dla drugiej strony** jest najważniejsze. Jeśli wpisujesz tam zadanie,
druga strona przejmuje je przy najbliższej sesji. Jeśli wpisujesz „nic" —
temat jest zamknięty i nikt go nie dubluje.

Zadanie „w toku" oznacza rezerwację: druga strona go **nie zaczyna**.

## Ustalenia trwałe

Rzeczy, które obowiązują niezależnie od daty. Nie archiwizują się. Wpisuj tu
tylko to, co ma przetrwać miesiąc — jednorazowe ustalenia zostają we wpisach.

- **Nie staramy się o pule kodów gratisowych od LEGO.pl** (Marek, 16.11.2026).
  Radar zgłosił to 06.11 (pula kodów na 30708 u fanklockow) i podniósł wagę 16.11,
  gdy tę samą pulę dostali faniklockow — odpowiedź Marka: **jesteśmy za mali**.
  Nie występujemy o to ani przez Tradedoublera, ani bezpośrednio do LEGO.pl i nie
  wracamy do tematu przy kolejnych takich akcjach konkurencji. Same akcje nadal
  odnotowujemy w bazie jako sygnał kalendarzowy (kiedy LEGO.pl szykuje okno
  gratisowe), ale do kalendarza nie wchodzą — bez cudzego kodu czytelnik gratisu
  nie dostanie.
- **Nie piszemy o podróbkach ani o sklepach-naciągaczach** (Marek, 08.11.2026).
  Radar zgłosił lukę formatu po ostrzeżeniach fanklockow przed Klocochy.shop i
  MiniVerse.pl — odpowiedź Marka: temat nie jest nasz. Nie zakładamy poradnika
  „jak rozpoznać podróbkę" ani listy sklepów do omijania. Nie zgłaszaj tego
  ponownie przy kolejnych ich ostrzeżeniach; sprawdzenie, czy taki sklep nie
  trafił do `sklepy.json` albo `redirects.json`, zostaje jako kontrola danych.
- **Decyzja o runnerze = zmiana jego promptu tego samego dnia** (Marek, 16.09.2026).
  Do runnera prowadzi tylko jeden kanał: prompt Routine (panel albo delete+create
  z sesji). `DZIENNIK.md` czytają sesje robocze, nie runnery — wpis w dzienniku
  sam w sobie niczego w runnerze nie zmienia (15.09 Scout dopisał 16 wycofań wbrew
  ustaleniu, które istniało wyłącznie tutaj). Ustalenie bez zmiany promptu nie jest
  wdrożone i nie wolno pisać, że jest.
  **Uzupełnienie 19.10.2026, sprawdzone wywołaniem:** prompt runnera zmienia się
  wyłącznie z JEGO WŁASNEJ rozmowy albo z panelu. `update_trigger` z sesji Code
  odmawia: „a routine's instructions (its prompt) can be changed only from the
  conversation or thread the routine posts into". Sesja Code może więc przygotować
  skrypt i tekst akapitu, ale nie może wdrożyć kroku — i musi to napisać wprost.
  Delete+create nie jest obejściem: nowy Routine może stracić prawo pisania do tej
  samej stałej sesji.
- **Zamykanie zadań bez właściciela** (Marek, 16.09.2026). Kontroler co poniedziałek
  zbiera z dziennika pozycje „RADAR · Do zrobienia" i sygnały Scouta bez odpowiedzi.
  Zamknięcie: Marek mówi w rozmowie z Code jedno zdanie („zamknij 75192 — Piotr
  odmówił / zrobione / odkładamy do X"), Code dopisuje pod pozycją linię
  `→ zamknięte <data>: <powód>`; runner Wycofań dopisuje `→ Wycofania <data>: …`.
  Pozycje z taką linią Kontroler pomija. Pozycje „Kto: Piotr" i cała sekcja
  „Zadania bez właściciela" idą **mailem do Piotra i Marka** (klucz `kontroler`
  w `raporty_mail.json`), nie tylko PDF-em na czacie.
- **Pushuje tylko trwała sesja z repo w źródłach** (ustalone 21–22.09.2026 na
  dwóch awariach: Kontroler 21.09, Dane wt 22.09). Routine odpalany w świeżej
  sesji — założony z API czy z panelu — nie ma repo w źródłach (klon tylko do
  odczytu, push odrzuca proxy) ani konektora `Claude_Code_Remote`; może czytać,
  mailować i wgrywać do R2. Runner z danymi = `create_session(source_url)` +
  `create_trigger(persistent_session_id)`. Ręczny `fire_trigger` takiego
  Routine NIE trafia do trwałej sesji (zakłada pustą jednorazową); próbny przebieg
  robi się jednorazowym Routine z `run_once_at` przypiętym do sesji.
- **Routine założony z panelu zmienia i kasuje tylko Marek** (22.09.2026). API
  odmawia agentom (`created_via: http_api`), a klasyfikator uprawnień blokuje też
  kasowanie części Routine agentowych — prośba do Marka z ID i adresem
  `claude.ai/code/routines/<id>`.
- **Harmonogram z konta przepisuje sesja Code (pon 07:45), Kontroler tylko
  czyta** (22.09.2026). Konektor `Claude_Code_Remote` ma wyłącznie sesja Code.
- **Żaden audyt nie chodzi przez `/idz/` ani przez link trackingowy** (Marek,
  21.09.2026; 16.09 audyt C wysłał 17 kliknięć do trackerów). Cel linku sprawdza
  się przez `celLinku` z `scripts/linki-cel.mjs`, worker testuje się bez
  podążania za przekierowaniem (`curl` bez `-L`).
- **„SUCCEEDED" w `last_run` nie jest dowodem** (21–22.09.2026). Dowodem
  przebiegu runnera jest commit na `main` albo plik w repo; brak `last_run`
  po delete+create też nic nie znaczy.
- **Sesja runnera ma limit 1 M tokenów kontekstu** (22.09.2026: Łowca 753 k po
  37 dniach, ok. 20 k dziennie). Gdy `context_usage` z `get_session` przekroczy
  ~850 k, zakładamy nową sesję tym samym sposobem (`create_session` + nowy
  trigger, stary skasować) — reguły runnera muszą być w prompcie i skryptach,
  nigdy w pamięci sesji.
- **Gratis bez oficjalnej polskiej ceny katalogowej ma w hubie kreskę** (Marek,
  15.10.2026, potwierdzone 18.10.2026). Dotyczy zestawów GWP z `bez_rrp` — dziś 40898
  i sześć innych (40896, 40897, 40899, 40900, 40902, 40916). Wycena podana przez LEGO
  w euro idzie do treści dla czytelnika, nie do `cena_katalogowa`. Cena z porównywarki
  **nie jest źródłem** ceny katalogowej: 18.10 zklockow podał dla 40898 124,99 zł
  (29,99 EUR ≈ 128 zł, więc liczba jest spójna) i to nie wystarczyło — pytanie wróci
  przy każdym kolejnym gratisie i odpowiedź jest ta sama.
- **Oferta poniżej 50% potwierdzonej ceny katalogowej wymaga sprawdzenia przez
  człowieka** (Marek, 16.09.2026). Sito `filtrujOferty()` ukrywa ją na stronie;
  rano przychodzi mail z linkami (`podejrzany-rynek-mail.mjs`, klucz `podejrzane`,
  kontakt@); Marek potwierdza w rozmowie z Code („potwierdzam <nr> <cena> <sklep>"),
  Code dopisuje do `deale_potwierdzone.json` i oferta wraca tego samego dnia.
- **Rozbieżności ekskluzywów: Dane wt. sprawdza tylko nowe numery, nie całą listę
  od nowa** (Marek, 27.10.2026, po ręcznej weryfikacji 36 pozycji tego dnia).
  `src/data/ekskluzyw_potwierdzone.json` (append-only) trzyma numery już sprawdzone
  kartą produktu (Firecrawl) i potwierdzone jako wciąż ekskluzywne — duże zestawy
  UCS/Icons (np. Sokół Millennium 75192) bywają tam na trwałe, bo listing regularnie
  gubi im etykietę pod inną („Ostatnie zestawy"). Kolejny przebieg filtruje raport
  `lego-ceny.mjs` przez ten plik: numery już w pliku pomija, dla NOWYCH sprawdza kartę
  i albo dopisuje je do pliku (nadal ekskluzywny), albo zdejmuje flagę `ekskluzyw`
  w `sety.json` (jak 29.09 dla 76354/80121/80120 i 27.10 dla 77264/10367/72156).
  Do „Kto co robi” trafiają tylko numery, których nie dało się sprawdzić (błąd
  Firecrawla, brak adresu w `redirects.lego`).
- **„Obserwuj zestaw" jest kanałem wyłącznie cenowym** (Marek, 22.10.2026, po sygnale
  Radaru o discordowym kanale statusów fanklockow). Mail wychodzi tylko wtedy, gdy cena
  spadnie co najmniej 20% pod katalogową albo pobije nasz rekord — i dokładnie to obiecuje
  formularz na hubie. **Alertów o dostępności nie dodajemy**: powrót do sprzedaży,
  „ostatnie sztuki" i wyprzedanie w LEGO.com nie wywołują maila, choć dane do tego mamy
  (`lego_pl_etykieta`, `wyprzedaneWLego`, plakietka na hubach). Powód nie jest techniczny —
  to kilka linii w `alerty-cen.mjs` — tylko taki, że rozszerzenie zmienia obietnicę złożoną
  ludziom, którzy się zapisali, i liczbę maili, które od nas dostają. Dla runnerów znaczy to
  jedno: cudzy kanał powiadomień **notujemy, nie zgłaszamy jako luki** (wpis w
  `konkurencja_baza.json` ma ocenę NOTUJEMY, nie LUKA).

## Archiwum

Wpisy starsze niż 14 dni żyją w plikach miesięcznych. Nic nie zostało
skasowane — jeśli szukasz czegoś starszego, jest tam:

- [`2026-12`](materialy/dziennik-archiwum-2026-12.md) — 24 wpisy
- [`2026-11`](materialy/dziennik-archiwum-2026-11.md) — 61 wpisów
- [`2026-10`](materialy/dziennik-archiwum-2026-10.md) — 97 wpisów
- [`2026-09`](materialy/dziennik-archiwum-2026-09.md) — 105 wpisów
- [`2026-08`](materialy/dziennik-archiwum-2026-08.md) — 36 wpisów

Archiwizuje `node scripts/archiwum-dziennika.mjs`.

<!-- WPISY PONIŻEJ — wszystko nad tą linią zostaje w dzienniku na zawsze -->

## 2027-01-02 06:20 · RADAR · Do zrobienia

**promoklocki.pl · 2.01** — **pierwsza prawdziwa zmiana struktury od początku monitoringu** (sierpień 2026): menu kategorii zniknęło z HTML strony głównej. Wczoraj 14 linków `/lego-<seria>-c<N>`, dziś zero.
**Mamy?** — nie dotyczy nas jako treść, ale **psuje naszą metodę**: odcisk, po którym rozpoznawaliśmy zmiany u nich, opierał się właśnie na liczeniu linków kategorii.
**Zrobić:** — zrobione: nowy odcisk zapisany w `obserwacje_strategiczne` — strona główna oddaje dziś około 59 linków, wyłącznie produktowych i `/offer/`, bez kategorii, tagów i linków zewnętrznych; w markdownie stoją etykiety „Kategoria" i „Sortowanie" bez linków pod nimi. Bez tego każdy kolejny przebieg raportowałby „0 kategorii" jako nową zmianę.
**Kto:** — Code (dane) — wykonane.

Sprawdzone dwoma niezależnymi odczytami po 59 linków i potwierdzone brakiem ciągów `lego-…-c<N>` w markdownie. Strona oddaje normalną treść (24 KB, karty produktów), więc to nie awaria, tylko nawigacja przeniesiona poza HTML — najpewniej kontrolka JS. Dla nich to utrata linkowania wewnętrznego.

**fanklockow.pl · 1.01** — zestaw rocznicowy Friends „już na LEGO.pl".
**Mamy?** — mieliśmy błędnie: Scout dopisał dziś rano 42720 z adnotacją „polskiej ceny katalogowej LEGO jeszcze nie podało", a karta istniała już z ceną. Sprawdzone u źródła 02.01: **389,99 zł**, przedsprzedaż z wysyłką od 1 lutego, oficjalna nazwa **„Nowoczesny dom Olivii — 15-lecie"**, etykieta **„Ekskluzywne"** i **ograniczenie trzech sztuk** na kupującego.
**Zrobić:** — zrobione: poprawione w `sety.json` nazwa, `opis`, `dla_rodzica`, `dla_afol` i flaga `ekskluzyw`. Dla czytelnika najważniejsza jest ekskluzywność: w dystrybucji wyłącznie LEGO nie ma co czekać na rabat sklepu zewnętrznego, więc cena z przedsprzedaży jest prawdopodobnie tą, którą zapłaci.
**Kto:** — Code (dane, strona) — wykonane.

**Wzorzec do rozważenia przez Scouta — drugi raz po 43036 z 24.12.** Gdy nowość z przecieków trafia do `sety.json` w dniu, w którym LEGO otwiera jej przedsprzedaż, wpis rodzi się nieaktualny: mówi „ceny nie ma", a cena jest na karcie. Sugestia: przy nowościach z premierą w najbliższych tygodniach sprawdzać kartę produktu przed zapisem, a nie tylko źródła przeciekowe.
**Kto:** — Code (Scout)

**Sprawdzone i bez zmian:** regulamin gratisu 50029 ten sam co wczoraj (ponad 835 zł, koniec 10.01). **Obawa z 30.12 o ceny katalogowe styczniowej fali była nieuzasadniona:** 126 ze 152 styczniowych zestawów jest w rejestrze RRP, a huby czytają z rejestru, gdy `sety.json` nie ma ceny — sprawdzone na 42254, gdzie w danych pusto, a na stronie stoi 429,99 zł.

## 2027-01-02 05:10 · SCOUT · Do zrobienia

**Friends dostało zestaw na piętnastolecie serii: 42720 Nowoczesny dom Olivii, 1122 elementy, 9+, 89,99 euro, premiera 1 lutego 2027 — największy i najdroższy zestaw tej serii w pierwszej fali roku.**
**Mamy?** — tak po stronie danych: [42720](/zestaw/42720/) w `sety.json`, a grudniowy przeciek o tym numerze rozstrzygnięty jako potwierdzony (liczba elementów zgodna co do sztuki). Tekstu nie ma, polskiej ceny katalogowej LEGO jeszcze nie podało.
**Zrobić:** — tekst premierowy o piętnastoleciu Friends z 42720 jako osią: seria wystartowała w 2012 roku, a ten dom jest odpowiednikiem Nowoczesnej rezydencji Andrei 42639 w mniejszej skali. Do publikacji przed 1 lutego, najlepiej gdy pojawi się polska cena.
**Kto:** — Piotr (tekst)


## 2027-01-01 21:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Aktualizacje Piotra pod tymi samymi adresami: 0108 Premiery (ponad 160 nowości w styczniu 2027, przewodnik dla dzieci i rodziców) https://tylkoklocki.pl/artykuly/ponad-160-nowosci-lego-w-styczniu-2027-przewodnik-dla-dzieci/ (uwaga importera: brak artykułu o 60528 — link do huba) i 0109 Premiery (nowości dla fanów filmów i gier) https://tylkoklocki.pl/artykuly/nowosci-lego-w-styczniu-2027-dla-fanow-filmow-i-gier-super-mario/ . Oba pliki miały wcześniej tylko commity skrzynki — bez strat dodatków z sesji. Commit `c8bb1af`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2027-01-01 14:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Nowy: 0110 Premiery — Nowości LEGO w styczniu 2027 dla dorosłych (Wieża zegarowa 11391, plakat „Nowej nadziei”, Ferrari F80, Botanicals): https://tylkoklocki.pl/artykuly/nowosci-lego-w-styczniu-2027-dla-doroslych-wieza-zegarowa-na-20-lecie/ (uwaga importera: brak artykułu o 11391 — link do huba zestawu). Aktualizacje Piotra pod tymi samymi adresami: 0104 (50029 Kasa biletowa) https://tylkoklocki.pl/artykuly/nieoficjalnie-lego-50029-kasa-biletowa-ma-byc-upominkiem-do-wiezy/ i 0106 (50038 Papużki) https://tylkoklocki.pl/artykuly/nieoficjalnie-lego-50038-papuzki-na-kwitnacej-galazce-maja-byc/ — oba pliki miały wcześniej tylko commity skrzynki, więc nadpisanie nie skasowało dodatków z sesji. Commit `f11d484`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2027-01-01 09:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0099 Historyczne — Zestawy LEGO tylko dla Ameryki: Town, Space i Castle, których Europa nie widziała (7 zdjęć w paczce): https://tylkoklocki.pl/artykuly/zestawy-lego-tylko-dla-ameryki-town-space-i-castle-ktorych-europa-nie/ . Uwagi importera (bez blokady): opis 172 znaki (limit 160), tytuł SEO 69 znaków (limit 60). Commit `d4f617f`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2027-01-01 06:10 · RADAR · Do zrobienia

**LEGO.pl · 1.01** — warunki pierwszego upominku roku **rozminęły się z zapowiedziami w trzech punktach naraz**.
**Mamy?** — tak, i z polską kwotą: strona promocji sprawdzona dziś rano daje **50029 Kasa biletowa za zakupy ponad 835 zł, w oknie 1–10 stycznia, z wyceną 104,99 zł**. Zapowiedzi mówiły: bez progu kwotowego, wyłącznie do zakupu [11391 Wieży zegarowej](/zestaw/11391/), bez daty końca. Zmieniła się zasada, długość akcji i sama jej natura. **50038 Papużki 1 stycznia w ogóle nie weszły do oferty**, 50028 Rok Kozy dalej czeka na okno 21–31.01.
**Zrobić:** — zrobione: tabela na `/kalendarz-promocji-lego-2027/` przepisana (50029 z doniesienia na **potwierdzone**, 50038 na „akcja nie ruszyła"), plus akapit o tym, czym konkretnie zapowiedzi się rozminęły. Poprawione też `bez_rrp` przy 50029 w `sety.json` — Scout zapisał w nocy „polskiej kwoty LEGO nie podało", a podało.
**Kto:** — Code (dane, strona) — wykonane.

**Przełączenie sezonu — wykonane zgodnie z decyzją Marka z 31.12.** Na `/kalendarz-promocji-lego/` nie został **ani jeden status „trwa"**: H2 grudnia i pozycja w nawigacji na „zamknięte", a gratis 40778, wyprzedaż 24–31.12, gratis 40776 i podwójne punkty Insiders na „zakończone".
**Jeden wyjątek zrobiony świadomie:** akcja Smyka z poduszką-maskotką dostała status **„nie wiadomo"**, a nie „zakończona" — Smyk nigdy nie podał daty końca, a my tego nie sprawdziliśmy. Zamiast cicho ją zamknąć, dopisałem zdanie, że przestajemy ją śledzić razem z sezonem 2026 i że warunki trzeba sprawdzić w samym Smyku.
**Kto:** — Code (dane, strona) — wykonane.

**Wyłączenia z progu — do sprawdzenia w koszyku, nie u nas.** StoneWars podaje, że z progu 835 zł wyłączone są [75467](/zestaw/75467/) i [42248](/zestaw/42248/), a upominek przysługuje raz na gospodarstwo domowe. Polska sekcja „Zasady i warunki" nie zawiera o tej akcji **ani słowa** — jest tam wyłącznie stała oferta bezpłatnej dostawy. Zostawiam to jako doniesienie z radą sprawdzenia naliczenia w koszyku; jeśli LEGO dopisze warunki do regulaminu, przenoszę do tabeli.
**Kto:** — Code (obserwacja w kolejnych przebiegach)

**Do przeglądu przez Scouta (nie pozycja na dziś):** trzy aktualizacje zapowiedzi z nocy 1 stycznia — rocznicowy zestaw Friends na oficjalnych zdjęciach, majowe K-pop Demon Hunters i pierwsze Pokemony 18+ w lutym. Zapowiedzi na luty i maj, poza bieżącym ruchem zakupowym, więc nie zajmują miejsca w piątce.
**Kto:** — Code (Scout)

## 2027-01-01 05:15 · SCOUT · Do zrobienia

**LEGO zmieniło warunki obu styczniowych upominków w noc przed startem, a nowy [kalendarz promocji 2027](/kalendarz-promocji-lego-2027/) ma wersję sprzed zmiany: 50029 Kasa biletowa nie jest już dodatkiem wyłącznie do Wieży zegarowej, tylko wchodzi do (prawie) wszystkich zamówień od 200 euro w dniach 1–10 stycznia, a 50038 Papużki w ogóle nie weszły do oferty 1 stycznia.**
**Mamy?** — częściowo: dane obu zestawów w `sety.json` są już przepisane na stan po starcie sprzedaży, ale strona kalendarza mówi co innego — wiersz 46 podaje „zakup Wieży zegarowej, bez progu kwotowego", wiersz 47 „próg 160 euro, od 1.01", a kafel w wierszu 27 wymienia trzy upominki jako dostępne od 1 stycznia.
**Zrobić:** — poprawić w `src/pages/kalendarz-promocji-lego-2027.md` wiersze 27, 46 i 47: 50029 — próg 200 euro, okno 1–10 stycznia (albo do wyczerpania zapasów), wyłączone zestawy 75467 i 42248, limit jeden na gospodarstwo domowe; 50038 — akcja nie ruszyła, termin nieznany.
**Kto:** — Code (strona)


## 2026-12-31 14:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0111 Premiery — BrickLink Designer Program, pięć zestawów 10. serii z przedsprzedażą od 5 lutego 2027 (5 zdjęć w paczce): https://tylkoklocki.pl/artykuly/bricklink-designer-program-piec-zestawow-10-serii-z-przedsprzedaza/ . Commit `bb38c7a`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 31.12.2026 — Audyt całego systemu (Claude Code)

Raport: `materialy/audyt-2026-12-31.md` (+ PDF i sześć raportów cząstkowych w `materialy/audyt-2026-12-31/`).
Zakres: SEO i indeksacja, runnery, dziury w procesach, afiliacje, panel, ceny, opisy, rynek, modele i koszty.
Najważniejsze: przychód ~600 zł/90 dni (06.11: 63 zł), ChatGPT 1 206 vs Google 21 sesji; Workers Builds
panelu pada w 22/33 buildów bez sygnału; Routine „Smyk drugi odczyt pt" dubluje Łowcę (ryzyko ~1 400 kredytów
Firecrawla w piątek); 97 otwartych pozycji „Do zrobienia"; z planu 06.11 weszło mniej niż połowa.
Decyzje E1–E13 z domyślną odpowiedzią do środy 07.01 — lista w raporcie. Plan „Teraz" (20 pozycji) rusza po decyzjach.


## 2026-12-31 09:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0109 Premiery — Nowości LEGO w styczniu 2027 dla fanów filmów i gier (Super Mario, Star Wars na 50-lecie, Harry Potter, NINJAGO, Minecraft; 12 zdjęć w paczce): https://tylkoklocki.pl/artykuly/nowosci-lego-w-styczniu-2027-dla-fanow-filmow-i-gier-super-mario/ . Commit `2fca634`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-31 08:15 · RADAR · Kalendarz 2027 pod osobnym adresem — ZROBIONE, zmiana planu z 07:10

**Marek: „zrób osobną stronę pod nowym adresem".** To unieważnia wpis z 07:10 (przepisanie tytułu starej strony na 2027) — **jutrzejszy przebieg NIE zmienia tytułu `/kalendarz-promocji-lego/`**. Stara strona zostaje jako zapis sezonu 2026 i jej tytuł „Kalendarz promocji LEGO 2026: wrzesień–grudzień" jest dla archiwum poprawny; to akurat zaleta tego wariantu, bo nic nie trzeba przepisywać.

**Zrobione dziś:**
- nowa strona **`/kalendarz-promocji-lego-2027/`** (110 linii): lead z odesłaniem do archiwum 2026, sekcja „Co trwa teraz i co dalej" z trzema styczniowymi oknami, `#styczen` z tabelą trzech upominków (50029 bez progu, 50038 od 160 euro, 50028 na 21–31.01 od 70 euro — wszystkie jako **doniesienie**), `#styczen-premiery` (ponad 160 premier, Star Wars na 50-lecie, modular 11391), `#styczen-wydarzenia` (13–14.01, Ferrari F80, przewidywane) oraz `#jak-kupowac` z trzema zasadami wyniesionymi z sezonu 2026;
- własne FAQ nowej strony, w tym nowy wpis **„Czy próg gratisu podany w zapowiedzi jest tym, który zastanę w koszyku?"** — bo to najmocniejsza rzecz, jakiej nauczył nas grudzień, i nie było jej w FAQ 2026;
- Black Friday 2027 policzony regułą czwartego czwartku: **26.11.2027**, Cyber Monday **29.11.2027** (reguła sprawdzona na znanych datach 2026);
- na starej stronie: **wskaźnik na nową tuż pod leadem** (ważny, bo do `/kalendarz-promocji-lego/` linkuje **35 tekstów w serwisie** i te linki dalej prowadzą do archiwum) oraz sekcja `#grudzien-styczen` zamieniona w jednoakapitowe odesłanie — tabela trzech upominków **nie jest duplikowana**, żyje tylko na stronie 2027.

**Czego jutrzejszy przebieg jeszcze dopilnuje:** statusów trzech grudniowych akcji na „zakończone" (dziś trwają do 23:59) oraz pierwszego sprawdzenia regulaminu LEGO.pl pod kątem styczniowych upominków — jeśli wejdą do „Zasad i warunków", tabela na stronie 2027 przechodzi z „doniesienia" na „potwierdzone".

**Do obserwacji, nie do zrobienia.** Przy tym wariancie generyczna fraza „kalendarz promocji LEGO" dalej celuje w adres z treścią 2026, a nowa strona startuje bez historii. 35 linków wewnętrznych też prowadzi do archiwum. Dlatego wskaźnik na górze starej strony jest tu elementem konstrukcji, a nie ozdobnikiem. Jeśli w lutym Search Console pokaże, że stara strona zbiera ruch na zapytania o bieżące promocje, najtańszą korektą jest przekierowanie wewnętrznych linków w tekstach na adres 2027 — numerów adresów nie ruszamy.
**Kto:** — Code (wykonane), Marek (do wiadomości)


## 2026-12-31 09:03 · CODE · katalog.json: 144 puste ceny katalogowe uzupełnione

Decyzja Marka 30.12. Skąd wzrost pustych z 44 do 144: zaciąg LEGO.pl w sesji Radaru 24.12 (fb5dae7) dopisał 101 cen do `rrp_potwierdzone.json`, ale nie przepisał ich do `katalog.json` (99 z nich wpadło do licznika); 144. pozycja to 71054 (16,79 zł w sety.json od 20.12, karta LEGO.pl). Strona tego nie odczuwała, bo `cenaKatalogowaSetu()` czyta rejestr przed katalogiem. `node scripts/kontrola-rrp.mjs --napraw`: 0 rozbieżnych, 144 uzupełnione (`null` → cena ze źródła zweryfikowanego, bez zmian formatu); wpisy z ceną 4956 → 5100, liczba wpisów 10346 bez zmian. kontrola-rrp kończy się teraz kodem 0.
## 2026-12-31 07:10 · RADAR · Decyzja Marka: tytuł i lead kalendarza też na 2027

**Marek: „Zmień też tytuł".** Dopisuję gotowe brzmienia, żeby jutrzejszy przebieg tylko je wstawił, a nie wymyślał na nowo — i żeby dziś było co zakwestionować.

Do podmiany 1 stycznia, razem z przełączeniem sekcji:

| Pole | Dziś | Od 1.01 |
|---|---|---|
| `title` | Kalendarz promocji LEGO 2026: wrzesień–grudzień | **Kalendarz promocji LEGO 2027: daty, progi i gratisy** |
| `opis` | …promocje LEGO do końca 2026… Black Friday 27.11 | **Wszystkie promocje LEGO 2027 w jednym miejscu: daty, progi kwotowe, gratisy GWP i Black Friday 26.11. Aktualizujemy przy każdej nowej promocji.** |
| lead | …od września do grudnia 2026… | **Wszystkie znane promocje i wydarzenia LEGO w 2027 roku – z datami, progami kwotowymi i naszą oceną, czy warto czekać. Okna z 2026 roku zostają niżej jako archiwum, bo pokazują, ile warte były zapowiedzi.** |

Dwa wpisy FAQ też się dezaktualizują 1 stycznia i idą w tej samej paczce:
- „Kiedy najlepiej kupować zestawy LEGO?" — fragment „(w 2026: 30 listopada)" zmienia się na **„(w 2027: 29 listopada)"**;
- „Kiedy jest Black Friday 2026?" → **„Kiedy jest Black Friday 2027?"**, a w odpowiedzi **26 listopada 2027, Cyber Monday 29 listopada**.

Daty 2027 policzone, nie zgadnięte: Święto Dziękczynienia 2027 wypada 25 listopada, więc Black Friday to **26.11.2027**, a Cyber Monday **29.11.2027**. Tą samą regułą wychodzą znane nam daty 2026 (27.11 i 30.11), więc reguła się zgadza.

**Jedno zastrzeżenie, którego nie przemilczam.** Zmiana tytułu z „2026" na „2027" oddaje zapytania typu „kalendarz promocji LEGO 2026", które w styczniu jeszcze mają ruch (ludzie sprawdzają, co było), w zamian za budowanie pozycji pod „2027". Przy stronie aktualizowanej co tydzień to właściwy kierunek i tak robi się z kalendarzami rocznymi — ale jeśli w styczniu zobaczymy w Search Console spadek na starych zapytaniach bez odbicia na nowych, warto wrócić do wariantu z 28.12, czyli osobnej strony na rocznik i archiwum pod starym adresem.
**Kto:** — Code (wykonanie 1.01), Marek (jeśli ma być inne brzmienie tytułu — dziś jest moment, żeby to powiedzieć)


## 2026-12-31 06:40 · RADAR · Decyzja Marka: kalendarz przełączamy na styczeń

**Marek: „Tak, przełącz".** Zapisuję, bo przebieg Radaru 1 stycznia ma to wykonać, a kontener między przebiegami bywa odtwarzany.

Co robi jutrzejszy przebieg, w tej kolejności:
1. **Statusy grudniowych akcji na „zakończone"** — wyprzedaż LEGO.pl (24–31.12), podwójne punkty Insiders (26–31.12) i gratis 40776 (do 31.12). Dziś, 31 grudnia, wszystkie trzy jeszcze trwają, więc nie zamykam ich z wyprzedzeniem.
2. **Nowa sekcja H2 „Styczeń 2027"**, do której przenosi się tabela trzech upominków z `#grudzien-styczen` (50029 do Wieży zegarowej bez progu, 50038 od 160 euro, 50028 Rok Kozy 21–31.01 od 70 euro) — wszystkie nadal jako **doniesienie**, dopóki nie staną w sekcji „Zasady i warunki" na LEGO.pl. Pierwsze sprawdzenie regulaminu 1 stycznia rano.
3. **Nagłówek „Co trwa teraz i co dalej"** przestawiony na styczeń.

**Uwaga do rozstrzygnięcia z 28.12.** Ta decyzja domyka przy okazji tamto pytanie — zostajemy przy **jednym adresie** `/kalendarz-promocji-lego/` rozszerzanym na 2027, zamiast zakładać `/kalendarz-promocji-lego-2027/`. Tak to wykonuję, ale jeśli Marek chciał osobnej strony na rocznik, wystarczy słowo: sekcja styczniowa jest na tyle świeża, że przeniesienie jej pod nowy adres to jeden przebieg, a nie przepisywanie.

**Czego jutrzejszy przebieg NIE zrobi bez osobnej decyzji:** tytułu i leadu strony („Kalendarz promocji LEGO 2026: wrzesień–grudzień") nie przepisuję na 2027 w tym samym ruchu — tytuł jest w indeksie wyszukiwarki i w kolejce indeksacji, więc jego zmiana to osobny krok, który warto zrobić świadomie, a nie przy okazji zamykania grudnia.
**Kto:** — Code (wykonanie 1.01), Marek (tytuł i lead, jeśli zmieniamy)


## 2026-12-31 06:10 · RADAR · Do zrobienia

**LEGO.pl · 31.12** — **obniżyło próg gratisu w trakcie trwania akcji**: 27 grudnia kafelek upominku 40776 żądał „ponad 705 zł", dziś rano przy tym samym upominku i tej samej dacie końca stoi **„ponad 625 zł"**. Nie napisał o tym nikt — znalezione u źródła, nie u konkurencji.
**Mamy?** — tak, od dziś: kalendarz poprawiony w ośmiu miejscach (nagłówek sekcji, tabela warunków, nawigacja, H2 grudnia, przeliczenie wartości i sekcja o styczniu).
**Zrobić:** — zrobione, razem z wnioskiem na przyszły sezon: **próg podany w zapowiedzi nie jest progiem, który zastaniesz w koszyku** — w grudniu zmienił się cztery razy (330 → 625 → 705 → 625), dwa razy w dół. Przeliczenie wartości upominku też poprawione: 109,99 zł to przy nowym progu około 18% jego wartości, nie 16%.
**Kto:** — Code (dane, strona) — wykonane.

**LEGO.pl · 31.12** — ósmy i ostatni odczyt wyprzedaży: **105 pozycji, 64 zestawy, 11 po −50%**.
**Mamy?** — tak: pełna tabela ośmiu odczytów w `#grudzien-wyprzedaz`.
**Zrobić:** — zrobione: bilans całej akcji (**ubyło 44% zestawów, ale 68% rabatów −50%**) plus niespodzianka z ostatniego dnia — **rabatów −50% jest 11, czyli o jeden więcej niż wczoraj**. Pula nie topnieje monotonicznie, zestawy potrafią do niej wrócić; dopisane, bo psuje to proste „im później, tym mniej".
**Kto:** — Code (dane, strona) — wykonane.

**Z wczorajszego zgłoszenia — częściowo załatane.** Zrzuty Empiku i x-komu poszły wczoraj (commit `f3ccd3d`: 5015 cen Empiku, 382 x-komu) i pokrycie 152 styczniowych zestawów wzrosło z **5/152 do 133/152** dla Empiku oraz z **0/152 do 94/152** dla x-komu. **Smyk nadal 0/152** — jutro premiera, a to jedyny sklep bez żadnego pokrycia, bo jego mapa adresów pochodzi z jednorazowego zrzutu katalogu i nowości same do niej nie wchodzą. Bez odpowiedzi zostaje też pytanie, skąd ten zrzut wziąć.
**Kto:** — Marek (skąd zrzut katalogu Smyka), potem Code

**Dwie luki w rejestrze przecieków** (z aktualizacji fanklockow z 30.12, obie do weryfikacji u źródła branżowego, nie do przepisania z ich tabeli):
**1.** ICONS nie ma **ani jednej pozycji F1 na 2027**, a oni zapowiadają historyczny bolid — przy naszym szerokim pokryciu Formuły 1 (Speed Champions 77267–77277, cztery zestawy City, dwa Editions, kalendarz 43057) to wyrwa akurat w serii dla dorosłego kolekcjonera.
**2.** Marzec 2027 w Editions mamy tylko jako dwa bolidy, **bez zapowiadanej fali piłkarskiej** — a to seria, wokół której kręciła się grudniowa akcja Media Expert z 43018.
**Kto:** — Code (Scout)


## 2026-12-30 21:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0108 Premiery — Ponad 160 nowości LEGO w styczniu 2027, przewodnik dla dzieci i rodziców (11 zdjęć w paczce): https://tylkoklocki.pl/artykuly/ponad-160-nowosci-lego-w-styczniu-2027-przewodnik-dla-dzieci/ . Uwaga importera: brak artykułu o 60528 — link prowadzi do huba zestawu. Commit `87eca69`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 30.12.2026 — Redesign 1320 px na produkcji (Claude Code)

**Zrobione:**
- Gałąź `prototyp-1320` (60 commitów, przegląd podstron z Markiem 29–30.12) weszła
  na `main` jako `1ed187bb` po akceptacji Marka. Produkcja serwuje nowy layout
  od ok. 15:30; kopia stanu sprzed wdrożenia to commit `f3ccd3d8` (tag
  `produkcja-przed-1320` istnieje tylko lokalnie — proxy GitHuba nie przyjmuje
  tagów z sesji; Marek może go wypchnąć sam).
- Audyt przed wdrożeniem: build `main` vs build prototypu, 10 681 stron w obu;
  title, description, canonical, H1, JSON-LD, alty i liczba linków identyczne
  na każdej stronie. Dane: żaden plik `src/data` nie zmalał, `galerie.json`
  89 → 1011 kluczy, `zdjecia_modeli.json` nowy (zdjęcia złożonych modeli).
- Jeden typ w całym serwisie: tabela zestawów (`TabelaSetow`), tabele cen
  (`.tabela-cen`, także w treści artykułów z `remark-ceny`), plakietki-pigułki,
  przyciski sklepów z promieniem 8 px i czerwonym hoverem, karty 10 px bez
  ramek wokół zdjęć, nagłówki z wypustkami w wadze 900.

**Do zrobienia / uwagi:**
- Nieobejrzane w przeglądzie (drobne): O nas, polityka prywatności, strony
  miesięcy w Nowościach.
- Deal 75367 Venator ma dwa H1 (treść wpisu, było już przed redesignem).
- Gałąź `prototyp-1320` można skasować; dalsze poprawki layoutu robimy
  normalnie na gałęziach roboczych → `main`.

**29.12.2026 (Code, prototyp 1320) — do zrobienia PRZY WDROŻENIU gałęzi `prototyp-1320` na main:**
galerie z września (88 zestawów, m.in. 42218–42236, 60478–60494) mają na poz. 1 zdjęcie
główne z `obrazy.json` (to samo `productGfx`); szablon huba na prototypie je pomija, w danych
zostały, bo klucze R2 są pozycyjne, a main pokazuje te galerie bez osobnego pudełka. Po wdrożeniu:
`node scripts/galerie-planeta.mjs --przejrzyj` z usuwaniem wpisów o id zdjęcia głównego (dziś
skrypt je celowo zostawia – komentarz przy `glowne++`), potem `r2-obrazy.mjs --klucze` dla
zmienionych zestawów i czyszczenie cache brzegu dla `/img/<nr>-<i>.jpg` (max-age 30 dni).
Odłożony też 1 duplikat wizualny na zestawie żywym na main: 75461 poz. 4.
Decyzja Marka 29.12: strony serwisu w tej samej karcie (cofnięte 13.09), nowa karta tylko `/idz/`.
## 2026-12-07 · CODE · Statystyki Google per strona /zestaw/ dla Piotra
## 2026-12-30 13:15 · CODE · Zrzuty Empiku i x-komu z 30.12 wczytane

Pliki od Marka (Cowork, zrzut z 2026-12-30). **Empik:** 5736 pozycji → 5015 cen (odrzucone: gadżety 388, spoza katalogu 317, sanity 3, obca marka 2, konflikt numeru 1 — razem 12%); oferty_feed: 258 nowych, 1345 zmian cen, 76 ofert zniknęło ze zrzutu; sety.json 1378 ofert empik; nowe minimum 75388 123,99 zł. `redirects.empik` 5025 → 5215 (61 zaktualizowanych, 73 martwe usunięte, 155 adresów odrzuconych jako nie-karty). **x-kom:** 590 pozycji, 198 niedostępnych, 382 ceny; 122 nowe oferty, 60 zmian, 25 zniknęło; `redirects.xkom` 496 → 590 (106 nowych, 12 martwych usuniętych). historia-cen +1886 wpisów. kontrola-rrp: 0 rozbieżnych (kod 1 z powodu 144 pustych cen katalogowych, które źródło zna — stan katalogu, nie importu). Liczba wpisów feedu (9406) i sety.json (1560) bez zmian.

## 2026-12-30 09:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: Recenzje 041 — 60487 Żółta taksówka (5 zdjęć w paczce): https://tylkoklocki.pl/artykuly/lego-60487-zolta-taksowka-recenzja/ . Commit `81ea427`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-30 06:20 · RADAR · Do zrobienia

**fanklockow.pl · 29.12** — w aktualizacji ofert wskazali dobre ceny przedsprzedażowe styczniowych premier **w Smyku**.
**Mamy?** — nie, i to szerzej niż jeden sklep: **za dwa dni wchodzi 152 zestawy, a nasze tabele nie pokażą przy nich ani Smyka, ani x-komu.** Policzone na zestawach z premierą 2027-01: linki Smyka **0/152**, x-kom **0/152**, Empik **5/152**, przy Allegro 138/152, Media Expert 115/152 i Planecie Klocków 40/152.
**Zrobić:** — przed 1 stycznia wgrać świeży zrzut katalogu Smyka (`smyk-ceny.mjs`), bo `smyk-odswiez.mjs` czyta adresy z `redirects.smyk`, a ta mapa ma 704 wpisy z jednorazowego zrzutu i nowości same do niej nie wchodzą. Ceny Smyka są przy tym świeże (280 zestawów z datą 29.12), więc brakuje wyłącznie adresów. x-kom i Empik dociągnie poniedziałkowy zrzut, czyli **4 stycznia — trzy dni po premierze**.
**Kto:** — Code (dane) + Marek (skąd zrzut katalogu Smyka)

**43058 Ferrari SF-26 — diagnoza domknięta (wczoraj: „przyczyny nie ustaliłem").** Wyszukiwarka LEGO.pl na zapytanie „43058" **nie zwraca tego zestawu** (oddaje 20 niezwiązanych numerów), a `categories/lego-editions` oddaje samą stronę zgód. Karta istnieje wyłącznie pod bezpośrednim adresem, a nasz zaciąg chodzi po dwóch listingach (`all-sets`, `sales-and-deals`) — **to nie błąd parsera ani zaciągu, tylko granica metody opartej na listingach.**
**Zrobić:** — rozszerzyć ścieżkę `lego-strony.mjs` (dziś sprawdza tylko istnienie karty) o odczyt ceny po numerze, dla zestawów, które mamy w katalogu, a listing ich nie pokazuje. Pilne, bo **Piotr opublikował dziś tekst o obu bolidach z ceną 389,99 zł w tytule**, a hub `/zestaw/43058/` tej ceny nie pokazuje.
**Kto:** — Code (dane, strona)

**LEGO.pl · 30.12** — siódmy i przedostatni odczyt wyprzedaży: **110 pozycji, 65 zestawów, 10 po −50%**.
**Mamy?** — tak: tabela odczytów w `#grudzien-wyprzedaz`.
**Zrobić:** — zrobione: siódmy wiersz plus bilans całej akcji na dzień przed końcem — **ubyło 43% zestawów, ale aż 71% rabatów −50%** (z 34 na 10). Dopisany wniosek zakupowy: przy akcji „do wyczerpania zapasów" ostatni dzień jest najgorszym momentem, nie najlepszym.
**Kto:** — Code (dane, strona) — wykonane.

**Luka na luty (nie pozycja na dziś):** rejestr przecieków ma **zero pozycji wielkanocnych na 2027** (sprawdzone z normalizacją diakrytyków), a fanklockow mają już pierwsze informacje o lutowych zestawach wielkanocnych. Luty jest następnym sezonowym momentem po styczniowej fali.
**Kto:** — Code (Scout) — zweryfikować u źródła branżowego i dopisać z własnym źródłem, nie przepisywać ich tabeli.


## 2026-12-29 14:52 · CODE · Skrzynka tekstów Piotra — poprawka 0107

Źródło: GitHub. Piotr przysłał poprawioną wersję 0107 Premiery (commit w repo tekstów c6999c3: „skala bolidów Editions a Icons”). Tekst zastąpiony pod tym samym adresem: https://tylkoklocki.pl/artykuly/lego-editions-43058-ferrari-sf-26-i-43059-cadillac-mac-26-bolidy-f1/ — commit `da6c749`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-29 09:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0105 Rankingi — Najciekawsze zestawy LEGO 2026, podsumowanie roku (5 zdjęć w paczce): https://tylkoklocki.pl/artykuly/najciekawsze-zestawy-lego-2026-podsumowanie-roku/ . Commit `a3a129b`. W trakcie przebiegu Piotr dorzucił 0107 Premiery — LEGO Editions 43058 Ferrari SF-26 i 43059 Cadillac MAC-26 (5 zdjęć): https://tylkoklocki.pl/artykuly/lego-editions-43058-ferrari-sf-26-i-43059-cadillac-mac-26-bolidy-f1/ — opublikowany w tym samym przebiegu, commit `ddc0eb0`. Dwa powiadomienia wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-29 06:15 · RADAR · Do zrobienia

**fanklockow.pl · 28.12** — „Dwa duże, marcowe bolidy już na LEGO.pl": 43058 Ferrari SF-26 i 43059 Cadillac MAC-26, premiera 1 marca 2027.
**Mamy?** — połowicznie. Sprawdzone u źródła: obie karty istnieją na LEGO.pl, obie po **389,99 zł** z etykietą „Wkrótce dostępne (1 marca 2027)". Dzisiejszy wtorkowy zaciąg złapał cenę **43059**, ale przy **43058 nie ma w `oferty_feed.json` ani ceny, ani daty** — hub `/zestaw/43058/` nie pokazuje ceny, którą konkurencja już cytuje.
**Zrobić:** — sprawdzić, dlaczego zaciąg pomija 43058, i uzupełnić cenę normalną ścieżką. **Przyczyny nie ustaliłem i nie zgaduję:** adres `lego.com/pl-pl/categories/lego-editions` oddaje nam samą stronę zgód (8 KB), tak samo jak znana nam strona wydarzeń, więc nie sprawdziłem, czy 43058 w ogóle stoi na którymś listingu.
**Kto:** — Code (dane, strona)

**Wzorzec zgłaszany drugi raz (pierwszy 24.12): ceny przedsprzedażowe nie wchodzą do rejestru.** Zestawy w przedsprzedaży mają na LEGO.pl polską cenę, a u nas `cena_katalogowa` zostaje pusta, bo generator pliku `--rrp` pomija pozycje „Wkrótce dostępne". Dziś dotyczy to już **czterech numerów**: 43036 (126,99 zł), 43057, 43058 i 43059 (po 389,99 zł). **Za trzy dni wchodzi ponad 150 premier**, więc to przestaje być drobiazgiem.
**Zrobić:** — rozstrzygnąć, czy rejestr write-once ma przyjmować ceny przedsprzedażowe z etykietą „przedsprzedaż", czy mają czekać na dzień premiery. Przy drugim wariancie huby nowości przez cały styczeń pokazują pustą cenę katalogową, mimo że LEGO.pl ją podaje.
**Kto:** — Marek (decyzja), potem Code

**Własna korekta.** Wczoraj napisałem w kalendarzu, że po świętach wyprzedaż „niemal stanęła" i że to, co widać, jest w dużej mierze tym, co zostanie. Dziś ubyło dziewięć zestawów (125 → 113 pozycji, 78 → 69 zestawów, 15 → 11 po −50%), więc zdanie się nie obroniło. Przepisane: ubytki idą nierówno (−20, −6, −8, −2, −9), a jedyna prawidłowość to topnienie najgłębszego progu — dwie trzecie pozycji w sześć dni. **Prognozy, co zostanie 31 grudnia, już nie stawiam.**
**Kto:** — Code (dane, strona) — wykonane.

**Zamknięte: parser się obronił.** Wtorkowy runner „Dane wt" przeszedł dziś o 04:53 i zapisał ceny z listingu 29.12 — poprawka z 24.12 wytrzymała pierwszy planowy przebieg po dwóch wtorkach alarmu.


## 2026-12-28 09:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0106 Aktualności — nieoficjalnie 50038 Papużki na kwitnącej gałązce jako upominek od 1 stycznia 2027: https://tylkoklocki.pl/artykuly/nieoficjalnie-lego-50038-papuzki-na-kwitnacej-galazce-maja-byc/ ; Recenzje 040 — 21064 Paryż, miasto miłości (10 zdjęć w paczce): https://tylkoklocki.pl/artykuly/lego-21064-paryz-miasto-milosci-recenzja/ . Commit `bd2f792`. Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-28 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-12-28.md` (PDF u Marka). Mail „Zadania bez właściciela — 28.12.2026" (id `01a2bbd8`): 117 pozycji — Piotr 24, Marek 30, Code 61, Cowork 2 (tydzień temu 108; zamknięte 6: reguła workera 27.12, zrzut Empiku i x-komu 22.12, runner Wycofań, alarm parsera LEGO.pl, Firecrawl 60, Smyk 144). Archiwum: 13 wpisów (12 → `2026-12`, 1 → `2026-11`). Kamienie: 1 = 2 z 3 (Performers 8 zatw. 267,45 zł, 0 nowych; **Adtraction 0, bo Smyk bez trackera — decyzja 28.08**), 2 = 2 sklepy, 3 = **8,4/dzień** (7 dni; 14 dni 55,4; 28 dni **49,8**) — koniec sezonu: 14–17.12 po 112–179, od 21.12 po 3–18; ChatGPT 35 z 59, Empik 4 (tydzień temu 386), TD 0 transakcji w 7 dniach, 4 = 903 (odczyt z 06.11, 52 dni). **Fala 22.12 19–20 UTC: 472 kliknięcia spoza PL z `/nowosci/` i `/wycofania/` przeszły jako human** (ME 214 → Performers pokazuje 211 kliknięć w tygodniu przy 9 prawdziwych) — przed regułą; **od 27.12 reguła odrzuciła 162** (95 + 67). Boty 14 417 (38 367). Google 6 / 332 (6 / 494). Build 10 197 hubów, sitemapa 2 593; kolejka 773 zaindeksowane z 850. Inspekcja: 11391 i 43036 „unknown to Google", 10374 i `/zapowiedzi-lego-2027/` zeskanowane bez indeksu — ↻ pod pozycją 21.12 (10374), bez drugiego wpisu. Kontrola linków: 1 martwy (Lidl 10954 — Łowca sam skasował wpis, `fee7f99a`), Smyk 6/18 w blokadzie. Firecrawl: 13 636 z 15 029. Pozycje poniżej są nowe.

**133 polskie kliknięcia do Smyka w 30 dniach (704 karty w `redirects.smyk`) idą wprost na `smyk.com/pl/pl/p/…` bez trackera Adtraction — sprawdzone 28.12 na produkcji (`/idz/smyk/10311` z refererem hubu, `x-tk-test`); Adtraction od początku pomiaru 0 transakcji, więc kamień 1 („trzy sieci") jest bez tego nieosiągalny.**
**Mamy?** — tak, świadomie: decyzja Marka z 28.08.2026 w `afiliacje_rejestr.json` („LINKUJEMY BEZ PROWIZJI" — deeplink Adtraction gubił `trg=` w handoffie do netSalesMedia, klient lądował na stronie głównej Smyka); od tamtej pory bez ponownego testu.
**Zrobić:** — w panelu Adtraction (generator linków, Smyk PL) wygenerować deeplink do karty `https://www.smyk.com/pl/pl/p/lego-botanicals-orchidea-kwiaty-10311-i7089503` i kliknąć raz we własnej przeglądarce: ląduje na karcie → „tak", Code owija cele z `redirects.smyk` w `src/worker.js` (po zgodzie, test jak 27.12); strona główna → „nie", Smyk dostaje w rejestrze i tabeli EPC stały status „bez prowizji", kamień 1 liczymy dla dwóch sieci.
**Kto:** — Marek (panel Adtraction, decyzja)
↻ 2026-12-31 (Kontroler): Marek 31.12 — „pierwszą sprawdzę w panelu"; czeka na wynik testu deeplinku w Adtraction. Do tego czasu Smyk w tabeli EPC = bez prowizji.

**Firecrawl ma 13 636 z 15 029 kredytów (odnowienie 23.12), ale automat `smyk-odswiez.mjs` (`DO_KIEDY_AUTO = '2026-12-31'`) wygasa za trzy dni, piątkowy odczyt Smyka (`trig_01SLg8WTqDmV7GW29RJKpgpG`) jest wyłączony od 14.12, a blokada Smyka trwa (kontrola linków 28.12: 6 z 18 kart w blokadzie) — od 05.01 wtorkowy Smyk przy blokadzie skończy się na 0 cen.**
**Mamy?** — częściowo: Dane wt 29.12 przejdzie jeszcze z automatem; koszt jednego odczytu Smyka przez Firecrawl ok. 700 kredytów.
**Zrobić:** — zgoda na `DO_KIEDY_AUTO = '2027-01-31'` (Code, jedna stała w `scripts/smyk-odswiez.mjs`) i włączenie piątkowego triggera od 02.01 (Kontroler) — ok. 5 600 kredytów miesięcznie; albo „tylko wtorek" (ok. 2 800), piątek zostaje wyłączony.
**Kto:** — Marek (decyzja), potem Code (stała) i Kontroler (trigger)
→ zamknięte 31.12.2026 (decyzja Marka 31.12 „zgoda na decyzję 2 i 3"): `DO_KIEDY_AUTO` = `2027-01-31` w `scripts/smyk-odswiez.mjs`; piątkowy `trig_01SLg8WTqDmV7GW29RJKpgpG` włączony (`update_trigger enabled=true`, nazwa „do 31.01"), pierwszy przebieg pt 01.01.2027 05:30; zapis w `materialy/zadania-cykliczne.md`, RUNBOOK „Smyk", `scripts/README.md`. Po 31.01 znów decyzja: skasować albo przedłużyć.

**SPRZECZNOŚĆ: `/zapowiedzi-lego-2027/` (zaktualizowano 10.12) nazywa 11392 Diuna: Szej-Hulud przeciekiem, a `sety.json` ma go jako potwierdzony — premiera 2027-01, polska cena katalogowa 669,99 zł (`swiezosc-tekstow.mjs` 28.12).**
**Mamy?** — częściowo: dane i hub `/zestaw/11392/` poprawne, błąd tylko w tekście strony; 77094 i 30748 z plakietką „przeciek" są w `sety.json`, ale LEGO ich nie wystawiło — do rozstrzygnięcia przy okazji.
**Zrobić:** — w `src/pages/zapowiedzi-lego-2027.md` przenieść 11392 z przecieków do potwierdzonych (669,99 zł, styczeń), sprawdzić 77094 i 30748 wobec `przecieki.json`, podnieść `zaktualizowano`.
**Kto:** — Code (dane, strona)

## 2026-12-28 06:15 · RADAR · Do zrobienia

**faniklockow.pl · 27.12** — założyli **dwie nowe strony rocznikowe naraz**: kalendarz gratisów LEGO na 2027 i kalendarz klockowych eventów w Polsce na 2027.
**Mamy?** — częściowo i z terminem: nasz kalendarz to **jedna strona** `/kalendarz-promocji-lego/` z tytułem „Kalendarz promocji LEGO 2026: wrzesień–grudzień" i jedenastoma sekcjami od sierpnia do grudnia. **Za cztery dni staje się opisem miesiąca, który minął.**
**Zrobić:** — **decyzja: rozszerzyć ten adres na 2027 (tytuł, lead, nowe sekcje, zachowana historia linków) albo założyć `/kalendarz-promocji-lego-2027/` i zlinkować oba.** Adres ma za sobą pięć miesięcy zbieranej pozycji w wyszukiwarce, więc to wybór SEO-wy, nie redakcyjny — dlatego nie rozstrzygam go sam. Termin: 1 stycznia.
**Kto:** — Marek (decyzja), potem Code (wykonanie)

**Zrobione dziś, bez ryzyka przy każdym wariancie.** Sekcja `#grudzien-styczen` przestała się nazywać „Czego o styczniu nie wiemy" i dostała tabelę trzech styczniowych upominków, które mamy już w danych: **50029 Kasa biletowa** do Wieży zegarowej 11391 bez progu kwotowego, **50038 Papużki** od 160 euro i **50028 Rok Kozy** 21–31.01 od 70 euro. Wszystkie trzy jako **doniesienie**, bo polskiego regulaminu nie ma dla żadnego — z uzasadnieniem z grudnia: próg zmieniał się dwa razy (330 → 625 → ponad 705 zł), a Rok Kozy przesunął się o cztery tygodnie, bo LEGO pomyliło się we własnym komunikacie. Dopisane też, że progi w euro nie przeliczają się wprost: grudniowe 705 zł to wynik kursu, nie okrągła kwota.
**Kto:** — Code (dane, strona) — wykonane.

**faniklockow.pl · 27.12** — kalendarz eventów 2027 to pozycja, której u nas nie ma wcale.
**Mamy?** — nie: jest tylko sekcja `#wydarzenia` z jednym terminem na przyszły rok (13–14.01, „Zbuduj i Zabierz" z Ferrari F80, przewidywane, jedno źródło) i przyznaniem wprost, że `lego.com/pl-pl/stores/events` oddaje nam samą stronę zgód.
**Zrobić:** — wrzucić do istniejącej decyzji Marka o osobnej stronie wydarzeń jako punkt odniesienia. **Ważenie z mojej strony: wydarzenia nie generują ruchu afiliacyjnego, więc to nie jest temat na pierwsze miejsce** — ale jest to temat, w którym konkurencja ma stronę, a my zdanie w cudzej sekcji.
**Kto:** — Marek (decyzja)

**LEGO.pl · 28.12** — piąty odczyt wyprzedaży: **125 pozycji, 78 zestawów, 15 po −50%**; licznik na stronie potwierdza liczbę pozycji.
**Mamy?** — tak: tabela odczytów w `#grudzien-wyprzedaz`.
**Zrobić:** — zrobione: piąty wiersz. Ubytki zestawów po kolei to −20, −6, −8, −2, więc **po świętach akcja niemal stanęła**, ale najgłębszy próg topniał przez cały czas, z 34 pozycji do 15. Do końca zostały trzy dni i to, co widać dziś, jest już w dużej mierze tym, co zostanie.
**Kto:** — Code (dane, strona) — wykonane.

## 2026-12-28 05:10 · SCOUT · Do zrobienia

**Nasz wczorajszy tekst o 50029 wyszedł pod tytułem „Nieoficjalnie…", a zestaw jest oficjalny od 27 grudnia — tego dnia Brickset opublikował zapowiedź z numerem, karta katalogowa podaje 237 elementów i 18+, a StoneWars zatytułował swój wpis „offiziell vorgestellt".**
**Mamy?** — częściowo: dane w `sety.json` są jako potwierdzone (przeciek rozstrzygnięty 27.12), ale [tekst](https://tylkoklocki.pl/artykuly/nieoficjalnie-lego-50029-kasa-biletowa-ma-byc-upominkiem-do-wiezy/) mówi „według nieoficjalnych informacji". Nieznany pozostaje wyłącznie polski regulamin akcji, nie sam zestaw.
**Zrobić:** — poprawić tytuł, lead i `seo_tytul` na stan oficjalny (zostawiając zdanie, że polskiego regulaminu LEGO jeszcze nie opublikowało), adres bez zmian — tak jak przy 0052 z 11.12.
**Kto:** — Piotr (tekst)

**Drugi styczniowy upominek: 50038 Papużki na kwitnącej gałązce — 409 elementów, 8+, bez minifigurek, gratis do zamówień w sklepie LEGO od 1 stycznia 2027 (w Niemczech próg 160 euro).**
**Mamy?** — tak po stronie danych: [50038](/zestaw/50038/) w `sety.json` z `bez_rrp`; tekstu nie ma, a kalendarz promocji nie zna jeszcze żadnego ze styczniowych okien.
**Zrobić:** — jedna krótka forma o tym, co LEGO rozdaje w styczniu: 50038 przy progu kwotowym i 50029 przy konkretnym zestawie (Wieża zegarowa 11391) — dwa różne mechanizmy w tym samym tygodniu, więc czytelnik musi wiedzieć, że progu 160 euro nie zbiera się na kasę biletową.
**Kto:** — Piotr (tekst)

## 2026-12-27 14:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0103 Aktualności — Stoisko z gorącą czekoladą 40776 gratis i podwójne punkty Insiders: https://tylkoklocki.pl/artykuly/stoisko-z-goraca-czekolada-40776-gratis-na-lego-pl-i-podwojne-punkty/ ; 0104 Aktualności — nieoficjalnie 50029 Kasa biletowa jako upominek do 11391: https://tylkoklocki.pl/artykuly/nieoficjalnie-lego-50029-kasa-biletowa-ma-byc-upominkiem-do-wiezy/ ; oraz 25 kart P07 (18 nadpisanych nowszą wersją, 7 nowych; 40743 — seria z katalogu: Seasonal). Commit `dce5026`, repo tekstów `29b9c96` (pliki w opublikowane/). Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-27 06:20 · RADAR · Do zrobienia

**fanklockow.pl · 26.12** — w dopisku do tekstu o wyprzedaży: „Gratis, punkty i kilka nowych przecen".
**Mamy?** — punkty tak (opisane 26.12 z regulaminu), **gratisu nie mieliśmy wcale**. Sprawdzone u źródła 27.12 rano: na stronie promocji LEGO.pl stoi kafelek upominku **40776 Stoisko z gorącą czekoladą** (256 elementów, 10+, wycena 109,99 zł), próg **ponad 705 zł**, koniec **31.12.2026**.
**Zrobić:** — zrobione: kalendarz dostał sekcję `#grudzien-gratis-705` z dwiema rzeczami, których nie napisał nikt — 40776 to **rocznik 2025** i był upominkiem już rok temu (drugi z rzędu grudniowy gratis z zeszłorocznego zapasu, po 40778), a sekcja „Zasady i warunki" **nie zawiera dziś warunków tego gratisu w ogóle**, więc nie wiadomo, od kiedy trwa, czy jest limit na gospodarstwo i czy liczą się zakupy w LEGO Store.
**Kto:** — Code (dane, strona) — wykonane.

**Błąd u nas, znaleziony przy okazji.** Karta 40776 w `karty_setow.json` mówiła czytelnikom „promocja zakończona" i odsyłała do sprzedawców — w trakcie trwającej akcji. Hub `/zestaw/40776/` buduje się właśnie z tej karty, więc czytelnik, który trafił tam z wyszukiwarki w dniu, w którym zestaw jest gratisem, dostawał informację odwrotną. Poprawione trzy miejsca: dwa FAQ, metryka „Sposób uzyskania" i akapit opisu. **Wniosek:** gdy LEGO wraca do zestawu-gratisu z poprzedniego sezonu, jego karta ma już w sobie zdanie, które się dezaktualizuje — przy kolejnym powrocie sprawdzać kartę od razu, nie tylko kalendarz.
**Kto:** — Code (dane, strona) — wykonane.

**fanklockow.pl · 26.12** — „Premiery LEGO na 01.2027 (z dystrybucją)", ponad 150 zestawów; to **drugi serwis w trzy dni** z kolumną dystrybucji (po faniklockow z 23.12).
**Mamy?** — nie dla zestawów jeszcze niesprzedawanych; zadanie stoi w dzienniku od 24.12.
**Zrobić:** — zrobić to zaraz po 1 stycznia: wtedy etykiety „Ekskluzywne" pojawią się na listingu LEGO.pl i kolumnę dystrybucji wypełnimy **z własnego zaciągu**, a nie z cudzej tabeli. Teraz jest pilniej niż 24.12, bo premiera jest za cztery dni.
**Kto:** — Code (dane, strona)

**LEGO.pl · 27.12** — czwarty odczyt wyprzedaży: **127 pozycji i 80 zestawów, 16 po −50%**; licznik na stronie LEGO.pl („Wyświetla 20 z 127") potwierdza liczbę pozycji co do jednej.
**Mamy?** — tak: tabela odczytów w `#grudzien-wyprzedaz`.
**Zrobić:** — zrobione: czwarty wiersz dopisany; ubytki zestawów po kolei to −20, −6, −8, więc tempo pierwszej doby się nie powtórzyło, ale najgłębszy próg stopniał z 34 pozycji do 16 w trzy dni.
**Kto:** — Code (dane, strona) — wykonane.

## 2026-12-27 05:10 · SCOUT · Do zrobienia

**Gratis do modularnej Wieży zegarowej ma numer i dane: 50029 Kasa biletowa, 237 elementów, 18+, dodawana wyłącznie do zakupu 11391 w sklepie LEGO od 1 stycznia 2027 — na ścianach pawilonu plakaty odsyłające do wcześniejszych modularów.**
**Mamy?** — tak po stronie danych: [50029](/zestaw/50029/) w `sety.json` z `bez_rrp` (nie jest sprzedawany osobno), a przeciek `gwp-modular-2027` z 9 grudnia rozstrzygnięty jako potwierdzony. Tekst o samej Wieży zegarowej jest z 15 grudnia, ale o gratisie nie ma w nim ani słowa, bo wtedy nie było wiadomo nic poza zdjęciem.
**Zrobić:** — dopisać do tekstu o 11391 (albo zrobić krótką formę) informację, co dokładnie dostaje kupujący 1 stycznia: 237-elementowy pawilon z kasą biletową, tylko przy zakupie modularu w sklepie LEGO, bez progu kwotowego. Przy zestawie za 1119,99 zł to realny argument „kup u LEGO, nie w markecie".
**Kto:** — Piotr (tekst)

## 2026-12-26 21:52 · CODE · Skrzynka tekstów Piotra — 9 recenzji ze zdjęciami

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Piotr wrzucił 9 recenzji (014, 016–023) z 5 zdjęciami każda (45 zdjęć). **Nowa:** Recenzje 014 — 11506 Bujające się roślinki: https://tylkoklocki.pl/artykuly/lego-11506-bujajace-sie-roslinki-recenzja/. **Aktualizacje** (ten sam adres, data publikacji zachowana, `zaktualizowano: 2026-12-26`): 016 Creeper 21276, 017 Pokój Autumn 42646, 018 Wehikuł czasu 77256, 019 Domek na kempingu 42682, 020 Darth Vader 75461, 021 Maszyna do pisania 31169, 022 Bolid F1 Alpine 77248, 023 Hogwart skrzydło szpitalne 76463. Commit `f5232fa`, repo tekstów `a350800`. Przed publikacją sprawdzone, że w tych 8 tekstach jedyną zmianą z sesji była galeria producenta w 77256 (`d863dc2`) — nadpisanie ją usunęło, przywrócona w `9702520`. Powiadomienie wysłane (same linki).

## 2026-12-26 09:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0102 Historyczne — LEGO Castle 1978–1992 (poprawiony przez Piotra po odrzuceniu 25.12 21:52, znacznik linku usunięty): https://tylkoklocki.pl/artykuly/lego-castle-1978-1992-od-zoltego-zamku-do-czarnych-rycerzy-czyli/ oraz Recenzje 039 — LEGO Botanicals 11504 Skrzydłokwiat: https://tylkoklocki.pl/artykuly/lego-11504-skrzydlokwiat-recenzja/ (razem 13 zdjęć) — commit `10b15e1`, repo tekstów `8c23eb9` (pliki w opublikowane/). Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików. Zamyka wpis 25.12 21:52.

## 2026-12-26 06:15 · RADAR · Do zrobienia

**fanklockow.pl · 25.12** — dopisali o 23:41, że weszły podwójne punkty Insiders, „ale nie do końca wiadomo, za co".
**Mamy?** — teraz tak, i dokładniej niż oni: regulamin przeczytany u źródła 26.12 rano daje **26–31.12.2026, osiemnaście zestawów wyliczonych imiennie** (od 11387 Świąteczny dom za 469,99 zł do 21065 Sagrada Família za 3199,99 zł), zamówienia online plus LEGO Store plus telefon, do wyczerpania zapasów, wymagany Insiders, **bez łączenia z inną ofertą Insiders, zniżką ani kuponem**.
**Zrobić:** — zrobione: kalendarz dostał sekcję `#grudzien-punkty-2` z pełną tabelą i dwoma rzeczami z naszych danych, których nie ma nikt — **72154 i 42228 stoją jednocześnie w wyprzedaży po −20%**, więc zakaz łączenia ofert robi z nich wybór, a nie sumę, a **10356 Star Trek Enterprise** to jedyny zestaw z tej osiemnastki na potwierdzonej liście wycofań grudniowych.
**Kto:** — Code (dane, strona) — wykonane.

**LEGO.pl · 24–26.12** — trzeci odczyt wyprzedaży: **136 pozycji, 88 zestawów, 18 po −50%** (24.12 było 170/114/34).
**Mamy?** — tak: tabela odczytów w `#grudzien-wyprzedaz`.
**Zrobić:** — zrobione: trzeci wiersz dopisany, plus zdanie o tym, że tempo kurczenia się spada (−20 zestawów pierwszej doby, −6 drugiej).
**Kto:** — Code (dane, strona) — wykonane.

**fanklockow.pl · 25.12** — w zapowiedziach ICONS 2027 **Brykający Kucyk** dostał status „wstępnie potwierdzony na listopad" (ok. 850 zł, 8+ minifigurek, w tym Peter Jackson).
**Mamy?** — nie i tak zostaje: StoneWars na swojej stronie przecieków LOTR 2027 (czytane 26.12) pisze wprost, że **nie wiadomo, czy zestaw wyjdzie w 2027, w 2028, czy w ogóle**, i zostawia puste pola numeru, elementów i ceny.
**Zrobić:** — nic; to nie luka, tylko różnica progu dowodowego. Dla porządku: nasz rejestr jest w tej fali mocniejszy od ich tabeli — 11395 Olifant mamy z premierą 1 lutego 2027 (oni trzymają go w styczniu), a 11399 Helmowy Jar z datą potwierdzoną wpisem w katalogu Brickset.
**Kto:** — —

**Lekcja o własnych danych (do RUNBOOK-a, jeśli Kontroler uzna).** Zabrałem się dziś za dopisanie przecieków LOTR 2027 jako „luki", bo grep po rejestrze nic nie znalazł. Nie znalazł, bo szukałem ciągu `ierscien` bez znaków diakrytycznych, a w danych stoi „Pierścieni". Rejestr ma te zestawy od września i października. **Zasada: szukanie po polskich danych normalizuje diakrytyki — inaczej samo produkuje fałszywe luki.** Sprawdziłem przy okazji domniemany duplikat wpisu o Helmowym Jarze (jeden bez numeru, drugi z 11399) — stary wpis już w opisie odsyła do nowszego, więc niczego nie ruszam.
**Kto:** — Code — wykonane (zapisane w bazie konkurencji).

## 2026-12-25 21:52 · CODE · Skrzynka tekstów Piotra — 0102 do poprawki

Źródło: GitHub. 0102 Historyczne (LEGO Castle 1978–1992, 8 zdjęć) **nie opublikowany**: importer odrzucił znacznik `[zobacz artykuł o LEGO 375 – link wewnętrzny]` (akapit 13) — artykułu o żółtym zamku 375 jeszcze nie ma, a importer nie zna takiego znacznika. Pliki w `do-poprawki/` z uwagami (repo tekstów `1f33a01`), powiadomienie o błędzie wysłane do Piotra i Marka. Do wyboru: Piotr usuwa znacznik (albo zostawia samo zdanie bez nawiasu) i wrzuca ponownie, albo sesja Code publikuje bez znacznika po zgodzie Marka.

## 2026-12-25 06:30 · RADAR · Do zrobienia

**KOREKTA WŁASNA — pozycja o rabacie na 43018 z wpisu 24.12 jest nieprawdziwa.** Napisałem wczoraj, także w mailu do redakcji, że zapowiadany przez fanklockow rabat „niemal −75%" się nie broni, bo wychodzi około −62%, a minimum 287 zł padło w listopadzie. Tymczasem **24.12 Media Expert zszedł na 199 zł**, czyli dokładnie 74% poniżej cennika 779,99 zł — i to jest **nowe minimum wszech czasów w naszym własnym rejestrze** (`ceny_baza.json`: 199 zł, 24.12.2026, mediaexpert). Runner Weryfikacja ofert zapisał tę cenę o 08:24, mój przebieg szedł o 06:00, więc w ręku miałem odczyt z 23.12 (309 zł). Błąd nie polegał na złych danych, tylko na postawieniu mocnej tezy („nie broni się w żadnym z dwóch punktów") na odczycie sprzed doby, w dniu, w którym ceny zmieniały się co godzinę. **Zasada na przyszłość:** zanim obalę czyjąś liczbę cenową, sprawdzam datę NASZEGO odczytu — starsza niż kilka godzin znaczy „czytam u źródła". 25.12 karta Media Expert pokazuje znowu 309,00 zł, więc okazja trwała około doby. Zdanie w kalendarzu o wartości gratisu Media Expert poprawione.
**Kto:** — Code — wykonane.

**LEGO.pl · 24–25.12** — wyprzedaż kurczy się szybciej, niż trwa: 24.12 rano 170 pozycji i 114 zestawów (34 po −50%), 25.12 rano **142 pozycje i 94 zestawy, a −50% tylko 20**.
**Mamy?** — tak, ale z rozjazdem: tekst Piotra z 24.12 podawał 114 zestawów (z listingu wyprzedaży), moja wczorajsza sekcja w kalendarzu 128 (z całego katalogu) — dwie różne podstawy pod tym samym nagłówkiem.
**Zrobić:** — zrobione: sekcja `#grudzien-wyprzedaz` przepisana na podstawę z regulaminu (24–31.12, do wyczerpania zapasów) z tabelą dwóch odczytów; tekst Piotra dostał datowaną aktualizację, bo **72039 i 75684 z jego tytułu mają dziś „Chwilowo niedostępne"** przy wciąż widocznej cenie po −50%.
**Kto:** — Code (dane, strona) — wykonane.

**Do decyzji: tytuł tekstu Piotra.** Nagłówek obiecuje „zamek Bowsera i Emerald City za pół ceny", a obu zestawów nie da się dziś kupić. W treści jest już aktualizacja, ale tytuł idzie do wyszukiwarki i do kolejki indeksacji. Nie zmieniam go sam, bo przepisanie tytułu opublikowanego tekstu to decyzja redakcyjna i SEO-wa, nie poprawka cenowa.
**Kto:** — Marek (decyzja) / Piotr (tekst)

## 2026-12-24 14:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano 0101 Aktualności — wyprzedaż na LEGO.pl do 31 grudnia (5 zdjęć): https://tylkoklocki.pl/artykuly/wyprzedaz-na-lego-pl-do-31-grudnia-114-zestawow-taniej-o-20-50-zamek/ — commit `c2eef6d`, repo tekstów `f5a9441` (pliki w opublikowane/). Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-24 08:00 · ŁOWCA · Do zrobienia

**43018 Lionel Messi — cieszynka spadł w Media Expert do 199 zł (−74% od RRP 779,99; wczoraj 309 zł) — nowe minimum historyczne (poprzednio 287 zł, Allegro 27.11), cena potwierdzona na karcie produktu przez kontrolę me-ceny-stron; to materializacja zapowiedzi fanklockow.pl z 23.12.**
**Mamy?** — częściowo: cena w danych i w hubie /zestaw/43018/, ale blok ofert ukrywa ją jako niepotwierdzoną (<50% potwierdzonego RRP); mail „podejrzany rynek" z 24.12 wysłany
**Zrobić:** — potwierdzić deal w panelu (`deale_potwierdzone.json`), żeby oferta pokazała się na stronie — albo skorygować RRP 779,99, jeśli uznajemy go za nierynkowy; przy −74% w regularnym sklepie decyzja jest pilna, bo zapas może zejść w dni
**Kto:** — Marek (decyzja, panel)
↻ 2026-12-25: okno 199 zł w ME zamknęło się po jednym dniu — karta wróciła na 309 zł; w zamian Allegro zeszło na 278 zł (−64%, nadal na sicie). Minimum 199 zł z 24.12 zostaje w ceny_baza.
→ zamknięte 2026-12-31: Marek potwierdził deal w czacie Łowcy — wpis 43018 w `deale_potwierdzone.json` (279,94 Allegro), oferta przestaje być ukrywana. Tego samego dnia karta ME wróciła z ~280 na 578,90 zł (odczyt Firecrawl), więc cena ME skorygowana w danych; post wstrzymany do decyzji Marka, bo ofertę sklepową zastąpiła marketplace'owa.

## 2026-12-24 06:20 · RADAR · Do zrobienia

**fanklockow.pl · 23.12** — o 23:32 napisali, że tuż po północy na LEGO.pl ruszyła świąteczna wyprzedaż z rabatami do 50%.
**Mamy?** — teraz tak; do dziś **nie**: ceny LEGO.pl w hubach stały z 08.12, bo parser listingu czytał **0 produktów z 22 kafelków**, więc przez pierwszą dobę największej przeceny miesiąca pokazywalibyśmy kwoty sprzed obniżki.
**Zrobić:** — zrobione w tym przebiegu: piąta pułapka parsera (etykiety `Price`/`Sale Price` sklejone z kwotami) naprawiona i przetestowana na dwóch zapisanych stronach, pełny zaciąg puszczony (1510/1510 kafelków, 66 stron, strażnik bez alarmu), 940 zestawów ma cenę LEGO.pl z 24.12, rejestr RRP +101 wpisów przy zerowej liczbie konfliktów, kalendarz dostał sekcję `#grudzien-wyprzedaz` (128 zestawów: 45 × −50%, 16 × −40%, 44 × −30%, 23 × −20%).
**Kto:** — Code (dane, strona) — wykonane.

**Sprawdzić po tym zaciągu (nie moja decyzja):** `lego-ceny.mjs` oznaczył **147 zestawów jako EOL** z reguły „nieobecne na listingu ponad 14 dni". Okno 14 dni wypada w okresie, w którym **przez 16 dni w ogóle nie zaglądaliśmy na listing**, więc część tej nieobecności jest naszą ślepotą, nie faktem. Próbka wypisana przez skrypt (20 numerów) jest w 20 na 20 już w `wycofania.json` jako wycofania potwierdzone, więc partia wygląda na trafioną — ale całość należy do audytu runnera Wycofań.
**Kto:** — Code (runner Wycofania) / Marek (decyzja, jeśli audyt pokaże fałszywe EOL-e)
→ Wycofania 2026-12-28: audyt partii 147 EOL zrobiony. Fałszywe EOL-e BYŁY — trzy zestawy
(76451, 10443, 77117) wróciły na listing 24.12, a 10443 i 77117 nawet do działu Ostatnie
zestawy; ich wpisy „wycofany" przywrócone do terminu grudzień 2026. Reszta partii podzielona
wg pewności: 76 zestawów nieobecnych w DWÓCH kolejnych zaciągach (08.12 i 24.12) przestawione
na „wycofany"; 68 widzianych jeszcze 08.12, czyli nieobecnych tylko w jednym zrzucie,
wstrzymane do zaciągu 30.12 — jeśli potwierdzi nieobecność, przejdą w przebiegu 04.01.
Decyzji Marka nie trzeba: audyt rozstrzygnął sam, a mechanizm sekcji A audytu wyłapał błędy.

**faniklockow.pl · 23.12** — zestawienie styczniowych premier z kolumną **dystrybucji** (szeroka / ekskluzywna dla LEGO); dzień wcześniej ten sam wymiar dołożył fanklockow w rozpisce rocznicowej.
**Mamy?** — nie dla zestawów jeszcze niesprzedawanych: pole `ekskluzyw` bierze się z etykiety „Ekskluzywne" na listingu, a styczniowe zestawy mają dziś „Nowość" albo „Wkrótce dostępne" (sprawdzone na zaciągu z 24.12).
**Zrobić:** — po 1 stycznia odczytać etykiety ze świeżego zaciągu i dopisać kolumnę dystrybucji do zapowiedzi 2027; dla czytelnika to różnica zakupowa, bo zestaw wyłącznie od LEGO nie dostanie rabatu w sklepie zewnętrznym, więc czekanie na przecenę nie ma sensu.
**Kto:** — Code (dane, strona)

~~**fanklockow.pl · 23.12** — „Cieszynka Messiego z historycznym giga-rabatem!" (zapowiadają niemal −75% na 43018).~~ **SKREŚLONE 25.12 — moja ocena była błędna, patrz wpis z 25.12 niżej.**
**Mamy?** — tak: `/zestaw/43018/` i sekcja `#grudzien-me-gratis`; ich liczba nie broni się w naszych danych — przy cenniku 779,99 zł najtańsza bieżąca oferta to około 299 zł (≈ −62%), a minimum 287 zł padło **27 listopada**, więc „historyczny" rabat historyczny nie jest. Na samym LEGO.pl zestaw stoi w pełnej cenie.
**Zrobić:** — zrobione: do sekcji o gratisie Media Expert dopisana proporcja (około dwóch piątych cennika) i to, że minimum padło przed świętami.
**Kto:** — Code (dane, strona) — wykonane.

**Drobne:** `sety.json` mówił przy 43036, że „polskiej ceny katalogowej LEGO jeszcze nie podało", a listing z 24.12 pokazuje przedsprzedaż po **126,99 zł** — tyle samo, co tekst Piotra opublikowany dziś rano. Zdanie poprawione; do rejestru write-once cena wejdzie normalną ścieżką po 1 stycznia, bo `--rrp` pomija pozycje „Wkrótce dostępne". Drugie drobne: `oferty_feed.json._meta.zaktualizowano` nadal pokazuje 2026-12-11, bo `lego-ceny.mjs` tego pola nie rusza.

## 2026-12-23 14:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano: 0100 Premiery — LEGO Editions 43036 Lamine Yamal (5 zdjęć): https://tylkoklocki.pl/artykuly/lego-editions-43036-lamine-yamal-pilkarskie-momenty-oficjalnie-diorama/ oraz Recenzje 038 — LEGO Technic 42232 Koenigsegg Sadair's Spear (5 zdjęć): https://tylkoklocki.pl/artykuly/lego-42232-koenigsegg-sadairs-spear-megacar-recenzja/ — commit `3ee5c6b`, repo tekstów `b847b14` (pliki w opublikowane/). Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-23 06:30 · RADAR · Do zrobienia

**fanklockow.pl · 22.12** — stała rozpiska rocznicowych dodatków na 50-lecie Star Wars datuje następcę 75192 (Sokół UCS, numer 75487) na listopad 2027.
**Mamy?** — częściowo: przeciek jest w `src/data/przecieki.json`, ale deal `/deale/deal-75192-sokol-millennium-minimum-przed-wycofaniem/` nie mówił o następcy ani słowem, za to straszył minioną już falą listopadowych promocji.
**Zrobić:** — zrobione w tym przebiegu: deal 75192 dostał akapit o przecieku 75487 (niska pewność, bez planu zakupowego) i aktualne zdanie o resztkach zapasów; wpis 75487 w `przecieki.json` ma dopisany rozjazd terminu 10 vs 11.2027.
**Kto:** — Code (dane, strona) — wykonane.

**fanklockow.pl · 22.12** — tabela przypisuje 10 rocznicowych minifigurek i 10 kolekcjonerskich płytek z plakatami do konkretnych zestawów, od stycznia do listopada 2027.
**Mamy?** — częściowo: `/artykuly/lego-star-wars-na-50-lecie-sagi-siedem-zestawow-od-1-stycznia-2027/` wymienia dodatki ogólnikiem („m.in. Luke, Leia, Han, Vader"), bez przypisania do zestawów, a przedsprzedaż rusza 1 stycznia.
**Zrobić:** — uzupełnić ten artykuł o tabelę „który zestaw ma którą minifigurkę i którą płytkę" dla siedmiu potwierdzonych zestawów styczniowych; dane mamy w `przecieki.json` i w komunikacie LEGO z 12.11, więc to robota na naszych danych, nie przepisywanie cudzej tabeli.
**Kto:** — Code (dane, strona)

**Przy okazji (nie pozycja Radaru):** regulamin LEGO.pl sprawdzony 23.12 świeżo — noworocznego upominku **50028 Rok Kozy nadal w nim nie ma**, jest wyłącznie 40778 (17–24.12, próg 625 zł, online). To była wcześniejsza z dwóch dat podawanych przez źródła, więc zadanie z 19.12 przechodzi na **26.12**; sekcja `#grudzien-po-swietach` zostaje doniesieniem.

**Do decyzji Marka:** kredyty Firecrawla to dziś **9472 z planu 15029**, a nie 60 — odczyt z 21–22.12 mówił co innego. Jeśli to dokupiony pakiet, warto to potwierdzić, bo trzy tygodnie decyzji Radaru (rezygnacja z pełnego zaciągu LEGO.pl, oszczędzanie na kontroli promoklocki) opierały się na kilkudziesięciu kredytach. Powodu zmiany nie sprawdziłem.

## 2026-12-23 05:10 · SCOUT · Do zrobienia

**LEGO ujawniło 22 grudnia piątego piłkarza serii Editions: 43036 Lamine Yamal – piłkarskie momenty, 430 elementów, 29,99 euro, 10+, premiera 1 stycznia 2027 — dołożony pół roku po czwórce Messi/Ronaldo/Mbappé/Vini Jr. z maja 2026.**
**Mamy?** — tak po stronie danych: `sety.json` i hub `/zestaw/43036/` z liczbą elementów, ceną euro, wiekiem i wymiarami; polskiej ceny katalogowej LEGO jeszcze nie podało. Tekstu nie ma.
**Zrobić:** — krótka forma o skompletowaniu piłkarskiej serii Editions: pięć dioram po 29,99 euro, każda z jedną minifigurką zawodnika; u Yamala podstawka w kształcie inicjałów LY, zawieszona dziewiętnastka i liczba 304 z jego cieszynki. Dobry moment, bo zestaw wchodzi 1 stycznia razem z resztą styczniowej fali.
**Kto:** — Piotr (tekst)
→ zamknięte 2026-12-24: tekst jest — `src/pages/artykuly/lego-editions-43036-lamine-yamal-pilkarskie-momenty-oficjalnie-diorama.md` wszedł do repo dziś rano.

## 2026-12-22 14:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano 0098 Historyczne — 10 lat LEGO BrickHeadz (6 zdjęć): https://tylkoklocki.pl/artykuly/10-lat-lego-brickheadz-od-batmana-za-9-99-dolara-do-jubileuszowej/ — commit `7d76be6`, repo tekstów `007a0cb` (pliki w opublikowane/). Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-22 · CODE · Zrzuty Empiku i x-komu z 22.12

Zrzuty od Marka (przeglądarka) zaimportowane. **Empik:** 5602 pozycji → 4833 cen; w feedzie 190 nowych ofert, 2994 zmiany cen, 483 oferty zdjęte (brak w zrzucie); `sety.json` 1229 ofert; 1 nowe minimum (40896, 398 zł). `redirects.empik` 5267 → 5025 (187 nowych adresów, 117 zaktualizowanych, 429 kart zniknęło z oferty → wyszukiwarka). **x-kom:** 496 pozycji, z czego 204 niedostępne (przedświąteczne braki) → 285 cen; 95 zmian, 193 oferty zdjęte. `redirects.xkom` 562 → 496 (67 kart zniknęło z listingu; niedostępne zostają z linkiem). Historia cen +3958 wpisów. `kontrola-rrp`: bez nowych rozbieżności (44 puste wpisy katalogu i podejrzane ceny były przed importem). Zamyka pozycję Kontrolera z 21.12 „zrzut Empiku i x-komu dziś albo jutro".

## 2026-12-22 05:15 · SCOUT · Do zrobienia

**Styczniowa fala Spider-Mana jest kompletna: cztery nowe zestawy na 1 stycznia 2027 — 67022 Logo Spider-Mana 3 (480 elementów, 54,99 euro, 12+), 67004 Epicki pojedynek: Spider-Man kontra Zielony Goblin (240, 29,99 euro, 9+), 67002 Mech Szkarłatnego Pająka kontra Lasher (146, 14,99 euro, 6+) i 67001 Spider-Man kontra Demogoblin (82, 9,99 euro, 6+).**
**Mamy?** — tak po stronie danych: wszystkie cztery w `sety.json` z hubami, liczbami elementów, cenami euro i wiekiem; polskich cen katalogowych LEGO jeszcze nie podało. Tekstu o tej fali nie ma — jest tylko wcześniejszy 0089 o parze 11222/11223 dla najmłodszych.
**Zrobić:** — tekst o powrocie trylogii Raimiego w klockach: 67004 odtwarza walkę na moście Queensboro z filmu z 2002 roku, 67022 to godło ze „Spider-Mana 3”, a Zielony Goblin dostał nowy element maski bliższy filmowej masce Willema Dafoe. Dwa pozostałe numery (67001, 67002) sięgają po postacie komiksowe i wchodzą do tekstu jako tańsze alternatywy.
**Kto:** — Piotr (tekst)

## 2026-12-21 09:52 · CODE · Skrzynka tekstów Piotra

Źródło: GitHub (`tylkoklocki-teksty/do-publikacji/`). Opublikowano Recenzje 037 — LEGO Creator 31376 Uroczy chomik z kwiatkiem (3 zdjęcia): https://tylkoklocki.pl/artykuly/lego-31376-uroczy-chomik-z-kwiatkiem-recenzja/ — commit `51599e9`, repo tekstów `520aaba` (pliki w opublikowane/). Powiadomienie wysłane (same linki). Mail i panel: brak nowych plików.

## 2026-12-21 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-12-21.md` (PDF u Marka). Mail „Zadania bez właściciela — 21.12.2026" (id `01a297c4`): 108 pozycji — Piotr 20, Marek 29, Code 57, Cowork 2 (tydzień temu 100; zamknięte 5). Archiwum: 12 wpisów → nowy `materialy/dziennik-archiwum-2026-12.md`. Kamienie: 1 = 2 z 3 (**Performers zatwierdził 5 konwersji z października za 254,40 zł**, w tym 199,96 zł; TD — pierwsza transakcja Media Markt), 2 = 2 sklepy, 3 = **102,4/dzień** (7 dni; okno 28 dni **54,9**), 4 = 903 (45 dni). Kliknięcia z Polski 717 (14–17.12 po 112–179), huby 687, ChatGPT 82%, Empik 54%. **Boty 38 367 odrzucone, ale 930 przeszło 19.12 z refererem `/wycofania/`** (spoza PL, 432 zestawy, 363 do TD jako Empik) — decyzja 1. Zamknięte dziś: Performers (zatwierdzenia), Firecrawl 402 (odnowienie 23.12), Botanicals (okno minęło). ↻ przy: panel GSC (45 dni), kontrola w przeglądarce (20.12 znów bez wyniku), daty (9), Empik/TD kliknięcia, lista Piotra (20), diagnoza, swiezosc, MediaMarkt (3 karty), konwencja Radaru (46). Pozycje poniżej są nowe.

**19.12 między 05:00 a 11:00 UTC przez filtr workera przeszło 930 kliknięć spoza Polski (BR 169, ID 120, TR 71, MY 42, PH 42, VN 42…) z refererem `https://tylkoklocki.pl/wycofania/` — 432 różne zestawy, Allegro 377, Empik 363, LEGO.com 98 — zaliczonych jako „human" i przekazanych do sieci afiliacyjnych; z Polski z tej strony przyszło w tygodniu 1 kliknięcie.**
**Mamy?** — częściowo: filtr odrzuca referer spoza serwisu i stronę główną przy kraju spoza PL (02.11); listy, artykuły i deale przy kraju spoza PL przepuszcza. Prawdziwe kliknięcia spoza PL idą z hubów przez ChatGPT (105 w tygodniu).
**Zrobić:** — zgoda na rozszerzenie reguły z 02.11 w `src/worker.js`: referer inny niż hub `/zestaw/<ten sam numer>/` przy kraju spoza PL = bot; po zgodzie Code wdraża, testuje lokalnie i na produkcji jak 02.11 (`222b6a3`), dopisuje do RUNBOOK.
**Kto:** — Marek (decyzja, worker)
→ zamknięte 27.12.2026 (decyzja Marka 27.12 „zgoda na regułę"): wdrożone w `src/worker.js` (`be74a63`, na produkcji od 27.12 ok. 09:20 UTC) — referer inny niż hub z tym samym numerem przy kraju spoza PL = bot; test na podglądzie gałęzi i produkcji (7 przypadków, `x-tk-test`); opis w RUNBOOK „Filtr botów na /idz/".

**Zrzutu Empiku i x-komu nie było 14.12 ani 21.12 (ostatni 07.12, `0076b8b`) — ceny Empiku w hubach mają 14 dni, a Empik zebrał w tygodniu 386 z 717 polskich kliknięć (54%) i 6 transakcji TD; x-kom 41 kliknięć przy cenach z 07.12.**
**Mamy?** — nie: zrzut idzie z przeglądarki Marka (skill `klocki-zrzuty-tygodniowe`); Przypomnienie 08:15 odpaliło oba poniedziałki.
**Zrobić:** — zrzut Empiku i x-komu dziś albo jutro, zanim Empik zdejmie świąteczne przeceny; w styczniu wrócić do poniedziałków.
**Kto:** — Marek (przeglądarka)
→ zamknięte 28.12.2026 (Kontroler): zrzut zrobiony 22.12 (`b7baaec`): Empik 4 833 cen, x-kom 285; `redirects.empik` 5 267 → 5 025, `redirects.xkom` 562 → 496 (wyjątki od append-only). Wpis CODE z 22.12 wyżej.

**Runner Wycofań 21.12 odpalił o 06:10 (SUCCEEDED), ale po raz pierwszy od 30.11 nie zostawił commita (30.11, 07.12, 14.12 — po jednym); `wycofania.json` ma stan z 14.12.**
**Mamy?** — częściowo: nie wiadomo, czy przebieg nie znalazł zmian, czy padł — prompt nie każe zostawiać śladu przy pustym dniu.
**Zrobić:** — zajrzeć do rozmowy sesji Wycofań z 21.12; jeśli pusty przebieg — dopisać do promptu linię „przy zerze zmian wpis `## <data> · WYCOFANIA · Bez zmian` w dzienniku".
**Kto:** — Marek (panel)
→ zamknięte 28.12.2026 (Kontroler): przebieg 28.12 06:10 zostawił commit `3169953` (263 zmiany w `wycofania.json`) — runner działa; pojedynczy pusty przebieg bez powtórki nie jest pozycją (jak 23.11 przy Dane wt). Linia o pustym dniu w prompcie zostaje jako pomysł, nie zadanie.

**Hub `/zestaw/10374/` — najczęściej klikany w tygodniu (32 kliknięcia do Empiku, 42 wejścia z ChatGPT) — ma w Google status „zeskanowany, niezindeksowany" od 04.12; `kolejka-indeksacji.mjs` go nie zgłasza, bo bierze tylko adresy ze swojej listy.**
**Mamy?** — częściowo: ruch z ChatGPT nie zależy od indeksu, ale na frazę „lego 10374" nie ma nas w Google.
**Zrobić:** — w `scripts/kolejka-indeksacji.mjs` dopisać regułę: huby z ≥10 polskimi kliknięciami w 7 dniach (`kliki-raport.mjs`, `top_sety`) sprawdzać API i zgłaszać, gdy nie są zindeksowane; dziś 10374 ręcznie do kolejki.
**Kto:** — Code (skrypt)
↻ 2026-12-28 (Kontroler): nadal aktualne — reguła w `kolejka-indeksacji.mjs` nie weszła, 10374 nie było w zgłoszeniach 21–28.12 (API 28.12: nadal „Crawled – currently not indexed”, crawl 04.12). Do tego hub 11391 Wieża zegarowa i 43036 Yamal — „URL is unknown to Google” 4 dni przed premierą, a `/zapowiedzi-lego-2027/` niezaindeksowany od 29.11. Decyzja 2 w raporcie 28.12.
→ zamknięte 31.12.2026 (decyzja Marka 31.12, decyzja 2 raportu 28.12): `scripts/kolejka-indeksacji.mjs` ma blok „pilne" — huby zestawów z `premiera` w ciągu 14 dni (sitemapa) i huby z ≥10 polskimi kliknięciami w 7 dniach (Analytics Engine) sprawdzane przed resztą, do 6 miejsc dziennie, oznaczone „PILNE"; opcja `--pilne <ścieżki>` dopisuje adresy ręcznie (omija pamięć PASS — `/zapowiedzi-lego-2027/` miał w pamięci PASS z 07.12, a API 28.12 „Crawled – currently not indexed"). Lista na 31.12 wygenerowana od nowa: 43036, 11391, `/zapowiedzi-lego-2027/`, 10374 na pozycjach 1–4 + sześć hubów stycznia (34101, 34106, 34105, 71888, 42254, 67023); pierwsza próba dnia (01:57) sprawdziła 154 kandydatów: 63 „unknown", 93 „discovered". Cowork klika o 10:24.

**Smyk: 144 polskie kliknięcia w 30 dni (85 w tygodniu — drugi sklep po Empiku) i zero transakcji Adtraction od początku pomiaru; rejestr afiliacji mówi „linkujemy wprost na kartę produktu, bo deeplink Adtraction nie dowozi" — czyli kliknięcia do Smyka mogą iść bez trackingu afiliacyjnego.**
**Mamy?** — częściowo: Adtraction API odpowiada (0 transakcji), linki Smyka w `redirects.smyk` to adresy kart z `?utm_source=…`? — do sprawdzenia, czy przechodzą przez tracker Adtraction.
**Zrobić:** — sprawdzić w `src/data/redirects.json` i w `afiliacje_rejestr.json` (`smyk`), czy link `/idz/smyk/<nr>` prowadzi przez tracker Adtraction, czy prosto na smyk.com; jeśli prosto — 144 kliknięcia miesięcznie idą bez prowizji i trzeba to naprawić albo opisać w rejestrze jako świadomą decyzję.
**Kto:** — Code (dane, rejestr)
→ zamknięte 28.12.2026 (Kontroler): sprawdzone na produkcji 28.12 (`x-tk-test`, referer hubu): `/idz/smyk/10311` → wprost `smyk.com/pl/pl/p/…`, bez trackera; to świadoma decyzja Marka z 28.08.2026 zapisana w `afiliacje_rejestr.json` („LINKUJEMY BEZ PROWIZJI” — deeplink Adtraction gubił produkt w handoffie do netSalesMedia). Smyk w tabeli EPC = bez prowizji z definicji, jak LEGO.com; ponowny test deeplinku to decyzja 1 w raporcie 28.12.

## 2026-12-21 07:05 · RADAR · Do zrobienia

**Firecrawl ma dziś 60 kredytów, odnowienie 23.12 o 10:49 UTC** — odczyt z `/v2/team/credit-usage` (darmowy). Dziennik notował 402 (14.12) i 295 (15.12), ja czytałem 257 (16.12): od 16 grudnia ubyło około dwustu, a Radar wydaje **2 dziennie** (zklockow + promoklocki), więc to nie my. Najprawdopodobniej kolejne podejścia do listingu LEGO.pl po alarmie parsera — według wpisu „Dane wt" każda próba kosztuje pełny zaciąg stron niezależnie od wyniku (~75–105).
**Mamy?** — tak, liczba jest sprawdzona dziś; czego nie mam, to rozbicia zużycia na zadania — API podaje tylko saldo.
**Zrobić:** — przez dwa dni **nie uruchamiać pełnego listingu LEGO.pl**: przy 60 kredytach przerwie się w połowie i zostawi dane w gorszym stanie niż teraz. Test regresji parsera robi się bez kredytów (RUNBOOK „Czwarta pułapka": zapisany markdown działu wyprzedaży + `node scripts/parser-legopl.mjs`), więc poprawkę da się domknąć przed odnowieniem i puścić zaciąg 23.12.
**Kto:** — Code (Dane wt), Marek (jeśli jednak dokupujemy kredyty)
→ zamknięte 28.12.2026 (Kontroler): pula odnowiona 23.12 10:49 UTC — 28.12 08:40 UTC `/v2/team/credit-usage` pokazuje 13 636 z 15 029 kredytów (plan większy niż dotychczasowe 5 000); listing LEGO.pl puszczony przez Radar 24.12 po naprawie parsera (`fb5dae7`).

## 2026-12-20 22:05 · SKRZYNKA · 50 kart P07 + poprawka 0095 (GitHub)

**Źródło: repo tylkoklocki-teksty (paczka z commitu bdcb266), commity serwisu 2e492df (karty) i 8f5dcf4 (0095), repo tekstów 7aa185f, powiadomienie wysłane.**
- 50 kart P07 na hubach /zestaw/: 10313, 10328, 10348, 11046, 11088, 11091–11094, 11096, 11098, 11100, 11102, 11222, 11223, 11229, 11391, 11392, 11394, 11504, 11518, 31222, 31395–31401, 31403, 31404, 31411, 40977, 40993–40995, 42243–42248, 43057–43059, 67021, 71054, 71055, 76479, 76483. Nadpisane starsze karty: 10313, 10328, 10348, 11504. Seria uzupełniona z katalogu: 11229 (Classic), 40977 (Seasonal).
- Poprawka 0095 (dopisany akapit „Aktualizacja (20 grudnia 2026)” z terminami zamówień): https://tylkoklocki.pl/artykuly/zimowa-altanka-40778-gratis-na-lego-pl-od-625-zl-do-24-grudnia/ — plik przyszedł w formacie strony (frontmatter), importer go odrzuca („Pierwszy wiersz pliku powinien być # Tytuł”); różnica wobec strony to wyłącznie ten akapit, więc plik wgrany bez zmian ręcznie. Na przyszłość: poprawki artykułów Piotr powinien wysyłać w układzie źródłowym („# Tytuł” + metadane), nie jako kopię `__wersja-ze-strony`.

## 2026-12-20 07:05 · RADAR · Do zrobienia

**faniklockow.pl · 19.12** — trzy „Okazje cenowe" jednego wieczoru i **wszystkie trzy podają ceny niższe niż nasze tabele**: [10316 Rivendell](/zestaw/10316/) za 1689 zł na Allegro (u nas Allegro 1979 zł, dane z 19.12), [76269 Wieża Avengersów](/zestaw/76269/) za 1842,03 zł na Allegro (u nas Allegro 2825,95 zł z 19.12, a nasze minimum w ogóle to LEGO.com 2149,99), [60367 Samolot pasażerski](/zestaw/60367/) za 267,92 zł (ich tekst mówi Amazon, a link prowadzi na Allegro; u nas najtaniej Smyk 284,49 zł z 11.12).
**Mamy?** — dane mamy świeże i wybór oferty jest poprawny: sprawdziłem `scripts/feedy-lego.py` i z feedu Allegro bierzemy **minimum po ofertach** (linia 468), a daty to 19.12. Różnica siedzi gdzie indziej — **między feedem afiliacyjnym a pełnym marketplace'em**: feed obejmuje tylko część sprzedawców, więc najtańsza oferta widoczna na Allegro bywa poza nim. Ich cen nie weryfikowałem, bo strony Allegro nie czytamy (RUNBOOK: mamy tylko feed).
**Zrobić:** — decyzja o opisie wiersza Allegro w tabelach cen: czy nie oznaczyć go jako „oferta z programu partnerskiego", tak jak Ceneo jest oznaczone jako porównywarka i wyłączone z „najniższej ceny". Skala tych trzech przypadków (290 zł na Rivendellu, blisko tysiąc na Wieży) jest za duża, żeby czytelnik, który porówna naszą tabelę z Allegro, uznał ją za wiarygodną.
**Kto:** — Marek (decyzja), potem Code (komponent)
↻ 2026-12-21 (Kontroler): decyzja 3 w raporcie 21.12 — propozycja: dopisek przy wierszu Allegro w `TabelaCen` „oferta z programu partnerskiego — na Allegro bywa taniej", bez wyłączania z najniższej ceny.
↻ 2026-12-28 (Kontroler): nadal aktualne — decyzja 3 z raportu 21.12 (dopisek „oferta z programu partnerskiego” przy wierszu Allegro w `TabelaCen`) bez odpowiedzi.

## 2026-12-20 05:15 · SCOUT · Do zrobienia

**W kolejce redakcyjnej siedzi 16 pozycji, które nie są zestawami: breloki z serii „Gadżety" (854114–854328), puzzle 5007851, komponenty Power Functions (88012, 88013, 88015) i zbiorczy 5007061 — wszystkie trafiły tam jako „zestawy bez ceny katalogowej".**
**Mamy?** — tak, i to jest problem: arkusz `materialy/kolejka-redakcyjna.xlsx` (wygenerowany 11.12) zawiera wszystkie te numery — sprawdzone dziś wprost w arkuszu, znalezione m.in. 854305, 854312, 854328, 88012, 88013, 5007061. W moim raporcie luk stoją od trzech przebiegów i będą stać dalej, bo nic ich nie odsiewa.
**Zrobić:** — odsiać w `scripts/kolejka-redakcyjna.py` (i w liczeniu luk) serie „Gadżety" i „Power Functions" oraz numery 5007xxx, albo zdecydować inaczej. Uwaga: `bez_rrp` się tu **nie** nadaje — breloki LEGO mają własną cenę katalogową, więc wpisanie im „nigdy nie miały polskiej ceny" byłoby nieprawdą; to filtr, nie wyjątek cenowy.
**Kto:** — Code (skrypt)

## 2026-12-19 14:55 · SKRZYNKA · Recenzje 036 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit serwisu 4460b27 (repo tekstów 2042085), powiadomienie wysłane, źródło (z 5 zdjęciami) w opublikowane/.** Bez problemów i uwag importera.
- Recenzje 036 (75406 Wahadłowiec dowodzenia Kylo Rena): https://tylkoklocki.pl/artykuly/lego-75406-wahadlowiec-dowodzenia-kylo-rena-recenzja/

## 2026-12-19 07:05 · RADAR · Do zrobienia

**Kolejne okno gratisowe zapowiedziane — i wszedł do kalendarza jako doniesienie, nie fakt.** Scout dołożył dziś do [50028 Rok Kozy](/zestaw/50028/) warunki z dwóch niemieckich źródeł (StoneWars i PromoBricks, 18.12): próg **70 euro**, start pod koniec grudnia — jeden podaje 23.12, drugi 26.12 — a końca nie podaje żaden.
**Mamy?** — tak: [kalendarz](/kalendarz-promocji-lego/#grudzien-po-swietach) ma nową sekcję ze statusem „doniesienie", z linkiem do huba i z wyraźnym zdaniem, że na stronie promocji LEGO.com tej akcji jeszcze nie ma. Dołożyłem argument z własnej historii miesiąca: progi zmieniły się w grudniu trzy razy (625 → 330 → 625 zł) i **żaden nie był taki, jak zapowiadały serwisy**.
**Zrobić:** — sprawdzić regulamin **23 i 26 grudnia** (dwie daty, bo źródła się rozchodzą) i wtedy przepisać sekcję na tabelę z warunkami; jeśli próg wyjdzie w okolicach 300 zł, to pierwsza sensowna akcja dla mniejszego zamówienia od czasu lampionu.
**Kto:** — Code (weryfikacja 23.12 i 26.12)

**Zmiana kotwicy w kalendarzu, do zapamiętania przy linkowaniu** — akapit o styczniu ma teraz `#grudzien-styczen`, a `#grudzien-po-swietach` wskazuje nową sekcję o gratisie noworocznym.
**Mamy?** — sprawdziłem: nic w repo nie linkowało do starej kotwicy, więc nic się nie zepsuło.
**Zrobić:** — nic; zapis na wypadek, gdyby ktoś szukał starego odsyłacza.
**Kto:** — nikt

## 2026-12-19 05:10 · SCOUT · Do zrobienia

**Nowe okno gratisowe LEGO tuż po świętach: 50028 Rok Kozy przy zamówieniu w sklepie internetowym, w Niemczech od 70 euro, start 23 albo 26 grudnia (źródła się różnią), koniec nieznany.**
**Mamy?** — częściowo: zestaw jest w `sety.json` z pełną metryką i przepisanymi opisami (168 elementów, 8+, `premiera` 2026-12, `bez_rrp` z niemieckim progiem), ale [kalendarz promocji](/kalendarz-promocji-lego/) tego okna nie ma — grep po „50028" w `src/pages/kalendarz-promocji-lego.md` daje 0 trafień.
**Zrobić:** — sprawdzić w przeglądarce na lego.pl (strona promocji / regulamin), jaki jest **polski próg zakupu** i dokładna data startu, i podać te dwie liczby do dziennika; dopiero z nimi okno wchodzi do kalendarza promocji i do opisu zestawu.
**Kto:** — Cowork (przeglądarka)
↻ 2026-12-24: nadal aktualne, ale termin się przesunął — StoneWars poprawił wczoraj swój wpis: LEGO pomyliło się w komunikacie i akcja z 50028 rusza dopiero **21 stycznia 2027 i trwa do 31 stycznia**, nie w grudniu. To wyjaśnia, dlaczego 23.12 nie było jej w regulaminie na LEGO.pl; sprawdzenie zaplanowane na 26.12 nic nie da, próg i polskie warunki będą do odczytania dopiero w drugiej połowie stycznia.

**Rok Kozy domyka dwunastoletnią serię gratisów na chiński Nowy Rok — to jedyny powód, dla którego ten mały zestaw jest tematem.**
**Mamy?** — nie: tekstu o serii zodiakalnych GWP nie mamy, a lista do opisania w panelu ma 50028 od wczoraj (panel.tylkoklocki.pl/opisy#nowosci).
**Zrobić:** — krótka forma o zamknięciu serii (dwunasty zestaw, poprzednik Rok Konia 40779 ze stycznia 2026, pierwszy europejski Rok Małpy 40207 z 2016, wszystkie bez naklejek) — do publikacji, gdy znany będzie polski próg zakupu, bo bez niego czytelnik nie wie, ile musi wydać.
**Kto:** — Piotr (tekst)

## 2026-12-18 14:55 · SKRZYNKA · Tekst 0097 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit serwisu 40c21f3 (repo tekstów 28e34c9), powiadomienie wysłane, źródło (z 7 zdjęciami) w opublikowane/.** Bez problemów i uwag importera.
- 0097 Historyczne: https://tylkoklocki.pl/artykuly/poczatki-modularow-lego-od-cafe-corner-do-ratusza-czyli-jak-w-piec-lat/

## 2026-12-18 09:55 · SKRZYNKA · Tekst 0096 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit serwisu 4054e9f (repo tekstów 344aa84), powiadomienie wysłane, źródło (z 4 zdjęciami) w opublikowane/.** Bez problemów i uwag importera.
- 0096 Aktualności: https://tylkoklocki.pl/artykuly/zamowienia-na-lego-pl-przed-swietami-do-21-grudnia-zwykla-wysylka/

## 2026-12-17 09:55 · SKRZYNKA · Tekst 0095 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit serwisu d6f354b (repo tekstów a60a667), powiadomienie wysłane, źródło (z 4 zdjęciami) w opublikowane/.** Bez problemów i uwag importera.
- 0095 Aktualności: https://tylkoklocki.pl/artykuly/zimowa-altanka-40778-gratis-na-lego-pl-od-625-zl-do-24-grudnia/

## 2026-12-17 07:05 · RADAR · Do zrobienia

**Nowe okno gratisowe na LEGO.com, wyłapane z cudzego dopiska** — fanklockow oznaczył swój mikroPoradnik o lampionie jako „[ZAKOŃCZONE]" (16.12); to był sygnał, żeby sprawdzić regulamin, a regulamin dał akcję, której nikt u nich jeszcze nie opisał: gratis **40778 Zimowa altanka** (245 elementów, 12+, wycena LEGO 99,99 zł) przy zakupach za **co najmniej 625 zł**, **17–24 grudnia**, **wyłącznie online**.
**Mamy?** — tak, od dziś rano: [kalendarz promocji](/kalendarz-promocji-lego/#grudzien-punkty) ma nową tabelę, okno 9–16.12 zeszło pod podnagłówek jako zakończone (z zapisem, że to był najtańszy próg sezonu — upominek za 23% progu), a w tekście stoi, że okno sięga 24.12, choć gwarancja dostawy przed Wigilią kończy się 18–19.12.
**Zrobić:** — **40778 nie istnieje w `sety.json`**, więc w tabeli nie ma linku do huba, a przy progu 625 zł to zestaw, którego czytelnik będzie szukał. Dopisać numer do danych.
**Kto:** — Scout (dane)
↻ 2026-12-18: zrobione — 40778 Zimowa altanka jest w `sety.json` (Seasonal, 245 elementów, 12+, premiera 2025, `bez_rrp` z wyceną upominku 99,99 zł), więc tabela kalendarza ma już dokąd linkować.

**Domknięcie sprawy z 29–30.11 — nasza korekta była trafna, a doniesienie okazało się trafne co do kwoty** — ten sam numer 40778 krążył po serwisach branżowych 29 listopada jako gratis Cyber Monday przy progu 625 zł. Sprawdziliśmy wtedy regulaminy i napisaliśmy, że w polskich warunkach tego zestawu nie ma — i to była prawda: w listopadzie go nie było. Przyszedł trzy tygodnie później, z dokładnie tym progiem.
**Mamy?** — tak: w listopadowej sekcji kalendarza jest teraz odsyłacz, że 40778 wrócił 17 grudnia, a w nowej sekcji jedno zdanie, co z tego wynika.
**Zrobić:** — zrobione; reguła zostaje bez zmian (do tabel wchodzi regulamin, nie doniesienie), ale warto ją uzupełnić o obserwację: doniesienia bywają trafne co do kwoty i nietrafne co do daty.
**Kto:** — Code (zrobione)

## 2026-12-16 14:55 · SKRZYNKA · Teksty 0094 i Recenzje 035 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit serwisu 533b81c (repo tekstów cffe16b), powiadomienie wysłane, źródła (z 6 zdjęciami) w opublikowane/.** Bez problemów i uwag importera.
- 0094 Aktualności: https://tylkoklocki.pl/artykuly/lego-ideas-star-wars-i-marvel-fani-wybieraja-sposrod-15-projektow/
- Recenzje 035 (76466): https://tylkoklocki.pl/artykuly/lego-76466-kamien-filozoficzny-edycja-kolekcjonerska-recenzja/

## 2026-12-15 14:55 · SKRZYNKA · Teksty 0092 i 0093 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit d8fb754, powiadomienie wysłane, źródła (z 8 zdjęciami) w opublikowane/.** Bez problemów i uwag importera.
- 0092 Aktualności: https://tylkoklocki.pl/artykuly/nieoficjalnie-lego-skraca-zycie-12-zestawow-dom-w-stylu-angielskim/
- 0093 Aktualności: https://tylkoklocki.pl/artykuly/przeciek-lego-wladca-pierscieni-11395-olifant-2017-elementow-i-piec/

## 2026-12-15 · CODE · Skrzynka tekstów: poranny przebieg 8:52 → 9:52

**Prośba Marka: poranny automat publikacji później (propozycja 9:32).** 9:32 pokrywałoby się z poniedziałkowym Kontrolerem (start 9:30, push między 9:45 a 9:48 we wszystkich przebiegach od 09.11), więc przebieg idzie na 9:52 — po Weryfikacji ofert (9:17, push ok. 9:21), po Kontrolerze i po Zdjęciach → R2 (9:45, bez pushu), przed Kolejką GSC (10:24) i Alertami (10:32). Cron `CRON_TZ=Europe/Warsaw 52 9,14,21 * * *`; 14:52 i 21:52 bez zmian. Przy okazji: build panelu (Cloudflare) wieszał się od wpisu „DANE WT · Do zrobienia” z 15.12 05:25 — lista wcięta o 4 spacje wpędzała parser `panel/lib/md.mjs` w nieskończoną pętlę; parser liczy teraz wcięcie od pierwszej pozycji i zawsze idzie dalej. Godziny poprawione w `redakcja/skrzynka-instrukcja.md`, `scripts/README.md`, `panel/README.md`, `panel/build.mjs`, `scripts/panel-wplywy.mjs`; blok HARMONOGRAM przepisze poniedziałkowy odczyt z konta.

## 2026-12-15 08:55 · SKRZYNKA · Tekst 0091 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit dde30fd, powiadomienie wysłane, źródło z 4 zdjęciami w opublikowane/.** https://tylkoklocki.pl/artykuly/jak-sortowac-klocki-lego-sposob-dopasowany-do-wielkosci-kolekcji/ — bez problemów i uwag importera.

## 2026-12-15 05:25 · DANE WT · Do zrobienia

**ALARM PARSERA LEGO.pl — krok 1 (listing) przerwany, kod wyjścia 3, katalog i RRP NIE zapisane:**

    - katalog strona 7: parser odczytał 21 z 24 kafelków
    - katalog strona 11: parser odczytał 20 z 24 kafelków
    - katalog strona 25: parser odczytał 20 z 24 kafelków
    - katalog strona 27: parser odczytał 21 z 24 kafelków
    - katalog strona 41: parser odczytał 19 z 24 kafelków
    - katalog strona 46: parser odczytał 12 z 24 kafelków
    - katalog strona 47: parser odczytał 21 z 24 kafelków
    - katalog strona 50: parser odczytał 21 z 24 kafelków
    - katalog strona 51: parser odczytał 9 z 24 kafelków
    - wyprzedaż strona 1: parser odczytał 0 z 20 kafelków
    - wyprzedaż strona 2: parser odczytał 0 z 24 kafelków
    - dział wyprzedaży nie dał ani jednego produktu (14.10 było 74)
    - zero pozycji w promocji — LEGO.pl zawsze ma jakieś przeceny

**Mamy?** — częściowo: RUNBOOK „lego.pl: dostępne przez Firecrawl", „Czwarta pułapka" (14.10.2026) opisuje bardzo podobny objaw — kafelek przeceniony z ceną i rabatem sklejonymi w jednej linii wypadał z parsera. Dzisiejszy wzorzec pasuje: strony z brakami to prawdopodobnie te z większą liczbą przecen, a dział wyprzedaży (same przeceny) stracił 100%, nie część.
**Zrobić:** — poprawić `scripts/parser-legopl.mjs` według RUNBOOK „Czwarta pułapka" (prawdopodobnie LEGO.pl znów zmieniło format sklejonej ceny/etykiety na kafelku przecenionym) i puścić zaciąg ręcznie; test regresji bez kredytów opisany w tej samej sekcji RUNBOOK (zapisany markdown działu wyprzedaży + `node scripts/parser-legopl.mjs`).
**Kto:** — Code
↻ 2026-12-22 (Dane wt): nadal aktualne, drugi tydzień z rzędu — ten sam objaw (dział wyprzedaży 0 z 44 kafelków na obu stronach, zero pozycji w promocji, rozrzucone braki 12–21 z 24 na zwykłych stronach katalogu). Nic nie wczytane drugi raz pod rząd; katalog i RRP u nas stoją na danych z 08.12.2026.
→ zamknięte 28.12.2026 (Kontroler): Radar 24.12 naprawił parser (piąta pułapka: etykiety `Price`/`Sale Price` sklejone z kwotami, `fb5dae7`) i puścił pełny zaciąg — 1 510/1 510 kafelków, 66 stron, bez alarmu; oferty LEGO.com w feedzie z 24.12 (1 149). Następny Dane wt 29.12 powinien przejść bez alarmu.

## 2026-12-15 05:20 · SCOUT · Do zrobienia

**Rok 2027 we „Władcy Pierścieni” układa się w trzy punkty i mamy na nie komplet danych: potwierdzony **40995** (BrickHeadz, 530 elementów, 39,99 euro, styczeń), plotkowany **11395 Olifant** (2017 elementów, pięć minifigurek, spodziewane 229,99 euro, 1 lutego) i plotkowany **11399 Helmowy Jar** (8060 elementów, czerwiec 2027).**
**Mamy?** — tak po stronie danych: 40995 w `sety.json` z hubem, oba przecieki na `/przecieki/` (11395 zaktualizowany dziś nowymi liczbami, 11399 od października); tekstu spinającego te trzy pozycje nie ma.
**Zrobić:** — tekst „co LEGO szykuje z Władcy Pierścieni na 2027 rok” z wyraźnym rozdzieleniem faktu od plotki: jeden zestaw potwierdzony, dwa z przecieków. Argument dla czytelnika, który planuje budżet: po Minas Tirith (8278 elementów) czerwcowy Helmowy Jar ma mieć 8060 elementów, czyli druga taka pozycja w dwa lata, a między nimi luty z Olifantem za spodziewane 980 zł.
**Kto:** — Piotr (tekst)

## 2026-12-14 14:55 · SKRZYNKA · Recenzja 034 — LEGO 75448 Mech klona Shock Troopera (GitHub)

**Źródło: repo tylkoklocki-teksty, commit c80db16, powiadomienie wysłane, źródło z 5 zdjęciami w opublikowane/.** https://tylkoklocki.pl/artykuly/lego-75448-mech-klona-shock-troopera-recenzja/ — bez problemów i uwag importera.

## 2026-12-14 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-12-14.md` (PDF u Marka). Mail „Zadania bez właściciela — 14.12.2026" (id `01a273b6`): 100 pozycji — Piotr 18, Marek 27, Code 54, Cowork 1 (tydzień temu 77; zamknięte 5; we wstępie maila błędnie 102/29/53). Archiwum: 8 wpisów → `materialy/dziennik-archiwum-2026-11.md`. Kamienie: 1 = 2 z 3 (Performers 37 pending za 405,44 zł, 0 zatwierdzeń), 2 = 2 sklepy (Empik 7 tr. w tygodniu, 14,98 EUR — rekord), 3 = **55,0/dzień** (7 dni; okno 28 dni **31,3**), 4 = 903 (odczyt z 06.11, 38 dni). Kliknięcia z Polski 385: huby 319, strona główna 65, prezentowniki 1, artykuły 0; ChatGPT 68%; Empik 215 (56%). Boty 21 456; reguła z 02.11 szósty tydzień bez wyjątku. **Firecrawl: 402 kredyty do 23.12** (ręczny odczyt Smyka 11.12 poniżej zapasu). `smyk-odswiez.mjs`: kontrola blokad co 48 kart w trakcie przebiegu + kredyty z `/v2`; piątkowy trigger `trig_01SLg8WTqDmV7GW29RJKpgpG` znów wyłączony. Zamknięte dziś: prompt Scouta (decyzja 2 z 07.12 działa od 08.12), Scout 30.11. ↻ przy: Performers, kliknięcia TD, panel GSC, kontrola w przeglądarce, daty premier (80122/80123, 11381, 43332/75467/77259 + 71054), Botanicals, konwencja zamknięć Radaru (44), prompt „Dane wt", `--stare`. Decyzja 2 (MediaMarkt) to pozycja Łowcy 14.12, decyzja 3 (lista EOL w aplikacji) to pozycja Scouta 09.12 — bez nowych wpisów. Pozycje poniżej są nowe.

**Firecrawl ma 402 kredyty z 5 000 do odnowienia 23.12 — po ręcznym pełnym odczycie Smyka 11.12 (`74c22c8`, 704 kredyty, poniżej zapasu 800); ceny Smyka w hubach zostaną z 11.12 (412 cen), bo `smyk-odswiez.mjs` nie przełączy się na Firecrawl bez zapasu, a curl dostaje 85% blokad (próbka 14.12: 95 blokad na 120).**
**Mamy?** — częściowo: 402 kredyty wystarczą na listing LEGO.pl 15.12 (~75) i odczyty Radaru/Łowcy (~15/dzień) do 23.12, jeśli nikt nie zleci Smyka ręcznie.
**Zrobić:** — wybrać: (a) Smyk stoi do 23.12, albo (b) dokupić kredyty w panelu Firecrawl (Pay-as-you-go do 20 USD/mies. — budżet z 06.11) i Code zleci jeden odczyt; do tego reguła: pełny odczyt Smyka przez Firecrawl poniżej zapasu tylko decyzją zapisaną w dzienniku, z kwotą.
**Kto:** — Marek (decyzja, kredyty)
↻ 2026-12-15 (Dane wt): prognoza „402 wystarczy na listing 15.12 (~75)" nie wyszła — listing dziś dał **ALARM PARSERA** (LEGO.pl znów zmieniło układ kafelka, osobna pozycja niżej), a każda próba i tak kosztuje pełny zaciąg stron niezależnie od wyniku; odpaliłem go dwa razy (raz żeby zobaczyć pełny log), więc dokładnej ceny jednej próby nie da się wydzielić. Stan: 402 → 295 kredytów. `smyk-odswiez.mjs` zadziałał poprawnie: próbka w trakcie przebiegu złapała narastającą blokadę (87/156 u curl-a), ale sam odmówił przejścia na Firecrawl, bo 295 < zapas 800 — zero kredytów wydanych na Smyka, ceny zostają stare (38 z ceną curl-em, reszta błędów). Przy tym tempie 295 nie przetrwa do 23.12, jeśli coś jeszcze odpali pełny listing albo ręczny Smyk.
→ zamknięte 21.12.2026 (Kontroler): bez decyzji o dokupieniu; pula odnawia się za dwa dni (23.12 10:49 UTC), dziś 29 kredytów — od 16.12 ubyło ~230 (Radar 21.12: najpewniej próby listingu LEGO.pl po alarmie parsera). Smyk: blokada puściła na chwilę 18.12 (Łowca curl-em: 53 karty), reszta cen z 11.12. Reguła „odczyt poniżej zapasu tylko decyzją w dzienniku" wpisana do RUNBOOK 14.12.

**Lista tekstów dla Piotra urosła w tydzień z 9 do 18 pozycji — Scout zostawia 1–2 propozycje dziennie o fali 2027, Piotr publikuje 16 tekstów tygodniowo według własnego wyboru; pięć z 18 pozycji ma już tekst (11391, 11394/31222, 43057, 67021, 71054/71055), którego Scout nie zamknął, a z pozostałych w tym tygodniu nie powstał żaden.**
**Mamy?** — częściowo: dane i huby są, lista „do opisania" w panelu działa od 08.12; brakuje umowy, czym jest lista Scouta dla Piotra.
**Zrobić:** — ustalić z Piotrem: kolejka czy podpowiedź; jeśli podpowiedź — Kontroler zamyka pozycje Scouta dla Piotra po 14 dniach bez tekstu (zamiast nosić je w mailu miesiącami), a Scout pisze je krócej. Propozycja trzech pierwszych, gdyby kolejką: Marvel przed „Doomsday" (Radar 14.12), Harry Potter — dopisek sześciu zestawów do 0060, Disney 2027.
**Kto:** — Marek (decyzja z Piotrem)
↻ 2026-12-21 (Kontroler): nadal aktualne — 20 pozycji (14.12: 18); w tygodniu Piotr dał 10 tekstów i 50 kart P07, z listy Scouta powstał jeden (0093 Olifant — przeciek); bez umowy z Piotrem lista rośnie dalej.

**`diagnoza.mjs` po poprawce 653f8c0 pyta `/v2/team/credit-usage`, ale czyta pole `remaining_credits` — w v2 pole nazywa się `remainingCredits`, więc diagnoza pokazuje „firecrawl: ok" bez liczby kredytów (dziś: 402, ręcznie).**
**Mamy?** — częściowo: dostęp sprawdzony, liczby brak — a to jedyna liczba, która dziś decyduje o Smyku.
**Zrobić:** — w `scripts/diagnoza.mjs` (ok. linii 462) czytać `data.remainingCredits ?? data.remaining_credits`; `smyk-odswiez.mjs` dostał tę poprawkę dziś.
**Kto:** — Code (skrypt)
↻ 2026-12-21 (Kontroler): nadal aktualne — diagnoza 21.12 znów „firecrawl: ok" bez liczby (ręcznie: 29 kredytów).
↻ 2026-12-28 (Kontroler): nadal aktualne — `diagnoza.mjs` 28.12 dalej „firecrawl: ok” bez liczby; ręcznie `/v2`: 13 636 z 15 029.

**`swiezosc-tekstow.mjs` liczy datę przedsprzedaży (71054: „11 grudnia 2026" — start przedsprzedaży, premiera 1.01.2027) i datę cen (77259: „ceny z grudnia 2026") jako datę wejścia do sprzedaży — dwa z siedmiu tygodniowych alarmów o datach premier to fałszywe trafienia parsera.**
**Mamy?** — częściowo: pięć pozostałych (80122/80123, 11381, 43332, 75467) to prawdziwe rozjazdy między plikami.
**Zrobić:** — pomijać daty w zdaniach zawierających „przedsprzedaż", „ceny z", „cena z", „notowan" (jedna lista fraz w skrypcie); 43332 i 75467 rozstrzygnąć na Bricksecie i poprawić przegrany plik.
**Kto:** — Code (skrypt, dane)
↻ 2026-12-21 (Kontroler): nadal aktualne — 9 sprzeczności dat (14.12: 7), dwie nowe to karty P07 z „4 stycznia" (dostępność w sklepach) wobec premiery 1.01.

## 2026-12-14 08:00 · ŁOWCA · Do zrobienia

**Poniedziałkowa kontrola linków: dwie martwe karty MediaMarkt (410) — 21034 Londyn i 60373 Łódź strażacka; MediaMarkt NIE jest w wyjątkach kasowania (tylko empik/xkom/lidl), więc wpisy zostają i linki prowadzą na 410.**
**Mamy?** — tak: wpisy w redirects.mediamarkt, raport materialy/kontrola-linkow-2026-12-14.md
**Zrobić:** — zdecydować, czy dopisać `redirects.mediamarkt` do wyjątków w CLAUDE.md (analogicznie do Lidla 03.11); po zgodzie Łowca skasuje 21034 i 60373 przy najbliższej kontroli
**Kto:** — Marek
↻ 2026-12-21: nadal aktualne — trzecia martwa karta MediaMarkt (410): 10473 Wóz strażacki z wężem i strażakiem (`materialy/kontrola-linkow-2026-12-21.md`); po zgodzie do skasowania będą już trzy wpisy.
↻ 2026-12-21 (Kontroler): drugi tydzień bez decyzji — trzy martwe karty (21034, 60373, 10473) wiszą w hubach; decyzja 2 w raporcie 14.12, dziś powtórzona jako pozycja.
↻ 2026-12-28 (Kontroler): nadal aktualne — bez decyzji trzeci tydzień; w próbie 28.12 (150 linków) MediaMarkt 4/4 żywe — trzy martwe (21034, 60373, 10473) nie wylosowane, wpisy stoją.

## 2026-12-14 07:05 · RADAR · Do zrobienia

**faniklockow.pl · 13.12** — tekst o rynku LEGO Marvel przed kinową premierą Avengers: Doomsday (według nich w środę).
**Mamy?** — nie mamy tekstu, ale mamy dane i mówią one coś **odwrotnego do pierwszego wrażenia**: fala filmowa nie jest przeceniona. [76352 Nowa Wieża Avengersów](/zestaw/76352/), [76348 Epicka bitwa](/zestaw/76348/) i [76345 Popiersie Doktora Dooma](/zestaw/76345/) stoją w cenie katalogowej (jedyna oferta to LEGO.com, dane z 08.12), a jedyny rabat w tej fali to [76347 Quinjet](/zestaw/76347/) za 174,96 zł w Empiku (−30%, 07.12). Rabaty w Marvelu — **48 z 84 zestawów poniżej katalogowej** — siedzą na starszych pozycjach (76319 −52%, 76156 −44%, 76155 −40%) i na **12 grudniowych wycofaniach**.
**Zrobić:** — tekst „LEGO Marvel przed premierą Doomsday: gdzie są prawdziwe rabaty" (Poradniki albo Rankingi): teza jest nasza i sprawdzalna — kto kupuje pod film, płaci cennik; kto chce rabatu, bierze starsze zestawy albo te, które znikają z końcem roku. Czego **nie** napiszemy: że po premierze ceny fali filmowej wzrosną — notowania zbieramy od sierpnia i nie widzieliśmy jeszcze ani jednej premiery filmowej, więc takiej tezy nie mamy na czym oprzeć.
**Kto:** — Piotr (tekst)

**Dwa fałszywe alarmy zatrzymane przed raportem — zapis metodyczny** — policzyłem, że dla 1017 zestawów najtańsza oferta pochodzi z Ceneo z datą sprzed grudnia (874 z 27.10) i o mało tego nie zgłosiłem jako nieświeżych danych.
**Mamy?** — sprawdzenie w `feedy.json` i RUNBOOKU: feed Ceneo jest **zakończony od 03.11.2026** (Tradedoubler zamknął program CPS 385881), a wiersz Ceneo z decyzji Marka z 20.08 stoi w tabelach zawsze na końcu i **nie bierze udziału w sortowaniu ani w „najniższej cenie"** — żaden czytelnik tych starych kwot jako najniższej ceny nie widzi.
**Zrobić:** — nawyk: **każde** liczenie minimum w przebiegu Radaru pomija Ceneo, bo inaczej liczę co innego, niż pokazuje strona. Drugi alarm padł z tego samego powodu: dopiero po wyłączeniu Ceneo widać, że fala Doomsday nie jest przeceniona.
**Kto:** — Code (nawyk)

## 2026-12-14 06:40 · WYCOFANIA · Do zrobienia

**Firecrawl wyłącza API /v1 na stałe w czwartek 17.12 o 16:00 — trzy skrypty repo (lego-ostatnie, me-kody, diagnoza) naprawione w tym przebiegu (653f8c0), wrapper firecrawl.mjs był już na /v2**
**Mamy?** — częściowo: repo jest czyste (grep po api.firecrawl.dev/v1 nic nie znajduje), ale skille Coworka i ewentualne skrypty poza repo nie były sprawdzone
**Zrobić:** — przejrzeć skille na koncie claude.ai i skrypty poza repo pod kątem wywołań api.firecrawl.dev/v1/... i poprawić na /v2 przed czwartkiem
**Kto:** — Marek (decyzja, panel) / Cowork (przeglądarka)

## 2026-12-14 05:20 · SCOUT · Do zrobienia

**Karty styczniowej fali 2027 stoją już na LEGO.pl z polskimi cenami — widać to po tekście Piotra o 11518 z 13 grudnia (status „Wkrótce dostępne”, cena katalogowa 84,99 zł) — a u nas **158 zestawów z premierą w 2027 roku nie ma pola `cena_katalogowa`** (City 21, Creator 14, Speed Champions 12, Ninjago 11, Friends 11, Disney 11, Technic 10, Star Wars 10, DUPLO 10, Minecraft 9 i reszta).**
**Mamy?** — częściowo: komplet numerów, nazw, liczby elementów i cen w euro jest w `sety.json`, polskich cen ma tylko 31 wpisów z 2027 roku. Scout tych cen nie pobierze — LEGO.pl nie jest jednym z trzech źródeł runnera i blokuje nasz ruch serwerowy, a Brickset podaje wyłącznie GBP/USD/EUR.
**Zrobić:** — zaciągnąć polskie ceny katalogowe dla styczniowej fali przez Firecrawl (RUNBOOK, sekcja „lego.pl: dostępne przez Firecrawl”) albo przez zrzut z przeglądarki i wpisać je do `sety.json`; po stronie danych to jedna rzecz, która dzieli te huby od kompletu — bez ceny katalogowej nie liczy się ani drabina cenowa, ani próg zakupu.
**Kto:** — Code (dane), ewentualnie Cowork (przeglądarka), jeśli Firecrawl nie wejdzie na karty „Wkrótce dostępne”
↻ 2026-12-17 (Scout): nadal aktualne, ale zadanie jest mniejsze, niż wyglądało — **większość tych cen już mamy w repo**. Sprawdzenie dzisiaj: 120 wpisów z premierą w 2027 roku ma w `sety.json` ofertę ze sklepu LEGO (zaciąg z 08.12, np. 11391 za 1119,99 zł, 21604 za 174,99 zł, 31404 za 174,99 zł), a mimo to `cena_katalogowa` zostaje pusta, bo `rrp_potwierdzone.json` (1180 wpisów) nie ma ani jednego numeru z tej fali — sprawdzone na 11391, 11046, 21604, 31404, 42248, 43057, 11394, 31222, 67021, 11518 i 11392. Sam tych cen nie przepisuję: RUNBOOK ma regułę „RRP = priceBefore, gdy trwa promocja” i pamięć po 119 błędnych cenach, więc promowanie oferty na cenę katalogową jest dokładnie tym, co wtedy zawiodło. **Zrobić zamiast tego:** przepuścić styczniową falę przez `wczytaj-rrp.mjs` (ścieżka Dane wt) albo potwierdzić te 120 cen u źródła i wpisać do `rrp_potwierdzone.json` — wtedy huby dostaną ceny bez ruszania `sety.json`.

## 2026-12-13 07:05 · RADAR · Do zrobienia

**faniklockow.pl · 12.12** — trzy „Okazje cenowe" w jeden dzień, wszystkie o Media Expercie: 11370 za 829 zł (−30%), 77073 za 279 zł (−33%), 77093 za 368 zł (−29%); przy dwóch piszą „historycznie najtańsza oferta" i podają to jako „promocja pojawiła się właśnie".
**Mamy?** — tak, ceny co do złotówki (dane ME z 12.12) — **i mamy więcej, czego oni nie mają**: `ceny_baza.json` pokazuje, że te poziomy nie są nowe. 829 zł dla 11370 i 368 zł dla 77093 stoją **od 5 grudnia**, a 279 zł dla 77073 było notowane już **2 października**.
**Zrobić:** — pokazać czytelnikowi „od kiedy ta cena stoi". Pole `najnizsza_data` istnieje w danych i nie trafia nigdzie do treści ani do komponentu ceny, a to jedyna rzecz, której serwis bez historii cen nie podrobi: różnica między „właśnie potaniało" a „stoi od tygodnia" jest dokładnie tym, co czytelnik chce wiedzieć przed zakupem.
**Kto:** — Marek (decyzja o formie), potem Code (komponent)

**Oba serwisy · 12.12** — LEGO przejmuje Merlin Entertainments, LEGOLAND-y wracają do Grupy LEGO.
**Mamy?** — nie, i nie ma dla tego miejsca: siedem działów Artykułów to Premiery, Recenzje, Rankingi, Porównania, Poradniki, Kalendarze i Historyczne, a Aktualności są z definicji o akcjach sklepów z datą końca (decyzja z 27.09).
**Zrobić:** — decyzja, czy w ogóle wchodzimy w tematy korporacyjne; nie wymyślam kategorii pod jedną wiadomość.
**Kto:** — Marek (decyzja)

**Uwaga proceduralna: `/tmp` nie przeżywa restartu kontenera** — wczorajszego zrzutu promoklocki nie było dziś do porównania, bo kontener wstał na nowo.
**Mamy?** — od dziś tak: odcisk struktury promoklocki (czternaście kategorii menu plus tag kalendarzy adwentowych, bez sekcji Black Friday) siedzi **w bazie konkurencji**, nie w plikach tymczasowych.
**Zrobić:** — zrobione; kolejne przebiegi porównują z tą listą w `obserwacje_strategiczne`, a nie z plikiem w `/tmp`.
**Kto:** — Code (zrobione)

## 2026-12-12 08:00 · ŁOWCA · Do zrobienia

**40892 Kolekcja odznak z regionu Kanto (Pokémon) ma w ceny_baza.json cenę katalogową 129,99 zł, a cały rynek stoi na ~571 zł (dzisiejsze „minimum" Allegro 570,99) — RRP wygląda na błędne i zestaw nigdy nie pokaże się jako deal.**
**Mamy?** — częściowo: zestaw w danych i hubie /zestaw/40892/, ale z błędnym RRP
**Zrobić:** — zweryfikować cenę katalogową 40892 (LEGO.com/katalog) i poprawić `cena_katalogowa` w `src/data/ceny_baza.json` (prawdopodobnie ~599,99)
**Kto:** — Code
↻ 13.12: nadal aktualne — ta sama klasa błędu w dwóch kolejnych zestawach: 40891 Stranger Things Stacja radiowa (RRP 109,99 vs rynek ~450) i 40917 Mroczny miecz (RRP 124,99 vs rynek ~172); poprawić wszystkie trzy za jednym razem.
↻ 20.12: nadal aktualne — czwarty przypadek: 40893 Lord of the Rings (RRP 124,99 vs rynek ~650); do poprawki razem z 40892/40891/40917.

## 2026-12-12 07:05 · RADAR · Do zrobienia

**Mój błąd z 09.12: kalendarz promocji pokazywał datę starszą o pięć dni od swojej treści.** Commit `86820e1`, który przepisał całe okno gratisowe, zostawił w nagłówku `zaktualizowano: "2026-12-07"` — podmiana daty szukała `"2026-12-08"`, a w pliku stało `"2026-12-07"`, i bez asercji po prostu nie trafiła.
**Mamy?** — poprawione dziś na 12.12; treść była przez te trzy dni aktualna, mylna była tylko data nad tytułem — na stronie, której cała wartość to świeżość.
**Zrobić:** — nawyk: **każda** podmiana w pliku, także jednolinijkowa data, idzie z asercją `count == 1`. Cicha porażka wygląda inaczej niż błąd i dlatego jest gorsza.
**Kto:** — Code (zrobione, nawyk)

**faniklockow.pl · 11.12** — zestawienie świątecznych okazji w Media Expert, z cenami i rabatami.
**Mamy?** — tak, i to sprawdziłem liczbowo: osiem numerów, które wymienili (10300, 10357, 11370, 11379, 11386, 21066, 21594, 31215), ma u nas **dokładnie te same ceny ME z datą 11.12** — 619, 469, 829, 369, 639, 348, 115 i 579 zł. Tabele na hubach pokazują to samo co ich tekst, bez opóźnienia.
**Zrobić:** — zrobione: z ich zestawienia wziąłem jedną rzecz, której nie mieliśmy — gratis [43018 Lionel Messi](/zestaw/43018/) przy zakupach od 2000 zł — i **potwierdziłem go na stronie akcji Media Expert**, nie z ich wpisu: próg 2000 zł na zestawy LEGO, do 31.12 godz. 23:59 albo do wyczerpania zapasów, z wyłączeniem OUTLETU i ofert innych sprzedawców niż ME. Dopisane do [kalendarza](/kalendarz-promocji-lego/#grudzien-me-gratis) z porównaniem do progu 330 zł na LEGO.com.
**Kto:** — Code (zrobione)

## 2026-12-11 07:05 · RADAR · Do zrobienia

**faniklockow.pl · 10.12** — Allegro miało do dziś akcję z 30 zł rabatu na klocki.
**Mamy?** — nie i **z przyczyny mechanicznej, nie redakcyjnej**: nasze tabele pokazują kod rabatowy tylko wtedy, gdy sklep wlicza go w cenę z feedu (tak robi Media Expert — `kody_rabatowe.json` i `kodRabatowy` w `src/lib/oferty.js`). Kod naliczany w koszyku Allegro do feedu nie wchodzi, więc pokazujemy cenę sprzed rabatu i czytelnik nie wie, że u nich jest taniej.
**Zrobić:** — decyzja: czy przy ofertach Allegro w czasie takich akcji chcemy osobny komunikat informacyjny („sklep nalicza X zł w koszyku, nasza cena jest sprzed rabatu"). Samo dopisanie Allegro do `kody_rabatowe.json` nie wystarczy — funkcja jest sklep-agnostyczna, ale jej założenie (cena z feedu = cena po kodzie) dla Allegro nie zachodzi.
**Kto:** — Marek (decyzja), potem Code

**fanklockow.pl · 10.12** — spis całych serii LEGO zamykanych w 2027 („Jakie serie pożegnamy w roku 2027?").
**Mamy?** — nie na tym poziomie: nasze [/wycofania/](/wycofania/) to 438 numerów z filtrami po serii, ale wycofanie jest u nas własnością numeru, nie linii — czytelnik nie dowie się, że cała seria znika.
**Zrobić:** — policzyć to z własnych danych: które serie mają koniec produkcji wyznaczony dla wszystkich albo prawie wszystkich numerów w `wycofania.json`. To mocniejsze niż przepisanie ich listy, bo wynik jest sprawdzalny u nas.
**Kto:** — Code (dane), potem Piotr lub Marek o formie

**fanklockow.pl · 10.12 — sprawdzone, nic do roboty** — ostrzeżenie przed sklepem TurboBrix.pl.
**Mamy?** — nie linkujemy go: `turbobrix` nie występuje nigdzie w repo, nie ma go w `sklepy.json` (21 sklepów) ani w przekierowaniach.
**Zrobić:** — nic; zapis na wypadek, gdyby kiedyś trafił na listę kandydatów do afiliacji.
**Kto:** — nikt

## 2026-12-11 05:20 · SCOUT · Do zrobienia

**LEGO pokazało 10 grudnia 67021 Doctor Doom — statuę z klocków o wysokości 38 centymetrów, 1421 elementów, 149,99 euro, 18+, z minifigurką „Lord Doom”; premiera 1 marca 2027, zestaw wchodzi też do zwykłych sklepów, nie tylko do sklepu LEGO.**
**Mamy?** — tak po stronie danych: `sety.json` i hub `/zestaw/67021/`, bez polskiej ceny; tekstu nie ma.
**Zrobić:** — tekst premierowy; moment jest dobry, bo film „Avengers: Doomsday”, z którego pochodzi postać, wchodzi do kin w grudniu, a zestaw dopiero w marcu — to gotowy wątek „co kupić po filmie”. Zestaw jest bez naklejek, a sprzedaż zaplanowana do końca 2028 roku.
**Kto:** — Piotr (tekst)
↻ 2026-12-21: nadal aktualne — doszedł drugi zestaw z tej samej podserii: 67003 Pojedynek mechów: Doctor Doom kontra Thor (237 elementów, 29,99 euro, premiera 1 stycznia 2027, wyłączna minifigurka wiedźmy Dooma), więc tekst „co kupić po filmie” może objąć oba numery, a nie tylko figurę 67021.

**Ruszyła przedsprzedaż dwóch styczniowych serii kolekcjonerskich: 71054 Minifigurki seria 30 i 71055 kolekcjonerskie bolidy F1 seria 2 — po 3,99 euro za saszetkę (4,99 dolara w Stanach).**
**Mamy?** — częściowo: oba numery od dziś w `sety.json` z hubami, ale bez liczby elementów, bez wieku i bez polskiej ceny — LEGO nie publikuje tych danych dla serii kolekcjonerskich przed premierą, a składu serii też jeszcze nie pokazało.
**Zrobić:** — krótka forma o obu seriach pod frazy „minifigurki seria 30” i „bolidy F1 LEGO saszetki”, z wyraźnym ostrzeżeniem o losowości saszetek; pełny skład obu serii dopisze Scout, gdy LEGO go poda.
**Kto:** — Piotr (tekst)
↻ 2026-12-20: nadal aktualne — dla 71054 dane są już komplet (16,79 zł, 9 elementów, 6+, dwanaście postaci, premiera 1 stycznia 2027), więc tekst o tej serii można pisać od ręki; 71055 dalej bez ceny, wieku i składu.

## 2026-12-10 07:05 · RADAR · Do zrobienia

**Nawyk z 08.12 zadziałał po raz drugi: Harry Potter wyszedł z przecieków.** Scout wziął dziś tę falę — [76483 Pierwszy rok w zamku Hogwart](/zestaw/76483/) (773 elementy) i [76479 Harry poznaje Zgredka](/zestaw/76479/) (102) są w `sety.json` z oficjalnymi nazwami.
**Mamy?** — [/zapowiedzi-lego-2027/](/zapowiedzi-lego-2027/) było nieaktualne w dwóch miejscach: oba numery siedziały w tabeli przecieków z orientacyjnym „~480 zł" i „~65 zł", a cała sekcja narracyjna była napisana jako teza („restart serii?", „Grupa LEGO niczego nie potwierdziła").
**Zrobić:** — zrobione: wiersze przeniesione do tabeli potwierdzonych, sekcja przepisana na dane (sześć pozycji stycznia, cztery z polską ceną z rejestru: 76481 — 259,99, 76482 — 389,99, 76487 — 429,99, 40992 — 104,99; dwie bez ceny). Rozliczyłem przy okazji samo twierdzenie z przecieku: wyjście z konwencji nazw „Zamek Hogwart: …" i powrót do wątków z pierwszej części **się potwierdziły**, ale „76483 za około 480 zł jako model ekspozycyjny w cenie book nooków" **upadło** — przy 773 elementach i cenach fali 260–430 zł to zwykła szeroka fala zamkowa. To domyka punkt z 01.12 o sekcji Harry Pottera starszej niż dane.
**Kto:** — Code (zrobione)

**11395 Oliphant i 11399 Helmowy Jar zostają przeciekami** — Scout ich dziś nie ruszył, w `sety.json` ich nie ma, więc na stronie zostają w tabeli przecieków z orientacyjnymi liczbami.
**Mamy?** — tylko jako przecieki, zgodnie ze stanem danych.
**Zrobić:** — sprawdzać dalej przy każdym przebiegu Scouta; faniklockow wydał zapowiedzi tej serii 08.12, więc dane mogą się pojawić w najbliższych dniach.
**Kto:** — Code (nawyk)

## 2026-12-10 05:20 · SCOUT · Do zrobienia

**Styczniowa fala Harry'ego Pottera to sześć zestawów, nie cztery: poza serialową czwórką HBO (76481, 76482, 76487 i BrickHeadz 40992) doszły 76483 Pierwszy rok w zamku Hogwart (773 elementy, 99,99 euro), 76479 Harry poznaje Zgredka (102, 14,99) i saszetka 30751 Lekcja zielarstwa Neville'a (69, 3,99) — te trzy są z linii „Kamień Filozoficzny” i „Komnata Tajemnic”, nie z serialu.**
**Mamy?** — częściowo: wszystkie trzy od dziś w `sety.json` z hubami, a opublikowany 4 grudnia tekst 0060 opisuje tylko czwórkę serialową; polskich cen LEGO dla nowej trójki nie podał.
**Zrobić:** — dopisać te trzy zestawy do tekstu 0060 albo zrobić osobną krótką formę; wątek, który je spina: LEGO prowadzi w styczniu **dwie równoległe linie Harry'ego Pottera** — serialową HBO i klasyczną filmową — a najdroższy na element jest najmniejszy zestaw (76479 to 0,15 euro za element, bo płaci się za figurkę Zgredka).
**Kto:** — Piotr (tekst)

**LEGO pokazało 9 grudnia 43057 Kalendarz tygodnia wyścigowego F1 2027: 1006 elementów, 89,99 euro, 10+, premiera 1 stycznia, a sprzedaż zaplanowana tylko do końca 2027 roku.**
**Mamy?** — tak po stronie danych: `sety.json` i hub `/zestaw/43057/`, bez polskiej ceny; tekstu nie ma.
**Zrobić:** — krótka forma o kalendarzu; konkret do środka: to czwarty format F1 w naszych danych (kalendarz, bolidy Editions 43058 i 43059, kolekcjonerskie bolidy 71055, Speed Champions) i jedyny zestaw ze styczniowej fali z zapowiedzianym końcem sprzedaży już po roku.
**Kto:** — Piotr (tekst)

## 2026-12-09 07:10 · RADAR · Do zrobienia

**Próg kolejnego gratisu potwierdzony regulaminem — i jest niższy, niż ktokolwiek pisał.** [40904 Świąteczny piernikowy lampion](/zestaw/40904/): zakupy za **co najmniej 330 zł**, **9–16 grudnia**, online, w LEGO Store i telefonicznie, jeden na gospodarstwo domowe, wycena LEGO 74,99 zł, 126 elementów, 8+.
**Mamy?** — tak, od dziś z regulaminu: [kalendarz promocji](/kalendarz-promocji-lego/#grudzien-punkty) ma nową tabelę dla okna 9–16.12, okno 2–8.12 zjechało pod podnagłówek ze statusem „zakończone", a akapit z prognozą zniknął. W `sety.json` poprawiłem 40904: oficjalna nazwa i opisy na danych z regulaminu zamiast „17,99 euro, niemiecki próg prawdopodobnie 80 euro".
**Zrobić:** — zrobione. Trzy rzeczy warte zapamiętania: próg spadł z 625 na 330 zł (upominek to 23% progu wobec 15% przy 40903, czyli pierwsza grudniowa akcja sensowna przy jednym średnim zestawie); **podwójnych punktów w tym oknie nie ma**, choć polskie serwisy zapowiadały je na 9–15.12; kwotę trafił niemiecki StoneWars („prawdopodobnie 80 euro"), a nie polskie serwisy pisząc o 310 zł.
**Kto:** — Code (zrobione)

**Do sprawdzenia przy kolejnym przebiegu Scouta** — faniklockow wydał wczoraj zapowiedzi serii Władca Pierścieni na 2027, a u nas 11395 Oliphant i 11399 Helmowy Jar nadal stoją w tabeli przecieków na [/zapowiedzi-lego-2027/](/zapowiedzi-lego-2027/).
**Mamy?** — tylko jako przecieki z orientacyjnymi liczbami.
**Zrobić:** — po przebiegu Scouta sprawdzić, czy te numery weszły do `sety.json` z danymi oficjalnymi, i wtedy przenieść je do tabeli potwierdzonych (to ten sam nawyk, który wczoraj wyłapał 11391).
**Kto:** — Code (nawyk)

## 2026-12-09 05:20 · SCOUT · Do zrobienia

**LEGO pokazało 8 grudnia dwie duże nowości dla dorosłych: 11394 Młody buldog francuski (Icons, 1417 elementów, 129,99 euro, 18+) i 31222 Vincent van Gogh — Kwitnący migdałowiec (Art, 2903 elementy, 219,99 euro, 18+), oba z premierą 1 stycznia 2027 i oba bez naklejek.**
**Mamy?** — tak po stronie danych: oba w `sety.json` z hubami `/zestaw/11394/` i `/zestaw/31222/`, bez polskich cen (LEGO.pl ich nie podał); tekstów nie ma. Lista do opisania czeka w panelu (panel.tylkoklocki.pl/opisy#nowosci).
**Zrobić:** — dwa teksty premierowe. Przy buldogu wątek jest gotowy: to druga pozycja linii zwierząt domowych Icons i model bez ani jednej naklejki przy 0,09 euro za element. Przy van Goghu mocniejsza jest arytmetyka: 0,08 euro za element to na tle serii Art stawka korzystna, bo duże mozaiki zwykle wychodzą drożej.
**Kto:** — Piotr (teksty)

**Styczniowa fala Technica poza Ferrari F80 to pięć zestawów: 42244 Buggy (113 elementów, 9,99 euro), 42245 Niebieski helikopter (133, 9,99), 42246 Monster Jam Classroom Crusher (320, 29,99), 42247 Monster Jam DinoSPIKE (249, 29,99) i saszetka 30761 (62, 3,99).**
**Mamy?** — tak po stronie danych: wszystkie pięć w `sety.json` z hubami; 42248 Ferrari F80 ma już tekst z 3 grudnia, reszta nie ma nic. Żadnemu z tych pięciu LEGO nie podało wieku.
**Zrobić:** — krótki tekst zbiorczy o taniej części fali Technica; twardy punkt do środka: 42247 i 42246 kosztują tyle samo (29,99 euro), ale DinoSPIKE ma 249 elementów wobec 320 w Classroom Crusherze, czyli o trzecią część drożej na element.
**Kto:** — Piotr (tekst)

**Aplikacja LEGO Insiders dostała 8 grudnia aktualizację z listą EOL, czyli oficjalnymi terminami wycofań.**
**Mamy?** — nie: `wycofania.json` opiera się na listach serwisów i naszych obserwacjach sklepu, oficjalnej listy LEGO tam nie ma. Aplikacji nie zobaczę z kontenera.
**Zrobić:** — sprawdzić w aplikacji Insiders na telefonie, co dokładnie pokazuje nowa lista EOL (czy są numery i daty, czy można ją wyeksportować) i zrzucić to tutaj albo do panelu; jeśli lista jest pełna, staje się najlepszym źródłem dla poniedziałkowego runnera Wycofań.
**Kto:** — Marek (telefon), potem runner Wycofania

## 2026-12-08 08:10 · RADAR · Do zrobienia

**faniklockow.pl · 07.12** — oficjalna zapowiedź 11391 Wieża Zegarowa, kolejnego budynku modularnego.
**Mamy?** — dane tak (Scout dopisał dziś 3264 elementy, siedem minifigurek, zegar z druku 3D, 18+, przedsprzedaż Insiders od 1.01.2027, wyłączność sklepu LEGO przez co najmniej trzy miesiące, 249,99 euro), ale **nasza strona trzymała ten numer do dziś w tabeli przecieków** z orientacyjnymi „~3260 elementów, ~1100 zł".
**Zrobić:** — zrobione na [/zapowiedzi-lego-2027/](/zapowiedzi-lego-2027/): wiersz przeniesiony do tabeli potwierdzonych, sekcja przepisana na dane oficjalne, z porównaniem do [11371 Ulica handlowa](/zestaw/11371/) (3456 elementów w tej samej cenie euro i 1079,99 zł w Polsce — nowy modular daje 192 elementy mniej za te same pieniądze). Kwotę 1119,99 zł oznaczyłem gwiazdką: to listing LEGO.pl, nie nasz rejestr RRP, którego Scout świadomie nie zasilił. Zostaje tekst premierowy — dwudziestolecie kolekcji modularnej i pierwszy element z druku 3D to temat sam w sobie.
**Kto:** — Piotr (tekst)

**Wniosek proceduralny, drugi dzień z rzędu o tym samym** — gdy Scout przenosi numer z przecieków do danych, strona `/zapowiedzi-lego-2027/` nie aktualizuje się sama; wczoraj była to niespójna liczba wycofań, dziś przeciek, który przestał być przeciekiem.
**Mamy?** — nie mamy żadnego mechanizmu, który by to wyłapywał.
**Zrobić:** — przy każdym przebiegu Scouta sprawdzać, które numery ze strony zapowiedzi wyszły ze statusu „przeciek" (dopóki nie robi tego skrypt: `przecieki.json` kontra tabela przecieków na stronie).
**Kto:** — Code (nawyk), do rozważenia automat

## 2026-12-08 05:20 · SCOUT · Do zrobienia

**LEGO przedstawiło 7 grudnia modularny budynek na 2027 rok: 11391 Wieża zegarowa, 3264 elementy, siedem minifigurek, 249,99 euro, premiera 1 stycznia 2027 — kolekcja budynków modularnych ma w 2027 roku dwudziestolecie.**
**Mamy?** — częściowo: od dziś `sety.json` i hub `/zestaw/11391/` z pełnymi danymi (bez polskiej ceny, LEGO.pl jej nie podał), a przeciek z tablicy trafności jest rozstrzygnięty jako potwierdzony; tekstu nie ma.
**Zrobić:** — tekst o 11391 jako pierwszy z tej fali (to najmocniejszy temat miesiąca dla AFOL-i): porównanie z zeszłoroczną Ulicą handlową 11371 — **3264 elementy wobec 3456 przy tej samej cenie 249,99 euro**, czyli 192 elementy mniej za te same pieniądze; dodatkowo zegar wykonany w druku 3D (pierwszy taki element w kolekcji) i wyłączność sklepu LEGO oraz salonów firmowych przez co najmniej trzy pierwsze miesiące.
**Kto:** — Piotr (tekst)

**Styczniowa fala DUPLO to dziesięć zestawów, od saszetki 30737 Żółta kaczuszka (8 elementów, 3,99 euro) do 11096 Dzikie zwierzęta 3 w 1 (61 elementów, 69,99 euro), i pierwsze w naszych danych DUPLO z licencją F1 (11093).**
**Mamy?** — tak po stronie danych: wszystkie dziesięć w `sety.json` z hubami, wiekiem (trzy zestawy 1+, siedem 2+) i ceną w euro; tekstu nie ma. Lista do opisania czeka w panelu (panel.tylkoklocki.pl/opisy#nowosci).
**Zrobić:** — tekst o fali DUPLO 2027 pod rodziców najmłodszych dzieci; wątek, który sam się prosi: trzy zestawy mają oznaczenie **1+** (11098 wieża do liczenia, 11100 zabawka do kąpieli, 30737 kaczuszka), czyli półka dla rocznych dzieci urosła, a 11093 wprowadza do DUPLO kierowczynię z F1 ACADEMY obok kierowcy F1.
**Kto:** — Piotr (tekst)

## 2026-12-07 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-12-07.md` (PDF u Marka). Mail „Zadania bez właściciela — 07.12.2026" (id `01a24faa`): 77 pozycji — Piotr 9, Marek 22, Code 45, Cowork 1 (tydzień temu 65; zamknięte 9, w tym trzy decyzje z 30.11). Archiwum: 14 wpisów → `materialy/dziennik-archiwum-2026-11.md`. Kamienie: 1 = 2 z 3 (Performers 30 pending za 380,51 zł, 0 nowych zatwierdzeń), 2 = 2 sklepy, 3 = **33,3/dzień** (7 dni; okno 28 dni **19,4**), 4 = 903 (odczyt z 06.11, 31 dni). Kliknięcia z Polski 233: huby 182, strona główna 48, artykuły 1, prezentowniki 1; ChatGPT 65%. **Boty 5 453 → 20 905 (rekord)**, filtr bez wyjątku (0 kliknięć spoza PL ze strony głównej, piąty tydzień). **Smyk: blokada puściła** (próbka 07.12: 0 blokad na 12), piątkowy trigger `trig_01SLg8WTqDmV7GW29RJKpgpG` włączony z powrotem (pierwszy przebieg 11.12). Zamknięte dziś przez Kontrolera: 21330 (odwołane), tempo Scouta (94 zestawy weszły), hub 10698 (crawl 03.12). ↻ przy: panel GSC, kontrola w przeglądarce, Scout 30.11, 80122/80123, 11381, konwencja zamknięć Radaru (38), Botanicals, prompt „Dane wt", `--stare`. Pozycje poniżej są nowe.

**Performers (Media Expert) ma 30 oczekujących konwersji za 380,51 zł (sprzedaż 30 116 zł), najstarsza z 03.10 — 65 dni; trzy wrześniowe zatwierdził po ~60 dniach, od tamtej pory ani jednej; w tym 9 998 zł z 16.10 (199,96 zł) i 10 477 zł z 29.11 (41,91 zł).**
**Mamy?** — częściowo: API (`getConversions`) pokazuje statusy, nie powód; `getStats` od września stoi na 13,06 zł.
**Zrobić:** — w panelu Performers (Raporty → Konwersje, oferta 1860) sprawdzić status walidacji i zadać opiekunowi programu jedno pytanie o cykl zatwierdzania konwersji ME i o dwie duże (zwrot?); odpowiedź do `afiliacje_rejestr.json` (`performers.uwagi`).
**Kto:** — Marek (panel)
↻ 2026-12-07 (Kontroler): Marek 07.12.2026 zaakceptował decyzję 1 z raportu 07.12 — sprawdzenie w panelu i pytanie do opiekuna po jego stronie; pozycję zamknie odpowiedź opiekuna albo pierwsze nowe zatwierdzenie w `getStats`.
↻ 2026-12-14 (Kontroler): nadal aktualne — 37 oczekujących za 405,44 zł (7 nowych w tygodniu), zatwierdzeń od września nadal zero, najstarsza z 03.10 ma 72 dni; w dzienniku nie ma śladu odpowiedzi opiekuna ani odczytu panelu po zgodzie z 07.12.
→ zamknięte 21.12.2026 (Kontroler): zatwierdzenia przyszły same między 14 a 21.12 — pięć konwersji z października (03, 07, 15, 16 i 30.10) za 254,40 zł, w tym 9 998 zł → 199,96 zł; jedna odrzucona (433,90 zł z 15.10); cykl walidacji ME to ~65–75 dni, nie 60. Oczekujących zostaje 40 za 180,05 zł.

**`/zapowiedzi-lego-2027/` miała 01.12 komplet (41 pozycji), a od 02.12 Scout dopisał 94 zestawy fali 2027, których strona nie ma — ten sam rozjazd co 07.11 i 01.12, bo tabel nie generuje build; fanklockow ma 30 stron „zapowiedzi 2027" per seria.**
**Mamy?** — częściowo: dane kompletne (`sety.json`, huby, 110 kart P07), strona zbiorcza o tydzień za danymi.
**Zrobić:** — decyzja: (a) tabele generowane z `sety.json` przy buildzie (Code), albo (a) + (b) podstrony `/zapowiedzi-lego-2027/<seria>/` dla serii z ≥8 pozycjami (City, Friends, Disney, Creator, Ninjago, Speed Champions, Botanicals, Minecraft).
**Kto:** — Marek (decyzja), wykonanie Code
→ zamknięte 07.12.2026 (decyzja Marka 07.12.2026, raport Kontrolera 07.12, decyzja 3: „trzecią olej") — bez zmian architektury: zostaje jedna strona zbiorcza, aktualizowana ręcznie.

**Empik: 227 polskich kliknięć w 30 dni i 4 transakcje Tradedoublera (1,8%); Media Expert: 121 kliknięć i 22 konwersje Performers (18%) — nie wiemy, czy kliknięcia Empiku dochodzą do Tradedoublera, bo `prowizje-raport.mjs` czyta tylko transakcje.**
**Mamy?** — częściowo: dla Performers liczymy co tydzień nasze kliknięcia wobec ich licznika (82–94%); dla TD nie liczymy wcale.
**Zrobić:** — w `scripts/prowizje-raport.mjs` dopisać odczyt kliknięć per program z Publisher API Tradedoublera (raport kliknięć za okno `--dni`) obok transakcji; Kontroler doda tabelę „TD liczy" jak dla Performers.
**Kto:** — Code (skrypt)
↻ 2026-12-14 (Kontroler): nadal aktualne — tydzień 07–13.12: Empik 215 kliknięć PL i 7 transakcji TD (3,3%; 14,98 EUR, najlepszy tydzień Empiku), ME 50 kliknięć i 7 konwersji (14%); `prowizje-raport.mjs` nadal bez kliknięć TD.
↻ 2026-12-21 (Kontroler): nadal aktualne i pilniejsze — tydzień 14–20.12: Empik 386 kliknięć PL i 6 transakcji (10,54 EUR) **plus 363 kliknięcia botów z referera `/wycofania/`, które filtr przepuścił do TD jako „human"**; bez licznika kliknięć TD nie wiemy, ile z nich sieć policzyła.

**Trzy nowe sprzeczności dat premier w kartach P07 wobec `sety.json`: 43332 Judy i Nick — `opis` „1 stycznia 2027", karta (FAQ) „1 marca 2027"; 75467 Plakat „Nowa nadzieja" — `opis` „1 stycznia", karta „4 stycznia 2027"; 77259 Audi R26 — karta „1 marca 2026", recenzja „grudnia 2026" (wygląda na frazę o cenach, nie o premierze).**
**Mamy?** — częściowo: obie wersje w naszych plikach; `opis` idzie do JSON-LD huba, karta do treści tej samej strony.
**Zrobić:** — 43332 i 75467: sprawdzić datę na Bricksecie/lego.com i poprawić przegrany plik (`karty_setow.json` albo `opis` w `sety.json`); 77259: jeśli to „ceny z grudnia 2026", nauczyć `swiezosc-tekstow.mjs` pomijać daty bez dnia w zdaniach o cenach.
**Kto:** — Code (dane)
↻ 2026-12-14 (Kontroler): nadal aktualne — 43332, 75467, 77259 bez zmian; doszło 71054 (przedsprzedaż 11.12 wobec premiery 1.01 — ta sama klasa co 77259: parser nie odróżnia przedsprzedaży i cen od premiery).
↻ 2026-12-21 (Kontroler): nadal aktualne — doszły dwie z kart P07 z 20.12: 11391 (karta „4 stycznia 2027" wobec FAQ „1 stycznia") i 42248 (karta „4 stycznia" wobec `opis` „1 stycznia"); 4 stycznia to poniedziałek po premierze — karty Piotra podają najpewniej datę dostępności w sklepach, `opis` datę premiery LEGO. Razem 9 sprzeczności.
↻ 2026-12-28 (Kontroler): nadal aktualne — 28.12 bez zmian; 11391 i 42248 (karty P07 „4 stycznia” wobec `opis` „1 stycznia”) dalej w zestawieniu.

## 2026-12-07 08:10 · RADAR · Do zrobienia

**Korekta mojego wpisu z 06.12** — zgłosiłem Piotrowi tekst o 21330, którego nie trzeba pisać, bo [/deale/deal-21330-kevin-sam-w-domu/](/deale/deal-21330-kevin-sam-w-domu/) istnieje od sierpnia. Szukałem w jednym dziale (`src/pages/artykuly/`) zamiast w całym `src/pages`. Zadanie odwołane w tamtym wpisie, korekta poszła też mailem do redakcji.
**Mamy?** — tak, i to z drabiną cenową oraz modułem ceny na żywo.
**Zrobić:** — na przyszłość: pytanie „czy mamy tekst o numerze X" rozstrzygać grepem po całym `src/pages`, nie po jednym katalogu. Dla samego 21330 zostaje opcjonalny drobiazg: dopisać hak na grudniową emisję filmu (nasz tekst go nie ma).
**Kto:** — Code (nawyk), ewentualnie Piotr (jedno zdanie o emisji)

**faniklockow.pl · 06.12** — „Okazja cenowa": 10300 Wehikuł czasu z „Powrotu do przyszłości" za 629 zł w Media Expercie, −27% wobec katalogowej.
**Mamy?** — częściowo: **cena jest w naszych danych i jest świeża** (Media Expert 629 zł, data 06.12), więc hub [/zestaw/10300/](/zestaw/10300/) ją pokazuje — ale 10300 nie ma u nas ani strony dealowej, ani „pod lupą"; w `/deale/` jest 28 stron i tego numeru wśród nich brak, jest tylko wzmianka w recenzji 77256.
**Zrobić:** — strona dealowa dla 10300 (standard sprzedażowy: RRP, dobra cena, próg zakupu — bez cen sklepowych w treści, bierze je moduł). Zestaw **nie jest na liście wycofań**, więc kąt to cena i licencja, nie „ostatnia szansa".
**Kto:** — Code (strona)

**Nasza niespójność w liczbie wycofań — naprawiona** — kalendarz promocji mówił „323 zestawy, z czego 314 potwierdzonych", a strona [/wycofania/](/wycofania/) i dane mówią **304 (289 potwierdzonych, 15 prognoz)**.
**Mamy?** — obie liczby były prawdziwe, tylko w różnym czasie: grudniowa fala **maleje**, bo zestawy wyprzedane przed terminem przechodzą na liście do kategorii „wycofany".
**Zrobić:** — zrobione: kalendarz poprawiony w trzech miejscach (spis okien, nagłówek sekcji, nagłówek i akapit o końcu produkcji) plus zdanie wyjaśniające mechanizm, żeby liczba nie rozjechała się znowu w ciszy. Do rozważenia na później: liczyć ją w szablonie z danych, a nie wpisywać ręcznie.
**Kto:** — Code (zrobione), do rozważenia automat

## 2026-12-07 05:20 · SCOUT · Do zrobienia

**Creator 3-w-1 na 2027 rok to dziesięć zestawów i cztery saszetki — od 31411 Motyle z kwiatem (231 elementów, 14,99 euro) do 31404 Różowej gitary (394 elementy, 39,99 euro) — i nie ma o nich u nas ani jednego tekstu.**
**Mamy?** — częściowo: od dziś wszystkie czternaście w `sety.json` z hubami i ceną w euro, ale bez wieku i bez miesiąca premiery, bo LEGO ich nie podało; lista do opisania stoi w panelu (panel.tylkoklocki.pl/opisy#nowosci).
**Zrobić:** — tekst o nowej fali Creatora 3-w-1; gotowy wątek: w jednej fali rozstrzał ceny za element od 0,06 euro (31411 Motyle) do 0,12 euro (31403 Deska skateboardowa), a najwięcej klocków za pieniądze daje 31398 Super robot mecha (222 elementy za 14,99 euro).
**Kto:** — Piotr (tekst)

**Seria BrickHeadz ma w 2027 roku dziesięć lat i LEGO wydaje na tę okazję 40994 Figurki Batmana (482 elementy, 39,99 euro) oraz 40995 Władca Pierścieni (530 elementów, 39,99 euro) — pierwszy zestaw BrickHeadz z „Władcy Pierścieni”.**
**Mamy?** — tak po stronie danych: 40993, 40994 i 40995 w `sety.json` z hubami, a 40992 z fali Harry'ego Pottera stoi tam od 26 listopada; tekstu nie ma.
**Zrobić:** — tekst o rocznicowej fali BrickHeadz (cztery zestawy: 40992, 40993, 40994, 40995); wszystkie cztery mają tę samą stawkę około 0,08 euro za element, więc wybór zależy od licencji, nie od ceny.
**Kto:** — Piotr (tekst)

## 2026-12-06 08:10 · RADAR · Do zrobienia

**faniklockow.pl · 05.12** — zapowiedź „Zbuduj i Zabierz" z mikromodelem Ferrari F80 w salonach LEGO: 13–14 stycznia 2027, 15:00–17:00, ograniczona liczba sztuk.
**Mamy?** — tak, od dziś: [sekcja wydarzeń](/kalendarz-promocji-lego/#wydarzenia) ma ten termin jako „przewidywane", z adnotacją o źródle. Ustalenie techniczne do zapamiętania: adres `lego.com/pl-pl/stores/events`, który 7.11 zwracał 404, **teraz odpowiada, ale oddaje samą stronę zgód bez listy wydarzeń** (7,7 tys. znaków, zaciąg 06.12) — czyli „nie potwierdziliśmy", a nie „LEGO nie ogłosiło".
**Zrobić:** — zrobione; przy kolejnym evencie warto spróbować tego adresu z dłuższym `waitFor`, bo lista może dociągać się skryptem.
**Kto:** — Code (zrobione)

**faniklockow.pl · 05.12** — tekst o 21330 Kevin sam w domu: gdzie kupić najtaniej i kiedy film leci na Polsacie.
**Mamy?** — częściowo: zestaw jest w danych (Ideas, 3955 elementów, RRP 1299,99) i ma hub z czterema ofertami — najtaniej **1079 zł** w Ceneo, Allegro 1149 zł, x-kom 1199,90 zł, LEGO.com 1299,99 zł — ale tekstu sezonowego nie mamy; 21330 występuje u nas tylko jako jedna z dziesięciu pozycji w historii zestawów świątecznych.
**Zrobić:** — ~~krótka forma dealowa „21330 Kevin sam w domu…"~~ **ODWOŁANE 07.12: ten tekst już istnieje.** [/deale/deal-21330-kevin-sam-w-domu/](/deale/deal-21330-kevin-sam-w-domu/) stoi od 31.08 (aktualizowany 30.10), z drabiną cenową (dobra 1150, bardzo dobra 1080, próg 1150) i modułem ceny na żywo. Sprawdzałem wczoraj tylko `src/pages/artykuly/`, a dział Deale to osobny katalog `src/pages/deale/` — stąd fałszywa luka. Zostaje drobiazg: nasz tekst nie ma haka na emisję filmu, ich ma.
**Kto:** — ~~Piotr (tekst)~~ nikt
→ zamknięte 07.12.2026 (Kontroler): odwołane przez Radar 07.12 — tekst `/deale/deal-21330-kevin-sam-w-domu/` istnieje od 31.08.

## 2026-12-06 05:20 · SCOUT · Do zrobienia

**Styczniowa fala Disneya to jedenaście zestawów i nie ma o nich u nas ani jednego tekstu — od saszetki 30745 za 3,99 euro do 43340 Sulley, Mike i Boo (1052 elementy, 99,99 euro).**
**Mamy?** — częściowo: od dziś wszystkie jedenaście stoi w `sety.json` z hubami `/zestaw/43340/` i pozostałymi, z liczbą elementów i ceną w euro z Bricksetu; brakuje tekstu, a pięciu zestawom (30745, 43311, 43313, 43314, 43332) LEGO nie podało jeszcze wieku.
**Zrobić:** — tekst o styczniowej fali Disneya 2027 na podstawie tych hubów; dwa gotowe wątki: para dużych figur z klocków (43324 Lady i Tramp 1044 el./79,99 € z oznaczeniem **18+** obok 43332 Judy i Nick 560 el./59,99 € **bez** 18+) oraz rozstrzał ceny za element w jednej fali — 43313 Podwodny pałac Arielki to 0,26 euro za element, a 43324 tylko 0,08 euro.
**Kto:** — Piotr (tekst)

## 2026-12-05 08:15 · RADAR · Do zrobienia

**fanklockow.pl · 04.12** — ich poradnik do okna 2–8.12 dostał dopisek „AKTUALIZACJA z 4.12: doszło kilka nowych przecen" na LEGO.pl.
**Mamy?** — tak, [kalendarz promocji](/kalendarz-promocji-lego/) z warunkami z regulaminu; dane cenowe LEGO.pl mamy z 01.12 i **to sprawdziłem, zanim zgłosiłem alarm**: dwie pierwsze strony `sales-and-deals` zaciągnięte dziś i przepuszczone naszym parserem dają 42 z 43 pozycji zgodne co do grosza, jeden numer (5006034) nie jest u nas śledzony. Alarmu nie ma.
**Zrobić:** — zrobione, ale po naszej stronie: moje zdanie „rabatu w tym oknie nie ma żadnego" było nieprecyzyjne — okno faktycznie nie daje rabatu, ale niezależnie od niego działa stałe „Czyszczenie magazynu" do −40% (84 zestawy poniżej RRP w naszych danych). Zdanie poprawione; dopisana informacja, że ceny w wyprzedaży są 5.12 te same co 1.12.
**Kto:** — Code (zrobione)

**40904 · poprawka nazwy i źródła** — Scout wziął dane ze StoneWars (04.12): to **Piernikowy lampion świąteczny**, 126 elementów, 8+, wycena 17,99 euro, do koszyka od 9 grudnia — a nie „Świąteczny Lampion" z doniesienia polskich serwisów, które wczoraj przepisałem.
**Mamy?** — tak: [/zestaw/40904/](/zestaw/40904/) z `bez_rrp`, i akapit w kalendarzu promocji przepisany na te dane.
**Zrobić:** — sprawdzić regulamin LEGO.com **9 grudnia z rana**: progu nie podało żadne źródło dla Polski (StoneWars „prawdopodobnie 80 euro", polskie serwisy „około 310 zł" ze znakiem zapytania), a kwota jest tu całą stawką — przy 310 zł gratis zmienia arytmetykę małego zamówienia, przy 625 zł nie zmienia nic.
**Kto:** — Code (weryfikacja 9.12)

**fanklockow.pl · 04.12** — „Najlepsze oferty na LEGO – 4 grudnia 2026": jedna strona na miesiąc, odświeżana codziennie dopiskiem o aktualizacji, dziś prowadzi na **francuskiego Amazona**.
**Mamy?** — nie: mamy huby zestawów i dział Deale, ale nie jednej strony „najlepsze oferty grudnia" zbierającej linki na bieżąco; Amazona nie mamy w ogóle.
**Zrobić:** — decyzja: czy wchodzimy w format jednej żywej strony z ofertami miesiąca (SEO-owo zbiera link juice przez cały miesiąc, redakcyjnie wymaga codziennego dotknięcia), i czy Amazon wraca do rozmowy o afiliacji.
**Kto:** — Marek (decyzja)

**faniklockow.pl · 04.12** — największa w Europie wystawa budowli z klocków (20 mln elementów) w Polsce; trzeci sygnał w tym tygodniu, że wydarzenia są u nich osobną kategorią.
**Mamy?** — nie: u nas wydarzenia to jedna sekcja w kalendarzu promocji i obejmują tylko akcje w salonach LEGO.
**Zrobić:** — decyzja o osobnej stronie „Wydarzenia klockowe" (punkt wisi od 29.11); ruch zakupowy z tego zerowy, ale to stałe zapytania sezonowe typu „wystawa klocków", „gdzie z dzieckiem".
**Kto:** — Marek (decyzja)

## 2026-12-03 08:20 · RADAR · Do zrobienia

**zklockow.pl · 03.12** — dwa dni z rzędu hurtem: 66 nowych produktów 02.12 i 26 dziś, czyli cała styczniowa fala 2027 w ich katalogu.
**Mamy?** — nie, **93 unikalnych numerów** z list 1–3.12 nie ma w `sety.json` (City 60513–60541 dwadzieścia pozycji, Disney 433xx dziesięć, Friends 427xx dziewięć, Creator 313xx/314xx dziesięć, Classic i Duplo 11xxx czternaście, Minecraft 216xx siedem, Marvel 670xx cztery, Technic 422xx pięć, Star Wars 754xx trzy, Harry Potter 764xx dwa, plus 11392, 71054, 71055, 72118, 40977, 40993–40995).
**Zrobić:** — decyzja o tempie: Scout bierze jedną serię na przebieg (02.12 Cutelings, dziś cała fala Ninjago, 9 zestawów) i przy tym tempie styczniowa fala wejdzie do danych w styczniu, a przedsprzedaż i decyzje zakupowe są teraz. Propozycja: jeden przebieg hurtowy na całą falę, z `zklockow.pl/aktualnosci` jako listą kontrolną — ich format parsuje się jednym regexpem, więc zderzenie z naszymi danymi jest darmowe.
**Kto:** — Marek (decyzja), potem Scout
→ zamknięte 07.12.2026 (Kontroler): decyzja zbędna — Scout wziął 1–2 fale na przebieg i do 07.12 wprowadził 94 zestawy fali 2027 (known_sets 1 418 → 1 512); z listy 93 numerów zostały pojedyncze (Technic styczniowy, 71054, 71055, 11518, 11229), które Scout ma w backlogu wpisu 02.12.

**faniklockow.pl · 02.12** — ich lista gratisów zapowiada kolejne okno: 9–15.12, gratis 40904 Świąteczny Lampion od około 310 zł i kolejne podwójne punkty.
**Mamy?** — częściowo: okno 2–8.12 mamy z regulaminu, kolejnego nie miał nikt; 40904 nie ma też w `sety.json`.
**Zrobić:** — zrobione: w [kalendarzu promocji](/kalendarz-promocji-lego/) stoi akapit „Co podobno przyjdzie po 8 grudnia", z wyraźnym zapisem, że strona promocji LEGO.com (zaciąg 03.12) nie zna ani 40904, ani tych terminów, i bez wstawiania zestawu do tabeli potwierdzonych. Do sprawdzenia 9.12 z rana: jeśli próg 310 zł się potwierdzi, to jedyna grudniowa akcja, która zmienia arytmetykę małego zamówienia.
**Kto:** — Code (zrobione), weryfikacja 9.12
↻ 2026-12-05 (Scout): nadal aktualne, ale sam zestaw jest już policzalny — StoneWars opublikował 4 grudnia dane 40904: **126 elementów, 8+, wartość 17,99 euro, do koszyka od 9 grudnia 2026**, bez ograniczenia do jednej serii, z cytowanym oficjalnym opisem produktu LEGO. Jest od dziś w `sety.json` z `bez_rrp`. Niemiecki próg StoneWars podaje jako „prawdopodobnie 80 euro”, czyli nadal go nie potwierdzono, a polskiego progu (faniklockow pisał o około 310 zł) nie potwierdza żadne źródło. Do kalendarza promocji wchodzi więc zestaw z danymi, ale próg zostaje opisany jako niepotwierdzony, do sprawdzenia 9.12 na LEGO.pl.

**fanklockow.pl · 02.12** — wieczorem doszły Classic, Botanicals, Friends i Okolicznościowe/specjalne; ich osobnych stron „zapowiedzi 2027" jest już **trzydzieści**.
**Mamy?** — częściowo: jedna strona `/zapowiedzi-lego-2027/` z 41 pozycjami w tabelach — lepsza do porównania cen i elementów, słabsza na frazy typu „zapowiedzi LEGO 2027 Ninjago".
**Zrobić:** — decyzja o architekturze: zostajemy przy jednej stronie zbiorczej, czy dokładamy podstrony per seria (i wtedy które serie mają na tyle pozycji, żeby podstrona nie była pusta).
**Kto:** — Marek (decyzja)
→ zamknięte 07.12.2026 (decyzja Marka 07.12.2026, raport Kontrolera 07.12, decyzja 3: „trzecią olej") — podstron per seria nie robimy.

## 2026-12-02 08:30 · RADAR · Do zrobienia

**Najpierw błąd metody, bo podważa poprzedni raport.** Strony główne konkurencji czytałem
wczoraj i dziś tym samym skryptem (`scripts/firecrawl.mjs scrape`) i dostałem pliki
**identyczne bajt w bajt** (to samo md5). Nie dlatego, że nic nie wyszło: Firecrawl API v2
bez `maxAge` oddaje kopię z cache'u sprzed maks. dwóch dni. Po wymuszeniu `maxAge: 0` ta sama
strona faniklockow miała 13035 znaków zamiast 9462 i **dziewięć publikacji**, których wersja
z cache'u nie znała. Raport z 01.12 mógł więc opisywać stan z 30.11.
**Zrobić:** — zrobione dziś: (1) `scripts/firecrawl.mjs` ma flagę `--swiezo` (`maxAge: 0`)
i komentarz, dlaczego jest obowiązkowa dla zadań pytających „co nowego"; (2) do czytania
kadencji fanklockow i faniklockow wracam do **RSS curlem** — ta baza ma to zapisane od
października jako „podstawowe i jedyne rzetelne źródło", działa (HTTP 200), jest darmowe
i nie ma cache'u. Firecrawl zostaje do zklockow i promoklocki, które RSS-a nie dają.
Skrypty cenowe (`firecrawl-legopl`, `me-ceny-stron`, `weryfikacja-ofert`) miały `maxAge: 0`
od początku — ich dane nie są tym dotknięte.
**Kto:** — Code (zrobione)

**Okno punktowe w grudniu przestało być prognozą.** Regulaminy na
`lego.com/pl-pl/page/lego-offers-promotions` (sprawdzone 02.12) dają trzy akcje: podwójne
punkty Insiders **2–8.12** na Friends, Speed Champions, Minecraft, Jurassic World,
Animal Crossing, City, Fortnite i NINJAGO; gratis [40903](/zestaw/40903/) od **co najmniej
625 zł** (2–8.12, także LEGO Store i telefonicznie); gratis [40888](/zestaw/40888/)
**1–8.12** tylko online i tylko z [21375](/zestaw/21375/) w koszyku. Żadnej przeceny.
Konkurencja podała próg jako „prawdopodobnie 625 zł" i nie miała ani przedłużenia 40888,
ani listy ośmiu serii.
**Zrobić:** — zrobione: sekcja grudniowa w [kalendarzu promocji](/kalendarz-promocji-lego/)
ma tabelę z datami i warunkami z regulaminu, status `trwa` zamiast `przewidywane`, plus dwa
warunki, które regulamin mówi wprost (punkty bez podatków i dostawy, oferty punktowej nie
łączy się z inną ofertą Insiders). Zasada zakupowa miesiąca się nie zmienia: to nie rabat.
**Kto:** — Code (zrobione)

**Jedenaście numerów fali 2027 stoi w dwóch katalogach konkurencji, a nie ma ich w `sety.json`:**
60526, 60527, 60528, 60530 (City F1), 67001, 67002, 67004, 67022 (Marvel), 42245 (Technic),
71055 (kolekcjonerskie bolidy F1 seria 2) i 11392 (Icons Diuna). Źródłem jest
`zklockow.pl/aktualnosci` — strona działa jak dziennik katalogu: data i lista dodanych
numerów (01.12: 20 pozycji). Najtańszy sygnał o brakach, jaki mamy.
**Zrobić:** — nic nowego po stronie planu: Scout wpisem z 02.12 05:20 ma te fale w backlogu
(Ninjago, City, Star Wars, Disney, Minecraft, Creator, BrickHeadz, 71054, 71055, 11392).
Dokładam dwie rzeczy: gotową listę jedenastki do zderzenia i sugestię, żeby `/aktualnosci`
weszło do stałego czytania Scouta — tam numery pojawiają się z datą, więc widać, czego
brakuje, bez przechodzenia całego listingu LEGO.pl.
**Kto:** — Scout (kolejne przebiegi)

**11392 Diuna: Szej-Hulud — dane z oficjalnej zapowiedzi:** Icons, 1837 elementów,
1 minifigurka (Paul Atryda), **669,99 zł**, premiera **01.01.2027**, przedsprzedaż na LEGO.com
już trwa. Druga Diuna po wycofanym 10327.
**Zrobić:** — po dopisaniu numeru do `sety.json` pozycja wchodzi do
[/zapowiedzi-lego-2027/](/zapowiedzi-lego-2027/) (0,36 zł/element — to dokładnie ta sama
półka co 71888, więc jest z czym porównać w akapicie analitycznym).
**Kto:** — Scout (dane), potem Code (strona)

## 2026-12-02 05:20 · SCOUT · Do zrobienia

**LEGO odsłania styczniową falę 2027 hurtem: 2 grudnia na Bricksecie stanęło dziesięć zapowiedzi (City 5 zestawów, Disney, Minecraft, Creator, Ninjago 8, Star Wars 3, Minifigures seria 30 nr 71054, SMART Play, Speed Champions), dzień wcześniej doszły Dune 11392, Cutelings i seria kolekcjonerskich bolidów F1 nr 71055 — łącznie kilkadziesiąt numerów.**
**Mamy?** — częściowo: w tym przebiegu wziąłem siedem zestawów (sześć Cutelings 34101–34106 i 77280 Lamborghini Fenomeno) oraz dwa rozstrzygnięcia przecieków. Pozostałe fale czekają: Ninjago (8), City (5), Star Wars (3), Disney, Minecraft, Creator, BrickHeadz, 71054, 71055 i 11392.
**Zrobić:** — nic po stronie człowieka; rozpisuję to na kolejne przebiegi Scouta (po jednej fali na przebieg, zaczynając od Ninjago i City, bo tam mamy najwięcej otwartych przecieków do rozstrzygnięcia). Wpis zakładam, żeby backlog był widoczny w dzienniku, a nie tylko w moim raporcie.
**Kto:** — Scout (następne przebiegi)
↻ 2026-12-03 (Scout): postęp — fala Ninjago zrobiona w całości (dziewięć zestawów 71876, 71877, 71879, 71880, 71881, 71882, 71883, 71889 i saszetka 30748 w `sety.json`, dziewięć przecieków rozstrzygniętych jako potwierdzone). Zostaje: City (StoneWars pokazał **17** zestawów, nie pięć), Star Wars (3), Disney, Minecraft (8), Creator, Friends, BrickHeadz, Harry Potter (dodatkowe), 16 saszetek na styczeń, Technic styczniowy, 71054, 71055, 11392 (tekst Piotra już jest), 11518 i 11229 Botanicals oraz Technic Ferrari F80 z 3 grudnia. Kolejność na następny przebieg: City, bo tam leży 20 otwartych przecieków.
↻ 2026-12-04 (Scout): postęp — fala City zrobiona w całości: **21 zestawów** w `sety.json` (60513–60521, 60526–60528, 60530, 60532–60536, 60539, 60541 i saszetka 30744) i **20 przecieków** rozstrzygniętych jako potwierdzone, wszystkie z liczbą elementów zgodną co do sztuki. Zostaje: Minecraft (8), Star Wars (3), Friends, Creator, Disney, BrickHeadz, Harry Potter (dodatkowe), 16 saszetek, Technic styczniowy i Ferrari F80, 71054, 71055, 11392, 11518 i 11229. Następny przebieg: Minecraft i Star Wars — te dwie fale mają u nas otwarte przecieki (75463, 75476 i numery Minecrafta z października).
↻ 2026-12-05 (Scout): postęp — Minecraft i Star Wars zrobione w jednym przebiegu: **13 zestawów** w `sety.json` (Minecraft 21599–21606 i saszetka 30757, Star Wars 75463, 75464, 75476 i saszetka 30749) oraz **4 przecieki** Star Wars rozstrzygnięte jako potwierdzone (75463, 75464, 75476, 30749 — liczby elementów co do sztuki, ceny w granicach ±10%). Minecrafta nie było w `przeciekach` pod żadnym numerem ani serią, więc tam nie ma czego rozstrzygać — to wejście do danych bez naszej wcześniejszej prognozy. Zostaje: Friends, Creator 3-w-1, Disney, BrickHeadz, Harry Potter (dodatkowe), 16 saszetek, Technic styczniowy i Ferrari F80, 71054, 71055, 11392, 11518 i 11229. Następny przebieg: Friends i Disney.
↻ 2026-12-06 (Scout): postęp — Friends i Disney zrobione w jednym przebiegu: **21 zestawów** w `sety.json` (Friends 42706, 42708, 42711–42715, 42726, 42728 i saszetka 30747; Disney 43308–43315, 43324, 43332, 43340 i saszetka 30745) oraz **16 przecieków** rozstrzygniętych jako potwierdzone — po raz pierwszy w tej serii przebiegów dane twarde wziąłem z listy katalogowej Bricksetu (`brickset.com/sets/theme-Friends/year-2027` i `theme-Disney/year-2027`), a nie z artykułu zapowiedziowego, i Brickset zgadza się co do sztuki z liczbami, które mieliśmy w przeciekach od 18 listopada. Zostaje: Creator 3-w-1, BrickHeadz, Harry Potter (dodatkowe), DUPLO (10), Classic 11046, 40977, pozostałe saszetki, Technic styczniowy i Ferrari F80, 71054, 71055, 11392, 11518 i 11229. Następny przebieg: Creator 3-w-1 i BrickHeadz.
↻ 2026-12-07 (Scout): postęp — Creator 3-w-1 i BrickHeadz zrobione: **17 zestawów** w `sety.json` (Creator 31395–31411 dziesięć pozycji i cztery saszetki 30739–30742, BrickHeadz 40993, 40994, 40995) oraz jedno rozstrzygnięcie (30742). Dane z list katalogowych Bricksetu `theme-Creator/year-2027` i `theme-BrickHeadz/year-2027`; artykułu zapowiedziowego StoneWars dla Creatora nie ma (`stonewars.de/news/lego-creator-3-in-1-neuheiten-januar-2027/` zwraca 404), więc te siedemnaście wpisów nie ma pola `wiek`, a `premiera` to sam rok 2027 — miesiąca nie podaje żadne ze trzech źródeł. Zostaje: Harry Potter (dodatkowe), DUPLO (10), Classic 11046, 40977, pozostałe saszetki, Technic styczniowy i Ferrari F80, 71054, 71055, 11392, 11518 i 11229. Następny przebieg: DUPLO i Classic.
↻ 2026-12-08 (Scout): postęp — DUPLO i Classic zrobione, a przy okazji weszła rzecz z wczoraj: **15 zestawów** w `sety.json` (DUPLO 11088–11102 dziewięć pozycji i saszetka 30737, Classic 11046 i 11229, Seasonal 40977, Icons 11391 i 11392) oraz rozstrzygnięcie 11391. Zostaje: Harry Potter (dodatkowe), pozostałe saszetki, Technic styczniowy i Ferrari F80, 71054, 71055, 11518 Botanicals. Następny przebieg: Technic (styczeń i 42248 Ferrari F80).
↻ 2026-12-09 (Scout): postęp — Technic zrobiony (42244, 42245, 42246, 42247, 42248 Ferrari F80 i saszetka 30761) plus dwie wczorajsze premiery z innych serii: 11394 Młody buldog francuski (Icons) i 31222 van Gogh (Art) — razem **8 zestawów**. Z backlogu styczniowego zostaje: Harry Potter (dodatkowe), 71054 Minifigurki seria 30, 71055 bolidy F1 seria 2, 11518 Botanicals, pozostałe saszetki oraz **42243 Mighty Machines seria 2** — tego ostatniego nie dopisałem, bo lista katalogowa pokazuje same opakowania (losowa saszetka, komplet, karton) bez liczby elementów i ceny. Następny przebieg: Harry Potter i to, co zostało z saszetek.
↻ 2026-12-10 (Scout): postęp — Harry Potter domknięty (76479, 76483 i saszetka 30751 w `sety.json`, trzy przecieki rozstrzygnięte jako potwierdzone) plus nowy kalendarz F1 43057. Z backlogu styczniowego zostaje tylko: **71054** Minifigurki seria 30, **71055** bolidy F1 seria 2, **11518** Botanicals i **42243** Mighty Machines seria 2 — wszystkie cztery to serie kolekcjonerskie albo numery, dla których lista katalogowa nie podaje jeszcze liczby elementów i ceny. Styczniowa fala 2027 jest więc w danych kompletna poza tymi czterema pozycjami; następne przebiegi wracają do normalnego trybu nasłuchu.
↻ 2026-12-11 (Scout): postęp — weszły dwie serie kolekcjonerskie (**71054** Minifigurki seria 30 i **71055** kolekcjonerskie bolidy F1 seria 2, obie w przedsprzedaży, saszetka po 3,99 euro) oraz marcowy **67021 Doctor Doom**. To pierwsze dwa wpisy w `sety.json` **bez liczby elementów** — LEGO jej dla serii kolekcjonerskich nie publikuje, a hub, build (10472 strony) i `kolejka-redakcyjna.py` zniosły to bez błędu; w treści stron nie pojawia się żadne „null”. Z backlogu styczniowego zostaje: **11518** Botanicals i **42243** Mighty Machines seria 2.
↻ 2026-12-12 (Scout): **backlog styczniowy domknięty** — doszło 11518 Śliczne roślinki (274 elementy, 19,99 euro) i 42243 Mighty Machines seria 2 (saszetka 4,99 euro, znowu bez liczby elementów), czyli obie ostatnie pozycje z listy. Dzień bez nowych zapowiedzi wykorzystałem na **przegląd całej listy katalogowej Bricksetu dla rocznika 2027** (`brickset.com/sets/year-2027`, strony 1–5 ze dziewięciu, 125 kart): poza tymi dwiema znalazłem jeszcze pięć numerów, których u nas nie było — 11222 i 11223 (Spidey dla najmłodszych, styczeń) oraz saszetki 30752 Batmobil 1989, 30753 Łódź kozłów Thora i 30758 Pizzeria Toada. Strony 6–9 zostały niesprawdzone; bierze je następny przebieg.

**Priorytet redakcyjny na najbliższe dni: Cutelings to pierwsza nowa linia LEGO dla dzieci od lat, a 11392 Shai-Hulud z Diuny to pierwszy zestaw Icons pod tę licencję.**
**Mamy?** — częściowo: sześć zestawów Cutelings jest od dziś w `sety.json` z hubami i opisami, 11392 jeszcze nie (dane mam w kolejce na następny przebieg).
**Zrobić:** — tekst o starcie serii Cutelings (kategoria Premiery) na podstawie hubów `/zestaw/34101/`–`/zestaw/34106/`: sześć zwierząt po 19,99 euro, wspólna konstrukcja i nowa płytka 2 × 2 z rzęsami, brak naklejek w całej serii, adresat 5+ (LEGO w komunikacie mówi wprost o dziewczynkach i o danych, że 63% dzieci w wieku 6–9 lat interesuje się zwierzętami).
**Kto:** — Piotr (tekst)

## 2026-12-01 08:20 · RADAR · Do zrobienia

**faniklockow.pl · 29.11** — Wydali **„Kalendarz klockowych eventów w Polsce 2027"** — roczny kalendarz wystaw i targów, nowy format u konkurencji.
**Mamy?** — częściowo i wąsko: wydarzenia to u nas **jedna sekcja** w kalendarzu promocji (`#wydarzenia`), obejmująca wyłącznie akcje w salonach LEGO („Zbuduj i Zabierz", prywatne zakupy). Wystaw fanowskich i targów nie mamy wcale.
**Zrobić:** — decyzja, czy robimy osobną stronę „Wydarzenia klockowe 2027". Argument za: treść żyje cały rok i ściąga linki od organizatorów, czyli inny typ ruchu niż nasze teksty cenowe. Argument przeciw: nie konwertuje afiliacyjnie, a utrzymanie to robota przez 12 miesięcy.
**Kto:** — Marek (decyzja)

**fanklockow.pl i faniklockow.pl · 28.11–01.12** — Cykl zapowiedzi 2027 rozkręcił się na dobre: fanklockow ma już **dziesięć osobnych stron** (Star Wars, Harry Potter, Marvel, Technic, Ninjago, Ideas, Editions, Minifigurki, Super Mario, BrickHeadz), faniklockow publikuje seria po serii.
**Mamy?** — częściowo: jedna strona `/zapowiedzi-lego-2027/`, na której **od 07.11** wiszą braki — Botanicals (10 pozycji), Seasonal (3), 42254, 11227 i 71888. Różnica nie jest w formacie, tylko w kompletności.
**Zrobić:** — domknąć te braki, bo to material, który zbiera linki przez cały rok, a nie jednorazowy news. Punkt wisi czwarty tydzień — przy grudniowym spadku tempą promocyjnego to dobry moment.
**Kto:** — Code (dane, strona)
↻ 2026-12-07 (Kontroler): braki z 07.11 domknięte 01.12 (41 pozycji), ale od 02.12 Scout dopisał 94 zestawy fali 2027 i strona znów ich nie ma — decyzja 3 w raporcie 07.12 (tabele z danych przy buildzie, ewentualnie podstrony per seria).
↻ 2026-12-07 (Kontroler): decyzja Marka 07.12.2026 — architektury nie zmieniamy; uzupełnienie tabel o zestawy z 02–07.12 zostaje zwykłą robotą Code przy okazji, bez pilności.

**promoklocki.pl · 01.12** — Bez zmian strukturalnych (te same kategorie, paginacja 229 → 227), ale ich nowe karty dają numery, których u nas nie ma: **11518, 60533, 11098 i 5010808** (76481, 76482 i 67023 mamy).
**Mamy?** — nie dla tych czterech.
**Zrobić:** — dopisać je przy najbliższym przebiegu Scouta; 5010808 to akcesorium sezonowe, więc sprawdzić, czy w ogóle chcemy je w `sety.json`.
**Kto:** — Code (dane, strona)

**monitoring · 01.12** — Konektor Firecrawl nadal odmawia, ale **monitoring wrócił do pełni**: wszystkie trzy serwisy plus promoklocki przeczytałem skryptem (`scripts/firecrawl.mjs scrape --format markdown`).
**Mamy?** — tak, bez luki w pokryciu: nadrobiłem też zaległość z 28–30.11.
**Zrobić:** — zostać przy tej ścieżce, dopóki konektor nie wróci; logowanie i tak warto odnowić, bo konektor jest wygodniejszy przy jednorazowych odczytach.
**Kto:** — Marek (decyzja)
↻ 2026-12-01 (Kontroler): Marek 01.12 zaakceptował decyzję 1 z raportu 30.11 (logowanie konektora); sesja Kontrolera nadal widzi konektor Firecrawl jako „wymaga logowania" — pozycję zamknie Radar albo Łowca po pierwszym działającym odczycie przez MCP.

## 2026-11-30 08:35 · RADAR · Do zrobienia

**faniklockow.pl i fanklockow.pl · 29.11** — Oba serwisy piszą, że na sam **Cyber Monday** LEGO dokłada nowe upominki do wyboru: od **625 zł** jeden z dwóch zestawów (40778 albo 40788), od **165 zł** jeden z dwóch polybagów (30718 albo 30719), tylko online, plus 4× punkty.
**Mamy?** — częściowo i **jako doniesienie, nie jako regulamin**: w regulaminach czytanych 27.11 na 30.11 zostawał tylko gratis 40888 do zakupu Godzilli. Dzisiejszego odczytu karty promocji **nie mam** — konektor Firecrawl trzeci dzień wymaga logowania.
**Zrobić:** — przeczytać regulamin, gdy konektor wróci, i albo wpisać te progi jako potwierdzone, albo zdjąć notkę. **Uwaga do samego siebie:** napisałem najpierw w kalendarzu „z trzech gratisów został dziś tylko 40888" — to było za mocne, bo opierało się na odczycie z 27.11, nie z dzisiaj. Poprawione w tym samym przebiegu. Ta sama lekcja co 15.11 przy 30762: **brak czegoś w moim odczycie nie jest dowodem, że tego nie ma.**
**Kto:** — Code (dane, strona)
→ zamknięte 30.11.2026 (Kontroler): rozstrzygnięte u źródła w „Uzupełnieniu dnia" Radaru 30.11 09:05 — progi 625/165 zł błędne, regulamin mówi: dwa polybagi od 210 zł.

**nasze dane · 30.11** — Trzy numery z dzisiejszej akcji — **40778, 40788 i 30718** — nie istnieją w `src/data/sety.json` (30719 jest), więc nie mamy dla nich hubów ani miejsca na ceny.
**Mamy?** — nie.
**Zrobić:** — dopisać te trzy karty (Scout albo ręcznie, na wzór 40914/40918: `cena_katalogowa: null` + `bez_rrp` z progiem i oknem), gdy potwierdzimy akcję u źródła. Bez potwierdzenia nie dopisuję — żeby nie wsadzić do danych zestawu-gratisu, którego warunków nie znam.
**Kto:** — Code (dane, strona)

**nasze dane · 30.11 (ceny Cyber Monday)** — Uruchomiłem dzisiejszy zaciąg listingu LEGO.pl, żeby ceny z ostatniego dnia tygodnia BF weszły do tabel hubów (skrypty biorą klucz API, więc działają mimo zablokowanego konektora).
**Mamy?** — będzie po przeliczeniu; wczoraj było 903 oferty z datą 29.11.
**Zrobić:** — po Cyber Monday **wracamy do cyklu tygodniowego** (Routine „Dane wt"); trzy ręczne zaciągi pod rząd były wyjątkiem na szczyt sezonu, nie nową normą. Decyzja o stałym codziennym zaciągu w tygodniu BF/CM zostaje u Marka — z moją rekomendacją: warto, ale tylko w tym jednym tygodniu roku.
**Kto:** — Marek (decyzja)

## 2026-11-29 08:40 · RADAR · Do zrobienia

**nasze dane · 29.11 · KOREKTA wczorajszej tezy** — Napisałem 28.11, że przeceny Black Friday żyją na osobnej stronie kampanii, której nie czytamy. Dopisałem więc do `firecrawl-legopl.mjs` trzeci listing na żądanie (`--black-friday`) — i **pełny przebieg pokazał, że strona kampanii dodaje zero pozycji** ponad dwa dotychczasowe listingi. Wczorajsze „8 nowych" było artefaktem testu: porównywałem kampanię z **jedną** stroną katalogu i jedną wyprzedaży (`--strony 1`), nie z pełnym katalogiem.
**Mamy?** — ceny odświeżone: **903 oferty LEGO.com z datą 29.11**, 174 pozycje w promocji, liczba wpisów nie zmalała. Ale 75192 ma dalej cenę z 24.11.
**Zrobić:** — ustalić **u źródła**, co się stało z pięcioma zestawami przecenionymi na karcie BF 27.11 (75192, 21333, 10335, 21353, 75367), których dziś nie ma w żadnym z trzech listingów. Najprawdopodobniej są **wyprzedane**, ale tego nie sprawdziłem — karty produktów czyta `lego-strony.mjs` przez Firecrawla, który nie działa. Dopóki nie wiemy, **nie wyciągamy z tego wniosków o cenach**.
**Kto:** — Code (dane, strona)

**nasz skrypt · 29.11 · błąd kosztowy** — Strona kampanii **ignoruje `?page=`** i oddaje w kółko te same 34 kafelki, więc pętla stronicowania doszła do **35. strony** kampanii, zanim ją zatrzymałem. Kilkadziesiąt kredytów Firecrawla w pustych odczytach — mój błąd, bo dodałem listing bez warunku stopu.
**Mamy?** — naprawione w tym samym przebiegu: każda strona ma teraz odcisk (posortowane numery zestawów) i listing kończy się po pierwszym powtórzeniu. Reguła celuje w powtórzenie, nie w „zero nowych pozycji" — `/sales-and-deals` legalnie oddaje strony w całości znane z katalogu.
**Zrobić:** — zrobione; `--black-friday` zostawiam w skrypcie (nie szkodzi, koszt dwie strony), ale **bez roli, którą mu wczoraj przypisałem**. Przy następnej kampanii sprawdzić najpierw jedną stroną, czy wnosi cokolwiek.
**Kto:** — Code (dane, strona)

## 2026-11-28 08:30 · RADAR · Do zrobienia

**nasze dane · 28.11** — **W weekend Black Friday tabele hubów pokazują ceny LEGO.com z 24 listopada.** Wszystkie 933 oferty `lego` w `sety.json` i w feedzie mają tę jedną datę, bo listing LEGO.pl odświeża się raz w tygodniu (Routine „Dane wt"). Dla [75192](/zestaw/75192/) mamy u siebie 3599,99 zł (cennik), a wczoraj na karcie BF było 2519,99 zł.
**Mamy?** — nie: przez cztery dni szczytu sezonu czytelnik widzi w tabeli pełną cenę katalogową sklepu, który właśnie przecenia.
**Zrobić:** — zrobione w połowie i to ważniejsze od samej daty. Zaciąg poszedł (`firecrawl-legopl.mjs` + `lego-ceny.mjs`, skrypty biorą `FIRECRAWL_KEY`, czyli inną ścieżkę niż zablokowany konektor): 1313 pozycji, **906 ofert LEGO.com ma teraz datę 28.11**, 172 pozycje z ceną przed obniżką, 109 zmian cen w feedzie. **Ale części przecen Black Friday na listingu NIE MA.** Sprawdziłem pięć zestawów, które wczoraj widziałem przecenione na karcie BF — 75192, 21333, 10335, 21353 i 75367 — i **żaden z nich nie występuje** ani w `/categories/all-sets`, ani w `/categories/sales-and-deals`, które chodzi nasz skrypt; 75192 ma więc u nas dalej cenę katalogową z 24.11. To znaczy, że oferty BF żyją na osobnej stronie `/black-friday-deals`, której nie czytamy.
**Zrobić (II)** — dopisać `/pl-pl/black-friday-deals` jako trzeci listing w `firecrawl-legopl.mjs` na czas tygodnia BF/CM (koszt: kilka kredytów) i wtedy wrócić do pytania o codzienny zaciąg. Bez tego sam codzienny zaciąg **nie rozwiąże** problemu, bo źródło jest nie tam, gdzie patrzymy.
**Kto:** — Marek (decyzja), przygotowanie Code

**monitoring · 28.11** — **Konektor Firecrawl zażądał ponownego logowania** (wymaga człowieka), więc dziś nie przeczytałem u źródła **żadnej** strony: konkurencję sprawdziłem tylko wyszukiwarką, a promoklocki.pl pominąłem.
**Mamy?** — nie dotyczy: to luka w narzędziu, nie w treści. Nie zakładam, że czegoś nie było — zakładam, że nie sprawdziłem.
**Zrobić:** — zalogować konektor Firecrawl w ustawieniach claude.ai (to jedyne miejsce, gdzie się to robi — sesja nie może tego zrobić sama). Dopóki nie działa, Radar czyta konkurencję tylko wyszukiwarką, czyli z opóźnieniem i bez dostępu do regulaminów LEGO.
**Kto:** — Marek (decyzja)
↻ 2026-12-01 (Kontroler): Marek 01.12 zaakceptował decyzję 1 z raportu 30.11 (logowanie konektora); sesja Kontrolera nadal widzi konektor Firecrawl jako „wymaga logowania" — pozycję zamknie Radar albo Łowca po pierwszym działającym odczycie przez MCP.

**faniklockow.pl · 27.11** — Trzecia listopadowa edycja ich rolujacej **listy gratisów** (01.11, 16.11, 27.11) — za każdym razem jako nowy wpis pod nowym adresem.
**Mamy?** — tak i lepiej ułożone: u nas jedna strona `/kalendarz-promocji-lego/` ze statusami okien, więc linki i historia nie rozjeżdżają się co dwa tygodnie. Z wyszukiwarki wynika też, że ich edycja z 16.11 miała progi **685 zł i 1000 zł** „do potwierdzenia", czyli odwrotnie niż regulamin (1070 zł dla 40914, 705 zł dla 40918) — my od 21.11 mamy progi z regulaminu.
**Zrobić:** — nic w treści; przy następnym działającym odczycie sprawdzić jedną rzecz z ich dzisiejszego przeglądu ofert: piszą o rabatach „do 40%" i 160 przecenionych zestawach, a mój wczorajszy odczyt karty BF pokazywał 20–50%.
**Kto:** — Code (dane, strona)

## 2026-11-28 05:15 · SCOUT · Do zrobienia

**Dla 79 zestawów `wycofania.json` i `sety.json` podają różne nazwy, więc dział Wycofania i hub tego samego zestawu nazywają go inaczej — np. 10370 to „Poinsecja" w wycofaniach i „Botanicals Gwiazda Betlejemska" na hubie, 21349 „Kot w smokingu" wobec „Czarno-biały kot", 75367 „Krążownik typu Venator" wobec „Gwiezdny Niszczyciel typu Venator".**
**Mamy?** — częściowo: oba pliki są poprawne same w sobie. Nazwy w `wycofania.json` pochodzą z zaciągu lego.pl (`lego-ostatnie.mjs`), nazwy w `sety.json` są nasze. Licznik: 79 rozbieżności na 439 wpisów wycofań, sprawdzone dziś porównaniem obu plików po numerze.
**Zrobić:** — w widoku Wycofań brać nazwę z `sety.json`, gdy numer tam jest, a nazwę z zaciągu zostawić tylko dla numerów, których w rejestrze nie ma. Poprawka w szablonie strony, nie w danych — `wycofania.json` ma jednego właściciela (runner Wycofań) i ręczne przepisywanie 79 nazw rozjedzie się przy następnym zaciągu.
**Kto:** — Code (dane, strona)

## 2026-11-27 08:20 · RADAR · Do zrobienia

**lego.com/pl-pl · 27.11** — W dniu Black Friday karta pokazuje rabaty **20–50%**, a w regulaminach pojawiła się **czwarta akcja**: poczwórne punkty Insiders na 77984, 72154, 43031, 43026 i 77082 (27–30.11, **wymagane Insiders**, inaczej niż przy gratisach).
**Mamy?** — tak: sekcja `#listopad-bf` uzupełniona, okna 23–26.11 i 21–26.11 przestawione na zamknięte, Black Friday na „trwa".
**Zrobić:** — zrobione, a najważniejsze ustalenie dnia zapisałem w kalendarzu wprost: **pod każdą przeceną najniższa cena z 30 dni przed obniżką jest równa cenie promocyjnej**, czyli te same ceny były już w wyprzedaży Insiders 21–26.11 — rabat wobec cennika jest prawdziwy, ale **nie jest nowym minimum**. To dokładnie ten typ pseudopromocji, który obiecaliśmy rozbierać.
**Kto:** — Code (dane, strona)

**faniklockow.pl · 26.11** — Opublikowali przegląd **Black Weeks na Amazonie**.
**Mamy?** — **nie**: Amazona nie mamy w ogóle — ani w mapach linków, ani w tabelach cen na podstronach zestawów. W szczycie sezonu nie pokazujemy czytelnikowi jednego z dużych sklepów.
**Zrobić:** — sprawdzić w `src/data/afiliacje_rejestr.json` i u źródła, czy Amazon ma dla nas dostępny program partnerski, i zdecydować, czy dodajemy go przed grudniem. Decyzja po stronie Marka, przygotowanie danych po mojej.
**Kto:** — Marek (decyzja)

**lego.com/pl-pl · 27.11 (kontrola naszych danych)** — Dzisiejsza cena [75192](/zestaw/75192/) na LEGO.com (−30% od cennika) jest **niższa niż obie nasze świeże oferty zewnętrzne** z feedu: allegro z 26.11 i x-kom z 25.11.
**Mamy?** — częściowo: tabela huba pokaże to po dzisiejszym odświeżeniu LEGO.pl, więc do tego czasu czytelnik widzi nieaktualny obraz.
**Zrobić:** — potwierdzić w jutrzejszym przebiegu, że odświeżenie weszło, a jeśli nie — uruchomić odświeżenie LEGO.pl ręcznie; przy BF to jedyny dzień w roku, kiedy sklep LEGO bywa najtańszym źródłem i tabela musi to pokazać od razu.
**Kto:** — Code (dane, strona)

## 2026-11-27 05:15 · SCOUT · Do zrobienia

**LEGO wystawiło w Centrum Nagród Insiders nową świąteczną nagrodę 5010881 Warsztat Mikołaja — 135 elementów, dwie minifigurki, do wymiany za 2400 punktów od 27 listopada 2026 (LEGO wycenia ją na 16 euro).**
**Mamy?** — częściowo: zestaw jest od dziś w `sety.json` z polem `bez_rrp` i ma hub `/zestaw/5010881/`, ale `grep -c "5010881" src/pages/kalendarz-promocji-lego.md` daje dziś 0. Kalendarz wspomina Centrum Nagród tylko przy bombkach z Harrym Potterem za 1700 punktów.
**Zrobić:** — dopisać 5010881 do `kalendarz-promocji-lego.md` tam, gdzie stoją nagrody punktowe (akapit o Centrum Nagród i wiersz „Co trwa teraz"): 2400 punktów, od 27.11.2026, z linkiem do huba i zastrzeżeniem, że nagrody schodzą po wyczerpaniu zapasu, a nie w ustalonym terminie.
**Kto:** — Code (dane, strona)
↻ 2026-11-28 (Scout): nadal aktualne — `grep -c "5010881" src/pages/kalendarz-promocji-lego.md` daje dziś 0, a doszła druga pozycja do tego samego miejsca: **40903 Mini gwiazdy betlejemskie**, upominek do zamówień w sklepie LEGO w grudniu 2026 (według StoneWars okno 2–8 grudnia, progu LEGO nie podało), od dziś w `sety.json` z hubem `/zestaw/40903/`. Przy 40903 w kalendarzu trzeba zaznaczyć, że to okno nieoficjalne — jedno źródło branżowe, bez progu.

## 2026-11-26 08:20 · RADAR · Do zrobienia

**lego.com/pl-pl · 26.11** — Karta Black Friday ma już **regulaminy**: gratis **40914 od 1070 zł** i **40918 od 705 zł** w dniach **27–29.11** (nie do Cyber Monday), plus **40888** do zakupu obejmującego [21375 Godzilla](/zestaw/21375/), 27–30.11.
**Mamy?** — tak, od dziś: nowa sekcja `#listopad-bf` z tabelą i trzema pułapkami; Black Friday przestawiony z „przewidywane" na „potwierdzone"; tekst z 10.11, który miał „warunki nieznane", dostał blok aktualizacji z progami.
**Zrobić:** — zrobione. Trzy rzeczy warte powtórzenia w krótkich formach: progowe gratisy kończą się **29.11**, regulamin 40918 **wyklucza z progu zakup Godzilli**, a w regulaminach BF **nie ma wymogu Insiders**, który obowiązywał przy tych samych gratisach 21–22.11.
**Kto:** — Code (dane, strona)

**faniklockow.pl · 24–26.11** — Drugi prezentownik progowy w trzy dni: po „do 200 zł" wyszedł **„od 200 do 500 zł"**. Serwis buduje pełną drabinę prógów prezentowych.
**Mamy?** — częściowo i nie pod te frazy: w `/prezentowniki/wedlug-budzetu/` mamy „do 100 zł", „150–250 zł" i „do 600 zł", więc przedział 200–500 zł rozpada się na dwa nasze progi, a żaden nie odpowiada temu zapytaniu.
**Zrobić:** — to wzmacnia punkt z 24.11: przepisać progi pod rzeczywiste zapytania (do 50 zł, do 100 zł, do 200 zł, 200–500 zł) zamiast trzymać dotychczasowego podziału. Decyzja nadal po stronie Marka — teraz z drugim dowodem, że konkurencja celuje w te frazy.
**Kto:** — Marek (decyzja)
→ zamknięte 01.12.2026 (decyzja Marka 01.12, raport Kontrolera 30.11, decyzja 3: „trzecią olej") — prezentowników progowych nie robimy; dotychczasowy podział `/prezentowniki/wedlug-budzetu/` zostaje.

**fanklockow.pl · 26.11** — Opublikowali własny **poradnik Black Friday i Cyber Monday na LEGO.pl**, tego samego dnia co nasza sekcja.
**Mamy?** — tak: `#listopad-bf` z regulaminami u źródła. Treści ich poradnika **nie czytałem** — nie wiem, czy mają te trzy pułapki w datach i progach.
**Zrobić:** — nic dzisiaj; w poniedziałkowym przebiegu porównać ich poradnik z naszą sekcją i sprawdzić, czy czegoś u nas nie brakuje (to jest ich mocny format — „megaporadniki" wracają przy każdej akcji).
**Kto:** — Code (dane, strona)

## 2026-11-25 08:15 · RADAR · Do zrobienia

**bricklink.com · 24.11** — **Serwis wrócił** po pięciu dniach. Centrum pomocy: „Our teams have completed the work needed to restore the site on 24th November 2026", a na pytanie o dane — **„No — ... no passwords, payment information, bank account information, national identification information, or other sensitive data were accessed"** (inaczej niż po przerwie 5–12.11). Wszystkie sklepy otwarto automatycznie, mogą przyjść zaległe maile, serwis ostrzega przed podszywaniem się.
**Mamy?** — tak: tekst przepisany (tytuł „BrickLink wrócił po pięciu dniach", blok aktualizacji z cytatami i trzema rzeczami ważnymi po powrocie), slug bez zmian.
**Zrobić:** — zrobione, a notki w `#bldp` **nie zdjąłem** — przepisałem ją na trwałą, zgodnie z wnioskiem z 20.11: sekcja mówi teraz o dwóch listopadowych przerwach (5–12.11 i 19–24.11) i o tym, że przy przedsprzedaży BLDP trzeba zakładać chwilową niedostępność kanału. Koniec cyklu „dopisz i skasuj" co tydzień.
**Kto:** — Code (dane, strona)

**bricklink.com · 24.11 (do sprawdzenia)** — Banner na stronie głównej zapowiada **powrót Designer Program**: „New opportunity to support fan designers from LEGO Ideas".
**Mamy?** — nie, i **treści nie znam**: strona newsa zwraca błąd bez logowania, więc nie wiem, czy chodzi o nową serię, nową formułę finansowania, czy o dokończenie serii 9.
**Zrobić:** — dopytać u źródła w kolejnym przebiegu (strona pomocy BLDP albo ogłoszenie w serwisach branżowych); jeśli to nowa seria, trafia do kalendarza i do planu tekstów na grudzień. Do tego czasu **nie piszemy o tym nic** — mamy tylko nagłówek bannera.
**Kto:** — Code (dane, strona)

**faniklockow.pl · 25.11 (luka w monitoringu)** — Dwa odczyty strony głównej (format `links`, raz z `onlyMainContent`, raz bez) zwróciły **pustą listę** przy statusie 200.
**Mamy?** — nie dotyczy: dzisiejszych publikacji tego serwisu **nie sprawdziłem**, nie zakładam, że ich nie było.
**Zrobić:** — w jutrzejszym przebiegu zacząć od tego serwisu i, jeśli znowu wróci pusto, czytać go z `markdown` albo z listy kategorii zamiast ze strony głównej.
**Kto:** — Code (dane, strona)

## 2026-11-24 08:15 · RADAR · Do zrobienia

**bricklink.com · 24.11** — **Wtorkowy termin powrotu został wycofany.** Poniedziałkowy komunikat: „We're not quite ready to confirm when access will be restored" — kolejna informacja dziś o 19:00 CET, o powrocie BrickLink powiadomi członków mailem. Przerwa trwa szósty dzień.
**Mamy?** — tak, poprawione dziś rano: tytuł i opis tekstu z 21.11 zmienione na „LEGO wycofało wtorkowy termin powrotu", na górze datowany blok aktualizacji z cytatem, adres (slug) **bez zmian**, żeby nie psuć linków; sekcja `#bldp` w kalendarzu przepisana.
**Zrobić:** — sprawdzić komunikat z 19:00 w jutrzejszym przebiegu. **Lekcja na przyszłość: nie wkładamy do tytułu daty, która zależy od cudzej decyzji** — ten jeden tekst wymagał poprawki dwa razy w trzy dni, a slug został z nieaktualnym terminem na zawsze.
**Kto:** — Code (dane, strona)

**faniklockow.pl · 23.11** — Opublikowali prezentownik progowy **„Klocki LEGO na prezent do 200 zł"** — najczęściej szukana kwota prezentowa, w szczycie sezonu.
**Mamy?** — częściowo: [/prezentowniki/wedlug-budzetu/](/prezentowniki/wedlug-budzetu/) ma progi „do 100 zł", „150–250 zł" i „do 600 zł", a osobny tekst to „LEGO za 200 zł dla 10-latka" — zawężony do wieku. Progu **200 zł bez zawężenia wiekowego** nie mamy.
**Zrobić:** — decyzja, czy robimy osobny prezentownik „do 200 zł" (i czy razem z otwartym punktem „do 50 zł" — 950 zestawów w tej cenie, 159 z hubami), czy rozbijamy istniejący próg „150–250 zł" na dwa. Do środy, bo potem ruch prezentowy zaczyna spadać.
**Kto:** — Marek (decyzja)
→ zamknięte 01.12.2026 (decyzja Marka 01.12, raport Kontrolera 30.11, decyzja 3: „trzecią olej") — prezentowników progowych nie robimy; dotychczasowy podział `/prezentowniki/wedlug-budzetu/` zostaje.

**fanklockow.pl · 23.11** — Opisali gratis 5011174 i poczwórne punkty — tę samą falę, którą my opublikowaliśmy **dzień wcześniej**.
**Mamy?** — tak i szerzej: sekcja `#listopad-pakiety` ma dwa warunki z regulaminu, których u nich nie ma (próg 310 zł liczony tylko z pięciu serii dziecięcych; zakaz rozdzielania i zwrotu pojedynczych zestawów z pakietu).
**Zrobić:** — nic.
**Kto:** — Code (dane, strona)

## 2026-11-24 05:15 · SCOUT · Do zrobienia

**W zestawie 76329 (maska Milesa Moralesa) trafiła się komuś przez pomyłkę czarna płytka 2×4 ze złotym nadrukiem „10th Anniversary" i głową z logo BrickHeadz — seria kończy w 2027 roku dziesięć lat, licząc od 41585 Batmana z 2017.**
**Mamy?** — częściowo: w `katalog.json` jest **195** zestawów BrickHeadz, w `sety.json` 27 (roczniki 2023–2026), ale w dziale Artykuły **nie ma o tej serii ani jednego tekstu**.
**Zrobić:** — napisać tekst historyczny o dziesięciu latach BrickHeadz (kategoria Historyczne), oparty na naszym katalogu: od 41585 z 2017 do fali 2026, co się zmieniło w cenie za element i w licencjach. Znalezisko z 76329 to tylko punkt zaczepienia — pochodzi z jednego wpisu na Reddicie, a serwis branżowy sam pisze, że nie wie, czy płytka trafi do zestawów 2027; tekst ma stać na rocznicy i katalogu, nie na tej płytce.
**Kto:** — Piotr (tekst)

## 2026-11-23 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-11-23.md` (PDF u Marka). Mail „Zadania bez właściciela — 23.11.2026" (id `01a2078e`): 48 pozycji — Piotr 5, Marek 13, Code 29, Cowork 1. Archiwum: 23 wpisy → `materialy/dziennik-archiwum-2026-11.md`. Kamienie: 1 = 2 z 3 (bez zmian), 2 = 2 sklepy, 3 = **8,1/dzień** (7 dni; okno 28 dni **8,2**, rekord), 4 = 903 (odczyt z 06.11, 17 dni). Boty 12 742 → 4 509; reguła z 02.11 trzeci tydzień bez wyjątku (0 kliknięć spoza PL ze strony głównej). Trzy decyzje z raportu dopisane jako ↻ przy pozycjach źródłowych: Smyk przez Firecrawl (Radar 17.11), kupon Allegro (Radar 19.11), 43018 Messi (Łowca 17.11). Pozycje poniżej są nowe.

**Panel GSC („Strony") bez odczytu od 06.11 — 17 dni; sitemapa hubów urosła w tym czasie z 1 929 do 2 444 adresów, a kamień 4 stoi na 903 z danych z 23.10.**
**Mamy?** — nie: ostatni odczyt `materialy/indeksacja/gsc-strony-2026-11-06.md`; API URL Inspection nie daje liczby zbiorczej.
**Zrobić:** — odczytać raport „Strony" w panelu GSC (ten sam prompt Coworka co 06.11, punkt C2 z audytu) i zapisać jak `gsc-strony-2026-11-06.md`; Kontroler wpisze liczbę do kamienia 4 w następny poniedziałek.
**Kto:** — Cowork (panel) albo Marek (panel)
↻ 2026-11-30 (Kontroler): nadal aktualne — 24 dni; sitemapa hubów 2 454, w `historia.json` 524 adresy ze stanem „zindeksowany" z API, ale to tylko adresy z kolejki, nie cały serwis.
↻ 2026-12-07 (Kontroler): nadal aktualne — 31 dni; sitemapa hubów 2 547; `historia.json` zna 596 zaindeksowanych adresów z kolejki (tydzień temu 524).
↻ 2026-12-14 (Kontroler): nadal aktualne — 38 dni; sitemapa hubów 2 584, kolejka zna 673 zaindeksowane adresy.
↻ 2026-12-21 (Kontroler): nadal aktualne — 45 dni; kolejka zna 724 zaindeksowane adresy (14.12: 673), sitemapa hubów 2 586.
↻ 2026-12-28 (Kontroler): nadal aktualne — 52 dni bez odczytu (dane panelu z 23.10); sitemapa hubów 2 593, kolejka zna 850 adresów, z czego 773 zaindeksowane wg API.

**Kontrola linków w przeglądarce 20.11 odpaliła się (Routine `trig_01NRYdRPRMVTYZTGDf5C8iH6`, 11:45, SUCCEEDED), ale w repo nie ma `materialy/kontrola-przegladarkowa/wyniki-2026-11-20.md` i w dzienniku nie ma wyniku — nie wiadomo, czy 20 linków z listy było żywych.**
**Mamy?** — nie: lista z 20.11 (`lista.md`, 4 × 5 sklepów, `4da8fe0`) jest, wyniku nie ma; 20.10 wynik wkleił Marek do sesji Kontrolera.
**Zrobić:** — wkleić wynik z rozmowy Coworka z 20.11 (albo napisać, że przebieg nie dał wyniku); Kontroler zapisze `wyniki-2026-11-20.md` i dopisze pozycje za martwe karty, jeśli były.
**Kto:** — Marek (przeglądarka)
↻ 2026-11-30 (Kontroler): nadal aktualne — wyniku dalej nie ma ani w repo, ani w dzienniku.
↻ 2026-12-07 (Kontroler): nadal aktualne — wyniku z 20.11 nie ma; następny przebieg Routine 20.12.
↻ 2026-12-14 (Kontroler): nadal aktualne — następny przebieg Routine 20.12 (sobota); lista z 20.11 jest, wyniku nie ma.
↻ 2026-12-21 (Kontroler): nadal aktualne i powtórzone — Routine odpalił też 20.12 11:45 (lista `9a50b6b` czekała od 06:50), a w repo znów nie ma `wyniki-2026-12-20.md`: drugi miesiąc z rzędu bez wyniku; do sprawdzenia w rozmowie Coworka, czy zadanie w ogóle czyta listę.
↻ 2026-12-28 (Kontroler): nadal aktualne — 20.12 też bez `wyniki-*.md` (pozycja Kontrolera 21.12); następny przebieg 20.01.

**80122 Pixiu i 80123 Noworoczny rejs: pole `opis` w `sety.json` podaje dla każdego dwie daty wejścia do sprzedaży („23 grudnia 2026" i „1 stycznia 2027") — `swiezosc-tekstow.mjs` liczy to jako sprzeczność (razem z 11381 są trzy), a `opis` idzie do JSON-LD huba.**
**Mamy?** — częściowo: najpewniej to wcześniejszy dostęp Insiders (23.12) i sprzedaż ogólna (1.01), czyli obie daty prawdziwe, ale skrypt tego nie rozróżnia i czytelnik JSON-LD też nie.
**Zrobić:** — w `opis` obu zestawów zostawić jedną datę dzienną (premiera 1 stycznia 2027), a wcześniejszy dostęp opisać bez daty w formacie dziennym; albo nauczyć `swiezosc-tekstow.mjs` frazy „wcześniejszy dostęp" — jedno z dwojga, żeby alarm nie wracał co tydzień.
**Kto:** — Code (dane)
↻ 2026-11-30 (Kontroler): nadal aktualne, drugi tydzień — `swiezosc-tekstow.mjs` 30.11 pokazuje te same dwie daty w obu `opis`.
↻ 2026-12-07 (Kontroler): nadal aktualne, trzeci tydzień — i doszły trzy nowe sprzeczności dat w kartach P07 (43332, 75467, 77259), osobna pozycja we wpisie KONTROLER 07.12.
↻ 2026-12-14 (Kontroler): czwarty tydzień — bez zmian; doszło 71054 (tekst: przedsprzedaż „11 grudnia 2026" wobec premiery 1.01.2027 — parser liczy datę przedsprzedaży jako datę wejścia do sprzedaży).
↻ 2026-12-21 (Kontroler): piąty tydzień — bez zmian.
↻ 2026-12-28 (Kontroler): nadal aktualne — 28.12 bez zmian.

**Zrzuty Empiku i x-komu weszły w piątek 20.11 (`2e7b3fe`, 08:54), nie w poniedziałek; dziś do 09:33 dzisiejszych nie ma — ceny Empiku w hubach mają 3 dni, w tygodniu Black Friday.**
**Mamy?** — częściowo: piątkowy zrzut jest świeży jak na zwykły tydzień (4 579 Empik, 656 x-kom), ale skill `klocki-zrzuty-tygodniowe` zakłada poniedziałek.
**Zrobić:** — nic, jeśli piątkowy rytm jest zamierzony na czas Black Weeks (wtedy jedno zdanie tu); jeśli nie — dzisiejszy zrzut jak zwykle.
**Kto:** — Marek (przeglądarka)
→ zamknięte 30.11.2026 (Kontroler): zrzut wszedł we wtorek 25.11 (`3ca4206`, 4 813 Empik / 628 x-kom, −46 martwych Empiku); rytm nieregularny, dane świeże — nie drążę.

## 2026-11-23 08:20 · RADAR · Do zrobienia

**lego.com/pl-pl · 23.11** — Dzień po weekendzie LEGO otworzyło **falę do 26.11**: gratis **5011174** (wycena 45,99 zł) przy zakupach **od 310 zł** liczonych tylko z serii NINJAGO, Creator 3 w 1, City, Friends i Classic, oraz **dziesięć pakietów** (−20% za parę albo drugi zestaw −25%). Do listy 4× punktów doszly 11386, 72537 i 43024.
**Mamy?** — tak, od dziś: nowa sekcja `#listopad-pakiety` z tabelą dziesięciu par i warunkami z regulaminu; weekend Insiders przestawiony na zamknięty (okno skończyło się 22.11 o 23:59, co potwierdziło zniknięcie jego regulaminów).
**Zrobić:** — zrobione. Uwaga redakcyjna: pakiet sprzedaje się w całości — regulamin zabrania rozdzielania i zwrotu pojedynczych zestawów, więc jeśli drugiego zestawu ktoś nie chce, to nie rabat, tylko dopłata. Tak to opisaliśmy.
**Kto:** — Code (dane, strona)

**lego.com/pl-pl · 23.11 (luka w danych)** — Upominek **5011174 Świąteczny zestaw artystyczny** nie istnieje w `src/data/sety.json`, więc kalendarz wymienia go bez linku do huba (wszystkie 24 pozostałe numery z dzisiejszej fali sprawdziłem — są).
**Mamy?** — nie.
**Zrobić:** — dopisać kartę 5011174 do `sety.json` na wzór 40914/40918 (`cena_katalogowa: null` + `bez_rrp` z progiem 310 zł i oknem 23–26.11); liczby elementów i wieku nie zgadywać — wziąć z karty produktu LEGO.com.
**Kto:** — Code (dane, strona)

**lego.com/pl-pl · 23.11 (temat na krótką formę)** — Próg 310 zł z pięciu serii dziecięcych to **najniższy próg upominkowy od polybagów z 9–15.11** i pierwsza w tym sezonie akcja LEGO.com wycelowana w zakupy prezentowe dla dzieci, a nie w zestawy 18+.
**Mamy?** — częściowo: jest w kalendarzu, nie ma krótkiej formy, która by to niosła.
**Zrobić:** — krótka forma dealowa „Gratis od 310 zł na prezenty dla dzieci — tylko do 26 listopada" z progiem, listą pięciu serii i zastrzeżeniem o Insiders; okno zamyka się w środę, więc tekst ma sens do wtorku.
**Kto:** — Piotr (tekst)
→ zamknięte 30.11.2026 (Kontroler): tekst Piotra 0058 „Świąteczny zestaw artystyczny 5011174 gratis na LEGO.pl od 310 zł" opublikowany 24.11.

**bricklink.com · 23.11** — Dziś po **19:00 CET** BrickLink ma podać komunikat o planowanym powrocie we wtorek 24.11.
**Mamy?** — tak: tekst z 21.11 i sekcja `#bldp` mówią „wtorek, warunkowo".
**Zrobić:** — sprawdzić komunikat w jutrzejszym przebiegu i zaktualizować oba miejsca: albo wtorek się potwierdził, albo termin się przesunął (to będzie trzecia zmiana terminu w tej awarii).
**Kto:** — Code (dane, strona)

## 2026-11-22 08:15 · RADAR · Do zrobienia

**bricklink.com · 22.11** — BrickLink ma **pierwszy termin powrotu**: „aiming to bring BrickLink back online on **Tuesday, November 24, 2026**", z zastrzeżeniem, że zależy to od przebiegu dochodzenia; kolejny komunikat zapowiedziany „by 10:00 AM PST / 7:00 PM CET on **Monday**". fanklockow.pl dał w tytule „wyłączony **do poniedziałku**" — poniedziałek to data komunikatu, nie powrotu.
**Mamy?** — tak i lepiej niż oni: tekst Piotra z 21.11 ma w tytule wtorek 24.11. Kalendarz miał jeszcze cytat z 20.11 bez terminu — poprawiony dziś, z linkiem do tego tekstu.
**Zrobić:** — zrobione. W poniedziałek po 19:00 sprawdzić komunikat: albo potwierdzi wtorek, albo przesunie — i wtedy aktualizujemy tytułowy termin w tekście i w `#bldp`.
**Kto:** — Code (dane, strona)

**lego.com/pl-pl · 22.11** — Dwa miejsca w naszym tekście o Weekendzie Insiders rozjeżdżały się z regulaminem: progi gratisów opisane jako „**ponad** 705/1070 zł" (regulamin mówi „**co najmniej**" — ta sama pułapka, którą opisaliśmy 15.11 przy 40906) oraz zdanie, że przy zamówieniu powyżej 1070 zł do koszyka trafiają **oba** upominki.
**Mamy?** — tak, poprawione: progi na „co najmniej"; zdanie o dwóch gratisach zmienione na informację, że piszą tak serwisy branżowe, a **regulaminy LEGO tego nie potwierdzają** — każdy upominek ma własny regulamin, próg i zastrzeżenie „jeden na gospodarstwo domowe".
**Zrobić:** — zrobione dziś rano, bo okno gratisów i kodu INSIDERS10 zamyka się **dziś o 23:59**. Zasada na przyszłość: próg GWP przepisujemy z regulaminu, nigdy z kafla ani z relacji innego serwisu.
**Kto:** — Code (dane, strona)

## 2026-11-21 08:20 · RADAR · Do zrobienia

**lego.com/pl-pl · 21.11** — Weekend Insiders wystartował i jest **większy niż zapowiedź**: karta promocji ma od dziś **pięć regulaminów** — gratis 40914 od 1070 zł, gratis 40918 od 705 zł, kod **INSIDERS10** (−10% od 420 zł), podwójne punkty 21–22.11 oraz ceny Insiders i **poczwórne punkty aż do 26.11**.
**Mamy?** — tak, od dziś: nowa sekcja `#listopad-insiders` w kalendarzu z tabelą pięciu akcji; okna 40906 i 40898 przestawione na zamknięte (skończyły się 20.11).
**Zrobić:** — zrobione. Lekcja powtarza się drugi raz w tym miesiącu: **wczorajszy pusty odczyt nie był dowodem, że akcji nie ma** — regulaminy pojawiły się dopiero pierwszego dnia okna. Nie wnioskujemy z pustego odczytu.
**Kto:** — Code (dane, strona)
→ zamknięte 30.11.2026 (Kontroler): okno kodu INSIDERS10 zamknęło się 22.11 23:59, krótkiej formy nie było; poczwórne punkty opisał tekst 0061 Piotra (26.11). Nieaktualne.

**faniklockow.pl · 20.11** — Tabela dziesięciu zestawów z rabatem −20% na Weekend Insiders — **z przecieków**, co autor pisze wprost („100% pewność będziemy mieli po północy"). Regulamin LEGO.pl żadnej listy ani wysokości rabatu nie podaje.
**Mamy?** — częściowo: mamy to, czego u nich nie ma — **kod INSIDERS10** (−10% od 420 zł, jedno użycie, tylko dla zapisujących się do Insiders 21–22.11, z imienną listą wykluczeń). Nie mamy krótkiej formy, która by to niosła — tylko sekcję w kalendarzu.
**Zrobić:** — krótka forma dealowa „Weekend Insiders: kod −10% dla nowych w programie, dwa gratisy i poczwórne punkty do środy" — jedyny element weekendu, który jest realnym rabatem, a nie punktami; okno zamyka się **w niedzielę 23:59**, więc tekst ma sens tylko dziś albo jutro.
**Kto:** — Piotr (tekst)

**promoklocki.pl · 21.11** — W katalogu konkurenta stoi już pełna fala Botanicals rocznika 2027 (11532–11537 plus 11515, 11516, 11519, 11522); paginacja 227 → 229. Zmian strukturalnych brak.
**Mamy?** — częściowo: wszystkie te numery **są w `sety.json`**, ale żadnego z nich nie ma na stronie `/zapowiedzi-lego-2027/` — sprawdzone grepem, zero trafień.
**Zrobić:** — uzupełnić `/zapowiedzi-lego-2027/` o Botanicals (10 pozycji); to ten sam punkt, który wisi od 07.11 razem z Seasonal (3), 42254, 11227 i 71888.
**Kto:** — Code (dane, strona)

## 2026-11-21 05:20 · SCOUT · Do zrobienia

**W opublikowanym tekście `/artykuly/weekend-lego-insiders-i-black-friday-2026-na-lego-pl-terminy-godzilla/` stoi zdanie „oraz zestaw 40918, którego nazwy jeszcze nie znamy" — a nazwę i dane tego zestawu mamy u siebie od 17 listopada.**
**Mamy?** — tak: `40918` jest w `sety.json` jako **Zimowa kula śnieżna**, 231 elementów, 10+, z polem `bez_rrp` i oknem 21–29.11.2026 z karty Bricksetu; ma hub `/zestaw/40918/`.
**Zrobić:** — w tym pliku (`src/pages/artykuly/weekend-lego-insiders-i-black-friday-2026-na-lego-pl-terminy-godzilla.md`, sekcja „Nieoficjalnie: jakie gratisy i podwójne punkty") zamienić „oraz zestaw 40918, którego nazwy jeszcze nie znamy" na „oraz 40918 Zimowa kula śnieżna (231 elementów, 10+)" z linkiem do `/zestaw/40918/`; tekst ma `wazne_do: 2026-11-30`, więc poprawka ma sens tylko w tym tygodniu.
**Kto:** — Code (dane, strona)

## 2026-11-20 08:25 · RADAR · Do zrobienia

**BrickLink · 19.11** — **Serwis wyłączony po raz drugi w dwa tygodnie.** Wrócił 12.11 po sześciu dniach, 19.11 zniknął ponownie. Strona serwisowa sprawdzona dziś: „BrickLink will remain unavailable while we investigate **unusual activity**… particularly coming so soon after our recent outage", z zapowiedzią informacji „by 10:00 AM PST / 7:00 PM CET on Friday, November 20".
**Mamy?** — notkę z sekcji `#bldp` zdjąłem 13.11, gdy serwis wrócił; od wczoraj kalendarz znowu odsyłał czytelnika na martwy adres.
**Zrobić:** — zrobione: notka wróciła, tym razem z informacją, że to **druga** przerwa i że serwis obiecuje aktualizację dziś wieczorem. Kryterium bez zmian: brak terminu powrotu plus incydent bezpieczeństwa. Przy kolejnym powrocie zdjąć — ale jeśli to się powtórzy trzeci raz, lepiej **przepisać zdanie w `#bldp` na trwałe** („kanał bywa niedostępny") niż dopisywać i zdejmować notkę co tydzień.
**Kto:** — Code (dane, strona)

**lego.com/pl-pl · 20.11** — Zadanie z 18.11 wykonane, wynik **negatywny**: karta promocji nie wymienia dziś **żadnej** akcji zaczynającej się 21.11; w odczycie został tylko regulamin 40898, który kończy się **dzisiaj**.
**Mamy?** — tak i zgodnie ze źródłem: kalendarz mówi, że konkretów promocji weekendowych LEGO jeszcze nie podało.
**Zrobić:** — sprawdzić **jutro rano**, pierwszego dnia weekendu. Uwaga metodologiczna: dzisiejszy odczyt zwrócił **jeden** regulamin zamiast dwóch (40906 nie wyszło, choć wczoraj było), więc zgodnie z lekcją z 15.11 to **brak potwierdzenia, nie dowód nieobecności**.
**Kto:** — Code (dane, strona)

## 2026-11-19 08:30 · RADAR · Do zrobienia

**faniklockow.pl · 18.11** — Podali Media Expert **550 zł** za 72306 PlayStation jako „historycznie najniższą cenę". **Potwierdzone u źródła:** karta ME pokazuje **549,99 zł**, „Taniej o 17,91 zł", „Cena bezpośrednio przed obniżką 567,90 zł" — czyli poniżej naszego rekordu 567,90 z 14.11.
**Mamy?** — nie, i luka jest większa od jednej ceny: w `oferty_feed.json` nie mamy dla 72306 **żadnej** oferty Media Expertu (tylko allegro 619,10, ceneo 619,99, lego 689,99), a w całej historii cen tego zestawu są **dwa** wpisy ME. Karta ME podaje powód: „**Przedsprzedaż. Planowana data premiery 01.12.2026r.**".
**Zrobić:** — sprawdzić w źródle ME Łowcy, czy pomijamy oferty **przedsprzedażowe** (availability ≠ dostępny), i jeśli tak — wpuścić je z własną etykietą. W listopadzie i grudniu to właśnie przedsprzedaż bywa najtańsza, a dziś jest dla nas niewidoczna.
**Kto:** — Code (dane, strona)

**faniklockow.pl · 18.11** — Ogłosili start Black Weeka na Allegro i dali zestawienie przykładów (10316 za 1689 zł, −21%).
**Mamy?** — częściowo: adres `allegro.pl/kampania/black-weeks` prowadzi do strefy okazji **„Black Weeks 2026 na Allegro"** (sprawdzone 19.11), ale **dat tam nie ma** — strona renderuje się JS-em i w metadanych nie ma żadnego terminu.
**Zrobić:** — zrobione tyle, na ile pozwala źródło: sekcja Allegro w kalendarzu zostaje „przewidywana", ale mówi teraz, że kampania ma własną stronę i że serwisy pisały 18.11 o starcie. Daty wpiszemy, gdy Allegro je poda.
**Kto:** — Code (dane, strona)

**dane · 19.11** — Dwie pozostałe „Okazje Cenowe" z Allegro (10316 za 1689, 76300 za 1034,55) są **niższe od naszych odczytów z 18.11** (1948,40 i 1199,97), a 76300 nie ma u nas żadnego rekordu w `ceny_baza`.
**Mamy?** — nie sprawdzone u źródła i tak to zapisuję: Allegro czytamy z feedu, nie z kart ofert, a ich ceny mogą pochodzić z innej oferty tego samego zestawu albo z rabatu naliczanego w koszyku (Smart, kupon kampanijny), czego feed nie widzi.
**Zrobić:** — w trakcie Black Weeka warto raz sprawdzić na żywej ofercie, czy różnica bierze się z kuponu kampanijnego: jeśli tak, nasze tabele będą przez cały tydzień pokazywać ceny **wyższe** niż to, co widzi kupujący na Allegro, i trzeba to opisać w tekście o Black Weeks.
**Kto:** — Marek (decyzja)
↻ 2026-11-23 (Kontroler): nadal aktualne — **decyzja 2 w raporcie 23.11**: jedna oferta (10316, link z huba) w koszyku Allegro; jeśli cena spada do ~1 689 zł, Code dopisze przy Allegro w tabelach zastrzeżenie „cena bez kuponu Black Weeks" na 24–30.11.
→ zamknięte 30.11.2026 (Kontroler): okno Black Weeks Allegro minęło 30.11, sprawdzenia na żywej ofercie nie było — nieaktualne. Wniosek na następną kampanię zostaje w `materialy/kontroler-2026-11-30.md`: ceny Allegro czytamy z feedu, kupon koszykowy jest dla nas niewidoczny.

## 2026-11-18 08:25 · RADAR · Do zrobienia

**lego.com/pl-pl/insiders · 18.11** — **Weekend Insiders ma potwierdzone daty: 21.11 i 22.11.** Strona programu podaje dosłownie „Już wkrótce — ważny weekend dla uczestników programu: 21.11 i 22.11" oraz „weekend pełny wyjątkowych promocji i ofert, takich jak **podwójne punkty lojalnościowe**". Trop przyszedł z tekstu faniklockow, ale data jest sprawdzona u źródła.
**Mamy?** — mieliśmy **prognozę od sierpnia**: „ok. 21–26.11, przewidywane". To najważniejsza pozycja listopada i do dziś stała jako wzorzec z poprzednich lat.
**Zrobić:** — zrobione: pozycja w „Co trwa teraz" rozbita (Weekend Insiders 21–22.11 **potwierdzone**, Black Friday 27.11 i Cyber Monday 30.11 osobno jako prognoza), wiersz tabeli listopadowej ma 21–22.11 z adnotacją o źródle, plus dwa akapity z rachunkiem: **oba upominki (40906, 40898) kończą się 20.11, czyli dzień przed weekendem**, więc gratisu z podwójnymi punktami nie da się połączyć, a same punkty to nie rabat przy Black Friday pięć dni później.
**Kto:** — Code (dane, strona)

**lego.com/pl-pl · 18.11** — Karta promocji z regulaminami wymienia dziś **tylko 40898 i 40906, oba do 20.11** — żadnej akcji na 21.11 jeszcze tam nie ma, choć faniklockow piszą o „potwierdzonych promocjach na Weekend Insiders".
**Mamy?** — tak i zgodnie ze źródłem: w kalendarzu stoi, że konkretów promocji LEGO jeszcze nie podaje.
**Zrobić:** — sprawdzić sekcję regulaminów **20 i 21.11** i dopisać akcje weekendowe, gdy się tam pojawią. Reguła po wpadce z 30762 jest symetryczna: źródłem jest regulamin LEGO, więc nie wpisujemy czegoś, czego tam nie ma, tak samo jak nie odrzucamy czegoś, co tam jest.
**Kto:** — Code (dane, strona)

## 2026-11-18 05:20 · SCOUT · Do zrobienia

**StoneWars opublikował 17.11 cztery materiały z pierwszymi zdjęciami styczniowej fali 2027: City (20 numerów), Disney (6), Ninjago (7) i dwa dodatkowe Star Wars — razem 35 numerów, z czego 26 nie było u nas w ogóle.**
**Mamy?** — częściowo: wszystkie 35 stoi od dziś w `src/data/przecieki.json` i na `/przecieki/` (26 nowych wpisów, 9 październikowych podniesionych z „niskiej" na „średnią"). Strona `/zapowiedzi-lego-2027/` nie wymienia **ani jednego** numeru 60xxx ani 433xx — `grep "60[0-9][0-9][0-9]\|433[0-9][0-9]" src/pages/zapowiedzi-lego-2027.md` daje dziś 0 trafień.
**Zrobić:** — dopisać do `src/pages/zapowiedzi-lego-2027.md` sekcje City i Disney na styczeń 2027 na podstawie `przecieki.json` (numery, elementy, cena niemiecka, wiek), z plakietką pewności przy każdym numerze; dane są gotowe, nie trzeba nic pobierać.
**Kto:** — Code (dane, strona)
↻ 2026-11-29 (Scout): nadal aktualne — doszły trzy potwierdzone numery, których ta strona też nie ma (`grep -c "42717\|77084\|77088"` daje dziś 0): **42717 Rodzinny domek dla lalek** (212 elementów, 39,99 euro, 5+) domyka styczniową czwórkę Friends, przy której strona wymienia tylko 42709, 42718 i 42719, a **77084 P-1000** (1103 elementy, 89,99 euro) i **77088 Guaco's Tacos** (193 elementy, 19,99 euro) to cała styczniowa fala Fortnite, której na stronie nie ma wcale. Wszystkie trzy są od dziś w `sety.json` z hubami, a oba Fortnite mają już tekst Piotra z 27.11.
↻ 2026-11-26 (Scout): nadal aktualne, a doszła pilniejsza rzecz na tej samej stronie — **sekcja „Harry Potter: restart serii? (76483, 76479)” jest już nieprawdziwa**. LEGO przedstawiło 25.11 cztery zestawy serialowej fali (76481 Privet Drive, 76482 Pokój wspólny Gryffindoru, 76487 Ekspres Hogwart i peron 9¾, 40992 BrickHeadz) — wszystkie cztery stoją od dziś w `sety.json`, a strona wciąż pisze „Grupa LEGO niczego nie potwierdziła” i „to interpretacja, nie fakt”. Do poprawienia: znak zapytania w nagłówku, oba zdania o braku potwierdzenia, tabela w sekcji podsumowującej (wiersze 53–54 mają tylko dwa przecieki) i orientacyjne ceny 76483/76479, które skorygowałem dziś w `przecieki.json` z ~480 i ~65 zł na ~420 i ~60 zł (źródło podaje teraz 99,99 i 14,99 euro, nie USD). Same 76483 i 76479 zostają przeciekiem — nie było ich w prezentacji.
↻ 2026-12-01 (Scout): nadal aktualne — 1 grudnia LEGO zapowiedziało kolejne **pięć** zestawów na marzec 2027, wszystkie od dziś w `sety.json` i żadnego nie ma na tej stronie: 43058 Ferrari SF-26 i 43059 Cadillac MAC-26 (Editions, po 89,99 euro), 71887 Mech demona Oni (Ninjago, 1326 elementów, 129,99 euro), 42249 Monster Jam Grave Digger i 42250 Motocykl BMW M1000 RR (Technic). Marzec 2027 ma już na stronie sekcję Speed Champions — te pięć pozycji pasuje obok niej.
↻ 2026-12-05 (Scout): nadal aktualne i luka rośnie szybciej niż wcześniej — od 1 grudnia weszło do `sety.json` **47 potwierdzonych zestawów** styczniowej fali 2027 (Cutelings 34101–34106 i 77280, Ninjago 71876–71889 i 30748, City 60513–60541 i 30744, Minecraft 21599–21606 i 30757, Star Wars 75463, 75464, 75476 i 30749), a strona ma `zaktualizowano: 2026-12-01` i nie wymienia **żadnego** z nich: `grep -c` dla numerów Minecrafta i Star Wars daje dziś 0, tak samo dla próbki 71876, 71883, 60528, 60535, 34101, 77280. Dane są komplet w `sety.json`, więc stronę da się przepisać bez pobierania czegokolwiek.

## 2026-11-16 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-11-16.md`. Mail „Zadania bez właściciela — 16.11.2026" (37 pozycji) wysłany, id `01a1e384`. Kamień 1: Performers zatwierdził trzy wrześniowe konwersje (13,06 zł) — dwie sieci z trzech.

**Dane wt (wt 05:30, `trig_011BMbbJSYKiauzGNXUk576y`) mają w harmonogramie z konta `10.11 05:35 SUCCEEDED`, ale w repo nie ma commita „LEGO.pl + Ceneo + Smyk … 10.11" (03.11 był) ani wpisu w dzienniku — drugi runner w dwa tygodnie z pustym SUCCEEDED (Wycofania 09.11).**
**Mamy?** — nie: ceny LEGO.pl i Smyka z wtorku nie weszły (Smyk uratował ręczny `smyk-odswiez.mjs` Radaru 12.11), katalog LEGO.pl ma ostatnią aktualizację z 03.11.
**Zrobić:** — otworzyć sesję Dane wt na koncie i sprawdzić, co zrobiła 10.11; przy drugim takim przypadku szukać wspólnej przyczyny (klasyfikator „Code from External" jak Zdjęcia → R2 04.11?) — jeśli odmowa, prompt wymaga tej samej poprawki co Zdjęcia.
**Kto:** — Marek (panel)
→ zamknięte 23.11.2026 (Kontroler): przebieg 17.11 zostawił commit `cff338a` i wpis DANE WT — runner działa; co stało się 10.11, zostaje niewyjaśnione, jak 09.11 u Wycofań. Dwa pojedyncze puste przebiegi bez powtórki nie są pozycją.

**Radar zostawia pozycje „Do zrobienia" z `Zrobić: zrobione w tym przebiegu` bez linii „→ zamknięte" — 17 takich pozycji w dzienniku (04.11–16.11), parser Kontrolera liczył je jako otwarte, archiwum trzyma je w `DZIENNIK.md` bez końca.**
**Mamy?** — częściowo: Kontroler od 16.11 pomija pozycje z `Zrobić` zaczynającym się od „zrobione"; archiwum dziennika nie.
**Zrobić:** — w prompcie Radaru (panel zadania) dopisać regułę: gdy coś zrobiono w tym samym przebiegu, pod pozycją ma stanąć linia „→ zamknięte <data>: zrobione w przebiegu" — ta konwencja, którą czytają archiwum i Kontroler.
**Kto:** — Marek (panel)
↻ 23.11 (Kontroler): nadal aktualne — dziś 25 pozycji „zrobione w tym przebiegu" bez linii zamknięcia (tydzień temu 17); parser Kontrolera je pomija, archiwum nie.
↻ 2026-11-30 (Kontroler): nadal aktualne — 35 takich pozycji w dzienniku (23.11: 25), prompt Radaru bez zmiany.
↻ 2026-12-07 (Kontroler): nadal aktualne — 38 takich pozycji (23.11: 25, 30.11: 33).
↻ 2026-12-14 (Kontroler): nadal aktualne — 44 takie pozycje (30.11: 33, 07.12: 38).
↻ 2026-12-21 (Kontroler): nadal aktualne — 46 takich pozycji (14.12: 44).

Poza listą dla ludzi: `/serie/marvel/` wypadł z indeksu (09.11 zindeksowany, 16.11 „zeskanowana, niezindeksowana", crawl 01.11) — kolejka go zgłosi, sprawdzę 23.11; `/zestaw/10280/` 66 dni bez crawla; reguła referera z 02.11 drugi tydzień bez wyjątku (0 kliknięć spoza PL ze strony głównej przy 12 742 botach); zrzuty Empiku i x-komu weszły przed Kontrolerem (09:24).

## 2026-11-16 09:05 · RADAR · Do zrobienia

**zrzut Empiku · 16.11** — Zrzut wszedł (commit 8d59719, 4575 cen): **880 zmian cen**, 30 ofert zdjętych jako niedostępne, **103 zestawy, w których Empik jest teraz najtańszym sklepem**, 2 nowe rekordy cenowe z Empiku (76786 Morticia's Cottage 348,99 → 332,99 i 40887).
**Mamy?** — tak, dane są świeże. **Ich okazja się nie potwierdziła:** faniklockow podali 76321 za 206 zł w Empiku, a dzisiejszy odczyt daje **227,73 zł** — powyżej ceny katalogowej (209,99) i drożej niż u nich. To piąty raz w trzy tygodnie, gdy ich post dealowy nie broni się przy sprawdzeniu (po 21333 u Smyka, 77076 za 89 zł, 76329 i „debiucie" 11390).
**Zrobić:** — nic; dane po zrzucie są aktualne, a pozycję o drugim odczycie Empiku w tygodniu można zamknąć — różnica nie wynikała z naszego opóźnienia, tylko z ich błędnej ceny.
**Kto:** — Code (dane, strona)

**dane · 16.11** — **40887 SMART Play: Ditto jako Squirtle** ma u nas cenę katalogową **81,99 zł**, a rynek stoi na **299 zł (Empik)** i 349 zł (Allegro) — czyli 3,6 raza wyżej niż „katalog".
**Mamy?** — błąd jest po naszej stronie i został sprawdzony u źródła: karta Empiku to **pojedynczy zestaw 40887, 185 elementów, 299,00 zł** (nie pakiet), a w `rrp_potwierdzone.json` tego numeru nie ma, więc 81,99 pochodzi z niepewnego źródła. Na lego.com nie mamy dla niego adresu, więc właściwej ceny katalogowej **nie znam** i jej nie zgaduję.
**Zrobić:** — ustalić RRP u źródła (karta lego.com albo Brickset) i wpisać do `rrp_potwierdzone.json`; do tego czasu hub tego zestawu pokazuje nonsensowną „cenę powyżej katalogu".
**Kto:** — Code (dane, strona)

**kontrola · 16.11** — `scripts/kontrola-rrp.mjs` ma test rynkowy **tylko w jedną stronę**: „rynek < 50% ceny katalogowej" (dziś 12 setów). Odwrotnego przypadku — rynek **wielokrotnie wyższy** od katalogu, czyli zaniżonego RRP — nie łapie nic.
**Mamy?** — nie: 40887 przeszedł przez wszystkie kontrole i wyszedł dopiero z ręcznego porównania rekordów po zrzucie.
**Zrobić:** — dopisać do `kontrola-rrp.mjs` drugi próg (np. rynek > 200% ceny katalogowej przy co najmniej dwóch sklepach) i policzyć, ile takich wpisów już mamy — zaniżone RRP psuje rabat tak samo jak zawyżone, tylko w drugą stronę.
**Kto:** — Code (dane, strona)

## 2026-11-16 08:20 · RADAR · Do zrobienia

**kalendarz · 16.11** — Okno polybagów 30720 i 30762 (9–15.11, próg 165 zł z właściwej kolekcji) zamknęło się wczoraj; 40906 i 40898 trwają do 20.11.
**Mamy?** — tak: `/artykuly/kalendarz-promocji-lego/`.
**Zrobić:** — zrobione w tym przebiegu: pozycja w „Co trwa teraz" ma plakietkę „zamknięte", akapit przepisany w czasie przeszłym z dopiskiem, że kolejnego tak niskiego progu spodziewamy się dopiero przy Weekendzie Insiders.
**Kto:** — Code (dane, strona)

**faniklockow.pl · 15.11** — **Drugi** serwis dostał od LEGO.pl pulę kodów na gratis **30708** — ten sam zestaw i to samo okno 16–20.11, które fanklockow ogłosili 05.11.
**Mamy?** — nie: to nie jest przywilej jednego serwisu, tylko sposób, w jaki LEGO.pl pracuje z polskimi partnerami contentowymi, a my takiej puli nie dostajemy mimo konta afiliacyjnego.
**Zrobić:** — **ROZSTRZYGNIĘTE 16.11 przez Marka: nie staramy się o kody, jesteśmy za mali.** Pozycja z 06.11 zamknięta, reguła dopisana do „Ustaleń trwałych"; takie akcje konkurencji odnotowujemy dalej w bazie jako sygnał, kiedy LEGO.pl szykuje okno gratisowe, ale do kalendarza nie wchodzą.
**Kto:** — Marek (decyzja) — zamknięte

**faniklockow.pl · 15.11** — Podają Empik **206 zł** dla 76321 (tegoroczny EOL, wyprzedany na lego.com).
**Mamy?** — nie i to znowu **nasza stara cena**: Empik stoi u nas na 238,81 z odczytu 13.11, a najtańsza realna oferta to Allegro 243,90, czyli **powyżej** ceny katalogowej. Nie sprawdziłem u źródła — Empik blokuje ruch serwerowy.
**Zrobić:** — to ta sama klasa problemu co Smyk 12.11 (sklep z tygodniowym odczytem robi obniżkę w środku tygodnia), ale Empiku nie odświeżymy skryptem z sesji. Rozstrzygnie dzisiejszy poniedziałkowy zrzut; jeśli potwierdzi 206 zł, warto przy decyzji o drugim odczycie Smyka rozważyć też drugi zrzut Empiku w tygodniu.
**Kto:** — Marek (decyzja)
→ zamknięte 23.11.2026 (Kontroler, za Radarem 16.11 09:05): zrzut Empiku 16.11 dał 227,73 zł — cena konkurencji była błędna, nie nasze opóźnienie; drugi odczyt Empiku w tygodniu nie jest potrzebny.

## 2026-11-15 08:25 · RADAR · Do zrobienia

**lego.com/pl-pl · 15.11** — Pełna lista regulaminów na karcie promocji wymienia **cztery** upominki, nie trzy: do 40898 (1–20.11) i 40906 dochodzą **30720** (9–15.11, Disney od 165 zł) i **30762 Batman z retro gry wideo** (9–15.11, „Wartość zakupionych artykułów z kolekcji DC lub Batman™ musi wynosić co najmniej 165 zł"). Przy okazji **40906 zostało wydłużone z 15 na 20 listopada**.
**Mamy?** — mieliśmy to **błędnie od 9 do 14 listopada**: w kalendarzu stało zdanie, że 30762 „nie potwierdzamy". Nie LEGO go nie potwierdzało — ja go nie znalazłem. Serwisy branżowe miały rację.
**Zrobić:** — zrobione w tym przebiegu: tabela ma cztery wiersze z właściwymi oknami i kanałami, nagłówek „cztery gratisy, 9–20.11", rozbite pozycje w „Co trwa teraz" (40906 do 20.11; dwa polybagi z dopiskiem „dziś ostatni dzień"), akapit o różnicy kanałów i **jawne sprostowanie** z cytatem z regulaminu. **Reguła, której zabrakło:** kafelki promocji i blok upominków na karcie produktu **nie są kompletną listą** — jedyną kompletną jest sekcja regulaminów na dole karty promocji i tę czytamy całą, nie po jednym upominku.
**Kto:** — Code (dane, strona)

**faniklockow.pl · 14.11** — Piszą, że Media Expert dodaje **43018 Lionel Messi** (kat. 779,99 zł) jako gratis do zakupów od **2000 zł** — to powtórka akcji z 7 października, ale próg jest niższy (wtedy 2500 zł).
**Mamy?** — ceny tak i są świeże: ich przykłady zgadzają się z naszym odczytem z 14.11 co do groszy (11383 334 / 333,99; 42224 380 / 379,99; 71859 287 / 286,98; 75409 1068 / 1068). Samego gratisu **nie sprawdziłem** — karta ME renderuje się AJAX-em i serwerowe zapytanie nie zwraca treści promocji.
**Zrobić:** — potwierdzić ten próg inną drogą (strona akcji ME albo koszyk) i wtedy dopisać do kalendarza przy sekcji o sklepach zewnętrznych; do tego czasu **nie** wpisujemy. Warto użyć w tekście realnej wyceny: ME sprzedaje samo 43018 za 550,51 zł, czyli o ponad 200 zł mniej, niż wynosi cena katalogowa, którą podają.
**Kto:** — Code (dane, strona)

## 2026-11-13 09:20 · ŁOWCA · Do zrobienia

**Piątkowy krok Smyka w feedy-lego.py ściął oferty Smyka z 569 do 203 (−64%); straż historii cen uznała to za awarię feedu, Łowca przywrócił wczorajsze oferty z origin (push ba2b640)**
**Mamy?** — częściowo: oferty Smyka w danych są kompletne (572), ale źródłowy zrzut/krok smyk w `scripts/feedy-lego.py` zwrócił tylko 203 pozycje
**Zrobić:** — sprawdzić krok `smyk` w `scripts/feedy-lego.py` (źródło zrzutu i parser): czy 13.11 Smyk faktycznie wyciął 2/3 asortymentu LEGO, czy padł parser; jeśli cięcie jest realne, zdjąć przywrócone oferty następnym przebiegiem
**Kto:** — Code (dane, skrypt)

↻ 2026-11-20: nadal aktualne — piątkowy krok Smyka znowu uciął oferty (572→246, zero z datą 20.11; „Dane wt" potwierdziły blokadę bota). Oferty przywrócone z origin/main, Smyk z powrotem na 572.

↻ 2026-12-04: krok Smyka dziś zadziałał (470 ofert, wszystkie ze świeżą datą) — blokada bota puściła; bramka w feedy-lego.py nadal warta wdrożenia na wypadek nawrotu (trzy incydenty: 13, 20, 27.11).

## 2026-11-13 08:20 · RADAR · Do zrobienia

**BrickLink · 12.11** — Serwis wrócił po sześciu dniach: `bricklink.com` nie przekierowuje już na `maintenance.bricklink.com`, tylko serwuje normalną stronę główną z katalogiem (21 920 zestawów, 97 246 części) i opiniami sprzedających sprzed minut.
**Mamy?** — mieliśmy notkę o awarii w sekcji `#bldp`, dopisaną wczoraj.
**Zrobić:** — zrobione: notka **usunięta**, zgodnie z wczorajszym zapisem („przy powrocie serwisu notkę usunąć"). Awaria trwała 6–12 listopada.
**Kto:** — Code (dane, strona)

**BrickLink · 13.11** — Na stronie głównej wisi baner „The return of the Designer Program: New opportunity to support fan designers from LEGO® Ideas".
**Mamy?** — **nie sprawdzone**: link do ogłoszenia (`newsview.page?msgid=1239834`) zwraca „Resource Not Found", najpewniej wymaga zalogowania. Nie zgaduję, co tam jest.
**Zrobić:** — przy następnej okazji sprawdzić, czy to zapowiedź kolejnej serii BLDP; do kalendarza wchodzi **dopiero z datami**, tak jak seria 9 (sekcja `#bldp`).
**Kto:** — Code (dane, strona)

## 2026-11-12 08:30 · RADAR · Do zrobienia

**Smyk · 11.11** — Smyk ruszył z akcją progową: „Kup zestaw LEGO za min. 359 zł i odbierz miękką poduszkę minifigurkę pierniczek za 1 zł" (48 cm, rozliczenie w koszyku) — potwierdzone na stronie promocji Smyka i na karcie 42240.
**Mamy?** — nie mieliśmy, i gorzej: **nasze ceny Smyka były z 10.11**, a promocja ruszyła w środę. Karta 42240 pokazuje 675 zł zamiast 719 („Najniższa cena z 30 dni przed obniżką: 719,00 zł").
**Zrobić:** — zrobione w tym przebiegu: nowa sekcja `#smyk-poduszka` w kalendarzu (z zastrzeżeniem, że Smyk **nie podaje daty końca**, a próg liczy się z **jednego** zestawu) i pozycja w „Co trwa teraz". Niezalatane: **75691** Podpórki Glinda/Elphaba, które podają za 389 zł u Smyka — nie ma go ani w `sety.json`, ani w `redirects.smyk`, więc skrypt go nie odczytuje.
**Kto:** — Code (dane, strona)

**dane · 12.11** — Uruchomiłem `scripts/smyk-odswiez.mjs` (0 kredytów): 569 kart z ceną, 0 błędów, **25 zmian cen**, 12 ofert zdjętych jako wyprzedane; liczba wpisów bez zmian (sety 1354, feed 8938).
**Mamy?** — teraz tak, ale przez dwa dni nie: w **ośmiu** zestawach Smyk jest po tej zmianie **najtańszym sklepem**, a wcześniej było to u nas niewidoczne — 10353 (259→225), 11375 (267→249), 11384 (459→419), 42226 (195→179,90), 42240 (719→675), 60445 (309→285), 71856 (142,90→134,90), 76463 (309→285).
**Zrobić:** — zdecydować o **drugim odczycie Smyka w tygodniu** (zmiana promptu Routine „Dane wt" albo osobny krok): tygodniowy odczyt z wtorku nie łapie promocji śródtygodniowych, a listopad i grudzień to miesiące, w których takie akcje będą się powtarzać.
**Kto:** — Marek (decyzja)
↻ 16.11 (Kontroler): decyzja 2 raportu 16.11 — proponowany piątkowy odczyt Smyka do końca grudnia (0 kredytów), Code przygotuje po zgodzie.
→ zamknięte 16.11.2026 (Kontroler, zgoda Marka 16.11 „zgoda na decyzję 2"): nowy trigger `trig_01SLg8WTqDmV7GW29RJKpgpG` — piątek 05:30 PL na stałej sesji Dane wt, tylko krok Smyka (0 kredytów), bramka ≥400 kart z ceną, do 31.12.2026; pierwszy przebieg 20.11. Opis w `materialy/zadania-cykliczne.md` („Historia zmian") i `scripts/README.md`.

**BrickLink · 11.11** — Awaria z 6 listopada przestała być przerwą techniczną: własna strona serwisowa BrickLinka mówi „We took BrickLink offline after identifying **unusual activity** on the platform… Before bringing the site back online, we need to fully understand what has happened" („Updated: 11th November 2026") — czyli incydent bezpieczeństwa i **brak terminu powrotu**.
**Mamy?** — ekspozycja cenowa nadal zerowa (0 ofert `bricklink` w `sety.json`), ale sekcja `#bldp` kalendarza odsyła czytelnika na Bricklink.com jako jedyny kanał sprzedaży BLDP.
**Zrobić:** — zrobione, zgodnie z zastrzeżeniem z 08.11 („gdyby przedłużyła się poza poniedziałek, wracamy do tego"): w `#bldp` jest notka z cytatem ze źródła i datą sprawdzenia. Przy powrocie serwisu notkę usunąć.
**Kto:** — Code (dane, strona)

## 2026-11-11 08:15 · RADAR · Do zrobienia

**faniklockow.pl · 10.11** — Weszli w prezentownik budżetowy „LEGO na prezent świąteczny **do 50 zł**", sześć tygodni przed Wigilią.
**Mamy?** — częściowo, i luka jest **formy, nie danych**: 950 zestawów ma u nas najtańszą ofertę do 50 zł po odsiewie `ceneo` i `lego` (tak jak liczy kod), z czego **159 ma własny hub**. Próg jest też pokryty wewnątrz `/prezentowniki/na-mikolaja/` (drabina od polybagu do 13 zł przez 30 i 45 zł do ok. 200 zł), ale nie mamy strony na tę frazę — jedyny nasz prezentownik z progiem w tytule to `/prezentowniki/lego-za-200-zl-dla-10-latka/`.
**Zrobić:** — zdecydować, czy robimy prezentownik „LEGO na prezent do 50 zł" (i czy od razu jako drabinę budżetową do 50 / do 100 / do 200 zł). Dwie słabości ich tekstu z góry wyznaczają kształt naszego: dzielą prezenty **po płci** (nasz standard sprzedażowy zabrania tego wprost — kryterium jest sposób zabawy), a tytuł „do 50 zł" kłóci się z treścią, gdzie piszą „w budżecie do 100 zł".
**Kto:** — Marek (decyzja)
→ zamknięte 01.12.2026 (decyzja Marka 01.12, raport Kontrolera 30.11, decyzja 3: „trzecią olej") — prezentowników progowych nie robimy; dotychczasowy podział `/prezentowniki/wedlug-budzetu/` zostaje.

**dane · 11.11** — Cztery numery zgłoszone w tym tygodniu nadal nie weszły do rejestru: **42717** Friends, **77084** i **77088** Fortnite (zgłoszone 07.11, czwarty dzień) oraz **30720** Arielka (zgłoszone 09.11, trzeci dzień).
**Mamy?** — nie: żadnego nie ma w `src/data/sety.json` ani `katalog.json`. Pozostałe numery z nowych kart promoklockow sprawdziłem — 67006, 67008, 67009, 67012, 72061 i 80122 **są** w rejestrze z premierą 2027-01, więc dotyczy to tylko tych czterech.
**Zrobić:** — dopisać je do `sety.json` i `ceny_baza.json`, zaczynając od **30720**: to upominek z **trwającego** okna 9–15.11 i jedyna pozycja w tabeli upominków kalendarza **bez linku**, a okno kończy się w niedzielę.
**Kto:** — Code (dane, strona)

## 2026-11-10 08:15 · RADAR · Do zrobienia

**faniklockow.pl + fanklockow.pl · 09.11** — Oba serwisy piszą o powrocie gratisu **40906**, ale faniklockow podają go jako „przy zakupach za minimum 745 zł ponownie otrzymacie gratisowy zestaw" — **bez słowa o Insiders**, czyli czytelnik spoza programu zostanie bez upominku.
**Mamy?** — tak: `/artykuly/kalendarz-promocji-lego/` sekcja `#listopad-40906`, a od dziś z warunkami wprost z regulaminu promocji: „Wymagane jest uczestnictwo w programie LEGO Insiders", „wyłącznie online", „do wyczerpania zapasów", „jeden zestaw na jedno gospodarstwo domowe".
**Zrobić:** — zrobione w tym przebiegu: dopisany trzeci warunek (kafel mówi „wydaj **ponad** 745 zł", regulamin „co najmniej 745 zł" — przy celowaniu w sam próg to decyduje), akapit z resztą warunków regulaminowych i zdanie, że 40906 **wraca** (nasz rejestr ma dla niego premierę 2026-02, więc kto przegapił pierwsze okno, ma drugą szansę).
**Kto:** — Code (dane, strona)

**lego.com/pl-pl · 10.11** — Dzisiejsza ekstrakcja kafla promocji **nie zawierała** frazy o Insiders, co wyglądało na zniesienie warunku i podważałoby cały wczorajszy akapit.
**Mamy?** — tak, i nie zmieniliśmy tekstu na podstawie krótszej ekstrakcji: wyciągnięty pełny regulamin promocji potwierdza warunek słowo w słowo.
**Zrobić:** — reguła na przyszłość, do stosowania przy każdym oknie: **rozbieżność między dwoma zrzutami tej samej strony rozstrzyga pełny tekst regulaminu, nie nowszy zrzut** — kafel promocji jest skrótem i gubi warunki.
**Kto:** — Code (dane, strona)

**lego.com/pl-pl · 10.11** — Gratis **30762 Batman z retro gry wideo**, zapowiadany przez oba serwisy na 9–15.11, drugiego dnia okna nadal nie występuje na karcie promocji (są tam tylko 40906, 30720 i 40898).
**Mamy?** — tak, jako „przewidywane" w sekcji `#listopad-40906`, z opisem obu nieudanych sprawdzeń (karta promocji 9 i 10.11 oraz blok upominków karty 76333).
**Zrobić:** — sprawdzić kartę promocji jeszcze raz po 15.11 i **usunąć tę pozycję z kalendarza**, jeśli okno minie bez potwierdzenia przez LEGO.
**Kto:** — Code (dane, strona)

## 2026-11-09 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-11-09.md`. Mail „Zadania bez właściciela — 09.11.2026" (27 pozycji) wysłany, id `01a1bf79`.

**10 konwersji Media Expertu w Performers czeka na zatwierdzenie (60 dni: 14 764 zł sprzedaży, 268,09 zł prowizji), najstarsza od 03.09 (67 dni); 08.11 decyzja Marka „czekamy, nie wysyłamy" — bez daty końca.**
**Mamy?** — tak: `prowizje-raport.mjs` od 07.11 pokazuje `konwersje_wg_statusu`; terminu zatwierdzania Performers/ME nie znamy.
**Zrobić:** — zgoda na termin 23.11: jeśli do tego poniedziałku żadna z 10 nie zmieni statusu (najstarsza będzie miała 81 dni), Kontroler przypomina i mail do supportu Performers idzie — pytanie o termin zatwierdzania i o brakującą 1/3 kliknięć (tydzień 03–09.11: 20 naszych PL wobec 16 u nich, 80%).
**Kto:** — Marek (decyzja)
↻ 09.11 (Kontroler): zgoda Marka 09.11 na termin 23.11 — przypomnienie ustawione w sesji Kontrolera na 23.11 10:20 PL (`trig_01WLwRWVniuzFHiD1hXdxmiF`); pozycja czeka na wynik, nie na decyzję.
↻ 16.11 (Kontroler): **Performers zatwierdził trzy konwersje z września** (03.09 481,10 zł → 9,62 zł; 07.09 444 zł → 1,78 zł; 14.09 82,99 zł → 1,66 zł; razem 13,06 zł) — 09.11 konwersja z 14.09 była jeszcze „pending", więc zatwierdzenie przyszło w tym tygodniu, po ok. 60 dniach. Dziesięć z października i listopada nadal „pending" (267,47 zł). Wniosek: termin zatwierdzania to ok. dwa miesiące, pytanie o niego jest zbędne; przypomnienie 23.11 zostaje jako kontrola, mail tylko gdyby konwersja z 03.10 nie przeszła do ~10.12.
→ zamknięte 16.11.2026 (Kontroler, decyzja Marka 16.11 „3 całkiem olej"): żadnego maila do Performers i żadnego przypomnienia — trigger 23.11 (`trig_01WLwRWVniuzFHiD1hXdxmiF`) skasowany. Zatwierdzenia (3 wrześniowe → approved, ok. 60 dni) widzi co tydzień `prowizje-raport.mjs --dni 90` w raporcie Kontrolera; nic więcej nie pilnujemy.

**Decyzje D5–D9 z audytu 06.11 (mail z okazjami w czwartek, prezentowniki według zainteresowań, Piotr tylko przez GitHub, maile runnerów pon + pt, strony autorów) wchodzą w życie z odpowiedzią domyślną „tak" w środę 11.11.**
**Mamy?** — tak: `materialy/audyt-2026-11-06.md`, sekcja „Decyzje".
**Zrobić:** — do środy 11.11 powiedzieć, jeśli któraś ma być inna niż domyślna; cisza = Code wdraża domyślne po Black Friday.
**Kto:** — Marek (decyzja)
→ zamknięte 16.11.2026 (Kontroler): środa 11.11 minęła bez innej odpowiedzi — D5–D9 obowiązują w wersji domyślnej z `materialy/audyt-2026-11-06.md`; wdrożenie po Black Friday leży po stronie Code (osobne pozycje założy sesja, która je robi).

**Wycofania (pon 06:10, `trig_018T3NrpmpZTRLX7s942gD6q`) mają w harmonogramie z konta `09.11 06:10 SUCCEEDED`, ale w repo nie ma commita „Wycofania: aktualizacja 2026-11-09" (19.10, 26.10 i 02.11 był) ani linii „→ Wycofania 2026-11-09" w dzienniku; `src/data/wycofania.json` ostatnio zmieniony 02.11.**
**Mamy?** — nie: SUCCEEDED w tabeli to dostarczenie promptu, nie wynik przebiegu.
**Zrobić:** — otworzyć sesję Wycofań na koncie i sprawdzić, co zrobiła 09.11 (odmowa klasyfikatora jak Zdjęcia → R2 04.11? błąd pushu? „nic do zmiany"?); jeśli nic — odpalić ręcznie.
**Kto:** — Marek (panel)
↻ 09.11 (Kontroler): Marek 09.11 „wycofania sprawdzę" — w toku po jego stronie.
→ zamknięte 16.11.2026 (Kontroler): przebieg 16.11 06:10 zostawił commit `9ce082f` („Wycofania: aktualizacja 2026-11-16", Monkie Kid ×10 jako przewidywane) i linię „→ Wycofania 2026-11-16" pod sygnałem Scouta — runner działa. Co stało się 09.11, nie wiadomo; jeden pusty poniedziałek bez powtórki nie jest już pozycją.

**`scripts/diagnoza.mjs` zgłasza „ROZJAZD Z REJESTREM" dla Ceneo: Tradedoubler zwraca program 385881 jako ACCEPTED, rejestr ma `zakonczony` (program zamknięty 03.11, mail TD) — alarm będzie wracał co tydzień.**
**Mamy?** — tak: rejestr ma rację, API TD nie zmienia statusu zakończonego programu.
**Zrobić:** — w porównaniu statusów w `scripts/diagnoza.mjs` uznać parę „TD ACCEPTED / rejestr `zakonczony`" za zgodną (jedna linia), żeby „ROZJAZD" oznaczał tylko prawdziwy rozjazd.
**Kto:** — Code (skrypt)

Poza listą dla ludzi: reguła referera z 02.11 zadziałała — kliknięć „human" spoza PL ze strony głównej 40 → 0 przy fali 13 301 botów 05.11; `/zestaw/11208/` zindeksowany 04.11 po trzech zgłoszeniach kolejki; `/zestaw/10280/` crawl 11.09 (59 dni) — sprawdzę za tydzień, czy kolejka może objąć huby zindeksowane ze starym crawlem; `/aktualnosci/` crawl 26.10 (14 dni). Kolizja 09:30 bez szkody czwarty tydzień.

## 2026-11-09 08:20 · RADAR · Do zrobienia

**lego.com/pl-pl · 09.11** — Karta promocji ma dwa nowe upominki na **9–15.11**: **40906 Restauracje świata: Japonia** („Wydaj ponad 745 zł... **Tylko w programie LEGO Insiders**") i **30720 Urodzinowa potańcówka Arielki i Florka** („Wydaj ponad 165 zł na produkty z tematyki Disney").
**Mamy?** — nie mieliśmy, i stan był najgorszy możliwy: po wczorajszym zamknięciu okna 28.10–8.11 sekcja „Co trwa teraz" nie pokazywała **ani jednej** pozycji ze statusem „trwa", a LEGO prowadziło w tym czasie trzy akcje upominkowe.
**Zrobić:** — zrobione w tym przebiegu: nowa sekcja `#listopad-40906` z tabelą trzech upominków, dwie pozycje w „Co trwa teraz" i wiersz 9–15.11 w tabeli listopadowej. Opisane dwa warunki, których nie było w poprzednich oknach: 40906 **wymaga** członkostwa Insiders (pierwszy raz w tym sezonie) przy najwyższym progu sezonu, a próg 165 zł liczy się **wyłącznie** z produktów Disney.
**Kto:** — Code (dane, strona)

**lego.com/pl-pl · 09.11** — Okno gratisu **40898** zostało wydłużone: karta promocji podaje dziś `dateRange` **1.11–20.11.2026**, a 6.11 podawała 1–8.11.
**Mamy?** — mieliśmy to **błędnie od wczoraj**: zamykając okno na polecenie Marka napisałem, że „okno taksówki skończyło się razem z pozostałymi – 8 listopada". Było to prawdą w chwili pisania i przestało być prawdą dzisiaj.
**Zrobić:** — zrobione w tym przebiegu: taksówka ma własną pozycję „trwa" w „Co trwa teraz" (1–20.11), wiersz tabeli mówi 1–20.11, a akapit wprost opisuje wydłużenie. **Wniosek:** daty końca okien nie są trwałe — LEGO je przesuwa, więc zamknięcie okna w kalendarzu wymaga sprawdzenia karty promocji tego samego dnia, nie tylko kalendarza.
**Kto:** — Code (dane, strona)

**faniklockow.pl + fanklockow.pl · 08.11** — Oba serwisy zapowiedziały na 9–15.11 trzeci upominek: polybag **30762 Batman z retro gry wideo** przy zakupach z serii DC od 165 zł.
**Mamy?** — nie i nie wpisujemy jako faktu: upominku nie ma ani na karcie promocji LEGO.pl, ani w bloku upominków na karcie **76333**, czyli dokładnie tego zestawu, który sami polecają do złapania progu (karta pokazuje tam tylko 40906 dla Insiders). Oba sprawdzenia dzisiejsze.
**Zrobić:** — w kalendarzu stoi jako „przewidywane" z opisem obu sprawdzeń; przy następnym przebiegu sprawdzić kartę promocji jeszcze raz i albo wpisać upominek z datą, albo — jeśli okno minie bez potwierdzenia — usunąć tę pozycję z kalendarza.
**Kto:** — Code (dane, strona)

**dane · 09.11** — Dwóch zestawów upominkowych z tego okna nie ma w rejestrze: **30720** (Arielka, gratis Disney) i **30762** (Batman, niepotwierdzony).
**Mamy?** — nie: ani w `src/data/sety.json`, ani w `katalog.json`, więc nie mają hubów i w tabeli upominków 30720 jest **jedyną pozycją bez linku**.
**Zrobić:** — dopisać 30720 do `src/data/sety.json` (plus wpis w `ceny_baza.json`), a 30762 dopisać dopiero, jeśli LEGO potwierdzi upominek własną stroną.
**Kto:** — Code (dane, strona)

## 2026-11-08 08:10 · RADAR · Do zrobienia

**kalendarz promocji · 08.11** — Okno trzech gratisów (40889, 30727, 40898) kończy się 8.11, a plakietka „trwa" w „Co trwa teraz" i w nagłówku sekcji `#listopad-40889` od 9.11 kłamałaby.
**Mamy?** — tak: `/artykuly/kalendarz-promocji-lego/` — ale nic nie pilnuje daty końca okna automatycznie.
**Zrobić:** — zrobione 8.11 na polecenie Marka („zrób to teraz — przestaw okno na zamknięte"): oba miejsca mają plakietkę „zamknięte", zdania o oknie przepisane w czasie przeszłym (tabela gratisów zostaje, bo pokazuje mechanikę). Zostało do rozważenia: kontrola w `swiezosc-tekstow.mjs`, która porównuje datę końca okna z dzisiejszą i zgłasza plakietkę „trwa" po terminie — bez niej każde następne okno trzeba zamykać ręcznie.
**Kto:** — Code (dane, strona)

## 2026-11-07 08:15 · RADAR · Do zrobienia

**faniklockow.pl · 06.11** — Zapowiedzieli listopadowe „Zbuduj i Zabierz": mikromodel **tramwaju** skladany na miejscu w salonach LEGO **18–19.11, 15:00–17:00**, ograniczona liczba sztuk, akcja przy okazji otwarcia flagowego salonu LEGO w Pradze.
**Mamy?** — nie mieliśmy, a kalendarz sam to obiecywał: wrześniową akcję z popiersiem Batmana zostawialiśmy w tekście „bo pokazuje, czego spodziewać się po jej listopadowym odpowiedniku" — i gdy odpowiednik się pojawił, przyszedł do nas od konkurencji.
**Zrobić:** — zrobione w tym przebiegu: akapit w sekcji wydarzeń (nad 14.11), pozycja w „Co trwa teraz" i poprawka akapitu o listopadzie, który mówił o **jednym** wydarzeniu stacjonarnym. Weryfikacja u źródła nie wyszła i jest to w tekście napisane: `lego.com/pl-pl/stores/events` zwraca 404, LEGO nie prowadzi publicznej listy wydarzeń w salonach — więc status „przewidywane" i zastrzeżenie, żeby potwierdzić w salonie.
**Kto:** — Code (dane, strona)

**faniklockow.pl + fanklockow.pl · 06.11** — Oba serwisy publikują huby rocznika 2027 seria po serii (wczoraj Icons i zbiorczy, dziś Botanicals, Ninjago, okazjonalne/specjalne, One Piece) — to ich temat tygodnia.
**Mamy?** — częściowo, i luka nie jest w danych, tylko w przepisaniu ich na stronę: `/zapowiedzi-lego-2027/` ma datę aktualizacji 29.10 i nie wymienia **ani jednego** z dziesięciu zestawów Botanicals 2027 z `sety.json` (11515, 11516, 11519, 11522, 11532–11537), ani trzech Seasonal (40976, 80122, 80123), ani 42254 Technic, ani 11227 Koci Domek Gabi. Friends (42709, 42718, 42719) i Zelda 77094 na stronie są.
**Zrobić:** — uzupełnić `/zapowiedzi-lego-2027/` o serie, które mamy w rejestrze, a których na stronie nie ma (Botanicals, Seasonal, Technic 42254, Koci Domek Gabi 11227, Ninjago 71888), i odnotować regułę: dopisanie rocznika 2027 do `sety.json` pociąga aktualizację tej strony, bo dziś nic tego nie wiąże.
**Kto:** — Code (dane, strona)

**promoklocki.pl · 07.11** — Ich indeks ma karty trzech zestawów rocznika 2027, których nie ma w naszym rejestrze: **42717** Friends Rodzinny domek, **77084** i **77088** Fortnite (dwa ostatnie widziałem u nich już 05.11 i wtedy tego nie zapisałem).
**Mamy?** — nie: żaden z tych numerów nie wystepuje w `src/data/sety.json` ani w `katalog.json`; serii Fortnite 2027 nie ma też na `/zapowiedzi-lego-2027/`.
**Zrobić:** — sprawdzić u źródła (karty lego.com/pl-pl albo Brickset) i dopisać 42717, 77084 i 77088 do `src/data/sety.json`, razem z wpisami w `ceny_baza.json` — bez nich zestaw nie ma śledzonego minimum ani alertów.
**Kto:** — Code (dane, strona)

## 2026-11-07 05:25 · SCOUT · Do zrobienia

**Tekst `/artykuly/lego-botanicals-na-poczatek-2027-roku-piwonie-storczyk-galazki-wisni/` mówi o sześciu małych zestawach kwiatów (11532–11537): „LEGO nie podało jeszcze ich cen". Brickset podaje dla wszystkich sześciu RRP 4,99 euro i 4,99 dolara — to pierwsza seria kolekcjonerska w Botanicals, wszystkie w jednej cenie.**
**Mamy?** — częściowo: huby wszystkich sześciu zestawów stoją od dziś z liczbami elementów i ceną w euro, ale artykuł mówi, że ceny nie ma.
**Zrobić:** — poprawić w tym tekście jedno zdanie o cenach małych zestawów: podać 4,99 euro za sztukę (polskiej ceny katalogowej nadal nie ma) i, jeśli to pasuje do kompozycji, dopisać, że sześć pudełek w jednej cenie to seria kolekcjonerska.
**Kto:** — Piotr (tekst)
→ zamknięte 08.11.2026: Piotr przysłał nową wersję tekstu jeszcze 7 listopada (`95c20af`) i jest w niej więcej, niż prosiłem — polskie ceny z listy „Wkrótce dostępne" na LEGO.pl dla wszystkich dziesięciu zestawów: sześć małych po 20,99 zł, 11515 i 11519 i 11522 po 259,99 zł, 11516 za 126,99 zł, plus oznaczenie 18+ dla czterech dużych. Te dane wpisałem dziś do `sety.json`.

**Dwa teksty premierowe opublikowane 6 listopada linkowały do pięciu hubów, których nie było w danych: `/zestaw/11515/`, `/zestaw/11519/`, `/zestaw/71888/`, `/zestaw/80122/` i `/zestaw/80123/`. Żadnego z tych numerów nie było ani w `sety.json`, ani w `katalog.json`, więc na produkcji te linki dawały 404 do dzisiejszego przebiegu.**
**Mamy?** — częściowo: wszystkie pięć hubów powstało dziś razem z wpisami w `sety.json`, więc konkretne linki już działają, ale nic nie pilnuje następnego takiego przypadku. `scripts/kontrola-linkow.mjs` sprawdza wyłącznie cele przekierowań do sklepów, nie linki wewnętrzne.
**Zrobić:** — dodać do builda albo do poniedziałkowej kontroli sprawdzenie, że każdy link `/zestaw/<numer>/` z `src/pages/artykuly/*.md` ma odpowiednik w `dist/zestaw/<numer>/`, i zgłaszać listę brakujących numerów.
**Kto:** — Code (skrypt)
↻ 09.11.2026: nadal aktualne — korekta Code z 08.11 („hub powstaje dla każdego numeru", `9d711be`) tej pozycji nie zamyka. Tam chodzi o numery obecne w `katalog.json`, a te pięć nie było ani w katalogu, ani w `sety.json`: `git show bd65e18:src/data/katalog.json` i to samo dla `sety.json` nie znajdują 11515, 11519, 71888, 80122 ani 80123. Dla numerów spoza obu plików strona się nie buduje i link z artykułu prowadzi w pustkę — dlatego sprawdzenie linków `/zestaw/<nr>/` z artykułów dalej ma sens, zwłaszcza że nowa zasada dla Piotra opiera się na tym, czy zestaw „ma już stronę".

## 2026-11-06 08:20 · RADAR · Do zrobienia

**lego.com/pl-pl · 06.11** — Karta promocji LEGO wymienia dziś **trzy** gratisy, nie dwa: do 40889 (28.10–08.11, próg 540 zł) i 30727 (28.10–08.11, Star Wars od 165 zł) doszedł **40898 Wenecka taksówka wodna, 01.11–08.11.2026**, z warunkiem „Zakup musi obejmować produkt Wenecka okolica (11388)". Domyka to wątek z 28.10, kiedy zapisałem, że LEGO własnym źródłem tego gratisu nie potwierdza.
**Mamy?** — nie mieliśmy, i to był błąd na produkcji: nagłówek sekcji `#listopad-40889`, pozycja w „Co trwa teraz" i tabela mówiły o **dwóch** gratisach, więc żywe okno kończące się za dwa dni było u nas niewidoczne.
**Zrobić:** — zrobione w tym przebiegu: trzeci wiersz tabeli (warunek 11388, okno 1–8.11), „dwa gratisy" → „trzy gratisy" w nagłówku i w „Co trwa teraz", akapit o mechanice (brak progu kwotowego, 322 elementy, wycena 124,99 zł, pomost pasuje do nabrzeża 11388) i zastrzeżenie, że sam gratis nie jest powodem, żeby dokładać do zakupu za 2149,99 zł. **Wniosek na przyszłość:** liczebnik w nagłówku jest trzecim miejscem, w którym trzymamy tę samą daną — przy każdym dopisaniu wiersza do tabeli gratisów przeglądamy nagłówek sekcji i pozycję w „Co trwa teraz".
**Kto:** — Code (dane, strona)

**fanklockow.pl · 05.11** — LEGO.com przyznało im pulę kodów na gratis **30708 Minimodel Sokoła Millennium** dla ich czytelników: 16–20.11.2026, próg 165 zł z dowolnej serii, wyłącznie online, kod w koszyku, zajmuje jeden z trzech slotów nagrody Insiders. Piszą „znów mamy dla Was kolejny gratis", czyli dostają takie pule regularnie.
**Mamy?** — nie i nie możemy mieć treścią: to nie publiczne okno, tylko kody wydawane z ich podstrony. Do naszego kalendarza nie wchodzi — bez ich kodu czytelnik tego gratisu nie dostanie, a my nie odsyłamy do konkurencji. Luka jest **relacyjna**, nie redakcyjna.
**Zrobić:** — zdecydować, czy próbujemy o to samo własnym kanałem (Tradedoubler / kontakt LEGO.pl): pula kodów na gratis dla czytelników tylkoklocki.pl przed Weekendem Insiders.
**Kto:** — Marek (decyzja)
→ zamknięte 16.11.2026 (decyzja Marka 16.11, zapisana przez Radar w pozycji z 16.11 i w „Ustaleniach trwałych", `a11313d`): nie staramy się o pulę kodów gratisowych.

**faniklockow.pl · 05.11** — Wystawili hub „Zbiorcze zapowiedzi zestawów LEGO na 2027 r. Wszystko w jednym miejscu", spinający ich huby serii (Fortnite 04.11, Icons 05.11).
**Mamy?** — dane tak, formy nie: rocznik 2027 zbiera Scout do `zapowiedzi_sledzone`, ale nie ma jednej strony, która go zestawia. Drugi dzień z rzędu ten sam wzorzec co przy kalendarzach adwentowych z 05.11 — oni robią stronę zestawiającą, my mamy dane rozsypane po hubach.
**Zrobić:** — rozstrzygnąć łącznie z pozycją o kalendarzach adwentowych z 05.11: czy wchodzimy w format „wszystko w jednym miejscu" (strona zbiorcza na żywych komponentach), czy zostajemy przy hubach.
**Kto:** — Marek (decyzja)

## 2026-11-06 05:25 · SCOUT · Do zrobienia

**StoneWars opublikował drugi tekst o Ideas Godzilla (21375) — „czego nie widać na karcie produktu": ukryty easter egg i szczegóły budowy, których nie ma w opisie LEGO (https://www.stonewars.de/news/lego-ideas-godzilla-21375-easter-egg-details/). Nasz tekst premierowy wyszedł 04.11, przed tym materiałem.**
**Mamy?** — tak: https://tylkoklocki.pl/artykuly/lego-ideas-21375-godzilla-oficjalnie-5363-elementy-za-1699-99-zl-od-27/ — ale bez tego szczegółu.
**Zrobić:** — przeczytać artykuł StoneWars pod adresem wyżej i dopisać do opublikowanego tekstu akapit o ukrytym easter eggu; sam artykułu nie otwierałem (budżet przebiegu), więc treści easter egga nie znam. Pozycja stała w mailu Scouta z 05.11, ale nie trafiła wtedy do dziennika — stąd wpis dziś.
**Kto:** — Piotr (tekst)

## 2026-11-05 08:10 · RADAR · Do zrobienia

**faniklockow.pl · 04.11** — Weszli w hasło „kalendarze adwentowe LEGO najtaniej" sześć tygodni przed Wigilią, czyli w szczyt tej frazy.
**Mamy?** — częściowo, i brakuje formy, nie danych: pięć kalendarzy na 2026 jest w rejestrze z cenami z 04.11, wszystkie **29–35% pod katalogiem** i wszystkie na albo przy własnym rekordzie (42698 Friends 80,89 u ME przy rekordzie 80,46; 43298 Disney 102,98 u Empiku przy 101,03; 60510 City 74,18 u ME przy 69,99; 75456 Star Wars 101,03 u ME równo z rekordem; 76340 Marvel 102,99 u ME przy 102,98). Nasz tekst `/deale/deal-kalendarze-adwentowe-lego-2026/` jest jednak przewodnikiem **wyboru** dla rodzica (typ „pod-lupa", osiem wzmianek o 60510, jedna tabela cen), a pozostałe cztery numery wymienia po razie.
**Zrobić:** — zdecydować, czy dokładamy drugi kąt: zestawienie pięciu kalendarzy 2026 w jednym miejscu, na żywych komponentach `ceny-setu` (standard zabrania wpisywania kwot do treści), jako sekcja w istniejącym tekście albo osobna krótka forma „Kalendarze adwentowe LEGO 2026 — gdzie najtaniej".
**Kto:** — Marek (decyzja)

Uwaga metodologiczna na własny rachunek, warta zapisania obok pozycji: pierwsza wersja mojego zestawienia
pokazała 75456 jako „89,98 zł, czyli nowy rekord poniżej 101,03" i wyglądało to na przeoczony rekord.
Było fałszywe — **89,98 to Ceneo z 27.10**, a Ceneo jest porównywarką i serwis z zasady nie liczy jej jako
najtańszej oferty (`najlepszaOferta` ją odsiewa, a w `sety.json` jej nie ma od poprawki z 29.10). Najtańsza
realna oferta to Media Expert 101,03, równo z rekordem. Wpadłem więc we własnym zapytaniu w dokładnie ten
błąd, przed którym chronią reguły serwisu: **przy ręcznych zestawieniach cen trzeba odsiewać `ceneo` i `lego`
tak samo, jak robi to kod.**

## 2026-11-05 05:25 · SCOUT · Do zrobienia

**Firecrawl bez parametru `maxAge` oddaje kopię z cache'u, a nie bieżącą stronę: dziś o 04:09 pobranie `promobricks.de` wróciło z `cacheState: "hit"` i `cachedAt: 2026-11-04T04:09:34Z`, czyli dokładnie z poprzedniego przebiegu Scouta — doba wstecz, bez żadnego ostrzeżenia w treści.**
**Mamy?** — nie: w `RUNBOOK.md` nie ma o tym ani słowa, a z Firecrawla korzystają też Radar i sesje robocze.
**Zrobić:** — dopisać do `RUNBOOK.md` notkę przy Firecrawlu: do stron, których świeżość ma znaczenie (listy nowości, karty produktów, kody rabatowe), wywołanie musi mieć `maxAge: 0` albo krótki `maxAge`, bo inaczej serwis może oddać kopię z poprzedniego dnia; dowód z 05.11.2026 wyżej. Ten sam adres pobrany ponownie z `maxAge: 0` wrócił już bez `cacheState`.
**Kto:** — Code (RUNBOOK)

## 2026-11-04 08:10 · RADAR · Do zrobienia

**faniklockow.pl · 03.11** — Wydali profil 21375 Godzilli bez polskiej ceny, ale ich tekst kazał sprawdzić kartę zestawu — i tam cena **już jest**: 1699,99 zł, „Wkrótce dostępne (27 listopada 2026)", 5363 elementy.
**Mamy?** — nie mieliśmy: `cena_katalogowa: null`, brak wpisu w `rrp_potwierdzone.json` i **dwa zdania na produkcji** twierdzące, że LEGO ceny nie podało — w opisie zestawu i w sekcji Black Friday kalendarza, gdzie akapit kończył się puentą „nikt – łącznie z nami – nie policzy, czy to dobra cena".
**Zrobić:** — zrobione w tym przebiegu: `rrp_potwierdzone.json` (993 → 994 wpisy), `cena_katalogowa` w `sety.json`, oba zdania przepisane; kalendarz podaje teraz 1699,99 zł i 0,32 zł za element z wnioskiem, że to przelicznik typowy dla dużych Ideas, a nie okazja. Przy okazji poprawione **5364 → 5363 elementy** w kalendarzu.
**Kto:** — Code (dane, strona)

Wniosek warty zapisania poza samą pozycją: ich publikacja **nie przyniosła ani jednej nowej liczby**, a i tak
była najwartościowszym sygnałem tygodnia — bo dotknęła numeru, przy którym nasz własny tekst mówił „jeszcze
nie wiemy". Takie zdania w naszych tekstach to terminy do odwiedzenia, nie stan trwały; warto je traktować
jak otwarte pozycje. Kandydat na rozszerzenie `swiezosc-tekstow.mjs`: wyłapywać frazy typu „ceny jeszcze nie
ogłoszono", „nie podano", „nie wiemy" przy numerze, który **ma już** potwierdzoną cenę albo wpis w danych.

## 2026-11-03 08:10 · RADAR · Do zrobienia

**faniklockow.pl · 02.11** — Ogłosili Black Weeks w Media Expercie; ceny mamy (feed z 02.11 to 698 ofert ME, 323 z rabatem ≥30%), ale nie mieliśmy aktualnego kodu — w `kody_rabatowe.json` stały dwa wpisy wygasłe 31.10 i 15.10.
**Mamy?** — częściowo: kod odświeżony w tym przebiegu (`R0211-301126` do 30.11 na 41 zestawów, `BW3010-0511` do 05.11 na jeden), ale **dla 37 z 42 zestawów nasza cena z feedu jest wyższa od ceny z kodem** (10313: 176,22 wobec 149; 11378: 863,92 wobec 748), a `kodRabatowy()` pokazuje kod tylko przy cenie zgodnej co do złotówki — więc w szczycie Black Weeks zaniżamy rabat Media Expertu i nie mówimy o kodzie.
**Zrobić:** — zdecydować, czy przy aktywnym kodzie tabela ma pokazywać cenę z kodem obok ceny z feedu, czy czekamy, aż feed ME dogoni kod. To zmiana w tym, co widzi czytelnik (`src/lib/oferty.js`, `TabelaCen.astro`), więc jej nie robię sam.
**Kto:** — Marek (decyzja)
→ część wykonana 03.11.2026: `kody_rabatowe.json` odświeżony skryptem `me-kody.mjs`; x-kom nietknięty, liczba wpisów bez zmian (2 ME + 3 x-kom).
Warte zapamiętania: zdanie z `_meta` tego pliku — „feed ME podaje cenę PO kodzie" — **dziś nie jest prawdziwe**.
Na 42 zestawy z kodem tylko 3 mają w feedzie cenę zgodną z kodem. Jeśli to się utrzyma, opis w `_meta`
trzeba poprawić razem z decyzją o regule wyświetlania.


## 2.11.2026 (6) — Pełna lista braków opisów dla Piotra: listy/ w repo tekstów (Claude Code)

- Piotr potwierdził 75/75 po paczkach 03/04/29 i poprosił o pełną listę braków
  z kolumnami status/liczba sklepów/czy jest strona. `lista-brakow-opisow.mjs`
  rozszerzony (status_sprzedazy, liczba_sklepow_z_oferta — pierwsza ręka,
  ma_strone z dist/); CSV **3165 pozycji** (147 rocznik 2026 + 3018 starszych)
  wypchnięty do `tylkoklocki-teksty/listy/braki-opisow-2026-11-02.csv`
  (commit 49018fd) razem z README kolumn — to nowy stały kanał list,
  automat publikacji czyta tylko do-publikacji/, więc bez kolizji.
- Mail z linkiem do pliku czeka jako **draft w tylkoklockiblog@** (wysyłkę
  znów zablokował klasyfikator) — Marek klika Wyślij.
- Uzgodnione: świeża lista do listy/ co ~5 paczek; Piotr robi paczkę 30 wg
  obecnej kolejki i wróci z propozycją wplecenia pełnej listy.

## 2.11.2026 (5) — x-kom Black Weeks tydzień 3: aktualność + ceny z kodem black-weeks3 (Claude Code)

- `/artykuly/x-kom-black-weeks-2026-lego-tydzien-3/` (Aktualności,
  **wazne_do 2026-11-08** — x-kom pierwszy raz podał koniec kodu). Mail
  SalesMasters 02.11: 13 zestawów; **wszystkie 13 kart sprawdzone Firecrawlem
  przed południem — każda pokazuje cenę z kodem black-weeks3, wszystko
  dostępne** (pierwsza lista bez braków). 9 nowych minimów notowań
  (m.in. 76454 Hogwart 699, 42175 Volvo 599, 10967 i 43303 po 19,99 —
  −50/−52% od RRP); 42649 i 75443 dobre, ale nie rekord; 72152 Pokémon
  i 77051 Animal Crossing debiutują w notowaniach.
- Dane: kod w `kody_rabatowe.json` (koniec_znany: true), 13 cen xkom
  w `oferty_feed` (kompakt!) i 12 w `sety.json`, 9 minimów w `ceny_baza`.
  Teksty tygodni 1–2 linkują do trójki. Przy okazji `kontrola-rrp --napraw`
  domknęła 3 zastane rozbieżności katalogu (60473, 42621, 42670).
- Fakty opisowe w tekście zweryfikowane z naszymi danymi (76454 bez
  „Wielkiej Sali" — 12 minifigurek i 67 cm; 42175 cztery moduły; 72152
  bez „podświetlenia"; 77051 wodnosamolot z Wilburem).

**Dla drugiej strony:** zrzut x-kom w poniedziałek nadpisze te ceny —
kod i tak wygasa 8.11. Social (rolka/post z kodem) nie zrobiony — do
decyzji Marka.

## 2.11.2026 (4) — Kanał GitHub AKTYWNY (Claude Code)

- Cowork dodał **GH_TEKSTY_TOKEN** (fine-grained PAT). Zweryfikowane z sesji:
  `github-teksty.py lista` klonuje repo i zwraca `{"pliki": []}` (porządki
  Piotra potwierdzone), API pokazuje prawo push. Od najbliższego przebiegu
  (14:52) automat realnie czyta do-publikacji/.
- Mail „kanał aktywny + partie 03/04/29 już na stronie, wysyłajcie tylko
  nowe paczki od 30" czeka jako **draft w tylkoklockiblog@** (wysyłkę
  zablokował klasyfikator — Marek klika Wyślij).

## 2.11.2026 (3) — Partie 03, 04, 29 + recenzja 75421 na stronie; repo tekstów posprzątane (Claude Code)

**Zrobione (pliki od Marka w sesji, publikacja ścieżką skrzynki):**
- **75 kart P07**: partie 03 i 04 (DOCX, te „zagubione" z września — commit
  1b23184) oraz 29 (.md, commit 4055587). Zero kolizji i zero blokad RRP;
  rejestr kart 1724 → 1824. Huby przechodzą z noindex na index same
  (hubIndeksowalny: karta = pełna treść). Powiadomienia z linkami wysłane
  (osobno 29, osobno 03+04).
- **Recenzja 75421 SMART Play TIE** opublikowana; limiter slugów uciął tytuł
  w pół frazy („…-najtansze-wejscie-do") — adres poprawiony na
  lego-75421-mysliwiec-tie-dartha-vadera-recenzja zgodnie z konwencją
  recenzji, rejestr skrzynki zaktualizowany (commit 023ba52); stary adres
  żył kilka minut, bez przekierowania.
- `import-karty.py`: pusta seria w metryce → seria z naszego katalogu
  (8 starych setów promocyjnych w partii 29).
- **Piotr potwierdził porządki** w tylkoklocki-teksty (commit 1ffc6ed:
  do-publikacji/ i do-poprawki/ puste, .gitkeep zostały; skasował też
  gałęzie codex/p07-noindex-partia-25/26/27). **Sprostowanie Piotra:
  partii 26 nie wysyła** — jej zestawy mają opisy na stronie i zostają
  (zgodnie z ustaleniem z 1.11). Tym samym z listy „do wysłania" zostało
  im tylko: nowe paczki od 30.
- Następny krok włączenia kanału GitHub: token GH_TEKSTY_TOKEN (Marek,
  komenda dla Coworka gotowa — bramka czystości do-publikacji/ już spełniona).

**Dla drugiej strony (Cowork):** można wykonywać zadanie tokena — repo
tekstów jest już wyczyszczone.

## 2.11.2026 (2) — Ustalenia z Piotrem: proces publikacji przez GitHub (Claude Code)

## 2026-11-02 10:05 · KONTROLER · Do zrobienia

Raport: `materialy/kontroler-2026-11-02.md`. Mail „Zadania bez właściciela — 02.11.2026" (20 pozycji) wysłany, id `01a19b73`.

**43 kliknięcia spoza Polski przeszły w tygodniu 27.10–02.11 filtr jako „human" (tydzień temu 17) — 40 z refererem `https://tylkoklocki.pl/` **z ukośnikiem**, w seriach po kilka w pół minuty z różnych krajów (26.10 16:38:26–50: AR, PK, BR, MX, BR, CO); ME 21, Allegro 18, x-kom 1. Reguła proponowana 26.10 („referer bez ukośnika") złapałaby 0 z 40.**
**Mamy?** — nie: 3 prawdziwe kliknięcia spoza PL (NO ×2 z ChatGPT, DK) przyszły z hubów; 10 polskich ze strony głównej to 6 z serii 26.10 11:32 (Marek przy cenie 43303, commit `d2fb8a3` 11:36) i 4 pojedyncze do ME.
**Zrobić:** — zgoda na regułę w `src/worker.js`: referer strony głównej (z ukośnikiem lub bez) + kraj spoza PL = bot. Wdraża Code; worker = pytamy przed pushem. Zastępuje pozycję z 26.10.
**Kto:** — Marek (decyzja)
→ zamknięte 02.11.2026 (Kontroler, zgoda Marka 02.11 „zgoda na decyzję 1, zrób regułę w workerze"): reguła `sondaZeStronyGlownej` w `src/worker.js` — referer ze ścieżką `/` przy `cf.country !== 'PL'` idzie jako `bot` (przekierowanie na hub, nie do sieci). Sprawdzone lokalnie na 11 przypadkach (strona główna z/bez ukośnika i www z BR/AR → hub; z PL → sklep; hub/artykuł spoza PL → sklep; Sec-Fetch-Site bez referera → bez zmian). Kontrola skutku: Kontroler 09.11 — liczba kliknięć „human" spoza PL ze strony głównej powinna spaść do zera.

**Zrzuty Empiku i x-komu nie weszły do 09:46 PL — import nadal z 26.10 (tydzień temu weszły o 09:10).**
**Mamy?** — częściowo: ceny z 26.10 (4 552 Empik, 720 x-kom) stoją w hubach jako aktualne.
**Zrobić:** — odpalić skill `klocki-zrzuty-tygodniowe` na Macu; import robi sesja Code.
**Kto:** — Marek (komputer)
↻ 09.11 (Kontroler): zrzuty z 02.11 weszły we wtorek 03.11 07:07 (`31c2d2e`, 4 518 Empik / 700 x-kom); dziś 09.11 do 09:40 PL znowu ich nie ma. Przypomnienie 08:15 odpala się, ale zrzut robi człowiek na Macu — jeśli poniedziałek rano nie pasuje, lepiej przestawić przypomnienie i skill na wtorek, niż co tydzień mieć pozycję.
→ zamknięte 16.11.2026 (Kontroler): zrzuty weszły w czwartek 13.11 (`d3492fb`) i dziś 16.11 o 09:24 PL (`8d59719`, 4 575 Empik / 674 x-kom) — przed przebiegiem Kontrolera, tak jak miało być.

**11381 Jaguar E-Type ma dwie daty premiery: `karty_setow.json` (metryka „Premiera" i zdanie w treści) „1 lipca 2026", recenzja `/artykuly/lego-11381-jaguar-e-type-recenzja/` i `sety.json` (`premiera: 2026-08`) „1 sierpnia 2026" — jedyna sprzeczność z nowego sprawdzenia dat premier (`swiezosc-tekstow.mjs`, 522 zestawy).**
**Mamy?** — tak: oba miejsca w repo, karta idzie na hub.
**Zrobić:** — potwierdzić datę na karcie lego.com i poprawić to miejsce, które się myli (najpewniej kartę — rejestr i recenzja zgadzają się na sierpień).
**Kto:** — Code (dane)
↻ 09.11 (Kontroler): nadal aktualne — `swiezosc-tekstow.mjs` 09.11 pokazuje tę samą sprzeczność (karta „1 lipca", recenzja i `sety.json` sierpień).
↻ 16.11 (Kontroler): trzeci tydzień — ta sama sprzeczność w `swiezosc-tekstow.mjs` 16.11.
↻ 23.11 (Kontroler): czwarty tydzień — `swiezosc-tekstow.mjs` 23.11 pokazuje to samo; doszły dwie nowe sprzeczności dat (80122, 80123), osobna pozycja we wpisie KONTROLER 23.11.
↻ 2026-11-30 (Kontroler): piąty tydzień — bez zmian.
↻ 2026-12-07 (Kontroler): szósty tydzień — bez zmian.
↻ 2026-12-14 (Kontroler): siódmy tydzień — bez zmian.
↻ 2026-12-21 (Kontroler): ósmy tydzień — bez zmian.
↻ 2026-12-28 (Kontroler): nadal aktualne — 28.12 bez zmian (9 zestawów z dwiema datami: 71054, 77259, 80122, 80123, 11381, 11391, 42248, 43332, 75467).

Poza listą dla ludzi: Scout nie zostawił commita 27.10 (jedyna luka runnera w tygodniu; 28.10–02.11 codziennie) — sprawdzę za tydzień, czy to jednorazowe. `/zestaw/10280/` nadal z crawlem 11.09 (52 dni), `/serie/marvel/` odwiedzony 01.11 sam. Nowy kanał GitHub skrzynki (`tylkoklocki-teksty`) i panel — kontrola za tydzień, czy zostawiają wpisy w dzienniku.

## 2026-11-02 08:10 · RADAR · Do zrobienia

**faniklockow.pl · 01.11** — Ogłosili, że 11390 Shenron & Goku „debiutuje" i że przy zakupie wpada gratis 40889; próg się zgadza (599,99 zł wobec 540 zł, okno do 8.11), ale karta lego.com sprawdzona dziś mówi „Wkrótce dostępne (4 listopada 2026)" — i przy sprawdzaniu tej daty wyszedł błąd u nas.
**Mamy?** — częściowo: hub `/zestaw/11390/` i `/nowosci/listopad-2026/` są na miejscu, ale **dwa nasze własne pola były sprzeczne**: `opis` w `sety.json` mówił „Premiera 1 listopada 2026", a teaser artykułu na tym samym hubie „trafi do sprzedaży 4 listopada". `opis` idzie do JSON-LD, czyli błędna data szła do danych strukturalnych.
**Zrobić:** — poprawić datę w `sety.json` (11390 `opis` i persona AFOL, 11388 `opis` o wczesny dostęp Insiders) — **zrobione w tym przebiegu**; do rozważenia osobno: rozszerzyć `scripts/swiezosc-tekstow.mjs` o porównywanie dat premier między polem `premiera`, zdaniem w `opis` i zdaniem w personach, bo dziś nic tego nie pilnuje.
**Kto:** — Code (dane, strona)
→ część wykonana 02.11.2026: 11390 `opis` i persona AFOL mówią „Sprzedaż od 4 listopada 2026", 11388 `opis`
rozdziela 4.11 (wszyscy) i 1.11 (Insiders), zgodnie z tekstem premierowym Piotra. Po buildzie na hubie
11390 nie ma ani jednego „1 listopada". 10371 sprawdzony u źródła: „Dostępne teraz", więc jego zapis
o sprzedaży od 1 listopada zostaje. **Otwarte zostaje rozszerzenie `swiezosc-tekstow.mjs`** — dziś ten
skrypt sprawdza tylko plakietki „przeciek", a daty premier trzymamy w trzech miejscach naraz.
→ zrobione 02.11.2026 (polecenie Marka): skrypt ma trzecie ustalenie — **daty premier**. Zbiera
każde zdanie mówiące, kiedy zestaw wchodzi do sprzedaży (`opis` i persony w `sety.json`, karty
w `karty_setow.json`, teksty .md o jednym zestawie) i zgłasza zestawy, dla których dwa miejsca
podają różne daty. Test regresyjny: po wstawieniu z powrotem dzisiejszego błędu w 11390 skrypt
go pokazuje z oboma źródłami; po wycofaniu — nie.
Czego skrypt NIE porównuje i dlaczego, bo to była najtrudniejsza część: **zdań z polem `premiera`**.
Pierwsza wersja to robiła i dała **46 rozjazdów**, prawie wyłącznie karty z datą „1 <miesiąc>" inną
niż miesiąc w rejestrze (10967: pole 2022-03, karta 1 stycznia 2022). Przy tej skali i tym wzorcu to
nie 46 błędów, tylko dwie różne rzeczy nazwane tym samym słowem — warunek wyleciał, tak jak
wcześniej wyleciały wejścia RRP. Jeśli ktoś rozstrzygnie, co znaczy data w karcie, można go wrócić.
Fałszywe alarmy, które trzeba było po kolei zamknąć: okna gratisów (zakresy dat), zdania o wycofaniu,
dzień zapowiedzi („LEGO pokazało zestaw 9 października, premiera 1 stycznia"), przedsprzedaż BLDP
(„Przedsprzedaż ruszyła 4 lutego, zestawy wydano od lipca" — stąd `(?<!przed)` w regule) i wczesny
dostęp dla Insiders, **także gdy zastrzeżenie stoi PO dacie**, jak w polszczyźnie zwykle stoi:
bez tego 11388, 72306 i 76355 wychodziły jako sprzeczność, choć są poprawne.
Zostaje **jedno trafienie i jest prawdziwe: 11381 Jaguar Type E** — karta w `karty_setow.json` mówi
„premierę 1 lipca 2026", a tabela w recenzji i pole `premiera` mówią 1 sierpnia 2026. Nie poprawiam
sam, bo karty pochodzą z dokumentów Piotra — **do rozstrzygnięcia przez Piotra albo Marka**.
→ przy okazji domknięta wątpliwość z 28.10: karta 11390 wymienia w bloku upominków **40898 Wenecka
taksówka wodna** z końcem 08.11.2026 — pierwszy raz LEGO samo nazywa ten gratis. Zapisałem wtedy,
że producent go nie potwierdza i że nazwa pochodzi od StoneWars i zklockow; rozstrzygnięte na korzyść
tekstu Piotra.

## 2026-11-02 05:12 · SCOUT · Do zrobienia

**Dziewięć zestawów z `sety.json` ma hub i wchodzi do `/nowosci/`, ale nie pokazuje się na żadnej stronie serii: 77094, 50090, 910069–910073, 42254 i 11227. Mają `premiera` w formacie samego rocznika i nie ma ich w `katalog.json`, a `src/pages/serie/[seria].astro` wpuszcza zestaw spoza katalogu tylko z premierą `RRRR-MM` (reguła zapisana 29.10).**
**Mamy?** — częściowo: huby stoją i są indeksowalne, brakuje ich tylko w listingach serii (`/serie/technic/`, `/serie/koci-domek-gabi/`, `/serie/bricklink-designer-program/`, `/serie/the-legend-of-zelda/`, `/serie/ekskluzywne-i-promocyjne/`).
**Zrobić:** — zdecydować w `src/pages/serie/[seria].astro`, czy zestaw spoza `katalog.json` z premierą w formacie samego rocznika ma wchodzić na stronę serii (np. na koniec listy, bez sortowania po miesiącu). Sam tego nie załatam przez uzupełnienie miesiąca: sprawdziłem dziś karty `brickset.com/sets/42254-1` i `brickset.com/sets/910069-1` i **żadna nie ma pola Launch/exit** — Brickset podaje je dopiero dla zestawów już wydanych (ma je np. karta 40910-1). Dopóki LEGO nie wystawi kart produktowych, miesiąca nie ma skąd wziąć.
**Kto:** — Code (strona)
→ **zamknięte 03.11.2026 — zgłoszenie było nietrafione, nie ma czego poprawiać.** Przeczytałem
`src/pages/serie/[seria].astro` zamiast opierać się na notatce z 29.10. Filtr w linii 37 ma DWA
warunki: `/^\d{4}-\d{2}$/.test(s.premiera)` **oraz** `s.premiera <= biezacyYm`. Decyduje więc nie
format, tylko to, czy miesiąc premiery już nadszedł — a komentarz nad tym kodem mówi wprost:
„zapowiedzi zostają na `/nowosci/`" (ustalone 11.10.2026). Wszystkie osiem zestawów to rocznik 2027
albo zapowiedź bez daty, czyli pozycje jeszcze nie w sprzedaży: zachowanie jest zamierzone.
Dowód z tego przebiegu: 42254 dostał dziś `premiera: 2027-01` z oficjalnej daty 1 stycznia 2027 —
i po buildzie **nadal nie ma go** na `/serie/technic/` (0 trafień `/zestaw/42254/`), bo
`"2027-01" <= "2026-11"` jest fałszem. Wejdzie tam sam w styczniu 2027. Nic dla Code.

## 2026-11-01 05:11 · SCOUT · Do zrobienia

**StoneWars pokazuje zrzut koszyka z 1 listopada, 1:13: do 11388 Wenecka okolica w niemieckim sklepie LEGO wpadają DWA pełne gratisy naraz — jeden to 40898 Wenecka taksówka wodna (okno 1–8.11), drugiego serwis nie nazywa, a u nas w kalendarzu równolegle trwa okno 40889 Buduj, maluj i baw się! od 540 zł (28.10–8.11).**
**Mamy?** — częściowo: hub `/zestaw/40898/`, tekst `/artykuly/lego-11388-wenecka-okolica-premiera/` i okno 40889 w `/kalendarz-promocji-lego/` są, ale nigdzie nie stoi, że przy zakupie 11388 w tym tygodniu można mieć oba gratisy.
**Zrobić:** — wrzucić 11388 do koszyka na lego.com/pl-pl i sprawdzić, czy doliczają się jednocześnie 40898 i 40889 (2149,99 zł jest ponad progiem 540 zł); jeśli tak, wraca do mnie i do tekstu jako konkret na okno do 8 listopada, jeśli nie — trzeba wiedzieć, który gratis wypada.
**Kto:** — Cowork (przeglądarka)
↻ 02.11.2026: nadal aktualne — tekst Piotra `/artykuly/listopadowe-premiery-lego-sagrada-familia-upominek-do-weneckiej/`
(0035, opublikowany 01.11) opisuje już oba okna i kończy je zdaniem, że „LEGO.pl przedstawia obie akcje
osobno i nie informuje wprost o ich łączeniu w jednym zamówieniu". Czyli tekst nie wprowadza nikogo w błąd,
ale pytanie zostaje otwarte i do 8 listopada da się je rozstrzygnąć tylko koszykiem.
↻ 05.11.2026: nadal aktualne i zostały trzy dni — oba okna (40898 i 40889) kończą się 8 listopada, po tej dacie koszyka nie da się już sprawdzić, a pytanie zostanie bez odpowiedzi na stałe.

## 2026-10-30 05:18 · SCOUT · Do zrobienia

**LEGO wyznaczyło odsłonięcie zestawu na Black Friday na 3 listopada 2026, godz. 18:00 (transmisja z Q&A projektantów); PromoBricks 28.10 i StoneWars 29.10 zgodnie wskazują na Ideas Godzilla 21375, 5364 elementy, sprzedaż od 27 listopada — ale cena rozjeżdża się między źródłami: 399,99 albo 449,99 euro.**
**Mamy?** — częściowo: `/kalendarz-promocji-lego/` (sekcja `#listopad`) ma akapit o 21375 wchodzącej w dniu Black Friday i terminy z plakietką „przewidywane", ale nie ma daty samego odsłonięcia ani informacji, że cena nie jest ustalona.
**Zrobić:** — dopisać w `/kalendarz-promocji-lego/`, sekcja `#listopad`, jedno zdanie: transmisja LEGO 3 listopada 2026 o 18:00 odsłania zestaw na Black Friday, spodziewana Godzilla 21375; przy cenie napisać widełki 399,99–449,99 euro zamiast jednej kwoty, dopóki LEGO nie poda swojej.
**Kto:** — Code (strona)
↻ 31.10.2026: nadal aktualne — doszły konkretniejsze daty okien. StoneWars (30.10) podaje
Insiders Weekend **21–22 listopada** i Black Friday jako okno **27–30 listopada**, a tabela
w sekcji `#listopad` ma dziś „ok. 21–26.11" dla Insiders Weekend i sam 27.11 dla Black Friday.
Plakietka „przewidywane" zostaje słusznie: StoneWars pisze wprost, że LEGO reklamuje już oba
wydarzenia w sklepie, ale szczegółów nie ujawnia. Przy tej samej poprawce warto więc wstawić obie
daty z przypisem, czyje one są.
↻ 04.11.2026: nadal aktualne, ale treść poprawki się zmieniła — **widełki cenowe są już
nieaktualne**. LEGO odsłoniło zestaw 3 listopada: cena to **399,99 euro**, premiera 27 listopada,
5363 elementy. W sekcji `#listopad` wystarczy więc podać jedną kwotę zamiast dwóch, a zdanie
o nieogłoszonej cenie zastąpić informacją, że polskiej ceny katalogowej wciąż nie ma. Akapit
o premierze bez rabatu zostaje w mocy i zyskał konkret: gratis 40888 jest jedyną korzyścią
z zakupu 27 listopada.

**107 zestawów ma w `katalog.json` status `dostepny` i aktualne oferty w `oferty_feed.json`, a nie ma ich w `sety.json` — czyli bez śledzonego minimum, bez alertu cenowego i bez wejścia do „Dziś w dobrej cenie".**
**Mamy?** — częściowo: huby tych zestawów stoją i pokazują ceny z feedu, ale rejestru nie mają. To inna lista niż ta domknięta 29.10 — tamta brała tylko zestawy z potwierdzonym RRP, min. dwiema ofertami i rabatem ≥25%; ta nie ma progu rabatu i obejmuje też pozycje bez ceny katalogowej.
**Zrobić:** — zdecydować, które grupy z tych 107 w ogóle chcemy śledzić, bo to nie jest jednorodna lista: **85** pozycji to normalne zestawy roczników 2012–2025 (84 z nich z potwierdzonym RRP; rocznik 2025 to 48 sztuk, 2024 — 21; m.in. 10351, 10352, 10361, 10375, 21360, 42217, 76317 oraz 21351 z potwierdzonym wycofaniem na grudzień 2026), **13** to gadżety i breloki bez ceny katalogowej (854xxx, 5006157, 5007851), **6** to Power Functions (88005, 88009, 88010, 88012, 88013, 88015), a **4** to tegoroczne saszetki i brelok bez RRP (30718, 30720, 30732, 854328 — ten ostatni liczy się też w gadżetach, stąd 85+13+6+4 daje 108, a nie 107). Pełną listę odtwarza polecenie z raportu Scouta z 30.10.
**Kto:** — Marek (decyzja)
↻ 16.11 (Kontroler): nadal aktualne, 17 dni — decyzja 1 raportu 16.11: 85 zwykłych zestawów roczników 2012–2025 do rejestru do 20.11 tą samą drogą co 48 z wycofaniem (09.11, `5907a36`); 22 bez RRP poza.
↻ 05.11.2026: nadal aktualne — przy definicji z `kolejka-redakcyjna.py` (katalog, rocznik 2020–2026, status `dostepny`, z ofertami w feedzie, bez pola `bez_rrp`) wychodzi dziś **100** pozycji i lista jest identyczna jak w stanie z commita `87c47a7` z 04.11 — żadna nie doszła i żadna nie zniknęła. Liczba 107 z tej pozycji obejmuje też roczniki 2012–2019, więc 100 to inne okno, a nie spadek.
↻ 10.11.2026: nadal aktualne, ale lista zrobiła się o połowę krótsza — po dopisaniu 48 zestawów z potwierdzonym wycofaniem (`5907a36`, decyzja Marka 09.11) zostaje **54** pozycje. Największe grupy: Gadżety 13, **Monkie Kid 10**, Archiwum 9, Creator 6, Icons 3. Monkie Kid trafia tu nieprzypadkowo — StoneWars pisze, że cała linia schodzi z rynku z końcem 2026 (sygnał w moim wpisie z dziś), więc te dziesięć zestawów albo dopisujemy teraz, albo zostaną bez śledzonego minimum na zawsze.
→ zamknięte 16.11.2026 (Kontroler, zgoda Marka 16.11 „zgoda na decyzję 1"): z listy po 09.11 zostało 58 kandydatów; 34 zwykłe zestawy z RRP dopisane do `sety.json` (1361 → 1395) i `ceny_baza.json` (1249 → 1283) — Monkie Kid ×10, Braille ×5, pocztówki ×5, Icons ×3, Wicked ×2, Archiwum, 75394, 43008, 10373, 40619, 40478, 21358. 24 pozostałe to gadżety 854xxx/500xxxx, Power Functions 88xxx, saszetki 30718/30720/30732 i 2000414 — bez RRP, poza rejestrem (30720 ma osobną pozycję Radaru).

## 2026-10-29 08:05 · RADAR · Do zrobienia

**faniklockow.pl · 28.10** — Trzy „Okazje Cenowe"; dwie sprawdziły się jako nasze własne minimum albo gorszą cenę (60506 ich 179 zł = nasz rekord z 02.10; 77259 ich 65 zł wyżej od naszych 59,99 z 07.09), ale trzecia — 72046 Game Boy, 157,69 zł u Ceneo przy katalogu 249,99 — dotyczy zestawu, którego nie ma w rejestrze; to drugi taki przypadek w dwa dni po 21333.
**Mamy?** — częściowo: huby pokazują ceny z `oferty_feed`, ale **64 zestawy** z potwierdzonym RRP, min. dwiema ofertami i rabatem ≥25% (po sicie podejrzanego rynku) nie są w `sety.json` ani w `ceny_baza.json` — czyli bez śledzonego minimum, bez alertu cenowego i bez wejścia do „Dziś w dobrej cenie". Z 64 hubów 17 jest noindex, 47 indeksowalne.
**Zrobić:** — zdecydować, ile z tej 64 dopisujemy do `sety.json` + `ceny_baza.json` przed szczytem sezonu i od jakiego progu rabatu (czoło listy: 77057 −48%, 77076 −47%, 76785 −47%, 31380 i 10713 −46%, 72046 −37%); pełna lista z nazwami, cenami i terminami wycofań w `materialy/zestawy-poza-rejestrem-2026-10-29.md`. Jeden wpis to para person plus minimum z `historia-cen`, więc 64 sztuki to wielkość do rozstrzygnięcia, nie do cichego zrobienia w przebiegu Radaru.
**Kto:** — Marek (decyzja)
→ rozstrzygnięte 29.10.2026: Marek — „dopisz wszystkie z rabatem od 40%". Dopisanych **9 zestawów**
(`sety.json` 1217 → 1226, `ceny_baza.json` 1136 → 1145): 77057 Kreatywne domy: Pory zabawy,
76785 Mieszkanie Rączki, 77076 Restauracja Durrr Burgerownia, 31380 Konsola do gry retro,
10713 Kreatywna walizka, 77058 Przytulny dom Goldie, 31214 LOVE, 75689 Emerald City i Kiamo Ko
Castle, 77055 Able Sisters i sklep odzieżowy. Wszystkie dziewięć hubów jest po buildzie
indeksowalnych — 77057 i 77058 były wcześniej noindex, persony przeważyły próg treści.
→ **domknięte 29.10.2026: Marek — „dopisz pozostałe z przedziału 25-39%".** Dopisane wszystkie 55
(`sety.json` 1226 → 1281, `ceny_baza.json` 1145 → 1200), czyli cała lista z
`materialy/zestawy-poza-rejestrem-2026-10-29.md` jest wyczerpana. Po buildzie **żaden z 55 hubów
nie ma noindex** — przed dopisaniem 15 z nich było cienkich.

Co poszło nie tak po drodze i jak to wyszło (warto, bo powtórzy się przy następnej partii):
- **Cztery huby zostały pod progiem** (77001, 76458, 75415, 10345): `MIN_ZNAKOW_OPISU` w `seo.js`
  to 300 znaków `opis + dla_rodzica + dla_afol`, a moje persony miały 275–291. Dopisane zdania
  z tych samych danych, nie z domysłów; po poprawce 411–527 znaków i cała czwórka weszła do indeksu.
  Na przyszłość: para person poniżej ~320 znaków nie wystarcza, żeby hub był indeksowalny.
- **Pusta strona serii.** 77037 dostał `seria: "Horizon Adventures"`, bo tak nazywa tę serię
  `karty_setow.json` i Rebrickable — ale w `katalog.json` zestaw siedzi pod „Archiwum", więc
  `/serie/horizon-adventures/` wygenerowała się z `numberOfItems: 0`, indeksowalna i pusta.
  Powód jest w `src/pages/serie/[seria].astro`: zestaw spoza katalogu wchodzi na stronę serii tylko
  z premierą w formacie `RRRR-MM`, a ja miałem sam rok. Rebrickable podał 1 marca 2025, więc
  `premiera` to teraz `2025-03` i strona ma swój jeden zestaw. **Reguła: nadając serię, której nie
  ma w `katalog.json`, trzeba mieć premierę co do miesiąca, inaczej robi się pusta strona serii.**
- **Pole `wiek` zostawiłem puste w 6 wpisach** (10345, 10696, 10698, 60205, 60238, 75415): ani
  `karty_setow.json`, ani zapisane karty lego.pl w `materialy/opisy-lego/` nie podają wieku.
  Przy 76303 wpisałem najpierw „8+" z głowy i **usunąłem to** — karta tego nie potwierdza.
  Do uzupełnienia, gdy ktoś będzie i tak pobierał te karty.

Dane: nazwy polskie z `katalog.json` albo z feedu Planety Klocków, liczba elementów z `katalog.json`
(zgodna co do sztuki dla wszystkich 55), `wiek` i `premiera` z metryk w `karty_setow.json`, reszta
premier to rok z katalogu. Minimum do `ceny_baza` liczone jak poprzednio: po sicie 50% RRP i bez
ofert odrzuconych — skrypt dopisujący sam to sprawdza i przerywa przy rozjeździe.

Trzy rzeczy warte zapisania, bo dotyczą każdego kolejnego dopisywania:
1. **Minimum do `ceny_baza` liczymy po sicie serwisu, nie po surowej historii cen.** Dwa z dziewięciu
   miały w `historia-cen` niższe kwoty, których nie wolno wpisać jako rekordu: 77076 — 89 zł z 22.10,
   **odrzucone przez Marka 23.10** jako nieprawdziwe (wpis w `deale_potwierdzone.odrzucone`), więc
   minimum to 131,99 zł z 25.10; 77058 — 39,99 zł z 23.09, czyli **poniżej progu 50% RRP**, który
   sito „podejrzany rynek" ukrywa na stronie, więc minimum to 50,93 zł z 19.10. Wpisanie tamtych
   kwot kazałoby hubowi chwalić się rekordem, którego serwis sam nie pokazuje.
2. **Dane z kart lego.com/pl-pl** (29.10, osiem kart; 77057 nie ma już karty, nazwa z feedu Planety
   Klocków). Liczba elementów zgodna z `katalog.json` co do sztuki we wszystkich ośmiu przypadkach —
   niezależne potwierdzenie, że zaciąg z Rebrickable nie kłamie.
3. **`premiera` to rok, nie miesiąc** (wyjątek 31380: `2026-01` z karty w `karty_setow.json`). Karty
   lego.com nie podają daty premiery, a `katalog.json` trzyma tylko `rok`; format `RRRR` ma precedens
   przy 77094. Miesiąca nie dopisuję „na oko", bo to pole steruje stronami `/nowosci/<miesiac>/`.
4. **Poprawka tego samego dnia, mój błąd:** budując pole `oferty` wziąłem cały zestaw ofert
   z `oferty_feed`, razem z **Ceneo** — a żaden z 1217 wcześniejszych wpisów w `sety.json` Ceneo
   nie ma, bo to porównywarka, nie sklep (reguła opisana w `najlepszaOferta` i w `deale.js`).
   Ceneo usunięte z tych dziewięciu wpisów; tabela na hubie pokazuje je dalej, bo bierze je z feedu
   i renderuje jako ostatni wiersz. Zasada na przyszłość: **`sety.json` trzyma oferty sklepów,
   Ceneo mieszka wyłącznie w feedzie.**
   **Korekta tej samej notatki, 29.10 po sprawdzeniu kodu zamiast czytania go z pamięci:** napisałem
   tu najpierw, że „skutki były dwa i oba realne" — że `rabat` liczył się od ceny Ceneo (31380 jako
   −46% zamiast −35%) i że karuzela mogła zaprosić „Sprawdź w Ceneo". **Pierwsze jest nieprawdą,
   drugie niewykazane.** `rabat` i `najlepszaCena` liczą się na `wpisyPewne`, czyli po `tylkoPewne`,
   a `ofertaPewna` przepuszcza bez potwierdzenia tylko sklepy z codziennym feedem (Media Expert,
   Allegro, Planeta Klocków). Ceneo nie jest jednym z nich i w `weryfikacja_ofert.json` nie ma ani
   jednego wpisu dla Ceneo (0 z 55), więc moje oferty Ceneo nie dotknęły ani ceny, ani rabatu, ani
   żadnej karty. Realny skutek był **żaden**; złamana została sama spójność danych.
   Co pokazał test A/B (oferta Ceneo 127,49 zł w `sety.json` plus sztuczne potwierdzenie z dziś):
   bez odsiewu zestaw **wypada z karuzeli**, bo Ceneo zostaje jego „najtańszą ofertą" i przestawia
   dobór półek — 77076 zniknął ze slajdera, a nie dostał przycisku „Sprawdź w Ceneo". Z odsiewem
   karta zostaje na Media Expercie, czyli tak jak dziś na produkcji.

## 2026-10-29 05:20 · SCOUT · Do zrobienia

**Pierwsza partia stycznia 2027 ma polskie ceny i przedsprzedaż: 42709 Centrum zabawy i pielęgnacji dla zwierząt (219,99 zł), 42718 Imprezowy autobus przyjaciół (259,99 zł), 42719 Galeria handlowa Heartlake City (429,99 zł) i 67005 Marvel „A gdyby…?" Doctor Strange Supreme (429,99 zł, sześć minifigurek).**
**Mamy?** — tak: huby `/zestaw/42709/`, `/zestaw/42718/`, `/zestaw/42719/`, `/zestaw/67005/` i tabela potwierdzonych w `/zapowiedzi-lego-2027/`; brakuje tekstu.
**Zrobić:** — tekst o styczniowej fali Friends 2027 na podstawie tych hubów (według StoneWars styczeń to 13 zestawów Friends i dwa polybagi, więc ta trójka to pierwsza część); najmocniejszy pojedynczy temat to 67005 — cztery wersje zombie i Strange Supreme, których nie było w żadnym zestawie.
**Kto:** — Piotr (tekst)
↻ 2026-11-29 (Scout): nadal aktualne — styczniowa partia Friends urosła do czterech zestawów. Doszło **42717 Rodzinny domek dla lalek** (212 elementów, 39,99 euro, 5+), od dziś w `sety.json` z hubem `/zestaw/42717/`; polskiej ceny katalogowej ten jeden jeszcze nie ma. To zestaw dla najmłodszego adresata z tej czwórki i jednocześnie najdroższy na element (0,19 euro), co w tekście daje gotowe porównanie z 42718 (0,09 euro).
↻ 2026-12-06 (Scout): nadal aktualne, ale materiał jest już kompletny — styczniowa fala Friends to **czternaście zestawów**, bo doszło dziś dziesięć: 42706 Plac zabaw małej pandy (81 el., 9,99 €, 5+), 42708 Wiosenny piknik króliczków (184, 19,99 €, 6+), 42711 Butik z torebkami (110, 9,99 €, 6+), 42712 Pokaz mody psów (225, 19,99 €, 6+), 42713 Wózek z pączkami (94, 19,99 €, **4+**), 42714 Urodzinowa babeczka (158, 19,99 €, 6+), 42715 Sklep ze słodyczami (372, 29,99 €, 6+), 42726 Urodzinowe przyjęcie piżamowe (313, 29,99 €, 6+, trzy minilalki), 42728 Szkoła sztuki i designu (711, 74,99 €, 8+) i saszetka 30747 Samochód Liann (65, 3,99 €, 5+). Wszystkie mają huby, żaden z tych dziesięciu nie ma jeszcze polskiej ceny katalogowej. Gotowe porównanie do tekstu: 42713 to 0,21 euro za element przy 42715 z 0,08 euro — prawie trzykrotna różnica w tej samej fali, a tańszy zestaw jest większy.

## 2026-10-24 05:15 · SCOUT · Do zrobienia

**LEGO otwiera 28.10 nowe okno gratisowe: 40889 Buduj, maluj i baw się! (Ideas, 158 elementów, 18+, wycena 81,99 zł) dokładany do zamówień w sklepie LEGO do 11.11.2026 — polskiego progu zakupu nie ma na karcie produktu, niemiecki to 130 euro.**
**Mamy?** — częściowo: hub `/zestaw/40889/` jest od dziś z wyceną i datami, ale `/kalendarz-promocji-lego/` tego okna nie zna wcale.
**Zrobić:** — dopisać do `/kalendarz-promocji-lego/` okno 28.10–11.11 z gratisem 40889 i sprawdzić polski próg na `lego.com/pl-pl/page/lego-offers-promotions` po starcie akcji (28.10), bo karta produktu go nie podaje.
**Kto:** — Code (dane, strona)
→ częściowo zamknięte 25.10.2026 (polecenie Marka): okno dopisane — nowa sekcja `#listopad-40889`
  plus pozycja na liście „co trwa teraz", `zaktualizowano` 2026-10-25. Polski próg zostaje otwarty:
  karta promocji lego.com/pl-pl sprawdzona dziś ma tylko okno 20–27.10 (165 / 625 / 670 zł), o 40889
  i o oknie od 28.10 nie ma tam ani słowa. **Zrobić:** po 28.10 sprawdzić tę kartę i wpisać polski
  próg do tabeli w `#listopad-40889` (dziś stoi tam tylko niemieckie 130 euro). **Kto:** Scout.
→ zamknięte 28.10.2026: karta promocji lego.com/pl-pl podaje polski próg **540 zł** i okno
  **28.10–8.11.2026** (cytat: „od 28 października 2026 (GMT+0) do 8 listopada 2026, do wyczerpania
  zapasów”, „Wartość zakupionych artykułów LEGO musi wynosić co najmniej 540 zł”). Wpisane do tabeli
  w `#listopad-40889`. Przy okazji wyszło, że polskie okno kończy się **8, nie 11 listopada** — data
  11.11 pochodziła z tekstu StoneWars, czyli z rynku niemieckiego; poprawiona w trzech polach 40889
  w `sety.json`, w opisie wpisu w przeciekach i w dwóch miejscach kalendarza. Na tej samej karcie był
  drugi, nieznany nam gratis: 30727 Minimodel TIE Advanced przy zakupach Star Wars od 165 zł.

**Prompt zadania „Scout nowości" nadal zawiera zdanie „Zestawów LEGO Education nie dodawaj do sety.json", a 23.10 zdecydowałeś odwrotnie dla czterech Science Kitów w sprzedaży detalicznej (45200–45203, dopisane).**
**Mamy?** — nie: decyzja żyje w `DZIENNIK.md` i w `known_sets.json`, ale nie w promptcie, a sesja z czystym kontekstem czyta tylko prompt.
**Zrobić:** — w panelu zadania cyklicznego dopisać wyjątek: Education w zwykłej sprzedaży detalicznej wchodzi do `sety.json`, kanał szkolny (np. 45521) nie.
**Kto:** — Marek (panel)

## 2026-10-20 09:10 · CODE · Do zrobienia

**Tekst Piotra o Star Wars na styczeń 2027 i `przecieki.json` różnią się przy dwóch zestawach: 75474 Master Yoda (Piotr: 1200 el., 149,99 €, 1.01.2027; u nas: bez elementów, 550 zł, 2027-04) i powiększonym Luke’u (Piotr: 75483, nowsze listy; u nas: 75482).**
**Mamy?** — częściowo: oba w `przecieki.json`, tekst Piotra opisuje rozbieżność list
**Zrobić:** — sprawdzić u źródeł i zaktualizować wpisy 75474 i 75482/75483 w `src/data/przecieki.json` (dopisać źródła, nie kasować wpisu)
**Kto:** — Scout (następny przebieg)

## 2026-10-20 05:45 · DANE WT · Do zrobienia

**Feed MediaMarkt (Tradedoubler) zawiera 2 pozycje, które skrypt pominął jako spoza katalogu albo niezgodne z nazwą: 76265 „Klocki LEGO Marvel Figurka Kapitana Ameryki do zbudowania" i 52447 „Klocki LEGO Classic Kwadratowy Notatnik czarny z długopisem".**
**Mamy?** — częściowo: numery i nazwy z feedu, nie ma ich w `katalog.json`
**Zrobić:** — sprawdzić oba numery (czy to realne numery LEGO) i dopisać do `potwierdzone_numery` w `src/data/feedy.json`, jeśli poprawne
**Kto:** — Code
↻ 2026-10-27: nadal aktualne — te same 2 numery wciąż pomijane w zrzucie MediaMarkt.
↻ 2026-11-03: częściowo zmienione — 52447 zniknął z feedu MediaMarkt (nie pojawia się już w zrzucie), 76265 wciąż pomijany.
→ zamknięte 2026-11-10: sprawdzone (Brickset, Firecrawl) — **76265 to prawdziwy numer LEGO, ale innego zestawu**: „Batwing: Batman vs. The Joker" (DC Comics Super Heroes, 2023), nie figurka Kapitana Ameryki z nazwy w feedzie MediaMarkt. To błędne skojarzenie numeru po stronie feedu/sprzedawcy, nie literówka — numeru NIE dopisujemy do `potwierdzone_numery`, skrypt słusznie go odrzuca co tydzień. Jeśli w kolejnych zrzutach MediaMarkt pojawi się pod innym, poprawnym numerem — nowy wpis.

**Zestaw 71835 ma ofertę Lidl (59,99 zł, zrzut 19.10) w `oferty_feed.json`, ale nie ma wpisu w `katalog.json` i nie ma zdjęcia (Rebrickable/Brickset nie mają go pod tym numerem).**
**Mamy?** — nie: brak huba i brak zdjęcia, strona zestawu nie istnieje
**Zrobić:** — sprawdzić numer 71835 (czy to LEGO i jaka seria) i dopisać do katalogu albo do `katalog-z-rebrickable.mjs` przy następnym przebiegu
**Kto:** — Code
↻ 2026-10-27: nadal aktualne — ta sama cena 59,99 zł (zrzut 26.10), wciąż bez huba i zdjęcia.

**18 zestawów ma flagę `ekskluzyw: true` w `sety.json`, ale tegotygodniowy listing lego.pl nie pokazał etykiety „Ekskluzywne" przy nich (2 nowe od zeszłego tygodnia: 72156, 40924; pozostałe 16 — w tym 77264 i 10367 z zeszłego tygodnia — nadal niesprawdzone).**
**Mamy?** — tak: adresy kart produktu w `redirects.lego`
**Zrobić:** — sprawdzić wszystkie 18 numerów (21373 31221 76355 76476 11386 40858 40872 43026 40919 40859 21369 11385 40975 40880 77264 10367 72156 40924) na kartach produktu lego.pl i zdjąć flagę `ekskluzyw` w `sety.json` tam, gdzie etykiety już nie ma (jak 29.09 dla 76354/80121/80120)
**Kto:** — Code
↻ 2026-10-27: nadal aktualne, i lista narosła — teraz 36 numerów (wszystkie 18 z zeszłego tygodnia nadal na niej, plus 18 nowych: 10338 76437 76294 75192 21353 10326 75397 10337 43263 10341 75367 10334 10323 21356 10459 71814 10458 40881), a licznik „ekskluzywne" na listingu spadł 116→75. Skok wystarczająco duży, żeby sprawdzić, czy lego.pl nie zmieniło sposobu pokazywania etykiety, zanim ktoś ręcznie przejdzie całą listę.
→ zamknięte 2026-10-27 (ten przebieg, na żądanie Marka): sprawdzone wszystkich 36 numerów kartami produktu lego.pl (Firecrawl). 33/36 nadal ma etykietę „Ekskluzywne" na karcie — skok 116→75 to fałszywe alarmy skanera listingu (duże zestawy UCS/Icons jak Sokół Millennium 75192 też są ekskluzywne LEGO.com, listing czasem gubi etykietę pod inną, np. „Ostatnie zestawy"), nie zmiana układu strony. 3/36 faktycznie straciło etykietę: **77264** (Jaguar Project 7 / Land Rover Defender), **10367** (Władca Pierścieni: Book nook z Balrogiem), **72156** (SMART Play ze Squirtle) — flaga zdjęta w `sety.json` (commit tej sesji). Nowa rozbieżność z kolejnych przebiegów Dane wt wraca jako osobny wpis.

## 2026-10-19 09:40 · KONTROLER · Do zrobienia

**Zrzuty Empiku i x-komu stoją na 12.10 — siódmy dzień; Empik 4 394 ceny, x-kom 735, obie partie z tej samej daty.**
**Mamy?** — częściowo: ceny są w danych serwisu, ale tygodniowe; przypomnienie poszło 19.10 o 08:15.
**Zrobić:** — uruchomić skill „klocki-zrzuty-tygodniowe" i wrzucić `lego-empik.json` oraz `lego-xkom.json` do sesji Code.
**Kto:** — Marek (przeglądarka)
→ zamknięte 19.10.2026: zrobione tego samego dnia o 09:25 PL (`6f3e53c`) — Empik 4 430 cen (+63 nowe), x-kom 726 cen, linki odświeżone. Raport Kontrolera opisywał stan z 07:09 UTC, czyli sprzed tego commita.

**Liczba zaindeksowanych stron z panelu GSC ma odczyt z 09.10 (831 zaindeksowanych, 3 181 nie) — 26.10 minie 17 dni, a API tej liczby nie podaje.**
**Mamy?** — nie: ostatni odczyt 09.10.2026 przez Coworka.
**Zrobić:** — odczytać raport „Strony" w panelu GSC przed 26.10 (zaindeksowane + podział niezaindeksowanych) i wpisać do dziennika.
**Kto:** — Marek (panel) albo Cowork (panel)
→ zamknięte 19.10.2026: odczyt Coworka 14:53 — 837 zaindeksowanych (dane z 12.10). Wpis wyżej w dzienniku; Kontroler 26.10 liczy kamień 4 od tej wartości.

**Łowca wypchnął kontrolę linków 19.10 o 09:14 PL — 14 minut po starcie Kontrolera; tabelę udało się przeczytać tylko dzięki drugiemu `git fetch` w trakcie przebiegu.**
**Mamy?** — częściowo: plik `materialy/kontrola-linkow-2026-10-19.md` jest w repo (`ae759a9`), ale powstał po godzinie, o której go czytam.
**Zrobić:** — przesunąć Łowcę z 08:30 na 08:00 PL albo Kontrolera z 09:00 na 09:30 (`trig_019xWfJ67XhPdnX6GknSYrb3` albo `trig_01KB8XkPcHyvc5kCRKEKYjri`).
**Kto:** — Marek (panel)
→ zamknięte 19.10.2026: decyzja Marka — Kontroler przesunięty na **pon 09:30** PL (`trig_01KB8XkPcHyvc5kCRKEKYjri`, `CRON_TZ=Europe/Warsaw 30 9 * * 1`, pierwszy przebieg 26.10 09:30; od 25.10 Polska na czasie zimowym). Łowca bez zmian o 08:30 — ma teraz godzinę zapasu. Ręczne wzmianki w `materialy/zadania-cykliczne.md` i `NARZEDZIA.md` poprawione; sekcję HARMONOGRAM przepisze sesja Code w poniedziałek.

**Sześć hubów działów ma crawl starszy niż 14 dni; `/serie/` i `/wycofania/` stoją na 15.09 (34 dni), a `/wycofania/` to największe źródło wyświetleń w serwisie (34 w 7 dni, pozycja 7,1).**
**Mamy?** — częściowo: runner „Kolejka indeksacji 01:57" chodzi codziennie, ale bierze wyłącznie huby `/zestaw/`.
**Zrobić:** — decyzja: czy jeden dzień w tygodniu kolejka oddaje 8 z 10 miejsc hubom działów (`/serie/`, `/wycofania/`, `/ekskluzywne/`, `/promocje-lego/`, `/przecieki/`, `/prezentowniki/`, `/aktualnosci/`, `/artykuly/`).
**Kto:** — Marek (decyzja)
→ zamknięte 19.10.2026: decyzja Marka — TAK. `kolejka-indeksacji.mjs` w poniedziałek (albo `--dzialy`)
sprawdza osiem hubów działów i te z crawlem ≥ 14 dni wstawia na początek kolejki ze znacznikiem
„ODŚWIEŻENIE" (do 8 z 15 miejsc; dziś 7 z 8 — `/artykuly/` ma crawl z 11.10). Kluczowe: kolejka dotąd
pomijała KAŻDY adres PASS, a prompt Coworka kazał nie klikać „jest w Google" — huby działów nie miały
prawa tam trafić. Oba miejsca poprawione: skrypt i prompt `trig_01NNqijkQrcpLpD89bVW8ST6`
(kopia w `materialy/indeksacja/cowork-zadanie.md`). Pierwszy poniedziałek z działami: 26.10 01:57,
Cowork klika o 10:24; efekt widać w inspekcji Kontrolera 26.10 (crawl powinien ruszyć z 15.09).

**Kamień 2 nie ma zapisanego kryterium: Ceneo ma 3 transakcje po 0,08 EUR, czyli formalnie „próbę większą niż jedna transakcja", a trzeci raport z rzędu podaje „1 sklep" na mocy uznania Kontrolera.**
**Mamy?** — nie: progu nie ma ani w promptach runnerów, ani w `_meta.decyzje` rejestru afiliacji.
**Zrobić:** — ustalić próg (propozycja Kontrolera: transakcja liczy się przy obrocie ≥ 10 EUR) i wpisać do `src/data/afiliacje_rejestr.json` → `_meta.decyzje`.
**Kto:** — Marek (decyzja)
→ zamknięte 19.10.2026: decyzja Marka — próg 10 EUR obrotu, zapisany w `afiliacje_rejestr.json` →
`_meta.decyzje.kamien_2_prog`. Kamień 2 = 1 sklep (Empik: 3 transakcje, 325,44 EUR w 60 dniach);
Ceneo CPS (3 × 0,08 EUR) nie wchodzi do próby. Kontroler liczy to z `prowizje-raport.mjs --dni 60`.

**Kontrola linków milczy o 46 ze 150 adresów (31%) — trzeci tydzień wzrostu (15% → 23% → 31%); x-kom sam wniósł 26 pozycji, wszystkie w „blokadzie sklepu", a cztery blokujące sklepy zebrały 67% polskich kliknięć.**
**Mamy?** — częściowo: kontrola chodzi co poniedziałek i mówi „martwych: 0", co przy 31% bez odpowiedzi jest mylące.
**Zrobić:** — wybrać A (Cowork raz w miesiącu sprawdza w przeglądarce 20 linków: x-kom, Empik, Media Expert, LEGO.com) albo B (losowanie próby pomija sklepy blokujące, żeby 150 adresów dawało 150 odpowiedzi).
**Kto:** — Marek (decyzja)
→ zamknięte 19.10.2026: decyzja Marka — **wariant A**. Raz w miesiącu Cowork sprawdza w przeglądarce
próbę 20 linków z czterech sklepów blokujących ruch serwerowy. `kontrola-linkow.mjs` zostaje bez zmian
(nadal pisze „blokada sklepu", nie „OK"). Wdrożenie rozbite na dwie pozycje poniżej.
↻ 19.10.2026 (po południu): decyzja Marka — x-kom dopisany do `SKLEPY_BLOKUJACE` w `scripts/linki-cel.mjs`
(wariant B obok A). Od 26.10 x-kom wchodzi do próby tygodniowej po 5 linków kontrolnych zamiast 26 swobodnych;
udział „nie wolno powiedzieć OK" powinien spaść z 31% do ok. 20%, a zwolnione miejsca idą do sklepów sprawdzalnych.

**Decyzja A wymaga listy do sprawdzenia w repo: dziś takiej listy nie ma, a Cowork nie czyta `redirects.json` sam.**
**Mamy?** — nie: `kontrola-linkow.mjs` losuje próbę w locie i nie zapisuje adresów blokujących sklepów do osobnego pliku.
**Zrobić:** — dodać do `scripts/kontrola-linkow.mjs` tryb `--blokujace <N>` (domyślnie 20), który losuje adresy z `redirects.xkom`, `redirects.empik`, `redirects.mediaexpert` i `redirects.lego` i zapisuje je jako `materialy/linki-do-przegladarki-RRRR-MM-DD.md` (numer zestawu, sklep, adres, kolumna na wynik) — bez wchodzenia na nie z serwera.
**Kto:** — Code (skrypt)
→ zamknięte 19.10.2026: tryb `--blokujace [N]` gotowy (`--sklepy a,b` zawęża, `--sucho` tylko drukuje).
Dołożone Allegro, którego w pozycji nie było, a którego kontrola też nie rozstrzyga (5 timeoutów 19.10) —
lista obejmuje pięć sklepów po równo, karuzelą, więc x-kom z 788 linkami nie zjada całej próby.
Nowa stała `SKLEPY_BEZ_WERYFIKACJI` w `scripts/linki-cel.mjs` (te cztery blokujące plus `xkom`) jest
używana WYŁĄCZNIE przez ten tryb — `SKLEPY_BLOKUJACE` steruje losowaniem próby tygodniowej i zostaje
nieruszone, żeby wynik kontroli tydzień do tygodnia był porównywalny. Pierwsza lista:
`materialy/linki-do-przegladarki-2026-10-19.md` (20 adresów). Tryb nie wysyła żadnego zapytania —
sprawdzone na sucho; adresy w pliku to cele sklepów, nigdy trackery ani nasze `/idz/`.

**Po liście potrzebny jest comiesięczny Routine Coworka, który tę listę przechodzi w przeglądarce.**
**Mamy?** — nie: zadanie nie istnieje; wzorem jest „Kolejka GSC — zgłoszenia" (`trig_01NNqijkQrcpLpD89bVW8ST6`), też robota Coworka w przeglądarce.
**Zrobić:** — po oddaniu trybu `--blokujace` założyć Routine „Kontrola linków w przeglądarce" (raz w miesiącu, Cowork): otwiera najnowszy `materialy/linki-do-przegladarki-*.md`, wpisuje wynik per adres (żywy / 404 / przekierowanie) i oddaje plik do sesji Code; martwe linki Empiku idą do `scripts/empik-redirects.mjs --usun-martwe`.
**Kto:** — Marek (panel) — po wykonaniu pozycji dla Code
→ zamknięte 19.10.2026: założone, ale jako DWA zadania, nie jedno — listę umie zrobić tylko sesja
z repo, a sprawdzić tylko sesja z przeglądarką. 1. dnia miesiąca: **07:49** Kontroler losuje 20 adresów
i pushuje `materialy/kontrola-przegladarkowa/lista.md` (`trig_01EePabyXvKUkSkb4bjMoayw`), **11:47** świeża
sesja przechodzi listę w Chrome (`trig_01Umoo2wdqxj6u5qTwUjjQqa`). Lista dostała stałą ścieżkę (data
w nagłówku), wzorem `materialy/indeksacja/kolejka.md`, bo prompt Coworka musi otwierać niezmienny adres.
Zasady: `materialy/kontrola-przegladarkowa/cowork-zadanie.md`.

**Zadanie Coworka na 1. dnia miesiąca 11:47 zostało założone z API BEZ zapisanych konektorów — ostrzeżenie API mówi, że odpalane nim sesje startują bez narzędzi konektorowych.**
**Mamy?** — częściowo: trigger istnieje i ma prompt, ale dostępu do Chrome nie zmierzyłem. „Kolejka GSC" (ten sam mechanizm, działa) ma osiem konektorów, a rozszerzenia Claude in Chrome nie ma wśród nich — czyli przeglądarka idzie przez powiązanie z komputerem, nie przez konektor.
**Zrobić:** — przy pierwszym przebiegu 01.11.2026 sprawdzić odpowiedź: jeśli brzmi „przeglądarka nieosiągalna", założyć to zadanie z panelu Routines na claude.ai (wtedy niesie konektory konta) i skasować `trig_01Umoo2wdqxj6u5qTwUjjQqa`.
**Kto:** — Marek (panel)
↻ 19.10.2026 (godzinę później): rozstrzygnięte bez czekania do listopada. Przy próbie zmiany promptu
„Kolejki GSC” API odpowiedziało, że tamto zadanie „wymaga Claude Desktop (macOS): działa tam, z narzędziami
tego komputera” — Chrome daje powiązanie z komputerem, nie konektor, a dostaje je tylko zadanie założone
w aplikacji na tym komputerze. Trigger `trig_01Umoo2wdqxj6u5qTwUjjQqa` WYŁĄCZONY (zostaje do skasowania).
Nowe Zrobić: Marek zakłada w Claude Desktop na Macu zadanie „Kontrola linków w przeglądarce”, 1. dnia
miesiąca ok. 11:47, prompt z `materialy/kontrola-przegladarkowa/cowork-zadanie.md`; potem Code kasuje
wyłączony trigger. Zadanie 07:49 (lista) zostaje — działa w chmurze z repo.
→ zamknięte 19.10.2026: Marek założył zadanie na Macu — `trig_01NRYdRPRMVTYZTGDf5C8iH6`, **20. dnia miesiąca
11:45** (nie 1.). Lista przestawiona na 20. dnia 07:49 (`trig_01EePabyXvKUkSkb4bjMoayw`), żeby była z tego
samego dnia. Trigger z chmury skasowany (przy próbie kasowania z API już go nie było). Pierwszy pełny
przebieg: 20.10.2026 — lista z 19.10 jest świeża, więc to test na żywo, nie na sucho.

**Prompt zadania „Kolejka GSC — zgłoszenia” (`trig_01NNqijkQrcpLpD89bVW8ST6`) nie przyjął z API wyjątku „ODŚWIEŻENIE” — `needs_device_approval`, nic się nie zmieniło.**
**Mamy?** — częściowo: kolejka od 26.10 będzie wstawiać huby działów ze znacznikiem „ODŚWIEŻENIE”, ale obecny prompt Coworka każe nie klikać adresów, które są w Google — czyli ominie je wszystkie.
**Zrobić:** — w Claude Desktop na Macu zmienić prompt tego zadania na wersję z `materialy/indeksacja/cowork-zadanie.md` (różnica: trzy linijki wyjątku w kroku 3 i „w tym odświeżeń hubów działów: D” w kroku 5) — przed poniedziałkiem 26.10.
**Kto:** — Marek (komputer)
→ zamknięte 19.10.2026: zrobione na Macu tego samego dnia (`updated_at` 10:44 UTC) — prompt `trig_01NNqijkQrcpLpD89bVW8ST6` ma wyjątek „ODŚWIEŻENIE" i linijkę z liczbą odświeżeń. Sprawdzone przez `get_trigger`.

**Eksport listy 220 adresów zwracających 404 w GSC wisi od 12.10 — po noindex (2 284) to największa pojedyncza pozycja wśród niezaindeksowanych.**
**Mamy?** — nie: w dzienniku stoi jako „do odczytu przy następnej okazji" (wpis 12.10 14:20).
**Zrobić:** — wyeksportować listę 404 z panelu GSC do repo, żeby Code rozstrzygnął każdy adres (przekierowanie albo zdjęcie z sitemapy).
**Kto:** — Cowork (panel)
→ zamknięte 19.10.2026: lista w `materialy/indeksacja/gsc-404-2026-10-19.md`. 219 z 220 to nasze huby — żywe (200), noindex; Google widział 404 10–15.09, zanim powstały. Nic do przekierowania. Jeden adres starego sklepu zostaje 404.

**x-komu nie ma w `afiliacje_rejestr.json`, choć jego linki są otagowane (`?sm=Y74rgdCO`, 788 wpisów w `redirects.xkom`) i zebrały 7 polskich kliknięć w 30 dni.**
**Mamy?** — częściowo: w rejestrze jest „alto" (SalesMasters, grupa x-kom), samego x-komu nie ma, a rejestr jest jedynym źródłem prawdy o sieciach.
**Zrobić:** — dopisać wpis `xkom` do `src/data/afiliacje_rejestr.json` (sieć SalesMasters, parametr `sm=`, status, prowizja, cookie).
**Kto:** — Code (dane)
→ zamknięte 19.10.2026: wpis `xkom` dodany (18 → 19 wpisów sklepów). Stawki NIE wpisałem —
panel SalesMasters nie był odczytany ani razu, więc `prowizja` mówi „nie sprawdzona", a stawki al.to
(ok. 2%, kategorie 1–6%) świadomie nie przepisałem na x-kom. `cookie_dni: null` z tego samego powodu.
Przy okazji: `konta_w_sieciach` nie miało wpisu SalesMasters (dodany), a komentarz w
`scripts/zrzut-redirects.mjs:34` odsyłał do „sekcji x-kom" w rejestrze, której nie było. W `alto`
dopisany odsyłacz — to jedno konto, więc zmianę stawki nanosi się w obu wpisach. Nowe ustalenie
w `_meta.decyzje.klucze_sklepow`: klucz w rejestrze musi być tym samym słowem, którego używa reszta
serwisu (`redirects.<sklep>`, `oferty_feed`, worker, raporty kliknięć).

**Prowizja x-komu i cookie są nieznane — panel SalesMasters nie był odczytany ani razu, a sklep zebrał 7 polskich kliknięć w 30 dni.**
**Mamy?** — nie: w rejestrze stoi „nie sprawdzona"; stawka al.to (ok. 2%) nie jest dowodem dla x-komu.
**Zrobić:** — odczytać w `salesmasters.x-kom.pl/prowizje` stawkę dla kategorii z klockami oraz długość cookie i podać je do sesji Code (jedno wejście w panel, przy okazji odczytu innych paneli).
**Kto:** — Cowork (panel sieci) albo Marek (panel)
↻ 09.11 (Kontroler): nadal aktualne — audyt 06.11 (C3) odczytał z panelu saldo x-komu (0 zł), ale stawki dla klocków i długości cookie nie; w rejestrze dalej „NIE SPRAWDZONA", `cookie_dni: null`. x-kom ma 18 polskich kliknięć w 30 dni, trzecie miejsce po ME i Allegro.

## 2026-10-19 08:10 · RADAR · Do zrobienia

**faniklockow.pl · 19.10** — Wystawili zbiorczą stronę zapowiedzi LEGO 2027; fanklockow tej samej nocy dołożył cztery strony per seria (Star Wars, Ninjago, Friends, City).
**Mamy?** — częściowo: `/zapowiedzi-lego-2027/` istnieje, ale `zaktualizowano: 2026-08-27`, a od tej daty do `przecieki.json` weszło szesć pozycji na 2027 i cztery rozstrzygnięcia; w dwóch miejscach strona mówi „LEGO nie potwierdziło jeszcze żadnego zestawu na 2027" i „Super Mario: jedyna potwierdzona zapowiedź", podczas gdy `sety.json` ma 71875 (84,99 zł), 67008 (259,99 zł), 71873 i 67006 z premierą 2027-01.
**Zrobić:** — uzupełnić `/zapowiedzi-lego-2027/` z `przecieki.json` i `sety.json` oraz usunąć nieprawdziwe zdanie o braku potwierdzeń (najpilniejsze: to błąd faktyczny na produkcji, nie zaległość).
**Kto:** — Code (dane, strona)
→ zamknięte 19.10.2026: zrobione tego samego dnia (`20cb23a`). Szczegóły w następnym wpisie.

**fanklockow.pl · 18.10** — Prowadzą cykl tygodniowy „Jakie LEGO «do szafy» w tym tygodniu", czyli co z wycofywanych w tym roku kupić teraz pod odsprzedaż.
**Mamy?** — częściowo: `/wycofania` ma numery, daty i status potwierdzenia przez LEGO (mocniejsza podstawa niż ich listy), ale nie ma formy, która co tydzień wybiera z niej kilka pozycji i mówi „to kup teraz".
**Zrobić:** — decyzja, czy wchodzimy w formę cykliczną; cykl tygodniowy to stały nakład pracy, a nie jeden tekst.
**Kto:** — Marek (decyzja)

## 2026-10-14 08:20 · RADAR · Do zrobienia

**faniklockow.pl · 13.10** — Wypisali zestawy najtańsze teraz na LEGO.pl pod okno podwójnych punktów; sprawdzone u źródła: LEGO.pl ma dziś **74 produkty na wyprzedaży** (−20 do −50%).
**Mamy?** — częściowo: 43 zestawy mają w `oferty_feed.json` cenę LEGO z **06.10**, choć 922 dostały 13.10 z wtorkowego Routine — i każdy z 11 sprawdzonych z tej 43 jest dziś przeceniony.
**Zrobić:** — sprawdzić, dlaczego `firecrawl-legopl.mjs` → `lego-ceny.mjs` z 13.10 ominął te 43 (hipoteza: listing nie oddaje pozycji przecenionych), i dociągnąć ceny z `/categories/sales-and-deals`.
**Kto:** — Code (dane, strona)
→ zamknięte 19.10.2026 (Kontroler, z opóźnieniem — zrobione było 14.10): hipoteza potwierdzona i naprawiona
tego samego dnia commitem `b4559ca` „Parser listingu LEGO.pl gubił każdy przeceniony zestaw — naprawione,
969 cen odświeżonych"; `firecrawl-legopl.mjs` zaciąga od tej pory oba listingi (`all-sets` i
`sales-and-deals`). Stan 19.10: 973 z 983 cen LEGO ma datę 14.10; 10 zestawów ze starszą datą
(10302, 21271, 21352, 42653, 71440, 72035, 75429, 76317, 76323, 76325) nie było w ostatnim zaciągu —
jutrzejszy Dane wt je rozstrzygnie. Pozycja nie miała linii zamknięcia, dlatego 19.10 poszła w mailu
„Zadania bez właściciela" jako otwarta — to jest błąd, nie zaległość.

**fanklockow.pl · 13.10** — „Minicykle GwP od LEGO® – czy to się opłaca?": analiza, czy zbierać miniserie upominków (Restauracje świata, powiększone minifigurki).
**Mamy?** — częściowo: kalendarz liczy arytmetykę progu osobno w każdym oknie, ale nie ma tekstu odpowiadającego na pytanie „czy zbierać te serie" — dane mamy (ceny wtórne starych GWP w hubach).
**Zrobić:** — nowy tekst „Czy warto zbierać gratisy GWP z miniserii LEGO" (evergreen, nie datowany).
**Kto:** — Piotr (tekst)

Pominięte: 2 publikacje bez znaczenia dla nas (LEGO Store Praga, wycofania Lumibricks — linki w bazie).

**Ile naprawdę kosztuje ta pierwsza pozycja, żeby nikt nie zrobił z niej paniki.** W 11 z 16
sprawdzonych przypadków nasza tabela i tak pokazuje tańszą ofertę zewnętrzną niż cena
wyprzedażowa LEGO.pl, więc czytelnik nie jest wprowadzany w błąd. Realnie zawyżamy trzy pozycje:

| Zestaw | Najtaniej u nas | LEGO.pl dziś | Zawyżenie |
|---|---|---|---|
| 76447 Zamek Hogwart: lekcja latania na miotle | 339,99 (Ceneo) | 271,99 | **68 zł** |
| 42211 Kosmiczny łazik Lunar Outpost | 292,17 (Ceneo) | 263,99 | 28,18 zł |
| 71494 Sowa czasu Zoey | 112,77 (Allegro) | 87,49 | 25,28 zł |

Osobno kłamie sama kolumna „LEGO" tam, gdzie w ogóle ją mamy: 10295 pokazujemy za 729,99
przy faktycznych 583,99, 75402 za 299,99 przy 239,99, 11504 za 249,99 przy 199,99.
**Cen ręcznie nie wpisałem** — tą samą zasadą co przy Proshopie 10.10: wpisana z ręki kwota
nie ma czym się odświeżyć i zacznie kłamać, a tutaj mechanizm odświeżania istnieje i wystarczy
go naprawić.

## 2026-10-06 08:25 · RADAR · Do zrobienia

**fanklockow.pl · 05.10** — Zapraszają na transmisję ze wspólnych zakupów przy starcie 9. serii BrickLink Designer Program, który wypada dziś.
**Mamy?** — tak: `/kalendarz-promocji-lego/#bldp` z terminem, pełnym składem serii i pięcioma cenami katalogowymi.
**Zrobić:** — ZROBIONE w tym przebiegu: nagłówek mówił „seria 9", a zdanie pod nim „piątej serii" — poprawione na „dziewiątej".
**Kto:** — Code (dane, strona)

**faniklockow.pl · 05.10** — LEGO i Sanrio ogłosiły wieloletnią współpracę: Hello Kitty wchodzi do klocków, pierwsze produkty w 2027 roku.
**Mamy?** — nie: dział licencji kończy się na Nike i Formule 1 (`/artykuly/historia-licencji-lego-gry-sport-lifestyle/`, tekst z 21.09), Sanrio tam nie ma.
**Zrobić:** — uzupełnić ten artykuł o akapit o licencji Sanrio (oficjalne oświadczenie obu firm, opisane niezależnie przez oba serwisy — nie plotka).
**Kto:** — Piotr (tekst)

Uwaga do pierwszej pozycji, żeby nikt tego nie „poprawił" w drugą stronę: ich
**16:15 to godzina transmisji live**, nie startu sprzedaży. Nasze 17:00 w kalendarzu
zostaje bez zmian — potwierdzaliśmy je w dwóch serwisach branżowych.

→ zamknięte 13.10.2026 (pozycja BLDP): „piątej serii” poprawione na „dziewiątej” w przebiegu Radaru 06.10. Pozycja o Sanrio (Piotr) zostaje otwarta.

## 2026-09-27 18:40 · CODE · Podgląd przebudowy: nowa strona główna + „Promocje LEGO” (w toku)

**Zrobione:** dwie strony podglądu (noindex, poza sitemapą i menu, pasek „PODGLĄD” u góry), produkcja
bez zmian: `/podglad/glowna/` — slajder, 3 zestawy „Dziś w dobrej cenie” + duży przycisk „Zobacz
wszystkie promocje LEGO”, Aktualności, 3 najnowsze deale, Ostatnio na blogu (bez siatki dobrych cen,
prezentowników, wycofań i person). `/podglad/promocje-lego/` — 12 najlepszych okazji jako boksy,
reszta w listingu półek jak na /deale/, „Dziś w dobrej cenie” po 3 w rzędzie ułożone seriami z filtrem
serii i stronicowaniem po 12 (do 12 zestawów na serię, ~300), 3 prezentowniki, Top 10 wycofań,
„Okazje pod lupą” (#okazje-pod-lupa). Kod to kopie `index.astro` i `deale/index.astro` — po akceptacji
Marka do scalenia we wspólne moduły, zmiany menu („Deale” → „Promocje LEGO”) i przekierowania /deale/.
Wersja 2 (uwagi Marka 27.09): Promocje — slajder 12 okazji (2 karty w widoku), tekst o zasadach pod
slajderem, półki >1500 / 801–1500 / 201–800 / do 200 w stylu tabeli wycofań (zdjęcia 130 px, bez zł/klocek),
„Dziś w dobrej cenie” wmieszane w półki (min. 10 pozycji, reszta pod „Pokaż więcej”), potem Okazje pod
lupą, Prezentowniki, Top 10 wycofań, Persony. Okazja = ≥30% albo nowe minimum przy ≥15%, ekskluzyw ≥15%.
Główna — bez ramek zdjęć (też w slajderze), klocek w osi tytułu, równe odstępy (16/20 px), jednakowe
duże przyciski, deale pod blogiem, wejścia Nowości/Wycofania/Artykuły. Poprawki stylu w klasie
`.podglad-widok` — po akceptacji do przeniesienia globalnie.
**Stan:** w toku — czeka na ocenę Marka.
**Dla drugiej strony:** nic.

## 2026-09-25 07:00 · CODE · CRO A–G wdrożone na przykładach testowych + prezentacja przed/po (PDF)

**Zrobione:** poprawki A–G z audytu CRO (`materialy/audyt-cro-hubow-2026-09-25.md`)
zaimplementowane w kodzie: nowy `src/components/PasekCeny.astro` (pasek „od X zł
w N sklepach −Y%” z przyciskiem do najtańszego sklepu; warianty gora/dol/przyklejony),
hub `[nr].astro` (pasek pod tytułem, dolny blok „Najtaniej dziś”, pasek przyklejony
na telefonie po przewinięciu tabeli, wiersz Brickset przy ≥20 głosach), `TabelaCen.astro`
+ `remark-ceny.mjs` (etykiety „x-kom →” zamiast „Sprawdź w sklepie →”, linia zaufania
pod tabelą), `KartaPrezentu.astro` (sklepy jako przyciski, najtańszy na żółto),
`GaleriaZestawow.astro` („dziś od X zł”), `Artykul.astro` (pasek z frontmatter
`pasek_zestaw`, użyty w poście x-kom). Dane testowe: `brickset` dla 43014 i 60470
w `sety.json`. Prezentacja porównawcza: `materialy/cro-przed-po-2026-09-25.pdf`
(13 slajdów, zrzuty przed/po z lokalnego buildu, pomiar: pierwszy przycisk sklepu na
telefonie 864→413 px na 43014, 1029→485 na 60470, 1432→462 w poście x-kom).
**Stan:** w toku — kod na gałęzi roboczej, **nie na main**; build przechodzi
(9 659 stron). Czeka na decyzję Marka: publikować A–G razem czy etapami (A+G, potem
C i B). H (filtr referera w workerze) osobno, wymaga zgody.
**Dla drugiej strony:** nic do czasu decyzji. Po publikacji: prompt Łowcy dostaje
zdanie o `pasek_zestaw` w postach dealowych, prompt Scouta — uzupełnianie pola
`brickset` (ocena, głosy, posiadacze, data) dla nowości.

## 2026-09-04 06:50 · CODE · Kolejka redakcyjna w XLSX + osobna sesja na czubek

**Zrobione:**
- **`materialy/kolejka-redakcyjna.xlsx`** — 809 zestawów do opisania: rocznik
  2020–2026, status `dostepny`, cena katalogowa w zł, brak wpisu w `sety.json`.
  Kolumny: numer, nazwa PL, rok, seria, cena. Sortowanie po cenie malejąco.
  Drugi arkusz „Metodologia" opisuje kryteria, źródła i rozkład po rocznikach.
- Liczba przeliczona na świeżo z `katalog.json` + `sety.json`. Rejestr
  (`known_sets.json`) podaje 794 — to stan z 26.08; katalog odświeżono 02.09
  i doszło 15 nowych dostępnych zestawów z ceną.
- **Uruchomiona osobna sesja redakcyjna** `session_017crJHR6y9z5CNDcwqQ2UYg`
  („Redakcja — czubek kolejki"). Bierze zestawy po kolei od góry arkusza,
  partiami po 5–10, dopisuje wpisy do `src/data/sety.json`.

**Stan:** gotowe (arkusz), w toku (sesja redakcyjna — praca ciągła)

**Dla drugiej strony:** nic. Kolejka jest zarezerwowana przez sesję redakcyjną —
nie dublować opisów z arkusza.

**Uwagi:**
- Marek jawnie odrzucił przestawienie priorytetu na Harry'ego Pottera.
  Kolejność to cena malejąco, bez wyjątków.
- **Dwie sesje piszą teraz do `sety.json`** (Scout codziennie 5:00 + Redakcja).
  Każda musi robić `git pull origin main` tuż przed zapisem i weryfikować
  `git diff -U0 src/data/sety.json | grep -c '^-[^-]'` = 0.
- Zestaw 40824 (Tweety) jest w katalogu dwa razy: Seasonal/2025 i
  Looney Tunes/2026. W arkuszu został nowszy wpis — do weryfikacji przy opisie.

---

## 7.10.2026 — Audyt PageSpeed i wdrożenie poprawek wydajności (Claude Code, sesja Beko/landing)

**Zrobione:**
- Raport: `materialy/audyt-pagespeed-2026-10-07.md` (Lighthouse mobile: główna
  60, hub zestawu 59, listing promocji 72, artykuł 84, seria 92).
- Wdrożone na `main`: skalowanie obrazów `?w=` w workerze (Cloudflare Image
  Transformations, włączone w panelu przez Marka), `srcset`/`sizes` we
  wszystkich miejscach z `<img>` zestawów, `fetchpriority` + preload obrazu LCP
  (główna, hub), GA po `load`, czcionki przez Fonts API (CLS hubów 0,23 → 0),
  CSS inline, `public/_headers` z `immutable`, poprawki dostępności (kropki
  slajdera, kontrast `kc-data`/`kc-uwaga`/`tag-eol`, nagłówek pustej kolumny
  tabeli cen, stopka bez `h4`, `aria-label` na kafelku bez zdjęcia).
- Opis operacyjny: RUNBOOK → „Obrazy skalowane".

**Stan:** wdrożone, pomiar po deployu w tym samym wpisie raportu (sekcja „Po wdrożeniu").

**Dla drugiej strony:** nowe `<img>` zestawów składać przez `obrazStaly` /
`obrazPlynny` z `src/lib/media.js`, nie ręcznie. Pakiet `@fontsource/archivo`
wyleciał z `package.json` — Fonts API pobiera pliki Archivo z CDN fontsource
przy buildzie (build wymaga dostępu do cdn.jsdelivr.net i api.fontsource.org).
