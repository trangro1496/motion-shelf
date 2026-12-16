// Vibe-code fixes, part 4
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws','Vibe-code fixes'].includes(e.cat)).length,0,

VCF('animoverload',"Everything animates on scroll",'Every block fades and slides in, so the page is blank while you scroll. Fix: show content by default and animate only key elements, under 300ms.',
`<div class="v31"><div class="v31-v"><div class="v31-s"><b class="v31-k v31-h"></b><i class="v31-k"></i><i class="v31-k v31-w"></i><i class="v31-k v31-img"></i><i class="v31-k"></i><i class="v31-k v31-w"></i><i class="v31-k v31-btn">Buy</i><i class="v31-k"></i><i class="v31-k v31-img"></i><i class="v31-k"></i><i class="v31-k v31-w"></i><b class="v31-k v31-h"></b><i class="v31-k"></i><i class="v31-k v31-w"></i></div></div><small class="v31-l"></small></div>`,
`<div class="v31"><div class="v31-v"><div class="v31-s"><b class="v31-k v31-h"></b><i class="v31-k"></i><i class="v31-k v31-w"></i><i class="v31-k v31-img"></i><i class="v31-k"></i><i class="v31-k v31-w"></i><i class="v31-k v31-btn">Buy</i><i class="v31-k"></i><i class="v31-k v31-img"></i><i class="v31-k"></i><i class="v31-k v31-w"></i><b class="v31-k v31-h"></b><i class="v31-k"></i><i class="v31-k v31-w"></i></div></div><small class="v31-l"></small></div>`,
`.v31{width:100%;display:flex;flex-direction:column;align-items:center;gap:5px}
.v31-v{position:relative;width:100%;height:90px;border-radius:8px;background:#f4f5fb;overflow:hidden}
.v31-s{position:absolute;left:0;right:0;top:0;padding:8px 8px 0;display:flex;flex-direction:column;gap:5px}
.v31-k{display:block;height:5px;border-radius:3px;background:#c9cbe0;font-style:normal}
.v31-w{width:72%}
.v31-h{height:9px;width:62%;background:#14152a}
.v31-img{height:26px;background:linear-gradient(135deg,#7d88ff,#3b4bff);border-radius:6px}
.v31-btn{height:15px;width:55%;background:#3b4bff;color:#fff;font:700 8px/15px system-ui;text-align:center;border-radius:5px}
.uxv-b .v31-k{opacity:0;transform:translateY(16px);transition:opacity 1s ease .6s,transform 1s ease .6s}
.uxv-b .v31-k.v31-in{opacity:1;transform:none}
.v31-r .v31-k{transition:none!important}
.uxv-a .v31-btn.v31-in{animation:v31xp .25s ease-out}
@keyframes v31xp{from{opacity:.5;transform:translateY(4px)}}
.v31-l{font:700 9px system-ui;height:12px}
.uxv-b .v31-l{color:#ff8a6a}.uxv-a .v31-l{color:#5fe0a8}`,
`const run=sel=>{const box=root.querySelector(sel+' .v31'),v=box.querySelector('.v31-v'),s=box.querySelector('.v31-s'),ks=[].slice.call(s.children),l=box.querySelector('.v31-l');
const cycle=()=>{if(!root.isConnected)return;box.classList.add('v31-r');ks.forEach(k=>k.classList.remove('v31-in'));s.style.transform='translateY(0)';void s.offsetWidth;
requestAnimationFrame(()=>{box.classList.remove('v31-r');const t0=performance.now(),vh=v.clientHeight,max=Math.max(0,s.offsetHeight-vh);
const tick=now=>{if(!root.isConnected)return;const p=Math.min(1,(now-t0)/3200),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,y=max*e;s.style.transform='translateY('+(-y)+'px)';
let tot=0,vis=0;ks.forEach(k=>{const top=k.offsetTop-y,bot=top+k.offsetHeight;if(top<vh-6)k.classList.add('v31-in');if(bot>0&&top<vh){tot++;if(+getComputedStyle(k).opacity>.85)vis++}});
l.textContent='Readable: '+(tot?Math.round(vis/tot*100):0)+'%';
if(p<1)requestAnimationFrame(tick);else setTimeout(cycle,1800)};requestAnimationFrame(tick)})};cycle()};
run('.uxv-b');run('.uxv-a')`),

