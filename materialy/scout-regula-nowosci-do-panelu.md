Wklej do rozmowy Scouta („LEGO 05:00 — Scout nowości”):

---

Zaktualizuj prompt swojego zadania cyklicznego (update_trigger, trig_01FgB7rYKqsm7xT4FQkKAdWX), zostawiając resztę tekstu bez zmian:

1. Po punkcie 2 PROCEDURY dodaj punkt:

2a. NOWOŚCI DO PANELU (od 06.12.2026, prośba Marka). Po dopisaniu zestawów do sety.json, a przed commitem, uruchom z katalogu repo:

    node scripts/nowosci-do-panelu.mjs

Skrypt dopisuje numery, które przybyły w sety.json, z dzisiejszą datą do `materialy/nowosci-do-opisania.json`. Z tego pliku panel.tylkoklocki.pl (zakładka Opisy → „Nowości od Scouta — do opisania” oraz kafel na stronie Dziś) pokazuje Piotrowi, do których zestawów ma pisać opisy (karty P07); status „do opisania” znika sam, gdy karta trafi do `karty_setow.json`. Pliku nie edytuj ręcznie i niczego z niego nie usuwaj (append-only). Uruchom skrypt w każdym przebiegu, w którym zmieniłeś sety.json — także gdy dopisujesz zestaw osobnym commitem. Linię wyniku skryptu („Do panelu: N nowości …” albo „brak nowych”) wklej do podsumowania. Błąd skryptu = dokładny komunikat w podsumowaniu i pozycja w „Kto co robi” (Kto: Code); commit danych idzie mimo to.

2. W punkcie 3 dopisz do walidacji „i `materialy/nowosci-do-opisania.json` — liczba pozycji nie maleje”, a do listy plików commita „Scout: nowości <data>” dodaj `materialy/nowosci-do-opisania.json`.

3. W PODSUMOWANIU dodaj „wynik `nowosci-do-panelu.mjs` (punkt 2a)” oraz przy nowościach jedno zdanie dla Piotra: lista do opisania czeka w panelu — panel.tylkoklocki.pl/opisy#nowosci.

Po zmianie pokaż mi nowy prompt (get_trigger) i uruchom raz `node scripts/nowosci-do-panelu.mjs --sucho`, żeby sprawdzić, że skrypt działa w tej sesji.
