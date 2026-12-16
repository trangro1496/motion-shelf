// UX laws, part 1
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws'].includes(e.cat)).length,0,

UXL('hick',"Hick's law",'More choices take longer to decide. Before: twelve equal options to scan. After: three clear options, the rest tucked behind More.',
`<div class="u02" data-k="9"><b class="u02-t"></b><div class="u02-g u02-m"><i>Ship</i><i>Gift</i><i>Save</i><i>Edit</i><i>Note</i><i>Copy</i><i>Share</i><i>Track</i><i>Split</i><i>Pay</i><i>Help</i><i>Bill</i></div></div>`,
`<div class="u02" data-k="0"><b class="u02-t"></b><div class="u02-g u02-f"><i>Pay</i><i>Ship</i><i>More</i></div></div>`,
`.u02{width:100%;display:flex;flex-direction:column;align-items:center;gap:7px}
.u02-g{display:grid;gap:3px;width:100%}
.u02-g.u02-m{grid-template-columns:repeat(3,1fr)}
.u02-g.u02-f{grid-template-columns:1fr;gap:5px;width:86%}
.u02-g i{font-style:normal;font-size:9px;text-align:center;padding:4px 0;border-radius:5px;background:#1b1e3a;color:#9a9db8;transition:background .12s,color .12s,transform .2s}
.u02-g.u02-f i{font-size:11px;padding:5px 0}
.u02-g i.u02-on{background:#3b4bff55;color:#eef0fb}
.u02-g i.u02-pk{background:#3b4bff;color:#fff;transform:scale(1.06)}
.u02-t{font:700 10px system-ui;height:13px}
.uxv-b .u02-t{color:#ff8a6a}.uxv-a .u02-t{color:#5fe0a8}`,
`const run=(sel,step)=>{const box=root.querySelector(sel+' .u02'),ch=[].slice.call(box.querySelectorAll('i')),t=box.querySelector('.u02-t'),k=+box.dataset.k;let i=0,t0=0;
const go=()=>{if(!root.isConnected)return;ch.forEach(c=>c.className='');t.textContent='Task: Pay';i=0;setTimeout(()=>{t0=Date.now();scan()},700);setTimeout(go,4800)};
const scan=()=>{if(!root.isConnected)return;ch.forEach(c=>c.classList.remove('u02-on'));if(i<ch.length){ch[i].classList.add('u02-on');i++;t.textContent='Deciding '+((Date.now()-t0)/1000).toFixed(1)+' s';setTimeout(scan,step)}else{ch[k].classList.add('u02-pk');t.textContent='Picked in '+((Date.now()-t0)/1000).toFixed(1)+' s'}};go()};
run('.uxv-b',170);run('.uxv-a',170)`),

