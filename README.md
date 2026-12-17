# Motion Shelf

172 small motion effects for websites and apps, ready to copy: app-screen transitions, 50 UX laws and 40 vibe-code fixes as before-and-after comparisons, AI interfaces, buttons, search boxes, toggles, loaders, cards, inputs, feedback, navigation and text.

- Every effect runs live on the page. Click **Copy code** to get one self-contained snippet (HTML + CSS + a few lines of JS).
- No library, no build step. Open `index.html` in a browser, or see it live: https://trangro1496.github.io/motion-shelf/
- Respects `prefers-reduced-motion`.

## Use it from your AI agent (MCP)
Zero-dependency MCP server in `mcp/server.js` (Node 18+). Tools: `search_effects`, `get_effect`, `list_categories`.

```bash
git clone https://github.com/trangro1496/motion-shelf
claude mcp add motion-shelf -- node "$PWD/motion-shelf/mcp/server.js"
```
Works the same in Cursor, VS Code, Windsurf or any MCP client: point it at `node /full/path/to/motion-shelf/mcp/server.js`.

## Pro
The tuning panel and the offline pack (every effect as its own HTML file) are in Motion Shelf Pro: https://misatrangro.gumroad.com/l/motion-shelf-v2

## Add an effect
Add one object to `effects.js` (or any of the other effect files):

```js
{id:'my-effect', cat:'Buttons', name:'My effect', note:'One line on what it does.',
 html:`<button class="my-btn">Hi</button>`,
 css:`.my-btn{transition:transform .2s}.my-btn:hover{transform:scale(1.05)}`,
 js:`/* optional; "root" is the demo box */`}
```
Prefix class names with a short tag unique to the effect so styles never clash.

## Licence
MIT

## More from the same maker
- [PM Review Skills for Claude](https://github.com/trangro1496/claude-pm-skills): Claude skills that review PRDs, specs, screens and A/B tests.
- [Two Ways Shorts](https://github.com/trangro1496/two-ways-shorts): a Claude skill + Remotion template for faceless split-screen Shorts.
- [Landing Page Audit](https://github.com/trangro1496/landing-page-audit): a one-file audit for landing pages before you run ads.
- [Funnel Math](https://github.com/trangro1496/funnel-math): a free spreadsheet from revenue target to leads, ad budget and max CPL.
- [Objection Flip](https://github.com/trangro1496/objection-flip): a free Claude skill for 30-60 second objection videos.
