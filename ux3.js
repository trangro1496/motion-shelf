// UX laws, part 3
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws'].includes(e.cat)).length,0,

UXL('pragnanz',"Law of Prägnanz",'People read shapes in the simplest form they can. Before: a busy icon made of many pieces. After: two plain shapes that read as Home at a glance.',
`<div class="u21"><div class="u21-m"><i class="t" style="left:4px;top:2px;width:22px;height:16px;background:#ff5a36;--u21r:-8deg"></i><i class="t" style="left:22px;top:0;width:24px;height:18px;background:#7d88ff;--u21r:6deg"></i><i class="t" style="left:40px;top:4px;width:22px;height:16px;background:#ffb020;--u21r:-4deg"></i><i style="left:48px;top:0;width:6px;height:12px;background:#9a9db8;--u21r:10deg"></i><i style="left:6px;top:20px;width:18px;height:12px;background:#22c08a;border-radius:3px;--u21r:4deg"></i><i style="left:26px;top:22px;width:14px;height:10px;background:#ff8a6a;border-radius:50%;--u21r:-6deg"></i><i style="left:42px;top:20px;width:18px;height:14px;background:#3b4bff;border-radius:2px 8px;--u21r:8deg"></i><i style="left:4px;top:34px;width:14px;height:20px;background:#7d88ff;border-radius:6px 1px;--u21r:-3deg"></i><i style="left:20px;top:36px;width:12px;height:18px;background:#eef0fb;--u21r:5deg"></i><i style="left:34px;top:34px;width:12px;height:10px;background:#ffb020;border-radius:50%;--u21r:-10deg"></i><i style="left:48px;top:36px;width:14px;height:18px;background:#ff5a36;border-radius:1px 7px;--u21r:3deg"></i><i style="left:30px;top:48px;width:20px;height:8px;background:#22c08a;border-radius:4px;--u21r:-2deg"></i></div><b class="u21-l">What is it?</b></div>`,
`<div class="u21"><div class="u21-m"><i class="u21-tri"></i><i class="u21-sq"></i><i class="u21-dr"></i></div><b class="u21-l">Home, at a glance</b></div>`,
`.u21{position:relative;align-self:stretch;flex:1}
.u21-m{position:absolute;left:50%;top:44%;width:64px;height:58px;margin:-29px 0 0 -32px}
.u21-m i{position:absolute;display:block}
.u21-m .t{clip-path:polygon(50% 0,100% 100%,0 100%)}
.uxv-b .u21-m i{transform:rotate(var(--u21r));animation:u21xj 2.6s ease-in-out infinite}
.uxv-b .u21-m i:nth-child(2n){animation-duration:1.9s}.uxv-b .u21-m i:nth-child(3n){animation-duration:3.1s}
@keyframes u21xj{0%,100%{transform:rotate(var(--u21r)) translate(0,0)}50%{transform:rotate(calc(var(--u21r)*-1)) translate(3px,-2px)}}
.u21-l{position:absolute;left:0;right:0;bottom:0;text-align:center;font:600 10px system-ui}
.uxv-b .u21-l{color:#ff8a6a}
.uxv-a .u21-l{color:#5fe0a8;animation:u21xl 4s ease infinite}
.u21-tri{left:2px;top:0;width:60px;height:26px;background:#7d88ff;clip-path:polygon(50% 0,100% 100%,0 100%);animation:u21xt 4s ease infinite}
.u21-sq{left:10px;top:26px;width:44px;height:32px;background:#3b4bff;border-radius:0 0 4px 4px;animation:u21xs 4s ease infinite}
.u21-dr{left:27px;top:40px;width:10px;height:18px;background:#eef0fb;border-radius:3px 3px 0 0;transform-origin:bottom;animation:u21xd 4s ease infinite}
@keyframes u21xt{0%,8%{transform:translateY(-30px);opacity:0}24%{transform:translateY(3px);opacity:1}30%,86%{transform:none;opacity:1}100%{transform:none;opacity:0}}
@keyframes u21xs{0%,8%{transform:translateY(26px);opacity:0}24%{transform:translateY(-3px);opacity:1}30%,86%{transform:none;opacity:1}100%{transform:none;opacity:0}}
@keyframes u21xd{0%,30%{transform:scaleY(0)}42%,86%{transform:none;opacity:1}100%{transform:none;opacity:0}}
@keyframes u21xl{0%,40%{opacity:0;transform:translateY(4px)}50%,86%{opacity:1;transform:none}100%{opacity:0}}`,
''),

