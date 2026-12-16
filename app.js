/* Panda Mandarin Academy — app logic.
   Portable by design: Claude-only features (saving to the Claude account) sit behind the Store adapter,
   and the record button switches on automatically when the app runs on its own site (outside Claude). */
{
const C = window.ACADEMY_CONTENT, PIC = window.ACADEMY_PIC, CHARS = window.ACADEMY_CHARS || {};
// Chapters: every live module. M is the chapter the child has open; WORD/CHAR/TONE cover all chapters,
// so review, stickers and the report can mix words from earlier chapters.
const LIVE = C.modules.filter(m => m.live !== false);
let M = LIVE[0];
// A chapter opens when the one before it has stickers on 60% of its words and characters (parents can open all in Settings)
const UNLOCK_AT = 0.6;
const chapterShare = m => { const l = STK_OF(m); return l.length ? l.filter(x => stickerOf(x.key) !== 'none').length / l.length : 0; };
const chapterOpen = k => k === 0 || state.settings.chapters === 'open' || chapterShare(LIVE[k - 1]) >= UNLOCK_AT;
const setChapter = i => { M = LIVE[Math.max(0, Math.min(LIVE.length - 1, i || 0))]; };
const modOf = {};
LIVE.forEach(m => { m.words.forEach(w => modOf['w:' + w.id] = m); m.chars.forEach(c => modOf['c:' + c.ch] = m); m.tonePairs.forEach(p => [p.a, p.b].forEach(t => modOf['t:' + t.py] = m)); });
const WORD = Object.fromEntries(LIVE.flatMap(m => m.words).map(w => [w.id, w]));
const CHAR = Object.fromEntries(LIVE.flatMap(m => m.chars).map(c => [c.ch, c]));
// Characters this child writes. read: true = recognise only (nobody writes it); older: true = written by child 1 only.
const writesChar = c => !c.read && (kid.lit >= 2 || (!c.older && (!c.poem || c.easy)));
const myChars = () => M.chars.filter(writesChar);
const TONES_OF = () => M.tonePairs.flatMap(p => [p.a, p.b]);
const TONE = Object.fromEntries(LIVE.flatMap(m => m.tonePairs.flatMap(p => [p.a, p.b])).map(t => [t.py, t]));
// Each syllable in the four tones, with a real character for the device voice to read (checked with a native speaker list in Parent view)
const TONE_SETS = {
  ma: { py: ['mā', 'má', 'mǎ', 'mà'], zh: ['妈', '麻', '马', '骂'], en: ['mum', 'numb', 'horse', 'scold'] },
  tang: { py: ['tāng', 'táng', 'tǎng', 'tàng'], zh: ['汤', '糖', '躺', '烫'], en: ['soup', 'candy', 'lie down', 'very hot'] },
  shu: { py: ['shū', 'shú', 'shǔ', 'shù'], zh: ['书', '熟', '鼠', '树'], en: ['book', 'ripe', 'mouse', 'tree'] }
};
LIVE.forEach(m => Object.assign(TONE_SETS, m.toneSets || {}));
// Spanish (Spain) meaning of every tone word, for the 🇪🇸 help button
const TONE_ES = { 妈: 'mamá', 麻: 'entumecido', 马: 'caballo', 骂: 'regañar', 猫: 'gato', 毛: 'pelo', 帽: 'gorro', 汤: 'sopa', 糖: 'caramelo', 躺: 'tumbarse', 烫: 'quema',
  书: 'libro', 熟: 'maduro', 鼠: 'ratón', 树: 'árbol', 鱼: 'pez', 雨: 'lluvia', 玉: 'jade', 烟: 'humo', 盐: 'sal', 眼: 'ojo', 燕: 'golondrina',
  包: 'bollo', 雹: 'granizo', 饱: 'lleno', 抱: 'abrazar', 猪: 'cerdo', 竹: 'bambú', 煮: 'cocer', 住: 'vivir', 鼻: 'nariz', 笔: 'lápiz', 币: 'moneda',
  抛: 'lanzar', 袍: 'túnica', 跑: 'correr', 泡: 'burbuja', 衣: 'ropa', 姨: 'tía', 椅: 'silla',
  哭: 'llorar', 裤: 'pantalones', 小: 'pequeño', 笑: 'reír', 心: 'corazón', 信: 'carta', 雷: 'trueno', 累: 'cansado',
  买: 'comprar', 卖: 'vender', 左: 'izquierda', 坐: 'sentarse', 贵: 'caro', 鬼: 'fantasma', 七: 'siete', 骑: 'montar', 起: 'levantarse', 气: 'aire',
  猜: 'adivinar', 才: 'solo entonces', 彩: 'de colores', 菜: 'verdura', 远: 'lejos', 圆: 'redondo', 短: 'corto', 断: 'roto', 胖: 'gordito', 旁: 'al lado',
  切: 'cortar', 茄: 'berenjena', 天: 'cielo', 甜: 'dulce', 香: 'huele bien', 想: 'echar de menos, querer', 先: 'primero', 咸: 'salado', 险: 'peligroso', 线: 'hilo',
  湖: 'lago', 虎: 'tigre', 爬: 'trepar', 怕: 'tener miedo', 游: 'nadar', 有: 'tener', 鹅: 'ganso', 饿: 'tener hambre', 蛙: 'rana', 娃: 'muñeca, bebé', 瓦: 'teja', 袜: 'calcetín' };
// Picture for each tone-set word: a wrong tone card flips to show what its sound means. Rare words show the character.
const TONE_PIC = { 妈: 'mom', 麻: 't_numb', 马: 'horse', 骂: 't_scold', 猫: 'cat', 毛: 't_fur', 帽: 'hat', 汤: 'soup', 糖: 'candy', 躺: 'lie', 烫: 't_hot',
  书: 'book', 熟: 't_ripe', 鼠: 't_mouse', 树: 'tree', 鱼: 'fish', 雨: 'p_rain', 玉: 't_jade', 烟: 't_smoke', 盐: 'salt', 眼: 'eye', 燕: 't_swallow',
  包: 'baozi', 雹: 't_hail', 饱: 't_full', 抱: 'yongbao',
  猪: 't_pig', 竹: 't_bamboo', 煮: 't_cook', 住: 't_live', 鼻: 'act_nose', 笔: 't_pencil', 币: 't_coin',
  抛: 't_throw', 袍: 't_robe', 跑: 't_run', 泡: 't_bubbles', 衣: 'chuanyifu', 姨: 't_aunt', 椅: 't_chair',
  七: 'tn_seven', 骑: 'ny_bike', 起: 'qichuang', 气: 'h_气',
  猜: 'dt_guess', 彩: 'dt_colour', 菜: 'tn_veg', 远: 'dt_far', 圆: 'tn_round', 短: 'dt_short', 断: 'tn_broken', 胖: 'dt_fat', 旁: 'ny_beside',
  切: 'ck_cut', 茄: 'tn_eggplant', 天: 'h_天', 甜: 'ck_sweet', 香: 'ck_smell', 想: 'xiang', 先: 'tn_first', 咸: 'ck_salty', 险: 'tn_danger', 线: 'tn_thread',
  湖: 'lk_lake', 虎: 'tn_tiger', 爬: 'lk_climb', 怕: 'f_haipa', 游: 'lk_swim', 有: 'h_有', 鹅: 'p8_goose', 饿: 'tn_hungry', 蛙: 'lk_frog', 娃: 'tn_doll', 瓦: 'tn_tile', 袜: 'tn_sock' };
const toneBase = py => py.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const KIDS = {
  // level = listening/speaking difficulty (equal for both); lit = reading & writing (child 1 is learning to read and write)
  // First names are typed once on each device (or arrive with sync); they are never in the public code.
  kid1: { id: 'kid1', name: 'Child 1', level: 2, lit: 2, avatar: 'kid_1' },
  kid2: { id: 'kid2', name: 'Child 2', level: 2, lit: 1, avatar: 'kid_2' }
};
const Names = {
  // Children's first names live only on the device (and in the family's private sync repo), never in the public code
  apply() { try { const n = JSON.parse(localStorage.getItem('pma-names') || 'null'); if (n) Object.keys(KIDS).forEach(k => { if (n[k]) KIDS[k].name = String(n[k]).slice(0, 24); }); return !!(n && n.kid1 && n.kid2); } catch { return false; } }
};
const APP_VERSION = '1.9.1-github';
let UPDATE_READY = false;  // set when a newer version has taken over in the background
const OWN_SITE = (() => { try { return window.top === window; } catch { return false; } })();
const app = document.getElementById('app'), overlay = document.getElementById('overlay');
const $ = (sel, root = document) => root.querySelector(sel);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const en = t => `<small class="en">${t}</small>`; // English subtitle on buttons, for the parent
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Reading aloud (poem, rhyme, stories): one phrase at a time, with a short pause, at the slower reading speed.
const phrasesOf = t => { const raw = String(t).match(/[^，。！？：；]+[，。！？：；]?[”」]?/g) || [String(t)]; const out = [];
  raw.forEach(x => { const han = (x.match(/[\u4e00-\u9fff]/g) || []).length; if (out.length && (out[out.length - 1].han < 3)) { out[out.length - 1].t += x; out[out.length - 1].han += han; } else out.push({ t: x, han }); });
  if (out.length > 1 && out[out.length - 1].han < 3) { const l = out.pop(); out[out.length - 1].t += l.t; }
  return out.map(x => x.t); };
const readRate = slow => { const r = (state && state.settings.readRate) || 0.65; return slow ? Math.max(0.5, r - 0.12) : r; };  // the 🐢 switch slows it further (in Voice.say)
const phraseSpans = t => phrasesOf(t).map((x, i) => `<span class="ph" data-i="${i}">${esc(x)}</span>`).join('');
async function sayPhrases(root, text, alive, slow) {
  const ps = phrasesOf(text), spans = root ? root.querySelectorAll('.ph') : [];
  for (let i = 0; i < ps.length; i++) {
    if (!alive()) break;
    spans.forEach((sp, j) => sp.classList.toggle('lit', j === i));
    await Voice.say(ps[i], readRate(slow));
    if (!alive()) break;
    await sleep(/[。！？]/.test(ps[i]) ? 550 : 300);
  }
  spans.forEach(sp => sp.classList.remove('lit'));
}
// Level 2 stories: child 2 hears the short version of each page (y), child 1 the full text
const pageText = pg => (kid && kid.lit < 2 && pg.y) ? pg.y : pg;
// Level 2+: two switches in the top bar of every screen. 🐢 slows every voice down; EN shows the English
// of what is said (story text, rhyme lines, questions). Where the spoken word IS the answer (listening, tones, cards),
// its English appears only after the answer, as before, so the score still measures Mandarin.
const L2 = () => !!(kid && M && M.level >= 2);
const trEn = (t, l1 = false) => t ? (L2() ? `<small class="en tr">${esc(t)}</small>` : l1 ? `<small class="en">${esc(t)}</small>` : '') : '';
const applyToggles = () => { document.body.classList.toggle('showen', L2() && SHOW_EN); };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const Diag = {
  log: (() => { try { return JSON.parse(localStorage.getItem('pma-diag') || '[]'); } catch { return []; } })(),
  add(msg) {
    this.log.push(new Date().toISOString().slice(5, 19).replace('T', ' ') + ' ' + String(msg).slice(0, 240));
    if (this.log.length > 30) this.log = this.log.slice(-30);
    try { localStorage.setItem('pma-diag', JSON.stringify(this.log)); } catch { /* ignore */ }
    clearTimeout(this.t); this.t = setTimeout(() => { try { if (Store.mode === 'claude') Store.ref('diag').set({ log: this.log, ua: navigator.userAgent, at: Date.now() }).catch(() => {}); } catch { /* ignore */ } }, 2000);
  }
};
window.addEventListener('error', e => Diag.add('error: ' + (e.message || e) + (e.lineno ? ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno : '')));
window.addEventListener('unhandledrejection', e => Diag.add('promise: ' + ((e.reason && (e.reason.stack || e.reason.message)) || e.reason)));
const withTimeout = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#ffcf4d" stroke="#e39b1d" stroke-width="1.2"/></svg>';
const ICON = {
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>',
  speaker: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#2b2622"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#2b2622" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#4fae5a"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  // v1.2 badges (signs only): red ✓ = finished, kept for good; orange ↻ = practise this again
  done: '<svg viewBox="0 0 24 24" aria-label="finished"><circle cx="12" cy="12" r="11" fill="#e5533d" stroke="#fff" stroke-width="1.5"/><path d="M6.8 12.6l3.4 3.4L17.4 8.6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  redo: '<svg viewBox="0 0 24 24" aria-label="practise again"><circle cx="12" cy="12" r="11" fill="#f59a3b" stroke="#fff" stroke-width="1.5"/><path d="M16.6 9.2A5.6 5.6 0 1 0 17.4 13.6" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M17.8 5.6v4.2h-4.2" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="#fff"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
};
const toneSvg = n => {
  const col = ['', '#e5533d', '#f59a3b', '#4fae5a', '#4f86e8'][n];
  const d = ['', 'M10 18 H90', 'M10 52 L90 12', 'M10 26 Q50 74 90 22', 'M10 12 L90 56'][n];
  return `<svg class="tone" viewBox="0 0 100 64" aria-hidden="true"><path d="${d}" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round"/></svg>`;
};

/* ---------- Storage: Claude account now, the device itself after moving to an own site ---------- */
const Store = {
  db: null, uid: null, mode: 'device', why: 'no Claude connection (opened outside Claude?)', timers: {}, queue: Promise.resolve(),
  async init() {
    if (!window.claude) this.why = '';  // own site: saving on the device (plus private sync, if connected) is the normal mode
    try {
      if (window.claude && window.claude.use) {
        const [db, user] = await Promise.all([withTimeout(window.claude.use('db'), 6000), withTimeout(window.claude.use('user'), 6000)]);
        const uid = user ? await withTimeout(user.id(), 4000) : null;
        if (db && uid) { this.db = db; this.uid = uid; this.mode = 'claude'; this.why = ''; }
        else this.why = !user || !uid ? 'not signed in to Claude in this browser' : 'account storage unavailable';
      }
    } catch (e) { this.why = 'account storage did not answer (' + (e && e.message || e) + ')'; }
  },
  ref(key) { return this.db.doc(`data/users/${this.uid}/${key}`); },
  // Load both the account copy and this device's copy and keep the newer one (by savedAt),
  // so a failed or delayed account save never rolls progress back.
  async load(key) {
    let remote = null, local = null;
    if (this.mode === 'claude') {
      try { const s = await withTimeout(this.ref(key).get(), 8000); if (s && s.exists) remote = JSON.parse(JSON.stringify(s.data())); /* account data arrives read-only: copy it so new answers can be added */ } catch (e) { Diag.add('db load: ' + e); }
    }
    try { const v = localStorage.getItem('pma-' + key); local = v ? JSON.parse(v) : null; } catch { local = null; }
    if (remote && local) return (local.savedAt || 0) > (remote.savedAt || 0) ? local : remote;
    return remote || local;
  },
  save(key, val) {
    if (val && typeof val === 'object') val.savedAt = Date.now();
    const body = JSON.parse(JSON.stringify(val));
    try { localStorage.setItem('pma-' + key, JSON.stringify(body)); } catch { /* private mode */ }
    Sync.mark(key);
    if (this.mode !== 'claude') return;
    clearTimeout(this.timers[key]);
    this.timers[key] = setTimeout(() => { this.queue = this.queue.then(() => this.ref(key).set(body)).catch(e => Diag.add('db save ' + key + ': ' + (e && e.message || e))); }, 1200);
  }
};

/* ---------- Sync: the family's PRIVATE GitHub repository keeps progress in step across devices ----------
   The token (fine-grained, limited to that one private repository) stays on each device; nothing personal is in this public code.
   Each device keeps working offline; changes are sent when online. If two devices changed the same child at once,
   the version with more practice wins and the other is kept in the repository's conflicts/ folder, so nothing is lost. */
const Sync = {
  KEYS: ['academy-kid1', 'academy-kid2', 'native-review', 'names'], DATA_REPO: 'mandarin-academy-data',
  cfg: (() => { try { return JSON.parse(localStorage.getItem('pma-sync') || 'null'); } catch { return null; } })(),
  meta: (() => { try { return JSON.parse(localStorage.getItem('pma-sync-meta') || '{}'); } catch { return {}; } })(),
  status: '', lastOk: 0, timer: null, busy: null, onRemote: null,
  get on() { return !!(this.cfg && this.cfg.token && this.cfg.repo); },
  saveMeta() { try { localStorage.setItem('pma-sync-meta', JSON.stringify(this.meta)); } catch { /* ignore */ } },
  api(path, opt = {}) {
    return fetch('https://api.github.com' + path, Object.assign({ cache: 'no-store' }, opt, {
      headers: Object.assign({ Authorization: 'Bearer ' + this.cfg.token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }, opt.headers || {}) }));
  },
  b64(str) { const b = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); },
  unb64(b64) { const s = atob(b64.replace(/\s/g, '')); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return new TextDecoder().decode(b); },
  local(key) { try { const v = localStorage.getItem('pma-' + key); return v ? JSON.parse(v) : null; } catch { return null; } },
  dirty(key) { const l = this.local(key); return !!(l && (l.savedAt || 0) > ((this.meta[key] || {}).syncedAt || 0)); },
  practice(s) { return s && s.items ? Object.values(s.items).reduce((n, it) => n + (it.seen || 0), 0) + Object.keys(s.chars || {}).length + Object.keys(s.days || {}).length : (s && s.items ? 0 : Object.keys(s || {}).length); },
  async connect(token) {
    this.cfg = { token: token.trim() };
    const u = await this.api('/user'); if (!u.ok) { this.cfg = null; throw new Error(u.status === 401 ? 'The token was not accepted. Check you copied all of it.' : 'GitHub did not answer (' + u.status + ').'); }
    const login = (await u.json()).login, repo = login + '/' + this.DATA_REPO;
    this.cfg.repo = repo;
    const r = await this.api('/repos/' + repo);
    if (!r.ok) { this.cfg = null; throw new Error(`Could not open the private repository "${this.DATA_REPO}". Check its name and that the token gives it Contents: read and write.`); }
    if (!(await r.json()).private) { this.cfg = null; throw new Error(`"${this.DATA_REPO}" is public. Children's progress must go to a PRIVATE repository: change it to private first.`); }
    localStorage.setItem('pma-sync', JSON.stringify(this.cfg)); this.meta = {}; this.saveMeta();
    await this.all();
  },
  disconnect() { this.cfg = null; this.meta = {}; try { localStorage.removeItem('pma-sync'); localStorage.removeItem('pma-sync-meta'); } catch { /* ignore */ } this.status = ''; },
  mark(key) { if (!this.on || !this.KEYS.includes(key)) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.all(), 15000); },
  async put(key, body, sha, path) {
    const r = await this.api(`/repos/${this.cfg.repo}/contents/${path || 'data/' + key + '.json'}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: (path ? 'Keep conflicting copy of ' : 'Progress: ') + key, content: this.b64(JSON.stringify(body, null, 1)), ...(sha ? { sha } : {}) }) });
    if (!r.ok) throw Object.assign(new Error('save ' + key + ': ' + r.status), { status: r.status });
    return (await r.json()).content.sha;
  },
  async one(key) {
    const r = await this.api(`/repos/${this.cfg.repo}/contents/data/${key}.json`);
    if (r.status !== 200 && r.status !== 404) throw new Error('read ' + key + ': ' + r.status);
    const remote = r.status === 200 ? await r.json() : null, m = this.meta[key] || {}, local = this.local(key);
    const rBody = remote ? JSON.parse(this.unb64(remote.content)) : null;
    const set = (sha, syncedAt) => { this.meta[key] = { sha, syncedAt }; this.saveMeta(); };
    if (!remote) { if (local) set(await this.put(key, local), local.savedAt || 0); return; }
    if (remote.sha === m.sha || (local && rBody && (local.savedAt || 0) === (rBody.savedAt || 0))) {   // the repository has not changed since this device last synced
      if (this.dirty(key)) set(await this.put(key, local, remote.sha), local.savedAt || 0); else set(remote.sha, m.syncedAt || (rBody.savedAt || 0));
      return;
    }
    if (!local || !this.dirty(key)) { this.useRemote(key, rBody); set(remote.sha, rBody.savedAt || 0); return; }
    // Both this device and another one changed it since the last sync: keep the version with more practice, store the other
    const keepLocal = this.practice(local) >= this.practice(rBody), loser = keepLocal ? rBody : local;
    await this.put(key, loser, null, `conflicts/${key}-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
    Diag.add('sync conflict on ' + key + ': kept ' + (keepLocal ? 'this device' : 'the other device') + ', other copy in conflicts/');
    if (keepLocal) set(await this.put(key, local, remote.sha), local.savedAt || 0);
    else { this.useRemote(key, rBody); set(remote.sha, rBody.savedAt || 0); }
  },
  useRemote(key, body) { try { localStorage.setItem('pma-' + key, JSON.stringify(body)); } catch { /* ignore */ } if (this.onRemote) this.onRemote(key, body); },
  async diag() {
    const txt = JSON.stringify({ log: Diag.log, ua: navigator.userAgent, version: APP_VERSION });
    if (txt === this.meta.diagTxt) return;
    const r = await this.api(`/repos/${this.cfg.repo}/contents/data/diag.json`); const sha = r.ok ? (await r.json()).sha : null;
    await this.put('diag', JSON.parse(txt), sha); this.meta.diagTxt = txt; this.saveMeta();
  },
  all() {
    if (!this.on) return Promise.resolve();
    if (!navigator.onLine) { this.status = 'offline: will sync when back online'; return Promise.resolve(); }
    if (this.busy) return this.busy;
    clearTimeout(this.timer);
    this.busy = (async () => {
      // Each file is synced on its own, so one failing file never blocks the others (e.g. the native-speaker flags)
      const failed = [];
      try {
        for (const k of this.KEYS) {
          try { await this.one(k); this.meta[k] = Object.assign(this.meta[k] || {}, { okAt: Date.now() }); this.saveMeta(); }
          catch (e) { failed.push(k); Diag.add('sync ' + k + ': ' + (e.message || e)); if (e.status === 401) throw e; }
        }
        await this.diag().catch(() => {});
        if (failed.length) this.status = 'partly synced (not sent: ' + failed.join(', ') + '); will try again';
        else { this.lastOk = Date.now(); this.status = 'synced'; }
      }
      catch (e) { this.status = 'not synced yet (' + (e.message || e) + ')'; Diag.add('sync: ' + (e.message || e)); if (e.status === 401) this.status = 'the token has expired or was removed: connect again in Settings'; }
      finally { this.busy = null; try { const l = document.getElementById('nvSync'); if (l) l.innerHTML = nativeSyncLine(); } catch { /* not on the check screen */ } }
    })();
    return this.busy;
  }
};
document.addEventListener('visibilitychange', () => { if (Sync.on) Sync.all(); });
window.addEventListener('online', () => { if (Sync.on) Sync.all(); });

/* ---------- Recorded audio: every line the app speaks, made once with Azure's Xiaoxiao voice (tools/make_audio.py) ----------
   audio/index.json maps each text (spaces removed) to its file. One reusable audio element, unlocked by the first
   touch, so iPad Safari lets later lines play automatically. Speed follows the app's settings (files are made at 0.8). */
