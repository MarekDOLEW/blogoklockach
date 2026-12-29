// Galerie zdjęć zestawów ze sklepu planetaklockow.pl → src/data/galerie.json (07.12.2026).
//
// Dla każdego zestawu z kartą redakcyjną (karty_setow.json) bez wpisu w galerie.json:
//   1. szuka strony produktu w sklepie (wyszukiwarka sklepu, link /lego-<nr>-…),
//   2. zbiera identyfikatory zdjęć produktowych (productGfx_<id>) w kolejności ze strony,
//   3. odrzuca zdjęcie główne (to samo, co w obrazy.json), pliki poniżej MIN_BAJTOW
//      (puste schematy, kadry bez treści), schematy instrukcji i drugie ujęcie pudełka
//      (odcisk dHash jak w obrazy.json – sklep ma własny pakshot pod innym id),
//      zostawia do MAKS_ZDJEC pierwszych,
//   4. dopisuje wpis do galerie.json (append-only; istniejących nie rusza).
// Źródło i format URL identyczne z dotychczasowymi galeriami (1024 px, JPEG).
// Po przebiegu zdjęcia trzeba wgrać do R2: node scripts/r2-obrazy.mjs --galerie
// (albo --klucze), bo Planeta odrzuca pobrania z workera (RUNBOOK).
//
// Kto uruchamia: człowiek na żądanie (sesja). Przykłady:
//   node scripts/galerie-planeta.mjs                 # wszystkie karty bez galerii
//   node scripts/galerie-planeta.mjs 21064 21065     # wskazane numery
//   node scripts/galerie-planeta.mjs --limit 50      # najwyżej 50 nowych galerii
//   node scripts/galerie-planeta.mjs --przejrzyj     # istniejące galerie: usuń schematy instrukcji i duplikaty
//                                                   # pudełka; czyta kopie z produkcji (/img/<nr>-<i>.jpg), nie ze sklepu
//                                                   # (potem r2-obrazy.mjs --klucze dla zmienionych zestawów –
//                                                   # pozycje w taśmie się przesuwają, kopie w R2 trzeba nadpisać)
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const MIN_BAJTOW = 35_000;   // wyżej nie: frontalne ujęcie modelu 21064 ma 39 KB
// Schemat z instrukcji = szare kreski na bieli: po podłożeniu bieli prawie zero pikseli ciemnych
// i zero kolorowych (pomiar 07.12.2026: schematy 0,0 %, najsłabsze prawdziwe zdjęcie 3,2 % ciemnych).
const MIN_CIEMNYCH = 0.01;
const MIN_KOLOROWYCH = 0.01;
// Duplikat pudełka: dHash 8×8 po przycięciu białych marginesów. Pomiar 29.12.2026 na 11 zestawach:
// drugie ujęcie pudełka ze sklepu = 0 bitów różnicy, najbliższe prawdziwe zdjęcie 16 (42215).
const PROG_DUPLIKATU = 8;
const PRODUKCJA_IMG = 'https://tylkoklocki.pl/img/';
const MAKS_ZDJEC = 8;
const ROWNOLEGLE = 2;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const dane = (p) => JSON.parse(readFileSync(new URL(`../src/data/${p}`, import.meta.url), 'utf8'));
const sciezkaGalerii = new URL('../src/data/galerie.json', import.meta.url);

const arg = process.argv.slice(2);
const limit = arg.includes('--limit') ? Number(arg[arg.indexOf('--limit') + 1]) : Infinity;
const wskazane = arg.filter((a) => /^\d{4,7}$/.test(a));

const karty = dane('karty_setow.json');
const obrazy = dane('obrazy.json');
const galerie = dane('galerie.json');
const kandydaci = (wskazane.length ? wskazane : Object.keys(karty))
  .filter((nr) => /^\d{4,7}$/.test(nr) && !galerie[nr])
  .slice(0, limit);