UXL('continuity',"Law of continuity",'The eye follows lines and curves. Before: steps scattered, so the eye hunts for the next one. After: steps on one line that the eye simply follows.',
`<div class="u22"><i class="u22-d" style="left:14%;top:24%">1</i><i class="u22-d" style="left:76%;top:16%">2</i><i class="u22-d" style="left:28%;top:68%">3</i><i class="u22-d" style="left:84%;top:60%">4</i><b class="u22-g" style="left:14%;top:24%"></b><small class="u22-l">Eye hunts for the next</small></div>`,
`<div class="u22"><span class="u22-ln"><span class="u22-f"></span></span><i class="u22-d" style="left:12%;top:46%">1</i><i class="u22-d" style="left:37%;top:46%">2</i><i class="u22-d" style="left:62%;top:46%">3</i><i class="u22-d" style="left:87%;top:46%">4</i><b class="u22-g" style="left:12%;top:46%"></b><small class="u22-l">Eye follows the line</small></div>`,
`.u22{position:relative;align-self:stretch;flex:1}
.u22-d{position:absolute;z-index:1;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;display:grid;place-items:center;box-sizing:border-box;font:700 9px system-ui;font-style:normal;background:#1b1e3a;color:#9a9db8;border:1.5px solid #ffffff22;transition:background .3s,color .3s,border-color .3s}
.u22-d.on{background:#3b4bff;color:#fff;border-color:#7d88ff}
.u22-g{position:absolute;z-index:2;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;box-sizing:border-box;border:2px solid #ffb020;box-shadow:0 0 10px #ffb02066}
.uxv-b .u22-g{transition:left .42s ease-in-out,top .42s ease-in-out}
.uxv-a .u22-g{transition:left .55s cubic-bezier(.4,0,.2,1),top .55s cubic-bezier(.4,0,.2,1)}
.u22-ln{position:absolute;left:12%;right:13%;top:46%;height:3px;margin-top:-1.5px;background:#ffffff18;border-radius:2px}
.u22-f{position:absolute;left:0;top:0;bottom:0;width:0;background:#7d88ff;border-radius:2px;transition:width .55s cubic-bezier(.4,0,.2,1)}
.u22-l{position:absolute;left:0;right:0;bottom:0;text-align:center;font-size:9.5px}
.uxv-b .u22-l{color:#ff8a6a}.uxv-a .u22-l{color:#5fe0a8}`,
`const run=(sel,decoy,gap)=>{const box=root.querySelector(sel+' .u22'),ds=[].slice.call(box.querySelectorAll('.u22-d')),g=box.querySelector('.u22-g'),f=box.querySelector('.u22-f');let i=0;
const to=(x,y)=>{g.style.left=x;g.style.top=y};
const tick=()=>{if(!root.isConnected)return;
if(i>=ds.length){setTimeout(()=>{if(!root.isConnected)return;ds.forEach(d=>d.classList.remove('on'));if(f)f.style.width='0';i=0;to(ds[0].style.left,ds[0].style.top);setTimeout(tick,700)},1200);return}
const d=ds[i];
const land=()=>{if(!root.isConnected)return;to(d.style.left,d.style.top);setTimeout(()=>{d.classList.add('on');if(f)f.style.width=(i/(ds.length-1)*100)+'%';i++;setTimeout(tick,gap)},decoy?450:550)};
if(decoy&&i>0){to((15+Math.random()*70)+'%',(15+Math.random()*60)+'%');setTimeout(land,520)}else land()};
tick()};
run('.uxv-b',1,250);run('.uxv-a',0,150)`),

UXL('figureground',"Figure–ground",'We split a scene into a subject and its background. Before: a dialog in the same colours as the page. After: the page dims and the dialog comes forward.',
`<div class="u23"><div class="u23-sc"><div class="u23-pg"><i></i><i></i><i></i><i></i><i></i></div><div class="u23-ov"></div><div class="u23-dl"><b>Delete file?</b><span><u>Cancel</u><u>Delete</u></span></div></div><small class="u23-l">Dialog blends in</small></div>`,
`<div class="u23"><div class="u23-sc"><div class="u23-pg"><i></i><i></i><i></i><i></i><i></i></div><div class="u23-ov"></div><div class="u23-dl"><b>Delete file?</b><span><u>Cancel</u><u>Delete</u></span></div></div><small class="u23-l">Dialog stands out</small></div>`,
`.u23{position:relative;align-self:stretch;flex:1;display:flex;flex-direction:column;gap:4px}
.u23-sc{position:relative;flex:1;min-height:0;border-radius:8px;overflow:hidden}
.u23-pg{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:4px;padding:4px}
.u23-pg i{border-radius:4px;background:#2a2f5c}
.u23-pg i:nth-child(1){grid-column:span 2;background:#3b4bff55}
.u23-pg i:nth-child(3),.u23-pg i:nth-child(4){background:#353a6e}
.u23-ov{position:absolute;inset:0;opacity:0}
.uxv-a .u23-ov{background:#05060fb8;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);animation:u23xo 4.5s ease infinite}
.u23-dl{position:absolute;left:10%;right:10%;top:50%;padding:8px 6px 6px;border-radius:8px;text-align:center;opacity:0;transform:translateY(-50%)}
.u23-dl b{display:block;font:600 10px system-ui;margin-bottom:6px}
.u23-dl span{display:flex;gap:4px}
.u23-dl u{flex:1;text-decoration:none;padding:3px 0;border-radius:5px;font:600 9px system-ui}
.uxv-b .u23-dl{background:#2a2f5c;color:#9a9db8;animation:u23xb 4.5s ease infinite}
.uxv-b .u23-dl u{background:#353a6e}
.uxv-a .u23-dl{background:#f4f5fb;color:#14152a;box-shadow:0 10px 24px #000a;animation:u23xa 4.5s cubic-bezier(.3,1.3,.5,1) infinite}
.uxv-a .u23-dl u{background:#e3e5f2}
.uxv-a .u23-dl u+u{background:#ff5a36;color:#fff}
.u23-l{text-align:center;font-size:9.5px}
.uxv-b .u23-l{color:#ff8a6a}.uxv-a .u23-l{color:#5fe0a8}
@keyframes u23xo{0%,12%{opacity:0}26%,82%{opacity:1}94%,100%{opacity:0}}
@keyframes u23xa{0%,14%{opacity:0;transform:translateY(-50%) scale(.85)}28%,82%{opacity:1;transform:translateY(-50%) scale(1)}94%,100%{opacity:0;transform:translateY(-50%) scale(.95)}}
@keyframes u23xb{0%,14%{opacity:0}28%,82%{opacity:1}94%,100%{opacity:0}}`,
''),