UXL('jakob',"Jakob's law",'People expect your app to work like the ones they already use. Before: the cart sits in an odd corner. After: the cart is top right, where everyone looks.',
`<div class="u03"><div class="u03-w"><div class="u03-h"><i class="u03-m"></i><b>Shop</b><i class="u03-x u03-w1"></i></div><div class="u03-p u03-w2"><s></s><s></s><s></s></div><i class="u03-cart u03-w3"><svg viewBox="0 0 16 16"><path d="M1 2h2.5l2 8h7l1.5-5.5H5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="6.5" cy="13" r="1.3" fill="currentColor"/><circle cx="11.5" cy="13" r="1.3" fill="currentColor"/></svg></i></div><svg class="u03-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><small class="u03-l"></small></div>`,
`<div class="u03"><div class="u03-w"><div class="u03-h"><b>Shop</b><span class="u03-s"></span><i class="u03-cart u03-w1"><svg viewBox="0 0 16 16"><path d="M1 2h2.5l2 8h7l1.5-5.5H5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="6.5" cy="13" r="1.3" fill="currentColor"/><circle cx="11.5" cy="13" r="1.3" fill="currentColor"/></svg></i></div><div class="u03-p"><s></s><s></s><s></s></div></div><svg class="u03-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><small class="u03-l"></small></div>`,
`.u03{position:relative;width:100%;height:110px;margin-top:6px}
.uxv-a .u03{margin-top:14px}
.u03-w{position:relative;height:84px;border-radius:7px;background:#f4f5fb;overflow:hidden;color:#14152a}
.u03-h{display:flex;align-items:center;gap:5px;height:20px;padding:0 6px;background:#fff;border-bottom:1px solid #0000001a;font:700 9px system-ui}
.u03-m{width:9px;height:6px;border-block:2px solid #14152a;font-style:normal}
.u03-x{width:12px;height:12px;margin-left:auto}
.u03-s{flex:1;height:9px;border-radius:5px;background:#e3e5f0}
.u03-p{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding:7px 6px}
.u03-p s{height:26px;border-radius:4px;background:#dfe2f2}
.u03-cart{display:grid;place-items:center;width:15px;height:15px;color:#3b4bff;border-radius:4px;transition:transform .15s,background .15s}
.u03-cart svg{width:12px;height:12px}
.uxv-b .u03-cart{position:absolute;left:6px;bottom:6px}
.u03-cart.u03-hit{transform:scale(1.35);background:#3b4bff22}
.u03-c{position:absolute;left:0;top:0;width:11px;height:14px;z-index:2;filter:drop-shadow(0 1px 2px #000a);transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1)}
.u03-l{position:absolute;left:0;right:0;bottom:0;text-align:center;font:700 10px system-ui}
.uxv-b .u03-l{color:#ff8a6a}.uxv-a .u03-l{color:#5fe0a8}`,
`const run=(sel,ms,pause)=>{const box=root.querySelector(sel+' .u03'),c=box.querySelector('.u03-c'),l=box.querySelector('.u03-l'),cart=box.querySelector('.u03-cart');
const ws=[].slice.call(box.querySelectorAll('.u03-w1,.u03-w2,.u03-w3')).sort((a,b)=>a.className.slice(-1)-b.className.slice(-1));
const off=el=>{let x=el.offsetWidth/2,y=el.offsetHeight/2;while(el&&el!==box){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return [x,y]};
const mv=(p,d)=>{c.style.transitionDuration=d+'ms';c.style.transform='translate('+(p[0]-1)+'px,'+(p[1]-1)+'px)'};
const go=()=>{if(!root.isConnected)return;mv([box.offsetWidth*0.55,box.offsetHeight-30],0);l.textContent='Find the cart';const t0=Date.now();let i=0;
const nx=()=>{if(!root.isConnected)return;if(i<ws.length){mv(off(ws[i]),ms);const last=i===ws.length-1;i++;setTimeout(()=>{if(!last){l.textContent='Not here...';setTimeout(nx,pause)}else{cart.classList.add('u03-hit');l.textContent='Found in '+((Date.now()-t0)/1000).toFixed(1)+' s';setTimeout(()=>cart.classList.remove('u03-hit'),250)}},ms)}};
setTimeout(nx,500);setTimeout(go,5200)};go()};
run('.uxv-b',650,350);run('.uxv-a',550,0)`),

