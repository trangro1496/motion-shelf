// Deterministic frame capture via Chrome DevTools Protocol (virtual time). Usage: node capture.mjs <html> <outdir> <seconds> <fps>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
const [,, html, out, secs = '8', fps = '15'] = process.argv;
fs.mkdirSync(out, { recursive: true });
const prof = fs.mkdtempSync(os.tmpdir() + '/ms-chrome-');
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--hide-scrollbars', '--window-size=1280,720', 'about:blank'], { stdio: 'ignore' });
setTimeout(() => { try { chrome.kill(); } catch {} console.error('capture timed out'); process.exit(1); }, 90000).unref();
const sleep = ms => new Promise(r => setTimeout(r, ms));
let port, targets;
for (let i = 0; i < 50 && !port; i++) { try { port = fs.readFileSync(prof + '/DevToolsActivePort', 'utf8').split('\n')[0]; } catch {} await sleep(200); }
if (!port) throw new Error('own Chrome did not start');
for (let i = 0; i < 50; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); if (targets.find(t => t.type === 'page' && t.url === 'about:blank')) break; } catch {} await sleep(200); }
const ws = new WebSocket(targets.find(t => t.type === 'page' && t.url === 'about:blank').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}, waiters = [];
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d.result); delete pend[d.id]; } else if (d.method) waiters.filter(w => w.m === d.method).forEach(w => { waiters.splice(waiters.indexOf(w), 1); w.r(d.params); }); };
const send = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
const once = m => new Promise(r => waiters.push({ m, r }));
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
const loaded = once('Page.loadEventFired');
await send('Page.navigate', { url: 'file://' + html });
await loaded; await sleep(2500); // fonts
await send('Emulation.setVirtualTimePolicy', { policy: 'pause' });
const step = async ms => { const e = once('Emulation.virtualTimeBudgetExpired'); await send('Emulation.setVirtualTimePolicy', { policy: 'advance', budget: ms }); await e; };
await step(1500); // warm-up
const n = Math.round(+secs * +fps);
for (let i = 0; i < n; i++) {
  if (process.env.POKE) { // hover the demo at 1s, click at 1.5s, leave at 3.5s, so interactive effects move
    const f = +fps, m = (type, x, y, extra = {}) => ws.send(JSON.stringify({ id: ++id, method: 'Input.dispatchMouseEvent', params: { type, x, y, ...extra } })); // fire and forget: awaiting blocks under paused virtual time
    if (i === f) await m('mouseMoved', 640, 360);
    if (i === Math.round(f * 1.5)) { await m('mousePressed', 640, 360, { button: 'left', clickCount: 1 }); await m('mouseReleased', 640, 360, { button: 'left', clickCount: 1 }); }
    if (i === Math.round(f * 3.5)) await m('mouseMoved', 1200, 700);
  }
  await step(1000 / +fps);
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${out}/f${String(i).padStart(4, '0')}.png`, Buffer.from(data, 'base64'));
}
ws.close(); chrome.kill(); try{fs.rmSync(prof,{recursive:true,force:true})}catch{}
console.log('frames', n);
