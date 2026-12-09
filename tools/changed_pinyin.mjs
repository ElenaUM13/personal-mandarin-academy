// Pinyin check of every zh/py pair that changed (or is new) compared with the last release
import { pinyin } from 'pinyin-pro';
import fs from 'fs'; import { execSync } from 'child_process';
const repo = process.argv[2];
const load = src => { const w = {}; new Function('window', src)(w); return w.ACADEMY_CONTENT; };
const now = load(fs.readFileSync(repo + '/content.js', 'utf8'));
const before = load(execSync('git -C ' + repo + ' show HEAD:content.js').toString());
const pairs = c => { const out = new Map(); const walk = o => { if (!o || typeof o !== 'object') return; if (typeof o.zh === 'string' && typeof o.py === 'string') out.set(o.zh + '|' + o.py, o); Object.values(o).forEach(walk); }; walk(c); return out; };
const A = pairs(before), B = pairs(now);
const T = { 'ā':'a1','á':'a2','ǎ':'a3','à':'a4','ē':'e1','é':'e2','ě':'e3','è':'e4','ī':'i1','í':'i2','ǐ':'i3','ì':'i4','ō':'o1','ó':'o2','ǒ':'o3','ò':'o4','ū':'u1','ú':'u2','ǔ':'u3','ù':'u4','ǖ':'ü1','ǘ':'ü2','ǚ':'ü3','ǜ':'ü4' };
const norm = s => s.normalize('NFC').toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, '');
const han = s => [...s].filter(c => /\p{Script=Han}/u.test(c)).join('');
let n = 0, bad = 0;
for (const [k, o] of B) {
  if (A.has(k)) continue; n++;
  const h = han(o.zh); if (!h) continue;
  const g1 = norm(pinyin(h, { toneSandhi: true, type: 'array' }).join('')), g2 = norm(pinyin(h, { toneSandhi: false, type: 'array' }).join(''));
  const given = norm(o.py).replace(/shuí/g, 'shéi');
  const plain = s => [...s].map(c => T[c] ? T[c][0] : c).join('');
  if (given === g1 || given === g2) continue;
  if (plain(given) !== plain(g1)) { bad++; console.log('SYLLABLES', o.zh, '|', o.py, '| dict:', pinyin(h)); continue; }
  console.log('TONE (check: neutral tone / names)', o.zh, '|', o.py, '| dict:', pinyin(h));
}
console.log(`${n} changed or new lines checked; ${bad} with different syllables`);