const SILENT = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABgAAAwAAYGBgYGBgYGBgYGBgYGBgYICAgICAgICAgICAgICAgICAoKCgoKCgoKCgoKCgoKCgoMDAwMDAwMDAwMDAwMDAwMDA4ODg4ODg4ODg4ODg4ODg4OD/////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQDwAAAAAAAAAMArPq/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
const Rec = {
  files: null, el: null, stopped: 0, cancel: null, missed: new Set(),
  get on() { try { return localStorage.getItem('pma-recorded') !== 'off'; } catch { return true; } },
  set on(v) { try { localStorage.setItem('pma-recorded', v ? 'on' : 'off'); } catch { /* ignore */ } },
  async load() { try { const r = await fetch('audio/index.json'); if (r.ok) this.files = (await r.json()).files || null; } catch { /* offline and not saved yet: device voice */ } },
  key: t => String(t).replace(/\s+/g, ''),
  parts(t) {
    const k = this.key(t), f = this.files; if (!f || !k) return null;
    const one = x => f[x] || f[x.replace(/[，。！？：；、]+$/, '')] || f[x + '。'];
    if (one(k)) return [one(k)];
    const ps = k.split(/(?<=[，。！？：；])|(?=（)/).filter(x => /[\u4e00-\u9fff]/.test(x)).map(x => x.replace(/^（(.*)）$/, '$1'));   // a sentence the app joins from parts
    if (ps.length < 2) return null;
    const fs = ps.map(one); return fs.every(Boolean) ? fs : null;
  },
  miss(t) { const k = this.key(t); if (this.missed.has(k)) return; this.missed.add(k); Diag.add('no recording: ' + k.slice(0, 40)); },
  unlock() {
    if (this.el) return;
    const el = this.el = new Audio(); el.preload = 'auto';
    try { el.preservesPitch = true; el.webkitPreservesPitch = true; el.mozPreservesPitch = true; } catch { /* older browsers */ }
    el.src = SILENT; el.play().catch(() => { /* not allowed yet: the next touch tries again */ this.el = null; });
  },
  // Files are fetched (the service worker keeps them) and played from a blob: iPad Safari does not play audio
  // that a service worker answers without byte ranges, but always plays a blob.
  blobs: new Map(),
  async blob(file) {
    if (this.blobs.has(file)) return this.blobs.get(file);
    const r = await fetch('audio/' + file); if (!r.ok) throw new Error('audio ' + r.status);
    const u = URL.createObjectURL(await r.blob());
    this.blobs.set(file, u); if (this.blobs.size > 40) { const [k, v] = this.blobs.entries().next().value; URL.revokeObjectURL(v); this.blobs.delete(k); }
    return u;
  },
  async play(file, rate) {
    if (!this.el) this.unlock();
    const el = this.el; if (!el) return false;
    const my = this.stopped;
    let src; try { src = await this.blob(file); } catch (e) { Diag.add('recording not loaded: ' + file); return false; }
    if (my !== this.stopped) return true;   // stopped while loading
    return new Promise(resolve => {
      let done = false; const fin = ok => { if (done) return; done = true; this.cancel = null; resolve(ok); };
      this.cancel = () => { try { el.pause(); } catch { /* ignore */ } fin(true); };
      const sp = Math.min(1.25, Math.max(0.6, (rate || 0.8) / 0.8));
      el.onended = () => fin(true); el.onerror = () => fin(false);
      el.onloadedmetadata = () => { el.playbackRate = sp; };
      el.src = src; el.defaultPlaybackRate = sp; el.playbackRate = sp;
      el.play().catch(() => fin(false));
      setTimeout(() => fin(true), 25000);
    });
  },
  stop() { this.stopped++; if (this.cancel) this.cancel(); }
};
['pointerdown', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, () => Rec.unlock(), { capture: true, passive: true }));
window.__pmaRec = Rec;   // read-only use by the automated checks (which lines had no recording)

/* ---------- Voice: recorded audio first, the device's own Mandarin voice as the fallback ---------- */
const Voice = {
  voice: null, all: [],
  init() {
    if (!('speechSynthesis' in window)) return;
    const choose = () => {
      const vs = speechSynthesis.getVoices();
      this.all = vs.filter(v => /^zh/i.test(v.lang) && !/HK|yue|TW/i.test(v.lang));
      let pick = null; try { pick = localStorage.getItem('pma-voice'); } catch { /* ignore */ }
      const score = v => (/zh[-_]CN/i.test(v.lang) ? 10 : 0) + (/Premium/i.test(v.name) ? 6 : /Enhanced/i.test(v.name) ? 4 : 0)
        + (/Lili/i.test(v.name) ? 3 : /Tingting|Ting-Ting|Yu-shu|Xiaoxiao|Google/i.test(v.name) ? 1 : 0) + (v.localService ? 1 : 0);
      this.voice = (pick && this.all.find(v => v.voiceURI === pick || v.name === pick))
        || this.all.slice().sort((a, b) => score(b) - score(a))[0]
        || vs.find(v => /^zh/i.test(v.lang)) || null;
    };
    choose();
    try { speechSynthesis.addEventListener('voiceschanged', choose); } catch { speechSynthesis.onvoiceschanged = choose; }
  },
  // Spanish (Spain) help word, only when a child's setting allows it and only after the Mandarin
  sayEs(text) {
    return new Promise(resolve => {
      try {
        speechSynthesis.cancel();
        const vs = speechSynthesis.getVoices();
        const v = vs.find(x => /es[-_]ES/i.test(x.lang) && /Premium|Enhanced/i.test(x.name)) || vs.find(x => /es[-_]ES/i.test(x.lang)) || vs.find(x => /^es/i.test(x.lang));
        const u = new SpeechSynthesisUtterance(text); u.lang = 'es-ES'; if (v) u.voice = v; u.rate = 0.95;
        u.onend = resolve; u.onerror = resolve; speechSynthesis.speak(u); setTimeout(resolve, 4000);
      } catch { resolve(); }
    });
  },
  // Recorded audio first (Azure neural voice, Dec 9); the device voice only for a line without a recording
  async say(text, rate) {
    let r = rate || (kid ? state.settings.rate : 0.8);
    if (SLOW && kid && M && M.level >= 2) r = Math.max(0.5, r - 0.15);
    if (Rec.on && Rec.files) {
      const files = Rec.parts(text);
      if (files) {
        const my = Rec.stopped;
        for (const f of files) {
          const ok = await Rec.play(f, r);
          if (Rec.stopped !== my) return;                  // stopped (new screen, another sound)
          if (!ok) return this.deviceSay(text, rate);       // could not play: the device voice instead
        }
        return;
      }
      Rec.miss(text);
    }
    return this.deviceSay(text, rate);
  },
  deviceSay(text, rate) {
    return new Promise(resolve => {
      let done = false; const finish = () => { if (!done) { done = true; resolve(); } };
      try {
        if (!('speechSynthesis' in window)) return finish();
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'zh-CN'; if (this.voice) u.voice = this.voice;
        u.rate = rate || (kid ? state.settings.rate : 0.8);
        if (SLOW && kid && M && M.level >= 2) u.rate = Math.max(0.5, u.rate - 0.15);
        u.onend = finish; u.onerror = finish;
        setTimeout(() => { try { speechSynthesis.speak(u); } catch (e) { Diag.add('speak: ' + e); finish(); } }, 60);
        // safety timeout only (in case the device never reports the end); slower voices need longer
        setTimeout(finish, Math.min(16000, (1200 + text.length * 380) / Math.min(1, u.rate)));
      } catch { finish(); }
    });
  },
  stop() { Rec.stop(); try { speechSynthesis.cancel(); } catch { /* ignore */ } }
};

/* ---------- Sound effects, synthesised (no files) ---------- */
const Sfx = {
  ctx: null,
  tone(freq, start, dur, type = 'sine', vol = 0.18) {
    if (!state || !state.settings.sound) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const t = this.ctx.currentTime + start, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + dur);
    } catch { /* audio blocked */ }
  },
  right() { this.tone(660, 0, 0.18); this.tone(880, 0.1, 0.25); },
  soft() { this.tone(240, 0, 0.22, 'triangle', 0.12); },
  fanfare() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.12, 0.35, 'triangle', 0.16)); }
};
const celebrate = () => {
  if (!state.settings.effects || typeof window.confetti !== 'function') return;
  try { window.confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors: ['#ffcf4d', '#e5533d', '#4fae5a', '#4f86e8', '#f49ac1'] }); } catch { /* ignore */ }
};

/* ---------- Learner state and spaced review (FSRS) ---------- */
let kid = null, state = null, actStart = 0, NAV = 0, TEST = false, SHOW_EN = false, SLOW = false, EN_HOOK = null; // NAV changes on every screen change so late timers never pull a child back
const fsrs = window.FSRS ? window.FSRS.fsrs({ request_retention: 0.9, enable_fuzz: true }) : null;
function freshState(id) {
  return { v: 1, kid: id, stars: 0, items: {}, chars: {}, days: {}, log: [], done: {}, parts: {}, levels: { listen: KIDS[id].level },
    settings: { pinyin: id === 'kid1' ? 'tap' : 'off', rate: 0.8, readRate: 0.65, rateV2: true, sound: true, effects: true, chapters: 'open', es: id === 'kid2' } };
}
const save = () => { if (!TEST) Store.save('academy-' + kid.id, state); };  // test mode: nothing is saved or synced
function item(key) { return state.items[key] || (state.items[key] = { seen: 0, ok: 0, bad: 0 }); }
function record(key, firstTry, mistakes, act, wrongPick, score) {
  try { recordInner(key, firstTry, mistakes, act, wrongPick, score); } catch (e) { Diag.add('record ' + key + ': ' + e); }
}
function recordInner(key, firstTry, mistakes, act, wrongPick, score) {
  const it = item(key); const stk = /^[wc]:/.test(key), before = stk ? stickerOf(key) : 'none';
  it.seen++; if (firstTry) it.ok++; else it.bad++; it.last = Date.now();
  if (firstTry) { const d = today(); it.okDays = (it.okDays || []).filter(x => x !== d).concat(d).slice(-10); if (!it.firstOk) it.firstOk = d; }
  if (fsrs && /^[wct]:/.test(key)) {
    try {
      const now = new Date();
      const card = it.card ? Object.assign({}, it.card, { due: new Date(it.card.due), last_review: it.card.last_review ? new Date(it.card.last_review) : undefined }) : window.FSRS.createEmptyCard(now);
      const R = window.FSRS.Rating; const grade = firstTry ? R.Good : (mistakes > 1 ? R.Again : R.Hard);
      it.card = JSON.parse(JSON.stringify(fsrs.next(card, now, grade).card));
    } catch (e) { Diag.add('review schedule ' + key + ': ' + e); }
  }
  state.log.push({ t: Date.now(), k: key, r: score !== undefined ? score : (firstTry ? 1 : 0), a: act, x: wrongPick || undefined });
  if (stk && TIERS[stickerOf(key)] > TIERS[before]) newSticker(key, stickerOf(key));
  if (state.log.length > 300) state.log = state.log.slice(-300);
  save();
}
function dueKeys() {
  const now = Date.now();
  return Object.entries(state.items).filter(([k, it]) => /^[wct]:/.test(k) && it.card && new Date(it.card.due).getTime() <= now).map(([k]) => k);
}
// Stars: one for every right-first-time answer, shown straight away. Stickers: one per word or character the
// first time it is right on the first try; it turns gold when it is right first time again on another day.
function addStars(n) {
  state.stars += n; sessionStars += n;
  const c = $('#starCount'); if (c) { c.textContent = state.stars; const b = $('#albumBtn'); if (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } }
  const f = document.createElement('div'); f.className = 'plus1'; f.textContent = '+' + n + ' ⭐'; document.body.appendChild(f); setTimeout(() => f.remove(), 1100);
}
const STK_OF = m => [...m.words.map(w => ({ key: 'w:' + w.id, zh: w.zh, en: w.en, pic: w.pic })), ...m.chars.filter(c => writesChar(c) || c.read || state.items['c:' + c.ch]).map(c => ({ key: 'c:' + c.ch, zh: c.ch, en: c.en, pic: 'h_' + c.ch }))];
const STK = () => LIVE.flatMap(STK_OF);
// Sticker tiers are earned over several days, so they mean real learning:
// bronze = right first time on 2 different days; silver = 3 days and 70%+ right;
// gold = 4 days, 80%+ right, and right first time again at least 2 weeks after the first time (decision 2026-12-06; was 1 week).
const GOLD_GAP_DAYS = 14;
const dayGap = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const TIERS = { none: 0, bronze: 1, silver: 2, gold: 3 };
const TIER_ZH = { bronze: '铜贴纸', silver: '银贴纸', gold: '金贴纸' };
function stickerOf(key) {
  const it = state.items[key]; if (!it) return 'none';
  const days = (it.okDays || []).length, acc = it.seen ? it.ok / it.seen : 0;
  const ok = it.okDays || [], first = it.firstOk || ok[0];
  if (days >= 4 && acc >= 0.8 && first && ok.length && dayGap(first, ok[ok.length - 1]) >= GOLD_GAP_DAYS) return 'gold';
  if (days >= 3 && acc >= 0.7) return 'silver';
  if (days >= 2) return 'bronze';
  return 'none';
}
function stickerCount() { return STK().filter(x => stickerOf(x.key) !== 'none').length; }
let sessionStickers = [], sessionStars = 0;
function stickerInfo(key) { return STK().find(x => x.key === key) || (key.startsWith('c:') && CHAR[key.slice(2)] ? { key, zh: key.slice(2), en: CHAR[key.slice(2)].en, pic: 'h_' + key.slice(2) } : null); }
function newSticker(key, tier = 'bronze') {
  const x = stickerInfo(key); if (!x) return;
  sessionStickers.push(key);
  const el = document.getElementById('toast'); if (!el) return;
  el.innerHTML = `<div class="stk ${tier}">${PIC(x.pic, '#fff')}</div><div><b>${TIER_ZH[tier]}！</b><small class="en">${tier} sticker</small><div class="zh">${esc(x.zh)}</div></div>`;
  el.classList.add('show'); Sfx.tone(880, 0, 0.12); Sfx.tone(1320, 0.12, 0.18);
  clearTimeout(newSticker.t); newSticker.t = setTimeout(() => el.classList.remove('show'), 2400);
  const c = $('#stkCount'); if (c) c.textContent = stickerCount();
}
function openAlbum() {
  Voice.stop();
  const all = STK();
  const grid = list => `<div class="stickers">${list.map(x => { const st = stickerOf(x.key); return `<button class="stk ${st}" data-key="${esc(x.key)}" aria-label="${esc(x.en)}">${st === 'none' ? '<span class="q">?</span>' : PIC(x.pic, '#fff') + `<span class="zh">${esc(x.zh)}</span>`}</button>`; }).join('')}</div>`;
  overlay.innerHTML = `<div class="cheer album"><div class="row" style="justify-content:space-between;width:100%"><h2 class="zh" style="margin:0">我的贴纸 <small class="en" style="display:inline">my stickers · ${stickerCount()}/${all.length} · ⭐ ${state.stars}</small></h2>
    <button class="btn ghost" id="albumClose">✕${en('close')}</button></div>
    ${[M, ...LIVE.filter(x => x !== M)].map(m => { const l = STK_OF(m); return `<h3 class="zh" style="margin:10px 0 0;align-self:start">${esc(m.chapterZh)} · ${esc(m.title.zh)} <small class="en" style="display:inline">${esc(m.chapterEn)}</small></h3>
    <h4 class="zh" style="margin:4px 0 0;align-self:start">词语 <small class="en" style="display:inline">words</small></h4>${grid(l.filter(x => x.key[0] === 'w'))}
    <h4 class="zh" style="margin:4px 0 0;align-self:start">汉字 <small class="en" style="display:inline">characters</small></h4>${grid(l.filter(x => x.key[0] === 'c'))}`; }).join('')}
    <p class="note">Stickers take several days: 🥉 bronze = right on the first try on 2 different days · 🥈 silver = 3 days and mostly right · 🥇 gold = 4 days, almost always right, and still remembered two weeks later.</p></div>`;
  overlay.classList.remove('hidden');
  overlay.querySelectorAll('.stk').forEach(b => b.addEventListener('click', () => { const x = stickerInfo(b.dataset.key); if (x && stickerOf(x.key) !== 'none') Voice.say(x.zh); }));
  $('#albumClose').addEventListener('click', () => { overlay.classList.add('hidden'); overlay.innerHTML = ''; });
}
function startActivity(name) { actStart = Date.now(); state.done[doneKey(name)] = Date.now(); sessionStickers = []; sessionStars = 0; }
/* Completion (v1.2): an exercise group is finished only when every part inside it is finished; the red ✓ stays for good.
   A part with right/wrong answers shows ↻ "practise again" when its latest finished attempt had under 70% right first time. */
const PRACTICE_BELOW = 0.7;
const partsOf = (m, g) => {
  if (g === 'story') return [...m.stories.map(s => s.id), ...(m.rhyme ? ['rhyme'] : [])];
  if (g === 'write') return m.chars.filter(writesChar).map(c => c.ch);
  if (g === 'games') return GAMES.filter(x => !x.need || m[x.need]).map(x => x.id);
  return [g];
};
const partKey = (m, g, p) => `${m.id}:${g}:${p}`;
const partRec = (m, g, p) => (state.parts || {})[partKey(m, g, p)];
const partDone = (m, g, p) => !!partRec(m, g, p);
const partRedo = (m, g, p) => { const r = partRec(m, g, p); return !!(r && r.s != null && r.s < PRACTICE_BELOW); };
const groupDone = (m, g) => partsOf(m, g).every(p => partDone(m, g, p));
const groupRedo = (m, g) => partsOf(m, g).some(p => partRedo(m, g, p));
function finishPart(g, p, score) {
  state.parts = state.parts || {};
  const k = partKey(M, g, p), r = state.parts[k];
  state.parts[k] = { at: r ? r.at : Date.now(), last: Date.now(), s: score == null ? null : Math.round(score * 100) / 100 };
  save();
}
const marks = (done, redo) => done || redo ? `<span class="marks">${done ? ICON.done : ''}${redo ? ICON.redo : ''}</span>` : '';
// Which tile gets the yellow "do this next" outline: the first unfinished one, then the first that needs practice
const nextOf = (ids, done, redo) => ids.find(x => !done(x)) || ids.find(x => redo(x)) || null;
function endActivity() {
  const secs = Math.min(900, Math.round((Date.now() - actStart) / 1000));
  state.days[today()] = (state.days[today()] || 0) + secs; save();
}

/* ---------- Shared UI ---------- */
const pic = (key, bg) => `<div class="pic">${PIC(key, bg)}</div>`;
function topBar(title, back) {
  return `<div class="top"><button class="iconbtn" id="backBtn" aria-label="Back">${back === 'profiles' ? ICON.home : ICON.back}</button>
    <h1 class="zh">${title}</h1>${L2() ? `<span class="tgls"><button class="tgl${SLOW ? ' on' : ''}" id="slowT" aria-pressed="${SLOW}" aria-label="Slow voice">🐢<small>slow</small></button><button class="tgl${SHOW_EN ? ' on' : ''}" id="enT" aria-pressed="${SHOW_EN}" aria-label="Show English">EN<small>English</small></button></span>` : ''}<button class="stars" id="albumBtn" aria-label="Stars and sticker album">${STAR}<span id="starCount">${state ? state.stars : 0}</span><i class="sep"></i>${PIC('album')}<span id="stkCount">${state ? stickerCount() : 0}</span></button></div>`;
}
function bindBack(fn) { EN_HOOK = null; applyToggles();
  const sl = $('#slowT'), et = $('#enT');
  if (sl) sl.addEventListener('click', () => { SLOW = !SLOW; sl.classList.toggle('on', SLOW); sl.setAttribute('aria-pressed', SLOW); });
  if (et) et.addEventListener('click', () => { SHOW_EN = !SHOW_EN; et.classList.toggle('on', SHOW_EN); et.setAttribute('aria-pressed', SHOW_EN); applyToggles(); if (SHOW_EN && EN_HOOK) EN_HOOK(); });
  $('#backBtn').addEventListener('click', () => { Voice.stop(); fn(); }); const a = $('#albumBtn'); if (a) a.addEventListener('click', openAlbum); }
