# Co jest ciekawego na rynku, a o czym nie wiemy — strategia i marketing

Część audytu tylkoklocki.pl z 31.12.2026. Research: 30 zapytań Firecrawl (PL/EN/DE/NL/FR, głównie
grudzień 2026) + lektura tego, co już mamy w repo (`konkurencja_baza.json`, `przecieki.json`,
audyt 06.11, DZIENNIK, statystyki GSC). Celowo nie powtarzam tego, co Radar już zapisał
(Smyk 0/152 na falę styczniową, brak Wielkanocy w przeciekach, lista „serie kończące się 2027”,
kolumna dystrybucji u faniklockow/fanklockow) — to jest w `konkurencja_baza.json` z 31.12 i
trafia do części „Konkurencja” audytu. Poniżej tylko to, czego **w repo nie ma**.

Nic w repo nie zmieniałem.

---

## 1. Dziesięć rzeczy, które powinniśmy wiedzieć

### 1.1. Pojawiło się nowe pokolenie polskich porównywarek LEGO — i nie ma ich w naszej bazie konkurencji

**Co.** Monitorujemy pięć serwisów (fanklockow, faniklockow, zklockow, promoklocki, klockoradar).
Tymczasem w grudniu 2026 widać co najmniej cztery serwisy, których w `konkurencja_baza.json` nie ma:

| Serwis | Co robi lepiej / inaczej niż my | Źródło |
|---|---|---|
| **noweklocki.pl** (Dominik, od 2021) | 6 692 zestawy, 5 564 z aktualną ceną z BUY.BOX (Allegro, Empik, Smyk, ME, dadada, TaniaKsiążka, Planeta…), **własny `llms.txt` z publicznym REST API** (szukaj po EAN, listy promocji wg budżetu, serie), strony „Klocki LEGO dla 1,5-latka … dla nastolatków”, strony „do 200 zł” per seria, **miesięczny Indeks cen LEGO** (grudzień: 67% zestawów taniej niż w LEGO, mediana rabatu 15%, 0,73 zł/element), „Wycena LEGO” (ile wart jest twój zestaw), FAQ pod każdym hubem | https://noweklocki.pl/llms.txt, https://noweklocki.pl/indeks-cen-lego, https://noweklocki.pl/o-nas |
| **bricksvalue.com/pl** | 11 sklepów w tym Amazon.pl, Neonet, Auchan, Świat Skrzata, Proshop, bricksfor.me, Sferis; dzienne odświeżanie; wartości odsprzedaży BrickLink; **lista 2027 z cenami PL (178 zestawów, 158 w styczniu)** | https://bricksvalue.com/pl |
| **brickindex.pl** | tracker cen PL + indeks wartości rynkowej, wyceny minifigurek, lista „wycofywane 2027” (120 poz.), badanie „1 na 3 wycofane zestawy traci na wartości, mediana −14,7% w 1. roku” | https://brickindex.pl |
| **klockialert.pl**, **klockinews.pl** | porównywarka + alerty cenowe; news | https://klockialert.pl |

Do tego klockoradar (którego monitorujemy) ma już „Okazja 90/100” i statystykę Black Friday
(tylko 3,4–7,1% z 5 956 zestawów dostało nowe 30-dniowe minimum).

**Dlaczego to ważne.** Nasza przewaga z audytu 06.11 („uczciwy doradca, nie porównywarka”)
jest wciąż aktualna, ale noweklocki.pl zabiera nam dwa elementy, które mieliśmy w planie
(„Co dopisać”: wg wieku, wg budżetu) i jest **lepiej przygotowane pod AI search niż my**
(llms.txt z API, FAQ, EAN). Skoro 65–82% naszych kliknięć z Polski daje ChatGPT, to
właśnie z nimi konkurujemy o cytowania, nie z promoklocki.

**Co zrobić.** Dopisać cztery serwisy do monitoringu Radaru (wpis do `konkurencja_baza.json`
+ prompt Radaru przez panel). Porównać nasz `llms.txt` z ich — czy podajemy ścieżki
do hubów, strukturę URL i to, co robimy inaczej (próg zakupu, 30-dniowe minimum). Rozważyć
publiczny, prosty endpoint JSON „cena od + próg” per zestaw — my już mamy `szukaj-indeks.json`,
różnica jest w dokumentacji w `llms.txt`.

### 1.2. ChatGPT jest naszym głównym kanałem — i polskie badania potwierdzają, że to nie przypadek