VCF('reducedmotion',"Ignoring reduced motion",'The user turned on Reduce motion, yet the page still bounces and parallaxes. Fix: wrap motion in @media (prefers-reduced-motion: reduce) and swap it for a fade or none.',
`<div class="v32"><span class="v32-f"><i></i>Reduce motion: on</span><div class="v32-p"><i class="v32-o v32-o1"></i><i class="v32-o v32-o2"></i><b class="v32-c">Welcome</b><i class="v32-ln"></i><i class="v32-ln v32-s"></i><i class="v32-btn">Start</i></div><small class="v32-l">Still bouncing</small></div>`,
`<div class="v32"><span class="v32-f"><i></i>Reduce motion: on</span><div class="v32-p"><i class="v32-o v32-o1"></i><i class="v32-o v32-o2"></i><b class="v32-c">Welcome</b><i class="v32-ln"></i><i class="v32-ln v32-s"></i><i class="v32-btn">Start</i></div><small class="v32-l">Calm fade only</small></div>`,
`.v32{width:100%;display:flex;flex-direction:column;align-items:center;gap:5px}
.v32-f{font:700 8.5px system-ui;color:#eef0fb;background:#1b1e3a;border:1px solid #ffffff1f;border-radius:99px;padding:2px 7px;display:flex;align-items:center;gap:4px;white-space:nowrap}
.v32-f i{position:relative;width:14px;height:8px;border-radius:5px;background:#22c08a}
.v32-f i:after{content:'';position:absolute;right:1px;top:1px;width:6px;height:6px;border-radius:50%;background:#fff}
.v32-p{position:relative;width:100%;height:74px;border-radius:8px;background:#f4f5fb;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.v32-o{position:absolute;border-radius:50%;opacity:.35}
.v32-o1{width:46px;height:46px;background:#7d88ff;left:-10px;top:-10px}
.v32-o2{width:34px;height:34px;background:#ff5a36;right:-6px;bottom:-8px}
.v32-c{position:relative;font:800 12px system-ui;color:#14152a}
.v32-ln{position:relative;display:block;width:64%;height:4px;border-radius:2px;background:#c9cbe0}.v32-ln.v32-s{width:44%}
.v32-btn{position:relative;font:700 8px/14px system-ui;font-style:normal;color:#fff;background:#3b4bff;border-radius:5px;padding:0 10px;margin-top:2px}
.uxv-b .v32-o1{animation:v32xa 1.4s ease-in-out infinite alternate}
.uxv-b .v32-o2{animation:v32xb 1.1s ease-in-out infinite alternate}
.uxv-b .v32-c{animation:v32xc .9s cubic-bezier(.3,1.6,.5,1) infinite}
.uxv-b .v32-ln{animation:v32xe 1.4s ease-in-out infinite alternate}
.uxv-b .v32-btn{animation:v32xd 1s ease-in-out infinite}
@keyframes v32xa{to{transform:translate(80px,44px)}}
@keyframes v32xb{to{transform:translate(-70px,-40px)}}
@keyframes v32xc{0%,100%{transform:translateY(0) scale(1)}40%{transform:translateY(-10px) scale(1.18) rotate(-5deg)}}
@keyframes v32xd{0%,100%{transform:rotate(0)}25%{transform:rotate(-9deg) scale(1.12)}75%{transform:rotate(9deg) scale(1.12)}}
@keyframes v32xe{to{transform:translateX(14px)}}
.uxv-a .v32-c,.uxv-a .v32-ln,.uxv-a .v32-btn{animation:v32xf 4.5s ease-in-out infinite}
@keyframes v32xf{0%,100%{opacity:.15}20%,80%{opacity:1}}
.v32-l{font:700 9px system-ui;height:12px}
.uxv-b .v32-l{color:#ff8a6a}.uxv-a .v32-l{color:#5fe0a8}`,
''),

VCF('hoveronly',"Hover-only actions on touch",'Edit and Delete only appear on hover, and a finger can never hover. Fix: show the actions or a menu button, and keep hover-only extras inside @media (hover:hover).',
`<div class="v33"><div class="v33-p"><div class="v33-r"><span>Groceries</span><em class="v33-a"><i>Edit</i><i>Del</i></em></div><div class="v33-r"><span>Rent</span><em class="v33-a"><i>Edit</i><i>Del</i></em></div><div class="v33-r"><span>Gym</span><em class="v33-a"><i>Edit</i><i>Del</i></em></div></div><i class="v33-f"></i><small class="v33-l"></small></div>`,
`<div class="v33"><div class="v33-p"><div class="v33-r"><span>Groceries</span><em class="v33-m">&middot;&middot;&middot;</em></div><div class="v33-r"><span>Rent</span><em class="v33-m">&middot;&middot;&middot;</em></div><div class="v33-r"><span>Gym</span><em class="v33-m">&middot;&middot;&middot;</em></div><div class="v33-menu"><i>Edit</i><i>Delete</i></div></div><i class="v33-f"></i><small class="v33-l"></small></div>`,
`.v33{position:relative;width:100%;display:flex;flex-direction:column;align-items:center;gap:5px}
.v33-p{position:relative;width:100%;border-radius:8px;background:#f4f5fb;padding:4px;box-sizing:border-box;display:flex;flex-direction:column;gap:3px}
.v33-r{display:flex;align-items:center;justify-content:space-between;height:22px;padding:0 3px 0 6px;border-radius:5px;background:#fff;color:#14152a;font:600 9.5px system-ui;transition:background .2s}
.v33-r.v33-on{background:#e3e6ff}
.v33-a{display:flex;gap:3px;font-style:normal;opacity:0}
@media (hover:hover){.uxv-b .v33-r:hover .v33-a{opacity:1}}
.v33-a i,.v33-menu i{font-style:normal;font:700 8px system-ui;padding:2px 5px;border-radius:4px;background:#3b4bff;color:#fff}
.v33-m{font-style:normal;width:22px;height:17px;display:grid;place-items:center;border-radius:5px;color:#14152a;font:900 10px/1 system-ui;background:#eceefa}
.v33-menu{position:absolute;right:6px;top:50px;z-index:2;display:flex;flex-direction:column;gap:2px;padding:3px;border-radius:6px;background:#14152a;box-shadow:0 4px 12px #0006;opacity:0;transform:translateY(-4px) scale(.95);transform-origin:top right;transition:.18s}
.v33-menu.v33-show{opacity:1;transform:none}
.v33-menu i:last-child{background:#ff5a36}
.v33-f{position:absolute;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#ffffff40;border:2px solid #fff;box-sizing:border-box;box-shadow:0 0 0 1px #0004;transition:transform .5s cubic-bezier(.3,.9,.3,1),opacity .2s;z-index:4;opacity:0;pointer-events:none}
.v33-f:after{content:'';position:absolute;inset:-2px;border-radius:50%;border:2px solid #fff;opacity:0}
.v33-f.v33-tap:after{animation:v33xr .45s ease-out}
@keyframes v33xr{from{opacity:.9;transform:scale(.6)}to{opacity:0;transform:scale(2.2)}}
.v33-l{font:700 9px system-ui;height:12px}
.uxv-b .v33-l{color:#ff8a6a}.uxv-a .v33-l{color:#5fe0a8}`,
`const pos=(el,box)=>{const a=el.getBoundingClientRect(),b=box.getBoundingClientRect(),s=b.width/box.offsetWidth||1;return{x:(a.left-b.left+a.width/2)/s,y:(a.top-b.top+a.height/2)/s,w:a.width/s}};
const run=(sel,fixed)=>{const box=root.querySelector(sel+' .v33'),f=box.querySelector('.v33-f'),rows=box.querySelectorAll('.v33-r'),l=box.querySelector('.v33-l'),menu=box.querySelector('.v33-menu');
const tap=(x,y,cb)=>{f.style.opacity='1';f.style.transform='translate('+x+'px,'+y+'px)';setTimeout(()=>{if(!root.isConnected)return;f.classList.remove('v33-tap');void f.offsetWidth;f.classList.add('v33-tap');cb()},550)};
const go=()=>{if(!root.isConnected)return;rows.forEach(r=>r.classList.remove('v33-on'));if(menu)menu.classList.remove('v33-show');l.textContent='';const b=box.getBoundingClientRect();
f.style.transition='none';f.style.opacity='0';f.style.transform='translate('+(box.offsetWidth*.5)+'px,'+(box.offsetHeight+10)+'px)';void f.offsetWidth;f.style.transition='';
const r=rows[1],rp=pos(r,box);
if(!fixed){setTimeout(()=>tap(rp.x-10,rp.y,()=>{r.classList.add('v33-on');l.textContent='Tap row: no actions'}),300);
setTimeout(()=>tap(rp.x+rp.w/2-14,rp.y,()=>{l.textContent='Tap again: still none'}),1700)}
else{const m=pos(r.querySelector('.v33-m'),box);setTimeout(()=>tap(m.x,m.y,()=>{r.classList.add('v33-on');menu.classList.add('v33-show');l.textContent='Menu: Edit, Delete'}),300)}
setTimeout(()=>{f.style.opacity='0'},3600);setTimeout(go,4600)};go()};
run('.uxv-b',0);run('.uxv-a',1)`),

