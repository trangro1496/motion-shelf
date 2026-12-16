#!/usr/bin/env node
// Motion Shelf MCP server. Zero dependencies: newline-delimited JSON-RPC over stdio.
// Add to Claude Code:  claude mcp add motion-shelf -- node /path/to/motion-shelf/mcp/server.js
const fs = require('fs'), path = require('path'), vm = require('vm'), readline = require('readline');

const root = path.join(__dirname, '..');
const ctx = {}; ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['effects.js', 'trending.js', 'more.js', 'fancy.js', 'app.js', 'uxlaws.js', 'ux1.js', 'ux2.js', 'ux3.js', 'ux4.js', 'ux5.js', 'vibe0.js', 'vibe1.js', 'vibe2.js', 'vibe3.js', 'vibe4.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
const E = ctx.window.EFFECTS;

const snippet = e => `<!-- ${e.name} -->\n${e.html}\n\n<style>\n${e.css}\n</style>` +
  (e.js ? `\n\n<script>\n{const root=document.currentScript.parentElement;\n${e.js}}\n</script>` : '');
const line = e => `${e.id} · ${e.cat} · ${e.name}: ${e.note}`;

const tools = [
  { name: 'list_categories', description: 'List the effect categories in Motion Shelf with how many effects each has.',
    inputSchema: { type: 'object', properties: {} } },
  { name: 'search_effects', description: 'Find UI motion effects (buttons, toggles, loaders, AI chat, cursor, backgrounds, galleries…) by words and/or category. Returns id, category, name and what it does.',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Words, e.g. "like button", "loading", "swipe"' }, category: { type: 'string' } } } },
  { name: 'get_effect', description: 'Get the ready-to-paste HTML, CSS and JS of one effect by id. Class names are prefixed so they do not clash; adapt colours to the project.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } },
];

function call(name, a = {}) {
  if (name === 'list_categories') {
    const c = {}; E.forEach(e => c[e.cat] = (c[e.cat] || 0) + 1);
    return Object.entries(c).map(([k, v]) => `${k}: ${v}`).join('\n');
  }
  if (name === 'search_effects') {
    const words = String(a.query || '').toLowerCase().split(/\s+/).filter(Boolean);
    const hits = E.filter(e => (!a.category || e.cat.toLowerCase() === String(a.category).toLowerCase()) &&
      words.every(w => (e.id + ' ' + e.name + ' ' + e.cat + ' ' + e.note).toLowerCase().includes(w)));
    return hits.length ? hits.map(line).join('\n') : 'No match. Try fewer words, or list_categories.';
  }
  if (name === 'get_effect') {
    const e = E.find(x => x.id === a.id);
    if (!e) throw new Error('Unknown id ' + a.id + '. Use search_effects first.');
    return snippet(e);
  }
  throw new Error('Unknown tool ' + name);
}

const send = m => process.stdout.write(JSON.stringify(m) + '\n');
readline.createInterface({ input: process.stdin }).on('line', l => {
  let m; try { m = JSON.parse(l); } catch { return; }
  const { id, method, params = {} } = m;
  if (id === undefined) return; // notification
  try {
    if (method === 'initialize') return send({ jsonrpc: '2.0', id, result: {
      protocolVersion: params.protocolVersion || '2025-06-18', capabilities: { tools: {} },
      serverInfo: { name: 'motion-shelf', version: '0.1.0' } } });
    if (method === 'ping') return send({ jsonrpc: '2.0', id, result: {} });
    if (method === 'tools/list') return send({ jsonrpc: '2.0', id, result: { tools } });
    if (method === 'tools/call') {
      try { return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: call(params.name, params.arguments) }] } }); }
      catch (err) { return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: err.message }], isError: true } }); }
    }
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } });
  } catch (err) { send({ jsonrpc: '2.0', id, error: { code: -32603, message: err.message } }); }
});
