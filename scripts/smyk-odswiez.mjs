#!/usr/bin/env node
// Odświeżenie cen Smyka wprost ze stron produktów (bez Firecrawla, 0 kredytów).
//
// Po co (decyzja Marka 16.09.2026: „nie możemy mieć aktualnych?"): Adtraction NIE
// daje feedu produktowego dla Smyka (API: `"feed": false` przy programie Smyk PL),
// więc ceny stały od jednorazowego zrzutu z 29.08. Okazało się jednak, że
// smyk.com odpowiada zwykłemu zapytaniu z kontenera (200, ~0,5 MB, 1,7 s), a karta
// produktu niesie cenę i dostępność w danych strukturalnych schema.org:
//   <meta itemProp="price" content="1179"/>  + <link itemProp="availability" .../InStock>
// Adresy 704 kart mamy w `redirects.smyk` (zrzut 29.08 z `--link produkt`).
//
// Co zapisuje:
// - oferty_feed.json: `sety[nr].oferty.smyk` + `daty.smyk` (dzień odczytu);
//   zestaw niedostępny traci cenę Smyka (jak u Łowcy jego trzy sklepy), wpis zostaje;
// - sety.json: oferta {sklep:'smyk', cena, data}, kolejność alfabetyczna po sklepie.
// Nie rusza kluczy innych sklepów ani `redirects` — adresy kart są append-only.
//
// Użycie:
//   node scripts/smyk-odswiez.mjs --limit 12 --sucho   # próbka, bez zapisu
//   node scripts/smyk-odswiez.mjs                      # pełne odświeżenie (~4 min curl-em)
//   node scripts/smyk-odswiez.mjs --firecrawl          # wymuś odczyt przez Firecrawl (1 kredyt/kartę)
//   node scripts/smyk-odswiez.mjs --bez-firecrawl      # nigdy nie przełączaj na Firecrawl
//
// Blokada bota (od 17.11.2026) i Firecrawl (decyzja Marka 01.12.2026, raport Kontrolera
// 30.11): smyk.com oddaje kontenerowi stronę „Browser Validation Page" (Gcore) na
// ~85–90% żądań — cztery pomiary 12.11–27.11, 67–83 karty z ceną na 704. Firecrawl
// z `proxy: basic` przechodzi: zmierzone 01.12 na 3 kartach — 1 kredyt za kartę
// (nie 5, jak zakładał Radar 17.11), 4–25 s na kartę. Dlatego skrypt sam przełącza
// się na Firecrawl, gdy curl dostaje większość blokad — nie tylko w próbce pierwszych
// 12 kart (08.12 i 11.12 próbka wyszła czysta, a pełny przebieg miał 611–621 błędów na 704:
// blokada narasta w trakcie przebiegu), ale także w trakcie: po każdych PROBKA_KROK
// kartach liczony jest udział blokad od początku przebiegu —
// ale tylko do DO_KIEDY_AUTO (31.01.2027 — przedłużone 31.12.2026; kolejna decyzja w styczniu), tylko gdy
// jest FIRECRAWL_KEY i gdy na koncie zostaje zapas kredytów na listing LEGO.pl.
// Pełny przebieg to ~704 kredyty (wszystkie karty, także wyprzedane — nie wiemy
// z góry, które). Wtorek („Dane wt") i od 31.12.2026 znów piątek (drugi odczyt,
// ~5 600 kredytów/mies. z puli 15 029 — pula wzrosła 23.12 z 5 000).

import { readFileSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { zapiszFeed, zapiszSety } from './json-kolejnosc.mjs';

const wykonaj = promisify(execFile);
const P = (n) => `src/data/${n}`;
const arg = process.argv.slice(2);
const sucho = arg.includes('--sucho');
const limit = Number(arg[arg.indexOf('--limit') + 1]) || 0;
// 17.11.2026: blokada bota Gcore włącza się na części żądań, nie od razu — próbka
// 12 kart przy 6 równoległych dała 8 blokad i 4 prawdziwe karty. `--rownolegle N`
// pozwala to zbadać bez edycji skryptu; domyślne 6 zostaje, bo przez dwa
// miesiące działało bez blokad.
const ROWNOLEGLE = Number(arg[arg.indexOf('--rownolegle') + 1]) || 6;
const FIRECRAWL_WYMUS = arg.includes('--firecrawl');
const FIRECRAWL_NIGDY = arg.includes('--bez-firecrawl');
const DO_KIEDY_AUTO = '2027-01-31';   // automatyczne przełączenie tylko do tej daty (pierwotnie 31.12.2026; przedłużone decyzją Marka 31.12.2026 przy puli 15 029 kredytów)
const PROBKA = 12;                    // ile kart curl-em, zanim zdecydujemy o Firecrawlu
const PROBKA_KROK = 48;               // co ile kart curl-em sprawdzamy udział blokad w trakcie przebiegu
const ZAPAS_KREDYTOW = 800;           // tyle musi zostać po przebiegu (listing LEGO.pl ~75/tydz., karty ME)
const ROWNOLEGLE_FC = 4;              // równoległość odczytów przez Firecrawl
const FC_API = 'https://api.firecrawl.dev';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128 Safari/537.36';
const dzis = new Date().toISOString().slice(0, 10);

const redirects = JSON.parse(readFileSync(P('redirects.json'), 'utf8'));
const adresy = Object.entries(redirects.smyk ?? {}).filter(([nr, u]) => /^\d{4,7}$/.test(nr) && /^https?:/.test(u));
// --stare: tylko zestawy, których ceny nie odświeżyliśmy dzisiaj (domykanie
// błędów sieci z pierwszego przebiegu, bez ponownego pobierania 700 stron)
const feedPodglad = JSON.parse(readFileSync(P('oferty_feed.json'), 'utf8')).sety;
const tylkoStare = arg.includes('--stare');
const wybrane = tylkoStare
  ? adresy.filter(([nr]) => (feedPodglad[nr]?.daty ?? {}).smyk !== new Date().toISOString().slice(0, 10))
  : adresy;
const lista = limit ? wybrane.slice(0, limit) : wybrane;
console.log(`Kart Smyka do odczytu: ${lista.length}${lista.length !== adresy.length ? ` (z ${adresy.length})` : ''}${tylkoStare ? ' — tryb --stare' : ''}`);
if (!lista.length) { console.error('Brak adresów w redirects.smyk — najpierw zrzut katalogu.'); process.exit(2); }

// Strona blokady bota (Gcore) wraca z HTTP 200 i bez żadnego InStock — czyli
// wygląda dokładnie jak karta wyprzedanego zestawu i do 17.11.2026 skrypt
// zdejmował po niej oferty. Tego dnia dało to 558 „niedostępnych" z 704 kart
// zamiast zwykłych ~125; przebieg trzeba było wycofać ręcznie, a dane Smyka
// przywrócić z poprzedniego odczytu (wpis DANE WT w DZIENNIK.md). Dlatego
// blokada jest teraz osobnym stanem i zachowuje się jak błąd sieci: cena
// z poprzedniego przebiegu zostaje, oferta nie znika.
const BLOKADA = /Browser Validation Page|Gcore|Please enable cookies|enable cookies and JavaScript/i;

/** Cena z karty: itemProp="price" (liczba całkowita) + grosze z widocznej ceny. */
function zeStrony(html) {
  if (BLOKADA.test(html)) return { blokada: true, cena: null, dostepny: false };
  const dostepny = /schema\.org\/InStock/.test(html);
  // Firecrawl oddaje rawHtml z atrybutami małymi literami (itemprop), curl — jak SSR (itemProp)
  const meta = /itemprop="price"\s+content="([\d.]+)"/i.exec(html)?.[1];
  const widoczna = /price__new[^>]*>\s*([\d\s ]+,\d{2})/.exec(html)?.[1];
  const cena = widoczna
    ? Number(widoczna.replace(/[\s ]/g, '').replace(',', '.'))
    : meta ? Number(meta) : null;
  return { blokada: false, cena: cena > 0 ? cena : null, dostepny };
}

const pobierz = async (url) => {
  // sieć bywa kapryśna przy kilku równoległych połączeniach — jedno ponowienie
  // po sekundzie załatwia większość błędów „Recv failure / connection reset"
  for (let proba = 1; ; proba++) {
    try {
      const { stdout } = await wykonaj('curl', ['-sSL', '--max-time', '30', '--retry', '1', '--retry-delay', '1', '-A', UA, url], { maxBuffer: 8 * 1024 * 1024 });
      return stdout;
    } catch (e) {
      if (proba >= 2) throw e;
      await new Promise((r) => setTimeout(r, 1200));
    }
  }
};

// Firecrawl: jedno wywołanie /v2/scrape curl-em (natywny fetch nie idzie przez proxy
// środowiska — ta sama pułapka co w firecrawl.mjs). Zwraca surowy HTML karty.
const pobierzFirecrawl = async (url) => {
  const cialo = JSON.stringify({ url, formats: ['rawHtml'], onlyMainContent: false, maxAge: 0, proxy: 'basic' });
  for (let proba = 1; ; proba++) {
    try {
      const { stdout } = await wykonaj('curl', ['-sS', '--max-time', '120', '-X', 'POST', `${FC_API}/v2/scrape`,
        '-H', 'Content-Type: application/json', '-H', `Authorization: Bearer ${process.env.FIRECRAWL_KEY}`,
        '--data-binary', cialo], { maxBuffer: 16 * 1024 * 1024 });
      const dane = JSON.parse(stdout);
      if (dane.success === false || !dane.data) throw new Error(`Firecrawl: ${String(dane.error ?? stdout).slice(0, 80)}`);
      return dane.data.rawHtml ?? '';
    } catch (e) {
      // komunikat bez argumentów curla — w nich jest nagłówek z kluczem API
      const opis = String(e.message ?? e).replace(/Bearer\s+\S+/g, 'Bearer …').slice(0, 80);
      if (proba >= 2) throw new Error(opis);
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
};

async function kredytyFirecrawl() {
  try {
    const { stdout } = await wykonaj('curl', ['-sS', '--max-time', '30', `${FC_API}/v2/team/credit-usage`,
      '-H', `Authorization: Bearer ${process.env.FIRECRAWL_KEY}`]);
    const d = JSON.parse(stdout)?.data; return d?.remainingCredits ?? d?.remaining_credits ?? null;
  } catch { return null; }
}

async function partiami(el, fn, ile) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(ile, el.length) }, async () => {
    while (i < el.length) out.push(await fn(el[i++]));
  }));
  return out;
}

