/* Lists every Mandarin text the app can speak, for the recorded-audio build (tools/make_audio.py).
   Usage: node tools/audio_texts.js > /tmp/texts.json
   Sources: every zh / say string in content.js; the phrases the app reads one at a time (same splitter as
   app.js phrasesOf); character + word pairs; word-family and comparison sentences; tone sets; and every
   Chinese string literal in app.js. Anything the app still speaks that has no file falls back to the
   device voice and is logged in the diagnostics (Voice: no audio for …). */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = {}; require(path.join(root, 'content.js'));
const C = window.ACADEMY_CONTENT;
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const HAN = /[一-鿿]/;
const out = new Set();
const add = t => { if (typeof t === 'string' && HAN.test(t)) out.add(t.trim()); };
// same splitter as app.js
const phrasesOf = t => { const raw = String(t).match(/[^，。！？：；]+[，。！？：；]?[”」]?/g) || [String(t)]; const res = [];
  raw.forEach(x => { const han = (x.match(/[一-鿿]/g) || []).length; if (res.length && (res[res.length - 1].han < 3)) { res[res.length - 1].t += x; res[res.length - 1].han += han; } else res.push({ t: x, han }); });
  if (res.length > 1 && res[res.length - 1].han < 3) { const l = res.pop(); res[res.length - 1].t += l.t; }
  return res.map(x => x.t); };
// 1. every zh and say string, anywhere in the content
const walk = o => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(walk);
  add(o.zh); add(o.say); add(o.chapterZh); for (const v of Object.values(o)) if (v && typeof v === 'object') walk(v); };
walk(C);
// 2. phrases read one at a time (poems, rhymes, story pages incl. the short versions, new stories)
C.modules.forEach(m => {
  const lines = [];
  if (m.poem) lines.push(m.poem.title, ...m.poem.lines);
  if (m.poem && m.poem.author) add(m.poem.title.zh + '（' + m.poem.author.zh + '）');   // as the native speaker check reads it
  if (m.rhyme) lines.push(...m.rhyme.lines);
  [...(m.stories || []), ...(m.newStory ? [m.newStory] : [])].forEach(st => st.pages.forEach(p => { lines.push(p); if (p.y) lines.push(p.y); }));
  lines.forEach(l => l && l.zh && phrasesOf(l.zh).forEach(add));
  // 3. character cards: "字，词"
  (m.chars || []).forEach(c => { add(c.ch); if (c.word) { add(c.word.zh); add(`${c.ch}，${c.word.zh}`); } });
  // 4. word families, how-much pairs and opposites as the app joins them
  (m.depth || []).forEach(d => {
    const ans = (d.options || []).find(o => o.zh === d.answer) || {};
    if (d.kind === 'fam') add(d.options.map(o => o.zh).join('，') + '，都有“' + d.root + '”。');
    if (d.kind === 'deg') { const a = d.options.find(o => o.zh.startsWith('有点儿')), b = d.options.find(o => o.zh.startsWith('非常')); if (a && b) add(a.zh + '，' + b.zh); }
    if (d.kind === 'opp') { const word = d.word || ((d.q && d.q.zh.match(/“([^”]+)”/)) || [])[1]; if (word) { add(word); add(word + '，' + ans.zh); } }
  });
  for (const set of Object.values(m.toneSets || {})) (set.zh || []).forEach(add);
});
// 5. Chinese string literals in app.js (prompts, tone sets, buttons that speak)
for (const m of app.matchAll(/'([^'\n]*[一-鿿][^'\n]*)'/g)) if (!/[<>${}]/.test(m[1])) add(m[1]);
for (const m of app.matchAll(/"([^"\n]*[一-鿿][^"\n]*)"/g)) if (!/[<>${}]/.test(m[1])) add(m[1]);
process.stdout.write(JSON.stringify([...out].sort(), null, 0));
console.error(out.size + ' texts, ' + [...out].join('').replace(/[^一-鿿]/g, '').length + ' Chinese characters');