**Co.** Semgence (AIVI, 12–25.11.2026, 7 silników, 100 pytań/branżę): ChatGPT daje **96% ruchu z AI**
do sklepów z ich portfolio (Dom i Ogród: 93%), a AI Overview przy pytaniach produktowych to w 97%
karty Google Shopping, nie treści. Gemius „E-commerce w Polsce 2026”: 47% badanych używa AI przy
zakupach. Semgence 08.11: AI Mode pokazuje 4,3 produktu na zapytanie vs 22,5 w Shopping — „sklepy
lifestyle znikają, przechodzą techniczne/specyfikacyjne”. Scyla (03.12.2026): w Polsce w pełni działa
tylko ścieżka Google (feed Merchant Center); feed OpenAI przez chatgpt.com/merchants jest dla
zatwierdzonych partnerów, Perplexity Merchant Program — brak w PL.
Źródła: https://semgence.pl/raporty-ai, https://semgence.pl/ai-mode-95-procent-mniej-listingow-produktowych-polskie-sklepy,
https://scyla.pl/poradnik/feed-produktowy-pod-ai, https://pricesafari.pl/blog/asystenci-ai-jako-porownywarki-jak-ai-wybiera-oferty,
raport MeerceAI https://meerceai.pl/wp-content/uploads/2026/10/Raport_MeerceAI_AI_i_wyszukiwanie_w_e-commerce_2026.pdf

**Dlaczego to ważne.** Nasz profil ruchu (ChatGPT 35 z 59 kliknięć w tygodniu Kontrolera 28.12)
to nie anomalia, tylko to, jak wygląda cały polski e-commerce z AI. „Techniczne/specyfikacyjne”
wygrywa — czyli tabela z ceną, liczbą elementów, progiem zakupu, 30-dniowym minimum i datą
odczytu jest dokładnie tym, co AI cytuje. Jednocześnie AI Overview (Google) nie da nam ruchu
produktowego — tam są karty Shopping, do których jako afiliant nie wejdziemy (decyzja D: bez
Merchant Center stoi).

**Co zrobić.** Nie zmieniać kursu; wzmocnić to, co AI czyta: na każdym hubie jawna data
odczytu, próg zakupu liczbowo, jedno zdanie „czy to dobra cena” (noweklocki ma: „Drożej niż
zwykle — typowa cena 30 dni to X”). Dodać do Kontrolera miesięczną tabelkę „cytowania AI” z GSC
(Search Console pokazuje kliknięcia z AI od 01.12.2026) — kierunek, nie fakt, bo nie sprawdzono,
czy w naszym GSC ten filtr już jest.

### 1.3. Google: grudzień = core update z „GEO re-rankingiem” + spam update, styczeń 2027 = core update o świeżości, a Discover dostał filtry anty-AI-slop

**Co.** Core update 07.12.2026 i spam update 08.12.2026; 16.12 Google zapowiedział **January 2027
core update** skupiony na świeżości treści; 04.12 w Zurychu ogłoszono, że Discover używa teraz tych
samych filtrów na „AI slop” co Search. Od 30.08.2026 Google **nie egzekwuje ręcznych kar
site-reputation-abuse w EOG**. John Mueller (grudzień): nowe afiliacyjne serwisy prezentowe mają
trudno z indeksacją. Chartbeat: ruch z Google do wydawców −40,2% r/r.
(Źródła zebrane w poprzedniej turze researchu: Search Engine Roundtable, Google Search Status
Dashboard, searchengineland; cytaty Muellera z SER.)

**Dlaczego to ważne.** Mamy 903 strony w indeksie na 10 197 hubów i 2 593 w sitemapie — „świeżość”
jako sygnał styczniowego update'u działa na naszą korzyść tylko tam, gdzie hub ma datowaną,
zmieniającą się tabelę; na statycznych hubach bez cen działa przeciw nam. Filtry Discover
na treści generowane masowo dotyczą nas wprost (artykuły pisane w Code).

**Co zrobić.** Priorytet indeksacji (`kolejka-indeksacji`) ustawić na huby, które mają ≥2
sklepy z ceną i ruch (144 huby z wyświetleniami w GSC), nie na wszystkie 10 197. Na hubach bez
żadnej ceny rozważyć `noindex` do czasu pojawienia się oferty (nie kasuje danych, odwracalne).
Artykuły: „świeżość” = data aktualizacji w `dateModified` + realna zmiana treści, nie sam
re-save.

### 1.4. Google „Ulubione źródła” (Favorites) działa w Polsce i scala Top Stories, AI Mode i Discover — my nie mamy przycisku

**Co.** 30.04.2026 Preferred Sources w Polsce; 20.08 oficjalny przycisk JS
(`news.google.com/swg/js/v1/publisher.js` + `<div google-add-preferred-source-btn>`); 18.09 wybrane źródło
dostaje odznakę w AI Overviews / AI Mode; 01–05.12.2026 Google scala to z obserwowaniem w Discover pod
nazwą **Favorites** (link `google.com/preferences/favorites`, stare przyciski do aktualizacji);
w październiku Search Console mailowo podaje liczbę wyborów. Google: użytkownik 2× częściej
klika w źródło, które dodał; adopcja ×7 w 2026.
Źródła: https://pcarena.pl/blog/google-skala-dwa-kanaly-w-jeden-ulubione-zrodla-trafia-do-search-i-discover (01.12.2026),
https://bitly.pl/google-laczy-preferred-sources-i-obserwowanie-w-discover-w-jedna-funkcje-favorites (05.12.2026),
https://medianews.com.pl/internet/search-console-podaje-wydawcom-liczbe-wyborow-ich-serwisu-w-google (14.10.2026),
https://marketinginsider.com.pl/wyszukiwarki/preferowane-zrodla-w-google