const odczytaj = (pobieracz) => async ([nr, url]) => {
  try {
    const { blokada, cena, dostepny } = zeStrony(await pobieracz(url));
    // Blokada bota to błąd odczytu, nie brak oferty — patrz komentarz przy BLOKADA.
    if (blokada) return { nr, stan: 'błąd: strona blokady bota (Gcore)' };
    // Karta zestawu wyprzedanego nie pokazuje ceny w ogóle (OutOfStock, przykład
    // 10333 Barad-dûr) — to nie błąd odczytu, tylko brak oferty.
    if (!dostepny) return { nr, stan: 'niedostępny' };
    if (!cena) return { nr, stan: 'bez ceny mimo InStock' };
    return { nr, cena, stan: 'ok' };
  } catch (e) {
    return { nr, stan: `błąd: ${String(e.message).slice(0, 60)}` };
  }
};

// Decyzja o źródle: curl (0 kredytów) albo Firecrawl (1 kredyt/kartę).
let zrodlo = 'curl';
let wyniki = [];
if (FIRECRAWL_WYMUS && FIRECRAWL_NIGDY) { console.error('--firecrawl i --bez-firecrawl naraz — wybierz jedno.'); process.exit(2); }
if (FIRECRAWL_WYMUS) {
  zrodlo = 'firecrawl';
} else {
  // próbka curl-em: pierwsze PROBKA kart — jeśli większość to blokada, przełączamy się
  const probka = lista.slice(0, PROBKA);
  const wynikiProbki = await partiami(probka, odczytaj(pobierz), ROWNOLEGLE);
  const blokad = wynikiProbki.filter((w) => /blokady bota/.test(w.stan)).length;
  console.log(`Próbka curl-em: ${probka.length} kart, ${blokad} blokad bota.`);
  if (blokad * 2 >= probka.length && probka.length >= 4) {
    if (FIRECRAWL_NIGDY) console.log('Blokada bota, ale --bez-firecrawl — zostaję przy curl-u (większość kart da błąd, ceny zostaną stare).');
    else if (dzis > DO_KIEDY_AUTO) console.log(`Blokada bota, ale automatyczne przełączenie na Firecrawl obowiązywało do ${DO_KIEDY_AUTO} — użyj --firecrawl jawnie albo odnów decyzję (RUNBOOK „Smyk").`);
    else if (!process.env.FIRECRAWL_KEY) console.log('Blokada bota, a FIRECRAWL_KEY brak — zostaję przy curl-u.');
    else zrodlo = 'firecrawl';
  }
  if (zrodlo === 'curl') {
    // Reszta curl-em, ale z kontrolą w trakcie: blokada Gcore narasta po kilkudziesięciu
    // żądaniach, więc co PROBKA_KROK kart liczymy udział blokad od początku przebiegu;
    // gdy przekroczy połowę, przerywamy curl i resztę (plus zablokowane) czyta Firecrawl.
    wyniki = wynikiProbki.slice();
    const reszta = lista.slice(probka.length);
    let i = 0;
    while (i < reszta.length) {
      const porcja = reszta.slice(i, i + PROBKA_KROK);
      wyniki.push(...await partiami(porcja, odczytaj(pobierz), ROWNOLEGLE));
      i += porcja.length;
      const blokadTeraz = wyniki.filter((w) => /blokady bota/.test(w.stan)).length;
      if (blokadTeraz * 2 >= wyniki.length && wyniki.length >= PROBKA_KROK * 2) {
        const pozostale = reszta.length - i;
        console.log(`Curl: ${blokadTeraz} blokad na ${wyniki.length} odczytanych — blokada narasta w trakcie przebiegu.`);
        if (FIRECRAWL_NIGDY) { console.log('--bez-firecrawl — dokańczam curl-em (większość kart da błąd, ceny zostaną stare).'); continue; }
        if (dzis > DO_KIEDY_AUTO) { console.log(`Automatyczne przełączenie na Firecrawl obowiązywało do ${DO_KIEDY_AUTO} — dokańczam curl-em.`); continue; }
        if (!process.env.FIRECRAWL_KEY) { console.log('Brak FIRECRAWL_KEY — dokańczam curl-em.'); continue; }
        zrodlo = 'firecrawl-reszta';
        console.log(`Przełączam na Firecrawl: ${pozostale} nieodczytanych + ${blokadTeraz} zablokowanych kart.`);
        break;
      }
    }
    if (zrodlo === 'firecrawl-reszta') {
      // do ponownego odczytu: karty jeszcze nieodczytane i te, które dostały blokadę
      const zablokowane = new Set(wyniki.filter((w) => /blokady bota/.test(w.stan)).map((w) => w.nr));
      const doFirecrawla = reszta.slice(i).concat(lista.filter(([nr]) => zablokowane.has(nr)));
      wyniki = wyniki.filter((w) => !zablokowane.has(w.nr));
      const kredyty = await kredytyFirecrawl();
      if (kredyty !== null && kredyty - doFirecrawla.length < ZAPAS_KREDYTOW) {
        console.log(`Firecrawl: na koncie ${kredyty} kredytów, ${doFirecrawla.length} kart zostawiłoby mniej niż zapas ${ZAPAS_KREDYTOW} — zostaję przy wyniku curl-a (zablokowane karty = błąd, ceny zostają stare).`);
        wyniki.push(...doFirecrawla.map(([nr]) => ({ nr, stan: 'błąd: strona blokady bota (Gcore), Firecrawl pominięty — brak zapasu kredytów' })));
      } else {
        console.log(`Źródło (reszta): Firecrawl — ${doFirecrawla.length} kart ≈ ${doFirecrawla.length} kredytów, na koncie ${kredyty ?? '?'}.`);
        const t0 = Date.now();
        wyniki.push(...await partiami(doFirecrawla, odczytaj(pobierzFirecrawl), ROWNOLEGLE_FC));
        const po = await kredytyFirecrawl();
        console.log(`Firecrawl: ${((Date.now() - t0) / 60000).toFixed(1)} min, kredyty ${kredyty ?? '?'} → ${po ?? '?'}.`);
      }
    }
  }
}
if (zrodlo === 'firecrawl') {
  if (!process.env.FIRECRAWL_KEY) { console.error('--firecrawl wymaga FIRECRAWL_KEY w środowisku.'); process.exit(2); }
  const kredyty = await kredytyFirecrawl();
  const koszt = lista.length;
  if (kredyty !== null && kredyty - koszt < ZAPAS_KREDYTOW) {
    console.error(`Firecrawl: na koncie ${kredyty} kredytów, odczyt ${koszt} kart zostawiłby mniej niż zapas ${ZAPAS_KREDYTOW} — przerywam bez odczytu (ceny Smyka zostają stare). Zmniejsz --limit albo poczekaj na odnowienie puli.`);
    process.exit(3);
  }
  console.log(`Źródło: Firecrawl (proxy basic, rawHtml) — ${koszt} kart ≈ ${koszt} kredytów, na koncie ${kredyty ?? '?'}; po ${ROWNOLEGLE_FC} naraz.`);
  const t0 = Date.now();
  wyniki = await partiami(lista, odczytaj(pobierzFirecrawl), ROWNOLEGLE_FC);
  const po = await kredytyFirecrawl();
  console.log(`Firecrawl: ${((Date.now() - t0) / 60000).toFixed(1)} min, kredyty ${kredyty ?? '?'} → ${po ?? '?'}${kredyty !== null && po !== null ? ` (zużyte ${kredyty - po})` : ''}.`);
} else if (zrodlo === 'curl') {
  console.log('Źródło: curl (0 kredytów).');
}

