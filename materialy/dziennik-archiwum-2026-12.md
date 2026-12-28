# Dziennik — archiwum 2026-12

Wpisy przeniesione z `DZIENNIK.md` po przekroczeniu progu wieku.
Treść jest niezmieniona. Bieżące wpisy i ustalenia trwałe: `DZIENNIK.md`.

## 2026-12-06 21:55 · SKRZYNKA · 69 kart P07 z GitHuba (nowości styczeń 2027)

**Źródło: repo tylkoklocki-teksty (do-publikacji/), commit 905a843, powiadomienie wysłane, źródła przeniesione do opublikowane/.** Karty do zestawów Minecraft 21599–21606, Cutelings 34101–34106, 40903, Technic 42249–42250, Friends 42706–42728, Disney 43308–43340, City 60513–60541 (w tym F1 60526–60530), Ninjago 71876–71889, Star Wars 75463/75464/75476 i Speed 77280 — każda pod `https://tylkoklocki.pl/zestaw/<nr>/`. Importer zgłosił serię Cutelings jako nieznaną w `katalog.json`; `/serie/cutelings/` odpowiada 200, więc linki z kart działają. Lista „Nowości od Scouta — do opisania” w panelu spadła z 79 do 10.

## 2026-12-06 · Panel: token „Claude Piotr” tylko do odczytu (sesja Marka, claude.ai)

**Zrobione:**
- Cloudflare Access: token usługi „Claude Piotr” (ważny do 06.12.2027) i polityka
  „Claude Piotr - token” (Service Auth) w aplikacji „Panel tylkoklocki”; sesja
  logowania aplikacji wydłużona z 24 h do 1 miesiąca.
- `panel/worker.js`: token z listy `TOKENY_ODCZYT` (`panel/wrangler.jsonc`) wchodzi
  bez e-maila, wyłącznie GET/HEAD i wyłącznie na Runnery, Opisy, Artykuły, Statystyki,
  Ceny, Dziennik, Afiliacje (+ `/static/`, `/dane/`, `/pliki/`; Afiliacje dopisane
  tego samego dnia decyzją Marka). Wgraj, Dziś, Social i całe `/api/` poza `/api/ja` — 403. Opis w `panel/README.md`.
- Powód: prośba Piotra (sprawdzanie przed paczką P07, które zestawy mają opis,
  statystyki przy tekstach, wpisy „Do zrobienia”). Publikacja dalej przez GitHub.

## 2026-12-06 · CODE · Panel: nowości od Scouta do opisania dla Piotra

**Prośba Marka: Piotr ma widzieć w panelu, do jakich nowych zestawów pisać opisy.** Scout po dopisaniu zestawów do `sety.json` uruchamia `node scripts/nowosci-do-panelu.mjs` (dopisuje numery z dniem do `materialy/nowosci-do-opisania.json`, append-only) i commituje plik razem z „Scout: nowości”. Panel: zakładka Opisy → „Nowości od Scouta — do opisania” (ostatnie 14 dni, po dniach; „do opisania” znika, gdy karta P07 trafi do `karty_setow.json`), kafel na stronie Dziś. Historię od 06.11 odtworzyłem z gita: 204 nowości, w oknie 14 dni 79 bez karty. Reguły do promptu Scouta nie dało się wpisać z sesji Code (prompt zmienia tylko rozmowa, do której zadanie pisze) — tekst do wklejenia: `materialy/scout-regula-nowosci-do-panelu.md`.

**Scout ma w prompcie krok `nowosci-do-panelu.mjs` przed commitem**
**Mamy?** — częściowo: skrypt, plik i panel działają; prompt Scouta bez zmiany
**Zrobić:** — wkleić treść `materialy/scout-regula-nowosci-do-panelu.md` do rozmowy Scouta („LEGO 05:00 — Scout nowości”)
**Kto:** — Marek
↻ 2026-12-07 (Kontroler): Marek 07.12.2026 zaakceptował decyzję 2 z raportu 07.12 (wklejenie reguły do rozmowy Scouta) — po jego stronie; pozycję zamknie pierwszy commit Scouta zmieniający `materialy/nowosci-do-opisania.json`.
→ zamknięte 14.12.2026 (Kontroler): od 08.12 każdy przebieg Scouta zmienia `materialy/nowosci-do-opisania.json` (commity 08–14.12) — reguła w prompcie działa (decyzja 2 z 07.12 wykonana przez Marka).