UXL('chunking',"Chunking",'Grouping content into chunks makes it easier to take in. Before: nine fields on one long page. After: three short steps of three fields each.',
`<div class="u24"><div class="u24-sc"><div class="u24-ls">`+['Name','Email','Phone','Street','City','Zip code','Card','Expiry','CVC'].map(t=>'<p class="u24-fd"><span>'+t+'</span><i></i></p>').join('')+`</div><i class="u24-sb"></i></div><small class="u24-l">9 fields, one long page</small></div>`,
`<div class="u24"><div class="u24-st"><i class="on">1</i><b></b><i>2</i><b></b><i>3</i></div><div class="u24-sc"><div class="u24-tr">`+[['Contact','Name','Email','Phone'],['Address','Street','City','Zip code'],['Payment','Card','Expiry','CVC']].map(a=>'<div class="u24-pn"><h6>'+a[0]+'</h6>'+a.slice(1).map(t=>'<p class="u24-fd"><span>'+t+'</span><i></i></p>').join('')+'</div>').join('')+`</div></div><small class="u24-l">Step 1 of 3</small></div>`,
`.u24{position:relative;align-self:stretch;flex:1;display:flex;flex-direction:column;gap:4px;min-height:0}
.u24-sc{position:relative;flex:1;min-height:0;background:#f4f5fb;border-radius:8px;overflow:hidden;color:#14152a}
.u24-ls{position:absolute;left:0;right:0;top:0;padding:6px 10px 6px 8px;animation:u24xs 5s ease-in-out infinite}
@keyframes u24xs{0%,10%{transform:none}80%,90%{transform:translateY(-50%)}100%{transform:none}}
.u24-fd{margin:0 0 3px}
.u24-fd span{display:block;font:600 7px/9px system-ui;color:#6b6f8e}
.u24-fd i{position:relative;display:block;height:9px;border-radius:3px;background:#e3e5f2;border:1px solid #d3d6e8;box-sizing:border-box;overflow:hidden}
.u24-sb{position:absolute;right:2px;top:4px;width:3px;height:22%;border-radius:2px;background:#14152a44;animation:u24xb 5s ease-in-out infinite}
@keyframes u24xb{0%,10%{transform:none}80%,90%{transform:translateY(320%)}100%{transform:none}}
.u24-st{display:flex;align-items:center;gap:3px;padding:0 4px;margin-top:6px}
.u24-st i{flex:none;width:14px;height:14px;border-radius:50%;display:grid;place-items:center;box-sizing:border-box;font:700 8px system-ui;font-style:normal;background:#1b1e3a;color:#9a9db8;border:1px solid #ffffff22;transition:.3s}
.u24-st i.on{background:#3b4bff;color:#fff;border-color:#7d88ff}
.u24-st b{flex:1;height:2px;background:#ffffff18;border-radius:1px;transition:background .3s}
.u24-st b.on{background:#7d88ff}
.u24-tr{position:absolute;left:0;top:0;bottom:0;display:flex;width:300%;transition:transform .5s cubic-bezier(.4,0,.2,1)}
.u24-pn{flex:1;min-width:0;padding:5px 8px;box-sizing:border-box}
.u24-pn h6{margin:0 0 3px;font:700 9px system-ui}
.u24-pn .u24-fd i:after{content:'';position:absolute;left:0;top:0;bottom:0;width:0;background:#7d88ff66}
.u24-pn.go .u24-fd i:after{animation:u24xf .35s ease forwards}
.u24-pn.go .u24-fd:nth-of-type(2) i:after{animation-delay:.35s}
.u24-pn.go .u24-fd:nth-of-type(3) i:after{animation-delay:.7s}
@keyframes u24xf{to{width:100%}}
.u24-l{text-align:center;font-size:9.5px}
.uxv-b .u24-l{color:#ff8a6a}.uxv-a .u24-l{color:#5fe0a8}`,
`const box=root.querySelector('.uxv-a .u24'),tr=box.querySelector('.u24-tr'),ps=box.querySelectorAll('.u24-pn'),is=box.querySelectorAll('.u24-st i'),bs=box.querySelectorAll('.u24-st b'),l=box.querySelector('.u24-l');let s=0;
const go=()=>{if(!root.isConnected)return;
if(s<3){tr.style.transform='translateX('+(-s*100/3)+'%)';is.forEach((x,k)=>x.classList.toggle('on',k<=s));bs.forEach((x,k)=>x.classList.toggle('on',k<s));ps.forEach((p,k)=>p.classList.toggle('go',k===s));l.textContent='Step '+(s+1)+' of 3';s++;setTimeout(go,1500)}
else{l.textContent='All done';s=0;setTimeout(()=>{if(!root.isConnected)return;ps.forEach(p=>p.classList.remove('go'));setTimeout(go,300)},1200)}};
go()`),

