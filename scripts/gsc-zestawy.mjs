#!/usr/bin/env node
// Statystyki Google (Search Console) per strona /zestaw/<nr>/ — dla Piotra (porównanie
// stron z nowymi opisami P07 ze stronami ze starymi kartami) i dla panelu.
//
// Wymaga GSC_KEY_JSON_B64 (jak gsc-raport.mjs). Opcjonalnie GH_TEKSTY_TOKEN dla --teksty.
//
// Użycie:
//   node scripts/gsc-zestawy.mjs                 # 28 dni, zapis do materialy/statystyki/
//   node scripts/gsc-zestawy.mjs --dni 90        # inny zakres
//   node scripts/gsc-zestawy.mjs --teksty        # dodatkowo CSV do repo tylkoklocki-teksty (listy/)
//
// Wyjście:
//   materialy/statystyki/zestawy-gsc.json        — bieżący odczyt (panel, zakładka Statystyki)
//   materialy/statystyki/zestawy-gsc/<data>.json — kopia tygodniowa (poniedziałek albo brak pliku z 7 dni)
//   tylkoklocki-teksty: listy/gsc-zestawy-28dni.csv (nadpisywany)
//                       listy/gsc-zestawy/<data>.csv (kopia tygodniowa, do porównań w czasie)
// Uruchamia: zadanie 09:17 „Weryfikacja ofert” (sesja Code), od 07.12.2026.

import crypto from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const USLUGA = 'sc-domain:tylkoklocki.pl';
const args = process.argv.slice(2);
const dni = Number(args[args.indexOf('--dni') + 1]) || 28;
const dzienPL = (d = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(d);
const DZIS = dzienPL();

// ── GSC: token konta serwisowego (jak w gsc-raport.mjs) ──
const b64 = process.env.GSC_KEY_JSON_B64;
if (!b64) { console.error('BRAK zmiennej GSC_KEY_JSON_B64 w środowisku.'); process.exit(2); }
const k = JSON.parse(Buffer.from(b64.trim(), 'base64').toString('utf8'));
async function token() {
  const t = Math.floor(Date.now() / 1000);
  const u = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const nt = `${u({ alg: 'RS256', typ: 'JWT' })}.${u({ iss: k.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat: t, exp: t + 3600 })}`;
  const jwt = `${nt}.${crypto.sign('RSA-SHA256', Buffer.from(nt), k.private_key).toString('base64url')}`;
  const odp = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }) });
  const d = await odp.json();
  if (!odp.ok) throw new Error(`Token: ${odp.status} ${JSON.stringify(d)}`);
  return d.access_token;
}
const T = await token();
const koniec = new Date(Date.now() - 2 * 864e5); // GSC ma ~2 dni opóźnienia
const start = new Date(koniec.getTime() - (dni - 1) * 864e5);
const fmt = (d) => d.toISOString().slice(0, 10);

