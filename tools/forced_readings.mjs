// For every text to record: characters whose app Pinyin differs from the dictionary's default reading in
// context. Those are forced in the recording with the app's own reading. Output: { text: [[index, "pin 3"]] }
import { pinyin } from 'pinyin-pro'; import fs from 'fs';
const [repo, textsFile] = process.argv.slice(2);
const w = {}; new Function('window', fs.readFileSync(repo + '/content.js', 'utf8'))(w);
const texts = JSON.parse(fs.readFileSync(textsFile, 'utf8'));
const T = { 'ā':'a1','á':'a2','ǎ':'a3','à':'a4','ē':'e1','é':'e2','ě':'e3','è':'e4','ī':'i1','í':'i2','ǐ':'i3','ì':'i4','ō':'o1','ó':'o2','ǒ':'o3','ò':'o4','ū':'u1','ú':'u2','ǔ':'u3','ù':'u4','ǖ':'v1','ǘ':'v2','ǚ':'v3','ǜ':'v4' };
const tone = s => { for (const c of s) if (T[c]) return +T[c][1]; return 5; };
const sapi = s => { let t = 5; const p = [...s].map(c => { if (T[c]) { t = +T[c][1]; return T[c][0]; } return c === 'ü' ? 'v' : c; }).join(''); return p + ' ' + t; };
const plain = s => [...s].map(c => T[c] ? T[c][0] : c === 'ü' ? 'v' : c).join('');
const norm = s => s.normalize('NFC').toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, '');
const isHan = c => /\p{Script=Han}/u.test(c);
// per-character app readings for every content pair
const known = new Map();   // zh -> array (per character of zh) of reading or null
const walk = o => { if (!o || typeof o !== 'object') return; if (typeof o.zh === 'string' && typeof o.py === 'string') align(o.zh, o.py); Object.values(o).forEach(walk); };
function align(zh, py) {
  if (known.has(zh)) return;
  const idx = [...zh].map((c, i) => [c, i]).filter(([c]) => isHan(c));
  const han = idx.map(x => x[0]).join(''); if (!han) return;
  const gen = pinyin(han, { type: 'array', toneSandhi: false });
  let g = norm(py), pos = 0; const app = [];
  for (let k = 0; k < gen.length; k++) {
    if (han[k] === '儿' && k > 0 && !g.startsWith('er', pos)) { app.push(null); continue; }   // erhua
    let L = norm(gen[k]).length;
    // the app may use a different syllable (shéi vs shuí); take the syllable length from the app's own spaces when it differs
    const seg = g.slice(pos, pos + L);
    if (plain(seg) !== plain(norm(gen[k]))) { const words = py.normalize('NFC').toLowerCase().split(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+/).join(''); }
    app.push(seg); pos += L;
  }
  if (plain(app.filter(Boolean).join('')) !== plain(g)) { known.set(zh, null); return; }
  const arr = [...zh].map(() => null); idx.forEach(([, i], k) => arr[i] = app[k]); known.set(zh, arr);
}
walk(w.ACADEMY_CONTENT);
const out = {}; let n = 0;
for (const t of texts) {
  // readings for this text: an exact content line, or the matching slice of a content line that contains it
  let arr = known.get(t);
  if (!arr) for (const [zh, a] of known) { if (!a) continue; const i = zh.indexOf(t); if (i >= 0) { arr = a.slice(i, i + t.length); break; } }
  if (!arr) continue;
  const chars = [...t]; const han = chars.filter(isHan).join(''); if (!han) continue;
  const gen = pinyin(han, { type: 'array', toneSandhi: false }); let k = 0; const f = [];
  chars.forEach((c, i) => { if (!isHan(c)) return; const a = arr[i], d = gen[k++]; if (!a || tone(a) === 5 || c === '一' || c === '不') return;
    if (norm(a) !== norm(d)) f.push([i, sapi(a)]); });
  if (f.length) { out[t] = f; n += f.length; }
}
fs.writeFileSync(process.argv[4] || '/tmp/forced.json', JSON.stringify(out, null, 0));
console.error(Object.keys(out).length + ' texts with ' + n + ' forced readings');
for (const [t, f] of Object.entries(out).slice(0, 60)) console.error(t, JSON.stringify(f));