UXL('choiceoverload',"Choice overload",'Too many options make people stall or leave. Before: 24 look-alike plans to compare. After: three clear plans, picked in a second.',
'<div class="u25"><div class="u25-g">'+'<i><b></b><b></b></i>'.repeat(24)+'</div><small class="u25-l">Comparing…</small></div>',
`<div class="u25"><div class="u25-c"><i><b>Basic</b>$4</i><i><b>Plus</b>$8</i><i><b>Pro</b>$15</i></div><small class="u25-l">3 clear options</small></div>`,
`.u25{position:relative;align-self:stretch;flex:1;display:flex;flex-direction:column;justify-content:center;gap:7px}
.u25-g{display:grid;grid-template-columns:repeat(6,1fr);gap:3px}
.u25-g i{height:17px;border-radius:3px;background:#1b1e3a;border:1px solid #ffffff14;padding:3px;box-sizing:border-box;display:flex;flex-direction:column;gap:2px;transition:background .15s,border-color .15s}
.u25-g b{display:block;height:2px;border-radius:1px;background:#ffffff2a}
.u25-g b+b{width:60%}
.u25-g i.on{background:#3b4bff55;border-color:#7d88ff}
.u25-c{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:6px}
.u25-c i{position:relative;font:700 11px system-ui;font-style:normal;text-align:center;padding:12px 2px 10px;border-radius:8px;background:#1b1e3a;border:1.5px solid #ffffff14;color:#eef0fb;transition:transform .25s,border-color .25s,background .25s}
.u25-c b{display:block;font:500 9px system-ui;color:#9a9db8;margin-bottom:3px}
.u25-c i.on{border-color:#7d88ff;transform:translateY(-2px)}
.u25-c i.pick{border-color:#22c08a;background:#22c08a22}
.u25-c i.pick:after{content:'✓';position:absolute;top:-6px;right:-4px;width:14px;height:14px;border-radius:50%;background:#22c08a;color:#fff;font:700 9px/14px system-ui}
.u25-l{text-align:center;font-size:9.5px;min-height:12px}
.uxv-b .u25-l{color:#ff8a6a}.uxv-a .u25-l{color:#5fe0a8}`,
`const bt=root.querySelector('.uxv-b .u25'),ti=bt.querySelectorAll('.u25-g i'),bl=bt.querySelector('.u25-l');let n=0,last=-1;
const b=()=>{if(!root.isConnected)return;if(last>=0)ti[last].classList.remove('on');
if(n<14){let k;do k=Math.floor(Math.random()*ti.length);while(k===last);ti[k].classList.add('on');last=k;n++;bl.textContent='Compared '+n+' of 24…';setTimeout(b,320)}
else{last=-1;n=0;bl.textContent='Gave up and left';setTimeout(b,1600)}};b();
const at=root.querySelector('.uxv-a .u25'),ci=at.querySelectorAll('.u25-c i'),al=at.querySelector('.u25-l');let s=0;
const a=()=>{if(!root.isConnected)return;ci.forEach(x=>x.classList.remove('on'));
if(s<2){ci[s].classList.add('on');al.textContent='Comparing 3…';s++;setTimeout(a,550)}
else if(s===2){ci[1].classList.add('pick');al.textContent='Chosen in 1 s';s++;setTimeout(a,2600)}
else{ci[1].classList.remove('pick');al.textContent='3 clear options';s=0;setTimeout(a,800)}};a()`),