UXL('miller',"Miller's law",'Short-term memory holds only a few items at once. Before: one long run of ten digits. After: the same digits in chunks of 3-3-4, easy to recall.',
`<div class="u04"><small class="u04-q"></small><div class="u04-n" data-g="10"></div><div class="u04-r" data-r="846215"></div></div>`,
`<div class="u04"><small class="u04-q"></small><div class="u04-n" data-g="3,3,4"></div><div class="u04-r" data-r="8462159307"></div></div>`,
`.u04{width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:6px}
.u04-q{font-size:9px;color:#9a9db8;height:12px}
.u04-n,.u04-r{display:flex;justify-content:center;align-items:center;height:26px;width:100%;border-radius:7px;background:#1b1e3a;font:700 12px ui-monospace,Menlo,monospace;transition:filter .4s,opacity .4s}
.u04-n span{opacity:0;transform:translateY(4px);transition:opacity .25s,transform .25s}
.u04-n span.u04-in{opacity:1;transform:none}
.u04-n span.u04-g{margin-left:6px}
.u04-n.u04-hid{filter:blur(5px);opacity:.25}
.u04-r{background:none;border:1px dashed #ffffff26;min-height:26px}
.u04-r span.u04-g{margin-left:6px}
.u04-r em{font-style:normal;color:#ff8a6a}
.uxv-a .u04-r.u04-ok{border:1px solid #22c08a;color:#5fe0a8}
.uxv-b .u04-r.u04-bad{border:1px solid #ff5a3699}`,
`const D='8462159307';
const run=sel=>{const box=root.querySelector(sel+' .u04'),q=box.querySelector('.u04-q'),n=box.querySelector('.u04-n'),r=box.querySelector('.u04-r'),gs=n.dataset.g.split(',').map(Number),rec=r.dataset.r;
const starts=[];let s=0;gs.forEach(g=>{starts.push(s);s+=g});
const sp=(ch,i)=>'<span'+(i&&starts.indexOf(i)>=0?' class="u04-g"':'')+'>'+ch+'</span>';
n.innerHTML=D.split('').map(sp).join('');const ds=[].slice.call(n.children);
const go=()=>{if(!root.isConnected)return;q.textContent='Remember this';n.classList.remove('u04-hid');r.className='u04-r';r.innerHTML='';ds.forEach(d=>d.classList.remove('u04-in'));
ds.forEach((d,i)=>setTimeout(()=>d.classList.add('u04-in'),200+i*90));
setTimeout(()=>{if(!root.isConnected)return;n.classList.add('u04-hid');q.textContent='Now type it'},2300);
let k=0;const ty=()=>{if(!root.isConnected)return;if(k<rec.length){k++;r.innerHTML=rec.slice(0,k).split('').map(sp).join('');setTimeout(ty,110)}else if(rec.length<D.length){r.innerHTML+='<em>&nbsp;? ? ? ?</em>';r.classList.add('u04-bad');q.textContent='Forgot the rest'}else{r.classList.add('u04-ok');q.textContent='All 10 recalled'}};
setTimeout(ty,2800);setTimeout(go,6200)};go()};
run('.uxv-b');run('.uxv-a')`),

UXL('doherty',"Doherty threshold",'People stay in flow when the system answers in under about 0.4 s. Before: a dead tap, then a long spinner. After: instant press feedback and results in 0.3 s.',
`<div class="u05"><div class="u05-p"><b class="u05-btn">Search</b><div class="u05-res"><i></i><i></i><i></i></div><span class="u05-sp"></span></div><small class="u05-l"></small></div>`,
`<div class="u05"><div class="u05-p"><b class="u05-btn">Search</b><div class="u05-res"><i></i><i></i><i></i></div><span class="u05-sp"></span></div><small class="u05-l"></small></div>`,
`.u05{width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:8px}
.u05-p{position:relative;width:100%;height:88px;border-radius:8px;background:#f4f5fb;padding:7px;box-sizing:border-box;display:flex;flex-direction:column;gap:6px}
.u05-btn{display:grid;place-items:center;height:20px;border-radius:6px;background:#3b4bff;color:#fff;font:700 10px system-ui;transition:transform .08s,background .08s}
.u05-btn.u05-dn{transform:scale(.94);background:#2a36c8}
.u05-res{display:flex;flex-direction:column;gap:5px}
.u05-res i{height:10px;border-radius:3px;background:#dfe2f2;opacity:0;transition:opacity .2s}
.u05-res i:nth-child(2){width:80%}.u05-res i:nth-child(3){width:60%}
.u05-res.u05-sk i{opacity:1;background:linear-gradient(90deg,#e6e8f3,#f7f8fc,#e6e8f3);background-size:200% 100%;animation:u05xsh .6s linear infinite}
.u05-res.u05-ok i{opacity:1;background:#3b4bff44;animation:none}
.u05-sp{position:absolute;left:50%;top:52px;width:16px;height:16px;margin-left:-8px;border-radius:50%;border:2px solid #c9cce6;border-top-color:#3b4bff;opacity:0;animation:u05xsp .7s linear infinite}
.u05-sp.u05-on{opacity:1}
.u05-l{font:700 10px system-ui;height:13px}
.uxv-b .u05-l{color:#ff8a6a}.uxv-a .u05-l{color:#5fe0a8}
@keyframes u05xsp{to{transform:rotate(360deg)}}
@keyframes u05xsh{to{background-position:-200% 0}}`,
`const run=(sel,fast)=>{const box=root.querySelector(sel+' .u05'),b=box.querySelector('.u05-btn'),rs=box.querySelector('.u05-res'),sp=box.querySelector('.u05-sp'),l=box.querySelector('.u05-l');let t0=0,done=0;
const tick=()=>{if(!root.isConnected||done)return;l.textContent='Waiting '+((Date.now()-t0)/1000).toFixed(1)+' s';setTimeout(tick,60)};
const go=()=>{if(!root.isConnected)return;rs.className='u05-res';sp.classList.remove('u05-on');b.classList.remove('u05-dn');l.textContent='Tap Search';done=0;
setTimeout(()=>{if(!root.isConnected)return;t0=Date.now();tick();
if(fast){b.classList.add('u05-dn');setTimeout(()=>b.classList.remove('u05-dn'),140);setTimeout(()=>rs.classList.add('u05-sk'),60);setTimeout(()=>{done=1;rs.className='u05-res u05-ok';l.textContent='Results in 0.3 s'},300)}
else{setTimeout(()=>sp.classList.add('u05-on'),450);setTimeout(()=>{done=1;sp.classList.remove('u05-on');rs.className='u05-res u05-ok';l.textContent='Results in 2.4 s'},2400)}},700);
setTimeout(go,5000)};go()};
run('.uxv-b',0);run('.uxv-a',1)`),

