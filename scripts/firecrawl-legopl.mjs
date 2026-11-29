#!/usr/bin/env node
// Zaciąg katalogu lego.com/pl-pl przez Firecrawl — ceny katalogowe do rejestru.
//
// Po co: lego.pl oddaje serwerowi 403 (blokada ruchu serwerowego), a Chromium
// w tym środowisku nie ma sieci wychodzącej. Firecrawl renderuje stronę u siebie
// i oddaje gotowe dane, więc zaciąg da się odpalać z runnera bez człowieka.
//
// Domyślnie czytamy MARKDOWN i parsujemy go regułą (scripts/parser-legopl.mjs).
// Ekstrakcja przez model jest w odwodzie (--tryb ekstrakcja), bo kosztuje 5×
// więcej (5 kredytów za stronę wobec 1) i — sprawdzone 28.08.2026 na pierwszej
// stronie listingu — myli liczbę elementów z ceną przed obniżką: dla wszystkich
// 22 kafelków wstawiła `priceBefore` równe liczbie klocków. Do rejestru cen
// katalogowych, który jest write-once, taki błąd nie może mieć wstępu.
//
// PUŁAPKA CENOWA (patrz RUNBOOK): na listingu `price` to cena BIEŻĄCA — przy
// promocji obniżona. Ceną katalogową jest wtedy `priceBefore`. Status
// „Ostatnie zestawy” to NIE promocja (cena jest katalogowa), za to
// „Czyszczenie magazynu -30%”, „Wyprzedaż -30%” i „Niedostepne -50%” już tak.
// Pozycję promocyjną bez `priceBefore` pomijamy — lepiej brak niż zaniżona cena
// w rejestrze, który ma pierwszeństwo przed wszystkim.
//
// Wymaga FIRECRAWL_KEY. Użycie:
//   node scripts/firecrawl-legopl.mjs --wyjscie katalog-legopl.json
//   node scripts/firecrawl-legopl.mjs --strony 3            # próbka: 3 strony z każdego listingu
//   node scripts/firecrawl-legopl.mjs --black-friday        # dodatkowo listing kampanii BF/CM
//   node scripts/firecrawl-legopl.mjs --kampania <url>      # dodatkowo dowolny listing kampanii
//   node scripts/firecrawl-legopl.mjs --rrp ceny-rrp.json   # dodatkowo plik dla wczytaj-rrp.mjs
//   node scripts/firecrawl-legopl.mjs --mimo-alarmu         # zapisz mimo alarmu strażnika (tylko człowiek)
//   node scripts/firecrawl-legopl.mjs --z-pliku katalog.json --rrp ceny-rrp.json
//       ^ bez zaciągu: przelicza gotowy katalog (np. dostarczony przez Cowork)
//         tą samą regułą cenową. Nie wymaga klucza.
//
// Dalej: node scripts/wczytaj-rrp.mjs ceny-rrp.json --zrodlo "lego.pl (Firecrawl)"

import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { ekstrakcja, scrape } from './firecrawl.mjs';
import { parsujListing, policzKafelki } from './parser-legopl.mjs';

const LISTING = 'https://www.lego.com/pl-pl/categories/all-sets';
// Dział wyprzedaży chodzimy OSOBNO, choć przeceny bywają też w /all-sets.
// Powód (14.10.2026): parser gubił kafelki przecenione (sklejona linia z dwiema
// kwotami), więc 43 zestawy miały w oferty_feed cenę LEGO sprzed obniżki, a po
// 14 dniach nieobecności na listingu `lego-ceny.mjs` oznaczyłby je jako EOL.
// Parser jest poprawiony, ale drugi listing kosztuje ~4 kredyty i daje pewność,
// że żaden przeceniony zestaw nie wypadnie przez niepełne stronicowanie /all-sets.
const WYPRZEDAZ = 'https://www.lego.com/pl-pl/categories/sales-and-deals';
const LISTINGI = [LISTING, WYPRZEDAZ];
// Trzeci listing NA ŻĄDANIE (od 29.11.2026). Powód: w weekend Black Friday
// przeceny żyją na osobnej stronie kampanii, nie w /all-sets ani /sales-and-deals.
// Sprawdzone 28.11.2026: 75192, 21333, 10335, 21353 i 75367 były przecenione na
// karcie /black-friday-deals i NIE WYSTĄPIŁY w żadnym z dwóch listingów, więc
// tabela huba pokazywała dla nich cenę katalogową z poprzedniego tygodnia.
// `--kampania <url>` dokłada dowolny listing kampanii, `--black-friday` to skrót.
const BLACK_FRIDAY = 'https://www.lego.com/pl-pl/black-friday-deals';
const NA_STRONIE = 24; // tyle kafelków oddaje jedna strona listingu
// Strażnik parsera (od 14.10.2026). Na stronie, z której parser zgubił więcej
// niż ZGUBIONE_NA_STRONIE kafelków, coś się rozjechało — 14.10 stary parser
// wyciągał z pierwszej strony wyprzedaży 0 produktów z 19. Kalibracja tego dnia:
// poprawiony parser 19/19 (wyprzedaż) i 24/24 (katalog), więc próg 2 to zapas
// na pojedynczy kafelek bez ceny, nie na systematyczny błąd. Pełny przebieg
// katalogu poniżej MIN_ZESTAWOW zestawów to listing urwany (22.09: 938).
const ZGUBIONE_NA_STRONIE = 2;
const MIN_ZESTAWOW = 800;