UXL('cognitiveload',"Cognitive load",'Every extra thing to read uses up working memory. Before: six flickering numbers fight for attention. After: one key number and its trend.',
`<div class="u26"><div class="u26-k"><i data-u26="k"><em>Revenue</em><b>12.4k</b><s>▲2.1</s></i><i data-u26="k" class="u26-bk"><em>Users</em><b>8.1k</b><s>▼0.4</s></i><i data-u26="%"><em>CTR</em><b>3.2%</b><s>▲1.0</s></i><i data-u26="%" class="u26-bk"><em>Churn</em><b>4.8%</b><s>▲0.3</s></i><i data-u26="k"><em>ARPU</em><b>1.5k</b><s>▼1.2</s></i><i data-u26="%"><em>NPS</em><b>41%</b><s>▲3.3</s></i></div><small class="u26-l">What matters here?</small></div>`,
`<div class="u26"><div class="u26-one"><em>Revenue this week</em><b class="u26-n">$12.4k</b><span class="u26-up">+8% vs last week</span><svg class="u26-sp" viewBox="0 0 100 22"><path pathLength="100" d="M2 19 L15 16 L28 17 L42 11 L56 13 L70 7 L84 8 L98 3"/></svg></div><small class="u26-l">One number, one trend</small></div>`,
`.u26{position:relative;align-self:stretch;flex:1;display:flex;flex-direction:column;justify-content:center;gap:6px}
.u26-k{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.u26-k i{font-style:normal;background:#1b1e3a;border-radius:5px;padding:3px 4px;border:1px solid #ffffff10;min-width:0;overflow:hidden}
.u26-k em{display:block;font:500 7px system-ui;font-style:normal;color:#9a9db8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.u26-k b{display:block;font:700 10px system-ui;white-space:nowrap}
.u26-k s{display:block;text-decoration:none;font:700 7px system-ui;color:#5fe0a8}
.u26-k i:nth-child(1) b{color:#ff8a6a}.u26-k i:nth-child(2) b{color:#7d88ff}.u26-k i:nth-child(3) b{color:#ffb020}.u26-k i:nth-child(4) b{color:#5fe0a8}.u26-k i:nth-child(5) b{color:#eef0fb}.u26-k i:nth-child(6) b{color:#ff5a36}
.u26-k i.u26-bk{animation:u26xb .8s steps(2) infinite}
@keyframes u26xb{50%{border-color:#ff5a36}}
.u26-one{background:#1b1e3a;border-radius:10px;padding:8px 10px;border:1px solid #ffffff10;margin-top:6px}
.u26-one em{display:block;font:500 8.5px system-ui;font-style:normal;color:#9a9db8}
.u26-n{display:block;font:700 20px system-ui;letter-spacing:-.02em;margin:1px 0}
.u26-up{display:block;font:600 8.5px system-ui;color:#5fe0a8}
.u26-sp{display:block;width:100%;height:auto;margin-top:4px}
.u26-sp path{fill:none;stroke:#7d88ff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100;animation:u26xs 4.5s ease infinite}
@keyframes u26xs{0%,10%{stroke-dashoffset:100;opacity:1}55%,90%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
.u26-l{text-align:center;font-size:9.5px}
.uxv-b .u26-l{color:#ff8a6a}.uxv-a .u26-l{color:#5fe0a8}`,
`const ks=root.querySelectorAll('.uxv-b .u26-k i');
const f=()=>{if(!root.isConnected)return;ks.forEach(k=>{if(Math.random()<.5){const b=k.querySelector('b'),s=k.querySelector('s'),v=Math.random(),up=Math.random()<.5;b.textContent=k.dataset.u26==='%'?(1+v*9).toFixed(1)+'%':(1+v*30).toFixed(1)+'k';s.textContent=(up?'▲':'▼')+(Math.random()*9).toFixed(1);s.style.color=up?'#5fe0a8':'#ff8a6a'}});setTimeout(f,380)};f();
const n=root.querySelector('.uxv-a .u26-n');let t0=0;
const c=t=>{if(!root.isConnected)return;if(!t0)t0=t;const k=((t-t0)%4500)/4500,e=Math.min(1,Math.max(0,(k-.1)/.45)),v=12.4*(1-Math.pow(1-e,3));n.textContent='$'+v.toFixed(1)+'k';requestAnimationFrame(c)};requestAnimationFrame(c)`),