const pobierz = async (url) => {
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000), redirect: 'follow' });
      if (r.ok) return await r.text();
      if (r.status === 404) return null;
    } catch {}
    await new Promise((res) => setTimeout(res, 800));
  }
  return null;
};
// Sklep odrzuca część zapytań przy większym tempie (pierwszy przebieg 07.12.2026: 849 zestawów
// „bez zdjęć”, choć sprawdzane pojedynczo miały komplet) – stąd ponowne próby z odstępem.
const rozmiar = async (url) => {
  for (let proba = 0; proba < 4; proba++) {
    try {
      const r = await fetch(url, { method: 'HEAD', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(15000) });
      if (r.status === 404) return 0;
      if (r.ok && /^image\//.test(r.headers.get('content-type') ?? '')) return Number(r.headers.get('content-length') ?? 0);
    } catch {}
    await new Promise((res) => setTimeout(res, 1500 * (proba + 1)));
  }
  return 0;
};

const odciskZ = async (buf) => {
  const { data } = await sharp(buf).flatten({ background: '#ffffff' }).trim({ threshold: 25 }).greyscale()
    .resize(9, 8, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  let bity = '';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bity += data[y * 9 + x] < data[y * 9 + x + 1] ? '1' : '0';
  return bity;
};
const roznica = (a, b) => { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d; };

/** Pobiera plik i ocenia: { zdjecie: true (zdjęcie) / false (schemat instrukcji, pusty kadr), odcisk }.
 *  null = nie udało się pobrać. */
const analiza = async (url) => {
  for (let proba = 0; proba < 3; proba++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(25000) });
      if (r.status === 404) return { zdjecie: false, odcisk: null, brak: true };
      if (!r.ok) throw new Error(String(r.status));
      const buf = Buffer.from(await r.arrayBuffer());
      const { data } = await sharp(buf).flatten({ background: '#ffffff' }).resize(160, 160, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      let ciemne = 0, kolorowe = 0;
      const n = data.length / 3;
      for (let i = 0; i < data.length; i += 3) {
        const r0 = data[i], g0 = data[i + 1], b0 = data[i + 2];
        const max = Math.max(r0, g0, b0), min = Math.min(r0, g0, b0);
        if (max < 200) ciemne++;
        if (max > 60 && max - min > 0.27 * max) kolorowe++;
      }
      const zdjecie = ciemne / n >= MIN_CIEMNYCH || kolorowe / n >= MIN_KOLOROWYCH;
      return { zdjecie, odcisk: zdjecie ? await odciskZ(buf) : null };
    } catch {}
    await new Promise((res) => setTimeout(res, 1500 * (proba + 1)));
  }
  return null;
};
/** Odcisk zdjęcia głównego (pudełka) – ze źródła z obrazy.json, a gdy padnie, z kopii na produkcji. */
const odciskPudelka = async (nr) => {
  for (const url of [obrazy[nr], `${PRODUKCJA_IMG}${nr}.jpg`]) {
    if (!url) continue;
    const a = await analiza(url);
    if (a?.odcisk) return a.odcisk;
  }
  return null;
};

const glowneId = (nr) => /productGfx_([0-9a-f]+)_/.exec(obrazy[nr] ?? '')?.[1] ?? null;

async function galeriaDla(nr) {
  const szukaj = await pobierz(`https://planetaklockow.pl/pl/searchquery/${nr}/1/phot/5?url=${nr}`);
  if (!szukaj) return { nr, powod: 'brak wyszukiwarki' };
  const m = new RegExp(`href="(/lego-${nr}-[^"]+)"`).exec(szukaj);
  if (!m) return { nr, powod: 'brak produktu' };
  const strona = await pobierz(`https://planetaklockow.pl${m[1]}`);
  if (!strona) return { nr, powod: 'brak strony' };
  // tylko grafiki TEGO produktu (nazwa pliku zaczyna się od LEGO-<nr>-); strona ma też
  // kafelki polecanych zestawów z własnymi productGfx – 10359 łapał Williamsa i kwiaty Icons
  // dwie konwencje nazw w sklepie: LEGO-<nr>-<slug> oraz surowe nazwy LEGO <nr>_Box1_v29 / <nr>_WEB_SEC01_NOBG
  // trzy konwencje nazw w sklepie: LEGO-<nr>-<slug>, LEGO-<Seria>-<nr>-<slug> / <nr>-<slug> (numer
  // gdziekolwiek jako osobny człon) oraz surowe nazwy LEGO <nr>_Box1_v29 / <nr>_WEB_SEC01_NOBG
  const wlasne = new RegExp(`productGfx_([0-9a-f]+)_\\d+_\\d+\\/((?:[A-Za-z0-9-]*-)?${nr}(?:[-_])[^."'?\\s/]+)\\.`, 'g');
  const trafienia = [...strona.matchAll(wlasne)];
  const nazwa = trafienia[0]?.[2];
  if (!nazwa) return { nr, powod: 'brak zdjęć' };
  const nazwy = new Map();
  for (const t of trafienia) if (!nazwy.has(t[1])) nazwy.set(t[1], t[2]);
  const ids = [...nazwy.keys()].filter((id) => id !== glowneId(nr));
  const pudelko = await odciskPudelka(nr);
  const urls = [];
  for (const id of ids) {
    if (urls.length >= MAKS_ZDJEC) break;
    // 1024 px jako JPEG; część zestawów (np. 10311, 10302) ma ten rozmiar tylko w WebP –
    // r2-obrazy.mjs i tak przepuszcza źródło przez sharp i zapisuje JPEG, więc WebP jest OK
    const baza = `https://planetaklockow.pl/environment/cache/images/productGfx_${id}_1024_1024/${nazwy.get(id)}`;
    let url = `${baza}.jpg`;
    let bajty = await rozmiar(url);
    if (!bajty) { url = `${baza}.webp`; bajty = await rozmiar(url); }
    if (bajty < MIN_BAJTOW) continue;
    const a = await analiza(url);
    if (a?.zdjecie !== true) continue;
    if (pudelko && roznica(a.odcisk, pudelko) <= PROG_DUPLIKATU) { console.error(`${nr}: duplikat pudełka ${url.split('/').pop()}`); continue; }
    urls.push(url);
    await new Promise((res) => setTimeout(res, 200));
  }
  return urls.length ? { nr, urls } : { nr, powod: 'zdjęcia odrzucone' };
}