**Dlaczego to ważne.** Kwalifikuje się „każda witryna publikująca świeże treści” — dział
Aktualności i deale to świeże treści. To jedyny mechanizm Google, w którym mały serwis może
„wygrać” z wp.pl u konkretnego czytelnika, i jedyny kanał powrotu poza mailem D5. Grep po `src/`:
przycisku ani linku `preferences/source` u nas nie ma.

**Co zrobić.** Dodać przycisk Favorites (albo lżejszy link `google.com/preferences/favorites?q=tylkoklocki.pl`)
pod artykułami i aktualnościami + w stopce newslettera; za 4 tygodnie porównać kliknięcia
z Google w nowe teksty (metoda z marketinginsider).

### 1.5. Styczeń 2027: największa fala premier w roku (160–194 zestawy), z dwoma gratisami i nowym mechanizmem „gratis tylko z konkretnym zestawem”

**Co.** 1.01.2027: ~160 zestawów (Jay's Brick Blog 28.12), rebrickable 194/28 tematów; bricksvalue:
178 z cenami PL. Gratisy: **50029 Budka biletowa** (237 el., tylko z 11391 Clock Tower — pierwszy
od lat GWP bez progu kwotowego, tylko „z zestawem”) oraz **50038 Papużki na gałązce** (409 el.,
od 160 € / próg PL do potwierdzenia; fanklockow: 1–5.01, data końcowa do potwierdzenia). 50028
Rok Kozy opóźniony — nie wiadomo, czy wejdzie w styczniu. 75467 plakat A New Hope: Insiders 1.01,
wszyscy 4.01. Harry Potter HBO (76481 Privet Drive, 76487 Pokój wspólny Gryffindoru) w przedsprzedaży.
Źródła: https://brickfanatics.com/lego-january-2027-gifts-purchase-modular-building,
https://jaysbrickblog.com/news/buying-guide-every-new-lego-set-releasing-january-2027,
https://fanklockow.pl/wydarzenie/nowy-gratis-na-lego-pl-budka-biletowa-do-wiezy,
https://brickultra.com/lego-ticket-booth-50029-parakeets-50038-gwps

**Dlaczego to ważne.** Mamy już trzy teksty o styczniu (przewodnik dla dzieci, Mario/filmy/gry,
SW 50-lecie) i kalendarz promocji 2027 — ale fala to także moment, w którym **Empik ma 133/152,
x-kom 94/152, Smyk 0/152** (Radar 31.12), więc tabele hubów styczniowych będą miały 1–2 sklepy.
GWP „tylko z zestawem” to nowy wzorzec — nasza strona kodów i GWP (plan z 06.11) powinna
rozróżniać próg kwotowy od warunku „z zestawem”.

**Co zrobić.** Dane wt. 06.01: sprawdzić, czy huby 152 zestawów styczniowych mają cenę LEGO.com
+ Empik; strona „kody i GWP” z polem `warunek: {prog_pln | zestaw: 11391}`; alert w Łowcy, gdy Smyk
wreszcie wrzuci styczniową falę (to będzie moment porównania cen startowych).

### 1.6. Marzec 2027 = miesiąc F1 (11 Speed Champions + 2 Editions + City) i piłkarskie Editions; to jedyna fala, do której można się przygotować z 2-miesięcznym wyprzedzeniem

**Co.** 1.03.2027: Speed Champions 77267–77277 (11 bolidów F1, 126,99 zł każdy), Editions 43058
Ferrari SF-26 i 43059 Cadillac (389,99 zł), City F1 (60530 Mercedes-AMG już 1.01), 43057 F1 Race Week
Calendar (89,99 €, 1.01). Editions piłkarskie: 43036 Yamal (1.01, 29,99 €), 43037 (marzec), 43038
Mbappé, 43044 (maj), kolejne w sierpniu. 71055 F1 kolekcjonerskie bolidy seria 2 — kwiecień.
Sezon F1 2027 startuje w marcu; LEGO Store PL „Zbuduj i weź do domu”: 13–14.01 mini F1 (Insiders),
20–21.01 papuga. (Źródła: StoneWars, Brick Fanatics, jaysbrickblog — poprzednia tura; LEGO.pl
wydarzenia sklepowe.)

**Dlaczego to ważne.** Speed Champions to w H1 2026 jeden z pięciu najlepiej sprzedających się
tematów LEGO (+21% przychodu grupy, DKK 41,9 mld). W 2026 fala F1 marcowa była jednym z nielicznych
momentów, w których Smyk/Empik/x-kom dawały −20% na premierze. Mamy 12 wpisów SC w
`przecieki.json`, ale żadnego tekstu „F1 2027 — który bolid, dla kogo, próg zakupu”.

**Co zrobić.** Prezentownik „LEGO F1 2027” gotowy na 20.02 (Piotr pisze, Code uzupełnia ceny
po 1.03); tekst „Editions piłkarskie — kalendarz 2027” (Yamal już w sprzedaży; marzec/maj/sierpień).

### 1.7. LEGO przesunęło 12 zestawów na EOL grudzień 2027 — lista „co znika w 2027” jest w ruchu, a konkurencja już ją ma

**Co.** 14–19.12.2026 (brickfanatics, brickultra): LEGO przesunęło przynajmniej 12 zestawów z EOL
2028 na 31.12.2027: 10350 Tudor Corner, 11387 Holiday House, 10352 Krusty Burger, 11376, 11381,
10358, 11372, 21063, 43019, 41843, 72154 Poké Ball… Listy „retiring 2027”: brickindex.pl 120,
comparethebricks 398 (114 na 31.07, 281 na 31.12), Brickset 283 na koniec roku. BrickEconomy:
średnia aprecjacja 6,4%/rok, Icons 9,1%; brickindex: 1 na 3 wycofane traci, mediana −14,7% w 1. roku.
Źródła: https://brickultra.com/lego-deals-free-gifts-december-2026 (sekcja retiring Dec 2027),
https://brickindex.pl, poprzednia tura: brickfanatics 14.12.

**Dlaczego to ważne.** Nasza `/wycofania/` jest oparta o `wycofania.json`; Radar 31.12 zgłosił brak
listy „serie kończące się 2027”. „Czy to inwestycja?” jest tematem, w którym możemy być uczciwi
(1 na 3 traci) tam, gdzie klockoradar/brickindex sprzedają „indeks wartości”.

**Co zrobić.** Runner Wycofania: dopisać źródło (brickindex.pl / comparethebricks) do porównania
z naszym `wycofania.json` i oznaczać zestawy, którym EOL przesunięto. Artykuł Piotra: „Inwestowanie
w LEGO 2027 — co mówią dane, a co sprzedawcy” z danymi brickindex/BrickEconomy.

### 1.8. Afiliacja: Amazon.pl ma bramkę 10 sprzedaży/30 dni, Allegro zmienia opłaty 1 i 11.01.2027, YouTube Shopping wszedł do Polski z Allegro

**Co.** Amazon Associates: Creators API wymaga 10 kwalifikowanych sprzedaży w 30 dni, PA-API
zwraca 403 do tego czasu. Allegro: dwa programy (Allegro Share — kupony; Affiliate Business —
fakturowany, wypłata 45 dni) i zmiany prowizji/opłat 1.01 i 11.01.2027. **YouTube Shopping
uruchomione w Polsce z Allegro jako pierwszym partnerem** (poprzednia tura). Sieci: Awin 21 460
programów, Adtraction 2 399, stabilnie (Affilitizer, tydzień 53); Adservice wchłonięty przez
Adtraction, Tradedoubler kontrolowany przez Reworld Media. Pinterest w Polsce: 5,9–6,2 mln użytkowników
(21% internautów), 84% sklepów bez konta biznesowego, 97% wyszukań non-branded.
Źródła: https://affilitizer.com/news/market-barometer-week-53-leadgid-leads-marginal-gains-as-major-networks-hold-steady,
https://makeinfluence.com/en/academy/nordic-affiliate-networks-adtraction-tradedoubler-and-adservice-compared,
https://socialmarketing.com.pl/pinterest, https://lepiejsprzedaj.pl/en/blog/pinterest-sklep-internetowy-2026

**Dlaczego to ważne.** Decyzja z 06.11 „nie gonić Awin” trzyma się: barometr nie pokazuje nowych
programów zabawkowych. Amazon.pl bez 10 sprzedaży nie da API — a bez API nie ma cen w hubach, więc
bricksvalue (ma Amazon.pl) będzie miał kolumnę, której my nie mamy. YouTube Shopping = ścieżka,
której **nie** otwieramy (decyzja: bez YouTube), ale Pinterest jest w skillu social i to jedyny
kanał z 3,2× dłuższą ścieżką decyzyjną — pasuje do „doradcy”, nie do „dealów”.

**Co zrobić.** Marek: przeczytać komunikat Allegro o zmianach 1/11.01 i sprawdzić, czy dotyczą
Affiliate Business (prowizja ~1%); Amazon — zostawić do czasu, aż 10 sprzedaży przyjdzie
organicznie z linków tekstowych (nie forsować). Pinterest: Rich Pins (schema Product już mamy)
+ 1 tablica na prezentownik — zero kosztu, robi Cowork w rytmie z `klocki-social`.

### 1.9. Botanicals i „LEGO dla dorosłych” to główny nurt mediów PL — a my mamy jeden prezentownik dla dorosłych i jeden tekst o 11518

**Co.** LEGO H1 2026: Botanicals w top 5 tematów, sprzedaż zabawek 18+ +25%; styczeń 2027 to 11
nowości Botanicals (11515 Peonie 259,99 zł, 11516 Wiśnia, 11518 Zakochane roślinki na walentynki,
11519 Dzika orchidea 4.01, 11522 Pastele 1.02, sześć małych kwiatów po 20,99 zł); 40977 Hearts of Love
(12,99 €). WP.pl pisze o walentynkowych Botanicals — temat wyszedł poza blogi klockowe. zklockow.pl
ma już sekcje „LEGO dla dorosłych”, „kwiaty LEGO”, „na każdą okazję”. Pinterest Predicts 2027
(grudzień) — trendy wnętrzarskie, w które Botanicals wchodzą naturalnie.
Źródła: poprzednia tura (LEGO Group H1 2026, jaysbrickblog, WP.pl), https://zklockow.pl,
https://trafficultras.com/en/news/pinterest-unveils-21-trend-predictions-for-2027-what-affiliate-teams-should-consider/6708

**Dlaczego to ważne.** Audyt 06.11 zidentyfikował „dorosłego dekoratora” jako lukę; od tego
czasu powstał `prezentowniki/swieta-dla-doroslych` i jeden artykuł o 11518. Konkurencja ma
to jako stałą sekcję, nie okazjonalny tekst. To także jedyny segment, w którym kobieta 25–45
jest kupującą dla siebie, a nie rodzicem — inny język, inne sklepy (Empik, Zalando, Answear nie
mamy; Empik mamy).

**Co zrobić.** Stały hub „LEGO Botanicals — wszystkie zestawy, ceny, co kupić na walentynki /
Dzień Kobiet / Dzień Matki” (seria już jest w `/serie/`, brakuje warstwy doradczej) + rytm
Pinterest. Termin: 20.01 (przed walentynkami i 1.02 premierą 11522).

### 1.10. SMART Play: 72118 Aktywator (39,99 €) w styczniu, 72119 dodatkowy klocek (29,99 €) w kwietniu; zestawy SW SMART (AT-AT, R2-D2, Ewoki) w kwietniu — to nowa kategoria pytań „czy to działa z…”

**Co.** 1.01: 72118 All-in-One Activator; 1.04: 72119 Extra SMART Brick; przecieki: 75488 Ewok Attack,
75489 Boba Fett's Starship, 75490 AT-AT starter, 75491 R2-D2 (kwiecień), 72174 Blastoise SMART.
Źródła: https://jaysbrickblog.com/news/buying-guide-every-new-lego-set-releasing-january-2027,
https://stonewars.de/news/lego-star-wars-januar-neuheiten-2027-erster-blick-microfighter-battle-pack (tabela 2027),
msn.fr lista 2027.

**Dlaczego to ważne.** Mamy już artykuł o 72118. Ale pytania zakupowe, które pójdą do ChatGPT,
to „czy do 75490 trzeba dokupić aktywator?”, „ile klocków SMART w zestawie?”, „czy działa bez
aplikacji?” — czyli tabela kompatybilności, nie recenzja. Nikt w PL tego jeszcze nie ma.

**Co zrobić.** Strona „LEGO SMART Play — tabela kompatybilności i co trzeba dokupić” (Code,
dane z LEGO.com + StoneWars), aktualizowana przy każdej premierze SMART; pole `smart: {wymaga_aktywatora: bool}`
w `karty_setow.json` dla tych zestawów.

---

## 2. Luki w naszej ofercie względem rynku

### Formaty
- **Strony per wiek i per budżet** („LEGO dla 5-latka”, „LEGO do 100 zł”) — noweklocki ma komplet
  1,5–14 lat + nastolatki i budżety per seria; zklockow ma „dla czterolatków”, „dla najmłodszych”.
  U nas: 0 (grep `src/pages`). Były w planie „Co dopisać” 06.11 — nadal nie ma.
- **„Czy to dobra cena?” jednym zdaniem na hubie** z odniesieniem do typowej ceny 30 dni
  (noweklocki: „Drożej niż zwykle — typowa 138,99, dziś 149,99”). Mamy dane (historia cen,
  30-dniowe minimum), brakuje zdania.
- **FAQ pod hubem** (ile kosztuje / czy dobra cena / gdzie najtaniej / EAN / instrukcja) —
  noweklocki ma to pod każdym z 6 692 hubów; to dokładnie format cytowany przez AI.
- **Indeks cen LEGO (miesięczny)** — noweklocki publikuje od października; my mamy dane
  z 10 197 hubów i raport Kontrolera, ale nie publikujemy agregatu. To treść, którą media
  cytują z linkiem („Indeks cen LEGO, noweklocki.pl”).
- **Wycena zestawu / wartość odsprzedaży** — brickindex, bricksvalue, noweklocki. My świadomie
  nie (nie jesteśmy porównywarką) — ale uczciwy tekst „czy LEGO to inwestycja” jest luką.
- **Discord-bot statusów LEGO.pl** (fanklockow: co 30 min „Wyprzedany / Zamówienie wstępne”) —
  u nas „Obserwuj zestaw” to tylko cena (ustalenie trwałe). Nie kopiować; odnotować, że rynek
  ma to za darmo.
- **Kalendarz GWP wg lat + warunek „tylko z zestawem”** — patrz 1.5.
- **Tabela kompatybilności SMART Play** — patrz 1.10.
- **Przycisk Google Favorites** — patrz 1.4.

### Kategorie
- Botanicals / dorośli jako stały hub (1.9), F1 2027 (1.6), Editions piłkarskie (1.6),
  **Wielkanoc 2027** (28.03; zestawy wielkanocne w lutym — 0 w `przecieki.json`, Radar to zgłosił),
  **Ferie 2027** (18.01–28.02 w trzech turach — żaden tekst), **Dzień Babci i Dziadka 21–22.01**
  (brak), **Nowy Rok Księżycowy** (ok. 6.02.2027; 80122/80123/40976 w sprzedaży od 1.01 — brak),
  **Star Wars 50 lat / May the 4th 2027** (mamy tekst styczniowy; brak kalendarza całorocznego:
  kwiecień 75494 Cloud City, 75468/75469 18+, maj UCS TIE Advanced 75475, sierpień UCS Jedi
  Interceptor, październik UCS Sokół 75487 — plotki), **Cutelings** (nowy temat 1.01, 34101–34106,
  19,99 €; dla dziewczynek 6+ — konkurencja dla Friends/Gabby) — 0 wzmianek u nas.
- **95-lecie LEGO (2027)** — jubileuszowe zestawy w ciągu roku (msn.fr „LEGO va frapper fort pour ses 95 ans”).

### Kanały
- **Pinterest** — w skillu social jest, w praktyce 0 pinów (rejestr social). Jedyny kanał „search-like”.
- **Newsletter** — D5 weekly mail był decyzją 06.11; w repo nie widzę mechanizmu zapisu
  (nie sprawdzono głębiej — do potwierdzenia w części „procesy”).
- **Podcasty** (KLOCkast, „Bla bla o klockach”) i **Discord** (Brick Ekipa 8 191 członków,
  LUGPol, fanklockow) — nie dla nas jako nadawcy; jako źródło Radaru tak (gdzie pojawiają
  się przecieki i ceny przed blogami).
- **Lidl / Pepco / Biedronka / Carrefour / Kaufland / Auchan** — dyskonty robią LEGO cyklicznie
  (Lidl Harry Potter od 4.01.2027, Pepco 56 zestawów −30%, Carrefour −45% do 10.01), a wpiszkod.pl
  i promoklocki zbierają to w jedno. Mamy tylko `redirects.lidl`. Bez afiliacji — ale tekst
  „LEGO w dyskontach: kalendarz i czy to się opłaca” to ruch z Google i AI.

---

## 3. Szanse na Q1 2027 z datami

| Data | Co | Nasz ruch |
|---|---|---|
| **1.01** | Fala ~160–194 premier; GWP 50029 (z 11391) i 50038 (próg); Insiders early access 75467; 80122/80123/40976 (Nowy Rok Księżycowy); Cutelings; SMART 72118 | Dane wt. 06.01: huby 152 zestawów z ceną LEGO+Empik; aktualność GWP na stronie kodów |
| **4.01** | 75467 dla wszystkich; 11519 Dzika orchidea; Lidl Harry Potter LEGO | Deal-post o Lidlu (bez afiliacji, ruch) |
| **do 5.01 (?)** | koniec okna GWP styczniowych (fanklockow, do potwierdzenia) | Łowca: alert gdy LEGO.pl zdejmie GWP |
| **do 10.01** | Carrefour −45% | Aktualność |
| **13–14.01 / 20–21.01** | LEGO Store PL „Zbuduj i weź do domu” mini F1 / papuga | Aktualność + social |
| **18.01–28.02** | Ferie w 3 turach (I 18–31.01: dolnośląskie, łódzkie, opolskie, podkarpackie, podlaskie, śląskie; II 1–14.02: lubelskie, mazowieckie, pomorskie, świętokrzyskie; III 15–28.02: reszta) | Prezentownik „LEGO na ferie do 150 zł” gotowy 12.01; 3 fale social zgodne z turami |
| **21–22.01** | Dzień Babci i Dziadka | Krótki prezentownik „zestaw do wspólnego budowania” (DUPLO/Classic/Botanicals) |
| **20.01** | hub Botanicals + walentynki (przed 1.02) | Code + Piotr |
| **1.02** | 11522 Pastele; zestawy wielkanocne (wg fanklockow — luty) | Dane wt. 03.02 |
| **ok. 6.02** | Nowy Rok Księżycowy (Rok Kozy); 50028 GWP jeśli wejdzie | Aktualność |
| **14.02** | Walentynki — 11518, 40977, Botanicals | Prezentownik żyje od 20.01 |
| **20.02** | Prezentownik F1 2027 gotowy (przed 1.03) | Piotr |
| **1.03** | 11 SC F1 + 2 Editions + City F1 + 71887 Ninjago + 42250 BMW | Dane wt. 03.03: ceny startowe Empik/x-kom/Smyk |
| **8.03** | Dzień Kobiet — Botanicals/Icons | Hub Botanicals już jest |
| **25–30.03** | Wiosenna przerwa świąteczna; **28.03 Wielkanoc** | Prezentownik wielkanocny do 10.03 |
| **kwiecień (poza Q1, planować w Q1)** | 71055 F1 seria 2, SMART SW (75488–75491), 75494 Cloud City, 75468/75469, 72119 | Tabela SMART gotowa na 1.04 |
| **1.06 (planować w Q1)** | Dzień Dziecka — luka z audytu 06.11 („nikt tego nie ma”) | Szkic prezentownika w marcu, komunia w kwietniu |

---

## 4. Zagrożenia

1. **Konkurencja techniczna w AI search** — noweklocki.pl (llms.txt + API + FAQ + EAN) i bricksvalue
   (Amazon.pl, 11 sklepów) są lepiej opisane dla modeli niż my. Skoro ChatGPT to 65–82% naszych
   kliknięć, przegrana o cytowanie = przegrana o jedyny działający kanał.
2. **Styczniowy core update o świeżości** przy 9 000+ hubach bez indeksu i części bez ceny — ryzyko
   dalszego spadku z 903 zaindeksowanych stron; filtry anty-AI-slop w Discover dotyczą tekstów
   pisanych w Code.
3. **Smyk 0/152 na styczeń** i Smyk linkowany bez trackera od 28.08 (Adtraction) — tabela hubów
   styczniowych zubożona, a jedna z 6 „nóg” afiliacji nie zarabia.
4. **Allegro: zmiany opłat 1/11.01.2027** — nieznany wpływ na Affiliate Business (ok. 1%); Allegro
   to nasze 2. źródło kliknięć (717/28 dni).
5. **Amazon.pl** — bramka 10 sprzedaży/30 dni; bez API nie będzie kolumny Amazon, a konkurencja ją ma.
6. **Dyskonty** (Lidl/Pepco/Biedronka/Carrefour) przejmują „promocje LEGO” w Google — bez afiliacji,
   ale z ruchem, który zbierają wpiszkod/promoklocki; jeśli nie piszemy, nie istniejemy w tym zapytaniu.
7. **Cutelings / Harry Potter HBO / SMART** — nowe tematy = nowe pytania, na które nie mamy stron;
   kto pierwszy, tego cytuje AI.
8. **BrickLink → Kopenhaga 2027, LEGO odkupuje LEGOLAND/Merlin** (Radar) — zmiany po stronie LEGO
   w programach partnerskich są możliwe; Rakuten (LEGO.com) nadal „odmowa”.
9. **Zmęczenie formatem „deal”** — klockoradar pokazał, że tylko 3,4–7,1% zestawów dostało realne
   minimum w Black Friday; czytelnik uczy się nieufności do „promocji”, co jest szansą dla nas
   tylko jeśli konsekwentnie piszemy „to nie okazja” (decyzja trwała: ostrożność z <50% RRP — dobrze).

---

## 5. Lista działań (jedno „Zrobić”, jedno „Kto”)

| # | Zrobić | Kto | Termin |
|---|---|---|---|
| 1 | Dopisać noweklocki.pl, bricksvalue.com/pl, brickindex.pl, klockialert.pl do `konkurencja_baza.json` i do promptu Radaru (przez panel) | Code (wpis) + Marek (prompt) | 07.01 |
| 2 | Porównać nasz `llms.txt` z noweklocki: dodać opis ścieżek hubów, `szukaj-indeks.json`, próg zakupu i 30-dniowe minimum jako pola | Code | 10.01 |
| 3 | Na hubach z ceną: jedno zdanie „czy to dobra cena” (vs typowa 30 dni) + 3-pytaniowe FAQ (cena / gdzie najtaniej / czy warto czekać) generowane z danych | Code | 20.01 |
| 4 | Przycisk/link Google Favorites pod artykułami i aktualnościami; po 4 tyg. porównać kliknięcia z Google do nowych tekstów | Code (wdrożenie) + Kontroler (pomiar) | 09.01 / 06.02 |
| 5 | Kolejka indeksacji: priorytet huby z ≥2 cenami i wyświetleniami w GSC; huby bez żadnej ceny — propozycja `noindex` (odwracalne) do decyzji Marka | Code + Marek (decyzja) | 14.01 |
| 6 | Strona „Kody i GWP LEGO 2027” z polem warunek: próg kwotowy / „tylko z zestawem” (50029) + kalendarz GWP po latach | Code | 15.01 |
| 7 | Prezentownik „LEGO na ferie 2027” (3 tury, budżet do 150 zł) + 3 fale social wg tur | Piotr (tekst) + Cowork (social) | 12.01 |
| 8 | Hub doradczy „LEGO Botanicals i LEGO dla dorosłych” (walentynki / Dzień Kobiet / Dzień Matki) + tablica Pinterest | Piotr (tekst) + Code (hub) + Cowork (Pinterest) | 20.01 |
| 9 | Prezentownik „LEGO F1 2027 — który bolid” + tekst „Editions piłkarskie — kalendarz 2027” | Piotr | 20.02 |
| 10 | Runner Wycofania: porównanie z brickindex/comparethebricks; flaga „EOL przesunięty na 2027” | Code (skrypt) | 21.01 |
| 11 | Artykuł „Czy LEGO to inwestycja — dane 2026” (brickindex: 1/3 traci, mediana −14,7%; BrickEconomy 6,4%) | Piotr | luty |
| 12 | Tabela kompatybilności SMART Play (72118/72119 + zestawy SW kwiecień) | Code | 25.03 |
| 13 | Strony „LEGO dla X-latka” (6 stron: 2, 4, 6, 8, 10, 12+) i „LEGO do 100/200/300 zł” z naszych danych (próg zakupu, nie tylko cena) | Code (szablon) + Piotr (wstępy) | luty |
| 14 | Sprawdzić komunikat Allegro o zmianach 1/11.01.2027 wobec Affiliate Business; zapisać w `afiliacje_rejestr.json` | Marek | 12.01 |
| 15 | Tekst „LEGO w dyskontach 2027: Lidl, Pepco, Biedronka, Carrefour — kalendarz i czy to okazja” (bez afiliacji) | Piotr | 15.01 |
| 16 | Cutelings: hub serii + 1 aktualność (nowy temat 1.01, 19,99 €) | Code | 08.01 |
| 17 | Kontroler: miesięczna linia „kliknięcia z AI wg GSC” (filtr od 01.12.2026) — najpierw sprawdzić, czy filtr jest w naszym GSC | Code (Kontroler) | 05.01 |
| 18 | Prezentownik wielkanocny 2027 + szkic Dzień Dziecka (luka z 06.11) | Piotr | 10.03 / marzec |
| 19 | Pinterest: konto biznesowe + Rich Pins (schema Product jest) + 1 tablica/prezentownik | Cowork | 15.01 |
| 20 | Amazon.pl: nie forsować; wrócić, gdy linki tekstowe dadzą 10 sprzedaży/30 dni | Marek (obserwacja) | — |

### Czego NIE robić (potwierdzenie decyzji z 06.11 w świetle researchu)
- Nie budować wyceny / indeksu wartości (brickindex, bricksvalue, noweklocki już to mają; nie nasz model).
- Nie wchodzić w YouTube Shopping mimo startu w PL z Allegro (decyzja: bez YouTube).
- Nie ścigać Awin — barometr tygodnia 53 nie pokazuje nowych programów zabawkowych.
- Nie kopiować bota statusów LEGO.pl (fanklockow) — „Obserwuj zestaw” zostaje cenowe.

---

## Źródła dodatkowe (poza linkowanymi wyżej)
- LEGO.com promocje (Insiders: 2x/4x punkty 26–31.12.2026, 18-miesięczna ważność punktów): https://lego.com/en-ch/page/lego-offers-promotions/latest-terms-and-conditions
- Star Wars 2027 tabela (StoneWars, 2027 kwiecień/maj/sierpień/październik): https://stonewars.de/news/lego-star-wars-januar-neuheiten-2027-erster-blick-microfighter-battle-pack
- Figurki jubileuszowe SW 50: https://stonewars.com/features/lego-star-wars-anniversary-figures-overview
- Pełna lista 2027 z przeciekami (FR): https://msn.com/fr-be/actualite/other/lego-toutes-les-nouveaut%C3%A9s-confirm%C3%A9es-et-leak%C3%A9es-en-2027-lego-va-frapper-fort-pour-ses-95-ans/ar-AA2km67W
- Discord PL: https://discord.com/servers/brick-ekipa-1190386765123563611, https://lugpol.pl/code.php, https://fanklockow.pl/statusy-z-lego-pl-na-naszym-discordzie
- Sieci afiliacyjne PL (porównanie): https://e-biznes2.pl/sieci-afiliacyjne-w-porownaniu-webepartners-convertiser-adtraction-tradedoubler-i-inne
- Preferred Sources — dokumentacja i działanie w PL: https://pruszczak.com/preferowane-zrodla-google
