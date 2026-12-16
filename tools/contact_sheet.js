/* Contact sheet: renders pictures to PNG so they can be looked at before a release.
   node tools/contact_sheet.js <out.png> [key key ...]   (no keys = every picture with two or more pandas)
   Options: --cols=N  --size=PX  --nolabel  --numbers (label 1, 2, 3… instead of the key: for blind review)  --keys-file=path (one key per line)
   Needs Playwright (npm i -g playwright) and Chrome. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2), opt = {}; const keysIn = [];
for (const a of args.slice(1)) { const m = a.match(/^--(\w[\w-]*)(?:=(.*))?$/); if (m) opt[m[1]] = m[2] ?? true; else keysIn.push(a); }
if (opt['keys-file']) keysIn.push(...fs.readFileSync(opt['keys-file'], 'utf8').split(/\s+/).filter(Boolean));
const out = args[0]; const cols = +(opt.cols || 6), size = +(opt.size || 220);
global.window = {}; const src = fs.readFileSync(path.join(root, 'pics.js'), 'utf8');
eval(src); const PIC = window.ACADEMY_PIC;
let keys = keysIn;
if (!keys.length) {
  const all = [...new Set((src.match(/\n  P(?:\.(\w+)|\['([^']+)'\]) = /g) || []).map(x => x.replace(/\n  P\.?\[?'?/, '').replace(/'?\]? = $/, '')))];
  keys = all.filter(k => { try { return (PIC(k).match(/class="pb"/g) || []).length >= 2; } catch (e) { return false; } });
}
const cells = keys.map((k, i) => `<div class="c"><div class="p">${PIC(k, '#fff6e6')}</div>${opt.nolabel ? '' : `<div class="l">${opt.numbers ? '#' + (i + 1) : k}</div>`}</div>`).join('');
const html = `<html><body style="margin:0;background:#fff;font-family:sans-serif"><div style="display:grid;grid-template-columns:repeat(${cols},${size}px);gap:8px;padding:8px">${cells}</div>
<style>.p svg{width:${size}px;height:${size}px}.l{font-size:${opt.numbers ? 16 : 12}px;font-weight:${opt.numbers ? 700 : 400};text-align:center;color:#333}</style></body></html>`;
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
  const p = await b.newPage({ viewport: { width: cols * (size + 8) + 8, height: 400 } });
  await p.setContent(html); await p.screenshot({ path: out, fullPage: true }); await b.close();
  console.log(`${keys.length} pictures → ${out}`);
})();
