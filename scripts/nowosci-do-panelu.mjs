#!/usr/bin/env node
// Nowości dnia do panelu — lista zestawów, które Scout dopisał do sety.json,
// z datą dopisania. Panel (zakładka „Opisy”) pokazuje z niej, do czego Piotr
// ma pisać opisy (karty P07); status „opis jest” liczy się sam z karty_setow.json.
//
// Plik: materialy/nowosci-do-opisania.json — append-only:
//   baza     — numery obecne w sety.json przed startem listy (nie są „nowościami”),
//   pozycje  — każda nowość raz, z datą pierwszego zauważenia (dzień PL).
//
// Użycie:
//   node scripts/nowosci-do-panelu.mjs            # dopisuje numery z sety.json, których jeszcze nie ma
//   node scripts/nowosci-do-panelu.mjs --sucho    # tylko pokazuje, co by dopisał
//   node scripts/nowosci-do-panelu.mjs --inicjuj [dni=30]
//                                                 # jednorazowo: odtwarza daty z historii git sety.json
//
// Uruchamia: Scout (codziennie 5:00) po dopisaniu nowości, przed commitem „Scout: nowości …”.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const PLIK = join(REPO, 'materialy/nowosci-do-opisania.json');
const SETY = 'src/data/sety.json';
const dzienPL = (d = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(d);
const DZIS = dzienPL();
const args = process.argv.slice(2);
const sucho = args.includes('--sucho');

const sety = JSON.parse(readFileSync(join(REPO, SETY), 'utf8'));
const numery = (obj) => Object.keys(obj).filter((k) => !k.startsWith('_'));
const pozycja = (nr, dodano, s = sety[nr] ?? {}) => ({
  nr, nazwa: s.nazwa ?? '', seria: s.seria ?? '', premiera: s.premiera ?? null, dodano,
});

function zapisz(dane) {
  dane._meta.aktualizacja = DZIS;
  dane._meta.liczba_pozycji = dane.pozycje.length;
  const tekst = JSON.stringify(dane, null, 2) + '\n';
  JSON.parse(tekst);
  if (!sucho) writeFileSync(PLIK, tekst);
}

const META = {
  opis: 'Zestawy dopisane do sety.json (głównie przez Scouta) z datą dopisania — lista dla Piotra w panelu (zakładka Opisy). Append-only.',
  zrodlo: 'scripts/nowosci-do-panelu.mjs',
};

if (args.includes('--inicjuj')) {
  if (existsSync(PLIK) && !sucho) { console.error('Plik już istnieje — --inicjuj tylko raz.'); process.exit(1); }
  const okno = Number(args[args.indexOf('--inicjuj') + 1]) || 30;
  const od = dzienPL(new Date(Date.now() - okno * 864e5));
  // commity dotykające sety.json w oknie, od najstarszego
  const log = execFileSync('git', ['log', '--reverse', `--since=${od}`, '--format=%H %cI', 'HEAD', '--', SETY], { cwd: REPO, encoding: 'utf8' })
    .trim().split('\n').filter(Boolean).map((l) => { const [h, t] = l.split(' '); return { h, dzien: dzienPL(new Date(t)) }; });
  if (!log.length) { console.error('Brak historii sety.json w oknie — za płytkie repo?'); process.exit(1); }
  const przed = JSON.parse(execFileSync('git', ['show', `${log[0].h}^:${SETY}`], { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 }));
  const znane = new Set(numery(przed));
  const baza = [...znane];
  const pozycje = [];
  for (const { h, dzien } of log) {
    const stan = JSON.parse(execFileSync('git', ['show', `${h}:${SETY}`], { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 }));
    for (const nr of numery(stan)) if (!znane.has(nr)) { znane.add(nr); pozycje.push(pozycja(nr, dzien, stan[nr])); }
  }
  // to, co jest w bieżącym pliku, a jeszcze nie w commicie
  for (const nr of numery(sety)) if (!znane.has(nr)) { znane.add(nr); pozycje.push(pozycja(nr, DZIS)); }
  zapisz({ _meta: { ...META, start: od }, baza: baza.sort(), pozycje });
  console.log(`Zainicjowano: baza ${baza.length}, nowości od ${od}: ${pozycje.length}${sucho ? ' (na sucho)' : ''}`);
  process.exit(0);
}

if (!existsSync(PLIK)) { console.error('Brak materialy/nowosci-do-opisania.json — najpierw --inicjuj.'); process.exit(1); }
const dane = JSON.parse(readFileSync(PLIK, 'utf8'));
const przedLiczba = dane.pozycje.length;
const znane = new Set([...dane.baza, ...dane.pozycje.map((p) => p.nr)]);
const nowe = numery(sety).filter((nr) => !znane.has(nr)).map((nr) => pozycja(nr, DZIS));
dane.pozycje.push(...nowe);
if (dane.pozycje.length < przedLiczba) { console.error('Liczba pozycji zmalała — przerwano.'); process.exit(1); }
zapisz(dane);
console.log(nowe.length
  ? `Do panelu: ${nowe.length} ${nowe.length === 1 ? 'nowość' : 'nowości'} z ${DZIS}${sucho ? ' (na sucho)' : ''}: ${nowe.map((p) => `${p.nr} ${p.nazwa}`).join('; ')}`
  : `Do panelu: brak nowych zestawów w sety.json (${DZIS}).`);