UXL('tesler',"Tesler's law",'Some complexity cannot be removed, only moved. Before: the user types every address field. After: the user types the postcode and the app fills the rest.',
`<div class="u06"><div class="u06-f"><i data-v="94103">Postcode</i><i data-v="San Francisco">City</i><i data-v="CA">State</i><i data-v="USA">Country</i></div><small class="u06-l"></small></div>`,
`<div class="u06"><div class="u06-f"><i data-v="94103">Postcode</i><i data-v="San Francisco" data-a="1">City</i><i data-v="CA" data-a="1">State</i><i data-v="USA" data-a="1">Country</i></div><small class="u06-l"></small></div>`,
`.u06{width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:8px}
.u06-f{width:100%;display:flex;flex-direction:column;gap:4px}
.u06-f i{position:relative;box-sizing:border-box;display:flex;align-items:center;height:17px;padding:0 6px;border-radius:5px;background:#1b1e3a;border:1px solid #ffffff14;font:normal 9px system-ui;color:#9a9db8;transition:background .25s,border-color .25s,color .25s}
.u06-f i.u06-ty{border-color:#7d88ff;color:#eef0fb}
.u06-f i.u06-fl{color:#eef0fb}
.u06-f i.u06-au{background:#22c08a22;border-color:#22c08a88;color:#eef0fb}
.u06-f i.u06-au::after{content:"auto";position:absolute;right:5px;font-size:8px;color:#5fe0a8}
.u06-l{font:700 10px system-ui;height:13px}
.uxv-b .u06-l{color:#ff8a6a}.uxv-a .u06-l{color:#5fe0a8}`,
`const run=sel=>{const box=root.querySelector(sel+' .u06'),fs=[].slice.call(box.querySelectorAll('.u06-f i')),l=box.querySelector('.u06-l');const lab=fs.map(f=>f.textContent);
const go=()=>{if(!root.isConnected)return;fs.forEach((f,i)=>{f.className='';f.textContent=lab[i]});let n=0;l.textContent='You type: 0 fields';
const typeF=(i)=>{if(!root.isConnected)return;if(i>=fs.length){l.textContent='You typed '+n+' field'+(n>1?'s':'');return}const f=fs[i],v=f.dataset.v;
if(f.dataset.a){fs.slice(i).forEach((g,j)=>setTimeout(()=>{g.textContent=g.dataset.v;g.className='u06-au'},j*120));setTimeout(()=>{l.textContent='You typed 1, app did 3'},400);return}
f.className='u06-ty';n++;l.textContent='You type: '+n+' field'+(n>1?'s':'');let k=0;const ch=()=>{if(!root.isConnected)return;k++;f.textContent=v.slice(0,k);if(k<v.length)setTimeout(ch,75);else{f.className='u06-fl';setTimeout(()=>typeF(i+1),200)}};ch()};
setTimeout(()=>typeF(0),500);setTimeout(go,5600)};go()};
run('.uxv-b');run('.uxv-a')`),

