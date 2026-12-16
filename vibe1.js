// Vibe-code fixes, part 1
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws','Vibe-code fixes'].includes(e.cat)).length,0,

VCF('textoverbg',"Text over busy backgrounds","Particles and photos run behind the headline, so the words break up. Fix: keep decoration out of text zones, or put text on a scrim or solid panel.",
`<div class="v01"><div class="v01-f"><div class="v01-bg"></div><div class="v01-p"></div><div class="v01-t"><b>Ship your idea</b><span>Launch in a weekend, no code needed.</span></div></div></div>`,
`<div class="v01"><div class="v01-f"><div class="v01-bg"></div><div class="v01-p"></div><div class="v01-t v01-ok"><b>Ship your idea</b><span>Launch in a weekend, no code needed.</span></div></div></div>`,
`.v01{width:100%}
.v01-f{position:relative;width:100%;height:96px;border-radius:8px;overflow:hidden;background:#0d0f1c}
.v01-bg{position:absolute;inset:-40%;background:radial-gradient(circle at 32% 42%,#ffd23f 0 9%,transparent 24%),radial-gradient(circle at 66% 58%,#7df9ff 0 8%,transparent 22%),radial-gradient(circle at 52% 34%,#ff7ac6 0 8%,transparent 22%),linear-gradient(135deg,#3b4bff,#ff5a36);animation:v01xbg 5s ease-in-out infinite alternate}
@keyframes v01xbg{to{transform:translate(14%,8%) rotate(24deg)}}
.v01-p{position:absolute;inset:0;z-index:3;pointer-events:none}
.v01-p i{position:absolute;top:100%;border-radius:50%;background:#fff;opacity:.9;box-shadow:0 0 4px #fff;animation:v01xp 4s linear infinite}
@keyframes v01xp{to{transform:translateY(-130px)}}
.v01-t{position:absolute;left:8px;right:8px;top:50%;transform:translateY(-50%);z-index:2;color:#fff}
.v01-t b{display:block;font:800 13px/1.15 system-ui;margin-bottom:2px}
.v01-t span{font-size:9px;line-height:1.25;display:block}
.uxv-a .v01-p{inset:0 0 54% 0;z-index:1;overflow:hidden}
.uxv-a .v01-p i{animation-name:v01xq}
@keyframes v01xq{to{transform:translateY(-70px)}}
.v01-t.v01-ok{top:auto;bottom:6px;left:6px;right:6px;transform:none;background:#0d0f1ceb;border-radius:6px;padding:5px 7px}`,
`['.uxv-b','.uxv-a'].forEach(function(s){var p=root.querySelector(s+' .v01-p');for(var i=0;i<18;i++){var d=document.createElement('i'),z=2+Math.random()*4;d.style.cssText='left:'+(Math.random()*96).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;animation-delay:-'+(Math.random()*4).toFixed(2)+'s;animation-duration:'+(3+Math.random()*2).toFixed(2)+'s';p.appendChild(d)}})`),

VCF('gradienttext',"Unreadable gradient text","Rainbow gradient on small text, with a stop close to the background colour, so letters vanish. Fix: background-clip:text only on big display words; body text in one solid colour.",
`<div class="v02"><b class="v02-g v02-h">Smart AI notes</b><p class="v02-g v02-s">Capture ideas, tasks and meetings in one place. Free for small teams.</p><i class="v02-g v02-btn">Get started</i></div>`,
`<div class="v02"><b class="v02-h v02-d">Smart AI notes</b><p class="v02-s">Capture ideas, tasks and meetings in one place. Free for small teams.</p><i class="v02-btn v02-ok">Get started</i></div>`,
`.v02{width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:0 2px;box-sizing:border-box}
.v02-g{background:linear-gradient(90deg,#ff5a36,#ffd23f,#22c08a,#16182e,#3b4bff,#ff7ac6,#ff5a36);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:v02xm 4s linear infinite}
@keyframes v02xm{to{background-position:-150% 0}}
.v02-h{font:800 12px/1.1 system-ui}
.v02-s{margin:0;font-size:9px;line-height:1.35}
.v02-btn{font-style:normal;font:700 10px system-ui;padding:4px 10px;border-radius:6px;border:1px solid #ffffff26}
.v02-d{font-size:16px;background:linear-gradient(90deg,#7d88ff,#5fe0a8,#7d88ff);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:v02xd 6s ease-in-out infinite alternate}
@keyframes v02xd{to{background-position:100% 0}}
.uxv-a .v02-s{color:#c3c6dc}
.v02-btn.v02-ok{background:#3b4bff;color:#fff;border-color:#3b4bff}`,
``),