const wiersze = [];
for (let startRow = 0; ; startRow += 25000) {
  const odp = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(USLUGA)}/searchAnalytics/query`, {
    method: 'POST', headers: { authorization: `Bearer ${T}`, 'content-type': 'application/json' },
    body: JSON.stringify({ startDate: fmt(start), endDate: fmt(koniec), dimensions: ['page'], rowLimit: 25000, startRow,
      dimensionFilterGroups: [{ filters: [{ dimension: 'page', operator: 'contains', expression: '/zestaw/' }] }] }),
  });
  const d = await odp.json().catch(() => ({}));
  if (!odp.ok) { console.error(`GSC: ${odp.status} ${JSON.stringify(d).slice(0, 300)}`); process.exit(1); }
  wiersze.push(...(d.rows ?? []));
  if ((d.rows ?? []).length < 25000) break;
}

// ── dane serwisu: nazwa, seria, karta P07 ──
const json = (p) => JSON.parse(readFileSync(join(REPO, p), 'utf8'));
const sety = json('src/data/sety.json');
const karty = json('src/data/karty_setow.json');
const katalog = new Map();
for (const [seria, lista] of Object.entries(json('src/data/katalog.json'))) {
  if (seria === '_meta') continue;
  for (const e of lista) if (!katalog.has(String(e.numer))) katalog.set(String(e.numer), { nazwa: e.nazwa, seria });
}
const zestawy = new Map();
for (const r of wiersze) {
  const m = r.keys[0].match(/\/zestaw\/([^/?#]+)\/?$/);
  if (!m) continue; // podstrony i adresy z parametrami pomijamy
  const nr = decodeURIComponent(m[1]);
  const z = zestawy.get(nr) ?? { nr, wyswietlenia: 0, klikniecia: 0, pozSuma: 0 };
  z.wyswietlenia += r.impressions; z.klikniecia += r.clicks; z.pozSuma += r.position * r.impressions;
  zestawy.set(nr, z);
}
const lista = [...zestawy.values()].map((z) => {
  const info = sety[z.nr] ?? katalog.get(z.nr) ?? {};
  return {
    nr: z.nr, nazwa: info.nazwa ?? '', seria: info.seria ?? '', karta: z.nr in karty ? 1 : 0,
    wyswietlenia: z.wyswietlenia, klikniecia: z.klikniecia,
    ctr: z.wyswietlenia ? Math.round((1000 * z.klikniecia) / z.wyswietlenia) / 10 : 0,
    pozycja: z.wyswietlenia ? Math.round((10 * z.pozSuma) / z.wyswietlenia) / 10 : null,
  };
}).sort((a, b) => b.wyswietlenia - a.wyswietlenia || b.klikniecia - a.klikniecia);

const meta = { odczyt: DZIS, od: fmt(start), do: fmt(koniec), dni, stron: lista.length,
  wyswietlenia: lista.reduce((s, z) => s + z.wyswietlenia, 0), klikniecia: lista.reduce((s, z) => s + z.klikniecia, 0),
  zrodlo: 'scripts/gsc-zestawy.mjs (Search Console, wymiar page, filtr /zestaw/)' };
const KOL = ['nr', 'nazwa', 'seria', 'karta', 'wyswietlenia', 'klikniecia', 'ctr', 'pozycja'];
const wynik = { _meta: meta, kolumny: KOL, wiersze: lista.map((z) => KOL.map((c) => z[c])) };

// ── zapis w repo serwisu ──
const katStat = join(REPO, 'materialy/statystyki');
writeFileSync(join(katStat, 'zestawy-gsc.json'), JSON.stringify(wynik) + '\n');
const katTyg = join(katStat, 'zestawy-gsc');
mkdirSync(katTyg, { recursive: true });
const ostatniaKopia = readdirSync(katTyg).filter((f) => /^\d{4}-\d\d-\d\d\.json$/.test(f)).sort().at(-1)?.slice(0, 10);
const kopiaTygodniowa = new Date(`${DZIS}T12:00:00Z`).getUTCDay() === 1 || !ostatniaKopia || (Date.parse(DZIS) - Date.parse(ostatniaKopia)) / 864e5 >= 7;
if (kopiaTygodniowa) writeFileSync(join(katTyg, `${DZIS}.json`), JSON.stringify(wynik) + '\n');

// ── CSV dla Piotra (Excel/Arkusze: UTF-8 z BOM, średnik, przecinek dziesiętny) ──
const pole = (v) => (v === null || v === undefined ? '' : typeof v === 'number' ? String(v).replace('.', ',') : /[;"\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const NAGL = ['numer', 'nazwa', 'seria', 'karta_P07', 'wyswietlenia', 'klikniecia', 'ctr_proc', 'srednia_pozycja', 'adres'];
const csv = '﻿' + [NAGL.join(';'), ...lista.map((z) => [z.nr, z.nazwa, z.seria, z.karta ? 'tak' : 'nie', z.wyswietlenia, z.klikniecia, z.ctr, z.pozycja, `https://tylkoklocki.pl/zestaw/${z.nr}/`].map(pole).join(';'))].join('\r\n') + '\r\n';

let teksty = 'pominięte';
if (args.includes('--teksty')) {
  const tok = (process.env.GH_TEKSTY_TOKEN ?? '').trim();
  if (!tok) teksty = 'brak GH_TEKSTY_TOKEN';
  else {
    const KLON = '/tmp/tylkoklocki-teksty-gsc';
    const git = (...a) => execFileSync('git', a, { cwd: KLON, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    try {
      rmSync(KLON, { recursive: true, force: true });
      execFileSync('git', ['clone', '--depth', '1', `https://x-access-token:${tok}@github.com/MarekDOLEW/tylkoklocki-teksty.git`, KLON], { stdio: 'ignore' });
      git('config', 'user.name', 'tylkoklocki-automat'); git('config', 'user.email', 'raporty@tylkoklocki.pl');
      mkdirSync(join(KLON, 'listy/gsc-zestawy'), { recursive: true });
      writeFileSync(join(KLON, `listy/gsc-zestawy-${dni}dni.csv`), csv);
      if (kopiaTygodniowa) writeFileSync(join(KLON, `listy/gsc-zestawy/${DZIS}.csv`), csv);
      git('add', 'listy');
      if (git('status', '--porcelain').trim()) {
        git('commit', '-q', '-m', `Statystyki Google /zestaw/: ${meta.od}–${meta.do} (${lista.length} stron)`);
        let ok = false;
        for (let i = 0; i < 3 && !ok; i++) {
          try { git('push', '-q', 'origin', 'HEAD'); ok = true; } catch { git('pull', '-q', '--rebase', 'origin', 'HEAD'); }
        }
        teksty = ok ? `listy/gsc-zestawy-${dni}dni.csv wypchnięty` : 'push do tylkoklocki-teksty nieudany';
      } else teksty = 'bez zmian';
    } catch (e) {
      teksty = `błąd: ${String(e.stderr || e.message).replace(tok, '***').slice(0, 200)}`;
    }
  }
}

console.log(`gsc-zestawy ${meta.od}–${meta.do}: ${lista.length} stron /zestaw/ z wyświetleniami, ${meta.wyswietlenia} wyświetleń, ${meta.klikniecia} kliknięć; z kartą P07: ${lista.filter((z) => z.karta).length}${kopiaTygodniowa ? '; kopia tygodniowa zapisana' : ''}; repo tekstów: ${teksty}`);
