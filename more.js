// Round 3: AI, controls, cursor, backgrounds, gallery. Inserted right after Trending.
window.EFFECTS.splice(window.EFFECTS.filter(e=>e.cat==='Trending').length,0,
// ---------- AI ----------
{id:'holdspeak',cat:'AI',name:'Hold to speak',note:'Press and hold the mic: it swells and sends out rings while it listens.',
html:`<button class="hs" aria-label="Hold to speak"><i></i><i></i><i></i><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><small class="hs-t">Press and hold</small>`,
css:`.hs{position:relative;width:72px;height:72px;border:0;border-radius:50%;background:#1d2bd8;color:#fff;display:grid;place-items:center;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;transition:transform .35s cubic-bezier(.3,1.6,.5,1),background .3s}
.hs i{position:absolute;inset:0;border-radius:50%;border:2px solid #4a57ff;opacity:0;pointer-events:none}
.hs svg{position:relative}
.hs.on{transform:scale(1.14);background:#e0362c}.hs.on i{border-color:#e0362c;animation:hsr 1.5s infinite}
.hs.on i:nth-child(2){animation-delay:.5s}.hs.on i:nth-child(3){animation-delay:1s}
@keyframes hsr{from{transform:scale(1);opacity:.8}to{transform:scale(2.2);opacity:0}}
.hs-t{position:absolute;bottom:16px;left:0;right:0;text-align:center;font:13px system-ui;opacity:.7}`,
js:`const b=root.querySelector('.hs'),t=root.querySelector('.hs-t');b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);b.classList.add('on');t.textContent='Listening…'};const up=()=>{b.classList.remove('on');t.textContent='Press and hold'};b.onpointerup=up;b.onpointercancel=up`},

{id:'thinking',cat:'AI',name:'Agent thinking',note:'A spinner and a light sweep through the current step while an AI works.',
html:`<div class="th"><b>⠋</b><span>Reading your files</span></div>`,
css:`.th{display:flex;gap:10px;align-items:center;font:600 17px system-ui}
.th b{width:1em;color:#4a57ff;font:20px ui-monospace,Menlo,monospace}
.th span{background:linear-gradient(90deg,#8889 0 40%,#4a57ff 50%,#8889 60% 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ths 1.8s linear infinite;transition:opacity .25s}
@keyframes ths{from{background-position:100% 0}to{background-position:0 0}}`,
js:`const b=root.querySelector('b'),s=root.querySelector('span'),f='⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏',st=['Reading your files','Checking the numbers','Writing a draft','Almost done'];let i=0,k=0;(function spin(){if(!root.isConnected)return;b.textContent=f[i++%f.length];setTimeout(spin,80)})();(function step(){if(!root.isConnected)return;s.style.opacity=0;setTimeout(()=>{s.textContent=st[k++%st.length];s.style.opacity=1},250);setTimeout(step,2000)})()`},

{id:'chips',cat:'AI',name:'Prompt chips',note:'Tap a suggestion: it lifts away and types itself into the box.',
html:`<div class="ch"><div class="ch-i">Ask, or tap a chip</div><div class="ch-c"></div></div>`,
css:`.ch{width:280px;font:15px system-ui}
.ch-i{min-height:48px;padding:13px 14px;border:1px solid #8886;border-radius:14px;opacity:.9}
.ch-c{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;min-height:34px}
.ch-c button{padding:7px 12px;border:1px solid #8886;border-radius:999px;background:transparent;color:inherit;font:13px system-ui;cursor:pointer;animation:chin .4s cubic-bezier(.3,1.4,.5,1) backwards;transition:transform .35s,opacity .35s,border-color .2s}
.ch-c button:nth-child(2){animation-delay:.07s}.ch-c button:nth-child(3){animation-delay:.14s}
.ch-c button:hover{border-color:#4a57ff;transform:translateY(-2px)}
.ch-c button.go{transform:translateY(-40px) scale(.8);opacity:0}
@keyframes chin{from{opacity:0;transform:translateY(8px) scale(.9)}}`,
js:`const box=root.querySelector('.ch-i'),c=root.querySelector('.ch-c'),opts=['Summarise this','Find risks','Draft a reply'];const fill=()=>{box.textContent='Ask, or tap a chip';c.innerHTML=opts.map(o=>'<button>'+o+'</button>').join('')};c.onclick=e=>{const b=e.target.closest('button');if(!b||c.dataset.busy)return;c.dataset.busy=1;b.classList.add('go');const s=b.textContent;let n=0;box.textContent='';(function t(){box.textContent=s.slice(0,++n);if(n<s.length)setTimeout(t,40);else setTimeout(()=>{delete c.dataset.busy;fill()},1500)})()};fill()`},

// ---------- Controls ----------
{id:'swipeadd',cat:'Controls',name:'Swipe to add',note:'Drag the knob all the way; let go early and it springs back.',
html:`<div class="sa"><span>Swipe to add</span><b>→</b></div>`,
css:`.sa{position:relative;width:260px;height:56px;border-radius:28px;background:rgba(136,136,136,.18);display:grid;place-items:center;font:600 14px system-ui;overflow:hidden;transition:background .3s,color .3s}
.sa b{position:absolute;left:4px;top:4px;width:48px;height:48px;border-radius:50%;background:#1d2bd8;color:#fff;display:grid;place-items:center;font-size:20px;cursor:grab;touch-action:none;user-select:none}
.sa b.back{transition:transform .45s cubic-bezier(.3,1.5,.5,1)}
.sa.ok{background:#12a150;color:#fff}`,
js:`const w=root.querySelector('.sa'),k=w.querySelector('b'),s=w.querySelector('span'),max=204;let x=0,sx=0,on=false;const set=v=>{x=v;k.style.transform='translateX('+v+'px)';s.style.opacity=1-v/max};k.onpointerdown=e=>{if(w.classList.contains('ok'))return;on=true;sx=e.clientX-x;k.classList.remove('back');k.setPointerCapture(e.pointerId)};k.onpointermove=e=>{if(on)set(Math.max(0,Math.min(max,e.clientX-sx)))};k.onpointerup=()=>{if(!on)return;on=false;k.classList.add('back');if(x>max*.85){set(max);w.classList.add('ok');s.style.opacity=1;s.textContent='Added ✓';setTimeout(()=>{w.classList.remove('ok');s.textContent='Swipe to add';set(0)},1600)}else set(0)}`},

{id:'dimmer',cat:'Controls',name:'Light dimmer',note:'Drag up or down on the panel: the fill, number and glow follow.',
html:`<div class="dm"><div class="dm-p" role="slider" aria-label="Brightness" tabindex="0"><i></i></div><div class="dm-l"><b>60%</b><small>Living room</small></div></div>`,
css:`.dm{--v:.6;display:flex;align-items:center;gap:18px;font:15px system-ui}
.dm-p{position:relative;width:70px;height:150px;border-radius:24px;background:rgba(136,136,136,.2);overflow:hidden;cursor:ns-resize;touch-action:none;box-shadow:0 0 calc(var(--v)*70px) calc(var(--v)*6px) rgba(255,190,80,calc(var(--v)*.55))}
.dm-p i{position:absolute;left:0;right:0;bottom:0;height:calc(var(--v)*100%);background:linear-gradient(#ffe2a0,#ffb23a)}
.dm-l b{display:block;font:800 32px system-ui;font-variant-numeric:tabular-nums}.dm-l small{opacity:.7}`,
js:`const d=root.querySelector('.dm'),p=d.querySelector('.dm-p'),b=d.querySelector('b');const set=v=>{v=Math.max(0,Math.min(1,v));d.style.setProperty('--v',v);b.textContent=Math.round(v*100)+'%';p.setAttribute('aria-valuenow',Math.round(v*100))};let on=false;const at=e=>{const r=p.getBoundingClientRect();set((r.bottom-e.clientY)/r.height)};p.onpointerdown=e=>{on=true;p.setPointerCapture(e.pointerId);at(e)};p.onpointermove=e=>{if(on)at(e)};p.onpointerup=()=>on=false;p.onkeydown=e=>{const v=+getComputedStyle(d).getPropertyValue('--v');if(e.key==='ArrowUp')set(v+.1);if(e.key==='ArrowDown')set(v-.1)}`},

{id:'rollprice',cat:'Controls',name:'Rolling price',note:'Change the quantity: the count and the total roll digit by digit.',
html:`<div class="rp2"><div class="rp2-q"><button aria-label="Less">−</button><span class="d"></span><button aria-label="More">+</button></div><div class="rp2-t"><span>Iced latte · total</span><b class="d"></b></div></div>`,
css:`.rp2{display:grid;gap:14px;width:230px;font:600 15px system-ui}
.rp2-q{display:flex;align-items:center;justify-content:space-between;padding:6px;border:1px solid #8886;border-radius:14px;font-size:20px}
.rp2-q button{width:44px;height:44px;border:0;border-radius:10px;background:rgba(136,136,136,.2);color:inherit;font:600 22px system-ui;cursor:pointer}
.rp2-q button:active{transform:scale(.92)}
.rp2-t{display:flex;justify-content:space-between;align-items:baseline}.rp2-t span{opacity:.7;font-weight:400}.rp2-t b{font-size:24px}
.rp2 .d{display:inline-flex;height:1.2em;line-height:1.2em;overflow:hidden;font-variant-numeric:tabular-nums}
.rp2 .d span{display:flex;flex-direction:column;transition:transform .6s cubic-bezier(.3,1.3,.4,1)}
.rp2 .d i,.rp2 .d em{height:1.2em;font-style:normal}`,
js:`const [q,t]=root.querySelectorAll('.d');let n=1;const roll=(el,s)=>{if(el.dataset.s!==s.replace(/\\d/g,'0')){el.innerHTML=[...s].map(c=>/\\d/.test(c)?'<span>'+[...'0123456789'].map(d=>'<i>'+d+'</i>').join('')+'</span>':'<em>'+c+'</em>').join('');el.dataset.s=s.replace(/\\d/g,'0')}requestAnimationFrame(()=>[...el.children].forEach((c,i)=>{if(c.tagName==='SPAN')c.style.transform='translateY(-'+s[i]*1.2+'em)'}))};const show=()=>{roll(q,String(n));roll(t,'$'+(n*4.5).toFixed(2))};const [less,more]=root.querySelectorAll('button');less.onclick=()=>{if(n>1){n--;show()}};more.onclick=()=>{if(n<9){n++;show()}};show()`},

// ---------- Cursor ----------
{id:'liquidtype',cat:'Cursor',name:'Weight under cursor',note:'Letters near the pointer swell to bold, the rest stay light. Needs a variable font.',
html:`<p class="lt">Feel the weight</p>`,
css:`.lt{margin:0;font:200 44px/1.1 Inter,system-ui;letter-spacing:-.02em;cursor:default;user-select:none;text-align:center}
.lt span{display:inline-block;white-space:pre;transition:font-weight .12s}`,
js:`const p=root.querySelector('.lt');p.innerHTML=[...p.textContent].map(c=>'<span>'+c+'</span>').join('');const ss=[...p.children];root.addEventListener('pointermove',e=>ss.forEach(s=>{const r=s.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);s.style.fontWeight=Math.round(200+700*Math.exp(-((d/70)**2)))}));root.addEventListener('pointerleave',()=>ss.forEach(s=>s.style.fontWeight=''))`},

{id:'shapetrail',cat:'Cursor',name:'Shape trail',note:'Moving the pointer paints little shapes that tumble and fade.',
html:`<div class="trl"><span>Move your cursor here</span></div>`,
css:`.trl{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;font:600 14px system-ui}
.trl span{opacity:.6;pointer-events:none}
.trl i{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;pointer-events:none;animation:trl .9s ease-out forwards}
@keyframes trl{to{transform:translate(var(--dx),46px) rotate(200deg) scale(.2);opacity:0}}`,
js:`const w=root.querySelector('.trl'),col=['#1d2bd8','#ff5a36','#ffd23a','#12a150','#5ee7ff'],shp=['50%','3px','0'];let lx=0,ly=0,k=0;w.onpointermove=e=>{const r=w.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(Math.hypot(x-lx,y-ly)<16)return;lx=x;ly=y;const i=document.createElement('i'),s=k++%3;i.style.cssText='left:'+x+'px;top:'+y+'px;background:'+col[k%5]+';border-radius:'+shp[s]+';--dx:'+(Math.random()*40-20)+'px'+(s===2?';clip-path:polygon(50% 0,100% 100%,0 100%)':'');w.appendChild(i);setTimeout(()=>i.remove(),900)}`},

{id:'dock',cat:'Cursor',name:'Dock magnify',note:'Icons grow as the pointer passes over them, like a desktop dock.',
html:`<div class="dk"><i></i><i></i><i></i><i></i><i></i><i></i></div>`,
css:`.dk{display:flex;align-items:flex-end;gap:8px;height:112px;padding:10px 12px;border-radius:20px;background:rgba(136,136,136,.18)}
.dk i{width:40px;height:40px;border-radius:11px;flex:none;transition:width .12s,height .12s}
.dk i:nth-child(1){background:#1d2bd8}.dk i:nth-child(2){background:#ff5a36}.dk i:nth-child(3){background:#ffd23a}.dk i:nth-child(4){background:#12a150}.dk i:nth-child(5){background:#5ee7ff}.dk i:nth-child(6){background:#8a5cff}`,
js:`const d=root.querySelector('.dk'),is=[...d.children];d.onpointermove=e=>is.forEach(i=>{const r=i.getBoundingClientRect(),s=40+34*Math.exp(-(((e.clientX-r.left-r.width/2)/70)**2));i.style.width=i.style.height=s+'px'});d.onpointerleave=()=>is.forEach(i=>i.style.width=i.style.height='')`},

// ---------- Backgrounds ----------
{id:'pixelripple',cat:'Backgrounds',name:'Pixel ripple grid',note:'Click any cell: a wave of light spreads out across the grid.',
html:`<div class="pg"></div>`,
css:`.pg{position:absolute;inset:0;display:grid;grid-template-columns:repeat(14,1fr);grid-template-rows:repeat(8,1fr);gap:3px;padding:8px;background:#0b0c16;cursor:pointer}
.pg i{border-radius:3px;background:#1a1d33}
.pg i.go{animation:pgr .8s ease-out}
@keyframes pgr{30%{background:#5ee7ff;transform:scale(.7)}}`,
js:`const g=root.querySelector('.pg');g.innerHTML='<i></i>'.repeat(112);const cs=[...g.children];const wave=n=>{const cx=n%14,cy=n/14|0;cs.forEach((c,i)=>{c.classList.remove('go');c.style.animationDelay=Math.hypot(i%14-cx,(i/14|0)-cy)*45+'ms'});void g.offsetWidth;cs.forEach(c=>c.classList.add('go'))};g.onclick=e=>{const n=cs.indexOf(e.target);if(n>=0)wave(n)};setTimeout(()=>wave(51),400)`},

{id:'meteors',cat:'Backgrounds',name:'Meteor grid',note:'Shooting stars cross a faint grid behind a headline.',
html:`<div class="mt"><i></i><i></i><i></i><i></i><i></i><b>Launch day</b></div>`,
css:`.mt{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:#07080f;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:28px 28px}
.mt b{position:relative;color:#fff;font:800 30px system-ui}
.mt i{position:absolute;top:-10px;width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:0 0 8px 2px rgba(255,255,255,.6);animation:mtf 3s linear infinite}
.mt i::after{content:"";position:absolute;top:1px;left:2px;width:90px;height:1px;background:linear-gradient(90deg,#fff,transparent)}
.mt i:nth-child(1){left:30%}.mt i:nth-child(2){left:55%;animation-delay:1.1s;animation-duration:2.6s}.mt i:nth-child(3){left:80%;animation-delay:2s}.mt i:nth-child(4){left:95%;animation-delay:.6s;animation-duration:3.4s}.mt i:nth-child(5){left:65%;animation-delay:1.7s;animation-duration:2.2s}
@keyframes mtf{from{transform:rotate(215deg) translateX(0);opacity:1}70%{opacity:1}to{transform:rotate(215deg) translateX(-420px);opacity:0}}`},

{id:'rays',cat:'Backgrounds',name:'Light rays',note:'Soft beams fall from above and sway slowly.',
html:`<div class="ry"><i></i><b>Hello, light</b></div>`,
css:`.ry{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;background:#0a0b1a}
.ry i{position:absolute;left:50%;top:0;width:900px;height:900px;margin-left:-450px;transform-origin:50% 0;background:repeating-conic-gradient(from 0deg at 50% 0%,rgba(190,212,255,.10) 0 2deg,transparent 2deg 9deg);-webkit-mask:radial-gradient(circle at 50% 0%,#000 5%,transparent 42%);mask:radial-gradient(circle at 50% 0%,#000 5%,transparent 42%);animation:rys 8s ease-in-out infinite alternate}
@keyframes rys{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.ry b{position:relative;color:#fff;font:800 30px system-ui}`},

// ---------- Gallery ----------
{id:'cardfan',cat:'Gallery',name:'Card fan',note:'A tidy stack fans out into an arc on hover or tap.',
html:`<div class="cfw"><div class="cf"><i style="--k:-2"></i><i style="--k:-1"></i><i style="--k:0"></i><i style="--k:1"></i><i style="--k:2"></i></div></div>`,
css:`.cfw{padding:30px 90px;cursor:pointer}
.cf{position:relative;width:86px;height:116px}
.cf i{position:absolute;inset:0;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.3);transform-origin:50% 150%;transform:rotate(calc(var(--k)*2deg));transition:transform .55s cubic-bezier(.3,1.3,.4,1)}
.cf i:nth-child(1){background:#1d2bd8}.cf i:nth-child(2){background:#5ee7ff}.cf i:nth-child(3){background:#ffd23a}.cf i:nth-child(4){background:#ff5a36}.cf i:nth-child(5){background:#12a150}
.cfw:hover .cf i,.cfw.on .cf i{transform:rotate(calc(var(--k)*15deg)) translateY(-8px)}`,
js:`const w=root.querySelector('.cfw');w.onclick=()=>w.classList.toggle('on')`},

{id:'skewdrag',cat:'Gallery',name:'Velocity skew drag',note:'Throw the strip: it leans with speed and glides to a stop.',
html:`<div class="vs"><div class="vs-t"></div></div>`,
css:`.vs{width:100%;overflow:hidden;cursor:grab;touch-action:pan-y;user-select:none}
.vs-t{display:flex;gap:10px;width:max-content;padding:10px 0;will-change:transform}
.vs-t i{width:90px;height:110px;border-radius:12px;flex:none}`,
js:`const v=root.querySelector('.vs'),t=v.querySelector('.vs-t');t.innerHTML=Array.from({length:9},(_,i)=>'<i style="background:hsl('+(225+i*22)+' 80% 58%)"></i>').join('');let x=0,vel=0,on=false,lx=0;v.onpointerdown=e=>{on=true;lx=e.clientX;v.setPointerCapture(e.pointerId)};v.onpointermove=e=>{if(!on)return;vel=e.clientX-lx;lx=e.clientX;x+=vel};v.onpointerup=()=>on=false;(function loop(){if(!root.isConnected)return;const min=Math.min(0,v.clientWidth-t.scrollWidth);if(!on){x+=vel;vel*=.94;if(x>0)x+=(0-x)*.15;if(x<min)x+=(min-x)*.15}t.style.transform='translateX('+x+'px) skewX('+Math.max(-14,Math.min(14,-vel*.7))+'deg)';if(on)vel*=.8;requestAnimationFrame(loop)})()`},

{id:'iris',cat:'Gallery',name:'Iris wipe',note:'Click anywhere: the next slide opens as a circle from that point.',
html:`<div class="iw"></div>`,
css:`.iw{position:absolute;inset:0;cursor:pointer}
.iw div{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font:800 32px system-ui;transition:clip-path .75s cubic-bezier(.6,0,.2,1)}`,
js:`const w=root.querySelector('.iw'),sl=[['Morning','#1d2bd8'],['Noon','#ff5a36'],['Dusk','#6b2fd8'],['Night','#0b0c16']];let k=0;const mk=(s,clip)=>{const d=document.createElement('div');d.textContent=s[0];d.style.background=s[1];if(clip)d.style.clipPath=clip;w.appendChild(d);return d};mk(sl[0]);w.onclick=e=>{const r=w.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;k=(k+1)%sl.length;const d=mk(sl[k],'circle(0px at '+x+'px '+y+'px)');void d.offsetWidth;d.style.clipPath='circle(150% at '+x+'px '+y+'px)';setTimeout(()=>{while(w.children.length>1)w.firstChild.remove()},800)}`},

{id:'perspmarquee',cat:'Gallery',name:'Perspective marquee',note:'Big outlined words slide past on a tilted 3D plane.',
html:`<div class="pm"><div class="pm-r"><div class="pm-t"><span>Motion</span><span>Shelf</span><span>Motion</span><span>Shelf</span><span>Motion</span><span>Shelf</span><span>Motion</span><span>Shelf</span></div><div class="pm-t rv"><span>Shelf</span><span>Motion</span><span>Shelf</span><span>Motion</span><span>Shelf</span><span>Motion</span><span>Shelf</span><span>Motion</span></div></div></div>`,
css:`.pm{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;perspective:500px;-webkit-mask:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent);mask:linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent)}
.pm-r{transform:rotateX(50deg) rotateZ(-14deg)}
.pm-t{display:flex;width:max-content;font:900 50px/1.05 system-ui;white-space:nowrap;animation:pmm 9s linear infinite}
.pm-t.rv{animation-direction:reverse}
.pm-t span{padding-right:22px}.pm-t span:nth-child(odd){color:transparent;-webkit-text-stroke:1.5px #4a57ff}
@keyframes pmm{to{transform:translateX(-50%)}}`}
);