VCF('glassblur',"Glass cards you cannot read","Frosted glass with a weak tint lets a bright background wash out the text. Fix: darker tint plus backdrop-filter:blur(12px), with a solid background in @supports not (backdrop-filter).",
`<div class="v03"><div class="v03-f"><i class="v03-o v03-o1"></i><i class="v03-o v03-o2"></i><i class="v03-o v03-o3"></i><div class="v03-c"><b>Revenue up 12%</b><span>Week 50 report, 3 new clients</span></div></div></div>`,
`<div class="v03"><div class="v03-f"><i class="v03-o v03-o1"></i><i class="v03-o v03-o2"></i><i class="v03-o v03-o3"></i><div class="v03-c v03-ok"><b>Revenue up 12%</b><span>Week 50 report, 3 new clients</span></div></div></div>`,
`.v03{width:100%}
.v03-f{position:relative;width:100%;height:96px;border-radius:8px;overflow:hidden;background:linear-gradient(120deg,#ffe9b8,#bfe8ff)}
.v03-o{position:absolute;border-radius:50%;filter:blur(3px)}
.v03-o1{width:54px;height:54px;background:#fff;left:-20px;top:10px;animation:v03xa 4.5s ease-in-out infinite alternate}
.v03-o2{width:44px;height:44px;background:#fff36b;right:-10px;top:40px;animation:v03xb 5s ease-in-out infinite alternate}
.v03-o3{width:40px;height:40px;background:#8fe3ff;left:40%;top:-16px;animation:v03xc 3.8s ease-in-out infinite alternate}
@keyframes v03xa{to{transform:translate(110px,10px)}}
@keyframes v03xb{to{transform:translate(-100px,-30px)}}
@keyframes v03xc{to{transform:translate(-30px,64px)}}
.v03-c{position:absolute;left:8px;right:8px;top:50%;transform:translateY(-50%);padding:7px 8px;border-radius:9px;color:#fff;background:#ffffff26;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}
.v03-c b{display:block;font:800 12px/1.15 system-ui}
.v03-c span{display:block;font-size:9px;opacity:.85;margin-top:2px}
.v03-c.v03-ok{color:#eef0fb;background:#14162cc4;border:1px solid #ffffff2e;-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2);box-shadow:0 4px 12px #0003}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.v03-c.v03-ok{background:#14162c}}`,
``),