VCF('focusring',"No focus outline",'outline:none hides where keyboard focus is, so Tab users get lost. Fix: never remove focus styles; add a clear ring with :focus-visible { outline: 2px solid; outline-offset: 2px }.',
`<div class="v34"><div class="v34-p"><i class="v34-i">Name</i><i class="v34-i">Email</i><div class="v34-row"><i class="v34-b">Join</i><i class="v34-k">Terms</i></div></div><div class="v34-ft"><kbd class="v34-kb">Tab</kbd><small class="v34-l"></small></div></div>`,
`<div class="v34"><div class="v34-p"><i class="v34-i">Name</i><i class="v34-i">Email</i><div class="v34-row"><i class="v34-b">Join</i><i class="v34-k">Terms</i></div></div><div class="v34-ft"><kbd class="v34-kb">Tab</kbd><small class="v34-l"></small></div></div>`,
`.v34{width:100%;display:flex;flex-direction:column;gap:6px}
.v34-p{width:100%;box-sizing:border-box;padding:7px;border-radius:8px;background:#f4f5fb;display:flex;flex-direction:column;gap:6px}
.v34-i{font-style:normal;display:block;height:17px;line-height:17px;padding:0 6px;border-radius:5px;background:#fff;border:1px solid #d5d7ea;color:#8a8ca6;font-size:9px;transition:box-shadow .15s}
.v34-row{display:flex;align-items:center;gap:10px}
.v34-b{font-style:normal;font:700 9px/18px system-ui;color:#fff;background:#3b4bff;border-radius:5px;padding:0 12px;transition:box-shadow .15s}
.v34-k{font-style:normal;font-size:9px;color:#3b4bff;text-decoration:underline;border-radius:3px;padding:0 2px;transition:box-shadow .15s}
.uxv-b .v34-on{outline:none}
.uxv-a .v34-on{box-shadow:0 0 0 2px #f4f5fb,0 0 0 4px #3b4bff}
.v34-ft{display:flex;align-items:center;gap:6px;padding-left:2px}
.v34-kb{font:700 8px system-ui;color:#eef0fb;background:#1b1e3a;border:1px solid #ffffff2a;border-bottom-width:2px;border-radius:4px;padding:2px 5px;transition:transform .1s,background .1s}
.v34-kb.v34-dn{transform:translateY(1px);background:#3b4bff}
.v34-l{font:700 9px system-ui}
.uxv-b .v34-l{color:#ff8a6a}.uxv-a .v34-l{color:#5fe0a8}`,
`const names=['Name','Email','Join','Terms'];
const run=(sel,fixed)=>{const box=root.querySelector(sel+' .v34'),els=box.querySelectorAll('.v34-i,.v34-b,.v34-k'),kb=box.querySelector('.v34-kb'),l=box.querySelector('.v34-l');let i=-1;
const step=()=>{if(!root.isConnected)return;els.forEach(e=>e.classList.remove('v34-on'));i++;if(i>=els.length){i=-1;l.textContent='';setTimeout(step,900);return}
kb.classList.add('v34-dn');setTimeout(()=>kb.classList.remove('v34-dn'),140);els[i].classList.add('v34-on');l.textContent=fixed?'Focus: '+names[i]:'Focus: where?';setTimeout(step,950)};step()};
run('.uxv-b',0);run('.uxv-a',1)`),