const ok = wyniki.filter((w) => w.stan === 'ok');
const niedostepne = wyniki.filter((w) => w.stan === 'niedostępny');
const bledy = wyniki.filter((w) => w.stan !== 'ok' && w.stan !== 'niedostępny');
console.log(`Odczytane: ${ok.length} z ceną, ${niedostepne.length} niedostępnych, ${bledy.length} błędów.`);
for (const b of bledy.slice(0, 8)) console.log(`  ${b.nr}: ${b.stan}`);

const feedTekst = readFileSync(P('oferty_feed.json'), 'utf8');
const feed = JSON.parse(feedTekst);
const setyTekst = readFileSync(P('sety.json'), 'utf8');
const sety = JSON.parse(setyTekst);
const przedFeed = Object.keys(feed.sety).length;
const przedSety = Object.keys(sety).length;

let zmianyFeed = 0, zmianySety = 0, usuniete = 0;
for (const { nr, cena, stan } of wyniki) {
  const w = feed.sety[nr];
  if (!w) continue;
  if (stan === 'ok') {
    if ((w.oferty ??= {}).smyk !== cena) zmianyFeed++;
    w.oferty.smyk = cena;
    (w.daty ??= {}).smyk = dzis;
    const s = sety[nr];
    if (s) {
      s.oferty ??= [];
      const i = s.oferty.findIndex((o) => o.sklep === 'smyk');
      const oferta = { sklep: 'smyk', cena, data: dzis };
      if (i >= 0) { if (s.oferty[i].cena !== cena || s.oferty[i].data !== dzis) zmianySety++; s.oferty[i] = oferta; }
      else { s.oferty.push(oferta); zmianySety++; }
      s.oferty.sort((a, b) => String(a.sklep).localeCompare(String(b.sklep), 'pl'));
    }
  } else if (stan === 'niedostępny') {
    if (w.oferty?.smyk !== undefined) { delete w.oferty.smyk; delete w.daty?.smyk; usuniete++; }
    const s = sety[nr];
    if (s?.oferty) s.oferty = s.oferty.filter((o) => o.sklep !== 'smyk');
  }
  // błąd sieci nie kasuje wczorajszej ceny — zostaje ze swoją starą datą
}
console.log(`Zmiany: feed ${zmianyFeed}, sety ${zmianySety}, zdjęte oferty (brak w sprzedaży) ${usuniete}.`);
if (sucho) { console.log('Tryb --sucho: nic nie zapisano.'); process.exit(0); }

feed._meta.smyk_pobrano = dzis;
zapiszFeed(P('oferty_feed.json'), feed, feedTekst);
zapiszSety(P('sety.json'), sety, setyTekst);
const poFeed = Object.keys(JSON.parse(readFileSync(P('oferty_feed.json'), 'utf8')).sety).length;
const poSety = Object.keys(JSON.parse(readFileSync(P('sety.json'), 'utf8'))).length;
if (poFeed < przedFeed || poSety < przedSety) throw new Error(`walidacja: ubyło wpisów (feed ${przedFeed}→${poFeed}, sety ${przedSety}→${poSety})`);
console.log(`Zapisano. feed ${poFeed}, sety ${poSety}, data odczytu ${dzis}.`);