UXL('postel',"Postel's law",'Be liberal in what you accept, strict in what you show. Before: any date not typed as DD/MM/YYYY is rejected. After: common formats are accepted and shown in one clear form.',
`<div class="u07"><small>Date</small><div class="u07-i"><span></span><b class="u07-k"></b></div><small class="u07-m"></small></div>`,
`<div class="u07"><small>Date</small><div class="u07-i"><span></span><b class="u07-k"></b></div><small class="u07-m"></small></div>`,
`.u07{width:100%;display:flex;flex-direction:column;gap:5px;padding-top:10px}
.u07>small:first-child{font-size:9px;color:#9a9db8}
.u07-i{display:flex;align-items:center;height:24px;padding:0 7px;border-radius:6px;background:#f4f5fb;color:#14152a;font:600 11px system-ui;border:2px solid #f4f5fb;transition:border-color .2s}
.u07-k{width:1px;height:12px;background:#3b4bff;margin-left:1px;animation:u07xbl 1s steps(1) infinite}
.u07-i.u07-bad{border-color:#ff5a36;animation:u07xsh .3s}
.u07-i.u07-ok{border-color:#22c08a}
.u07-m{font:700 10px system-ui;min-height:26px;line-height:1.25}
.u07-m.u07-bad{color:#ff8a6a}.u07-m.u07-ok{color:#5fe0a8}
@keyframes u07xbl{50%{opacity:0}}
@keyframes u07xsh{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}`,
`const EX=['5/3/2026','5 Mar 26','2026-03-05'];
const run=(sel,ok)=>{const box=root.querySelector(sel+' .u07'),f=box.querySelector('.u07-i'),s=f.querySelector('span'),m=box.querySelector('.u07-m');let e=0;
const go=()=>{if(!root.isConnected)return;const v=EX[e%EX.length];e++;f.className='u07-i';m.className='u07-m';m.textContent='';s.textContent='';let k=0;
const ty=()=>{if(!root.isConnected)return;k++;s.textContent=v.slice(0,k);if(k<v.length)setTimeout(ty,70);else setTimeout(()=>{if(ok){f.className='u07-i u07-ok';m.className='u07-m u07-ok';m.textContent='Got it: Thu, 5 Mar 2026'}else{f.className='u07-i u07-bad';m.className='u07-m u07-bad';m.textContent='Invalid. Use DD/MM/YYYY'}},250)};
setTimeout(ty,300);setTimeout(go,2400)};go()};
run('.uxv-b',0);run('.uxv-a',1)`),