UXL('selectiveattention',"Selective attention",'People focus on their goal and skip what looks like noise. Before: an urgent notice styled like an ad gets skipped. After: the same notice sits in the content and gets read.',
`<div class="u27"><div class="u27-sc"><i style="top:10%"></i><i style="top:30%"></i><i style="top:50%"></i><i style="top:70%"></i><i style="top:90%"></i><div class="u27-ad"><b>Card expires Friday!</b><u>Update</u></div><span class="u27-g"></span></div><small class="u27-l">Looks like an ad: skipped</small></div>`,
`<div class="u27"><div class="u27-sc"><div class="u27-nt"><b>Card expires Fri</b><u>Update</u></div><i style="top:52%"></i><i style="top:70%"></i><i style="top:88%"></i><span class="u27-g"></span></div><small class="u27-l">Part of the content: read</small></div>`,
`.u27{position:relative;align-self:stretch;flex:1;display:flex;flex-direction:column;gap:4px}
.u27-sc{position:relative;flex:1;min-height:0;background:#f4f5fb;border-radius:8px;overflow:hidden;color:#14152a}
.u27-sc>i{position:absolute;left:6%;height:4px;margin-top:-2px;border-radius:2px;background:#14152a30}
.uxv-b .u27-sc>i{width:54%}.uxv-a .u27-sc>i{width:86%}
.u27-sc>i:nth-of-type(2n){width:46%}.uxv-a .u27-sc>i:nth-of-type(2n){width:72%}
.u27-ad{position:absolute;right:5%;top:8%;bottom:8%;width:30%;border-radius:6px;background:linear-gradient(160deg,#ff5a36,#ff3d8b 60%,#ffb020);color:#fff;padding:4px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;animation:u27xa 1s steps(2) infinite}
.u27-ad b{font:800 8px/1.15 system-ui;text-transform:uppercase}
.u27-ad u,.u27-nt u{text-decoration:none;font:700 7.5px system-ui;border-radius:99px;padding:2px 4px;text-align:center}
.u27-ad u{background:#fff;color:#ff3d8b}
@keyframes u27xa{50%{filter:saturate(1.6) brightness(1.15)}}
.u27-nt{position:absolute;left:5%;right:5%;top:8%;height:28%;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:4px;padding:0 6px;border-radius:6px;background:#e6e9ff;border-left:3px solid #3b4bff;animation:u27xn 5s linear infinite}
.u27-nt b{font:600 8.5px system-ui;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.u27-nt u{background:#3b4bff;color:#fff;flex:none}
@keyframes u27xn{0%,8%{box-shadow:0 0 0 0 #22c08a00}14%,92%{box-shadow:0 0 0 2px #22c08a}100%{box-shadow:0 0 0 0 #22c08a00}}
.u27-g{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid #ffb020;background:#ffb02033;box-sizing:border-box;z-index:2}
.uxv-b .u27-g{animation:u27xb 5s linear infinite}
.uxv-a .u27-g{animation:u27xg 5s linear infinite}
@keyframes u27xb{0%{left:8%;top:10%;opacity:1}14%{left:56%;top:10%}16%{left:8%;top:30%}30%{left:52%;top:30%}32%{left:8%;top:50%}46%{left:56%;top:50%}48%{left:8%;top:70%}62%{left:52%;top:70%}64%{left:8%;top:90%}78%{left:56%;top:90%;opacity:1}90%,100%{left:56%;top:90%;opacity:0}}
@keyframes u27xg{0%{left:10%;top:22%;opacity:1}20%{left:84%;top:22%}22%{left:8%;top:52%}36%{left:90%;top:52%}38%{left:8%;top:70%}52%{left:76%;top:70%}54%{left:8%;top:88%}68%{left:90%;top:88%;opacity:1}80%,100%{left:90%;top:88%;opacity:0}}
.u27-l{text-align:center;font-size:9.5px}
.uxv-b .u27-l{color:#ff8a6a}.uxv-a .u27-l{color:#5fe0a8}`,
''),

UXL('mentalmodel',"Mental model",'People act on how they believe a thing works. Before: a switch where right means off, so the user flips it twice. After: right and green means on, as everyone expects.',
`<div class="u28"><div class="u28-sc"><div class="u28-rw"><span>Wi-Fi</span><i class="u28-sw"><b></b></i></div><p class="u28-st">Wi-Fi is off</p></div><span class="u28-f"></span><small class="u28-l"></small></div>`,
`<div class="u28"><div class="u28-sc"><div class="u28-rw"><span>Wi-Fi</span><i class="u28-sw"><b></b></i></div><p class="u28-st">Wi-Fi is off</p></div><span class="u28-f"></span><small class="u28-l"></small></div>`,
`.u28{position:relative;align-self:stretch;flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px}
.u28-sc{background:#f4f5fb;color:#14152a;border-radius:9px;padding:9px 8px 7px;margin-top:6px}
.u28-rw{display:flex;align-items:center;justify-content:space-between;font:600 11px system-ui}
.u28-sw{position:relative;flex:none;width:34px;height:20px;border-radius:99px;background:#c9ccdc;transition:background .25s}
.u28-sw b{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0004;transition:transform .25s cubic-bezier(.3,1.3,.5,1)}
.u28-sw.r b{transform:translateX(14px)}
.u28-sw.bl{background:#3b4bff}.u28-sw.gr{background:#22c08a}
.u28-st{margin:6px 0 0;font:500 9px system-ui;color:#6b6f8e}
.u28-f{position:absolute;z-index:2;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#3b4bff40;border:2px solid #3b4bff;box-sizing:border-box;box-shadow:0 0 0 1.5px #fff,0 2px 6px #0008;left:70%;top:86%;transition:left .5s ease,top .5s ease,transform .12s;pointer-events:none}
.u28-f.tap{transform:scale(.7)}
.u28-l{text-align:center;font-size:9.5px;min-height:12px}
.uxv-b .u28-l{color:#ff8a6a}.uxv-a .u28-l{color:#5fe0a8}`,
`const play=(sel,list)=>{const box=root.querySelector(sel+' .u28'),k={sw:box.querySelector('.u28-sw'),st:box.querySelector('.u28-st'),f:box.querySelector('.u28-f'),l:box.querySelector('.u28-l')};
k.rest=()=>{k.f.style.left='70%';k.f.style.top='86%'};
k.aim=()=>{let x=k.sw.offsetWidth/2,y=k.sw.offsetHeight/2,e=k.sw;while(e&&e!==box){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}k.f.style.left=x+'px';k.f.style.top=y+'px'};
let i=0;const nx=()=>{if(!root.isConnected)return;const s=list[i];i=(i+1)%list.length;s[1](k);setTimeout(nx,s[0])};nx()};
play('.uxv-b',[[800,k=>{k.sw.className='u28-sw r bl';k.st.textContent='Wi-Fi is off';k.l.textContent='';k.rest()}],[600,k=>k.aim()],
[150,k=>{k.f.classList.add('tap');k.sw.className='u28-sw';k.st.textContent='Wi-Fi is on'}],[1000,k=>{k.f.classList.remove('tap');k.l.textContent='Left and grey: off?'}],
[150,k=>{k.f.classList.add('tap');k.sw.className='u28-sw r bl';k.st.textContent='Wi-Fi is off'}],[1800,k=>{k.f.classList.remove('tap');k.l.textContent='Wanted on, got off'}]]);
play('.uxv-a',[[800,k=>{k.sw.className='u28-sw';k.st.textContent='Wi-Fi is off';k.l.textContent='';k.rest()}],[600,k=>k.aim()],
[150,k=>{k.f.classList.add('tap');k.sw.className='u28-sw r gr';k.st.textContent='Wi-Fi is on'}],[2800,k=>{k.f.classList.remove('tap');k.l.textContent='Right and green: on'}]])`),

