// dans-kure.js üretir: dans sitesindeki aynalı kürenin hangi aynası kara, hangisi deniz.
// Kaynak: Natural Earth 110m (world-atlas, kamu malı). Çalıştır: npm i d3-geo topojson-client world-atlas && node scripts/dans-kure.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';
const kara = createRequire(import.meta.url)('world-atlas/land-110m.json');
const land = feature(kara, kara.objects.land);
const SIRA = 44, EN = 88;
const satirlar = [];
for (let i = 0; i < SIRA; i++) {
  const lat = 90 - (i + .5) * 180 / SIRA, n = Math.max(6, Math.round(EN * Math.cos(lat * Math.PI / 180)));
  let s = '';
  for (let j = 0; j < n; j++) s += geoContains(land, [-180 + (j + .5) * 360 / n, lat]) ? '1' : '0';
  satirlar.push(s);
}
fs.writeFileSync(new URL('../dans/dans-kure.js', import.meta.url), '/* scripts/dans-kure.mjs üretir; elle düzenleme. */\nwindow.DANS_KURE = ' + JSON.stringify(satirlar) + ';\n');
console.log(satirlar.join('').length, 'ayna');