## 2026-12-06 05:25 · SCOUT · Sygnały wycofań dla runnera Wycofań

Dane planistyczne, nie „ostatnia szansa” — tabele StoneWars o styczniowej fali Friends podają przy każdym zestawie pole „End of Life”, czyli zapowiedziany koniec sprzedaży. Warto to sprawdzić u źródła, bo osiem z dziesięciu nowych zestawów ma zaplanowany **rok życia**, a nie dwa lata, jak bywa w tej serii:
- 42706, 42708, 42712, 42713, 42714, 42726, 42728 i saszetka 30747 — [StoneWars, 06.12 zaciąg](https://www.stonewars.de/news/lego-friends-neuheiten-januar-2027/): premiera 1.01.2027, End of Life **31.12.2027**
- 42711 i 42715 — ten sam materiał: premiera 1.01.2027, End of Life **31.12.2028**
→ Wycofania 2026-12-07: odrzucone (na razie) — to dane planistyczne o zestawach, które jeszcze
nie weszły do sprzedaży, z jednego źródła (StoneWars), a reguła wymaga dwóch niezależnych źródeł
dla „przewidywane". Wrócę do nich, gdy fala styczniowa będzie w katalogu i drugi serwis
(Brickset/PromoBricks) potwierdzi te terminy — wtedy ośmiu rocznych zestawów nie przegapimy,
bo trafią na listę z terminem „grudzień 2027".

## 2026-12-05 14:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → karty zestawów (6d08a28):** 41 kart P07 na hubach `/zestaw/<nr>/`: 11227, 11515, 11516, 11519, 11522, 11532, 11533, 11534, 11535, 11536, 11537, 40976, 40992, 42254, 42717, 67023, 71888, 75466, 75467, 75470, 75480, 75482, 75495, 76481, 76482, 76487, 77084, 77088, 77267, 77268, 77269, 77270, 77271, 77272, 77273, 77274, 77275, 77276, 77277, 80122, 80123. Bez konfliktów cen katalogowych; 40976 ma tylko jeden akapit opisu (wgrane jako krótka karta), seria 40976, 80122 i 80123 uzupełniona z katalogu (Seasonal).
**Kto:** — Code (automat skrzynki)

## 2026-12-05 08:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (7579383):** recenzja 030 [77259 Bolid Audi Revolut F1 Team R26](/artykuly/lego-77259-bolid-audi-revolut-f1-team-r26-recenzja/) (4 zdjęcia).
**Kto:** — Code (automat skrzynki)

## 2026-12-04 14:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (58d8722):** nowe 0077 (Historyczne) [Historia świątecznych zestawów LEGO](/artykuly/historia-swiatecznych-zestawow-lego-od-mikolaja-z-1977-roku-do-zimowej/) (7 zdjęć); aktualizacje Piotra z 4 grudnia (blok „Aktualizacja” na górze, data pierwotna zostaje, `zaktualizowano: 04.12`): 0048 [Star Wars na 50-lecie](/artykuly/lego-star-wars-na-50-lecie-sagi-siedem-zestawow-od-1-stycznia-2027/) (+75463, 75464, 75476), 0060 [Harry Potter HBO](/artykuly/lego-harry-potter-wedlug-serialu-hbo-cztery-zestawy-od-1-stycznia-2027/) (40992 na LEGO.pl), 0073 [Nowości 2027](/artykuly/nowosci-lego-na-poczatek-2027-spider-man-hogwart-formula-1-ninjago-bmw/) (42245 od 1 stycznia), 0076 [Ferrari F80](/artykuly/lego-technic-42248-ferrari-f80-oficjalnie-2689-elementow-w-skali-1-10/) (premiera 1 stycznia, ceny w euro). Przed nadpisaniem sprawdzone: żaden z czterech artykułów nie miał dopisków z sesji.
**Kto:** — Code (automat skrzynki)

## 2026-12-03 08:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (8078068):** nowe 0073 [Nowości LEGO na początek 2027](/artykuly/nowosci-lego-na-poczatek-2027-spider-man-hogwart-formula-1-ninjago-bmw/) (po poprawce znaczników linków; 5 zdjęć), 0074 [Małe gwiazdy betlejemskie 40903 gratis](/artykuly/male-gwiazdy-betlejemskie-40903-gratis-na-lego-pl-od-625-zl-i-podwojne/) (2), 0075 [SMART Play 72118 Aktywator](/artykuly/lego-smart-play-72118-aktywator-wszystko-w-jednym-smart-klocek/) (3), 0076 [Technic 42248 Ferrari F80](/artykuly/lego-technic-42248-ferrari-f80-oficjalnie-2689-elementow-w-skali-1-10/) (3); poprawki ze zdjęciami: 0071 (3), 0072 (2), recenzja 029 (5).
→ zamknięte 03.12: 0073 z wpisu 02.12 opublikowany, `uwagi — 0073.md` usunięte z `do-poprawki/`.
**Kto:** — Code (automat skrzynki)

## 2026-12-02 14:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (4f0bd81):** 0071 [Icons 11392 Diuna Szej-Hulud](/artykuly/lego-icons-11392-diuna-szej-hulud-czerw-pustyni-z-arrakis-za-669-99-zl/), 0072 [LEGO Cutelings](/artykuly/lego-cutelings-szesc-zwierzakow-po-84-99-zl-od-1-stycznia-2027/) i recenzja 029 [10362 Francuska kawiarenka](/artykuly/lego-10362-francuska-kawiarenka-recenzja/) — wszystkie bez zdjęć Piotra.
**Wstrzymane:** 0073 „Nowości LEGO na początek 2027” — 5 znaczników linków wewnętrznych opisowych („[zobacz artykuł o LEGO Speed Champions F1 2027 – link wewnętrzny]”), importer zna tylko numer zestawu albo zwykły link. Plik w `do-poprawki/` z `uwagi — 0073.md` (gotowe adresy pięciu istniejących artykułów); mail do Piotra wysłany.
**Kto:** — Piotr (poprawić znaczniki w 0073 i odesłać do `do-publikacji/`)

## 2026-12-01 08:55 · SKRZYNKA · Zrobione

**GitHub (tylkoklocki-teksty) → opublikowane (1f5e248):** 0068 [Upominek 40888 Godzilla do 8 grudnia](/artykuly/upominek-40888-godzilla-logo-i-slad-na-lego-pl-dluzej-do-8-grudnia/) (2 zdjęcia), 0069 [NINJAGO 71887 Oni Demon Mech](/artykuly/lego-ninjago-71887-oni-demon-mech-oficjalnie-1326-elementow-od-1-marca/) (1), 0070 (Poradniki) [Zestawy wycofywane z końcem 2026](/artykuly/zestawy-lego-wycofywane-z-koncem-2026-co-warto-kupic-przed-31-grudnia/) (5) oraz poprawka recenzji 028 [75402](/artykuly/lego-75402-mysliwiec-arc-170-recenzja/) — Piotr dołożył 5 zdjęć; data 30.11 zostaje, `zaktualizowano: 01.12`.
**Kto:** — Code (automat skrzynki)

## 2026-12-01 09:50 · ZAPOWIEDZI 2027 · Braki domknięte (szerzej, niż brzmiał punkt)

**Punkt z 07.11 zamknięty, ale luka była większa od zgłoszonej.** Zgłoszenie mówiło o szesnastu
pozycjach (Botanicals 10, Seasonal 3, 42254, 11227, 71888). Sprawdzenie maszynowe — numery
z `premiera` 2027 w `sety.json` kontra tekst strony — pokazało **42 nieobecne**, z czego **31 miało
już cenę katalogową na LEGO.pl**. Strona była więc miesiąc za rzeczywistością, a nie o jedną serię.

**Co jest teraz:** sekcja „Druga tura potwierdzonych" z **41 pozycjami w pięciu grupach** —
Botanicals (10), Star Wars styczeń (7), Harry Potter (3 + BrickHeadz 40992), Speed Champions F1
(11) i pozostałe (71888, 42254, 80123, 80122, 40976, 42717, 67023, 77084, 77088, 11227). Tabele
wygenerowałem z `sety.json`, rejestru RRP i listingu z 30.11, nie przepisywałem ręcznie. Zostało
pięć nieobecnych numerów (72054–72061, Super Mario) i to jest celowe — mają osobny artykuł,
do którego strona linkuje.

**Dwa zdania ramowe, które trzeba było poprawić.** „Botanicals" i „Speed Champions" stały
w zdaniu o seriach, które „przewijają się w przeciekach" — a oba mają karty, ceny i przedsprzedaż.
Wypadły z tej listy.

**Rejestr RRP: osiem nowych cen, zero konfliktów** (`firecrawl-legopl.mjs --z-pliku --rrp`
+ `wczytaj-rrp.mjs`, źródło „lego.pl (Firecrawl)"): 40992, 42717, 67023, **76481, 76482, 76487**,
77084, 77088 — wszystkie z rocznika 2027. Rejestr ma 1179 cen.

**KOREKTA tego, co napisałem pół godziny wcześniej w tym samym wpisie.** Twierdziłem, że
„dociągnąłem do rejestru" ceny 42254, 11227 i 71888. Nieprawda: te trzy **były w rejestrze
od 04.11 i 17.11** (potwierdzone wcześniej, częściowo przez Marka). Mojego wkładu w rejestr
jest osiem pozycji wymienionych wyżej. Pomyliłem się, bo w `sety.json` pole `cena_katalogowa`
tych trzech jest `null` — i to jest rzecz warta zapamiętania: **`sety.json.cena_katalogowa`
nie jest synchronizowane z rejestrem**, a pierwszeństwo przy renderze ma `rrp_potwierdzone.json`
(łańcuch w `src/lib/oferty.js`). Patrzenie na `sety.json` przy pytaniu „czy mamy RRP" prowadzi
do błędnego wniosku.

**Jedna rzecz wycofana w trakcie pisania tekstu.** Miałem zdanie, że poprzednim szczytem Ninjago
było „71799 Miasto Ninjago, ok. 3800 elementów". Numeru 71799 **nie ma w naszej bazie**, a liczba
była z pamięci — link prowadziłby na 404. Zastąpione porównaniem z rejestru: 71861 (4851 el.,
0,27 zł/el.) i 71814 (3489 el., 0,31 zł/el.) wobec 0,36 zł/el. w 71888.

**Do zrobienia osobno (nie dzisiaj):** sekcja o Harry Potterze opisuje restart serii jako przeciek
(76483, 76479), a tymczasem **trzy inne zestawy HP rocznika 2027 mają już ceny i przedsprzedaż**
(76481, 76482, 76487). Sekcja wymaga przepisania pod ten fakt — dziś dopisałem je do tabeli, ale
narracja w sekcji jest starsza niż dane.

**Reguła (powtórzona z 07.11, teraz z narzędziem):** dopisanie rocznika do `sety.json` nie
aktualizuje tej strony — nic ich nie wiąże. Sprawdzenie jest jednolinijkowe: porównać numery
z `premiera` zaczynającą się od rocznika z tekstem strony. Warto wrzucić to do kontroli
świeżości tekstów.

## 2026-12-01 09:15 · KONTROLER · Decyzje Marka z 01.12 i Smyk przez Firecrawl

Marek 01.12 do raportu z 30.11: „zgoda na decyzję 1 i 2, trzecią olej". **Decyzja 1** (konektor Firecrawl — logowanie): po stronie Marka; sesja Kontrolera nadal widzi konektor jako „wymaga logowania", ↻ przy pozycjach Łowcy i Radaru z 28.11 i 01.12 — zamknie je pierwszy działający odczyt przez MCP. **Decyzja 2** (Smyk): wdrożona — `smyk-odswiez.mjs` sam przełącza się na Firecrawl, gdy próbka 12 kart curl-em daje większość blokad (do 31.12.2026, przy zapasie ≥800 kredytów); dziś 07:49–08:04 UTC pierwszy pełny odczyt: **487 kart z ceną** (12.11: 569; bramka 400), **216 wyprzedanych** (OutOfStock potwierdzone u źródła na 3 losowych), 1 błąd (76324), **704 kredyty** (3 753 → 3 049), zmiany: feed 67, sety 430, zdjęte oferty 82. Koszt zmierzony: **1 kredyt za kartę**, nie 5. Piątkowy trigger `trig_01SLg8WTqDmV7GW29RJKpgpG` **wyłączony** (nie skasowany) — dwa odczyty tygodniowo to ~5 600 kredytów/mies. ponad pulę. **Decyzja 3** (prezentowniki progowe): trzy pozycje Radaru (10.11, 23.11, 24–26.11) zamknięte jako „olej". Dokumentacja: RUNBOOK „Smyk", `scripts/README.md`, `materialy/zadania-cykliczne.md` (historia 01.12).

**`smyk-odswiez.mjs --stare` po odczycie przez Firecrawl czytałby ponownie 216 kart wyprzedanych (tracą `daty.smyk` razem z ceną, więc wyglądają jak „nieodświeżone dziś") plus błędy — ok. 217 kredytów za domknięcie jednego błędu; dziś `--stare` pominięty.**
**Mamy?** — częściowo: dane poprawne, tylko tryb `--stare` liczy koszt tak, jakby odczyt był darmowy.
**Zrobić:** — w `scripts/smyk-odswiez.mjs` zapisywać dzień odczytu także dla zestawu wyprzedanego (np. `daty.smyk` zostaje przy braku `oferty.smyk`, albo osobne `smyk_sprawdzono`), a `--stare` brać tylko karty bez dzisiejszego sprawdzenia; do tego w trybie Firecrawl pomijać `--stare`, gdy błędów jest mniej niż 30 (tak mówi prompt „Dane wt").
**Kto:** — Code (skrypt)
↻ 2026-12-07 (Kontroler): nadal aktualne, ale bez pilności — blokada puściła; poprawka ma znaczenie tylko przy nawrocie.
↻ 2026-12-08 (Dane wt): nawrót, dziś znów pilne — próbka curl-em (12 kart) wyszła czysta, więc pierwszy przebieg poszedł curl-em i oberwał 611/704 błędów (próbka za krótka, by złapać blokadę narastającą w trakcie, nie od startu — to osobna usterka od tej z `--stare`). `--stare` przełączył się na Firecrawl i doczytał 642 karty (385 z ceną, 257 niedostępnych, 0 błędów, 642 kredyty) — w tym 31 kart już znanych jako niedostępne z pierwszego przebiegu, czyli dokładnie ten koszt, o którym mówi ten wpis. Dodatkowo do zrobienia: próbka startowa powinna być większa albo przebieg powinien kontrolować odsetek blokad w trakcie, nie tylko na starcie.
↻ 2026-12-11 (pierwszy piątkowy przebieg od przywrócenia triggera 07.12): ten sam wzorzec próbki — 0/12 blokad na starcie, 621/704 błędów w pełnym przebiegu. Tym razem jawnie dodałem `--bez-firecrawl` do `--stare`, bo to zadanie ma być 0 kredytów z założenia (dlatego Marek 01.12 wyłączył je, gdy dwa płatne odczyty tygodniowo przekraczały pulę) — bez tej flagi `--stare` najpewniej przełączyłby się na Firecrawl i odtworzyłby właśnie ten koszt. `--stare --bez-firecrawl` dał 654/654 błędów, 0 kredytów, zgodnie z oczekiwaniem. Łącznie 50 kart z ceną na 704 (bramka 400) — przebieg NIE commitowany. Ten sam problem z próbką dotyczy teraz obu zadań (wtorkowego i piątkowego) i warto rozwiązać go raz, nie osobno dla każdego.
↻ 2026-12-14 (Kontroler): nadal aktualne — Dane wt 11.12 musiał jawnie dodać `--bez-firecrawl` do `--stare`; poprawka (data sprawdzenia także dla wyprzedanych) nadal niezrobiona.

**Prompt „Dane wt" (krok 6a) i nagłówek kosztu („ok. 75 kredytów") mówią „Smyk bez kredytów Firecrawla" — od 01.12 krok 6a kosztuje ~704 kredyty tygodniowo, a runner czytając prompt może uznać spadek kredytów za anomalię.**
**Mamy?** — częściowo: skrypt robi swoje niezależnie od promptu; nieaktualne jest tylko zdanie w prompcie.
**Zrobić:** — przy najbliższej okazji poprawić prompt triggera `trig_011BMbbJSYKiauzGNXUk576y` (przypięty do stałej sesji — delete+create z tym samym `persistent_session_id`): w kroku 6a „Smyk: skrypt sam wybiera curl albo Firecrawl (~704 kredyty przy blokadzie), `--stare` tylko gdy błędów >30"; w nagłówku koszt „ok. 75 + do 704 kredytów".
**Kto:** — Marek (panel)
↻ 2026-12-07 (Kontroler): mniej pilne — blokada bota Smyka puściła (Łowca 04.12: 470 ofert ze świeżą datą; Kontroler 07.12: próbka 12 kart curl-em bez blokad), więc 08.12 krok 6a znów kosztuje 0 kredytów; zdanie w prompcie jest dziś prawdziwe, nieaktualny jest tylko opis zachowania skryptu przy nawrocie blokady.
↻ 2026-12-14 (Kontroler): znów aktualne — blokada Smyka wróciła 08.12; od 14.12 skrypt przełącza się na Firecrawl także w trakcie przebiegu (nie tylko po próbce), ale do 23.12 nie przełączy się wcale, bo na koncie zostały 402 kredyty (zapas 800).

## 2026-12-13 21:55 · SKRZYNKA · Tekst 0090 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit e7520c2, powiadomienie wysłane, źródło z 3 zdjęciami w opublikowane/.** https://tylkoklocki.pl/artykuly/lego-botanicals-11518-zakochane-roslinki-dwie-doniczki-z-buzkami/ — bez problemów i uwag importera.

## 2026-12-12 14:55 · SKRZYNKA · 0088, 0089 i recenzja 033 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit c452da8, powiadomienie wysłane, źródła (z 7 zdjęciami) w opublikowane/.** Bez problemów i uwag importera.
- 0088 Aktualności: https://tylkoklocki.pl/artykuly/wlasciciele-lego-przejma-calosc-merlin-entertainments-parki-legoland/
- 0089 Premiery: https://tylkoklocki.pl/artykuly/lego-spidey-11222-i-11223-monster-truck-kontra-zielony-goblin/
- Recenzja 033: https://tylkoklocki.pl/artykuly/lego-21272-ring-w-lesnym-dworze-recenzja/

## 2026-12-11 14:55 · SKRZYNKA · 0087 nowy, 0052 zaktualizowany (GitHub)

**Źródło: repo tylkoklocki-teksty, commit 4c1507e, powiadomienie wysłane, źródła w opublikowane/.** Bez problemów i uwag importera.
- Nowy: 0087 https://tylkoklocki.pl/artykuly/nieoficjalnie-bricklink-ma-sie-przeniesc-z-kalifornii-do-danii/
- Zaktualizowany: 0052 https://tylkoklocki.pl/artykuly/nieoficjalnie-30-seria-minifigurek-lego-71054-w-styczniu-2027-rycerz/ — z przecieku na oficjalną zapowiedź (LEGO.pl: 16,79 zł, od 1 stycznia 2027). Adres zostaje stary (ze słowem „nieoficjalnie”), żeby nie gubić zaindeksowanej strony; strona nie miała poprawek sesji.

**71054 w danych nie nadąża za tekstem**
**Mamy?** — częściowo: tekst mówi „oficjalnie, 16,79 zł”, a `przecieki.json` ma wpis 71054 z pewnością „niska” bez rozstrzygnięcia, w `sety.json` brak ceny katalogowej
**Zrobić:** — rozstrzygnąć przeciek 71054 (potwierdzony) i dopisać cenę katalogową 16,79 zł w `sety.json` po sprawdzeniu karty LEGO.pl
**Kto:** — Scout (następny przebieg)
→ zamknięte 2026-12-20: `sety.json` ma 16,79 zł, 9 elementów i wiek 6+, przeciek 71054 rozstrzygnięty jako potwierdzony (pewność bez zmian), opisy przepisane na dwanaście postaci i premierę 1 stycznia 2027.

## 2026-12-11 08:55 · SKRZYNKA · 0086 nowy, 0085 zaktualizowany (GitHub)

**Źródło: repo tylkoklocki-teksty, commit 3896c18, powiadomienie wysłane, źródła w opublikowane/.** Bez problemów i uwag importera.
- Nowy: 0086 Historyczne https://tylkoklocki.pl/artykuly/lego-6285-black-seas-barracuda-piracki-statek-z-1989-roku-do-ktorego/ (5 zdjęć)
- Zaktualizowany: 0085 https://tylkoklocki.pl/artykuly/lego-marvel-67021-doctor-doom-collectors-edition-oficjalnie-figura/ — polska nazwa „edycja kolekcjonerska”, cena 669,99 zł, 3 zdjęcia, nowy opis i tytuł SEO; adres bez zmian, strona nie miała poprawek sesji.

## 2026-12-10 08:55 · SKRZYNKA · 0080 i 0084–0085 nowe; 0081–0083 i 032 zaktualizowane (GitHub)

**Źródło: repo tylkoklocki-teksty, commity e37c2de i 9f08000, dwa powiadomienia wysłane, źródła w opublikowane/.** Bez problemów i uwag importera.
- Nowe: 0080 Porównania https://tylkoklocki.pl/artykuly/zwierzeta-lego-zabawka-3-w-1-czy-model-na-polke-lew-koale-wydry/ · 0084 https://tylkoklocki.pl/artykuly/lego-editions-43057-kalendarz-tygodnia-wyscigowego-f1-2027-oficjalnie/ · 0085 https://tylkoklocki.pl/artykuly/lego-marvel-67021-doctor-doom-collectors-edition-oficjalnie-figura/
- Zaktualizowane (adresy bez zmian, `zaktualizowano` 10.12; strony nie miały poprawek sesji): 0081 — termin akcji 40904 z 17 na 16 grudnia; 0082 — polska nazwa „Szczeniak buldoga francuskiego” i cena 579,99 zł, 3 zdjęcia; 0083 — cena 979,99 zł, 3 zdjęcia; recenzja 032 — 3 zdjęcia.
- Push przenosin w repo tekstów odrzucony raz (Piotr w tym czasie wrzucił 0084/0085) — rebase i ponowny push bez konfliktu, potem 0084/0085 opublikowane w tym samym przebiegu.

## 2026-12-09 14:55 · SKRZYNKA · Teksty 0081–0083 i recenzja 032 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit bc0cefc, powiadomienie wysłane, źródła przeniesione do opublikowane/ (bez zdjęć).** Bez problemów i uwag importera.
- 0081 Aktualności: https://tylkoklocki.pl/artykuly/swiateczny-piernikowy-lampion-40904-gratis-na-lego-pl-od-330-zl/
- 0082 Premiery: https://tylkoklocki.pl/artykuly/lego-icons-11394-mlody-buldog-francuski-oficjalnie-1417-elementow/
- 0083 Premiery: https://tylkoklocki.pl/artykuly/lego-art-31222-vincent-van-gogh-kwitnacy-migdalowiec-oficjalnie/
- Recenzja 032: https://tylkoklocki.pl/artykuly/lego-42704-grand-hotel-w-miescie-heartlake-recenzja/

## 2026-12-09 · CODE · Raporty runnerów także na Gmail Piotra (+piotr)

**Piotr „nie dostał żadnych maili”. Log Resend: wszystkie raporty (Radar, Scout, Łowca, Kontroler, Opublikowane) mają status delivered, w tym dzisiejszy Radar o 06:58 — ale raporty runnerów szły tylko na `piotrmaculewicz@interia.pl`.** Monitoring Piotra (jego Claude) czyta Gmail `tylkoklockiblog+piotr@gmail.com`, a tam trafiały wyłącznie maile skrzynki tekstów (klucz `teksty`). Od dziś `+piotr` jest też w kluczach promocje, nowosci, wycofania, konkurencja i kontroler w `src/data/raporty_mail.json` — działa od następnego przebiegu każdego runnera. Jeśli Piotr nie widzi też maili na Interii, mimo statusu delivered leżą najpewniej w jego spamie (nadawca `raporty@tylkoklocki.pl`).

## 2026-12-08 14:55 · SKRZYNKA · Tekst 0078 — aktualizacja ze zdjęciami (GitHub)

**Źródło: repo tylkoklocki-teksty, commit 122c568, powiadomienie wysłane.** Piotr dosłał 0078 z trzema zdjęciami (grafika programu, karta w aplikacji, 40914 Szafa grająca) i podpisem „Zdjęcia: © The LEGO Group”; treść bez innych zmian, artykuł nie miał poprawek sesji od publikacji. Data 08.12 zostaje, `zaktualizowano` 08.12, okładka z pierwszego zdjęcia. https://tylkoklocki.pl/artykuly/lego-insiders-jak-dziala-program-i-kiedy-punkty-naprawde-sie-oplacaja/

## 2026-12-08 · CODE · Radar konkurencji przeniesiony na 06:53

**Prośba Piotra (przez Marka): raport Radaru ma być w skrzynce przed jego porannym monitoringiem, żeby szkice aktualności zdążyły na pierwszą rundę publikacji.** Cron `CRON_TZ=Europe/Warsaw 53 6 * * *` (było `0 8 * * *`), nazwa „LEGO 06:53 — Radar konkurencji”. Okno 06:45–07:30 jest wolne od innych runnerów LEGO (Wycofania pon 06:10 i Dane wt 05:30 kończą się przed 06:00; Harmonogram pon 07:45 to osobna sesja); Radar trwa 5–15 min, więc mail przyjdzie ok. 07:00–07:10. Pierwszy przebieg w nowej godzinie: 09.12. Blok HARMONOGRAM w `materialy/zadania-cykliczne.md` przepisze poniedziałkowy odczyt z konta. Również dziś: tytuł SEO tekstu 0079 skrócony do 59 znaków (83be19b).

## 2026-12-08 08:55 · SKRZYNKA · Teksty 0078 i 0079 (GitHub)

**Źródło: repo tylkoklocki-teksty, commit a164618, powiadomienie wysłane, źródła (0079 z 5 zdjęciami) przeniesione do opublikowane/.**
- 0078 Poradniki: https://tylkoklocki.pl/artykuly/lego-insiders-jak-dziala-program-i-kiedy-punkty-naprawde-sie-oplacaja/
- 0079 Premiery: https://tylkoklocki.pl/artykuly/lego-icons-11391-wieza-zegarowa-oficjalnie-modular-na-20-lecie-serii/ (uwaga importera: tytuł SEO 61 znaków przy limicie 60)

## 2026-12-07 14:55 · SKRZYNKA · Recenzja 031 — LEGO 11509 Kwitnący kaktus (GitHub)

**Źródło: repo tylkoklocki-teksty, commit d9ddedf, powiadomienie wysłane, źródło z 4 zdjęciami przeniesione do opublikowane/.** https://tylkoklocki.pl/artykuly/lego-11509-kwitnacy-kaktus-recenzja/ — bez problemów i uwag importera.

## 2026-12-07 · CODE · Statystyki Google per strona /zestaw/ dla Piotra

**Prośba Piotra (list do Marka 07.12, punkt b): wyświetlenia, kliknięcia i pozycja dla każdej strony `/zestaw/`, żeby w lutym porównać strony z nowymi opisami P07 ze starymi kartami.** Nowy `scripts/gsc-zestawy.mjs` (28 dni) — codziennie w zadaniu 09:17 (krok 3b). Panel: Statystyki → „Strony zestawów w Google” z CSV do pobrania; repo tekstów: `listy/gsc-zestawy-28dni.csv` + kopia co poniedziałek w `listy/gsc-zestawy/`. Pierwszy odczyt (08.11–05.12): 92 strony z wyświetleniami, 538 wyświetleń, 1 kliknięcie; 89 z nich ma kartę P07. Przy okazji z listu, punkt a: importer z repo tekstów wgrywa karty z `--nadpisz`, więc przepisana karta z tym samym numerem zastępuje starą — bez zmian w obiegu.