UXL('flow',"Flow",'Deep focus needs a task with no interruptions. Before: popups break the writing again and again. After: alerts wait quietly and the writing flows.',
`<div class="u29"><div class="u29-sc"><i></i><i></i><i></i><i></i><i></i><div class="u29-pop"></div></div><small class="u29-l">0 words</small></div>`,
`<div class="u29"><div class="u29-sc"><i></i><i></i><i></i><i></i><i></i><span class="u29-dot"></span></div><small class="u29-l">0 words</small></div>`,
`.u29{position:relative;align-self:stretch;flex:1;display:flex;flex-direction:column;gap:4px}
.u29-sc{position:relative;flex:1;min-height:0;background:#f4f5fb;border-radius:8px;padding:12px 10px;margin-top:6px;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;overflow:hidden}
.u29-sc>i{display:block;flex:none;height:5px;width:0;border-radius:3px;background:#14152a40}
.u29-sc>i.cur{box-shadow:2px 0 0 #3b4bff}
.u29-pop{position:absolute;left:8%;right:8%;top:50%;padding:8px 4px;border-radius:8px;background:#14152a;color:#fff;font:600 9px system-ui;text-align:center;box-shadow:0 6px 16px #0008;opacity:0;transform:translateY(-50%) scale(.8);transition:opacity .2s,transform .2s cubic-bezier(.3,1.4,.5,1)}
.u29-pop.on{opacity:1;transform:translateY(-50%) scale(1)}
.u29-dot{position:absolute;right:6px;bottom:6px;min-width:12px;height:12px;padding:0 3px;box-sizing:border-box;border-radius:6px;background:#9a9db8;color:#fff;font:700 8px/12px system-ui;text-align:center;opacity:0;transition:opacity .4s}
.u29-dot.on{opacity:.85}
.u29-l{text-align:center;font-size:9.5px;white-space:nowrap}
.uxv-b .u29-l{color:#ff8a6a}.uxv-a .u29-l{color:#5fe0a8}`,
`const run=(sel,quiet)=>{const box=root.querySelector(sel+' .u29'),ls=box.querySelectorAll('.u29-sc>i'),pop=box.querySelector('.u29-pop'),dot=box.querySelector('.u29-dot'),l=box.querySelector('.u29-l');
const max=[92,80,96,70,55],msgs=['Enjoying it? Rate us','New: dark mode!','Turn on alerts?'],at=[8,20,32];
let li=0,w=0,words=0,tick=0,pings=0,pause=0;
const say=()=>{l.textContent=words+' words · '+pings+(quiet?' held':pings===1?' break':' breaks')};
const st=()=>{if(!root.isConnected)return;
if(pause>0){pause--;if(!pause)pop.classList.remove('on');setTimeout(st,90);return}
if(li<ls.length){tick++;
if(at.indexOf(tick)>=0){pings++;if(quiet){dot.textContent=pings;dot.classList.add('on')}else{pop.textContent=msgs[pings-1];pop.classList.add('on');ls.forEach(x=>x.classList.remove('cur'));pause=8;say();setTimeout(st,90);return}}
w+=10;words++;ls.forEach((x,k)=>x.classList.toggle('cur',k===li));ls[li].style.width=Math.min(w,max[li])+'%';if(w>=max[li]){li++;w=0}say();setTimeout(st,90)}
else{ls.forEach(x=>x.classList.remove('cur'));setTimeout(()=>{if(!root.isConnected)return;ls.forEach(x=>x.style.width='0');if(dot)dot.classList.remove('on');li=w=words=tick=pings=0;say();setTimeout(st,300)},1400)}};
say();st()};
run('.uxv-b',0);run('.uxv-a',1)`),