VCF('purplegradient',"The default AI look","Purple-to-blue gradient, glow and sparkles on everything, so the site looks like every other AI build. Fix: one brand colour on neutral surfaces, used only where it means something.",
`<div class="v04"><div class="v04-f v04-bad"><svg class="v04-sp v04-s1" viewBox="0 0 10 10"><path d="M5 0L6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8z"/></svg><svg class="v04-sp v04-s2" viewBox="0 0 10 10"><path d="M5 0L6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8z"/></svg><svg class="v04-sp v04-s3" viewBox="0 0 10 10"><path d="M5 0L6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8z"/></svg><svg class="v04-sp v04-s4" viewBox="0 0 10 10"><path d="M5 0L6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8z"/></svg><i class="v04-bd">AI-powered</i><b class="v04-h">Plan your week in 5 min</b><span class="v04-s">Calendar, tasks and notes together.</span><i class="v04-b">Start free</i></div></div>`,
`<div class="v04"><div class="v04-f v04-ok"><b class="v04-h">Plan your week in 5 min</b><span class="v04-s">Calendar, tasks and notes together.</span><i class="v04-b">Start free</i></div></div>`,
`.v04{width:100%}
.v04-f{position:relative;width:100%;height:100px;border-radius:8px;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;padding:0 9px;box-sizing:border-box}
.v04-bad{background:linear-gradient(135deg,#7b2ff7,#4b6cff);color:#fff}
.v04-bad::after{content:'';position:absolute;left:30%;top:20%;width:70%;height:70%;border-radius:50%;background:#c77dff;filter:blur(18px);opacity:.5;animation:v04xg 2s ease-in-out infinite alternate;pointer-events:none}
@keyframes v04xg{to{opacity:.95;transform:scale(1.2)}}
.v04-bd{font-style:normal;font:700 8px system-ui;padding:1px 6px;border-radius:99px;background:#ffffff2e;border:1px solid #ffffff66;position:relative;z-index:1}
.v04-h{font:800 11px/1.15 system-ui;position:relative;z-index:1}
.v04-bad .v04-h{text-shadow:0 0 8px #fff,0 0 2px #e0c3ff}
.v04-s{font-size:8.5px;line-height:1.25;position:relative;z-index:1}
.v04-b{font-style:normal;font:700 9px system-ui;padding:4px 10px;border-radius:6px;margin-top:2px;position:relative;z-index:1}
.v04-bad .v04-b{border-radius:99px;background:linear-gradient(90deg,#ff4ecd,#7b2ff7);box-shadow:0 0 10px #ff4ecd;animation:v04xb 1.2s ease-in-out infinite alternate}
@keyframes v04xb{to{box-shadow:0 0 18px #ff4ecd,0 0 4px #fff}}
.v04-sp{position:absolute;width:9px;height:9px;fill:#fff;z-index:2;animation:v04xs 1.6s ease-in-out infinite}
.v04-s1{right:10px;top:8px}.v04-s2{right:30px;bottom:12px;animation-delay:-.4s;width:7px}.v04-s3{left:60%;top:30px;animation-delay:-.8s;width:6px}.v04-s4{right:6px;top:52px;animation-delay:-1.2s}
@keyframes v04xs{0%,100%{transform:scale(.3) rotate(0);opacity:.3}50%{transform:scale(1.2) rotate(45deg);opacity:1}}
.v04-ok{background:#f4f5fb;color:#14152a}
.v04-ok .v04-h{font-size:12px}
.v04-ok .v04-s{color:#4a4d63}
.v04-ok .v04-b{background:#3b4bff;color:#fff;animation:v04xp 4s ease-in-out infinite}
@keyframes v04xp{0%,80%,100%{transform:scale(1)}86%{transform:scale(.93)}}`,
``),

