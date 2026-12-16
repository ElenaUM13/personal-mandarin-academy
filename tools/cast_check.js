/* Cast check (08 Story Bible), run before every release:  node tools/cast_check.js
   1. Every character named in a story page, rhyme line or word sentence appears in its picture.
   2. Identity marks are exclusive (only Lele wears the bow; nobody wears a small bow).
   3. When Lele and Doudou are both in a picture, Lele is drawn bigger.
   4. Names and relationships: no "he" for Lele or "she" for Doudou in the same line, Doudou never has a
      younger brother, Lele never has an older sister, no retired names.
   5. Size rule (Dec 16), in every picture: grown-ups are the same size as each other; children are clearly smaller
      (Lele about 0.78 of a grown-up, Doudou and classmates about 0.62); Lele about 1.25 x Doudou. Every panda in a
      picture with two or more pandas is a named character or a declared extra (extraAdult / extraKid).
   6. Look-alike rule (Dec 16): within a chapter, two word pictures showing the same people (e.g. two grown-ups,
      Lele + Doudou) must be in the same look-alike group (app.js LOOKALIKE or the chapter's lookalike list),
      so they never appear together as options, or be listed in DISTINCT below after a blind review.
   Exit code 1 if anything is found. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
// Tag every drawn panda with who it is and its size, by reading the options the master drawings pass in
let pics = fs.readFileSync(path.join(root, 'pics.js'), 'utf8');
pics = pics.replace('function panda(x, y, s, o = {}) {', 'function panda(x, y, s, o = {}) { const __who = o.bigBow ? "lele" : o.scarf ? "doudou" : o.flower ? "mum" : (o.tie && !o.glasses) ? "dad" : (o.cap && !o.scarf && !o.bow) ? "xiaoming" : o.headband ? "classmate" : o.bow ? "SMALLBOW" : o.adult ? (o.old ? "oldadult" : "adult") : o.child ? "kid" : "other"; const __role = o.adult ? "A" : (o.child || ["lele", "doudou", "xiaoming", "classmate"].includes(__who)) ? "C" : "O"; const __r = __panda(x, y, s, o); return `<!--who:${__who}:${s}:${__role}-->` + __r; }\n  function __panda(x, y, s, o = {}) {');
eval(pics);
const PIC = window.ACADEMY_PIC;
const who = svg => { const out = []; for (const m of svg.matchAll(/<!--who:(\w+):([\d.]+):(\w)-->/g)) out.push({ who: m[1], s: +m[2], role: m[3] }); return out; };
global.window.ACADEMY_CONTENT = undefined; require(path.join(root, 'content.js'));
const C = window.ACADEMY_CONTENT;
const NAMES = { '乐乐': 'lele', '姐姐': 'lele', '豆豆': 'doudou', '弟弟': 'doudou', '小明': 'xiaoming' };  // Mum and Dad are often named generically (爸爸的妈妈, the frog mother), so not checked
// Reviewed exceptions (line → reason). Add only after looking at the picture.
const REVIEWED = {
  '豆豆安慰她：“别担心，你唱得非常好！”': '她 = Lele (previous page); Doudou comforts his sister',
  '第二个线索：一个小脚印，比乐乐的脚小多了，很像弟弟的。': 'picture shows the two footprints, Lele\'s labelled, and Doudou peeking',
  '豆豆说：“该我了！我很瘦，很矮，声音很大，早上喔喔叫。”“是大公鸡！”': 'riddle page: the picture shows the answer (the rooster)',
  '姐姐把胡萝卜切成小块。': 'word card: close-up of the cutting board'
};
const problems = [];
const checkLine = (where, zh, pic) => {
  if (!zh || REVIEWED[zh]) return;
  // 4. text rules
  const sentences = zh.split(/[。！？]/);
  for (const t of sentences) {
    if (/乐乐/.test(t) && /他/.test(t) && !/豆豆|小明|爸爸|弟弟|外公|爷爷|老师/.test(t)) problems.push(`${where}: "he" with Lele: ${zh}`);
    if (/豆豆/.test(t) && /她/.test(t) && !/乐乐|妈妈|姐姐|外婆|奶奶/.test(t)) problems.push(`${where}: "she" with Doudou: ${zh}`);
  }
  if (/豆豆的弟弟|豆豆有[^。，]*弟弟|弟弟比豆豆|比豆豆小|乐乐的姐姐|乐乐有[^。，]*姐姐|姐姐比乐乐|比乐乐大/.test(zh)) problems.push(`${where}: relationship against the story bible: ${zh}`);
  if (/东东|美美/.test(zh)) problems.push(`${where}: name not in the story bible: ${zh}`);
  if (!pic) return;
  const svg = PIC(pic, '#fff'), cast = who(svg), names = new Set(cast.map(c => c.who));
  // 1. named characters are in the picture (speech to someone, e.g. "妈妈说", still needs the speaker)
  for (const [n, w] of Object.entries(NAMES)) if (zh.includes(n) && !names.has(w)) problems.push(`${where} [${pic}]: "${n}" named but not in the picture: ${zh}`);
  // 2. exclusive marks
  if (names.has('SMALLBOW')) problems.push(`${where} [${pic}]: a panda wears a small bow (only Lele wears a bow)`);
  // 3. size
  const L = cast.filter(c => c.who === 'lele'), D = cast.filter(c => c.who === 'doudou');
  if (L.length && D.length && Math.max(...L.map(c => c.s)) <= Math.max(...D.map(c => c.s))) problems.push(`${where} [${pic}]: Lele is not bigger than Doudou`);
};
C.modules.forEach((m, i) => {
  const ch = 'Ch' + (i + 1);
  if (m.rhyme) m.rhyme.lines.forEach((l, k) => checkLine(`${ch} rhyme ${k}`, l.zh, l.pic));
  if (m.poem) m.poem.lines.forEach((l, k) => checkLine(`${ch} poem ${k}`, '', l.pic));
  [...(m.stories || []), ...(m.newStory ? [m.newStory] : [])].forEach(st => {
    st.pages.forEach((p, k) => { checkLine(`${ch} ${st.id} p${k}`, p.zh, p.pic); if (p.y) checkLine(`${ch} ${st.id} p${k} short`, p.y.zh, p.pic); });
    st.questions.forEach((q, k) => { checkLine(`${ch} ${st.id} q${k}`, q.q.zh, null); for (const [id, pk] of Object.entries(q.pics || {})) PIC(pk); });
  });
  (m.words || []).forEach(w => { if (w.s) checkLine(`${ch} word ${w.id}`, w.s.zh, w.pic); });
  (m.dialogues || []).forEach(d => ['q', 'a', 'aYounger'].forEach(k => d[k] && checkLine(`${ch} ${d.id}.${k}`, d[k].zh, d.pic)));
});
// every picture once: no small bows anywhere; size rule
// Reviewed size exceptions (picture → reason). Add only after looking at the picture.
const SIZE_OK = {
  cmp_bit: 'meaning is "a little taller": Lele only a little bigger than Doudou',
  cmp_much: 'meaning is "much taller": Lele much bigger than Doudou',
  xiang: 'the grandparents are tiny inside a thought bubble',
  call_grandparents: 'the grandparents are on a video-call screen'
};
const LIMIT = { lele: 0.8, doudou: 0.68, xiaoming: 0.72, classmate: 0.72, kid: 0.82 };  // child height / smallest grown-up
const allKeys = (pics.match(/\n  P(?:\.(\w+)|\['([^']+)'\]) = /g) || []).map(x => x.replace(/\n  P\.?\[?'?/, '').replace(/'?\]? = $/, ''));
for (const k of new Set(allKeys)) {
  let cast; try { cast = who(PIC(k)); } catch (e) { continue; /* helper-only keys */ }
  if (cast.some(c => c.who === 'SMALLBOW')) problems.push(`picture ${k}: a panda wears a small bow`);
  if (cast.length < 2 || SIZE_OK[k]) continue;
  const A = cast.filter(c => c.role === 'A'), K = cast.filter(c => c.role === 'C');
  cast.filter(c => c.role === 'O').forEach(c => problems.push(`picture ${k}: a panda that is neither a named character nor a declared extra (use extraAdult / extraKid)`));
  if (A.length > 1) { const r = Math.max(...A.map(c => c.s)) / Math.min(...A.map(c => c.s)); if (r > 1.15) problems.push(`picture ${k}: grown-ups drawn at different sizes (x${r.toFixed(2)})`); }
  if (A.length && K.length) { const a = Math.min(...A.map(c => c.s)); K.forEach(c => { if (c.s / a > LIMIT[c.who]) problems.push(`picture ${k}: ${c.who} too big next to a grown-up (${(c.s / a).toFixed(2)} of a grown-up, limit ${LIMIT[c.who]})`); }); }
  const L = cast.filter(c => c.who === 'lele'), D = cast.filter(c => c.who === 'doudou');
  if (L.length && D.length) { const r = Math.max(...L.map(c => c.s)) / Math.max(...D.map(c => c.s)); if (r < 1.15 || r > 1.4) problems.push(`picture ${k}: Lele is x${r.toFixed(2)} Doudou (should be about 1.25)`); }
}
// 6. look-alike rule
const appSrc = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const LOOKALIKE = eval(appSrc.match(/const LOOKALIKE = (\[[\s\S]*?\]);/)[1]);
// Pairs that show the same people but were judged easy to tell apart in a blind review (pair → what tells them apart)
const DISTINCT = {
  'lunliu|yiqiwan': 'slide with 1→2 arrow vs ball game (blind review Dec 16: not confused)',
  'lunliu|bangmang': 'slide with 1→2 arrow vs friend fallen on the grass',
  'lunliu|jie': 'slide vs pencil handed over at the blackboard',
  'lunliu|fenxiang': 'slide vs cookies and a heart',
  'lunliu|zhuomicang': 'slide vs hiding behind a tree',
  'guomalu|zuocuo': 'crossing at a green light vs a map with a red cross (blind review Dec 16: not confused)'
};
C.modules.forEach((m, i) => {
  const groups = LOOKALIKE.concat(m.lookalike || []), ids = new Set((m.words || []).map(w => w.id));
  const same = (a, b) => groups.some(g => g.includes(a) && g.includes(b)) || DISTINCT[a + '|' + b] || DISTINCT[b + '|' + a];
  const sig = {};
  (m.words || []).forEach(w => { const c = who(PIC(w.pic)).map(x => x.who).sort(); if (c.length >= 2) sig[w.id] = c.join('+'); });
  const k = Object.keys(sig);
  for (let a = 0; a < k.length; a++) for (let b = a + 1; b < k.length; b++)
    if (sig[k[a]] === sig[k[b]] && !same(k[a], k[b])) problems.push(`Ch${i + 1} words ${k[a]} and ${k[b]}: same people in both pictures (${sig[k[a]]}); add them to one look-alike group, or to DISTINCT after a blind review`);
  (m.lookalike || []).flat().forEach(id => { if (!ids.has(id)) problems.push(`Ch${i + 1}: look-alike list names unknown word ${id}`); });
});
// a word in two groups would only be kept apart from the first group's words (app.js uses the first match)
{ const seen = {}; C.modules.forEach((m, i) => LOOKALIKE.concat(m.lookalike || []).forEach(g => g.forEach(id => { const key = id + '@' + g.join(); seen[id] = seen[id] || new Set(); seen[id].add(g.join()); })));
  for (const [id, gs] of Object.entries(seen)) if (gs.size > 1) problems.push(`look-alike: word ${id} is in more than one group (merge them)`); }
const allWords = new Set(C.modules.flatMap(m => (m.words || []).map(w => w.id)));
LOOKALIKE.flat().forEach(id => { if (!allWords.has(id)) problems.push(`app.js LOOKALIKE names unknown word ${id}`); });
if (problems.length) { console.log(problems.length + ' problem(s):\n' + problems.join('\n')); process.exit(1); }
console.log('Cast check: 0 problems.');