UXL('peakend',"Peak–end rule",'People judge an experience by its best moment and its end. Before: a flat flow that ends on an error. After: one moment of delight and a clear, happy finish.',
`<div class="u08"><svg viewBox="0 0 120 66"><path class="u08-g" d="M4 50H116"/><path class="u08-ln" pathLength="1" d="M8 34C20 34 26 40 38 38S56 32 68 36S90 40 104 54"/><circle class="u08-e" cx="104" cy="54" r="3.5"/><text class="u08-t u08-te" x="98" y="63" text-anchor="end">Error</text></svg><small class="u08-l">Remembered: meh</small></div>`,
`<div class="u08"><svg viewBox="0 0 120 66"><path class="u08-g" d="M4 50H116"/><path class="u08-ln" pathLength="1" d="M8 34C20 34 26 40 38 38S54 12 64 14S80 32 90 26S100 16 104 14"/><circle class="u08-pk" cx="64" cy="14" r="3"/><text class="u08-t u08-tp" x="64" y="8" text-anchor="middle">Wow</text><circle class="u08-e" cx="104" cy="14" r="3.5"/><text class="u08-t u08-te" x="104" y="7" text-anchor="middle">Done</text></svg><small class="u08-l">Remembered: great</small></div>`,
`.u08{width:100%;display:flex;flex-direction:column;align-items:center;gap:4px;padding-top:12px}
.u08 svg{width:100%;height:auto;display:block;overflow:visible}
.u08-g{stroke:#ffffff1f;stroke-width:1;stroke-dasharray:2 3}
.u08-ln{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1}
.uxv-b .u08-ln{stroke:#9a9db8}.uxv-a .u08-ln{stroke:#7d88ff}
.u08.u08-on .u08-ln{transition:stroke-dashoffset 2s cubic-bezier(.45,0,.4,1);stroke-dashoffset:0}
.u08-e,.u08-pk,.u08-t,.u08-l{opacity:0;transform-box:fill-box;transform-origin:center;transition:opacity .3s,transform .3s}
.u08-e,.u08-pk{transform:scale(0)}
.uxv-b .u08-e{fill:#ff5a36}.uxv-a .u08-e{fill:#22c08a}.u08-pk{fill:#ffcf4a}
.u08-t{font:700 8px system-ui;fill:#eef0fb}
.uxv-b .u08-t.u08-te{fill:#ff8a6a}.uxv-a .u08-t.u08-te{fill:#5fe0a8}.u08-t.u08-tp{fill:#ffcf4a}
.u08.u08-on .u08-pk,.u08.u08-on .u08-t.u08-tp{opacity:1;transform:none;transition-delay:1.05s}
.u08.u08-on .u08-e,.u08.u08-on .u08-t.u08-te{opacity:1;transform:none;transition-delay:2s}
.u08-l{font:700 10px system-ui}
.u08.u08-on .u08-l{opacity:1;transition-delay:2.4s}
.uxv-b .u08-l{color:#ff8a6a}.uxv-a .u08-l{color:#5fe0a8}`,
`const bs=[].slice.call(root.querySelectorAll('.u08'));
const go=()=>{if(!root.isConnected)return;bs.forEach(b=>b.classList.remove('u08-on'));void root.offsetWidth;setTimeout(()=>{if(!root.isConnected)return;bs.forEach(b=>b.classList.add('u08-on'))},400);setTimeout(go,5400)};go()`),

UXL('aesthetic',"Aesthetic–usability effect",'People see good-looking design as easier to use and forgive small delays in it. Before: a cluttered form, a short wait feels broken. After: a tidy form, the same wait feels fine.',
`<div class="u09"><div class="u09-k"><b>Log in</b><i>Email</i><i>Password</i><s class="u09-btn">SUBMIT!!</s></div><span class="u09-r">Is it broken?</span></div>`,
`<div class="u09"><div class="u09-k"><b>Log in</b><i>Email</i><i>Password</i><s class="u09-btn">Continue</s></div><span class="u09-r">Loading, fine</span></div>`,
`.u09{position:relative;width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:6px}
.u09-k{width:100%;display:flex;flex-direction:column;box-sizing:border-box}
.u09-k b,.u09-k i,.u09-k s{font-style:normal;text-decoration:none}
.uxv-b .u09-k{background:#e9e1b8;border:2px solid #c03cff;padding:3px;gap:2px;font-family:Times,serif;color:#222}
.uxv-b .u09-k b{font-size:12px;color:#d00;text-align:right}
.uxv-b .u09-k i{font-size:9px;background:#fff;border:1px solid #888;padding:1px 3px}
.uxv-b .u09-k i:nth-of-type(1){width:70%}.uxv-b .u09-k i:nth-of-type(2){width:88%;margin-left:8px}
.uxv-b .u09-btn{align-self:flex-start;margin-left:14px;background:#7cff3a;color:#e00;font:700 9px Times,serif;padding:2px 5px;border:1px outset #555}
.uxv-a .u09-k{background:#f4f5fb;border-radius:9px;padding:7px;gap:4px;color:#14152a;font-family:system-ui}
.uxv-a .u09-k b{font-size:11px}
.uxv-a .u09-k i{font-size:9px;color:#8a8da6;background:#fff;border:1px solid #e1e3ef;border-radius:5px;padding:3px 5px}
.uxv-a .u09-btn{display:block;text-align:center;background:#3b4bff;color:#fff;font:700 9px system-ui;border-radius:6px;padding:4px}
.u09-btn{transition:transform .1s,opacity .2s}
.u09-btn.u09-dn{transform:scale(.94)}
.u09-btn.u09-ld{opacity:.55}
.u09-r{font:700 10px system-ui;padding:2px 8px;border-radius:99px;opacity:0;transform:translateY(4px);transition:opacity .25s,transform .25s}
.uxv-b .u09-r{background:#ff5a3626;color:#ff8a6a}.uxv-a .u09-r{background:#22c08a26;color:#5fe0a8}
.u09-r.u09-on{opacity:1;transform:none}`,
`const ps=[].slice.call(root.querySelectorAll('.u09')).map(b=>({b:b.querySelector('.u09-btn'),r:b.querySelector('.u09-r')}));
const go=()=>{if(!root.isConnected)return;ps.forEach(p=>{p.b.className='u09-btn';p.r.classList.remove('u09-on')});
setTimeout(()=>ps.forEach(p=>{p.b.classList.add('u09-dn');setTimeout(()=>p.b.className='u09-btn u09-ld',140)}),900);
setTimeout(()=>ps.forEach(p=>p.r.classList.add('u09-on')),1700);
setTimeout(()=>ps.forEach(p=>p.b.className='u09-btn'),3400);setTimeout(go,5000)};go()`),