VCF('tinytap',"Tap targets under 44px",'A tiny close button and icon links are easy to miss with a finger. Fix: give every tap target at least 44x44px of hit area with padding or a ::before pseudo-element.',
`<div class="v35"><div class="v35-p"><div class="v35-ban"><span>Free shipping this week</span><i class="v35-x">&times;</i></div><div class="v35-ic"><i></i><i></i><i></i></div></div><i class="v35-f"></i><small class="v35-l"></small></div>`,
`<div class="v35"><div class="v35-p"><div class="v35-ban"><span>Free shipping this week</span><i class="v35-x">&times;</i></div><div class="v35-ic"><i></i><i></i><i></i></div></div><i class="v35-f"></i><small class="v35-l"></small></div>`,
`.v35{position:relative;width:100%;display:flex;flex-direction:column;align-items:center;gap:5px}
.v35-p{width:100%;box-sizing:border-box;border-radius:8px;background:#f4f5fb;padding:8px 6px;display:flex;flex-direction:column;gap:8px;align-items:center}
.v35-ban{position:relative;width:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 8px 7px 7px;border-radius:6px;background:#14152a;color:#eef0fb;font:600 8.5px/1.25 system-ui;transition:opacity .25s,transform .25s}
.v35-ban.v35-gone{opacity:0;transform:scale(.9)}
.v35-x{position:relative;font-style:normal;font-size:10px;line-height:1;color:#9a9db8;flex:none}
.uxv-a .v35-x:before{content:'';position:absolute;left:50%;top:50%;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:6px;border:1px dashed #7d88ffaa;box-sizing:border-box}
.v35-ic{display:flex;gap:3px;height:22px;align-items:center}
.v35-ic i{width:7px;height:7px;border-radius:2px;background:#3b4bff}
.uxv-a .v35-ic{gap:2px}
.uxv-a .v35-ic i{width:22px;height:22px;background:none;border:1px dashed #7d88ff88;box-sizing:border-box;display:grid;place-items:center;border-radius:6px}
.uxv-a .v35-ic i:after{content:'';width:7px;height:7px;border-radius:2px;background:#3b4bff}
.v35-f{position:absolute;left:0;top:0;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#ffffff40;border:2px solid #fff;box-sizing:border-box;box-shadow:0 0 0 1px #0004;transition:transform .5s cubic-bezier(.3,.9,.3,1),opacity .2s;z-index:4;opacity:0;pointer-events:none}
.v35-f:after{content:'';position:absolute;inset:-2px;border-radius:50%;border:2px solid #fff;opacity:0}
.v35-f.v35-tap:after{animation:v35xr .45s ease-out}
.uxv-b .v35-f.v35-tap:after{border-color:#ff5a36}
@keyframes v35xr{from{opacity:.9;transform:scale(.6)}to{opacity:0;transform:scale(2)}}
.v35-l{font:700 9px system-ui;height:12px}
.uxv-b .v35-l{color:#ff8a6a}.uxv-a .v35-l{color:#5fe0a8}`,
`const pos=(el,box)=>{const a=el.getBoundingClientRect(),b=box.getBoundingClientRect(),s=b.width/box.offsetWidth||1;return{x:(a.left-b.left+a.width/2)/s,y:(a.top-b.top+a.height/2)/s}};
const run=(sel,fixed)=>{const box=root.querySelector(sel+' .v35'),f=box.querySelector('.v35-f'),ban=box.querySelector('.v35-ban'),x=box.querySelector('.v35-x'),l=box.querySelector('.v35-l');
const tap=(px,py,cb)=>{f.style.opacity='1';f.style.transform='translate('+px+'px,'+py+'px)';setTimeout(()=>{if(!root.isConnected)return;f.classList.remove('v35-tap');void f.offsetWidth;f.classList.add('v35-tap');cb()},550)};
const go=()=>{if(!root.isConnected)return;ban.classList.remove('v35-gone');l.textContent='';f.style.transition='none';f.style.opacity='0';f.style.transform='translate('+(box.offsetWidth*.4)+'px,'+(box.offsetHeight+10)+'px)';void f.offsetWidth;f.style.transition='';
const p=pos(x,box);
if(!fixed){setTimeout(()=>tap(p.x-7,p.y+7,()=>{l.textContent='Missed'}),300);setTimeout(()=>tap(p.x+6,p.y-6,()=>{l.textContent='Missed again'}),1600)}
else setTimeout(()=>tap(p.x-7,p.y+7,()=>{ban.classList.add('v35-gone');l.textContent='Closed, first try'}),300);
setTimeout(()=>{f.style.opacity='0'},3300);setTimeout(go,4400)};go()};
run('.uxv-b',0);run('.uxv-a',1)`),