VCF('emojiicons',"Emoji as icons","Emoji icons look different on every platform and push the text around. Fix: one SVG icon set (e.g. Lucide) at a fixed 16px size inside a fixed-width box.",
`<div class="v05"><i class="v05-pl">iOS</i><i class="v05-r"><span class="v05-e">🚀</span>Fast deploys</i><i class="v05-r"><span class="v05-e">💡</span>Smart tips</i><i class="v05-r"><span class="v05-e">✨</span>Auto layout</i></div>`,
`<div class="v05"><i class="v05-pl">iOS</i><i class="v05-r"><span class="v05-ic"><svg viewBox="0 0 16 16"><path d="M9 1L3 9h4.5L7 15l6-8H8.5z"/></svg></span>Fast deploys</i><i class="v05-r"><span class="v05-ic"><svg viewBox="0 0 16 16"><path d="M8 1.5a4.5 4.5 0 0 0-2.6 8.2V12h5.2V9.7A4.5 4.5 0 0 0 8 1.5zM6 14.5h4"/></svg></span>Smart tips</i><i class="v05-r"><span class="v05-ic"><svg viewBox="0 0 16 16"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg></span>Auto layout</i></div>`,
`.v05{width:100%;display:flex;flex-direction:column;gap:5px;padding:0 4px;box-sizing:border-box}
.v05 i{font-style:normal}
.v05-pl{align-self:flex-start;font:700 8px system-ui;color:#9a9db8;background:#1b1e3a;padding:1px 6px;border-radius:99px;margin-bottom:2px}
.v05-r{display:flex;align-items:center;font-size:10px;color:#eef0fb;background:#1b1e3a;border-radius:6px;padding:4px 6px;height:16px}
.v05-e{display:inline-block;line-height:1;transition:font-size .35s,transform .35s,margin .35s,filter .35s;margin-right:4px}
.v05-ic{display:inline-grid;place-items:center;width:16px;height:16px;margin-right:6px;flex:none}
.v05-ic svg{width:14px;height:14px;fill:none;stroke:#7d88ff;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}`,
`var plats=[['iOS',[13,13,13],[0,0,0],[4,4,4],'none'],['Android',[17,10,14],[-3,2,1],[1,8,3],'saturate(1.7) hue-rotate(-20deg)'],['Windows',[10,16,12],[2,-2,-1],[7,1,5],'saturate(.5) contrast(1.3)']],k=0;
var go=function(){if(!root.isConnected)return;var p=plats[k%3];k++;root.querySelectorAll('.v05-pl').forEach(function(l){l.textContent='on '+p[0]});
root.querySelectorAll('.uxv-b .v05-e').forEach(function(e,i){e.style.fontSize=p[1][i]+'px';e.style.transform='translateY('+p[2][i]+'px)';e.style.marginRight=p[3][i]+'px';e.style.filter=p[4]});setTimeout(go,1600)};go()`),

VCF('lowcontrastgrey',"Grey on grey text","Grey text on a grey card fails contrast and disappears on a bright or cheap screen. Fix: body text at 4.5:1 or more (check in DevTools), large text at 3:1 or more.",
`<div class="v06"><div class="v06-f"><b>Pricing</b><p>Plans start at $9 a month. Cancel any time from Settings.</p><i class="v06-gl"></i></div><i class="v06-k">1.6:1 fail</i></div>`,
`<div class="v06"><div class="v06-f v06-ok"><b>Pricing</b><p>Plans start at $9 a month. Cancel any time from Settings.</p><i class="v06-gl"></i></div><i class="v06-k v06-pass">8.6:1 pass</i></div>`,
`.v06{width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.v06-f{position:relative;width:100%;border-radius:8px;overflow:hidden;background:#2c2f48;padding:8px 9px;box-sizing:border-box}
.v06-f b{display:block;font:800 12px system-ui;color:#5d6080;margin-bottom:3px}
.v06-f p{margin:0;font-size:9.5px;line-height:1.35;color:#4c4f6a}
.v06-f.v06-ok{background:#1b1e3a}
.v06-ok b{color:#eef0fb}.v06-ok p{color:#b8bbd4}
.v06-gl{position:absolute;top:-20%;bottom:-20%;left:-60%;width:50%;background:linear-gradient(90deg,transparent,#ffffff2e,transparent);transform:skewX(-20deg);animation:v06xg 3.6s ease-in-out infinite}
@keyframes v06xg{0%,25%{left:-60%}75%,100%{left:120%}}
.v06-k{font-style:normal;font:700 9px system-ui;padding:2px 7px;border-radius:99px;background:#ff5a3624;color:#ff8a6a}
.v06-k.v06-pass{background:#22c08a24;color:#5fe0a8}`,
``),