if (arg.includes('--przejrzyj')) {
  const numery = Object.keys(galerie).filter((nr) => nr !== '_meta' && (!wskazane.length || wskazane.includes(nr)));
  const zmienione = [];
  let usuniete = 0, duplikaty = 0, glowne = 0, nieznane = 0;
  const kolejkaP = [...numery];
  // Kopie na produkcji (R2) są tymi samymi plikami co w sklepie, a nie dławią pobrań –
  // dlatego przegląd czyta /img/<nr>-<i>.jpg; sklep tylko gdy kopii jeszcze nie ma.
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let nr = kolejkaP.shift(); nr; nr = kolejkaP.shift()) {
      const przed = galerie[nr];
      const pudelko = await odciskPudelka(nr);
      const po = [];
      for (const [i, url] of przed.entries()) {
        let w = await analiza(`${PRODUKCJA_IMG}${nr}-${i + 1}.jpg`);
        if (!w || w.brak) w = await analiza(url);
        if (!w) { nieznane++; po.push(url); continue; }
        if (!w.zdjecie) { usuniete++; console.error(`${nr}: schemat ${url.split('/').pop()}`); continue; }
        if (pudelko && roznica(w.odcisk, pudelko) <= PROG_DUPLIKATU) {
          // Galerie z września 2026 mają zdjęcie główne (to samo productGfx co obrazy.json) na poz. 1 –
          // zostaje w danych, bo strona na main pokazuje je bez osobnego pudełka, a klucze R2 są
          // pozycyjne; szablon huba sam je pomija. Do usunięcia dopiero po wdrożeniu układu 1320.
          if (/productGfx_([0-9a-f]+)_/.exec(url)?.[1] === glowneId(nr)) { glowne++; po.push(url); continue; }
          duplikaty++; console.error(`${nr}: duplikat pudełka ${url.split('/').pop()} (poz. ${i + 1})`); continue;
        }
        po.push(url);
      }
      if (po.length !== przed.length) { galerie[nr] = po; zmienione.push(nr); }
    }
  }));
  if (zmienione.length) {
    // przepisujemy cały plik (zmiana w środku wpisów); _meta i kolejność kluczy zostają
    writeFileSync(sciezkaGalerii, JSON.stringify(galerie, null, 1) + '\n');
  }
  console.log(`przegląd galerii: zestawów ${numery.length}, zmienionych ${zmienione.length}, usuniętych schematów ${usuniete}, duplikatów pudełka ${duplikaty}, zdjęć głównych zostawionych w danych ${glowne}, niesprawdzonych ${nieznane}`);
  if (zmienione.length) console.log('klucze do nadpisania w R2: ' + zmienione.map((nr) => galerie[nr].map((_, i) => `${nr}-${i + 1}`).join(',')).join(','));
  process.exit(0);
}

const wyniki = [];
const kolejka = [...kandydaci];
await Promise.all(Array.from({ length: ROWNOLEGLE }, async () => {
  for (let nr = kolejka.shift(); nr; nr = kolejka.shift()) {
    const w = await galeriaDla(nr);
    if (!w.urls) console.error(`${nr}: ${w.powod}`);
    wyniki.push(w);
    await new Promise((res) => setTimeout(res, 400));
  }
}));

const nowe = wyniki.filter((w) => w.urls);
if (nowe.length) {
  // dopisujemy na końcu surowego tekstu – ta sama konwencja co zdjecia.json (bez przepisywania pliku)
  const tekst = readFileSync(sciezkaGalerii, 'utf8');
  const koniec = tekst.lastIndexOf('}');
  const wpisy = nowe
    .sort((a, b) => Number(a.nr) - Number(b.nr))
    .map((w) => `,\n "${w.nr}": ${JSON.stringify(w.urls, null, 2).replace(/\n/g, '\n ')}`)
    .join('');
  writeFileSync(sciezkaGalerii, tekst.slice(0, koniec).replace(/\s*$/, '') + wpisy + '\n' + tekst.slice(koniec));
  JSON.parse(readFileSync(sciezkaGalerii, 'utf8'));
}
const powody = wyniki.filter((w) => !w.urls).reduce((m, w) => ((m[w.powod] = (m[w.powod] ?? 0) + 1), m), {});
console.log(`galerie z Planety: sprawdzono ${kandydaci.length}, dopisano ${nowe.length} (zdjęć ${nowe.reduce((s, w) => s + w.urls.length, 0)}); bez galerii: ${JSON.stringify(powody)}`);
if (nowe.length) console.log('klucze do R2: node scripts/r2-obrazy.mjs --galerie');