VCF('modaltrap',"Modals that will not close",'The popup has no close button and ignores Esc and outside clicks, so the user is stuck. Fix: close on Esc, backdrop click and a visible close button, then return focus to the trigger.',
`<div class="v36"><div class="v36-p"><i class="v36-o">Open</i><i class="v36-ln"></i><i class="v36-ln v36-s"></i><div class="v36-bd"></div><div class="v36-m"><b>Join our list</b><i class="v36-ln"></i><i class="v36-cta">Sign up</i></div><svg class="v36-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><i class="v36-ck"></i></div><div class="v36-ft"><kbd class="v36-kb">Esc</kbd><small class="v36-l"></small></div></div>`,
`<div class="v36"><div class="v36-p"><i class="v36-o">Open</i><i class="v36-ln"></i><i class="v36-ln v36-s"></i><div class="v36-bd"></div><div class="v36-m"><i class="v36-x">&times;</i><b>Join our list</b><i class="v36-ln"></i><i class="v36-cta">Sign up</i></div><svg class="v36-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><i class="v36-ck"></i></div><div class="v36-ft"><kbd class="v36-kb">Esc</kbd><small class="v36-l"></small></div></div>`,
`.v36{width:100%;display:flex;flex-direction:column;gap:5px}
.v36-p{position:relative;width:100%;height:80px;border-radius:8px;background:#f4f5fb;overflow:hidden;padding:7px;box-sizing:border-box;display:flex;flex-direction:column;gap:5px}
.v36-o{align-self:flex-start;font-style:normal;font:700 8px/15px system-ui;color:#fff;background:#3b4bff;border-radius:5px;padding:0 9px;transition:box-shadow .15s}
.v36-o.v36-fo{box-shadow:0 0 0 2px #f4f5fb,0 0 0 4px #22c08a}
.v36-ln{display:block;height:4px;width:80%;border-radius:2px;background:#c9cbe0}.v36-ln.v36-s{width:55%}
.v36-bd{position:absolute;inset:0;background:#14152a99;transition:opacity .25s}
.v36-m{position:absolute;left:14%;right:14%;top:16px;bottom:12px;border-radius:7px;background:#fff;box-shadow:0 6px 16px #0006;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;color:#14152a;font:800 9px system-ui;transition:opacity .25s,transform .25s}
.v36-m .v36-ln{width:70%}
.v36-cta{font-style:normal;font:700 8px/14px system-ui;color:#fff;background:#3b4bff;border-radius:5px;padding:0 9px}
.v36-x{position:absolute;right:3px;top:2px;width:15px;height:15px;display:grid;place-items:center;font-style:normal;font:700 12px/1 system-ui;color:#14152a;border-radius:4px;background:#eceefa}
.v36-shut .v36-bd{opacity:0}.v36-shut .v36-m{opacity:0;transform:scale(.9)}
.v36-c{position:absolute;left:0;top:0;width:11px;height:14px;z-index:3;transition:transform .5s cubic-bezier(.3,.9,.3,1),opacity .2s;opacity:0;filter:drop-shadow(0 1px 2px #000a)}
.v36-ck{position:absolute;left:0;top:0;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:2px solid #fff;opacity:0;z-index:3;pointer-events:none}
.v36-ck.v36-on{animation:v36xk .4s ease-out}
@keyframes v36xk{from{opacity:1;transform:scale(.4)}to{opacity:0;transform:scale(1.6)}}
.v36-ft{display:flex;align-items:center;gap:6px;padding-left:2px}
.v36-kb{font:700 8px system-ui;color:#eef0fb;background:#1b1e3a;border:1px solid #ffffff2a;border-bottom-width:2px;border-radius:4px;padding:2px 5px;transition:transform .1s,background .1s}
.v36-kb.v36-dn{transform:translateY(1px);background:#3b4bff}
.v36-l{font:700 9px system-ui}
.uxv-b .v36-l{color:#ff8a6a}.uxv-a .v36-l{color:#5fe0a8}`,
`const run=(sel,fixed)=>{const box=root.querySelector(sel+' .v36'),p=box.querySelector('.v36-p'),o=box.querySelector('.v36-o'),kb=box.querySelector('.v36-kb'),c=box.querySelector('.v36-c'),ck=box.querySelector('.v36-ck'),x=box.querySelector('.v36-x'),l=box.querySelector('.v36-l');
const T=(ms,fn)=>setTimeout(()=>{if(root.isConnected)fn()},ms);
const esc=()=>{kb.classList.add('v36-dn');setTimeout(()=>kb.classList.remove('v36-dn'),160)};
const click=(px,py,fn)=>{c.style.opacity='1';c.style.transform='translate('+px+'px,'+py+'px)';T(550,()=>{ck.style.left=px+'px';ck.style.top=py+'px';ck.classList.remove('v36-on');void ck.offsetWidth;ck.classList.add('v36-on');fn()})};
const shut=msg=>{p.classList.add('v36-shut');o.classList.add('v36-fo');l.textContent=msg};
const open=()=>{p.classList.remove('v36-shut');o.classList.remove('v36-fo')};
const go=()=>{if(!root.isConnected)return;open();l.textContent='';c.style.opacity='0';const w=p.clientWidth,h=p.clientHeight;
T(600,()=>{esc();if(fixed)shut('Esc closed, focus back');else l.textContent='Esc: nothing'});
T(1500,()=>{if(fixed)open();l.textContent=fixed?'':l.textContent});
T(1700,()=>click(8,h-8,()=>{if(fixed)shut('Outside click closed');else l.textContent='Click outside: nothing'}));
if(fixed){T(3000,()=>{open();l.textContent=''});T(3200,()=>click(x.offsetLeft+x.parentNode.offsetLeft+8,x.offsetTop+x.parentNode.offsetTop+8,()=>shut('Close button closed')))}
else T(3100,()=>{l.textContent='Stuck'});
T(4600,()=>{c.style.opacity='0'});T(5000,go)};go()};
run('.uxv-b',0);run('.uxv-a',1)`),