VCF('spacing',"Random spacing","Gaps of 13px, 22px and 9px plus shifted left edges, so nothing lines up. Fix: a 4/8px spacing scale (4, 8, 16, 24) as tokens and one shared left edge.",
`<div class="v07"><div class="v07-f"><i class="v07-l"></i><i class="v07-t"></i><u class="v07-g" style="height:13px"><b>13</b></u><i class="v07-x" style="margin-left:6px"></i><u class="v07-g" style="height:5px"><b>5</b></u><i class="v07-x v07-x2" style="margin-left:2px"></i><u class="v07-g" style="height:22px"><b>22</b></u><i class="v07-btn" style="margin-left:11px"></i><u class="v07-g" style="height:9px"><b>9</b></u><i class="v07-m" style="margin-left:4px"></i></div></div>`,
`<div class="v07"><div class="v07-f"><i class="v07-l"></i><i class="v07-t"></i><u class="v07-g" style="height:8px"><b>8</b></u><i class="v07-x"></i><u class="v07-g" style="height:4px"><b>4</b></u><i class="v07-x v07-x2"></i><u class="v07-g" style="height:16px"><b>16</b></u><i class="v07-btn"></i><u class="v07-g" style="height:8px"><b>8</b></u><i class="v07-m"></i></div></div>`,
`.v07{width:100%}
.v07-f{position:relative;width:100%;background:#1b1e3a;border-radius:8px;padding:8px 10px;box-sizing:border-box}
.v07-f>i{display:block;font-style:normal;border-radius:2px}
.v07-t{width:60%;height:8px;background:#eef0fb}
.v07-x{width:88%;height:4px;background:#9a9db8}
.v07-x.v07-x2{width:66%}
.v07-btn{width:46%;height:14px;background:#3b4bff;border-radius:4px!important}
.v07-m{width:34%;height:6px;background:#9a9db866}
.v07-g{display:block;position:relative;text-decoration:none;transition:background .3s;margin:0 -4px}
.v07-g b{position:absolute;right:2px;top:50%;transform:translateY(-50%);font:700 8px system-ui;opacity:0;transition:opacity .3s;line-height:1}
.uxv-b .v07-g.v07-on{background:#ff5a3638}.uxv-b .v07-g b{color:#ff8a6a}
.uxv-a .v07-g.v07-on{background:#22c08a33}.uxv-a .v07-g b{color:#5fe0a8}
.v07-g.v07-on b{opacity:1}
.v07-l{position:absolute;left:10px;top:4px;bottom:4px;width:0;border-left:1px dashed #7d88ff;opacity:0;transition:opacity .3s}
.v07-l.v07-on{opacity:1}`,
`var run=function(s){var box=root.querySelector(s+' .v07'),g=[].slice.call(box.querySelectorAll('.v07-g')),line=box.querySelector('.v07-l');
var go=function(){if(!root.isConnected)return;g.forEach(function(x){x.classList.remove('v07-on')});line.classList.remove('v07-on');
g.forEach(function(x,i){setTimeout(function(){x.classList.add('v07-on')},400+i*350)});setTimeout(function(){line.classList.add('v07-on')},400+g.length*350);setTimeout(go,5200)};go()};
run('.uxv-b');run('.uxv-a')`),

