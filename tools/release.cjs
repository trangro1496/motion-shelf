#!/usr/bin/env node
// Motion Shelf daily release: count effects, sync the count everywhere, rebuild the Pro pack + zip, write CHANGELOG.
// Usage: node tools/release.cjs "One line on what is new today"   (no git, no Gumroad: see the ban-gumroad skill)
// Prints JSON {count, previous, added:[names], zip, zipKB} for the caller.
const fs = require('fs'), vm = require('vm'), path = require('path'), { execSync } = require('child_process');
const R = path.resolve(__dirname, '..'), P = R + '/sell/pack', ZIP = R + '/sell/motion-shelf-pro-v2.zip';
const note = (process.argv[2] || '').trim();
const html = fs.readFileSync(R + '/index.html', 'utf8');
// Effect files = every <script src> in index.html except pro/ (one place to register a new file)
const FILES = [...html.matchAll(/<script src="([^"]+\.js)"/g)].map(m => m[1]).filter(f => !f.startsWith('pro/'));
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of FILES) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx, { filename: f });
const E = ctx.EFFECTS, N = E.length;
// ids must be unique, or the pack overwrites files and the site shows duplicates
const dup = E.map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i);
if (dup.length) { console.error('DUPLICATE ids: ' + [...new Set(dup)].join(', ')); process.exit(2); }
const prev = +(fs.readFileSync(R + '/README.md', 'utf8').match(/^(\d+) small motion effects/m) || [0, 0])[1];
// sync the count
const sync = (file, pairs) => { let s = fs.readFileSync(file, 'utf8'); for (const [re, rep] of pairs) s = s.replace(re, rep); fs.writeFileSync(file, s); };
sync(R + '/README.md', [[/^\d+ small motion effects/m, `${N} small motion effects`]]);
sync(R + '/index.html', [[/\b\d+ small (UI motion effects|interactions)/g, (m, w) => `${N} small ${w}`], [/data-to="\d+"/, `data-to="${N}"`], [/\b(All|all|Browse) \d+ effects/g, (m, w) => `${w} ${N} effects`]]);
// pack
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
fs.rmSync(P + '/effects', { recursive: true, force: true }); fs.mkdirSync(P + '/effects', { recursive: true });
E.forEach((e, i) => {
  const n = String(i + 1).padStart(3, '0');
  fs.writeFileSync(`${P}/effects/${n}-${e.id}.html`, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(e.name)} · Motion Shelf</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#121427;color:#eef0fb;font-family:system-ui}.demo{position:relative;width:min(92vw,520px);height:320px;display:grid;place-items:center;overflow:hidden;border-radius:18px}@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}</style>
<style>
${e.css}
</style></head><body>
<!-- ${e.name}: ${e.note} -->
<div class="demo">
${e.html}
</div>
${e.js ? `<script>
{const root=document.querySelector(".demo");
${e.js}}
</script>
` : ''}</body></html>
`);
});
for (const f of fs.readdirSync(P)) if (f.endsWith('.js')) fs.rmSync(P + '/' + f);
for (const f of ['index.html', ...FILES, 'LICENSE']) { fs.mkdirSync(path.dirname(P + '/' + f), { recursive: true }); fs.copyFileSync(R + '/' + f, P + '/' + f); }
fs.cpSync(R + '/pro', P + '/pro', { recursive: true }); fs.cpSync(R + '/mcp', P + '/mcp', { recursive: true });
sync(P + '/START-HERE.md', [[/all \d+ effects/, `all ${N} effects`]]);
// added effects = ids not in the last release (kept in sell/released-ids.json)
const idsFile = R + '/sell/released-ids.json';
const old = fs.existsSync(idsFile) ? JSON.parse(fs.readFileSync(idsFile, 'utf8')) : E.map(e => e.id);
const added = E.filter(e => !old.includes(e.id));
fs.writeFileSync(idsFile, JSON.stringify(E.map(e => e.id)));
fs.rmSync(ZIP, { force: true });
execSync(`cd "${P}" && zip -qr -X "${ZIP}" . -x '.*'`);
// CHANGELOG (public, in repo)
const day = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
const cl = R + '/CHANGELOG.md';
let log = fs.existsSync(cl) ? fs.readFileSync(cl, 'utf8') : '# Changelog\n\nNew effects land here first. Pro buyers get every update in their Gumroad library.\n';
const entry = `\n## ${day} · ${N} effects${added.length ? ` (+${added.length})` : ''}\n${note ? `- ${note}\n` : ''}${added.map(e => `- New: **${e.name}** (${e.cat}). ${e.note}\n`).join('')}`;
if (added.length || note) log = log.replace(/^(# Changelog\n\n[^\n]*\n)/, `$1${entry}`);
fs.writeFileSync(cl, log);
console.log(JSON.stringify({ count: N, previous: prev, added: added.map(e => e.id + ' · ' + e.name), zip: ZIP, zipKB: Math.round(fs.statSync(ZIP).size / 1024) }));