VCF('scrollbleed',"Page scrolls behind the modal",'Scrolling to the end of a popup keeps going and scrolls the page behind it. Fix: lock body scroll while open (overflow:hidden) and set overscroll-behavior:contain on the modal.',
`<div class="v37"><div class="v37-p"><div class="v37-bg"><b>Blog</b><i></i><i></i><i class="v37-s"></i><b>Tips</b><i></i><i></i><i class="v37-s"></i><b>News</b><i></i><i></i><i class="v37-s"></i></div><div class="v37-dim"></div><div class="v37-m"><b>Filters</b><div class="v37-lv"><div class="v37-l"><i>Price</i><i>Size</i><i>Colour</i><i>Brand</i><i>Rating</i><i>In stock</i></div></div></div><i class="v37-f"></i></div><small class="v37-t"></small></div>`,
`<div class="v37"><div class="v37-p"><div class="v37-bg"><b>Blog</b><i></i><i></i><i class="v37-s"></i><b>Tips</b><i></i><i></i><i class="v37-s"></i><b>News</b><i></i><i></i><i class="v37-s"></i></div><div class="v37-dim"></div><div class="v37-m"><b>Filters</b><div class="v37-lv"><div class="v37-l"><i>Price</i><i>Size</i><i>Colour</i><i>Brand</i><i>Rating</i><i>In stock</i></div></div></div><i class="v37-f"></i></div><small class="v37-t"></small></div>`,
`.v37{width:100%;display:flex;flex-direction:column;align-items:center;gap:5px}
.v37-p{position:relative;width:100%;height:88px;border-radius:8px;background:#f4f5fb;overflow:hidden}
.v37-bg{position:absolute;left:0;right:0;top:0;padding:6px 8px;display:flex;flex-direction:column;gap:5px;transition:transform .6s cubic-bezier(.2,.8,.3,1)}
.v37-bg b{font:800 9px system-ui;color:#14152a}
.v37-bg i{display:block;height:4px;border-radius:2px;background:#c9cbe0}.v37-bg i.v37-s{width:60%}
.v37-dim{position:absolute;inset:0;background:#14152a77}
.v37-m{position:absolute;left:16%;right:16%;top:9px;bottom:9px;border-radius:7px;background:#fff;box-shadow:0 6px 16px #0006;padding:5px 6px;box-sizing:border-box;display:flex;flex-direction:column;gap:3px;color:#14152a;font:800 9px system-ui}
.v37-lv{position:relative;flex:1;overflow:hidden;border-radius:4px}
.v37-l{display:flex;flex-direction:column;gap:3px;transition:transform .6s cubic-bezier(.2,.8,.3,1)}
.v37-l i{font-style:normal;font:600 8.5px/14px system-ui;padding:0 5px;border-radius:4px;background:#eceefa;color:#14152a}
.v37-f{position:absolute;left:50%;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:#ffffff40;border:2px solid #fff;box-sizing:border-box;box-shadow:0 0 0 1px #0004;z-index:4;opacity:0;pointer-events:none;transition:transform .6s cubic-bezier(.2,.8,.3,1),opacity .2s}
.v37-t{font:700 9px system-ui;height:12px}
.uxv-b .v37-t{color:#ff8a6a}.uxv-a .v37-t{color:#5fe0a8}`,
`const run=(sel,fixed)=>{const box=root.querySelector(sel+' .v37'),p=box.querySelector('.v37-p'),bg=box.querySelector('.v37-bg'),lv=box.querySelector('.v37-lv'),li=box.querySelector('.v37-l'),f=box.querySelector('.v37-f'),t=box.querySelector('.v37-t');
const T=(ms,fn)=>setTimeout(()=>{if(root.isConnected)fn()},ms);
const set=(el,v,instant)=>{if(instant)el.style.transition='none';el.style.transform='translateY('+v+'px)';if(instant){void el.offsetWidth;el.style.transition=''}};
const swipe=()=>{f.style.transition='none';f.style.opacity='1';f.style.transform='translateY(66px)';void f.offsetWidth;f.style.transition='';f.style.transform='translateY(30px)';T(650,()=>{f.style.opacity='0'})};
const go=()=>{if(!root.isConnected)return;const max=Math.max(0,li.offsetHeight-lv.clientHeight);set(bg,0,1);set(li,0,1);t.textContent='';
T(400,()=>{swipe();set(li,-max);t.textContent='List scrolls'});
T(1600,()=>{swipe();if(fixed){set(li,-max-6);T(220,()=>set(li,-max));t.textContent='Page stays put'}else{set(bg,-44);t.textContent='Page scrolled behind'}});
T(2700,()=>{swipe();if(fixed){set(li,-max-6);T(220,()=>set(li,-max))}else set(bg,-88)});
T(4800,go)};go()};
run('.uxv-b',0);run('.uxv-a',1)`),