VCF('radiusmix',"Mixed corners and shadows","Every card has its own corner radius and shadow, so the page looks patched together. Fix: two radius tokens (card 10px, control 6px) and one shadow token.",
`<div class="v08"><div class="v08-g"><i class="v08-c" data-t="radius 0, hard shadow" style="border-radius:0;box-shadow:3px 3px 0 #ff5a36"><s style="border-radius:0"></s></i><i class="v08-c" data-t="radius 14, glow" style="border-radius:14px;box-shadow:0 0 10px #7d88ffcc"><s style="border-radius:99px"></s></i><i class="v08-c" data-t="radius 3, no shadow" style="border-radius:3px"><s style="border-radius:6px"></s></i><i class="v08-c" data-t="radius 20, deep shadow" style="border-radius:20px;box-shadow:0 6px 10px #000"><s style="border-radius:2px"></s></i></div><small class="v08-k">radius 0, hard shadow</small></div>`,
`<div class="v08"><div class="v08-g"><i class="v08-c v08-ok" data-t="card 10, control 6, shadow-1"><s></s></i><i class="v08-c v08-ok" data-t="card 10, control 6, shadow-1"><s></s></i><i class="v08-c v08-ok" data-t="card 10, control 6, shadow-1"><s></s></i><i class="v08-c v08-ok" data-t="card 10, control 6, shadow-1"><s></s></i></div><small class="v08-k">card 10, control 6, shadow-1</small></div>`,
`.v08{width:100%;display:flex;flex-direction:column;gap:7px;padding:0 4px;box-sizing:border-box}
.v08-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.v08-c{display:flex;flex-direction:column;justify-content:flex-end;height:32px;padding:5px;box-sizing:border-box;background:#1b1e3a;outline:1px dashed transparent;outline-offset:2px;transition:outline-color .2s}
.v08-c::before{content:'';display:block;width:70%;height:3px;border-radius:2px;background:#9a9db8;margin-bottom:auto}
.v08-c s{display:block;width:60%;height:9px;background:#3b4bff}
.v08-c.v08-ok{border-radius:10px;box-shadow:0 2px 6px #0007}
.v08-c.v08-ok s{border-radius:6px}
.uxv-b .v08-c.v08-on{outline-color:#ff8a6a}.uxv-a .v08-c.v08-on{outline-color:#5fe0a8}
.v08-k{font:700 9px system-ui;height:11px;white-space:nowrap}
.uxv-b .v08-k{color:#ff8a6a}.uxv-a .v08-k{color:#5fe0a8}`,
`['.uxv-b','.uxv-a'].forEach(function(s){var c=[].slice.call(root.querySelectorAll(s+' .v08-c')),k=root.querySelector(s+' .v08-k'),i=0;
var go=function(){if(!root.isConnected)return;c.forEach(function(x){x.classList.remove('v08-on')});var e=c[i%4];e.classList.add('v08-on');k.textContent=e.dataset.t;i++;setTimeout(go,1100)};go()})`),

VCF('allcentered',"Everything centred","Long centred paragraphs and lists give each line a new start point, so the eye zigzags. Fix: text-align:left for text blocks; centre only short headings.",
`<div class="v09"><div class="v09-f"><b class="v09-h">Why teams switch</b><i class="v09-x" style="width:92%"></i><i class="v09-x" style="width:58%"></i><i class="v09-x" style="width:82%"></i><i class="v09-x" style="width:44%"></i><i class="v09-li" style="width:48%"></i><i class="v09-li" style="width:80%"></i><i class="v09-li" style="width:34%"></i><i class="v09-eye"></i></div></div>`,
`<div class="v09"><div class="v09-f v09-ok"><b class="v09-h">Why teams switch</b><i class="v09-x" style="width:92%"></i><i class="v09-x" style="width:58%"></i><i class="v09-x" style="width:82%"></i><i class="v09-x" style="width:44%"></i><i class="v09-li" style="width:48%"></i><i class="v09-li" style="width:80%"></i><i class="v09-li" style="width:34%"></i><i class="v09-eye"></i></div></div>`,
`.v09{width:100%}
.v09-f{position:relative;width:100%;background:#1b1e3a;border-radius:8px;padding:7px 9px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center}
.v09-h{font:800 10px system-ui;color:#eef0fb;margin-bottom:5px}
.v09-f>i{display:block;font-style:normal}
.v09-x{height:4px;border-radius:2px;background:#9a9db8;margin-bottom:4px;max-width:100%}
.v09-x:nth-of-type(4){margin-bottom:7px}
.v09-li{height:4px;margin-bottom:6px;display:flex!important;align-items:center;gap:4px;max-width:100%}
.v09-li::before{content:'';width:4px;height:4px;border-radius:50%;background:#7d88ff;flex:none}
.v09-li::after{content:'';flex:1;height:4px;border-radius:2px;background:#9a9db8}
.v09-li:last-of-type{margin-bottom:0}
.v09-ok{align-items:flex-start}
.v09-ok .v09-h{align-self:center}
.v09-eye{position:absolute!important;left:0;top:0;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;border:2px solid #ff5a36;box-sizing:border-box;transition:transform .22s ease-out;z-index:2}
.uxv-a .v09-eye{border-color:#22c08a}`,
`var run=function(s,ms){var f=root.querySelector(s+' .v09-f'),eye=f.querySelector('.v09-eye'),ls=[].slice.call(f.querySelectorAll('.v09-x,.v09-li')),i=0;
var go=function(){if(!root.isConnected)return;if(i>=ls.length){i=0;setTimeout(go,1200);return}var e=ls[i++];eye.style.transform='translate('+(e.offsetLeft-2)+'px,'+(e.offsetTop+e.offsetHeight/2)+'px)';setTimeout(go,ms)};go()};
run('.uxv-b',480);run('.uxv-a',260)`),