function pinyinLine(py, id) {
  const mode = state.settings.pinyin;
  if (mode === 'on') return `<div class="py">${esc(py)}</div>`;
  if (mode === 'tap') return `<button class="pybtn" data-py="${esc(py)}" data-key="${esc(id || '')}">拼音</button>`;
  return '';
}
function bindPinyin(root = app) {
  root.querySelectorAll('.pybtn').forEach(b => b.addEventListener('click', () => {
    const d = document.createElement('div'); d.className = 'py'; d.textContent = b.dataset.py; b.replaceWith(d);
    if (b.dataset.key) { const it = item('p:' + b.dataset.key); it.seen++; save(); }
  }));
}
// Doudou reacts: 'yay' jumps with arms up, 'hmm' tilts his head
function buddy(mood) {
  const b = $('#buddy'); if (!b) return;
  b.classList.remove('yay', 'hmm'); void b.offsetWidth;
  b.innerHTML = PIC(mood === 'yay' ? 'buddy_yay' : 'buddy'); b.classList.add(mood);
  if (mood === 'hmm') setTimeout(() => b.classList.remove('hmm'), 900);
}
// Back / skip buttons in the bottom row, shared by every activity
function navButtons(i, n) {
  return `${i > 0 ? `<button class="btn ghost" id="navPrev">← 上一个${en('back')}</button>` : ''}<button class="btn ghost" id="navNext">${i >= n - 1 ? '跳过 ›' + en('skip to the end') : '跳过 ›' + en('skip')}</button>`;
}
function bindNav(i, go) {
  if ($('#navPrev')) $('#navPrev').addEventListener('click', () => { Voice.stop(); go(i - 1); });
  if ($('#navNext')) $('#navNext').addEventListener('click', () => { Voice.stop(); go(i + 1); });
}
function progressDots(i, n) { return `<div class="progress">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : ''}"></i>`).join('')}</div>`; }
function praise() { const p = pick(C.praise); return Voice.say(p.zh); }

function showCheer(earned, after) {
  Sfx.fanfare(); celebrate(); endActivity();
  const p = C.prompts.done, got = [...new Set(sessionStickers)].map(stickerInfo).filter(Boolean);
  overlay.innerHTML = `<div class="cheer"><div class="dance anim">${PIC('buddy_yay')}</div><div class="zh">${esc(pick(C.praise).zh)}</div>
    <div class="earned">${Array.from({ length: Math.min(sessionStars, 12) }, () => STAR).join('')}</div><small class="en" style="display:block">${sessionStars} ⭐ · right on the first try</small>
    ${got.length ? `<div><b class="zh">新贴纸</b> <small class="en" style="display:inline">new stickers</small></div><div class="stickers mini">${got.map(x => `<div class="stk ${stickerOf(x.key)}">${PIC(x.pic, '#fff')}<span class="zh">${esc(x.zh)}</span></div>`).join('')}</div>` : ''}
    <button class="btn" id="cheerOk">好！${en('OK')}</button></div>`;
  overlay.classList.remove('hidden');
  Voice.say(p.zh);
  $('#cheerOk').addEventListener('click', () => { overlay.classList.add('hidden'); overlay.innerHTML = ''; Voice.stop(); (after || renderHome)(); });
}

/* Generic multiple-choice round used by listening, stories, tones and review */
async function runQuiz({ title, rounds, actName, onDone, part }) {
  startActivity(actName);
  let i = 0, earned = 0; const tok = ++NAV; const answered = new Set();
  const next = async () => {
    if (tok !== NAV) return;
    if (i >= rounds.length) {
      // the part counts as finished only if every question was answered (skipped ones don't count)
      if (part && answered.size >= rounds.length) finishPart(part[0], part[1], rounds.length ? earned / rounds.length : null);
      showCheer(earned, onDone); return;
    }
    const r = rounds[i];
    let mistakes = 0;
    app.innerHTML = topBar(title, 'home') + `<div class="stage">${progressDots(i, rounds.length)}
      <div class="prompt"><div class="buddy anim" id="buddy">${PIC('buddy')}</div>${r.promptPic ? `<div class="ppic" style="width:min(38vw,220px)">${PIC(r.promptPic, r.promptBg || '#fff')}</div>` : ''}
        <button class="speak" id="say" aria-label="Listen again">${ICON.speaker}</button>
        ${r.display ? `<div class="zh" style="font-size:clamp(30px,4.6vw,48px);font-weight:800;white-space:nowrap">${esc(r.display)}</div>` : r.showText ? `<div class="zh">${esc(r.text)}</div>` : ''}</div>
      ${r.hint ? `<p class="note" style="text-align:center;margin:2px 0 0">${esc(r.hint)}</p>` : ''}
      ${r.py ? pinyinLine(r.py, r.key) : ''}${r.en ? `<div style="text-align:center">${trEn(r.en)}</div>` : ''}
      <div class="opts${r.options.length === 2 ? ' two' : ''}" style="--n:${Math.min(r.options.length, 4)}">${r.options.map((o, k) => `<button class="opt" data-k="${k}" aria-label="option ${k + 1}">
        ${o.pic ? pic(o.pic, '#fff6e6') : ''}${o.big ? `<span class="big-zh"${o.big.length > 2 ? ' style="font-size:clamp(30px,4.6vw,46px);white-space:nowrap"' : ''}>${esc(o.big)}</span>` : ''}${o.tone ? toneSvg(o.tone) : ''}
        ${o.back ? `<span class="flipface">${o.back.pic ? pic(o.back.pic, '#fff') : `<span class="big-zh">${esc(o.back.zh)}</span>`}<small>${esc(o.back.zh)} · ${esc(o.back.en)}</small></span>` : ''}
        <span class="zh reveal hidden" style="font-size:24px">${esc(o.label || '')}${o.lp ? ` <span class="pyt">${esc(o.lp)}</span>` : ''}${o.gloss ? `<small class="gloss">${esc(o.gloss)}</small>` : ''}</span></button>`).join('')}</div>
      <div class="row">${navButtons(i, rounds.length)}${state.settings.es && (r.options.find(o => o.correct) || {}).es ? `<button class="btn ghost hidden" id="esBtn" aria-label="Say it in Spanish">🇪🇸 ${en('español')}</button>` : ''}<button class="btn nextbtn hidden" id="nextQ">${i < rounds.length - 1 ? '下一个 →' + en('next') : '完成 ✓' + en('finish')}</button></div></div>`;
    bindBack(() => { endActivity(); (onDone === storyPicker || onDone === gamesPicker ? onDone : renderHome)(); }); bindPinyin();
    bindNav(i, k => { i = k; next(); });
    const sayBtn = $('#say');
    const play = async () => { sayBtn.classList.add('playing'); await Voice.say(r.text); sayBtn.classList.remove('playing'); };
    sayBtn.addEventListener('click', play);
    // Every card can be heard: a wrong card says its own word (so the child hears the contrast),
    // and once the answer is found, any card can be tapped to compare the sounds.
    let solved = false;
    const hearCard = async (b, o) => {
      if (!o.hear) return;
      const flip = o.back && b.querySelector('.flipface');
      if (flip) { clearTimeout(b._flipT); b.classList.add('flipped'); }
      b.classList.add('playing'); await Voice.say(o.hear); b.classList.remove('playing');
      if (flip) b._flipT = setTimeout(() => b.classList.remove('flipped'), 1400);
    };
    app.querySelectorAll('.opt').forEach(b => b.addEventListener('click', async () => {
      const o = r.options[+b.dataset.k];
      if (solved || b.classList.contains('wrong')) { hearCard(b, o); return; }
      if (o.correct) {
        solved = true;
        app.querySelectorAll('.opt').forEach(x => x.classList.add('hearable'));
        const nb = $('#nextQ'); nb.classList.remove('hidden');
        const eb = $('#esBtn'); if (eb) { eb.classList.remove('hidden'); eb.addEventListener('click', () => Voice.sayEs(o.es)); } $('#navNext') && $('#navNext').classList.add('hidden');
        nb.addEventListener('click', () => { Voice.stop(); if (tok !== NAV) return; i++; next(); }, { once: true });
        try {
          b.classList.add('right'); app.querySelectorAll('.reveal').forEach(x => x.classList.remove('hidden')); buddy('yay');
          Sfx.right();
          if (!answered.has(i)) {  // a question revisited with ‹ back is practice only: no second star or record
            answered.add(i); if (mistakes === 0) { earned++; addStars(1); }
            if (r.key) record(r.key, mistakes === 0, mistakes, actName, r.lastWrong);
          }
          if (r.pairHtml) {  // show the pair side by side (opposites, measure word + thing) and say it
            const box = app.querySelector('.opts'); if (box) box.outerHTML = `<div class="pair">${r.pairHtml}</div><p class="note" style="text-align:center;margin:0">Tap a card to hear it again.</p>`;
            app.querySelectorAll('.pair [data-say]').forEach(x => x.addEventListener('click', async () => { x.classList.add('playing'); await Voice.say(x.dataset.say); x.classList.remove('playing'); }));
            await sleep(300); if (tok === NAV) await Voice.say(r.pairSay);
          } else if (o.say) await Voice.say(o.say); else if (i % 2 === 1) await praise();
        } catch (e) { Diag.add('quiz right: ' + e); }
      } else {
        mistakes++; r.lastWrong = o.id; b.classList.add('wrong', 'hearable'); Sfx.soft(); buddy('hmm');
        const lab = b.querySelector('.reveal'); if (lab) lab.classList.remove('hidden');
        if (o.hear) { await sleep(250); if (tok !== NAV || solved) return; await hearCard(b, o); await sleep(350); }  // "this one is mǎ…"
        if (tok !== NAV || solved) return;
        await Voice.say(pick(C.retry).zh); if (tok === NAV && !solved) await play();                              // "…listen again: mā"
      }
    }));
    await sleep(250); if (tok === NAV) play();
  };
  next();
}

/* ---------- Screens ---------- */
const parentBtn = document.getElementById('parentLink'), nativeBtn = document.getElementById('nativeLink'), setBtn = document.getElementById('setLink');
const testBtn = document.getElementById('testLink');
const adultBtns = show => [parentBtn, nativeBtn, setBtn, testBtn].forEach(b => b && b.classList.toggle('hidden', !show));
// 🧪 Test mode (parent): try any chapter exactly as a child sees it; stars, stickers, answers and recordings are not saved or synced
function renderTestPicker() {
  adultBtns(false); NAV++;
  app.innerHTML = `<div class="hello">${pic('mascot')}<div><h1>🧪 Test mode</h1><p>Try every activity exactly as your child sees it. <b>Nothing is saved</b>: no stars, stickers, answers or review dates, and nothing is synced.</p></div></div>
    <div class="kids">${Object.values(KIDS).map(k => `<button class="kid" data-id="${k.id}">${pic(k.avatar, '#f3eefc')}<b>Test as ${esc(k.name)}</b></button>`).join('')}</div>
    <div class="row"><button class="btn ghost" id="tBack">← Back</button></div>`;
  app.querySelectorAll('.kid').forEach(b => b.addEventListener('click', () => openKid(b.dataset.id, true)));
  $('#tBack').addEventListener('click', renderProfiles);
}
function renderProfiles() {
  if (UPDATE_READY) { location.reload(); return; }
  adultBtns(true); NAV++; kid = null; state = null; Voice.stop(); TEST = false; document.body.classList.remove('testing');
  app.innerHTML = `<div class="hello">${pic('mascot')}<div><h1 class="zh">熊猫中文学校</h1><p>Panda Mandarin Academy · 谁来学习？</p></div></div>
    <div class="kids">${Object.values(KIDS).map(k => `<button class="kid" data-id="${k.id}">${pic(k.avatar, k.id === 'kid1' ? '#dcecfb' : '#e1f1e2')}<b>${esc(k.name)}</b></button>`).join('')}</div>
    ${Names.apply() ? '' : `<div class="panel" id="namesForm" style="max-width:560px;margin:10px auto;text-align:left"><p class="note"><b>Parent, first time on this device:</b> type the children's first names. They stay on this device (and in your private sync, if you set it up), never in the public code.</p>
      <label>Child 1 · reads &amp; writes all characters, Pinyin on tap <input id="n1" maxlength="24" autocomplete="off" style="font-size:18px;width:100%;padding:6px 10px;border-radius:10px"></label>
      <label>Child 2 · picture-characters, no Pinyin, Spanish help on <input id="n2" maxlength="24" autocomplete="off" style="font-size:18px;width:100%;padding:6px 10px;border-radius:10px"></label>
      <div class="row" style="justify-content:flex-start;margin-top:8px"><button class="btn" id="nSave">Save names</button></div></div>`}
    <div class="adultrow"></div><p class="note" style="text-align:center;opacity:.55;margin:4px 0 0">version ${APP_VERSION.replace('-github', '')}</p>`;
  $('#nSave')?.addEventListener('click', () => { const a = $('#n1').value.trim(), b = $('#n2').value.trim(); if (!a || !b) return; Store.save('names', { kid1: a, kid2: b }); Names.apply(); renderProfiles(); });
  app.querySelector('.adultrow').append(nativeBtn, setBtn, testBtn, parentBtn);  // in the page flow, so they're visible on every screen size
  app.querySelectorAll('.kid').forEach(b => b.addEventListener('click', () => openKid(b.dataset.id)));
}
async function openKid(id, test = false) {
  kid = KIDS[id]; TEST = !!test; document.body.classList.toggle('testing', TEST);
  let loaded = await Store.load('academy-' + id);
  if (TEST) loaded = loaded ? JSON.parse(JSON.stringify(loaded)) : null;  // a private copy: the child's real progress is never touched
  state = Object.assign(freshState(id), loaded || {});
  state.settings = Object.assign(freshState(id).settings, (loaded && loaded.settings) || {});
  state.levels = Object.assign({ listen: kid.level }, state.levels || {});
  state.parts = state.parts || {};
  // v1.2: the default voice is slower (0.9 was found too fast); a speed a parent chose on purpose is kept
  if (!loaded || !loaded.settings || !loaded.settings.rateV2) { if (state.settings.rate === 0.9) state.settings.rate = 0.8; state.settings.rateV2 = true; }
  if (!state.settings.chaptersChosen || TEST) state.settings.chapters = 'open';
  setChapter(chapterOpen(state.chapter || 0) ? state.chapter : 0);
  renderMap(true);
}
// The chapter path: opening text first (Chinese-class style), then the practice activities, games and a movie.
const ACTS = [
  { id: 'poem', zh: '古诗', en: 'Poem', pic: 'tile_poem', run: () => poemCorner() },
  { id: 'cards', zh: '词卡', en: 'Word cards', pic: 'h_雨', run: () => wordCards() },
  { id: 'story', zh: '儿歌故事', en: 'Rhyme & stories', pic: 'tile_rhyme', run: () => storyPicker() },
  { id: 'listen', zh: '听一听', en: 'Listen', pic: 'tile_listen', run: () => actListen() },
  { id: 'tones', zh: '声调', en: 'Tones', pic: 'tile_tones', run: () => actTones() },
  // Word depth (gate 4) is a core exercise in the path from Chapter 3, not a game; its name follows what the chapter contains
  { id: 'depth', zh: '比一比', get en() { const k = (M.depth || []).map(d => d.kind); return ['Opposites', k.includes('mw') && 'measure words', k.includes('deg') && 'how much', k.includes('fam') && 'word families', k.includes('cmp') && 'comparing'].filter(Boolean).join(' & '); }, pic: 'tile_depth', need: 'depth', run: () => gameDepth() },
  { id: 'write', zh: '写字', en: 'Write', pic: 'tile_write', run: () => writePicker() },
  { id: 'speak', zh: '说一说', en: 'Speak', pic: 'tile_speak', run: () => actSpeak() },
  { id: 'games', zh: '游戏', en: 'Games', pic: 'tile_games', run: () => gamesPicker() },
  // Level 2+: a short story the child has never seen, made of known words (unseen-material check, gate 15)
  { id: 'newstory', zh: '新故事', en: 'New story', pic: 'tile_newstory', need: 'newStory', run: () => actNewStory() }
];
const pathActsOf = m => ACTS.filter(a => !a.need || (Array.isArray(m[a.need]) ? m[a.need].length : !!m[a.need]));
const pathActs = () => pathActsOf(M);
const groupsDone = m => pathActsOf(m).filter(a => groupDone(m, a.id)).length;
const EXTRAS = [
  { id: 'review', zh: '复习', en: 'Review', pic: 'tile_review', run: () => actReview() },
  { id: 'practice', zh: '加油', en: 'Practice for you', pic: 'tile_practice', run: () => actPractice() }
];
const doneKey = id => M === LIVE[0] ? id : M.id + ':' + id;
const doneToday = id => { const t = state.done[doneKey(id)]; return t && new Date(t).toDateString() === new Date().toDateString(); };
function renderHome(greet) {
  // A new version arrived while the app was open: switch to it now, between activities, and come back to this child
  if (UPDATE_READY && !TEST && kid) { try { sessionStorage.setItem('pma-resume', kid.id); } catch { /* ignore */ } location.reload(); return; }
  NAV++; adultBtns(false);
  const due = dueKeys().length;
  const ids = pathActs().map(a => a.id);
  const next = nextOf(ids, g => groupDone(M, g), g => groupRedo(M, g));
  const suggest = due > 4 ? 'review' : (next || 'review');
  const all = STK_OF(M), tiers = all.map(x => stickerOf(x.key));
  const nB = tiers.filter(t => t === 'bronze').length, nS = tiers.filter(t => t === 'silver').length, nG = tiers.filter(t => t === 'gold').length;
  const nDone = groupsDone(M), share = Math.round(100 * nDone / ids.length);
  const tile = (a, n) => `<button class="tile" data-id="${a.id}" style="${a.id === suggest ? 'outline:5px solid var(--sun);outline-offset:3px' : ''}">
       ${n ? `<span class="stepno">${n}</span>${marks(groupDone(M, a.id), groupRedo(M, a.id))}` : ''}
       ${a.id === 'review' && due ? `<span class="badge">${due}</span>` : ''}
       ${pic(a.id === 'cards' ? 'h_' + (M.chars.find(c => c.poem) || M.chars[0]).ch : a.pic)}<span class="zh">${a.zh}</span><small>${a.en}</small></button>`;
  const medal = (t, n) => `<span class="mini">${PIC('medal_' + t)}</span> ${n}`;
  const weakN = weakKeys().length;
  app.innerHTML = topBar(`你好，${esc(kid.name)}！`, 'profiles') +
    `<div class="chapter"><div class="anim wavey">${PIC('mascot')}</div><div style="flex:1"><small class="en medals" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${esc(M.chapterEn)} · <span class="mini">${ICON.done}</span> ${nDone} of ${ids.length} exercises finished${ids.some(g => groupRedo(M, g)) ? ` · <span class="mini">${ICON.redo}</span> some to practise again` : ''} · learned: ${medal('bronze', nB)} ${medal('silver', nS)} ${medal('gold', nG)} of ${all.length} words &amp; characters</small>
       <div class="zh" style="font-size:clamp(22px,3vw,30px);font-weight:800">${esc(M.chapterZh)} · ${esc(M.title.zh)}</div>${pinyinLine(M.title.py)}
       <div class="meter" style="margin-top:6px" title="${nDone} of ${ids.length} exercises finished"><i style="width:${Math.max(share, 1)}%"></i></div></div></div>
     <div class="tiles path">${pathActs().map((a, k) => tile(a, k + 1)).join('')}</div>
     <div class="tiles extras">${EXTRAS.map(a => tile(a, 0).replace('</span><small>', a.id === 'practice' && weakN ? '</span><span class="badge">' + weakN + '</span><small>' : '</span><small>')).join('')}
       <button class="tile" data-id="album">${pic('album')}<span class="zh">贴纸</span><small>Stickers · ${stickerCount()}/${STK().length}</small></button></div>
     <button class="mapbtn" id="mapBtn">${PIC('tile_map')}<span><b class="zh">课程地图</b> <small class="en">Back to all chapters</small></span><span class="go">›</span></button>`;
  bindBack(() => renderMap()); bindPinyin();
  $('#mapBtn').addEventListener('click', () => { Voice.say('课程地图'); renderMap(); });
  app.querySelectorAll('button.tile').forEach(b => b.addEventListener('click', async () => {
    if (b.dataset.locked) { Voice.say('加油！还不能开。'); b.classList.remove('wobble'); void b.offsetWidth; b.classList.add('wobble'); return; }
    if (b.dataset.chap) { setChapter(+b.dataset.chap); state.chapter = +b.dataset.chap; save(); Voice.say(M.chapterZh); return renderHome(); }
    if (b.dataset.id === 'album') return openAlbum();
    const a = ACTS.concat(EXTRAS).find(x => x.id === b.dataset.id); Voice.say(a.zh); await sleep(350); a.run();
  }));

}

/* Course map: 3 levels × 4 chapters, with a personalised practice review after each level.
   Chapters not built yet show as "coming soon"; later chapters stay locked until the one before is 60% learned (parents can open all). */
const COURSE_SIZE = 12, LEVEL_SIZE = 4;
function renderMap(greet) {
  NAV++; Voice.stop(); adultBtns(false);
  const card = k => {
    const m = LIVE[k], zh = '第' + '一二三四五六七八九十'.split('').concat(['十一', '十二'])[k] + '章';
    if (!m) return `<div class="tile chap tbu"><span class="num">${k + 1}</span>${pic('card_back')}<span class="zh">${zh}</span><small>Chapter ${k + 1} · coming soon</small></div>`;
    if (!chapterOpen(k)) return `<button class="tile chap locked" data-locked="${k}"><span class="num">${k + 1}</span>${pic('lock')}<span class="zh">${esc(m.chapterZh)} · ${esc(m.title.zh)}</span><small>Opens at ${Math.round(UNLOCK_AT * 100)}% of Chapter ${k} (now ${Math.round(chapterShare(LIVE[k - 1]) * 100)}%)</small></button>`;
    const nAll = pathActsOf(m).length, nDone = groupsDone(m), share = Math.round(100 * nDone / nAll);
    const redo = pathActsOf(m).some(a => groupRedo(m, a.id));  // some exercise needs reinforcing, even if finished
    return `<button class="tile chap ${m === M ? 'on' : ''}" data-chap="${k}"><span class="num">${k + 1}</span>${marks(nDone === nAll, redo)}${pic(m.icon || (k ? 'chapter2' : 'family_all'))}<span class="zh">${esc(m.chapterZh)} · ${esc(m.title.zh)}</span><small>${esc(m.title.en)}</small>
      <span class="meter" title="${nDone} of ${nAll} exercises finished"><i style="width:${Math.max(share, 2)}%"></i></span><small><span class="mini">${ICON.done}</span> ${nDone} / ${nAll}${redo ? ` <span class="mini">${ICON.redo}</span>` : ''}</small></button>`;
  };
  const review = lv => `<div class="tile chap review tbu"><span class="num">★</span>${pic('tile_practice')}<span class="zh">加油复习 · 第${'一二三'[lv]}级</span><small>Personalised practice review · after Chapters ${lv * LEVEL_SIZE + 1}–${(lv + 1) * LEVEL_SIZE} · coming soon</small></div>`;
  app.innerHTML = topBar(`你好，${esc(kid.name)}！`, 'profiles') + `<p class="note" style="margin:0 0 10px"><b class="zh">课程地图</b> · All chapters. Tap a chapter to open it. The bar shows how many of the chapter's exercises are finished (red ✓). Learning over several days shows as medals inside each chapter. ${state.settings.chapters === 'open' ? 'All chapters are open (Settings).' : 'A chapter opens when the one before has stickers on ' + Math.round(UNLOCK_AT * 100) + '% of its words and characters.'}</p>
    ${[0, 1, 2].map(lv => `<h3 class="zh chaphead">第${'一二三'[lv]}级 <small class="en">Level ${lv + 1}</small></h3>
      <div class="tiles coursemap">${[0, 1, 2, 3].map(j => card(lv * LEVEL_SIZE + j)).join('')}${review(lv)}</div>`).join('')}`;
  bindBack(renderProfiles);
  if (greet) Voice.say('你好！今天我们学哪一章？');
  app.querySelectorAll('button.tile').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.locked) { Voice.say('加油！还不能开。'); b.classList.remove('wobble'); void b.offsetWidth; b.classList.add('wobble'); return; }
    setChapter(+b.dataset.chap); state.chapter = +b.dataset.chap; save(); Voice.say(M.chapterZh); renderHome();
  }));
}

/* Listening: adaptive picture choice */
function actListen() {
  const lvl = state.levels.listen;
  const pool = M.words.filter(w => lvl >= 2 || w.lv === 1);
  const weight = w => { const it = state.items['w:' + w.id]; return it ? (it.bad + 1) / (it.ok + 1) + Math.random() : 3 + Math.random(); };
  let targets = pool.slice().sort((a, b) => weight(b) - weight(a)).slice(0, 6);
  // Recycle: up to 2 words this child finds hard from earlier chapters come back in the new chapter
  const older = weakKeys().filter(k => k[0] === 'w' && modOf[k] && modOf[k] !== M).slice(0, 2)
    .map(k => Object.assign({}, WORD[k.slice(2)], { from: modOf[k].words.filter(x => lvl >= 2 || x.lv === 1) }));
  if (older.length) targets = shuffle(targets.slice(0, 6 - older.length).concat(older));
  const nOpt = lvl >= 2 ? 4 : 3;
  const rounds = targets.map(w => {
    let text = w.zh;
    if (lvl >= 2 && w.s && Math.random() < 0.5) text = w.s.zh;
    if (w.sayS && w.s) text = w.s.zh;  // abstract words (right now, it turns out, rules, riddle): always heard in their sentence (Dec 16)
    if (lvl >= 3 && w.q && !w.from) text = w.q.zh;
    const family = ['yeye', 'nainai', 'waigong', 'waipo'];
    const distractPool = (w.q && lvl >= 3 && family.includes(w.id) ? family : (w.from || pool).map(x => x.id)).filter(id => id !== w.id);
    const opts = shuffle([w.id, ...(distractPool === family || (w.q && lvl >= 3 && family.includes(w.id)) ? shuffle(distractPool).slice(0, nOpt - 1) : distinctPick(distractPool.map(id => WORD[id]), nOpt - 1, w).map(x => x.id))]);
    const py = text === w.zh ? w.py : (text === (w.s && w.s.zh) ? w.s.py : w.q.py);
    return { key: 'w:' + w.id, text, py, showText: false,
      options: opts.map(id => ({ id, pic: WORD[id].pic, label: WORD[id].zh, gloss: WORD[id].en, hear: WORD[id].zh, es: WORD[id].es, correct: id === w.id, say: id === w.id ? WORD[id].zh : null })) };
  });
  runQuiz({ title: '听一听', rounds, actName: 'listen', part: ['listen', 'listen'], onDone: () => {
    const recent = state.log.filter(l => l.a === 'listen').slice(-6);
    const ok = recent.filter(l => l.r).length;
    if (ok >= 5 && state.levels.listen < 3) state.levels.listen++;
    if (ok <= 2 && state.levels.listen > 1) state.levels.listen--;
    save(); renderHome();
  } });
}

/* Tones: perception only (reliable; the app knows the right answer) */
function actTones() {
  // Recycle: up to 2 tone words this child finds hard from earlier chapters come back here (same idea as listening)
  const olderT = weakKeys().filter(k => k[0] === 't' && modOf[k] && modOf[k] !== M).slice(0, 2)
    .map(k => LIVE.flatMap(m => m.tonePairs).find(p => p.a.py === k.slice(2) || p.b.py === k.slice(2))).filter(Boolean);
  const pairs = shuffle(shuffle(M.tonePairs.concat(M.tonePairs)).slice(0, 6 - olderT.length).concat(olderT));
  const rounds = pairs.map(p => {
    const target = Math.random() < 0.5 ? p.a : p.b;
    return { key: 't:' + target.py, text: target.zh, py: target.py,
      options: shuffle([p.a, p.b]).map(o => ({ id: o.py, pic: o.pic, tone: o.tone, label: o.zh, lp: o.py, gloss: o.en, hear: o.zh, es: TONE_ES[o.zh], correct: o.py === target.py })) };
  });
  if (kid.level >= 2) {
    // "Which tone is it?" The four cards are the SAME syllable as the picture in all four tones
    // (e.g. cat 猫 māo → māo / máo / mǎo / mào), and each card plays that syllable in its tone.
    shuffle(TONES_OF().filter(t => TONE_SETS[toneBase(t.py)])).slice(0, 4).forEach(t => { const set = TONE_SETS[toneBase(t.py)]; if (!set) return;
      rounds.push({ key: 't:' + t.py, text: t.zh, py: null, promptPic: t.pic,
        options: [1, 2, 3, 4].map(n => ({ id: 'tone' + n, tone: n, label: '第' + '一二三四'[n - 1] + '声', lp: set.py[n - 1], gloss: set.zh[n - 1] + ' · ' + set.en[n - 1], hear: set.zh[n - 1], back: { pic: TONE_PIC[set.zh[n - 1]], zh: set.zh[n - 1], en: set.en[n - 1] }, es: TONE_ES[set.zh[n - 1]], correct: n === t.tone })) }); });
  }
  runQuiz({ title: '声调', rounds, actName: 'tones', part: ['tones', 'tones'] });
}

/* Rhyme & stories: the module's opening text first, then the picture-book stories */
function storyPicker() {
  NAV++;
  const R = M.rhyme;
  // v1.2: the page-by-page stories first, the rhyme (read in one go) last
  const parts = partsOf(M, 'story'), nxt = nextOf(parts, p => partDone(M, 'story', p), p => partRedo(M, 'story', p));
  const card = (id, k, pg, zh, small) => `<button class="tile" data-id="${id}" style="${id === nxt ? 'outline:5px solid var(--sun);outline-offset:3px' : ''}"><span class="stepno">${k + 1}</span>${marks(partDone(M, 'story', id), partRedo(M, 'story', id))}${pic(pg.pic, pg.bg)}<span class="zh">${esc(zh)}</span><small>${esc(small)}</small></button>`;
  app.innerHTML = topBar('儿歌故事', 'home') + `<div class="tiles" style="grid-template-columns:repeat(${Math.min(3, parts.length)},minmax(0,1fr))">
    ${parts.map((id, k) => { if (id === 'rhyme') return card(id, k, R.lines[0], R.title.zh, 'Rhyme'); const s = M.stories.find(x => x.id === id); return card(id, k, s.pages[0], s.title.zh, s.title.en); }).join('')}</div>`;
  bindBack(renderHome);
  app.querySelectorAll('.tile').forEach(b => b.addEventListener('click', () => b.dataset.id === 'rhyme' ? readText(R, 'story') : readStory(M.stories.find(s => s.id === b.dataset.id))));
}
// Read-along for a rhyme or poem: each line lights up as it is read; tap any line to hear it.
function readText(text, actName, opts = {}) {
  startActivity(actName);
  const tok = ++NAV, isPoem = actName === 'poem';
  const lines = text.lines;
  let cur = 0, hide = false;
  app.innerHTML = topBar(esc(text.title.zh), 'home') + `<div class="stage">
    <div class="reader"><div class="rpic" id="rpic">${pic(lines[0].pic, lines[0].bg)}</div>
      <div class="rlines">${text.author ? `<div class="note zh">${esc(text.author.zh)} · ${esc(text.author.en)}</div>` : ''}${lines.map((l, k) => `<div class="rline" role="button" tabindex="0" data-k="${k}"><span class="zh">${esc(l.zh)}</span>${pinyinLine(l.py, '')}${trEn(l.en, true)}</div>`).join('')}</div></div>
    <div class="row"><button class="speak" id="playAll" aria-label="Read it all">${ICON.speaker}</button>
      <button class="btn ghost" id="slow">🐢 慢慢读${en('read slowly')}</button>
      ${isPoem ? `<button class="btn ghost" id="recite">🙈 我来背${en('say it from memory')}</button>` : ''}
      <button class="btn nextbtn" id="goOn">${isPoem ? '词卡 →' + en('word cards') : (text.questions ? '问题 →' + en('questions') : '完成 ✓' + en('finish'))}</button></div>
    ${isPoem && text.note ? `<p class="note">${esc(text.note)}</p>` : ''}</div>`;
  bindBack(() => { endActivity(); isPoem ? renderHome() : storyPicker(); }); bindPinyin();
  const show = k => { cur = k; app.querySelectorAll('.rline').forEach((b, j) => { b.classList.toggle('lit', j === k); if (j === k) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }); $('#rpic').innerHTML = pic(lines[k].pic, lines[k].bg); };
  const sayLine = async (k, slow) => { if (tok !== NAV) return; show(k); await Voice.say(lines[k].zh, readRate(slow)); };
  const playAll = async slow => { for (let k = 0; k < lines.length; k++) { if (tok !== NAV) return; await sayLine(k, slow); await sleep(650); } };
  app.querySelectorAll('.rline').forEach(b => b.addEventListener('click', e => { if (!e.target.closest('.pybtn')) sayLine(+b.dataset.k); }));
  $('#playAll').addEventListener('click', () => playAll());
  $('#slow').addEventListener('click', () => playAll(true));
  if ($('#recite')) $('#recite').addEventListener('click', () => { hide = !hide; app.querySelector('.rlines').classList.toggle('hidetext', hide); $('#recite').innerHTML = hide ? '👀 看字' + en('show the words') : '🙈 我来背' + en('say it from memory'); });
  $('#goOn').addEventListener('click', () => {
    Voice.stop();
    if (!isPoem && text.questions) {
      const qs = text.questions.filter(q => q.lv <= kid.level);
      runQuiz({ title: esc(text.title.zh), actName, part: ['story', 'rhyme'], onDone: storyPicker, rounds: qs.map((q, k) => ({ key: `s:${text.id}:${k}`, text: q.q.zh, py: q.q.py, en: q.q.en, showText: kid.lit >= 2,
        options: shuffle(q.options).map(id => ({ id, pic: (q.pics && q.pics[id]) || WORD[id].pic, label: WORD[id].zh, gloss: WORD[id].en, hear: WORD[id].zh, correct: id === q.answer })) })) });
    } else if (isPoem) { finishPart('poem', 'poem', null); endActivity(); wordCards(); } else { finishPart('story', 'rhyme', null); showCheer(0, storyPicker); }
  });
  sleep(400).then(() => tok === NAV && playAll());
}
function poemCorner() { readText(M.poem, 'poem'); }

/* Word cards (after the poem): picture-character, character, sound, Pinyin and English; tap to flip. Then a quick check. */
function wordCards() {
  startActivity('cards');
  const tok = ++NAV, list = M.chars.filter(c => c.poem || c.read); let i = 0;
  const show = () => {
    if (tok !== NAV) return;
    const c = list[i];
    app.innerHTML = topBar('词卡', 'home') + `<div class="stage">${progressDots(i, list.length)}
      <button class="flash" id="card" aria-label="Flip the card"><div class="side a">${PIC('h_' + c.ch)}</div>
        <div class="side b"><span class="zh fch">${esc(c.ch)}</span><span class="pyt fpy">${esc(c.py)}</span><b class="fen">${esc(c.en)}</b>
          <span class="zh fword">${esc(c.word.zh)} <span class="pyt">${esc(c.word.py)}</span></span><small class="en">${esc(c.word.en)}</small>
          <span class="tag">${c.real ? '真的 · real picture origin' : '记忆故事 · memory picture'}</span>${c.read ? '<span class="tag" style="background:#e7f0fb">认一认 · to read, not to write</span>' : ''}${c.parts ? `<small class="en parts">部件 parts: ${esc(c.parts)}</small>` : ''}</div></button>
      <p class="note">Tap the card to flip it.</p>
      <div class="row"><button class="speak" id="say" aria-label="Listen">${ICON.speaker}</button>
        ${state.settings.es && c.es ? `<button class="btn ghost hidden" id="esBtn" aria-label="Say it in Spanish">🇪🇸 ${en('español')}</button>` : ''}
        ${i > 0 ? `<button class="btn ghost" id="prevC">← 上一个${en('back')}</button>` : ''}
        <button class="btn nextbtn" id="nextC">${i < list.length - 1 ? '下一个 →' + en('next') : '考考你 →' + en('quick check')}</button></div></div>`;
    bindBack(() => { endActivity(); renderHome(); });
    const say = async () => { $('#say').classList.add('playing'); await Voice.say(c.ch); await sleep(250); if (tok === NAV) await Voice.say(c.word.zh); $('#say') && $('#say').classList.remove('playing'); $('#esBtn') && $('#esBtn').classList.remove('hidden'); };
    if ($('#esBtn')) $('#esBtn').addEventListener('click', () => Voice.sayEs(c.es));
    $('#say').addEventListener('click', say);
    $('#card').addEventListener('click', () => { $('#card').classList.toggle('flipped'); Voice.say(c.ch); });
    if ($('#prevC')) $('#prevC').addEventListener('click', () => { Voice.stop(); i--; show(); });
    $('#nextC').addEventListener('click', () => { Voice.stop(); i++; if (i < list.length) show(); else check(); });
    sleep(350).then(() => tok === NAV && say());
  };
  const check = () => {
    // Hear the character, pick it. Child 2 picks among picture-characters; child 1 among plain characters.
    const olderC = weakKeys().filter(k => k[0] === 'c' && modOf[k] && modOf[k] !== M).slice(0, 2).map(k => CHAR[k.slice(2)]).filter(Boolean);
    const rounds = shuffle(list).concat(olderC).map(c => ({ key: 'c:' + c.ch, text: c.ch, py: c.py,
      options: shuffle([c, ...shuffle(list.filter(x => x.ch !== c.ch)).slice(0, 2)]).map(x => kid.lit >= 2
        ? { id: x.ch, big: x.ch, label: x.py, gloss: x.en, hear: x.ch, es: x.es, correct: x.ch === c.ch }
        : { id: x.ch, pic: 'h_' + x.ch, label: x.ch, gloss: x.en, hear: x.ch, es: x.es, correct: x.ch === c.ch }) }));
    runQuiz({ title: '词卡', rounds, actName: 'cards', part: ['cards', 'cards'] });
  };
  show();
}

/* ---------- Games ---------- */
// Pictures that look alike never appear twice in one set of bubbles or cards (08 Story Bible, look-alike rule).
// Family cards are one group: grandparent cards and sibling cards are all "two pandas side by side" (Dec 16).
// The level-3 "who is dad's dad?" round is the one deliberate exception: it shows the four grandparents on purpose.
const LOOKALIKE = [
  // Ch. 1 (groups widened after the Dec 16 blind review)
  ['yeye', 'nainai', 'waigong', 'waipo', 'gege', 'jiejie', 'didi', 'meimei'], ['qichuang', 'zaoshang', 'chizaofan'], ['shuijiao', 'wanshang'], ['shuaya', 'xilian', 'ranhou', 'xizao'],
  // Ch. 2
  ['feiji', 'zuofeiji', 'jichang', 'mingtian'], ['xinnian', 'yanhua', 'putao', 'xingxing', 'yueliang'], ['xiang', 'yongbao', 'kaixin'], ['leng', 'xue'], ['liwu', 'shengdanshu'],
  // Ch. 3
  ['tongxue', 'jushou', 'huida', 'wenti', 'anjing', 'guize'], ['huati', 'lunliu', 'paidui', 'caochang', 'qiuqian'], ['yiqiwan', 'fenxiang', 'bangmang', 'jie', 'zhuomicang'],
  // Ch. 4 (feelings that look alike on a face)
  ['anwei', 'daoqian', 'yuanliang'], ['nanguo', 'shiwang', 'ku'], ['danxin', 'zhaoji', 'jinzhang', 'haipa', 'chijing', 'haixiu'], ['shenhuxi', 'lengjing', 'xiao'], ['lei', 'wuliao']];
// Ch. 5–8 groups are in each chapter's lookalike list (content.js). A word may be in one group only (checked by tools/cast_check.js).
// Pick n items that don't look alike (same family photo, two planes...). If a target is given, avoid its look-alikes too.
LIVE.forEach(m => (m.lookalike || []).forEach(g => LOOKALIKE.push(g)));
function distinctPick(pool, n, target) {
  const out = target ? [target] : [];
  n += out.length;
  for (const w of shuffle(pool)) { const g = LOOKALIKE.find(G => G.includes(w.id)); if (g && out.some(o => g.includes(o.id))) continue; out.push(w); if (out.length === n) break; }
  return target ? out.slice(1) : out;
}
const GAMES = [
  { id: 'memory', zh: '翻一翻', en: 'Memory match', pic: 'tile_review', run: () => gameMemory() },
  { id: 'catch', zh: '抓泡泡', en: 'Catch the bubble', pic: 'tile_listen', run: () => gameCatch() },
  { id: 'order', zh: '排一排', en: 'Put in order', pic: 'ranhou', run: () => gameOrder() },
  { id: 'action', zh: '听指令', en: 'Listen and do', pic: 'act_jump', run: () => gameAction() },
];
// Word depth (research gate 4): opposites and measure words. The child hears each option, so the right one "sounds right".
// The pair shown after the right answer: both opposites side by side, or the thing with its whole measure-word phrase
function depthPair(d, word, thing) {
  const ans = d.options.find(o => o.zh === d.answer) || {};
  if (d.kind === 'cmp') {  // compare: the two options side by side (much taller / a little taller; 戴 / 穿)
    return { pairHtml: d.options.map(o => `<button class="pcard" data-say="${esc(o.zh)}">${o.pic ? PIC(o.pic, '#fff') : `<span class="big-zh">${esc(o.zh)}</span>`}<b class="zh">${esc(o.zh)}</b><small class="en">${esc(o.en || '')}</small></button>`).join(''), pairSay: ans.zh };
  }
  if (d.kind === 'fam') {  // the whole word family side by side, the shared character highlighted
    const hl = z => esc(z).split(esc(d.root)).join(`<span class="hl">${esc(d.root)}</span>`);
    return { pairHtml: d.options.map(o => `<button class="pcard" data-say="${esc(o.zh)}">${PIC(o.pic, '#fff')}<b class="zh">${hl(o.zh)}</b><small class="en">${esc(o.en || '')}</small></button>`).join(''),
      pairSay: d.options.map(o => o.zh).join('，') + '，都有“' + d.root + '”。' };
  }
  if (d.kind === 'deg') { const [a, b] = [d.options.find(o => o.zh.startsWith('有点儿')), d.options.find(o => o.zh.startsWith('非常'))];
    return { pairHtml: [a, b].map(o => `<button class="pcard" data-say="${esc(o.zh)}">${PIC(o.pic, '#fff')}<b class="zh">${esc(o.zh)}</b><small class="en">${esc(o.en || '')}</small></button>`).join(`<button class="parrow zh" data-say="${esc(a.zh + '，' + b.zh)}" aria-label="Hear both">→</button>`), pairSay: a.zh + '，' + b.zh }; }
  if (d.kind === 'opp') return {
    pairHtml: `<button class="pcard" data-say="${esc(word)}">${PIC(d.pic, '#fff')}<b class="zh">${esc(word)}</b><small class="en">${esc(d.en || '')}</small></button><button class="parrow zh" data-say="${esc(word + '，' + ans.zh)}" aria-label="Hear both">↔</button><button class="pcard" data-say="${esc(ans.zh)}">${PIC(ans.pic, '#fff')}<b class="zh">${esc(ans.zh)}</b><small class="en">${esc(ans.en || '')}</small></button>`,
    pairSay: word + '，' + ans.zh };
  const mwc = ans.zh.slice(1, -thing.length);
  return {
    pairHtml: `<button class="pcard wide" data-say="${esc(ans.zh)}">${PIC(d.pic, '#fff')}<b class="zh">一<span class="hl">${esc(mwc)}</span>${esc(thing)}</b><small class="en"><span class="pyt">${esc(ans.py || '')}</span> · ${esc(ans.en || '')}</small></button>`,
    pairSay: ans.zh };
}
function gameDepth() {
  const tok = ++NAV;
  // First a short example, so the child (and the parent) know what "opposite" and "measure word" mean
  app.innerHTML = topBar('比一比', 'home') + `<div class="stage"><div class="panel" style="text-align:center;max-width:720px;margin:auto">
      <div class="row" style="justify-content:center;gap:18px;align-items:center">
        <div style="width:150px">${PIC('demo_big', '#fff6e6')}<div class="zh" style="font-size:36px;font-weight:800">大</div></div>
        <div class="zh" style="font-size:44px;font-weight:800;color:var(--coral)">↔</div>
        <div style="width:150px">${PIC('demo_small', '#fff6e6')}<div class="zh" style="font-size:36px;font-weight:800">小</div></div></div>
      <p class="zh" style="font-size:24px;margin:10px 0 4px">“大”的反义词是“小”。</p>
      <p class="note">For the parent: two kinds of rounds. <b>Opposites</b>: the top card shows a word; tap the picture with the opposite meaning (big ↔ small). ${M.depth.some(d => d.kind === 'mw') ? '<b>Measure words</b>: tap each card to hear it, then pick the one that sounds right (一本书 = a book). ' : ''}${M.depth.some(d => d.kind === 'deg') ? '<b>How much</b>: 有点儿 = a little, 非常 = very; tap the picture that matches. ' : ''}${M.depth.some(d => d.kind === 'cmp') ? '<b>Comparing</b>: two cards; tap each to hear it, then pick the one that matches (高多了 = much taller, 一样高 = the same height; 戴帽子 but 穿衣服). ' : ''}${M.depth.some(d => d.kind === 'fam') ? '<b>Word families</b>: words that share a character (火车, 汽车, 自行车 all have 车); pick the one you hear, then see the family together. ' : ''}Tap any card to hear it.</p>
      <div class="row" style="justify-content:center"><button class="speak" id="say" aria-label="Listen">${ICON.speaker}</button><button class="btn nextbtn" id="go">开始 →${en('start')}</button></div></div></div>`;
  bindBack(renderHome);
  const demo = async () => { await Voice.say('大的反义词是小。'); };
  $('#say').addEventListener('click', demo); sleep(300).then(() => tok === NAV && demo());
  $('#go').addEventListener('click', () => {
    Voice.stop();
    const rounds = shuffle(M.depth).map(d => {
      const word = d.kind === 'opp' ? (d.q.zh.match(/“(.+?)”/) || [])[1] : null;
      const thing = d.kind === 'mw' ? d.q.zh.replace(/^一什么(.+?)？.*$/, '$1') : null;
      return { key: 'v:' + M.id + ':' + d.id, text: d.q.zh, py: d.q.py, promptPic: d.pic,
        display: d.kind === 'deg' || d.kind === 'cmp' ? d.show + '？' : d.kind === 'fam' ? d.root + ' + ？' : word ? word + ' ↔ ？' : '一 ？ ' + thing,
        hint: d.kind === 'cmp' ? `COMPARE · ${d.hintEn || ''}` : d.kind === 'fam' ? `WORD FAMILY · these words all share ${d.root} (${d.rootEn || ''}). Listen, then tap the picture you hear. Tap a card to hear it.` : d.kind === 'deg' ? `HOW MUCH? · 有点儿 = a little (used for unpleasant feelings), 非常 = very. Tap the picture that shows “${d.show}”. Tap a card to hear it.` : word ? `OPPOSITES · “${word}” means “${d.en || ''}”. Tap the picture that means the reverse. Tap a card to hear it.` : `MEASURE WORDS · Tap each card to hear “一…${thing}”. Which one sounds right?`,
        options: shuffle(d.options).map(o => ({ id: o.zh, pic: o.pic, big: o.pic ? null : (d.kind === 'mw' ? o.zh.slice(1, -thing.length) : o.zh), label: o.zh, lp: o.py, gloss: o.en, hear: o.zh, correct: o.zh === d.answer })),
        ...depthPair(d, word, thing) };
    });
    runQuiz({ title: '比一比', rounds, actName: 'depth', part: ['depth', 'depth'] });
  });
}
function gamesPicker() {
  NAV++; startActivity('games');
  const ids = partsOf(M, 'games'), nxt = nextOf(ids, p => partDone(M, 'games', p), p => partRedo(M, 'games', p));
  app.innerHTML = topBar('游戏', 'home') + `<div class="tiles games" style="grid-template-columns:repeat(2,minmax(0,1fr))">${GAMES.filter(g => ids.includes(g.id)).map((g, k) => `<button class="tile" data-id="${g.id}" style="${g.id === nxt ? 'outline:5px solid var(--sun);outline-offset:3px' : ''}">
    <span class="stepno">${k + 1}</span>${marks(partDone(M, 'games', g.id), partRedo(M, 'games', g.id))}${pic(g.pic)}<span class="zh">${g.zh}</span><small>${g.en}</small></button>`).join('')}</div>`;
  bindBack(renderHome);
  app.querySelectorAll('.tile').forEach(b => b.addEventListener('click', async () => { const g = GAMES.find(x => x.id === b.dataset.id); state.done['g_' + g.id] = Date.now(); Voice.say(g.zh); await sleep(300); g.run(); }));
}
const backToGames = () => { Voice.stop(); gamesPicker(); };

// Listen and do, no parent needed: hear the command, 3-2-1, do it, then Doudou shows it so the child can compare.
// Afterwards a short picture round checks understanding (the app knows the right answer).
// How Doudou moves when he shows an action: only the movement the instruction asks for
const ACT_MOVE = { jump: 'jump', jump2: 'jump', clap: 'clap', clap2: 'clap', clap3: 'clap', turn: 'spin', turn3: 'spin', run: 'run', fly: 'sway', swing: 'sway', cold: 'shiver' };
function gameAction() {
  const tok = ++NAV; let i = 0;
  const list = shuffle(M.actions.filter(a => a.lv <= kid.level)).slice(0, 5);
  const turn = async () => {
    if (tok !== NAV) return;
    if (i >= list.length) return check();
    const a = list[i];
    app.innerHTML = topBar('听指令', 'home') + `<div class="stage">${progressDots(i, list.length)}
      <div class="book"><div class="pic" id="apic"><div class="mystery anim">${PIC('buddy')}<span id="count">?</span></div></div><div class="text">
        <div class="zh" style="font-size:clamp(26px,3.6vw,38px)">听一听，做一做！</div><small class="en">Listen, do it, then check with Doudou</small>
        <div class="row" style="justify-content:flex-start"><button class="speak" id="say" aria-label="Listen again">${ICON.speaker}</button><button class="btn hidden" id="doneEarly">做好了！${en("I'm done")}</button></div>
        <div id="ans" class="hidden"><div class="zh" style="font-size:clamp(28px,4vw,42px);color:var(--bamboo)">${esc(a.zh)}</div>${pinyinLine(a.py)}<small class="en">${esc(a.en)}</small>
          <div class="zh" style="font-size:24px;margin-top:8px">和豆豆一样吗？ <small class="en" style="display:inline">same as Doudou?</small></div></div>
        <div class="row hidden" id="nextRow" style="justify-content:flex-start"><button class="btn ghost" id="again">↻ 再来一次${en('again')}</button><button class="btn nextbtn" id="nextT">下一个 →${en('next')}</button></div></div></div>
      <div class="row">${navButtons(i, list.length)}</div></div>`;
    bindBack(backToGames); bindPinyin(); bindNav(i, k => { i = Math.max(0, k); turn(); });
    const run = async () => {
      $('#nextRow').classList.add('hidden'); $('#ans').classList.add('hidden');
      $('#apic').innerHTML = `<div class="mystery anim">${PIC('buddy')}<span id="count">?</span></div>`;
      await Voice.say(a.zh); if (tok !== NAV) return;
      // 10 seconds to do it; "做好了" reveals Doudou early
      let early = false; const doneBtn = $('#doneEarly'); doneBtn.classList.remove('hidden'); doneBtn.onclick = () => { early = true; };
      for (let n = 10; n >= 1; n--) {
        if (tok !== NAV || !$('#count')) return; if (early) break;
        $('#count').textContent = n; Sfx.tone(n <= 3 ? 660 : 520, 0, 0.06);
        for (let t = 0; t < 10 && !early; t++) await sleep(100);
      }
      doneBtn.classList.add('hidden');
      if (tok !== NAV) return;
      $('#apic').innerHTML = `<div class="mv mv-${a.move || ACT_MOVE[a.id] || 'still'}" style="width:100%">${PIC(a.pic, '#fff6e6')}</div>`;
      $('#ans').classList.remove('hidden'); $('#nextRow').classList.remove('hidden'); $('#navNext') && $('#navNext').classList.add('hidden');
      Sfx.right(); Voice.say(a.zh);
    };
    $('#say').addEventListener('click', () => Voice.say(a.zh));
    $('#again').addEventListener('click', run);
    $('#nextT').addEventListener('click', () => { Voice.stop(); Recorder.cancel(); i++; turn(); });
    await sleep(400); if (tok === NAV) run();
  };
  const check = () => {
    const pool = M.actions.filter(a => a.lv <= kid.level);
    const rounds = shuffle(list).slice(0, 4).map(a => ({ key: 'a:' + a.id, text: a.zh, py: a.py,
      options: shuffle([a, ...shuffle(pool.filter(x => x.id !== a.id)).slice(0, 2)]).map(x => ({ id: x.id, pic: x.pic, label: x.zh, gloss: x.en, hear: x.zh, correct: x.id === a.id })) }));
    runQuiz({ title: '听指令 · 哪一个？', rounds, actName: 'game', onDone: gamesPicker, part: ['games', 'action'] });
  };
  turn();
}

// 2. Put in order: hear "先… 然后… 最后…" and tap the pictures in that order.
function gameOrder() {
  const tok = ++NAV; let round = 0, earned = 0; const ROUNDS = 3, n = kid.level >= 2 ? 4 : 3;
  const POOL = M.orderPool.filter(id => WORD[id]);
  const play = () => {
    if (tok !== NAV) return;
    if (round >= ROUNDS) { finishPart('games', 'order', earned / ROUNDS); showCheer(earned, gamesPicker); return; }
    const seq = shuffle(POOL).slice(0, n);
    const words = seq.map(id => WORD[id].zh);
    const sentence = words.map((w, k) => k === 0 ? '先' + w : (k === n - 1 && n >= 4 ? '最后' + w : '然后' + w)).join('，') + '。';
    let pos = 0, mistakes = 0;
    app.innerHTML = topBar('排一排', 'home') + `<div class="stage">${progressDots(round, ROUNDS)}
      <div class="prompt"><div class="buddy anim" id="buddy">${PIC('buddy')}</div><button class="speak" id="say" aria-label="Listen">${ICON.speaker}</button>
        <div><div class="zh">听一听，排一排！</div><small class="en">Listen, then tap the pictures in that order</small></div></div>
      <div class="slots">${seq.map((_, k) => `<div class="slot" data-k="${k}"><span>${k + 1}</span></div>`).join('')}</div>
      <div class="opts" style="--n:${n}">${shuffle(seq).map(id => `<button class="opt" data-id="${id}">${pic(WORD[id].pic, '#fff6e6')}</button>`).join('')}</div>
      <div class="row hidden" id="nextRow"><div class="zh" style="font-size:22px">${esc(sentence)}${trEn(seq.map((id, k) => (k === 0 ? 'first ' : k === n - 1 && n >= 4 ? 'last ' : 'then ') + WORD[id].en).join(', '))}</div><button class="btn nextbtn" id="nextT">下一个 →${en('next')}</button></div></div>`;
    bindBack(backToGames);
    const say = async () => { $('#say').classList.add('playing'); await Voice.say(sentence, kid.level >= 2 ? undefined : 0.75); $('#say') && $('#say').classList.remove('playing'); };
    $('#say').addEventListener('click', say);
    app.querySelectorAll('.opt').forEach(b => b.addEventListener('click', async () => {
      if (b.disabled) return;
      if (b.dataset.id === seq[pos]) {
        b.disabled = true; b.classList.add('placed');
        const slot = app.querySelector(`.slot[data-k="${pos}"]`); slot.innerHTML = pic(WORD[b.dataset.id].pic, '#fff6e6'); slot.classList.add('filled');
        Voice.say(WORD[b.dataset.id].zh); pos++;
        if (pos === n) {
          buddy('yay'); Sfx.right(); if (!mistakes) { earned++; addStars(1); }
          record('o:' + M.id, mistakes === 0, mistakes, 'game');  // the sequence, not the word 然后 (it was counted as a missed word)
          $('#nextRow').classList.remove('hidden');
        }
      } else { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 450); Sfx.soft(); buddy('hmm'); await Voice.say(pick(C.retry).zh); if (tok === NAV) say(); }
    }));
    $('#nextT').addEventListener('click', () => { Voice.stop(); round++; play(); });
    sleep(400).then(() => tok === NAV && say());
  };
  play();
}

// 3. Memory match: flip two cards; each card says its word. Child 1 matches picture to written word.
function gameMemory() {
  const tok = ++NAV; NAV;
  // v1.2 fix: the game ends when every pair on the table is found (Chapter 3 can only deal 5 distinct-looking pairs, not 6)
  const want = kid.level >= 2 ? 6 : 4;
  let ws = distinctPick(M.words.filter(w => w.lv === 1), want);
  // Dec 16: wider look-alike groups leave some chapters with fewer distinct first-level words; top up from the chapter's other words
  if (ws.length < want) {
    const clash = w => ws.some(x => x.id === w.id || (LOOKALIKE.find(G => G.includes(x.id)) || []).includes(w.id));
    ws = ws.concat(distinctPick(M.words.filter(w => !clash(w)), want - ws.length));
  }
  const pairs = ws.length;
  const cards = shuffle(ws.flatMap(w => [{ id: w.id, face: 'pic' }, { id: w.id, face: kid.lit >= 2 ? 'word' : 'pic' }]));
  let open = [], matched = 0, busy = false, flips = 0;
  app.innerHTML = topBar('翻一翻', 'home') + `<div class="stage"><div class="zh">翻一翻，找一样的！ <small class="en" style="display:inline">find the pairs</small></div>
    <div class="memory" style="--c:${cards.length > 8 ? 4 : 4}">${cards.map((c, k) => `<button class="mcard" data-k="${k}"><span class="back">${PIC('card_back')}</span><span class="front">${c.face === 'pic' ? PIC(WORD[c.id].pic, '#fff6e6') : `<span class="zh big">${esc(WORD[c.id].zh)}</span>`}</span></button>`).join('')}</div></div>`;
  bindBack(backToGames);
  app.querySelectorAll('.mcard').forEach(b => b.addEventListener('click', async () => {
    if (busy || b.classList.contains('up')) return;
    const c = cards[+b.dataset.k]; b.classList.add('up'); open.push(b); flips++; Voice.say(WORD[c.id].zh);
    if (open.length === 2) {
      busy = true; await sleep(900); if (tok !== NAV) return;
      const [x, y] = open.map(o => cards[+o.dataset.k]);
      if (x.id === y.id) { open.forEach(o => o.classList.add('done')); matched++; Sfx.right(); addStars(1); if (matched === pairs) { finishPart('games', 'memory', null); await sleep(500); if (tok === NAV) showCheer(Math.max(0, pairs * 2 - Math.floor(flips / 2)), gamesPicker); } }
      else { open.forEach(o => o.classList.remove('up')); Sfx.soft(); }
      open = []; busy = false;
    }
  }));
}

// 4. Catch the bubble: words drift past in bubbles; tap the one you hear.
function gameCatch() {
  const tok = ++NAV; let round = 0, earned = 0; const ROUNDS = 8, nB = kid.level >= 2 ? 5 : 4;
  // Speed: saved level 1-6 sets the starting speed; each first-try catch makes the next round ~8% faster.
  const lvl = state.levels.catch || 1;
  let dur = Math.max(5, 14 - (lvl - 1) * 1.6);
  const pool = M.words.filter(w => kid.level >= 2 || w.lv === 1);
  const play = () => {
    if (tok !== NAV) return;
    if (round >= ROUNDS) {
      if (earned >= 6) state.levels.catch = Math.min(6, lvl + 1); else if (earned <= 3) state.levels.catch = Math.max(1, lvl - 1); else state.levels.catch = lvl;
      finishPart('games', 'catch', earned / ROUNDS); showCheer(earned, gamesPicker); return;
    }
    const set = distinctPick(pool, nB), target = set[Math.floor(Math.random() * set.length)];
    let mistakes = 0;
    app.innerHTML = topBar('抓泡泡', 'home') + `<div class="stage">${progressDots(round, ROUNDS)}
      <div class="prompt"><div class="buddy anim" id="buddy">${PIC('buddy')}</div><button class="speak" id="say" aria-label="Listen">${ICON.speaker}</button><div class="zh">抓住它！<small class="en" style="display:block">catch the one you hear · speed ${'🚀'.repeat(Math.min(6, Math.max(1, Math.round((14 - dur) / 1.6) + 1)))}</small></div></div>
      <div class="pond">${set.map((w, k) => `<button class="bubble" data-id="${w.id}" style="--y:${8 + (k * 76 / nB)}%;--d:${(dur * (0.85 + Math.random() * 0.3)).toFixed(1)}s;--delay:${(-Math.random() * dur).toFixed(1)}s">${PIC(w.pic)}</button>`).join('')}</div></div>`;
    bindBack(backToGames);
    const say = async () => { $('#say').classList.add('playing'); await Voice.say(target.zh); $('#say') && $('#say').classList.remove('playing'); };
    $('#say').addEventListener('click', say);
    app.querySelectorAll('.bubble').forEach(b => b.addEventListener('click', async () => {
      if (b.disabled) return;
      if (b.dataset.id === target.id) {
        app.querySelectorAll('.bubble').forEach(x => { x.disabled = true; }); b.classList.add('pop'); buddy('yay'); Sfx.right();
        if (!mistakes) { earned++; addStars(1); dur = Math.max(4, dur * 0.92); } record('w:' + target.id, mistakes === 0, mistakes, 'game');
        await Voice.say(target.zh); await sleep(400); if (tok === NAV) { round++; play(); }
      } else { mistakes++; b.classList.add('wobble'); setTimeout(() => b.classList.remove('wobble'), 500); Sfx.soft(); buddy('hmm'); Voice.say(WORD[b.dataset.id].zh); await sleep(900); if (tok === NAV) say(); }
    }));
    sleep(500).then(() => tok === NAV && say());
  };
  play();
}

/* ---------- Movie time: vetted videos open outside the app, then a short chat ---------- */
function movieTime() {
  NAV++; startActivity('movie');
  app.innerHTML = topBar('看动画', 'home') + `<div class="stage"><p class="note">Videos open in YouTube or Prime Video, outside the app. Watch the first minute yourself first. Come back here afterwards to talk about it.</p>
    <div class="movies">${M.movies.map(v => `<div class="movie"><div class="zh"><b>${esc(v.title)}</b></div><small class="en">${esc(v.source)} · <b>${esc(v.cost)}</b></small>
      <p>${esc(v.why)}</p>${v.note ? `<p class="note">${esc(v.note)}</p>` : ''}
      <a class="btn" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">▶ 去看${en('watch (opens outside)')}</a></div>`).join('')}</div>
    <div class="row"><button class="btn nextbtn" id="watched">看完了！${en('we watched it — let\'s talk')}</button></div></div>`;
  bindBack(renderHome);
  $('#watched').addEventListener('click', () => afterWatch());
}
function afterWatch() {
  const tok = ++NAV; let i = 0, earned = 0; const qs = M.afterWatch;
  const turn = async () => {
    if (tok !== NAV) return;
    if (i >= qs.length) { showCheer(earned, renderHome); return; }
    const q = qs[i];
    app.innerHTML = topBar('看动画', 'home') + `<div class="stage">${progressDots(i, qs.length)}
      <div class="book">${pic('tile_movie', '#fff6e6')}<div class="text"><div class="zh" style="font-size:clamp(26px,3.6vw,38px)">${esc(q.zh)}</div>${pinyinLine(q.py)}<small class="en">${esc(q.en)}</small>
        <div class="row" style="justify-content:flex-start"><button class="speak" id="say" aria-label="Listen">${ICON.speaker}</button></div>
        <div class="note" style="margin-top:8px">Parent: did they answer in Chinese?</div>
        <div class="pchk"><button class="btn" data-q="1">✓ 说了${en('answered')}</button><button class="btn ghost" data-q="0">↻ 再听${en('not yet')}</button></div></div></div>
      <div class="row">${navButtons(i, qs.length)}</div></div>`;
    bindBack(renderHome); bindPinyin(); bindNav(i, k => { i = Math.max(0, k); turn(); });
    const say = async () => { $('#say').classList.add('playing'); await Voice.say(q.zh); $('#say') && $('#say').classList.remove('playing'); };
    $('#say').addEventListener('click', say);
    app.querySelectorAll('.pchk .btn').forEach(b => b.addEventListener('click', async () => {
      if (b.dataset.q === '1') { earned++; Sfx.right(); await Voice.say(pick(C.praise).zh); i++; turn(); } else say();
    }));
    await sleep(400); if (tok === NAV) say();
  };
  turn();
}

function readStory(story) {
  startActivity('story');
  let p = 0; const tok = ++NAV;
  const page = async () => {
    if (tok !== NAV) return;
    const pg = story.pages[p], tx = pageText(pg);
    app.innerHTML = topBar(esc(story.title.zh), 'home') + `<div class="stage">${progressDots(p + 1, story.pages.length)}
      <div class="book">${pic(pg.pic, pg.bg)}<div class="text"><div class="zh"><span id="sent">${phraseSpans(tx.zh)}</span></div>${pinyinLine(tx.py)}${trEn(tx.en)}
      <div class="row" style="justify-content:flex-start"><button class="speak" id="say" aria-label="Read again">${ICON.speaker}</button>
      ${p > 0 ? `<button class="btn ghost" id="navPrev">← 上一页${en('back')}</button>` : ''}<button class="btn" id="nextPg">${p < story.pages.length - 1 ? '下一页 →' + en('next page') : '问题 →' + en('questions')}</button></div></div></div></div>`;
    bindBack(() => { endActivity(); storyPicker(); }); bindPinyin();
    bindNav(p, k => { p = k; page(); });
    let rt = 0;
    const read = async slow => { const my = ++rt; Voice.stop(); $('#say').classList.add('playing'); await sayPhrases($('#sent'), tx.zh, () => tok === NAV && my === rt, slow); if (my === rt && $('#say')) $('#say').classList.remove('playing'); };
    $('#say').addEventListener('click', () => read());
    // tap one phrase to hear just that phrase, slowly
    app.querySelectorAll('#sent .ph').forEach(sp => sp.addEventListener('click', async () => { ++rt; Voice.stop(); $('#say').classList.remove('playing'); app.querySelectorAll('#sent .ph').forEach(x => x.classList.toggle('lit', x === sp)); await Voice.say(sp.textContent, readRate(true)); sp.classList.remove('lit'); }));
    $('#nextPg').addEventListener('click', () => { Voice.stop(); p++; if (p < story.pages.length) page(); else questions(); });
    await sleep(300); if (tok === NAV) read();
  };
  const questions = () => {
    const qs = story.questions.filter(q => q.lv <= kid.level);
    const rounds = qs.map((q, k) => ({ key: `s:${story.id}:${k}`, text: q.q.zh, py: q.q.py, en: q.q.en, showText: kid.lit >= 2,
      options: shuffle(q.options).map(id => ({ id, pic: (q.pics && q.pics[id]) || WORD[id].pic, label: WORD[id].zh, gloss: WORD[id].en, hear: WORD[id].zh, correct: id === q.answer })) }));
    runQuiz({ title: esc(story.title.zh), rounds, actName: 'story', part: ['story', story.id], onDone: storyPicker });
  };
  page();
}

/* 新故事 New story (Level 2+): a short text the child has never seen, made only of words already taught (gate 15).
   Child 1 reads each page aloud first; 🔊 and 拼音 are there if needed, and each page where help was used is noted,
   so the report can show how much was read alone. Child 2 listens (the page reads itself) and answers with pictures. */
function actNewStory() {
  const S = M.newStory; startActivity('newstory');
  const reader = kid.lit >= 2, tok = ++NAV, help = new Set(); let p = 0;
  const page = async () => {
    if (tok !== NAV) return;
    const pg = S.pages[p], last = p === S.pages.length - 1, tx = pageText(pg);
    app.innerHTML = topBar(esc(S.title.zh), 'home') + `<div class="stage">${progressDots(p + 1, S.pages.length)}
      ${p === 0 ? `<p class="note" style="text-align:center;margin:0 0 6px">${reader ? 'A story your child has never seen. Let them read each page aloud first. 🔊 and 拼音 are there if they need help; the app notes which pages needed help.' : 'A story your child has never seen. Listen to each page, then answer the questions.'}</p>` : ''}
      <div class="book">${pic(pg.pic, pg.bg)}<div class="text"><div class="zh"><span id="sent">${phraseSpans(tx.zh)}</span></div>${pinyinLine(tx.py, 'n:' + S.id + ':' + p)}${trEn(tx.en)}
      <div class="row" style="justify-content:flex-start"><button class="speak" id="say" aria-label="Listen">${ICON.speaker}</button>
      ${p > 0 ? `<button class="btn ghost" id="navPrev">← 上一页${en('back')}</button>` : ''}<button class="btn" id="nextPg">${reader ? (last ? '我读好了 · 问题 →' + en('I read it · questions') : '我读好了 →' + en('I read it')) : (last ? '问题 →' + en('questions') : '下一页 →' + en('next page'))}</button></div></div></div></div>`;
    bindBack(() => { endActivity(); renderHome(); });
    app.querySelectorAll('.pybtn').forEach(b => b.addEventListener('click', () => help.add(p)));
    bindPinyin(); bindNav(p, k => { p = k; page(); }); EN_HOOK = () => { if (reader) help.add(p); };  // reading the English counts as help
    if (reader && SHOW_EN) help.add(p);
    let rt = 0;
    const read = async () => { const my = ++rt; Voice.stop(); $('#say').classList.add('playing'); await sayPhrases($('#sent'), tx.zh, () => tok === NAV && my === rt); if (my === rt && $('#say')) $('#say').classList.remove('playing'); };
    $('#say').addEventListener('click', () => { if (reader) help.add(p); read(); });
    $('#nextPg').addEventListener('click', () => { Voice.stop(); p++; if (p < S.pages.length) page(); else questions(); });
    if (!reader) { await sleep(300); if (tok === NAV) read(); }
  };
  const questions = () => {
    state.reads = (state.reads || []).concat({ t: Date.now(), m: M.id, id: S.id, pages: S.pages.length, help: reader ? help.size : null }).slice(-30); save();
    const qs = S.questions.filter(q => q.lv <= kid.level);
    runQuiz({ title: esc(S.title.zh), actName: 'newstory', part: ['newstory', 'newstory'], onDone: renderHome,
      rounds: qs.map((q, k) => ({ key: `s:${S.id}:${k}`, text: q.q.zh, py: q.q.py, en: q.q.en, showText: reader,
        options: shuffle(q.options).map(id => ({ id, pic: (q.pics && q.pics[id]) || WORD[id].pic, label: WORD[id].zh, gloss: WORD[id].en, hear: WORD[id].zh, correct: id === q.answer })) })) });
  };
  page();
}

/* Writing: watch → trace → write with hints → write from memory */
const LADDER = ['看', '描', '写', '默写'];
const LADDER_EN = ['watched', 'traced', 'wrote with hints', 'wrote from memory'];
const LADDER_BTN = ['watch', 'trace', 'write', 'from memory'];
function writePicker() {
  NAV++;
  const ids = partsOf(M, 'write'), nxt = nextOf(ids, p => partDone(M, 'write', p), p => partRedo(M, 'write', p));
  app.innerHTML = topBar('写字', 'home') + `<div class="tiles writegrid" style="grid-template-columns:repeat(4,minmax(0,1fr))">${myChars().map(c => {
    const lvl = (state.chars[c.ch] || {}).lvl || 0;
    return `<button class="tile" data-ch="${esc(c.ch)}" style="${c.ch === nxt ? 'outline:5px solid var(--sun);outline-offset:3px' : ''}">${marks(partDone(M, 'write', c.ch), partRedo(M, 'write', c.ch))}${pic('h_' + c.ch)}<span class="zh">${esc(c.ch)} <small class="en" style="display:inline">${esc(c.en)}</small></span>
      <span style="display:flex;gap:2px">${[1, 2, 3, 4].map(n => n <= lvl ? STAR.replace('<svg', '<svg width="22" height="22"') : '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="none" stroke="#d8cbb5" stroke-width="1.5"/></svg>').join('')}</span></button>`; }).join('')}${kid.lit >= 2 && M.level >= 2 ? (() => { const all = wordWritePool(), ready = all.filter(wordReady);
    return `<button class="tile" id="wordsTile"><span class="zh" style="font-size:clamp(30px,4vw,44px)">词语</span><span class="zh">默写 <small class="en" style="display:inline">two-character words from memory</small></span><small class="en">${ready.length ? ready.length + ' words ready' : 'write the characters first'}</small></button>`; })() : ''}</div>`;
  bindBack(renderHome);
  app.querySelectorAll('.tile[data-ch]').forEach(b => b.addEventListener('click', () => writeChar(CHAR[b.dataset.ch])));
  const wt = $('#wordsTile'); if (wt) wt.addEventListener('click', () => writeWords());
}

/* 词语默写 Two-character words from memory (child 1, Level 2+; Elena, Dec 6). A word is ready when the child has
   already written both of its characters with hints (writing ladder step 3) in this or an earlier chapter. The child
   sees the picture and the English and hears the word, then writes both characters with no outline and no hints.
   Right = at most 2 stroke mistakes in the whole word and no 👀. An extra, not needed to finish the chapter. */
const wordWritePool = () => {
  if (!kid || kid.lit < 2) return [];
  const upto = LIVE.indexOf(M), mods = LIVE.slice(0, upto + 1), seen = new Map();
  const taught = new Set(mods.flatMap(m => m.chars.filter(writesChar).map(c => c.ch)));
  const add = (zh, py, en, pic, m) => { if ([...zh].length !== 2 || seen.has(zh) || ![...zh].every(ch => taught.has(ch) && CHARS[ch])) return; seen.set(zh, { zh, py, en, pic, m }); };
  mods.forEach(m => { (m.writeWords || []).forEach(w => add(w.zh, w.py, w.en, w.pic || null, m)); m.words.forEach(w => add(w.zh, w.py, w.en, w.pic, m)); m.chars.forEach(c => c.word && add(c.word.zh, c.word.py, c.word.en, null, m)); });
  return [...seen.values()];
};
const wordReady = w => [...w.zh].every(ch => ((state.chars[ch] || {}).lvl || 0) >= 3);
function writeWords() {
  startActivity('write');
  const ww = state.wwords || (state.wwords = {});
  const rank = w => (w.m === M || [...w.zh].some(ch => M.chars.some(c => c.ch === ch)) ? 0 : 1) + (ww[w.zh] ? ww[w.zh].ok / (ww[w.zh].tries || 1) : -0.5) + Math.random() * 0.4;
  const list = wordWritePool().filter(wordReady).sort((a, b) => rank(a) - rank(b)).slice(0, 4);
  let i = 0, earned = 0; const tok = ++NAV;
  if (!list.length) {
    app.innerHTML = topBar('词语默写', 'home') + `<div class="stage"><p class="note" style="text-align:center;font-size:18px">First write the characters of this chapter (up to step 3, ✍️ write with hints). Then their two-character words come here, to write from memory.</p><div class="row"><button class="btn" id="okB">← 写字${en('back to writing')}</button></div></div>`;
    bindBack(writePicker); $('#okB').addEventListener('click', writePicker); return;
  }
  const one = () => {
    if (tok !== NAV) return;
    if (i >= list.length) { endActivity(); save(); showCheer(earned, writePicker); return; }
    const w = list[i], chs = [...w.zh], rec = ww[w.zh] || (ww[w.zh] = { tries: 0, ok: 0, first: 0, last: 0 });
    let k = 0, mistakes = 0, peeked = false, attempts = 0; const writers = [];
    app.innerHTML = topBar('词语默写', 'home') + `<div class="stage">${progressDots(i, list.length)}
      <div class="wwprompt">${w.pic ? `<div class="ppic">${PIC(w.pic, '#fff6e6')}</div>` : ''}<div class="wwq"><b>${esc(w.en)}</b>${pinyinLine(w.py, 'ww:' + w.zh)}</div></div>
      <div class="wwrow">${chs.map((_, j) => `<div class="hz2" id="hz${j}"></div>`).join('')}</div>
      <div class="hint" id="hint" style="text-align:center">✍️ 写两个字 · write both characters from memory</div>
      <div class="row"><button class="speak" id="say" aria-label="Listen">${ICON.speaker}</button><button class="btn ghost" id="peek">👀 看一看${en('show me')}</button><button class="btn ghost" id="go">↻ 重来${en('start over')}</button><button class="btn nextbtn hidden" id="nextW">${i < list.length - 1 ? '下一个 →' + en('next') : '完成 ✓' + en('finish')}</button></div>
      <div class="row">${navButtons(i, list.length)}</div></div>`;
    bindBack(() => { endActivity(); writePicker(); }); bindPinyin(); bindNav(i, n => { i = n; one(); });
    const size = Math.round(Math.min($('#hz0').clientWidth || 260, window.innerHeight * 0.36));
    chs.forEach((ch, j) => { const box = $('#hz' + j); box.style.width = size + 'px';
      writers[j] = window.HanziWriter.create(box, ch, { width: size, height: size, padding: 16, showOutline: false, showCharacter: false,
        strokeColor: '#2b2622', radicalColor: '#2b2622', outlineColor: '#ddd0bb', drawingColor: '#e5533d', drawingWidth: Math.max(16, size / 14),
        highlightColor: '#4f86e8', strokeAnimationSpeed: 1.2, delayBetweenStrokes: 200, charDataLoader: (c2, ok) => ok(CHARS[c2]) }); });
    const sayIt = () => Voice.say(w.zh);
    $('#say').addEventListener('click', sayIt);
    const quiz = j => {
      if (tok !== NAV) return; k = j;
      app.querySelectorAll('.hz2').forEach((b, n) => b.classList.toggle('live', n === j));
      writers[j].quiz({ leniency: 1.25, showHintAfterMisses: false, highlightOnComplete: true,
        onCorrectStroke: () => Sfx.tone(700, 0, 0.08), onMistake: () => { mistakes++; Sfx.soft(); },
        onComplete: () => { if (j + 1 < chs.length) quiz(j + 1); else done(); } });
    };
    const start = () => { attempts++; mistakes = 0; writers.forEach(x => { try { x.cancelQuiz(); x.hideCharacter(); } catch { /* ignore */ } }); quiz(0); };
    const done = () => {
      app.querySelectorAll('.hz2').forEach(b => b.classList.remove('live'));
      const ok = mistakes <= 2 && !peeked, firstGo = ok && attempts === 1;
      rec.tries++; rec.last = Date.now(); if (ok) rec.ok++; if (firstGo) { rec.first++; earned++; addStars(1); }
      save();
      if (ok) { Sfx.right(); $('#hint').textContent = '✓ ' + pick(C.praise).zh + (firstGo ? '' : ' · ' + 'written'); praise(); }
      else { $('#hint').textContent = peeked ? '👀 You looked, so this one comes back next time' : 'Almost! Tap 👀 to see it, or ↻ to try again'; Voice.say(pick(C.retry).zh); }
      $('#nextW').classList.remove('hidden');
    };
    $('#go').addEventListener('click', () => { Voice.stop(); start(); });
    $('#peek').addEventListener('click', () => {
      peeked = true; writers.forEach(x => { try { x.cancelQuiz(); } catch { /* ignore */ } });
      const anim = j => { if (tok !== NAV || j >= chs.length) { setTimeout(() => { if (tok === NAV) { writers.forEach(x => x.hideCharacter()); peeked = true; start(); } }, 900); return; }
        writers[j].showCharacter(); writers[j].animateCharacter({ onComplete: () => anim(j + 1) }); };
      anim(0);
    });
    $('#nextW').addEventListener('click', () => { Voice.stop(); i++; one(); });
    setTimeout(sayIt, 300); start();
  };
  one();
}
function writeChar(c) {
  startActivity('write');
  const st = state.chars[c.ch] || (state.chars[c.ch] = { lvl: 0, recall: 0, hist: [] });
  const maxLvl = kid.lit >= 2 ? 4 : 3;
  let step = Math.min(st.lvl + 1, maxLvl), writer = null, earned = 0, watchRun = 0, finalTries = 0, guide = () => {}; const tok = ++NAV;
  const draw = () => {
    if (tok !== NAV) return;
    watchRun++; if (writer) { try { writer.cancelQuiz(); } catch { /* ignore */ } }
    app.innerHTML = topBar('写字', 'home') + `<div class="stage"><div class="ladder">${LADDER.slice(0, maxLvl).map((l, k) => `<button class="lstep ${k < step ? 'on' : ''} ${k === step - 1 ? 'cur' : ''}" data-step="${k + 1}" aria-label="${LADDER_EN[k]}">${l}${en(LADDER_BTN[k])}</button>`).join('')}</div>
      <div class="writewrap"><div class="origin" id="origin">${step === 4 ? `<div class="memq"><span>?</span><b>${esc(c.en)}</b></div>` : pic('h_' + c.ch)}<span class="tag">${c.real ? '真的 · real origin' : '记忆故事 · memory story'}</span></div>
      <div><div id="hz"></div><div class="hint" id="hint">${step === 1 ? '👀 看 · watch' : '✍️ 用手指写 · write with your finger'}</div>${c.parts && step < 4 ? `<div class="hint parts">部件 · ${esc(c.parts)}</div>` : ''}</div></div>
      <div class="row"><button class="speak" id="say" aria-label="Listen">${ICON.speaker}</button>${pinyinLine(c.py + ' · ' + c.word.zh + ' ' + c.word.py, 'c:' + c.ch)}
      ${step > 1 && step < 4 ? `<button class="btn ghost" id="watch">看${en('watch again')}</button>` : ''}<button class="btn ghost" id="go">↻ ${step === 1 ? '再看' + en('watch again') : '重来' + en('start over')}</button>
      ${step === 1 ? `<button class="btn nextbtn" id="myTurn">✍️ 我来写 →${en('my turn to write')}</button>` : ''}</div></div>`;
    bindBack(() => { endActivity(); writePicker(); }); bindPinyin();
    // previous / next character, always available
    const L = myChars(), idx = L.findIndex(x => x.ch === c.ch), nc = L[(idx + 1) % L.length], pc = L[(idx - 1 + L.length) % L.length];
    app.querySelector('.top .stars').insertAdjacentHTML('beforebegin', `<div class="charnav"><button class="btn ghost" id="prevC" aria-label="previous character">‹ ${esc(pc.ch)}${en('previous')}</button><button class="btn ghost" id="nextC" aria-label="next character">${esc(nc.ch)} ›${en('next character')}</button></div>`);
    $('#prevC').addEventListener('click', () => { Voice.stop(); endActivity(); writeChar(pc); });
    $('#nextC').addEventListener('click', () => { Voice.stop(); endActivity(); writeChar(nc); });
    const box = $('#hz'); const size = Math.round(box.clientWidth || 300);
    const memory = step === 4;
    writer = window.HanziWriter.create(box, c.ch, { width: size, height: size, padding: 18, showOutline: !memory && step <= 2, showCharacter: false,
      strokeColor: '#2b2622', radicalColor: '#2b2622', outlineColor: '#ddd0bb', drawingColor: '#e5533d', drawingWidth: Math.max(18, size / 14),
      highlightColor: '#4f86e8', strokeAnimationSpeed: 1, delayBetweenStrokes: 250, charDataLoader: (ch, ok) => ok(CHARS[ch]) });
    // Guide arrow: shows where the next stroke starts and which way it goes (trace step: full arrow; write step: start point only)
    box.insertAdjacentHTML('beforeend', `<svg class="guide" viewBox="0 0 ${size} ${size}"></svg>`);
    guide = i => {
      const g = box.querySelector('.guide'), med = (CHARS[c.ch] || {}).medians; if (!g) return;
      if (!med || i == null || i >= med.length || step === 1 || step === 4) { g.innerHTML = ''; return; }
      const k = (size - 36) / 1024, yo = 124 * k + 18, pt = ([x, y]) => [18 + x * k, size - yo - y * k];
      const pts = med[i].map(pt), [x0, y0] = pts[0], [xa, ya] = pts[pts.length - 2] || pts[0], [xb, yb] = pts[pts.length - 1];
      const ang = Math.atan2(yb - ya, xb - xa), L = size / 16;
      const head = `${xb},${yb} ${xb - L * Math.cos(ang - 0.5)},${yb - L * Math.sin(ang - 0.5)} ${xb - L * Math.cos(ang + 0.5)},${yb - L * Math.sin(ang + 0.5)}`;
      g.innerHTML = (step === 2 ? `<polyline points="${pts.map(p2 => p2.join(',')).join(' ')}" fill="none" stroke="#4f86e8" stroke-width="${size / 60}" stroke-dasharray="${size / 40} ${size / 50}" stroke-linecap="round" opacity=".85"/><polygon points="${head}" fill="#4f86e8"/>` : '')
        + `<circle cx="${x0}" cy="${y0}" r="${size / 22}" fill="#4f86e8"/><text x="${x0}" y="${y0 + size / 60}" text-anchor="middle" font-size="${size / 18}" font-weight="700" fill="#fff" font-family="Arial">${i + 1}</text>`;
    };
    const sayIt = () => Voice.say(`${c.ch}，${c.word.zh}`);
    $('#say').addEventListener('click', sayIt);
    if ($('#watch')) $('#watch').addEventListener('click', () => {
      const w = writer, run = ++watchRun; w.cancelQuiz(); w.showCharacter();
      w.animateCharacter({ onComplete: r => { if (!(r && r.canceled) && tok === NAV) setTimeout(() => { if (tok === NAV && w === writer && run === watchRun) start(); }, 600); } }); });
    $('#go').addEventListener('click', () => start());
    // the step pills are buttons: jump to any step
    app.querySelectorAll('.lstep').forEach(b => b.addEventListener('click', () => { Voice.stop(); const n = +b.dataset.step; if (n !== step) { step = n; draw(); } }));
    if ($('#myTurn')) $('#myTurn').addEventListener('click', () => {
      Voice.stop(); st.lvl = Math.max(st.lvl, 1); st.hist.push({ t: Date.now(), step: 1, m: 0 }); save(); step = 2; draw(); });
    if (memory) setTimeout(sayIt, 300); else sayIt();
    start(); // writing is live straight away: no button press needed
  };
  const start = () => {
    if (tok !== NAV || !writer) return;
    if (step === 1) {
      const run = ++watchRun, w = writer; let done = false;
      const stale = () => tok !== NAV || run !== watchRun || w !== writer || step !== 1;  // screen changed since this animation was queued
      const complete = () => { if (done || stale()) return; done = true; finishStep(0); };
      w.hideCharacter();
      setTimeout(() => {
        if (stale()) return;
        w.showCharacter(); w.animateCharacter({ onComplete: r => { if (!(r && r.canceled)) setTimeout(complete, 700); } });
        const n = ((CHARS[c.ch] || {}).strokes || [1, 2, 3]).length;
        setTimeout(complete, 2500 + n * 1300); // fallback if the animation never reports back
      }, 1200); return;
    }
    writer.cancelQuiz(); writer.hideCharacter();
    $('#hz').classList.add('live');
    guide(0);
    const lenient = step === 2 ? 1.6 : step === 3 ? 1.4 : 1.25;
    writer.quiz({ leniency: lenient, showHintAfterMisses: step === 2 ? 1 : step === 3 ? 2 : false, highlightOnComplete: true,
      onCorrectStroke: d => { Sfx.tone(700, 0, 0.08); guide(d.strokeNum + 1); },
      onMistake: () => Sfx.soft(),
      onComplete: s => { guide(null); finishStep(s.totalMistakes); } });
  };
  const finishStep = async mistakes => {
    const passed = step === 1 || (step === 2) || (step === 3 && mistakes <= 3) || (step === 4 && mistakes <= 1);
    st.hist.push({ t: Date.now(), step, m: mistakes });
    // The character counts as finished when the last step of the ladder is passed; needing more than one try there shows ↻
    if (step === maxLvl) { finalTries++; if (passed) finishPart('write', c.ch, finalTries === 1 ? 1 : 0); }
    if (st.hist.length > 40) st.hist = st.hist.slice(-40);
    if (passed) {
      if (step === 4) { st.recall++; st.lastRecall = Date.now(); }
      st.lvl = Math.max(st.lvl, step); earned++; addStars(1); Sfx.right();
      if (step > 1) record('c:' + c.ch, mistakes === 0, mistakes, 'write');  // watching alone doesn't earn the sticker
      $('#hz') && $('#hz').classList.remove('live');
      if ($('#hint')) $('#hint').textContent = '✓ ' + pick(C.praise).zh;
      ['#go', '#watch'].forEach(sel => $(sel) && $(sel).classList.add('hidden'));
      const row = app.querySelector('.stage > .row');
      if (row && !$('#nextW')) {
        const L2 = myChars(), nextChar = L2[(L2.findIndex(x => x.ch === c.ch) + 1) % L2.length];
        const last = step >= maxLvl;
        if (last) { Sfx.fanfare(); celebrate(); }
        row.insertAdjacentHTML('beforeend', `<button class="btn nextbtn" id="nextW">${last ? `下一个字 ${esc(nextChar.ch)} →` + en('next character') : '下一步 →' + en('next step')}</button>`);
        $('#nextW').addEventListener('click', () => { Voice.stop(); if (tok !== NAV) return; if (!last) { step++; draw(); } else { endActivity(); writeChar(nextChar); } }, { once: true });
      }
      praise();
    } else {
      save(); await Voice.say(pick(C.retry).zh); if (tok === NAV) draw();
    }
  };
  draw();
}

/* Speaking: scripted dialogues. Recording switches on automatically outside Claude.
   v1.1: tap to stop (or it stops by itself at the time limit), "speak now" only once the mic is really on,
   the Mandarin voice is stopped first so it isn't recorded, iPhone/iPad audio is switched back to the
   loudspeaker afterwards, a safe audio format is chosen, and problems are shown and logged instead of
   the button silently disappearing. Recordings stay in memory only, never saved or sent. */
const Recorder = {
  available: OWN_SITE && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && typeof MediaRecorder !== 'undefined',
  url: null, cur: null,
  session(type) { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* older Safari */ } },
  mime() {
    try { for (const t of ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm']) if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) return t; } catch { /* ignore */ }
    return '';
  },
  // Starts recording; resolves to { stop(), done } once the microphone is actually on
  async start(maxMs) {
    Voice.stop();
    this.session('play-and-record');
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    const type = this.mime();
    let rec;
    try { try { rec = type ? new MediaRecorder(stream, { mimeType: type }) : new MediaRecorder(stream); } catch { rec = new MediaRecorder(stream); } }
    catch (e) { stream.getTracks().forEach(t => t.stop()); throw e; }
    const chunks = [];
    rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    const started = new Promise(r => { rec.onstart = r; setTimeout(r, 1500); });
    const done = new Promise((resolve, reject) => {
      rec.onerror = e => reject(e.error || e);
      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        this.session('playback');  // back to the loudspeaker, so the Mandarin voice is loud again
        const blob = new Blob(chunks, { type: rec.mimeType || type || 'audio/mp4' });
        if (!blob.size) return reject(new Error('empty recording'));
        if (this.url) URL.revokeObjectURL(this.url);
        this.url = URL.createObjectURL(blob); resolve(this.url);
      };
    });
    rec.start();
    await started;
    const timer = setTimeout(() => stop(), maxMs);
    const stop = () => { clearTimeout(timer); try { if (rec.state !== 'inactive') rec.stop(); } catch { /* ignore */ } };
    this.cur = { stop };
    done.then(() => { this.cur = null; }, () => { this.cur = null; });
    return { stop, done };
  },
  cancel() { if (this.cur) this.cur.stop(); },
  play(url) {
    return new Promise(resolve => {
      try { const a = new Audio(url); a.onended = resolve; a.onerror = resolve; const p = a.play(); if (p && p.catch) p.catch(resolve); setTimeout(resolve, 20000); }
      catch { resolve(); }
    });
  },
  problem(e) {
    const n = (e && e.name) || '';
    Diag.add('recording: ' + (n || '') + ' ' + ((e && e.message) || e));
    if (n === 'NotAllowedError' || n === 'SecurityError') return 'The microphone is blocked. On the iPad: Settings → Apps → Safari → Microphone → Ask or Allow. Then close and reopen the app.';
    if (n === 'NotFoundError') return 'No microphone was found on this device.';
    return 'The recording didn\'t work this time. Tap 录音 to try again.';
  }
};
function actSpeak() {
  startActivity('speak');
  const lines = M.dialogues.filter(d => d.lv <= kid.level);
  const echoes = kid.level < 2 ? shuffle(M.words.filter(w => w.lv === 1)).slice(0, 3) : [];
  const turns = [...lines.map(d => ({ type: 'dlg', d })), ...echoes.map(w => ({ type: 'echo', w }))];
  // Retell (research gate 3): the child tells the story from its pictures; the parent checks against the model sentence
  const rs = M.retell && M.stories.find(x => x.id === M.retell.story);
  if (rs) {
    const G = M.retell.groups || rs.pages.map((_, n) => [n]);  // Level 2: each picture covers two pages, so the child links the events
    G.forEach((g, n) => { const ps = g.map(k => rs.pages[k]);
      const tx = ps.map(pageText);
      turns.push({ type: 'retell', n, of: G.length, st: rs, p: { zh: tx.map(x => x.zh).join(''), py: tx.map(x => x.py).join(' '), en: tx.map(x => x.en).join(' '), pic: ps[ps.length - 1].pic } }); });
  }
  let i = 0, earned = 0; const tok = ++NAV; const saidSet = new Set();
  const turn = async () => {
    if (tok !== NAV) return;
    if (i >= turns.length) { if (saidSet.size >= turns.length) finishPart('speak', 'speak', null); showCheer(earned); return; }
    const t = turns[i];
    const q = t.type === 'retell' ? M.retell.prompt : t.type === 'dlg' ? t.d.q : { zh: t.w.zh, py: t.w.py };
    const a = t.type === 'retell' ? { zh: t.p.zh, py: t.p.py } : t.type === 'dlg' ? (kid.id === 'kid2' && t.d.aYounger ? t.d.aYounger : t.d.a) : { zh: t.w.zh, py: t.w.py };
    const picKey = t.type === 'retell' ? t.p.pic : t.type === 'dlg' ? t.d.pic : t.w.pic;
    const sid = t.type === 'retell' ? 'rt-' + t.st.id + '-' + t.n : t.d ? t.d.id : t.w.id;
    const rec = Recorder.available, micLabel = label => `${ICON.mic.replace('<svg', '<svg width="26" height="26" style="vertical-align:middle"')} ${label}`;
    // v1.2 Speak, one clear flow: ① the question plays (🔊 hears it again) ② the child records ③ the model answer plays
    // ④ the parent taps said it all / said some / not yet; "listen again" and "listen to me" sit side by side
    app.innerHTML = topBar('说一说', 'home') + `<div class="stage">${progressDots(i, turns.length)}
      <div class="book">${pic(picKey, '#fff6e6')}<div class="text">
        <div class="zh" style="font-size:${t.type === 'retell' && t.of < t.st.pages.length ? 'clamp(20px,2.6vw,28px)' : 'clamp(26px,3.6vw,38px)'}">${t.type === 'retell' ? `<small class="en" style="display:block;font-size:15px">Tell the story · picture ${t.n + 1} of ${t.of} (${esc(t.st.title.en)})</small><small class="en" style="display:block;font-size:13px;margin-bottom:4px">Your child says in Mandarin what happens in this picture.</small>` : ''}${t.type === 'echo' ? '跟我说：' : ''}${esc(q.zh)}</div>${pinyinLine(q.py, 'd:' + sid)}${t.type !== 'retell' && (q.en || (t.w && t.w.en)) ? `<small class="en" style="display:block;margin-top:2px">${esc(q.en || t.w.en)}</small>` : ''}
        <div class="row" id="askRow" style="justify-content:flex-start"><button class="speak" id="say" aria-label="Hear the question again">${ICON.speaker}</button>
          ${rec ? `<button class="btn coral" id="rec">${micLabel('录音')}${en('record')}</button>` : ''}
          <button class="btn ${rec ? 'hidden' : ''}" id="said">我说好了！${en('I said it')}</button></div>
        <div id="mine"></div>
        <div id="model" class="hidden"><div class="zh" style="font-size:${a.zh.length > 40 ? 'clamp(18px,2.3vw,24px)' : 'clamp(24px,3.2vw,34px)'};color:var(--bamboo)">${esc(a.zh)}</div>${pinyinLine(a.py)}${a.en || (t.p && t.p.en) || (t.w && t.w.en) ? `<small class="en" style="display:block;margin-top:2px${a.zh.length > 40 ? ';font-size:13px;line-height:1.3' : ''}">${esc(a.en || (t.p && t.p.en) || t.w.en)}</small>` : ''}
          <div class="row listen2"><button class="btn ghost" id="again">再听一次${en('listen again')}</button><button class="btn ghost hidden" id="playMine">▶ 听我自己${en('listen to me')}</button></div>
          <div class="note" style="margin-top:8px">Parent: how much did your child say out loud? (No need to judge the Mandarin: only how much they said.)</div>
          <div class="pchk"><button class="btn said-all" data-q="1">✓ 都说了${en('said it all')}</button><button class="btn said-some" data-q="0.5">≈ 说了一些${en('said some')}</button><button class="btn said-not" data-q="0">✗ 还没说${en('not yet')}</button></div>
          <div class="row hidden" id="nextRow" style="justify-content:flex-start"><button class="btn nextbtn" id="nextT">下一个 →${en('next')}</button></div></div></div></div>
      <div class="row">${navButtons(i, turns.length)}</div></div>`;
    bindBack(() => { Recorder.cancel(); endActivity(); renderHome(); }); bindPinyin();
    bindNav(i, k => { Recorder.cancel(); i = k; turn(); });
    let myUrl = null;
    const ask = async () => { if (Recorder.cur) return; /* never cut a recording short */ const s = $('#say'); if (!s) return; s.classList.add('playing'); await Voice.say(q.zh); $('#say') && $('#say').classList.remove('playing'); };
    $('#say').addEventListener('click', ask);
    // ③ show and play the model answer
    const showModel = async () => {
      if (tok !== NAV || !$('#model')) return;
      $('#askRow').classList.add('hidden'); $('#model').classList.remove('hidden'); bindPinyin($('#model')); $('#navNext') && $('#navNext').classList.add('hidden');
      if (myUrl) $('#playMine').classList.remove('hidden');
      const b = $('#again'); b.classList.add('playing'); await Voice.say(a.zh); $('#again') && $('#again').classList.remove('playing');
    };
    $('#said').addEventListener('click', () => { Recorder.cancel(); Sfx.right(); showModel(); });
    $('#again').addEventListener('click', async () => { Recorder.cancel(); const b = $('#again'); b.classList.add('playing'); await Voice.say(a.zh); $('#again') && $('#again').classList.remove('playing'); });
    $('#playMine').addEventListener('click', async () => { if (!myUrl) return; Voice.stop(); const b = $('#playMine'); b.classList.add('playing'); await Recorder.play(myUrl); $('#playMine') && $('#playMine').classList.remove('playing'); });
    if (rec) {
      // Up to 6 s for a word, 10 s for a dialogue answer, 20 s for retelling a picture; tap 停 to stop sooner
      const maxMs = t.type === 'echo' ? 6000 : t.type === 'retell' ? (t.of < t.st.pages.length ? 30000 : 20000) : 10000;
      let live = null;
      $('#rec').addEventListener('click', async () => {
        const btn = $('#rec'), mine = $('#mine'); if (!btn) return;
        if (live) { live.stop(); return; }                       // second tap = stop
        mine.innerHTML = '';
        btn.disabled = true; btn.innerHTML = '…';
        try {
          live = await Recorder.start(maxMs);
          if (!btn.isConnected) { live.stop(); live = null; return; }
          btn.disabled = false; btn.classList.add('recording');
          btn.innerHTML = `<span class="recdot"></span> 停 ${en('stop')}`;
          mine.innerHTML = `<div class="note" style="margin-top:8px"><b>Speak now!</b> Tap 停 when finished.</div>`;
          myUrl = await live.done; live = null;
          if (!btn.isConnected) return;
          mine.innerHTML = ''; Sfx.right();
          await sleep(250); showModel();                          // recording done → hear the model answer
        } catch (e) {
          live = null; Recorder.session('playback');
          if (!btn.isConnected) return;
          btn.disabled = false; btn.classList.remove('recording'); btn.innerHTML = micLabel('录音') + en('record');
          mine.innerHTML = `<div class="note" style="margin-top:8px">${esc(Recorder.problem(e))}</div>`;
          $('#said') && $('#said').classList.remove('hidden');   // the child can still go on without a recording
        }
      });
    }
    $('#nextT').addEventListener('click', () => { Voice.stop(); i++; turn(); });
    app.querySelectorAll('.pchk .btn').forEach(b => b.addEventListener('click', () => {
      const v = +b.dataset.q;
      app.querySelectorAll('.pchk .btn').forEach(x => { x.classList.toggle('picked', x === b); x.classList.toggle('dim', x !== b); });
      if (!saidSet.has(i)) {  // first check only; revisits don't count twice
        saidSet.add(i);
        record('d:' + sid, v === 1, v === 0.5 ? 1 : 2, 'speak', undefined, v);
        if (v > 0) { earned++; addStars(1); }
      }
      if (v === 1) Sfx.right(); else Voice.say(a.zh);  // not yet / some: hear the model once more
      $('#nextRow').classList.remove('hidden');
    }));
    await sleep(300); if (tok === NAV) ask();
  };
  turn();
}

/* Review: whatever FSRS says is due, mixed formats */
function actReview() {
  let keys = shuffle(dueKeys());
  if (keys.length < 6) {
    const extra = Object.entries(state.items).filter(([k]) => /^[wct]:/.test(k) && !keys.includes(k)).sort((a, b) => (a[1].last || 0) - (b[1].last || 0)).map(([k]) => k);
    keys = keys.concat(extra);
  }
  if (keys.length < 6) keys = keys.concat(shuffle(M.words.filter(w => w.lv <= kid.level)).map(w => 'w:' + w.id).filter(k => !keys.includes(k)));
  runQuiz({ title: '复习', rounds: reviewRounds(keys.slice(0, 8)), actName: 'review' });
}
// Items this child gets wrong more often than right (seen at least twice, under 60% right first time), any chapter
function weakKeys() {
  return Object.entries(state.items).filter(([k, it]) => /^[wct]:/.test(k) && modOf[k] && it.seen >= 2 && it.ok / it.seen < 0.6)
    .sort((a, b) => (modOf[a[0]] === M ? 0 : 1) - (modOf[b[0]] === M ? 0 : 1) || a[1].ok / a[1].seen - b[1].ok / b[1].seen).map(([k]) => k);
}
/* 加油 Practice for you: only this child's hard items, from every chapter */
function actPractice() {
  const keys = weakKeys().slice(0, 8);
  if (!keys.length) {
    app.innerHTML = topBar('加油', 'home') + `<div class="panel" style="text-align:center;padding:30px">${pic('buddy_yay')}<h2 class="zh">太棒了！没有难的词。</h2><p>${en('Nothing hard to practise yet. Words you find tricky will show up here.')}</p>
      <button class="btn" id="goHome">好 ${en('OK')}</button></div>`;
    bindBack(renderHome); $('#goHome').addEventListener('click', renderHome); Voice.say('太棒了！'); return;
  }
  runQuiz({ title: '加油', rounds: reviewRounds(shuffle(keys)), actName: 'practice' });
}
function reviewRounds(keys) {
  return keys.map(k => {
    const [type, id] = [k[0], k.slice(2)], m = modOf[k] || M;
    if (type === 'w' && WORD[id]) {
      const w = WORD[id]; const pool = m.words.filter(x => x.id !== id);
      return { key: k, text: w.zh, py: w.py, options: shuffle([w, ...distinctPick(pool, kid.level >= 2 ? 3 : 2, w)]).map(x => ({ id: x.id, pic: x.pic, label: x.zh, gloss: x.en, hear: x.zh, es: x.es, correct: x.id === id })) };
    }
    if (type === 'c' && CHAR[id]) {
      const pool = m.chars.filter(x => x.ch !== id);
      return { key: k, text: `${id}，${CHAR[id].word.zh}`, py: CHAR[id].py, options: shuffle([CHAR[id], ...shuffle(pool).slice(0, 2)]).map(x => ({ id: x.ch, big: x.ch, label: x.py, gloss: x.en, hear: x.ch, es: x.es, correct: x.ch === id })) };
    }
    if (type === 't' && TONE[id]) {
      const pair = LIVE.flatMap(x => x.tonePairs).find(p => p.a.py === id || p.b.py === id);
      if (!pair) return null;
      return { key: k, text: TONE[id].zh, py: id, options: shuffle([pair.a, pair.b]).map(o => ({ id: o.py, pic: o.pic, tone: o.tone, label: o.zh, lp: o.py, gloss: o.en, hear: o.zh, es: TONE_ES[o.zh], correct: o.py === id })) };
    }
    return null;
  }).filter(Boolean);
}

/* ---------- Parent area ---------- */
function holdToOpen(btn, fn) {
  let timer = null;
  const start = e => { e.preventDefault(); btn.classList.add('holding'); timer = setTimeout(() => { btn.classList.remove('holding'); fn(); }, 1500); };
  const cancel = () => { clearTimeout(timer); btn.classList.remove('holding'); };
  btn.addEventListener('pointerdown', start); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, cancel));
  btn.addEventListener('keydown', e => { if (e.key === 'Enter') fn(); });
}
function diagText() {
  const ua = navigator.userAgent.replace(/\s+/g, ' ');
  return [`App: ${LIVE.length} chapters · ${new Date().toISOString().slice(0, 16)}`, `Device: ${ua}`,
    `Voice: ${Voice.voice ? Voice.voice.name + ' (' + Voice.voice.lang + ')' : 'none found'} · speech: ${'speechSynthesis' in window ? 'yes' : 'no'}`,
    `Chinese voices this browser offers: ${Voice.all.map(v => v.name).join(', ') || 'none'}`,
    `Saving: ${Store.mode}${Store.why ? ' (' + Store.why + ')' : ''} · sync: ${Sync.on ? Sync.status || 'on' : 'off'} · version ${APP_VERSION} · touch: ${navigator.maxTouchPoints || 0}`, 'Log:', ...(Diag.log.length ? Diag.log : ['(no problems recorded)'])].join('\n');
}
async function renderParent(childId, view = 'report') {
  const again = cid => renderParent(cid, view);
  adultBtns(false); NAV++; Voice.stop();
  const AW = LIVE.flatMap(m => m.words), AC = LIVE.flatMap(m => m.chars).filter(c => !c.read), AD = LIVE.flatMap(m => m.dialogues), chN = k => LIVE.indexOf(modOf[k]) + 1;
  const id = childId || (kid && kid.id) || 'kid1';
  const s = Object.assign(freshState(id), (await Store.load('academy-' + id)) || {});
  const hadV2 = s.settings && s.settings.rateV2;
  s.settings = Object.assign(freshState(id).settings, s.settings || {});
  if (!hadV2 && s.settings.rate === 0.9) s.settings.rate = 0.8;  // same v1.2 slower default as openKid
  if (!s.settings.chaptersChosen) s.settings.chapters = 'open';
  const week = [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - k); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; });
  const mins = Math.round(week.reduce((a, d) => a + (s.days[d] || 0), 0) / 60);
  const activeDays = week.filter(d => (s.days[d] || 0) > 60).length;
  const statusOf = it => { if (!it || !it.seen) return 'new'; const acc = it.ok / it.seen; if (it.card && it.card.state === 2 && it.card.stability >= 3 && acc >= 0.7) return 'known'; if (it.seen >= 3 && acc < 0.6) return 'needs practice'; return 'practising'; };
  const wordRows = AW.map(w => { const it = s.items['w:' + w.id]; return { w, it, st: statusOf(it) }; });
  const counts = { known: 0, practising: 0, 'needs practice': 0, new: 0 }; wordRows.forEach(r => counts[r.st]++);
  const misses = {}; s.log.filter(l => !l.r).forEach(l => { misses[l.k] = (misses[l.k] || 0) + 1; });
  const confusions = {}; s.log.filter(l => l.x).forEach(l => { const key = l.k + '>' + l.x; confusions[key] = (confusions[key] || 0) + 1; });
  const label = k => { const [t, id] = [k[0], k.slice(2)]; if (t === 'w' && WORD[id]) return `${WORD[id].zh} (${WORD[id].en})`; if (t === 'c' && CHAR[id]) return `${id} (${CHAR[id].en})`; if (t === 't' && TONE[id]) return `${TONE[id].zh} ${id}`; if (t === 's') return 'story question ' + k.slice(2); return null; };
  const topMiss = Object.entries(misses).map(([k, n]) => [label(k), n]).filter(([l]) => l).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const topConf = Object.entries(confusions).map(([k, n]) => { const [a, b] = k.split('>'); const lb = WORD[b] ? WORD[b].zh : (TONE[b] ? b : b); return [label(a), lb, n]; }).filter(r => r[0]).sort((a, b) => b[2] - a[2]).slice(0, 5);
  // ---- Report card: skills graded on first-try accuracy (and writing on recall from memory)
  const SK = [
    { id: 'w', name: 'Listening & vocabulary', what: 'hears a word or sentence and picks the right picture' },
    { id: 't', name: 'Tones', what: 'tells tones apart by ear (not her/his own pronunciation)' },
    { id: 's', name: 'Story understanding', what: 'answers questions about the stories' },
    { id: 'd', name: 'Speaking (effort)', what: 'how much the child says out loud, from your check (effort, not accuracy)' },
    { id: 'c', name: 'Characters', what: 'recognises characters and writes them' },
    { id: 'v', name: 'Word depth', what: 'opposites, measure words and how-much words (比一比 game)' }
  ];
  const now = Date.now(), WEEK = 7 * 864e5;
  const gradeOf = (acc, n) => n < 4 ? ['Not enough practice yet', 'g-none'] : acc >= 0.85 ? ['Strong', 'g-strong'] : acc >= 0.65 ? ['Good', 'g-good'] : acc >= 0.45 ? ['Developing', 'g-dev'] : ['Needs work', 'g-weak'];
  const skills = SK.map(k => {
    const L = s.log.filter(l => l.k && (l.k[0] === k.id || (k.id === 'w' && l.k[0] === 'a')) && !(k.id === 'd' && l.r === undefined));
    const acc = L.length ? L.reduce((a, l) => a + (l.r || 0), 0) / L.length : 0;
    const recent = L.filter(l => now - l.t < WEEK), older = L.filter(l => now - l.t >= WEEK);
    const ra = recent.length ? recent.reduce((a, l) => a + (l.r || 0), 0) / recent.length : null, oa = older.length ? older.reduce((a, l) => a + (l.r || 0), 0) / older.length : null;
    const trend = ra !== null && oa !== null && recent.length >= 3 && older.length >= 3 ? (ra - oa > 0.08 ? '↑ improving' : oa - ra > 0.08 ? '↓ slipping' : '→ steady') : '';
    let extra = '';
    if (k.id === 'c') { const mem = AC.filter(c => (s.chars[c.ch] || {}).recall > 0).length, started = AC.filter(c => (s.chars[c.ch] || {}).lvl).length; extra = `Writes ${mem} of ${M.chars.length} characters from memory (${started} started).`; }
    const g = k.id === 'd' ? (L.length < 4 ? ['Not enough practice yet', 'g-none'] : acc >= 0.85 ? ['Says it fully', 'g-strong'] : acc >= 0.6 ? ['Says most of it', 'g-good'] : acc >= 0.3 ? ['Says some', 'g-dev'] : ['Not trying yet', 'g-weak']) : gradeOf(acc, L.length);
    return { ...k, n: L.length, acc, trend, extra, g };
  });
  const itemLabel = k => label(k) || (k[0] === 'd' ? 'speaking: ' + (AD.find(d => d.id === k.slice(2)) || WORD[k.slice(2)] || {}).zh : null);
  const graded = Object.entries(s.items).filter(([k, it]) => it.seen >= 2 && /^[wtcsd]:/.test(k)).map(([k, it]) => ({ k, l: itemLabel(k), acc: it.ok / it.seen, n: it.seen })).filter(x => x.l);
  const strong = graded.filter(x => x.acc >= 0.85).sort((a, b) => b.acc - a.acc || b.n - a.n).slice(0, 6);
  const weak = graded.filter(x => x.acc < 0.6).sort((a, b) => a.acc - b.acc || b.n - a.n).slice(0, 6);
  const dayBars = [...week].reverse().map(d => ({ d, m: Math.round((s.days[d] || 0) / 60) }));
  const maxM = Math.max(10, ...dayBars.map(x => x.m));
  const tips = [];
  const weakSkill = skills.filter(k => k.n >= 4).sort((a, b) => a.acc - b.acc)[0];
  if (weakSkill && weakSkill.acc < 0.65) tips.push(`Weakest area right now: ${weakSkill.name} (${Math.round(weakSkill.acc * 100)}% right first time). Do that activity first in the next sessions.`);
  if (!skills.find(k => k.id === 'd').n) tips.push('No speaking checked yet. In 说一说, after the child answers, tap ✓ / ≈ / ✗ so the report can show speaking.');
  if (activeDays < 4) tips.push('Aim for short sessions on at least 5 days a week; frequency matters more than length.');
  if (counts['needs practice']) tips.push(`${counts['needs practice']} words need practice. The app is already reviewing them more often.`);
  const toneMiss = Object.entries(misses).filter(([k]) => k.startsWith('t:')).reduce((a, [, n]) => a + n, 0);
  if (toneMiss >= 3) tips.push('Tones are a recurring difficulty. If a Mandarin speaker is available, ask them to listen to these words: ' + Object.keys(misses).filter(k => k.startsWith('t:')).map(k => k.slice(2)).join(', ') + '.');
  const readyMem = AC.filter(c => (s.chars[c.ch] || {}).lvl === 3).map(c => c.ch);
  if (readyMem.length && id === 'kid1') tips.push(`Ready to try writing from memory: ${readyMem.join(' ')}.`);
  if (!tips.length) tips.push('Not enough practice data yet. Recommendations appear after a few sessions.');
  const seg = (name, val, opts) => `<span class="seg" data-set="${name}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(s.settings[name]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</span>`;
  const reportHtml = `    <div class="panel"><div class="kpis"><div><b>${mins}</b><span>minutes, last 7 days</span></div><div><b>${activeDays}/7</b><span>active days</span></div>
      <div><b>${counts.known}</b><span>words known (of ${AW.length})</span></div><div><b>${AC.filter(c => (s.chars[c.ch] || {}).recall > 0).length}</b><span>characters written from memory</span></div></div>
      <p class="note">"Known" means answered correctly over spaced reviews, not just once. Listening level now: ${s.levels.listen} of 3. Pronunciation and tones are <b>not</b> scored automatically: the app cannot judge a child's speech reliably yet.</p></div>
    <h2>Report card</h2><div class="panel"><div class="skills">${skills.map(k => `<div class="skill"><b>${k.name}</b><span class="grade ${k.g[1]}">${k.g[0]}</span>
        ${k.n >= 4 ? `<div class="meter"><i style="width:${Math.round(k.acc * 100)}%"></i></div><span>${Math.round(k.acc * 100)}% right first time · ${k.n} answers ${k.trend ? '· ' + k.trend : ''}</span>` : `<span class="note">${k.n} answers so far</span>`}
        ${k.extra ? `<span>${k.extra}</span>` : ''}<span class="note">${k.what}</span></div>`).join('')}</div>
      <p class="note" style="margin-top:10px">Grades use the <b>first</b> answer only, so tapping until it's right doesn't raise them. Strong ≥ 85% · Good 65–84% · Developing 45–64% · Needs work &lt; 45%. Spoken tones are not graded: the app can't judge them reliably.</p></div>
    <h2>New stories (text your child has never seen)</h2><div class="panel">${(s.reads || []).length ? `<table><tr><th>Date</th><th>Chapter</th><th>Reading</th><th>Questions right first time</th></tr>${(s.reads || []).slice(-6).reverse().map(r => { const pr = (s.parts || {})[r.m + ':newstory:newstory']; return `<tr><td>${new Date(r.t).toLocaleDateString()}</td><td>${LIVE.findIndex(m => m.id === r.m) + 1}</td><td>${r.help == null ? 'listened' : `read ${r.pages - r.help} of ${r.pages} pages alone`}</td><td>${pr && pr.s != null ? Math.round(pr.s * 100) + '%' : '—'}</td></tr>`; }).join('')}</table>` : '<p class="note">Not done yet. The last exercise of each Level 2 chapter is a short story your child has never seen.</p>'}
      <p class="note">This is the in-app check on new material: the story uses only words already taught, in new sentences. "Read alone" = no 🔊 and no 拼音 on that page.</p></div>
    <h2>Strong points and weak points</h2><div class="panel" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px">
      <div><b>💪 Strong</b>${strong.length ? `<ul>${strong.map(x => `<li><span class="zh">${esc(x.l)}</span> · ${Math.round(x.acc * 100)}% of ${x.n}</li>`).join('')}</ul>` : '<p class="note">Appears after a few sessions (needs 2+ tries per item).</p>'}</div>
      <div><b>🎯 Needs practice</b>${weak.length ? `<ul>${weak.map(x => `<li><span class="zh">${esc(x.l)}</span> · ${Math.round(x.acc * 100)}% of ${x.n}</li>`).join('')}</ul>` : '<p class="note">Nothing weak yet, or not enough data.</p>'}</div></div>
    <h2>Practice time, last 7 days</h2><div class="panel"><div class="days">${dayBars.map(x => `<div><span>${x.m}′</span><i style="height:${Math.round(60 * x.m / maxM)}px"></i><span>${new Date(x.d + 'T12:00').toLocaleDateString('en', { weekday: 'short' })}</span></div>`).join('')}</div></div>
    <h2>What to do next</h2><div class="panel"><ul>${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <h2>Recurring difficulties</h2><div class="panel">${topMiss.length ? `<table><tr><th>Item</th><th>Misses</th></tr>${topMiss.map(([l, n]) => `<tr><td class="zh">${esc(l)}</td><td>${n}</td></tr>`).join('')}</table>` : '<p class="note">None yet.</p>'}
      ${topConf.length ? `<p class="note" style="margin-top:10px">Most common mix-ups (heard → chose):</p><table>${topConf.map(([a, b, n]) => `<tr><td class="zh">${esc(a)}</td><td class="zh">→ ${esc(b)}</td><td>${n}×</td></tr>`).join('')}</table>` : ''}</div>
    <h2>Words</h2><div class="panel scroll"><table class="stack"><thead><tr><th>Ch.</th><th>Word</th><th>Pinyin</th><th>Meaning</th><th>Tries</th><th>Right first time</th><th>Status</th><th>Next review</th></tr></thead><tbody>
      ${wordRows.map(({ w, it, st }) => `<tr><td>${chN('w:' + w.id)}</td><td class="zh">${esc(w.zh)}</td><td>${esc(w.py)}</td><td>${esc(w.en)}</td><td>${it ? it.seen : 0}</td><td>${it && it.seen ? Math.round(100 * it.ok / it.seen) + '%' : '—'}</td><td>${st}</td><td>${it && it.card ? new Date(it.card.due).toLocaleDateString() : '—'}</td></tr>`).join('')}</tbody></table></div>
    <h2>Writing</h2><div class="panel scroll"><table class="stack"><thead><tr><th>Character</th><th>Highest step</th><th>Written from memory</th></tr></thead><tbody>
      ${AC.map(c => { const x = s.chars[c.ch] || {}; return `<tr><td class="zh">${esc(c.ch)} ${esc(c.py)}</td><td>${x.lvl ? LADDER_EN[x.lvl - 1] : 'not started'}</td><td>${x.recall ? x.recall + '× (last ' + new Date(x.lastRecall).toLocaleDateString() + ')' : 'no'}</td></tr>`; }).join('')}</tbody></table>
      <p class="note">Only "wrote from memory" (no outline, no hints) counts as being able to write a character. Tracing shows familiarity, not recall.</p>
      ${s.wwords && Object.keys(s.wwords).length ? `<h3>Two-character words from memory</h3><table class="stack"><thead><tr><th>Word</th><th>Tries</th><th>Written from memory</th><th>Right on the first try</th><th>Last</th></tr></thead><tbody>${Object.entries(s.wwords).map(([zh, x]) => `<tr><td class="zh">${esc(zh)}</td><td>${x.tries}</td><td>${x.ok}</td><td>${x.first}</td><td>${x.last ? new Date(x.last).toLocaleDateString() : '—'}</td></tr>`).join('')}</tbody></table>
      <p class="note">Written from memory = at most 2 stroke mistakes in the whole word, without 👀 show me.</p>` : ''}</div>
`;
  const settingsHtml = `    <p class="note">Pinyin, speed, sounds and reset are for <b>${esc(KIDS[id].name)}</b> (switch child above). The voice applies to this device.</p><h2>${esc(KIDS[id].name)}</h2><div class="panel" style="display:grid;gap:12px">
      <div>Pinyin: ${seg('pinyin', 0, [['off', 'Off'], ['tap', 'Tap to show'], ['on', 'Always']])}</div>
      <div>Voice speed: ${seg('rate', 0, [[0.6, 'Very slow'], [0.7, 'Slow'], [0.8, 'Gentle (default)'], [0.9, 'Normal'], [1, 'Natural']])}</div>
      <div>Reading speed (poem, rhyme, stories): ${seg('readRate', 0, [[0.55, 'Very slow'], [0.65, 'Slow (default)'], [0.75, 'Gentle'], [0.85, 'Normal']])} <span class="note">Read one phrase at a time, with a pause. 🐢 reads even slower.</span></div>
      <div>Spanish help 🇪🇸: ${seg('es', 0, [[true, 'On'], [false, 'Off']])} <span class="note">A 🇪🇸 button says the word in Spanish (Spain), only when tapped and only after the Mandarin.</span></div>
      <div>Chapters: ${seg('chapters', 0, [['locked', 'Open one by one'], ['open', 'All open']])} <span class="note">One by one: the next chapter opens at ${Math.round(UNLOCK_AT * 100)}% stickers in the one before.</span></div>
      <div>Sounds: ${seg('sound', 0, [[true, 'On'], [false, 'Off']])} &nbsp; Celebrations: ${seg('effects', 0, [[true, 'On'], [false, 'Off']])}</div>
      <div><b>Recorded voice</b> (Xiaoxiao, made with Azure): <span class="seg" id="recSeg"><button data-r="on" class="${Rec.on ? 'on' : ''}">On</button><button data-r="off" class="${Rec.on ? '' : 'on'}">Off (device voice)</button></span>
        <span class="note">${Rec.files ? Object.keys(Rec.files).length + ' recorded lines.' : 'Recordings not loaded yet (offline?): the device voice is used.'} Any line without a recording uses the device voice below.</span>
        <div class="row" style="justify-content:flex-start;margin-top:6px"><button class="btn ghost" id="recSave">⬇ Save all recordings for offline use</button><span class="note" id="recMsg"></span></div></div>
      <div>Device voice (fallback): <select id="voiceSel" style="font-size:16px;padding:6px 10px;border-radius:10px">${Voice.all.map(v => `<option value="${esc(v.voiceURI)}" ${Voice.voice && v.voiceURI === Voice.voice.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('') || '<option>device default</option>'}</select> <button class="btn ghost" id="voiceTry">🔊 Try</button>
        <span class="note">Now playing: <b>${esc(Voice.voice ? Voice.voice.name : 'the device default')}</b>. On iPad, iPhone and Mac Safari, web apps can only use the built-in voices: Premium or Enhanced voices downloaded in Settings never appear in this list (an Apple limit).</span></div>
      <p class="note">Progress is saved ${Store.mode === 'claude' ? 'in your Claude account' : Sync.on ? '<b>on this device and in your private sync repository</b>' : '<b>on this device only</b>' + (Store.why && !OWN_SITE ? ' (' + esc(Store.why) + ')' : '')}.
      Voice recording: ${Recorder.available ? 'on (recordings stay in memory and are never saved or sent)' : 'off inside Claude; it switches on automatically when the app moves to its own site.'}</p>
      <div class="row" style="justify-content:flex-start"><button class="btn ghost" id="resetBtn">↺ Reset ${esc(KIDS[id].name)}'s progress</button>
        <span id="resetAsk" class="hidden"><b>Erase all of ${esc(KIDS[id].name)}'s stars, stickers and history?</b> <button class="btn coral" id="resetYes">Yes, erase</button> <button class="btn ghost" id="resetNo">Cancel</button></span></div>
      <p class="note">Use this once before the children start, to clear your test answers. Settings are kept. Make a backup first if unsure.</p></div>
    <h2>Sync across devices</h2><div class="panel" style="display:grid;gap:10px">
      <p class="note">${Sync.on ? `<b>On</b> · private repository <b>${esc(Sync.cfg.repo)}</b> · ${esc(Sync.status || 'waiting')}${Sync.lastOk ? ' · last sync ' + new Date(Sync.lastOk).toLocaleTimeString() : ''}` : '<b>Off</b>: progress is saved on this device only. To keep the iPad and iPhone in step (and let Claude read progress), paste the token from your private repository <b>' + Sync.DATA_REPO + '</b>.'}</p>
      ${Sync.on ? '<div class="row" style="justify-content:flex-start"><button class="btn" id="syncNow">Sync now</button><button class="btn ghost" id="syncOff">Disconnect this device</button></div>'
        : '<input id="syncTok" type="password" autocomplete="off" placeholder="github_pat_…" aria-label="GitHub token" style="font-size:16px;padding:8px 10px;border-radius:10px"><div class="row" style="justify-content:flex-start"><button class="btn" id="syncGo">Connect</button></div>'}
      <p class="note" id="syncMsg"></p></div>
    <h2>Children's names</h2><div class="panel"><p class="note">Shown on this device only (and synced privately). Child 1 = reads &amp; writes all characters; child 2 = picture-characters.</p>
      <div class="row" style="justify-content:flex-start"><input id="n1s" maxlength="24" value="${esc(KIDS.kid1.name)}" aria-label="Child 1 name" style="font-size:16px;padding:6px 10px;border-radius:10px"><input id="n2s" maxlength="24" value="${esc(KIDS.kid2.name)}" aria-label="Child 2 name" style="font-size:16px;padding:6px 10px;border-radius:10px"><button class="btn ghost" id="nSaveS">Save names</button></div></div>
    <h2>Technical check</h2><div class="panel"><p class="note">App version ${APP_VERSION}. If something gets stuck, tap Copy and paste it to Claude.</p>
      <pre id="diagTxt" style="white-space:pre-wrap;font-size:13px;max-height:180px;overflow:auto;background:var(--bg);padding:10px;border-radius:12px">${esc(diagText())}</pre>
      <div class="row" style="justify-content:flex-start"><button class="btn ghost" id="copyDiag">Copy technical info</button></div></div>
    <h2>Backup</h2><div class="panel"><p class="note">Copy saves both children's progress as text. Keep it in Notes or email it to yourself. Paste it back here to restore or to move to another site.</p>
      <div class="row" style="justify-content:flex-start"><button class="btn" id="copyAll">Copy backup</button><button class="btn ghost" id="importBtn">Restore from pasted backup</button></div>
      <textarea id="backup" placeholder="Paste a backup here to restore" aria-label="Backup text"></textarea><p class="note" id="backupMsg"></p></div>