UXL('activeuser',"Paradox of the active user",'Users skip manuals and start using the product right away. Before: a tutorial gets skipped and the user is lost. After: a hint appears in place, at the moment it is needed.',
`<div class="u30"><div class="u30-sc"><p class="u30-e">No tasks yet</p><i class="u30-pl">+</i><div class="u30-tu"><b>Welcome! 1 of 4</b><span>Learn how lists, tags, filters and sync work before you start.</span><u>Skip</u></div></div><span class="u30-f"></span><small class="u30-l"></small></div>`,
`<div class="u30"><div class="u30-sc"><p class="u30-e">No tasks yet</p><div class="u30-rw">Buy milk</div><span class="u30-h">Tap + to add a task</span><i class="u30-pl">+</i></div><span class="u30-f"></span><small class="u30-l"></small></div>`,
`.u30{position:relative;align-self:stretch;flex:1;display:flex;flex-direction:column;gap:4px}
.u30-sc{position:relative;flex:1;min-height:0;background:#f4f5fb;color:#14152a;border-radius:8px;padding:8px;margin-top:6px;box-sizing:border-box;overflow:hidden}
.u30-e{margin:0;font:500 9px system-ui;color:#6b6f8e;transition:opacity .3s}
.u30-pl{position:absolute;display:grid;place-items:center;border-radius:50%;font-style:normal;color:#fff;transition:transform .12s}
.uxv-b .u30-pl{top:6px;right:6px;width:13px;height:13px;background:#c9ccdc;font:700 10px/1 system-ui}
.uxv-a .u30-pl{right:8px;bottom:8px;width:24px;height:24px;background:#3b4bff;font:500 17px/1 system-ui;box-shadow:0 3px 8px #3b4bff66}
.u30-pl.tap{transform:scale(.85)}
.u30-tu{position:absolute;inset:4px;z-index:1;background:#14152a;color:#eef0fb;border-radius:7px;padding:6px 7px;display:flex;flex-direction:column;gap:3px;transition:opacity .25s,transform .25s}
.u30-tu.off{opacity:0;transform:scale(.94)}
.u30-tu b{font:700 9px system-ui}
.u30-tu span{font:400 8px/1.3 system-ui;color:#9a9db8}
.u30-tu u{margin-top:auto;align-self:flex-end;text-decoration:none;font:600 8px system-ui;padding:2px 7px;border-radius:99px;background:#ffffff1c}
.u30-rw{position:absolute;left:8px;right:8px;top:6px;padding:5px 7px;background:#fff;border-radius:6px;font:600 9px system-ui;box-shadow:0 1px 3px #0002;opacity:0;transform:translateY(-4px);transition:opacity .3s,transform .3s}
.u30-rw.on{opacity:1;transform:none}
.u30-h{position:absolute;right:6px;bottom:38px;white-space:nowrap;background:#3b4bff;color:#fff;font:600 8px system-ui;padding:4px 6px;border-radius:6px;transition:opacity .25s;animation:u30xh 1.4s ease-in-out infinite}
.u30-h:after{content:'';position:absolute;right:12px;bottom:-4px;border:4px solid transparent;border-bottom:0;border-top-color:#3b4bff}
.u30-h.off{opacity:0}
@keyframes u30xh{50%{transform:translateY(-2px)}}
.u30-f{position:absolute;z-index:3;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#3b4bff40;border:2px solid #3b4bff;box-sizing:border-box;box-shadow:0 0 0 1.5px #fff,0 2px 6px #0008;left:30%;top:80%;transition:left .5s ease,top .5s ease,transform .12s;pointer-events:none}
.u30-f.tap{transform:scale(.7)}
.u30-l{text-align:center;font-size:9.5px;min-height:12px}
.uxv-b .u30-l{color:#ff8a6a}.uxv-a .u30-l{color:#5fe0a8}`,
`const play=(sel,list)=>{const box=root.querySelector(sel+' .u30'),k={box,f:box.querySelector('.u30-f'),l:box.querySelector('.u30-l'),pl:box.querySelector('.u30-pl'),e:box.querySelector('.u30-e'),tu:box.querySelector('.u30-tu'),rw:box.querySelector('.u30-rw'),h:box.querySelector('.u30-h')};
k.go=(x,y)=>{k.f.style.left=x;k.f.style.top=y};
k.aim=el=>{let x=el.offsetWidth/2,y=el.offsetHeight/2,e=el;while(e&&e!==box){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}k.go(x+'px',y+'px')};
let i=0;const nx=()=>{if(!root.isConnected)return;const s=list[i];i=(i+1)%list.length;s[1](k);setTimeout(nx,s[0])};nx()};
play('.uxv-b',[[700,k=>{k.tu.classList.remove('off');k.l.textContent='';k.go('30%','80%')}],[600,k=>k.aim(k.tu.querySelector('u'))],
[180,k=>{k.f.classList.add('tap');k.tu.classList.add('off')}],[700,k=>{k.f.classList.remove('tap');k.go('45%','45%');k.l.textContent='Skipped. Now what?'}],
[700,k=>k.go('20%','62%')],[700,k=>k.go('62%','30%')],[1100,k=>{k.go('40%','70%');k.l.textContent='Lost, no idea how to start'}]]);
play('.uxv-a',[[800,k=>{k.rw.classList.remove('on');k.e.style.opacity=1;k.h.classList.remove('off');k.l.textContent='';k.go('30%','80%')}],[650,k=>k.aim(k.pl)],
[160,k=>{k.f.classList.add('tap');k.pl.classList.add('tap');k.rw.classList.add('on');k.e.style.opacity=0;k.h.classList.add('off')}],
[2600,k=>{k.f.classList.remove('tap');k.pl.classList.remove('tap');k.l.textContent='Learned by doing'}]])`)
);