VCF('equalctas',"Too many equal buttons","Five buttons with the same weight, so nobody knows which to press. Fix: one primary button per view; the rest as secondary outline buttons or plain links.",
`<div class="v10"><div class="v10-w"><i class="v10-b">Start</i><i class="v10-b">Demo</i><i class="v10-b">Pricing</i><i class="v10-b">Docs</i><i class="v10-b">Contact</i></div><svg class="v10-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><small class="v10-l"></small></div>`,
`<div class="v10"><div class="v10-w v10-ok"><i class="v10-b v10-p">Start free</i><i class="v10-b v10-s">Book a demo</i><span class="v10-k"><a>Pricing</a><a>Docs</a><a>Contact</a></span></div><svg class="v10-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><small class="v10-l"></small></div>`,
`.v10{position:relative;width:100%;height:100px;display:flex;align-items:center}
.v10-w{width:100%;display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-top:-14px}
.v10-b{font-style:normal;font:700 9px system-ui;color:#fff;background:#3b4bff;padding:5px 8px;border-radius:6px;transition:transform .15s}
.v10-b.v10-hit{transform:scale(.88)}
.v10-ok{flex-direction:column;align-items:stretch;gap:5px;margin-top:-6px}
.v10-ok .v10-b{text-align:center}
.v10-p{font-size:11px!important;padding:7px 8px!important}
.v10-b.v10-s{background:transparent;color:#c3c6dc;box-shadow:inset 0 0 0 1px #7d88ff88}
.v10-k{display:flex;justify-content:center;gap:9px;font-size:9px}
.v10-k a{color:#9a9db8;text-decoration:underline;text-underline-offset:2px}
.v10-c{position:absolute;left:0;top:0;width:10px;height:13px;z-index:2;transition-property:transform;transition-timing-function:cubic-bezier(.3,.9,.3,1);filter:drop-shadow(0 1px 2px #000a)}
.v10-l{position:absolute;right:0;bottom:0;font:700 10px system-ui}
.uxv-b .v10-l{color:#ff8a6a}.uxv-a .v10-l{color:#5fe0a8}`,
`var run=function(s,path,hop,lab){var box=root.querySelector(s+' .v10'),bs=box.querySelectorAll('.v10-b'),c=box.querySelector('.v10-c'),l=box.querySelector('.v10-l');
var at=function(b){return 'translate('+(b.offsetLeft+b.offsetWidth/2)+'px,'+(b.offsetTop+b.offsetHeight/2)+'px)'};
var go=function(){if(!root.isConnected)return;c.style.transitionDuration='0ms';c.style.transform='translate(4px,'+(box.clientHeight-16)+'px)';l.textContent='';var t=500;
path.forEach(function(n,j){setTimeout(function(){if(!root.isConnected)return;c.style.transitionDuration=hop+'ms';c.style.transform=at(bs[n]);
if(j===path.length-1)setTimeout(function(){bs[n].classList.add('v10-hit');l.textContent=lab;setTimeout(function(){bs[n].classList.remove('v10-hit')},160)},hop)},t);t+=hop+(j<path.length-1?220:0)});
setTimeout(go,t+hop+2200)};go()};
run('.uxv-b',[1,3,2,4,0],380,'Picked in 2.8 s');run('.uxv-a',[0],450,'Picked in 0.5 s')`)
);