VCF('autocarousel',"Auto-playing carousel",'Slides move on a timer before people finish reading, with no way to stop them. Fix: let the user drive it with arrows and dots, and pause any autoplay on hover and focus.',
`<div class="v38"><div class="v38-c"><div class="v38-t"><div class="v38-sl"><b>Step 1: plan</b><i></i><i></i><i class="v38-s"></i></div><div class="v38-sl"><b>Step 2: build</b><i></i><i></i><i class="v38-s"></i></div><div class="v38-sl"><b>Step 3: ship</b><i></i><i></i><i class="v38-s"></i></div></div><i class="v38-rd"><u></u></i></div><small class="v38-l"></small></div>`,
`<div class="v38"><div class="v38-c"><div class="v38-t"><div class="v38-sl"><b>Step 1: plan</b><i></i><i></i><i class="v38-s"></i></div><div class="v38-sl"><b>Step 2: build</b><i></i><i></i><i class="v38-s"></i></div><div class="v38-sl"><b>Step 3: ship</b><i></i><i></i><i class="v38-s"></i></div></div><i class="v38-rd"><u></u></i><em class="v38-pz">Paused</em><i class="v38-n">&rsaquo;</i><div class="v38-d"><i></i><i></i><i></i></div><svg class="v38-cu" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg></div><small class="v38-l"></small></div>`,
`.v38{width:100%;display:flex;flex-direction:column;align-items:center;gap:5px}
.v38-c{position:relative;width:100%;height:84px;border-radius:8px;background:#f4f5fb;overflow:hidden}
.v38-t{display:flex;height:100%;transition:transform .45s cubic-bezier(.3,.8,.3,1)}
.v38-sl{flex:0 0 100%;box-sizing:border-box;padding:16px 22px 0 10px;display:flex;flex-direction:column;gap:5px}
.v38-sl b{font:800 9.5px system-ui;color:#14152a;white-space:nowrap}
.v38-sl i{display:block;height:4px;border-radius:2px;background:#c9cbe0}.v38-sl i.v38-s{width:60%}
.v38-rd{position:absolute;left:10px;right:22px;bottom:20px;height:3px;border-radius:2px;background:#d9dbee}
.v38-rd u{display:block;height:100%;width:0;border-radius:2px;background:#ff5a36}
.uxv-a .v38-rd u{background:#22c08a}
.v38-pz{position:absolute;left:6px;top:3px;font-style:normal;font:700 7.5px system-ui;color:#fff;background:#14152acc;border-radius:99px;padding:1px 6px;opacity:0;transition:opacity .2s}
.v38-pz.v38-on{opacity:1}
.v38-n{position:absolute;right:3px;top:30px;width:16px;height:16px;display:grid;place-items:center;font-style:normal;font:700 13px/1 system-ui;color:#14152a;background:#fff;border-radius:50%;box-shadow:0 1px 4px #0003;transition:transform .12s}
.v38-n.v38-hit{transform:scale(.8)}
.v38-d{position:absolute;left:0;right:0;bottom:6px;display:flex;justify-content:center;gap:4px}
.v38-d i{width:5px;height:5px;border-radius:50%;background:#c9cbe0;transition:background .2s,width .2s}
.v38-d i.v38-on{background:#3b4bff;width:10px;border-radius:3px}
.v38-cu{position:absolute;left:0;top:0;width:11px;height:14px;z-index:3;transition:transform .5s cubic-bezier(.3,.9,.3,1);filter:drop-shadow(0 1px 2px #000a)}
.v38-l{font:700 9px system-ui;height:12px}
.uxv-b .v38-l{color:#ff8a6a}.uxv-a .v38-l{color:#5fe0a8}`,
`const run=(sel,fixed)=>{const box=root.querySelector(sel+' .v38'),c=box.querySelector('.v38-c'),tr=box.querySelector('.v38-t'),bar=box.querySelector('.v38-rd u'),l=box.querySelector('.v38-l'),pz=box.querySelector('.v38-pz'),nx=box.querySelector('.v38-n'),dots=box.querySelectorAll('.v38-d i'),cu=box.querySelector('.v38-cu');let i=0;
const T=(ms,fn)=>setTimeout(()=>{if(root.isConnected)fn()},ms);
const show=()=>{tr.style.transform='translateX('+(-100*i)+'%)';dots.forEach((d,k)=>d.classList.toggle('v38-on',k===i));bar.style.transition='none';bar.style.width='0';void bar.offsetWidth};
const read=ms=>{bar.style.transition='width '+ms+'ms linear';bar.style.width='100%'};
if(!fixed){let n=0;const step=()=>{if(!root.isConnected)return;show();if(n++%4===0)l.textContent='Reading...';T(30,()=>read(2600));T(1300,()=>{l.textContent='Read half, then it moved';i=(i+1)%3;step()})};step();return}
const step=()=>{if(!root.isConnected)return;show();l.textContent='';pz.classList.remove('v38-on');const w=c.clientWidth,h=c.clientHeight;
cu.style.transition='none';cu.style.transform='translate('+(w*.5)+'px,'+(h+6)+'px)';void cu.offsetWidth;cu.style.transition='';
T(200,()=>{cu.style.transform='translate('+(w*.5)+'px,'+(h*.45)+'px)'});
T(700,()=>{pz.classList.add('v38-on');l.textContent='Hover pauses, reading';read(2000)});
T(2800,()=>{l.textContent='Read 100%';cu.style.transform='translate('+(nx.offsetLeft+8)+'px,'+(nx.offsetTop+8)+'px)'});
T(3400,()=>{nx.classList.add('v38-hit');setTimeout(()=>nx.classList.remove('v38-hit'),150);l.textContent='Next when you are ready';i=(i+1)%3;show()});
T(4600,step)};step()};
run('.uxv-b',0);run('.uxv-a',1)`),

VCF('scrolljack',"Scroll hijacking",'One wheel tick jumps a whole section, so users overshoot what they wanted to read. Fix: keep native scrolling; if you need sections, use CSS scroll-snap-type: y proximity at most.',
`<div class="v39"><div class="v39-v"><div class="v39-s"><div class="v39-sec"><b>Plans</b><i></i><i></i><i class="v39-h"></i><i></i><em class="v39-g">Pro: $9 / month</em></div><div class="v39-sec"><b>Team</b><i></i><i></i><i class="v39-h"></i><i></i></div><div class="v39-sec"><b>FAQ</b><i></i><i></i><i class="v39-h"></i></div></div></div><div class="v39-ft"><i class="v39-ms"><u></u></i><small class="v39-l"></small></div></div>`,
`<div class="v39"><div class="v39-v"><div class="v39-s"><div class="v39-sec"><b>Plans</b><i></i><i></i><i class="v39-h"></i><i></i><em class="v39-g">Pro: $9 / month</em></div><div class="v39-sec"><b>Team</b><i></i><i></i><i class="v39-h"></i><i></i></div><div class="v39-sec"><b>FAQ</b><i></i><i></i><i class="v39-h"></i></div></div></div><div class="v39-ft"><i class="v39-ms"><u></u></i><small class="v39-l"></small></div></div>`,
`.v39{width:100%;display:flex;flex-direction:column;gap:5px}
.v39-v{position:relative;width:100%;height:82px;border-radius:8px;background:#f4f5fb;overflow:hidden}
.v39-s{position:absolute;left:0;right:0;top:0}
.v39-sec{position:relative;height:108px;box-sizing:border-box;padding:7px 8px;display:flex;flex-direction:column;gap:6px;border-bottom:1px solid #d9dbee}
.v39-sec b{font:800 10px system-ui;color:#14152a}
.v39-sec i{display:block;height:4px;border-radius:2px;background:#c9cbe0}.v39-sec i.v39-h{width:60%}
.v39-g{position:absolute;left:8px;bottom:9px;font-style:normal;font:700 8.5px/14px system-ui;padding:0 6px;border-radius:4px;background:#fff;color:#14152a;border:1px solid #d5d7ea;transition:background .2s,color .2s}
.v39-g.v39-on{background:#22c08a;color:#fff;border-color:#22c08a}
.v39-ft{display:flex;align-items:center;gap:6px;padding-left:2px}
.v39-ms{position:relative;width:9px;height:13px;border:1.5px solid #9a9db8;border-radius:5px;box-sizing:border-box}
.v39-ms u{position:absolute;left:50%;top:2px;width:2px;height:3px;margin-left:-1px;border-radius:1px;background:#eef0fb}
.v39-ms.v39-tk u{animation:v39xw .3s ease-out}
.v39-ms.v39-up u{animation:v39xu .3s ease-out}
@keyframes v39xw{50%{transform:translateY(3px);background:#7d88ff}}
@keyframes v39xu{50%{transform:translateY(-1px);background:#7d88ff}}
.v39-l{font:700 9px system-ui}
.uxv-b .v39-l{color:#ff8a6a}.uxv-a .v39-l{color:#5fe0a8}`,
`const run=(sel,fixed)=>{const box=root.querySelector(sel+' .v39'),s=box.querySelector('.v39-s'),ms=box.querySelector('.v39-ms'),g=box.querySelector('.v39-g'),l=box.querySelector('.v39-l');
const T=(ms2,fn)=>setTimeout(()=>{if(root.isConnected)fn()},ms2);
const tick=up=>{const c=up?'v39-up':'v39-tk';ms.classList.remove('v39-tk','v39-up');void ms.offsetWidth;ms.classList.add(c)};
const to=(y,dur)=>{s.style.transition='transform '+dur+'ms cubic-bezier(.45,0,.2,1)';s.style.transform='translateY('+(-y)+'px)'};
const go=()=>{if(!root.isConnected)return;g.classList.remove('v39-on');s.style.transition='opacity .3s';s.style.transform='translateY(0)';l.textContent='Goal: see the Pro price';
if(!fixed){T(900,()=>{tick();to(108,800);l.textContent='1 tick: jumped past it'});T(2300,()=>{tick(1);to(0,800);l.textContent='1 tick back: below again'});T(3700,()=>{tick();to(108,800);l.textContent='Cannot stop on it'})}
else{T(900,()=>{tick();to(22,250);l.textContent='1 tick: small step'});T(1500,()=>{tick();to(44,250)});T(1900,()=>{g.classList.add('v39-on');l.textContent='Stopped right on it'})}
T(5200,go)};go()};
run('.uxv-b',0);run('.uxv-a',1)`),

