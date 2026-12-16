// Trending effects (2025–2026 UI patterns). Loaded after effects.js and placed first.
window.EFFECTS.unshift(
{id:'liquidglass',cat:'Trending',name:'Liquid glass',note:'The glass look of the newest phone UIs: blur, a bright rim, and real refraction in Chromium. Drag it.',
html:`<div class="lg-wrap"><div class="lg-bg"></div><button class="lg">Drag the glass</button><svg width="0" height="0" style="position:absolute"><filter id="ms-lgf" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .012" numOctaves="1" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G"/></filter></svg></div>`,
css:`.lg-wrap{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden}
.lg-bg{position:absolute;inset:-30%;background:repeating-linear-gradient(45deg,#ff5a36 0 18px,#ffd23a 18px 36px,#1d2bd8 36px 54px,#f4f1ea 54px 72px);animation:lgm 9s linear infinite}
@keyframes lgm{to{transform:translateX(101.8px)}}
.lg{position:relative;padding:20px 36px;border:0;border-radius:999px;color:#fff;font:700 17px system-ui;text-shadow:0 1px 3px #0007;background:rgba(255,255,255,.1);backdrop-filter:blur(10px) saturate(170%);-webkit-backdrop-filter:blur(10px) saturate(170%);box-shadow:inset 1.5px 1.5px 0 rgba(255,255,255,.75),inset -1px -1px 0 rgba(255,255,255,.3),0 12px 30px rgba(0,0,0,.28);cursor:grab;touch-action:none}
.lg.ref{backdrop-filter:url(#ms-lgf) saturate(170%) brightness(1.05)}`,
js:`const g=root.querySelector('.lg');if(navigator.userAgentData)g.classList.add('ref');let sx=0,sy=0,x=0,y=0,on=false;g.onpointerdown=e=>{on=true;sx=e.clientX-x;sy=e.clientY-y;g.setPointerCapture(e.pointerId);g.style.cursor='grabbing'};g.onpointermove=e=>{if(!on)return;x=e.clientX-sx;y=e.clientY-sy;g.style.transform='translate('+x+'px,'+y+'px)'};g.onpointerup=()=>{on=false;g.style.cursor=''}`},

{id:'island',cat:'Trending',name:'Dynamic island',note:'A small black pill grows into a live card. Click it.',
html:`<div class="di"><i></i><span class="s">2 min</span><div class="big"><b>Your ride is arriving</b><small>Silver sedan · 2 min away</small><u><em></em></u></div></div>`,
css:`.di{position:relative;width:118px;height:36px;padding:0 14px;display:flex;align-items:center;gap:8px;border-radius:20px;background:#000;color:#fff;font:600 13px system-ui;cursor:pointer;overflow:hidden;transition:width .55s cubic-bezier(.3,1.25,.4,1),height .55s cubic-bezier(.3,1.25,.4,1),border-radius .55s}
.di>i{width:8px;height:8px;border-radius:50%;background:#34d399;flex:none;animation:dip 1.4s infinite}
@keyframes dip{50%{opacity:.35}}
.di .s{margin-left:auto;transition:opacity .2s}
.di .big{position:absolute;left:20px;right:20px;top:18px;display:grid;gap:3px;opacity:0;transition:opacity .2s}
.di .big b{font-size:15px}.di .big small{color:#aaa;font-weight:400}
.di u{display:block;height:5px;margin-top:10px;border-radius:3px;background:#333}.di em{display:block;width:70%;height:100%;border-radius:3px;background:#34d399}
.di.on{width:280px;height:104px;border-radius:30px}.di.on>i,.di.on .s{opacity:0}.di.on .big{opacity:1;transition-delay:.2s}`,
js:`const d=root.querySelector('.di');d.onclick=()=>d.classList.toggle('on')`},

{id:'spotlight',cat:'Trending',name:'Spotlight grid',note:'A soft light follows the cursor across the edges of every tile.',
html:`<div class="sp"><div>Fast</div><div>Private</div><div>Offline</div><div>Synced</div></div>`,
css:`.sp{display:grid;grid-template-columns:repeat(2,116px);gap:8px}
.sp div{position:relative;height:62px;border-radius:12px;background:#14162a;color:#fff;display:grid;place-items:center;font:600 14px system-ui;--x:-300px;--y:-300px}
.sp div::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;background:radial-gradient(140px circle at var(--x) var(--y),#8f99ff,transparent 65%),rgba(255,255,255,.08);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.sp div::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(120px circle at var(--x) var(--y),rgba(143,153,255,.18),transparent 70%);pointer-events:none}`,
js:`const ts=root.querySelectorAll('.sp div');root.addEventListener('pointermove',e=>ts.forEach(t=>{const r=t.getBoundingClientRect();t.style.setProperty('--x',e.clientX-r.left+'px');t.style.setProperty('--y',e.clientY-r.top+'px')}))`},

{id:'beam',cat:'Trending',name:'Border beam',note:'Two short beams of light travel around the card edge.',
html:`<div class="bm">New: AI search</div>`,
css:`.bm{position:relative;width:220px;height:110px;border-radius:16px;background:#101114;color:#fff;display:grid;place-items:center;font:600 15px system-ui}
.bm::before,.bm::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;background:conic-gradient(from var(--bm),transparent 0 82%,#5ee7ff 92%,#fff 96%,transparent 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:bmr 3.2s linear infinite}
.bm::after{background:conic-gradient(from var(--bm),transparent 0 82%,#ff5a36 92%,#ffd23a 96%,transparent 100%);animation-delay:-1.6s}
@property --bm{syntax:'<angle>';initial-value:0deg;inherits:false}
@keyframes bmr{to{--bm:360deg}}`},

{id:'scramble',cat:'Trending',name:'Text decode',note:'Letters scramble, then lock into place one by one. Hover or tap.',
html:`<button class="scr">Access granted</button>`,
css:`.scr{min-width:220px;padding:14px 22px;border:1px solid #8886;border-radius:12px;background:transparent;color:inherit;font:700 18px ui-monospace,Menlo,monospace;letter-spacing:.04em;cursor:pointer}`,
js:`const el=root.querySelector('.scr'),fin=el.textContent,ch='ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=?';let busy=false;const run=()=>{if(busy)return;busy=true;let f=0;const n=fin.length*3;(function t(){el.textContent=fin.split('').map((c,i)=>c===' '||i<f/3?c:ch[Math.random()*ch.length|0]).join('');if(++f<=n)setTimeout(t,30);else{el.textContent=fin;busy=false}})()};el.onpointerenter=run;el.onclick=run;el.onfocus=run;run()`},

{id:'letterroll',cat:'Trending',name:'Letter roll',note:'Each letter flips up to reveal itself again, in a wave. Hover.',
html:`<span class="rl">Hover me</span>`,
css:`.rl{display:inline-flex;height:1.15em;overflow:hidden;font:800 34px/1.15 system-ui;cursor:pointer}
.rl span{position:relative;display:inline-block;white-space:pre;transition:transform .5s cubic-bezier(.6,0,.2,1);transition-delay:calc(var(--i)*28ms)}
.rl span::after{content:attr(data-c);position:absolute;left:0;top:100%;color:#4a57ff}
.rl:hover span{transform:translateY(-100%)}`,
js:`const r=root.querySelector('.rl');r.innerHTML=[...r.textContent].map((c,i)=>'<span style="--i:'+i+'" data-c="'+c+'">'+c+'</span>').join('')`},

{id:'scrollreveal',cat:'Trending',name:'Scroll-driven reveal',note:'Pure CSS: cards grow in as they scroll into view. Scroll inside the box. Chromium and Safari 26+.',
html:`<div class="sv"><small>Scroll ↓</small><p>Plan</p><p>Build</p><p>Test</p><p>Launch</p><p>Grow</p></div>`,
css:`.sv{width:240px;height:170px;overflow-y:auto;padding:10px;border-radius:14px;background:rgba(136,136,136,.12);font:600 15px system-ui}
.sv small{display:block;padding:4px 2px;opacity:.6}
.sv p{margin:10px 0;padding:18px;border-radius:12px;background:#1d2bd8;color:#fff}
@supports (animation-timeline:view()){.sv p{animation:svin linear both;animation-timeline:view();animation-range:entry 0% cover 40%}}
@keyframes svin{from{opacity:0;transform:scale(.8) translateY(24px)}}`},

{id:'stack',cat:'Trending',name:'Stacking cards',note:'Pure CSS sticky cards pile up as you scroll. Scroll inside the box.',
html:`<div class="st"><div>01 · Discover</div><div>02 · Design</div><div>03 · Deliver</div><i></i></div>`,
css:`.st{width:240px;height:170px;overflow-y:auto;padding:10px;border-radius:14px;background:rgba(136,136,136,.12)}
.st div{position:sticky;height:120px;margin-bottom:40px;border-radius:14px;color:#fff;display:grid;place-items:center;font:700 18px system-ui;box-shadow:0 -8px 20px rgba(0,0,0,.25)}
.st div:nth-child(1){top:0;background:#1d2bd8}.st div:nth-child(2){top:10px;background:#ff5a36}.st div:nth-child(3){top:20px;background:#12a150}
.st i{display:block;height:20px}`},

{id:'toaststack',cat:'Trending',name:'Stacked toasts',note:'New messages stack like cards and fan out when you hover.',
html:`<button class="tk-b">Add toast</button><ol class="tk"></ol>`,
css:`.tk-b{position:absolute;left:16px;top:16px;padding:9px 14px;border:1px solid #8886;border-radius:10px;background:transparent;color:inherit;font:600 13px system-ui;cursor:pointer}
.tk{position:absolute;right:16px;bottom:16px;width:220px;height:50px;margin:0;padding:0;list-style:none}
.tk li{position:absolute;inset:0;display:flex;align-items:center;padding:0 14px;border-radius:12px;background:#fff;color:#111;font:14px system-ui;box-shadow:0 6px 20px rgba(0,0,0,.2);transform:translateY(calc(var(--n)*-10px)) scale(calc(1 - var(--n)*.05));opacity:calc(1 - var(--n)*.3);z-index:calc(10 - var(--n));transition:transform .45s cubic-bezier(.3,1.2,.4,1),opacity .3s}
.tk li.in{animation:tkin .45s cubic-bezier(.3,1.2,.4,1)}
@keyframes tkin{from{transform:translateY(110%);opacity:0}}
.tk:hover li{transform:translateY(calc(var(--n)*-58px));opacity:1}`,
js:`const ol=root.querySelector('.tk'),m=['Draft saved','Invite sent to Alex','3 new comments','Export ready','Payment received'];let k=0;const add=()=>{const li=document.createElement('li');li.className='in';li.textContent=m[k++%m.length];ol.prepend(li);[...ol.children].forEach((x,i)=>{x.style.setProperty('--n',i);if(i>3)x.remove()})};root.querySelector('.tk-b').onclick=add;add();setTimeout(add,400);setTimeout(add,800)`},

{id:'morph',cat:'Trending',name:'Button morphs into panel',note:'The button itself grows into the menu, no pop-up jump.',
html:`<div class="mo"><button class="mo-b">Share</button><div class="mo-p"><b>Share this page</b><span class="x" role="button" aria-label="Close">✕</span><div><span>Copy link</span><span>Email</span><span>Post</span></div></div></div>`,
css:`.mo{position:relative;width:110px;height:46px;border-radius:23px;background:#1d2bd8;color:#fff;overflow:hidden;font:600 14px system-ui;transition:width .55s cubic-bezier(.3,1.2,.4,1),height .55s cubic-bezier(.3,1.2,.4,1),border-radius .55s}
.mo-b{position:absolute;inset:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer;transition:opacity .2s}
.mo-p{position:absolute;inset:0;padding:16px;opacity:0;pointer-events:none;transition:opacity .2s}
.mo-p div{display:flex;gap:6px;margin-top:16px}.mo-p div span{padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.18);cursor:pointer;white-space:nowrap}
.mo-p .x{position:absolute;right:14px;top:12px;cursor:pointer;opacity:.8}
.mo.on{width:260px;height:120px;border-radius:20px}.mo.on .mo-b{opacity:0;pointer-events:none}.mo.on .mo-p{opacity:1;pointer-events:auto;transition-delay:.22s}`,
js:`const m=root.querySelector('.mo');m.querySelector('.mo-b').onclick=()=>m.classList.add('on');m.querySelector('.x').onclick=()=>m.classList.remove('on')`},

{id:'accordion',cat:'Trending',name:'Accordion to auto height',note:'New CSS animates height to auto with no JavaScript. Chromium today; others open instantly.',
html:`<div class="acw"><details class="ac"><summary>What is included?</summary><p>Every effect, the source code and free updates.</p></details><details class="ac"><summary>Do I need a library?</summary><p>No. Plain HTML, CSS and a few lines of JavaScript.</p></details></div>`,
css:`.acw{width:270px;interpolate-size:allow-keywords;font:15px system-ui}
.ac{border-bottom:1px solid rgba(136,136,136,.35)}
.ac summary{display:flex;justify-content:space-between;padding:12px 0;font-weight:600;cursor:pointer;list-style:none}
.ac summary::-webkit-details-marker{display:none}
.ac summary::after{content:"+";transition:transform .3s}.ac[open] summary::after{transform:rotate(45deg)}
.ac::details-content{height:0;overflow:clip;transition:height .35s ease,content-visibility .35s allow-discrete}
.ac[open]::details-content{height:auto}
.ac p{margin:0 0 12px;opacity:.7}`},

{id:'aurora',cat:'Trending',name:'Aurora background',note:'Slow, glowing colour blobs drifting behind a title.',
html:`<div class="au"><i></i><i></i><i></i><b>Aurora</b></div>`,
css:`.au{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:#070a1f}
.au i{position:absolute;width:230px;height:230px;border-radius:50%;filter:blur(45px);opacity:.85;mix-blend-mode:screen;animation:aur 10s ease-in-out infinite alternate}
.au i:nth-child(1){background:#2ee6a6;left:-40px;top:-60px}
.au i:nth-child(2){background:#5b5bff;right:-40px;top:-20px;animation-delay:-3s;animation-duration:12s}
.au i:nth-child(3){background:#ff4fd8;left:30%;bottom:-120px;animation-delay:-6s;animation-duration:14s}
@keyframes aur{50%{transform:translate(60px,40px) scale(1.2)}100%{transform:translate(-40px,20px) scale(.9)}}
.au b{position:relative;color:#fff;font:800 34px system-ui;letter-spacing:-.02em}`},

{id:'marquee',cat:'Trending',name:'Logo marquee',note:'An endless strip that fades at the edges and pauses on hover.',
html:`<div class="mq"><div class="mq-t"><span>Nimbus</span><span>Orbit</span><span>Lumen</span><span>Kestrel</span><span>Pinecone</span><span>Vertex</span></div></div>`,
css:`.mq{width:290px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}
.mq-t{display:flex;gap:30px;width:max-content;padding-right:30px;font:800 20px system-ui;opacity:.75;animation:mqs 14s linear infinite}
.mq:hover .mq-t{animation-play-state:paused}
@keyframes mqs{to{transform:translateX(-50%)}}`,
js:`const t=root.querySelector('.mq-t');t.innerHTML+=t.innerHTML`},

{id:'gooey',cat:'Trending',name:'Gooey menu',note:'Bubbles stretch out of the button like liquid. Click the plus.',
html:`<div class="gm"><svg width="0" height="0" style="position:absolute"><filter id="ms-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="7"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></svg><div class="gm-l"><span></span><span></span><span></span><i></i></div><button class="gm-b" aria-label="Open menu">+</button></div>`,
css:`.gm{position:relative;width:240px;height:150px}
.gm-l{position:absolute;inset:0;filter:url(#ms-goo)}
.gm-l span,.gm-l i{position:absolute;left:94px;top:84px;width:52px;height:52px;border-radius:50%;background:#ff5a36;transition:transform .55s cubic-bezier(.3,1.5,.4,1)}
.gm-b{position:absolute;left:94px;top:84px;width:52px;height:52px;border:0;border-radius:50%;background:none;color:#fff;font:400 30px/1 system-ui;cursor:pointer;transition:transform .4s}
.gm.on .gm-l span:nth-child(1){transform:translate(-72px,-14px)}.gm.on .gm-l span:nth-child(2){transform:translateY(-74px)}.gm.on .gm-l span:nth-child(3){transform:translate(72px,-14px)}
.gm.on .gm-b{transform:rotate(45deg)}`,
js:`const g=root.querySelector('.gm');g.querySelector('.gm-b').onclick=()=>g.classList.toggle('on')`},

{id:'hold',cat:'Trending',name:'Hold to confirm',note:'Dangerous actions need a long press; the fill shows how long.',
html:`<button class="hd"><span>Hold to delete</span></button>`,
css:`.hd{position:relative;overflow:hidden;padding:14px 26px;border:0;border-radius:12px;background:#3a1d1b;color:#fff;font:600 15px system-ui;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}
.hd::before{content:"";position:absolute;inset:0;background:#e0362c;transform:scaleX(0);transform-origin:left;transition:transform .3s ease}
.hd.hold::before{transform:scaleX(1);transition:transform 1.2s linear}
.hd span{position:relative}.hd.done{background:#12a150}.hd.done::before{opacity:0}`,
js:`const b=root.querySelector('.hd'),s=b.querySelector('span');let t;const stop=()=>{clearTimeout(t);if(!b.classList.contains('done'))b.classList.remove('hold')};b.onpointerdown=()=>{if(b.classList.contains('done'))return;b.classList.add('hold');t=setTimeout(()=>{b.className='hd done';s.textContent='Deleted ✓';setTimeout(()=>{b.className='hd';s.textContent='Hold to delete'},1600)},1200)};b.onpointerup=stop;b.onpointerleave=stop`},

{id:'odometer',cat:'Trending',name:'Odometer number',note:'Each digit rolls on its own wheel to the new value.',
html:`<div class="od"></div><button class="od-b">+ 127</button>`,
css:`.od{display:flex;height:1em;overflow:hidden;font:800 44px/1 system-ui;font-variant-numeric:tabular-nums}
.od span{display:flex;flex-direction:column;transition:transform .9s cubic-bezier(.3,1.15,.4,1)}
.od span i{height:1em;font-style:normal}
.od-b{margin-top:14px;padding:8px 14px;border:1px solid #8886;border-radius:10px;background:transparent;color:inherit;font:600 13px system-ui;cursor:pointer}`,
js:`const o=root.querySelector('.od');let v=12480;o.innerHTML=Array.from({length:5},()=>'<span>'+[0,1,2,3,4,5,6,7,8,9].map(d=>'<i>'+d+'</i>').join('')+'</span>').join('');const show=()=>String(v).padStart(5,'0').split('').forEach((d,i)=>{const c=o.children[i];c.style.transitionDelay=i*60+'ms';c.style.transform='translateY(-'+d+'em)'});root.querySelector('.od-b').onclick=()=>{v+=127;show()};requestAnimationFrame(show)`}
);
