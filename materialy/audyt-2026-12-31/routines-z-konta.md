# Routines na koncie Marka — odczyt list_triggers 31.12.2026 (ok. 11:40 UTC)
Czas: Europe/Warsaw. „ost." = last_fired_at. Wszystkie last_run = SUCCEEDED (to oznacza „dostarczono do sesji", nie „przebieg się udał").

| # | Nazwa | Cron | Model | Sesja | ost. | Uwagi |
|---|---|---|---|---|---|---|
| 1 | Scout nowości 05:00 | codziennie 05:00 | Opus 5 (w nazwie) | stała, push | 31.12 | pisze nowosci-do-opisania.json, mail |
| 2 | Dane wt 05:30 (LEGO.pl + Ceneo + Lidl + MM + Smyk) | wt 05:30 | domyślny | stała, push | 29.12 | Firecrawl ~75 kredytów |
| 3 | Smyk drugi odczyt pt 05:30 (do 31.01) | pt 05:30 | domyślny | stała, push | **11.12** | next 01.01 — brak odpaleń 18.12 i 25.12? sprawdzić git log „Smyk" |
| 4 | Zdjęcia → R2 04:45 | codziennie | domyślny | bez pushu | 31.12 | r2-obrazy.mjs |
| 5 | Zdjęcia → R2 09:45 | codziennie | domyślny | bez pushu | 31.12 | to samo robi Łowca w kroku 3a |
| 6 | Wycofania pon 06:10 | pon | domyślny | stała, push | 28.12 | lego-ostatnie.mjs ~16 kredytów FC |
| 7 | Radar konkurencji 06:53 | codziennie | Opus 5 (w nazwie) | stała, push | 31.12 | konkurencja_baza.json, mail |
| 8 | Harmonogram z konta pon 07:45 | pon | domyślny | stała (sesja Code), push | 28.12 | list_triggers → zadania-cykliczne.md, routine-prompty.md; sprawdza wielkość sesji runnerów |
| 9 | Przypomnienie: zrzut Empiku i x-komu pon 08:15 | pon | domyślny | nowa sesja | 28.12 | tylko mail do Marka (Resend) |
| 10 | Łowca promocji 08:30 | codziennie | domyślny | stała, push | 31.12 | feedy ME/PK/Allegro, posty dealowe, mail, R2 |
| 11 | Kontroler pon 09:30 | pon | Opus 5 (w nazwie) | stała, push | 28.12 | pełna diagnoza, GSC, prowizje, kliknięcia, PDF, mail „Zadania bez właściciela" |
| 12 | Weryfikacja ofert 09:17 | codziennie | domyślny | stała, push | 31.12 | 40 kredytów FC; panel-statystyki (zrzut dzienny), gsc-zestawy |
| 13 | Skrzynka tekstów Piotra 09:52 / 14:52 / 21:52 | 3× dziennie | domyślny | ? | 31.12 | import tekstów Piotra (GitHub tylkoklocki-teksty) |
| 14 | Alerty cen (Obserwuj zestaw) 10:32 | codziennie | domyślny | nowa sesja | 31.12 | alerty-cen.mjs, Resend, bez pushu |
| 15 | Kolejka indeksacji 01:57 | codziennie | domyślny | stała, push | 31.12 | build + kolejka-indeksacji.mjs (≤300 inspekcji API) → materialy/indeksacja/kolejka.md |
| 16 | Kolejka GSC — zgłoszenia 10:24 | codziennie | **claude-opus-5-5**, Chrome Marka (bound_device) | nowa sesja, 8 konektorów | 31.12 (10 min) | klika „Poproś o zindeksowanie" dla ≤10 adresów |
| 17 | Lista linków do przeglądarki 20. dnia 07:49 | miesięcznie | domyślny | — | 20.12 | lista linków blokowanych sklepów dla Coworka |
| 18 | Kontrola linków w przeglądarce 20. dnia | miesięcznie | claude-opus-5-5, Chrome Marka | — | 21.12 | sprawdza linki Allegro/Empik/ME/LEGO w przeglądarce |

Poza LEGO (ten sam limit konta!): „inwestycja IV kwartał" pon 08:00 UTC (XTB, skill), „Herzfaden — środowy raport" śr 09:00 UTC (fable-5, Chrome), „Angielski — tygodniowy plan" pon 05:00 UTC (fable-5), przypomnienie XTB 07.01 (jednorazowe).

Liczby: 18 Routines LEGO, w tym 12 odpaleń dziennie (Zdjęcia×2, Skrzynka×3, Scout, Weryfikacja, Łowca, Kolejka indeksacji, Kolejka GSC, Radar, Alerty), 6 w poniedziałek (Wycofania 06:10, Harmonogram 07:45, Przypomnienie 08:15, Łowca 08:30 z kontrolą linków, Kontroler 09:30 + codzienne), 1 wtorkowy, 1 piątkowy, 2 miesięczne.
Kolizje poniedziałkowe: 08:15 Przypomnienie, 08:30 Łowca (+kontrola linków), 09:17 Weryfikacja, 09:30 Kontroler, 09:52 Skrzynka, 10:00 XTB, 10:24 Kolejka GSC, 10:32 Alerty — 8 sesji w 2,5 godziny.
Prompty pełne: w polu derived_state.prompt; kopia w materialy/routine-prompty.md (zrzut 28.12).