const args = process.argv.slice(2);
const opcja = (n) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : null;
};
const wyjscie = opcja('wyjscie') ?? 'katalog-legopl.json';
const plikRrp = opcja('rrp');
const limitStron = Number(opcja('strony') ?? 0) || Infinity;
const zPliku = opcja('z-pliku');
const mimoAlarmu = args.includes('--mimo-alarmu');
const tryb = opcja('tryb') ?? 'markdown'; // 'markdown' (tanio, regułą) | 'ekstrakcja' (drogo, modelem)
const kampania = args.includes('--black-friday') ? BLACK_FRIDAY : opcja('kampania');
if (kampania) LISTINGI.push(kampania);
const etykietaDla = (baza) =>
  baza === WYPRZEDAZ ? 'wyprzedaż' : baza === kampania ? 'kampania' : 'katalog';
if (!['markdown', 'ekstrakcja'].includes(tryb)) {
  console.error("--tryb przyjmuje 'markdown' albo 'ekstrakcja'.");
  process.exit(2);
}

const SCHEMAT = {
  type: 'object',
  properties: {
    products: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Nazwa produktu bez znaku towarowego' },
          url: { type: 'string', description: 'Pełny adres karty produktu' },
          price: { type: 'number', description: 'Cena bieżąca w PLN, liczba' },
          priceBefore: { type: 'number', description: 'Cena przed obniżką w PLN, tylko gdy widnieje przekreślona' },
          status: { type: 'string', description: 'Etykieta z kafelka: Nowość, Ekskluzywne, Wyprzedaż -30%, Ostatnie zestawy, Niedostępne itp.' },
          elements: { type: 'integer', description: 'Liczba elementów, gdy podana na kafelku' },
          category: {
            type: 'string',
            enum: ['zestaw', 'akcesoria/merch'],
            description:
              'zestaw = zestaw klocków do zbudowania. akcesoria/merch = breloki, torby, kubki, ' +
              'odzież, pojemniki, zawieszki, gadżety, książki, pisaki, zestawy LEGO SERIOUS PLAY.',
          },
        },
        required: ['name', 'url', 'price'],
      },
    },
  },
  required: ['products'],
};

const POLECENIE =
  'Wypisz wszystkie produkty widoczne na tej stronie listingu sklepu LEGO. ' +
  'Ceny podaj jako liczby w złotych (np. 249.99). Jeśli kafelek pokazuje cenę ' +
  'przekreśloną obok obniżonej, przekreśloną wpisz w priceBefore, a obniżoną w price. ' +
  'Kategorię rozstrzygnij po tym, czy produkt jest zestawem klocków do zbudowania, ' +
  'czy gadżetem/akcesorium (brelok, torba, kubek, odzież, pojemnik, zawieszka, książka). ' +
  'Nie wymyślaj produktów, których na stronie nie ma.';