VCF('customcursor',"Custom cursor that lags",'A smoothed custom cursor trails the hidden real pointer, so clicks land somewhere else. Fix: keep the system cursor (no cursor:none) and decorate on top of it without lag, or drop it.',
`<div class="v40"><div class="v40-p"><i class="v40-bt v40-sv">Save</i><i class="v40-bt v40-cn">Cancel</i><i class="v40-bl"></i><svg class="v40-ar" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="none" stroke="#fff" stroke-dasharray="2 2"/></svg></div><small class="v40-l"></small></div>`,
`<div class="v40"><div class="v40-p"><i class="v40-bt v40-sv">Save</i><i class="v40-bt v40-cn">Cancel</i><i class="v40-bl"></i><svg class="v40-ar" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg></div><small class="v40-l"></small></div>`,
`.v40{width:100%;display:flex;flex-direction:column;align-items:center;gap:5px}
.v40-p{position:relative;width:100%;height:86px;border-radius:8px;background:#1b1e3a;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:10px;padding:0 0 0 14px;box-sizing:border-box}
.v40-bt{font-style:normal;font:700 9px/20px system-ui;border-radius:6px;padding:0 9px;transition:transform .12s,box-shadow .12s}
.v40-sv{background:#3b4bff;color:#fff}
.v40-cn{background:#ffffff14;color:#eef0fb;border:1px solid #ffffff2a}
.v40-bt.v40-hit{transform:scale(.9);box-shadow:0 0 0 3px #ffffff55}
.v40-bl{position:absolute;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;pointer-events:none;z-index:2}
.uxv-b .v40-bl{background:radial-gradient(circle,#ff8a6a,#ff5a36aa);box-shadow:0 0 12px #ff5a36}
.uxv-a .v40-bl{width:16px;height:16px;margin:-8px 0 0 -8px;border:1.5px solid #7d88ff;box-sizing:border-box}
.v40-ar{position:absolute;left:0;top:0;width:11px;height:14px;z-index:3;pointer-events:none}
.uxv-b .v40-ar{opacity:.6}
.uxv-a .v40-ar{filter:drop-shadow(0 1px 2px #000a)}
.v40-l{font:700 9px system-ui;height:12px}
.uxv-b .v40-l{color:#ff8a6a}.uxv-a .v40-l{color:#5fe0a8}`,
`const run=(sel,lag)=>{const box=root.querySelector(sel+' .v40'),p=box.querySelector('.v40-p'),ar=box.querySelector('.v40-ar'),bl=box.querySelector('.v40-bl'),sv=box.querySelector('.v40-sv'),cn=box.querySelector('.v40-cn'),l=box.querySelector('.v40-l');
const ctr=el=>({x:el.offsetLeft+el.offsetWidth/2,y:el.offsetTop+el.offsetHeight/2,l:el.offsetLeft,r:el.offsetLeft+el.offsetWidth});
const press=(el,msg)=>{el.classList.add('v40-hit');setTimeout(()=>el.classList.remove('v40-hit'),220);l.textContent=msg};
const go=()=>{if(!root.isConnected)return;const S=ctr(sv),C=ctr(cn),h=p.clientHeight,sx=6,sy=h-10,tx=lag?C.x:S.x,ty=lag?C.y:S.y,D=lag?750:0,dur=900,t0=performance.now();let done=false;l.textContent='';
const P=ms=>{const t=Math.max(0,Math.min(1,ms/dur)),e=1-Math.pow(1-t,3);return{x:sx+(tx-sx)*e,y:sy+(ty-sy)*e}};
const f=now=>{if(!root.isConnected)return;const el=now-t0,a=P(el),b=P(el-D);
ar.style.transform='translate('+(a.x-1)+'px,'+(a.y-1)+'px)';bl.style.transform='translate('+b.x+'px,'+b.y+'px)';
if(!done){if(lag){if(b.x>=S.x-2||el>2000){done=true;press(cn,'Clicked Cancel, not Save')}}else if(el>1100){done=true;press(sv,'Saved')}}
if(el<3400)requestAnimationFrame(f);else setTimeout(go,700)};requestAnimationFrame(f)};go()};
run('.uxv-b',1);run('.uxv-a',0)`)
);