`;
  app.innerHTML = `<div class="parent"><div class="top"><button class="iconbtn" id="backBtn" aria-label="Back">${ICON.back}</button><h1>${view === 'settings' ? '⚙️ Settings' : 'Progress report'}</h1>
      <span class="seg" id="childSeg">${Object.values(KIDS).map(k => `<button data-id="${k.id}" class="${k.id === id ? 'on' : ''}">${k.name}</button>`).join('')}</span></div>
${view === 'settings' ? settingsHtml : reportHtml}</div>`;
  bindBack(() => kid ? renderHome() : renderProfiles());
  $('#childSeg')?.addEventListener('click', e => { const b = e.target.closest('button'); if (b) again(b.dataset.id); });
  $('#resetBtn')?.addEventListener('click', () => { $('#resetBtn').classList.add('hidden'); $('#resetAsk').classList.remove('hidden'); });
  $('#resetNo')?.addEventListener('click', () => { $('#resetAsk').classList.add('hidden'); $('#resetBtn').classList.remove('hidden'); });
  $('#resetYes')?.addEventListener('click', () => {
    const fresh = freshState(id); fresh.settings = Object.assign(fresh.settings, s.settings);
    Store.save('academy-' + id, fresh); if (kid && kid.id === id) state = fresh;
    again(id);
  });
  app.querySelectorAll('.seg[data-set] button').forEach(b => b.addEventListener('click', async () => {
    const name = b.parentElement.dataset.set; let v = b.dataset.v; v = v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v;
    s.settings[name] = v; if (name === 'chapters') s.settings.chaptersChosen = true; s.settings.rateV2 = true;
    Store.save('academy-' + id, s); if (kid && kid.id === id) { state.settings[name] = v; state.settings.chaptersChosen = s.settings.chaptersChosen; } again(id);
  }));
  $('#voiceSel')?.addEventListener('change', e => { try { localStorage.setItem('pma-voice', e.target.value); } catch { /* ignore */ } Voice.voice = Voice.all.find(v => v.voiceURI === e.target.value) || Voice.voice; Voice.say('你好，我是豆豆。', 0.85); });
  app.querySelectorAll('#recSeg button').forEach(b => b.addEventListener('click', () => { Rec.on = b.dataset.r === 'on'; again(id); }));
  $('#recSave')?.addEventListener('click', async () => {   // fetch every recording once; the service worker keeps them for offline use
    const msg = $('#recMsg'); if (!Rec.files) { await Rec.load(); } if (!Rec.files) { msg.textContent = 'Recordings could not be loaded (offline?).'; return; }
    const list = [...new Set(Object.values(Rec.files))]; let n = 0, bad = 0; $('#recSave').disabled = true;
    for (let i = 0; i < list.length; i += 6) {
      await Promise.all(list.slice(i, i + 6).map(f => fetch('audio/' + f).then(r => { if (!r.ok) bad++; }).catch(() => bad++).finally(() => { n++; })));
      if (msg) msg.textContent = `Saving… ${n} of ${list.length}`;
    }
    if (msg) msg.textContent = bad ? `${list.length - bad} of ${list.length} saved; ${bad} failed (check the connection and tap again).` : `All ${list.length} recordings saved on this device ✓`;
    const sb = $('#recSave'); if (sb) sb.disabled = false;
  });
  $('#voiceTry')?.addEventListener('click', () => Voice.deviceSay('你好，我是豆豆。床前明月光。', 0.85));
  $('#copyDiag')?.addEventListener('click', async () => { try { await navigator.clipboard.writeText(diagText()); $('#copyDiag').textContent = 'Copied ✓'; } catch { const r = document.createRange(); r.selectNodeContents($('#diagTxt')); getSelection().removeAllRanges(); getSelection().addRange(r); } });
  $('#copyAll')?.addEventListener('click', async () => {
    const data = { app: 'panda-mandarin-academy', exported: new Date().toISOString(), content: C.version, kids: {} };
    for (const k of Object.keys(KIDS)) data.kids[k] = await Store.load('academy-' + k);
    const txt = JSON.stringify(data);
    try { await navigator.clipboard.writeText(txt); $('#backupMsg').textContent = 'Copied. Paste it somewhere safe.'; } catch { $('#backup').value = txt; $('#backupMsg').textContent = 'Select all the text above and copy it.'; }
  });
  $('#syncGo')?.addEventListener('click', async () => {
    const tok = $('#syncTok').value; if (!tok.trim()) return; $('#syncMsg').textContent = 'Connecting…';
    try { await Sync.connect(tok); Names.apply(); again(id); } catch (e) { $('#syncMsg').textContent = e.message || String(e); }
  });
  $('#syncNow')?.addEventListener('click', async () => { $('#syncMsg').textContent = 'Syncing…'; await Sync.all(); Names.apply(); again(id); });
  $('#syncOff')?.addEventListener('click', () => { Sync.disconnect(); again(id); });
  $('#nSaveS')?.addEventListener('click', () => { const a = $('#n1s').value.trim(), b = $('#n2s').value.trim(); if (!a || !b) return; Store.save('names', { kid1: a, kid2: b }); Names.apply(); again(id); });
  $('#importBtn')?.addEventListener('click', () => {
    try {
      const data = JSON.parse($('#backup').value);
      if (data.app !== 'panda-mandarin-academy' || !data.kids) throw new Error('not a backup');
      const ids = Object.keys(KIDS), src = ids.every(k => k in data.kids) ? ids : Object.keys(data.kids).slice(0, 2);  // Claude-version backups use other child keys, older child first
      ids.forEach((k, n) => { const v = data.kids[src[n]]; if (v && typeof v === 'object') { v.kid = k; Store.save('academy-' + k, v); } });
      $('#backupMsg').textContent = 'Restored. Reopen a child profile to continue.'; if (kid) kid = null;
    } catch { $('#backupMsg').textContent = 'That text is not a valid backup.'; }
  });
}


/* ---------- Start ---------- */
const mascotSlot = $('.hello .pic'); if (mascotSlot) mascotSlot.innerHTML = PIC('mascot');
holdToOpen(document.getElementById('parentLink'), () => renderParent());
holdToOpen(document.getElementById('setLink'), () => renderParent(null, 'settings'));
holdToOpen(document.getElementById('testLink'), () => renderTestPicker());
/* ---------- Native speaker check: every Chinese line of every chapter, with sound, stroke order and a flag ---------- */
// Tells the reviewer whether the flags have reached the family's private repository (Dec 9: flags stayed on an iPad unseen)
document.addEventListener('click', async e => {   // one listener for the "Send now" button, whichever render it is in
  if (!e.target || e.target.id !== 'nvSend') return;
  const l = document.getElementById('nvSync'); if (l) l.textContent = 'Sending…';
  await Sync.all(); const l2 = document.getElementById('nvSync'); if (l2) l2.innerHTML = nativeSyncLine();
});
function nativeSyncLine() {
  const sep = ' <br><small>On iPad and iPhone, Safari and the Home Screen app keep separate copies: flags made in one are not in the other.</small>';
  if (!Sync.on) return '⚠️ <b>Flags are not being sent:</b> sync is not connected on this device, so they stay here only. Tap "Copy flags" for each chapter and send them, or connect sync in ⚙️ Settings.' + sep;
  if (Sync.dirty('native-review')) return '⏳ <b>Flags not sent yet.</b> ' + esc(Sync.status || '') + ' <button class="btn ghost" id="nvSend" style="min-height:40px">Send now</button>' + sep;
  const t = (Sync.meta['native-review'] || {}).okAt;
  return '✅ <b>Flags sent</b>' + (t ? ' (' + new Date(t).toLocaleString() + ')' : '') + '.' + sep;
}
async function renderNative(modIdx = 0, rate = 0.9) {
  adultBtns(false); NAV++; Voice.stop();
  const rv = (await Store.load('native-review')) || { items: {} };
  rv.items = rv.items || {};
  const mod = C.modules[modIdx];
  const draft = modIdx > 0 && !mod.live;
  const sec = [];
  const add = (title, rows) => rows.length && sec.push({ title, rows });
  const line = (id, zh, py, en, extra = {}) => Object.assign({ id: mod.id + ':' + id, zh, py, en }, extra);
  if (mod.poem) add('Poem · ' + mod.poem.title.zh, [line('poem:t', mod.poem.title.zh + '（' + mod.poem.author.zh + '）', mod.poem.title.py, mod.poem.title.en), ...mod.poem.lines.map((l, k) => line('poem:' + k, l.zh, l.py, l.en))]);
  add('Word cards and characters (check the character, the sound and the stroke order)', mod.chars.map(c => line('char:' + c.ch, c.ch, c.py, c.en + ' — ' + c.word.zh + ' ' + c.word.py + ' (' + c.word.en + ')', { ch: c.ch, say: c.ch + '，' + c.word.zh })));
  if (mod.rhyme) add('Rhyme · ' + mod.rhyme.title.zh, [...mod.rhyme.lines.map((l, k) => line('rhyme:' + k, l.zh, l.py, l.en)), ...mod.rhyme.questions.map((q, k) => line('rhymeq:' + k, q.q.zh, q.q.py, 'question'))]);
  mod.stories.forEach(st => add('Story · ' + st.title.zh, [line(st.id + ':t', st.title.zh, st.title.py, st.title.en), ...st.pages.map((l, k) => line(st.id + ':' + k, l.zh, l.py, l.en)), ...st.questions.map((q, k) => line(st.id + ':q' + k, q.q.zh, q.q.py, 'question'))]));
  if (mod.newStory) { const st = mod.newStory; add('New story · ' + st.title.zh, [line(st.id + ':t', st.title.zh, st.title.py, st.title.en), ...st.pages.map((l, k) => line(st.id + ':' + k, l.zh, l.py, l.en)), ...st.questions.map((q, k) => line(st.id + ':q' + k, q.q.zh, q.q.py, 'question'))]); }
  add('Words and example sentences', mod.words.flatMap(w => [line('w:' + w.id, w.zh, w.py, w.en), ...(w.s ? [line('ws:' + w.id, w.s.zh, w.s.py, 'example sentence')] : []), ...(w.q ? [line('wq:' + w.id, w.q.zh, w.q.py, 'question')] : [])]));
  add('Tones (each word should clearly have the tone shown)', [...mod.tonePairs.flatMap(p => [p.a, p.b]).map(t => line('tone:' + t.py, t.zh, t.py, t.en)),
    ...Object.entries(mod.toneSets || (modIdx === 0 ? TONE_SETS : {})).flatMap(([b, set]) => set.zh.map((z, n) => line('tset:' + b + n, z, set.py[n], set.en[n] + ' · tone ' + (n + 1))))]);
  add('Speaking dialogues', mod.dialogues.flatMap(d => [line(d.id + ':q', d.q.zh, d.q.py, 'question'), line(d.id + ':a', d.a.zh, d.a.py, 'model answer'), ...(d.aYounger ? [line(d.id + ':ad', d.aYounger.zh, d.aYounger.py, "model answer (younger child's version)")] : [])]));
  add('Listen-and-do commands', mod.actions.map(a => line('act:' + a.id, a.zh, a.py, a.en)));
  if (modIdx === 0) add('App phrases (praise, prompts)', [...C.praise, ...C.retry, ...Object.values(C.prompts)].map((x, k) => line('ph:' + k, x.zh, x.py, '')));
  const all = sec.flatMap(x => x.rows), nOk = all.filter(r => (rv.items[r.id] || {}).s === 'ok').length, nFl = all.filter(r => (rv.items[r.id] || {}).s === 'flag').length;
  app.innerHTML = `<div class="nv"><div class="top"><button class="iconbtn" id="backBtn" aria-label="Back">${ICON.back}</button><h1>Native speaker check</h1></div>
    <p style="margin:4px 0 6px"><b>Which chapter are you checking?</b> <span class="note">One chapter at a time.</span></p>
    <div class="tabs">${C.modules.map((m, k) => `<button data-m="${k}" class="${k === modIdx ? 'on' : ''}">${esc(m.chapterEn || 'Chapter ' + (k + 1))} · ${esc(m.title.zh)}${m.live === false ? ' (draft)' : ''}</button>`).join('')}</div>
    <div class="panel"><p><b>For the reviewer.</b> Tap ▶ to hear how the app says each line. If it sounds wrong, unnatural, has the wrong tone, wrong Pinyin, a wrong translation or a wrong stroke order, tap 🚩 and write what's wrong. Tap ✓ when it's fine.</p>
      <p class="note">${nOk} checked ✓ · ${nFl} flagged 🚩 · ${all.length - nOk - nFl} still to check — in this chapter.</p>
      <div class="row" style="justify-content:flex-start"><span>Voice speed:</span>${[[0.7, 'Slow'], [0.9, 'Normal'], [1, 'Natural']].map(([v, l]) => `<button class="btn ghost speed ${v === rate ? 'on' : ''}" data-r="${v}" style="min-height:44px">${l}</button>`).join('')}
        <button class="btn" id="copyFlags">Copy flags · ${esc(mod.chapterEn || 'this chapter')}</button></div><p class="note" id="copyMsg"></p>
      <p class="note" id="nvSync">${nativeSyncLine()}</p></div>

    ${draft ? '<p class="note"><b>Draft:</b> this chapter is written but not in the children’s app yet. Checking it now means it goes in already corrected.</p>' : ''}
    ${sec.map(x => `<h3>${esc(x.title)}</h3>${x.rows.map(r => { const st = rv.items[r.id] || {}; return `<div class="nrow ${st.s || ''}" data-id="${esc(r.id)}">
        <button class="speak" style="width:56px;height:56px" data-play aria-label="Play">${ICON.speaker}</button>
        <div><div class="zh">${esc(r.zh)}</div><div class="pyt">${esc(r.py || '')}</div><small>${esc(r.en || '')}</small>${r.ch ? `<div class="hzbox" data-hz="${esc(r.ch)}"></div>` : ''}</div>
        <div class="acts">${r.ch ? '<button data-strokes>✍️ strokes</button>' : ''}<button class="okb ${st.s === 'ok' ? 'on' : ''}" data-ok>✓</button><button class="flb ${st.s === 'flag' ? 'on' : ''}" data-flag>🚩</button></div>
        ${st.s === 'flag' ? `<textarea data-note placeholder="What should it be?">${esc(st.note || '')}</textarea>` : ''}</div>`; }).join('')}`).join('')}</div>`;
  $('#backBtn').addEventListener('click', () => { Voice.stop(); renderProfiles(); });
  app.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => renderNative(+b.dataset.m, rate)));
  app.querySelectorAll('.speed').forEach(b => b.addEventListener('click', () => renderNative(modIdx, +b.dataset.r)));
  const persist = () => { Store.save('native-review', rv); const l = $('#nvSync'); if (l) l.innerHTML = nativeSyncLine(); };
  const writers = {};
  app.querySelectorAll('.nrow').forEach(row => {
    const r = all.find(x => x.id === row.dataset.id);
    row.querySelector('[data-play]').addEventListener('click', () => Voice.say(r.say || r.zh, rate));
    const set = (s2, note) => { rv.items[r.id] = { s: s2, note: note !== undefined ? note : (rv.items[r.id] || {}).note || '', t: Date.now(), zh: r.zh }; persist(); };
    row.querySelector('[data-ok]').addEventListener('click', () => { set('ok', ''); renderNative(modIdx, rate); });
    row.querySelector('[data-flag]').addEventListener('click', () => { set('flag'); renderNative(modIdx, rate); });
    const ta = row.querySelector('[data-note]'); if (ta) ta.addEventListener('input', () => set('flag', ta.value));
    const sb = row.querySelector('[data-strokes]');
    if (sb) sb.addEventListener('click', () => {
      const box = row.querySelector('[data-hz]'); const ch = box.dataset.hz;
      if (!writers[ch] && window.HanziWriter && CHARS[ch]) { box.innerHTML = ''; writers[ch] = window.HanziWriter.create(box, ch, { width: 110, height: 110, padding: 8, showOutline: true, strokeColor: '#2b2622', radicalColor: '#e5533d', charDataLoader: (c2, ok) => ok(CHARS[c2]), delayBetweenStrokes: 300 }); }
      if (writers[ch]) writers[ch].animateCharacter();
    });
  });
  $('#copyFlags').addEventListener('click', async () => {
    const ids = new Set(all.map(r => r.id));
    const flagged = Object.entries(rv.items).filter(([id, v]) => v.s === 'flag' && ids.has(id));
    const txt = flagged.length ? `Panda Mandarin Academy — corrections, ${mod.chapterEn} (${mod.title.zh})\n` + flagged.map(([id, v]) => `${id} | ${v.zh || ''} | ${v.note || '(no note)'}`).join('\n') : 'No flags in this chapter yet.';
    try { await navigator.clipboard.writeText(txt); $('#copyMsg').textContent = `Copied ${flagged.length} flags from ${mod.chapterEn}. Send them to the parent.`; } catch { $('#copyMsg').textContent = txt; }
  });
}
holdToOpen(document.getElementById('nativeLink'), () => renderNative());

Voice.init(); Rec.load();
Names.apply();
// A newer copy from another device: refresh names, and the open child's progress when no activity is running
Sync.onRemote = (key, body) => { if (key === 'names') Names.apply(); if (kid && state && !TEST && key === 'academy-' + kid.id) { state = Object.assign(freshState(kid.id), body); state.settings = Object.assign(freshState(kid.id).settings, body.settings || {}); } };
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch { /* ignore */ }
if ('serviceWorker' in navigator && OWN_SITE && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  // Updates (Dec 16: an iPhone was found running a 10-day-old version): look for a new version every time the app comes
  // back to the screen, and switch to it at the next safe moment (child or chapter screen), never in the middle of an activity.
  const hadSW = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadSW) { UPDATE_READY = true; Diag.add('new version ready'); } });
  navigator.serviceWorker.register('sw.js').catch(e => Diag.add('offline setup: ' + e));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => { /* offline */ }); });
}
const startApp = () => { renderProfiles(); let r = null; try { r = sessionStorage.getItem('pma-resume'); sessionStorage.removeItem('pma-resume'); } catch { /* ignore */ } if (r && KIDS[r]) openKid(r); };
Store.init().then(() => withTimeout(Sync.all(), 6000)).then(startApp, startApp);
}