UXL('vonrestorff',"Von Restorff effect",'The item that looks different gets noticed and remembered. Before: six identical buttons, the eye hunts for Save. After: Save is the one coloured button and the eye lands on it.',
`<div class="u10"><div class="u10-g"><i>Copy</i><i>Move</i><i>Share</i><i>Print</i><i>Rename</i><i class="u10-t">Save</i></div><span class="u10-o"></span><small class="u10-l"></small></div>`,
`<div class="u10"><div class="u10-g"><i>Copy</i><i>Move</i><i>Share</i><i>Print</i><i>Rename</i><i class="u10-t u10-hl">Save</i></div><span class="u10-o"></span><small class="u10-l"></small></div>`,
`.u10{position:relative;width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:10px}
.u10-g{display:grid;grid-template-columns:1fr 1fr;gap:5px;width:100%}
.u10-g i{font-style:normal;text-align:center;font-size:9px;padding:5px 0;border-radius:6px;background:#1b1e3a;color:#9a9db8;border:1px solid #ffffff14}
.u10-g i.u10-hl{background:#3b4bff;color:#fff;border-color:#7d88ff;font-weight:700}
.u10-o{position:absolute;left:0;top:0;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;border:2px solid #ffcf4a;box-shadow:0 0 10px #ffcf4a66;opacity:0;transition-property:transform,opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);pointer-events:none}
.u10-o.u10-on{opacity:1}
.u10-l{font:700 10px system-ui;height:13px}
.uxv-b .u10-l{color:#ff8a6a}.uxv-a .u10-l{color:#5fe0a8}`,
`const run=(sel,order,ms)=>{const box=root.querySelector(sel+' .u10'),is=[].slice.call(box.querySelectorAll('.u10-g i')),o=box.querySelector('.u10-o'),l=box.querySelector('.u10-l');
const at=(el,d)=>{let x=el.offsetWidth/2,y=el.offsetHeight/2,e=el;while(e&&e!==box){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}o.style.transitionDuration=d+'ms';o.style.transform='translate('+x+'px,'+y+'px)'};
const go=()=>{if(!root.isConnected)return;o.classList.remove('u10-on');at(box.querySelector('.u10-l'),0);l.textContent='Find Save';const t0=Date.now();let i=0;
const nx=()=>{if(!root.isConnected)return;at(is[order[i]],ms);i++;if(i<order.length)setTimeout(nx,ms+80);else setTimeout(()=>{l.textContent='Seen in '+((Date.now()-t0)/1000).toFixed(1)+' s'},ms)};
setTimeout(()=>{o.classList.add('u10-on');nx()},600);setTimeout(go,5000)};go()};
run('.uxv-b',[0,1,2,3,4,5],300);run('.uxv-a',[5],320)`)
);