// Numer zestawu bierzemy z adresu karty produktu, nie z nazwy — nazwa bywa myląca
// („LEGO 2 w 1”, roczniki w tytule), a slug URL kończy się numerem katalogowym.
const NUMER_Z_URL = /-(\d{4,7})(?:[/?#]|$)/;

const PROMOCJA = /-\s*\d{1,2}\s*%|wyprzeda|czyszczenie magazynu/i;

// LEGO PL wycenia zestawy wyłącznie na końcówkach .99 i .49 — w katalogu
// z 28.08 na 814 zestawów było 805× .99 i 7× .49, ani jednej ceny na pełnych
// złotówkach. Dlatego .00 NIE jest tu dozwolone: to właśnie kształt liczby
// elementów, którą ekstrakcja potrafi podstawić w miejsce ceny.
function cenaZDrabiny(cena) {
  if (typeof cena !== 'number' || cena <= 0) return false;
  const grosze = Math.round(cena * 100) % 100;
  return grosze === 99 || grosze === 49;
}

function ustalNumer(url = '') {
  return NUMER_Z_URL.exec(url.split('?')[0])?.[1] ?? null;
}

// Kategorię rozstrzyga model przy ekstrakcji — z samego listingu nie da się jej
// wyliczyć regułą (adresy wszystkich produktów mają ten sam segment /product/,
// a liczby elementów brakuje przy 119 zestawach i jest przy 11 akcesoriach).
// Poniższe to wyłącznie awaryjne uzupełnienie, gdyby model pola nie podał.
function ustalKategorie(p) {
  if (p.category === 'zestaw' || p.category === 'akcesoria/merch') return p.category;
  if (/breloc|torba|kubek|koszul|plecak|pi[oó]rnik|zawieszk|pojemnik|wiaderk|serious play/i.test(p.name ?? ''))
    return 'akcesoria/merch';
  return typeof p.elements === 'number' && p.elements > 0 ? 'zestaw' : 'akcesoria/merch';
}

const kafelkiStron = []; // { etykieta, nr, kafelki, produkty } — dla strażnika parsera

async function pobierzStrone(baza, nr) {
  const url = nr === 1 ? baza : `${baza}?page=${nr}`;
  for (let proba = 1; proba <= 3; proba++) {
    try {
      if (tryb === 'markdown') {
        const dane = scrape(url, { formaty: ['markdown'], czekaj: 3000, dodatkowe: { maxAge: 0 } });
        const md = dane?.markdown ?? '';
        const produkty = parsujListing(md);
        kafelkiStron.push({
          etykieta: etykietaDla(baza),
          nr,
          kafelki: policzKafelki(md),
          produkty: produkty.length,
        });
        return produkty;
      }
      const dane = ekstrakcja(url, SCHEMAT, { polecenie: POLECENIE, czekaj: 3000 });
      return dane?.products ?? [];
    } catch (e) {
      console.error(`  strona ${nr}, próba ${proba}: ${e.message.slice(0, 160)}`);
      if (proba === 3) return null;
      execFileSync('sleep', [String(proba * 5)]);
    }
  }
}

const zebrane = new Map(); // nr -> produkt
const bledy = [];
let strona = 0;
let pusteZRzedu = 0;

if (zPliku) {
  const gotowy = JSON.parse(readFileSync(zPliku, 'utf8'));
  for (const p of gotowy.products ?? gotowy) {
    const nr = String(p.setNumber ?? ustalNumer(p.url) ?? '');
    if (!nr) continue;
    zebrane.set(nr, { ...p, setNumber: nr, category: ustalKategorie(p) });
  }
  strona = gotowy.meta?.pagesScraped ?? 0;
  console.log(`Wczytano ${zebrane.size} pozycji z ${zPliku} (bez zaciągu).`);
}

async function przejdzListing(baza, etykieta) {
  let wlasna = 0;      // numer strony w obrębie tego listingu
  let pusteZRzedu = 0;
  // Listing, który IGNORUJE ?page= (29.11.2026: strona kampanii Black Friday
  // oddawała te same 34 kafelki na każdej stronie, więc pętla kręciła się
  // w nieskończoność i paliła kredyty — zatrzymana po 35 stronach). Gdy strona
  // zwróci dokładnie ten sam zestaw numerów co poprzednia, kończymy ten listing.
  let poprzedniaStrona = null;
  while (wlasna < limitStron) {   // --strony ogranicza KAŻDY listing z osobna
    wlasna += 1;
    strona += 1;
    const produkty = await pobierzStrone(baza, wlasna);
    if (produkty === null) {
      bledy.push(`${etykieta}:${wlasna}`);
      if (bledy.length >= 5) {
        console.error('Pięć stron nie do pobrania — przerywam, żeby nie zapisać kadłubka.');
        return false;
      }
      continue;
    }
    if (produkty.length === 0) {
      pusteZRzedu += 1;
      if (pusteZRzedu >= 2) return true; // koniec listingu
      continue;
    }
    pusteZRzedu = 0;

    const odcisk = produkty.map((p) => ustalNumer(p.url) ?? '').sort().join(',');
    if (poprzedniaStrona !== null && odcisk === poprzedniaStrona) {
      console.log(`  ${etykieta}: strona ${wlasna} powtarza stronę ${wlasna - 1} — listing nie stronicuje, kończę go.`);
      return true;
    }
    poprzedniaStrona = odcisk;

    let nowe = 0;
    for (const p of produkty) {
      const nr = ustalNumer(p.url);
      if (!nr || zebrane.has(nr)) continue;
      zebrane.set(nr, {
        setNumber: nr,
        name: (p.name ?? '').replace(/®|™/g, '').trim(),
        price: p.price,
        status: p.status ?? null,
        ...(Array.isArray(p.labels) && p.labels.length ? { labels: p.labels } : {}),
        url: p.url,
        ...(typeof p.elements === 'number' ? { elements: p.elements } : {}),
        ...(typeof p.priceBefore === 'number' ? { priceBefore: p.priceBefore } : {}),
        category: ustalKategorie(p),
      });
      nowe += 1;
    }
    console.log(`${etykieta} strona ${wlasna}: ${produkty.length} kafelków, ${nowe} nowych (łącznie ${zebrane.size})`);
    if (produkty.length < NA_STRONIE / 2 && wlasna > 1) return true; // ostatnia, niepełna strona
  }
  return true;
}

if (!zPliku) {
  for (const baza of LISTINGI) {
    const etykieta = etykietaDla(baza);
    const przed = zebrane.size;
    const dalej = await przejdzListing(baza, etykieta);
    console.log(`  ${etykieta}: ${zebrane.size - przed} pozycji, których nie miał poprzedni listing`);
    if (!dalej) break;
  }
}

const produkty = [...zebrane.values()];
if (produkty.length === 0) {
  console.error('Nic nie pobrano — nie nadpisuję niczego.');
  process.exit(1);
}

const zestawy = produkty.filter((p) => p.category === 'zestaw');
const promocje = produkty.filter((p) => PROMOCJA.test(p.status ?? '') || p.priceBefore);

// ── strażnik parsera ──
// Zamiast po cichu zapisać katalog bez części kafelków (14.10.2026: wypadały
// wszystkie przecenione, a lego-ceny.mjs po 14 dniach oznaczyłby je jako EOL)
// przerywamy BEZ zapisu. Tydzień bez odczytu lego.pl nic nie psuje — EOL wymaga
// 14 dni nieobecności — a zapisany kadłubek psuje dostępność i ceny.
if (!zPliku && tryb === 'markdown') {
  const alarmy = [];
  const zgubione = kafelkiStron.filter((s) => s.kafelki - s.produkty > ZGUBIONE_NA_STRONIE);
  for (const s of zgubione)
    alarmy.push(`${s.etykieta} strona ${s.nr}: parser odczytał ${s.produkty} z ${s.kafelki} kafelków`);
  const sumaKafelkow = kafelkiStron.reduce((a, s) => a + s.kafelki, 0);
  const sumaProduktow = kafelkiStron.reduce((a, s) => a + s.produkty, 0);
  const wyprzedaz = kafelkiStron.filter((s) => s.etykieta === 'wyprzedaż');
  if (wyprzedaz.length && !bledy.some((b) => b.startsWith('wyprzedaż')) && wyprzedaz.every((s) => s.produkty === 0))
    alarmy.push('dział wyprzedaży nie dał ani jednego produktu (14.10 było 74)');
  if (promocje.length === 0) alarmy.push('zero pozycji w promocji — LEGO.pl zawsze ma jakieś przeceny');
  if (limitStron === Infinity && zestawy.length < MIN_ZESTAWOW)
    alarmy.push(`tylko ${zestawy.length} zestawów (próg ${MIN_ZESTAWOW}; 22.09 było 938) — listing urwany`);
  console.log(`Strażnik parsera: ${sumaProduktow} produktów z ${sumaKafelkow} kafelków na ${kafelkiStron.length} stronach.`);
  if (alarmy.length) {
    console.error('\nALARM PARSERA LEGO.pl — ' + (mimoAlarmu ? 'zapisuję mimo to (--mimo-alarmu).' : 'NIE zapisuję katalogu ani pliku RRP.'));
    for (const a of alarmy) console.error(`  - ${a}`);
    console.error(
      'Najpewniej LEGO.pl zmieniło układ kafelka. Test bez kredytów i opis poprzedniej awarii:\n' +
        'RUNBOOK.md, „lego.pl: dostępne przez Firecrawl", czwarta pułapka. Poprawka parsera to\n' +
        'zadanie dla sesji Code; runner zgłasza to w „Kto co robi" i nie wczytuje danych.',
    );
    if (!mimoAlarmu) process.exit(3);
  }
}

const katalog = {
  meta: {
    source: LISTINGI.join(' + '),
    scrapedAt: new Date().toISOString().slice(0, 10),
    currency: 'PLN',
    priceType: 'cena bieżąca sklepu LEGO PL (katalogowa lub promocyjna; priceBefore = cena przed obniżką)',
    productsTotal: produkty.length,
    sets: zestawy.length,
    accessories: produkty.length - zestawy.length,
    promotions: promocje.length,
    pagesScraped: strona,
    ...(bledy.length ? { pagesFailed: bledy } : {}),
    mode: tryb,
    note:
      `Zaciąg automatyczny (scripts/firecrawl-legopl.mjs, tryb ${tryb}). Numery z URL produktu. ` +
      'Pole category jest orientacyjne — do rejestru cen i tak wchodzą tylko numery z katalogu serwisu.',
  },
  products: produkty,
};
writeFileSync(wyjscie, `${JSON.stringify(katalog, null, 1)}\n`);
console.log(
  `\nZapisano ${wyjscie}: ${produkty.length} pozycji (${zestawy.length} zestawów, ${promocje.length} w promocji)` +
    (bledy.length ? `, strony nie do pobrania: ${bledy.join(', ')}` : ''),
);

// ── plik dla rejestru cen katalogowych ──
// Rejestr jest write-once i ma pierwszeństwo przed wszystkim, więc wpuszczamy do
// niego wyłącznie numery, które znamy z src/data/katalog.json. Gdyby model wziął
// brelok za zestaw, jego cena i tak nie trafi do rejestru — wyląduje w pliku
// „spoza katalogu”, do obejrzenia ludzkim okiem.
if (plikRrp) {
  const katalogSerwisu = JSON.parse(readFileSync('src/data/katalog.json', 'utf8'));
  const znane = new Set(
    Object.entries(katalogSerwisu)
      .filter(([seria]) => seria !== '_meta')
      .flatMap(([, lista]) => (Array.isArray(lista) ? lista.map((z) => String(z.numer)) : [])),
  );

  const ceny = {};
  const spozaKatalogu = {};
  const pozaDrabina = [];
  const pomylonaZElementami = [];
  let pominiete = 0;
  for (const p of zestawy) {
    const wPromocji = PROMOCJA.test(p.status ?? '') || typeof p.priceBefore === 'number';
    const cena = wPromocji ? p.priceBefore : p.price;
    if (typeof cena !== 'number' || cena <= 0) {
      pominiete += 1; // promocja bez ceny sprzed obniżki — lepiej brak niż zaniżona
      continue;
    }
    if (typeof p.priceBefore === 'number' && p.priceBefore === p.elements) {
      // klasyczny błąd ekstrakcji: liczba klocków podstawiona jako cena sprzed obniżki
      pomylonaZElementami.push([p.setNumber, p.priceBefore, p.name]);
      continue;
    }
    if (!cenaZDrabiny(cena)) {
      pozaDrabina.push([p.setNumber, cena, p.name]);
      continue;
    }
    if (znane.has(p.setNumber)) ceny[p.setNumber] = cena;
    else spozaKatalogu[p.setNumber] = { cena, nazwa: p.name, url: p.url };
  }

  writeFileSync(plikRrp, `${JSON.stringify(ceny, null, 1)}\n`);
  console.log(
    `Zapisano ${plikRrp}: ${Object.keys(ceny).length} cen katalogowych dla zestawów z katalogu` +
      (pominiete ? `, pominięto ${pominiete} (promocja bez ceny sprzed obniżki)` : ''),
  );

  if (pomylonaZElementami.length) {
    console.log(`\nODRZUCONE — cena sprzed obniżki równa liczbie elementów (błąd ekstrakcji):`);
    for (const [nr, w, nazwa] of pomylonaZElementami) console.log(`  ${nr}  ${w}  ${nazwa}`);
  }
  if (pozaDrabina.length) {
    console.log(`\nODRZUCONE — cena poza polską drabiną (.99/.49), prawdopodobny błąd odczytu:`);
    for (const [nr, cena, nazwa] of pozaDrabina) console.log(`  ${nr}  ${cena}  ${nazwa}`);
  }

  const plikNowe = plikRrp.replace(/(\.json)?$/, '-spoza-katalogu.json');
  writeFileSync(plikNowe, `${JSON.stringify(spozaKatalogu, null, 1)}\n`);
  console.log(`Zapisano ${plikNowe}: ${Object.keys(spozaKatalogu).length} pozycji spoza katalogu serwisu (do przeglądu).`);
  console.log(`Dalej: node scripts/wczytaj-rrp.mjs ${plikRrp} --zrodlo "lego.pl (Firecrawl)" --sucho`);
}
