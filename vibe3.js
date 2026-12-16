// Vibe-code fixes, part 3
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws','Vibe-code fixes'].includes(e.cat)).length,0,

VCF('nolabel',"Placeholder as the only label",'Once the user types, the placeholder is gone and nobody remembers what the field was. Fix: a visible label above the input, or a floating label that moves up.',
`<div class="v21"><div class="v21-app"><div class="v21-i"><span class="v21-ph">First name</span><span class="v21-t"></span></div><div class="v21-i"><span class="v21-ph">Last name</span><span class="v21-t"></span></div><p class="v21-m">Was that first or last?</p></div></div>`,
`<div class="v21"><div class="v21-app"><div class="v21-i"><span class="v21-ph">First name</span><span class="v21-t"></span></div><div class="v21-i"><span class="v21-ph">Last name</span><span class="v21-t"></span></div><p class="v21-m">Labels stay visible</p></div></div>`,
`.v21{width:100%;max-width:150px;margin-top:8px}
.v21-app{background:#f4f5fb;color:#14152a;border-radius:9px;padding:8px 7px 6px;display:flex;flex-direction:column;gap:7px}
.v21-i{position:relative;height:28px;border:1px solid #c9cbe0;border-radius:6px;background:#fff;font-size:10px;box-sizing:border-box;transition:border-color .2s,box-shadow .2s}
.v21-ph{position:absolute;left:7px;top:8px;color:#8c8fa8;transition:all .2s;white-space:nowrap}
.v21-t{position:absolute;left:7px;top:8px;font-weight:600}
.uxv-a .v21-t{top:12px}
.v21-i.on .v21-ph{opacity:0}
.uxv-a .v21-i.on .v21-ph{opacity:1;top:2px;font-size:7.5px;font-weight:600;color:#3b4bff}
.v21-i.f{border-color:#3b4bff;box-shadow:0 0 0 2px #3b4bff33}
.v21-m{margin:0;font-size:9px;line-height:12px;height:12px;font-weight:700;opacity:0;transition:opacity .3s;white-space:nowrap}
.uxv-b .v21-m{color:#d83a17}.uxv-a .v21-m{color:#138a5f}
.v21-m.on{opacity:1}`,
`const go=()=>{if(!root.isConnected)return;
['.uxv-b','.uxv-a'].forEach(s=>{const b=root.querySelector(s+' .v21'),ins=b.querySelectorAll('.v21-i'),m=b.querySelector('.v21-m');
ins.forEach(i=>{i.classList.remove('on','f');i.querySelector('.v21-t').textContent=''});m.classList.remove('on');
const typ=(i,txt,at)=>setTimeout(()=>{if(!root.isConnected)return;i.classList.add('f');
for(let k=1;k<=txt.length;k++)setTimeout(()=>{if(!root.isConnected)return;i.classList.add('on');i.querySelector('.v21-t').textContent=txt.slice(0,k);if(k===txt.length)setTimeout(()=>i.classList.remove('f'),300)},k*120)},at);
typ(ins[0],'Tran',500);typ(ins[1],'Minh',1500);setTimeout(()=>m.classList.add('on'),2500)});
setTimeout(go,5400)};go()`),

VCF('doublesubmit',"Double submit",'An impatient double tap sends the request twice and creates two orders. Fix: disable the button on the first tap, show progress, and use an idempotency key on the server.',
`<div class="v22"><div class="v22-app"><div class="v22-btn"><i class="v22-sp"></i><span class="v22-lb">Place order</span></div><div class="v22-list"></div><p class="v22-m"></p></div></div>`,
`<div class="v22"><div class="v22-app"><div class="v22-btn"><i class="v22-sp"></i><span class="v22-lb">Place order</span></div><div class="v22-list"></div><p class="v22-m"></p></div></div>`,
`.v22{width:100%;max-width:150px;margin-top:8px}
.v22-app{background:#f4f5fb;color:#14152a;border-radius:9px;padding:8px 7px;display:flex;flex-direction:column;gap:5px;height:104px;box-sizing:border-box}
.v22-btn{position:relative;height:26px;border-radius:7px;background:#3b4bff;color:#fff;font:700 10px system-ui;display:flex;align-items:center;justify-content:center;gap:5px;transition:background .25s,opacity .25s;flex:none}
.v22-btn::after{content:'';position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;border-radius:50%;background:#ffffffaa;opacity:0;pointer-events:none}
.v22-btn.hit::after{animation:v22xtap .45s ease-out}
.v22-btn.busy{background:#7d88ff}
.v22-btn.done{background:#22c08a}
.v22-sp{display:none;width:8px;height:8px;border:2px solid #fff;border-top-color:transparent;border-radius:50%;animation:v22xspin .7s linear infinite}
.v22-btn.busy .v22-sp{display:block}
.v22-list{display:flex;flex-direction:column;gap:3px}
.v22-r{font-size:9px;background:#fff;border:1px solid #dfe1ee;border-radius:5px;padding:3px 6px;animation:v22xin .3s ease-out;white-space:nowrap;overflow:hidden}
.v22-r.dup{border-color:#ff5a36;background:#fff1ed}
.v22-m{margin:auto 0 0;font-size:9px;font-weight:700;height:12px;line-height:12px;white-space:nowrap}
.uxv-b .v22-m{color:#d83a17}.uxv-a .v22-m{color:#138a5f}
@keyframes v22xtap{0%{opacity:1;transform:scale(.3)}100%{opacity:0;transform:scale(2.6)}}
@keyframes v22xspin{to{transform:rotate(360deg)}}
@keyframes v22xin{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}`,
`const q=s=>root.querySelector(s);const at=(ms,f)=>setTimeout(()=>{if(root.isConnected)f()},ms);
const tap=el=>{el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')};
const row=(list,txt,dup)=>{const r=document.createElement('div');r.className='v22-r'+(dup?' dup':'');r.textContent=txt;list.appendChild(r)};
const go=()=>{if(!root.isConnected)return;
const B=q('.uxv-b .v22'),A=q('.uxv-a .v22');
[B,A].forEach(x=>{const b=x.querySelector('.v22-btn');b.className='v22-btn';b.querySelector('.v22-lb').textContent='Place order';x.querySelector('.v22-list').innerHTML='';x.querySelector('.v22-m').textContent=''});
const bb=B.querySelector('.v22-btn'),ab=A.querySelector('.v22-btn');
at(700,()=>tap(bb));at(950,()=>tap(bb));
at(1500,()=>row(B.querySelector('.v22-list'),'Order #1041 · $24'));
at(1800,()=>row(B.querySelector('.v22-list'),'Order #1042 · $24',1));
at(2300,()=>{B.querySelector('.v22-m').textContent='Charged twice'});
at(700,()=>{tap(ab);ab.classList.add('busy');ab.querySelector('.v22-lb').textContent='Placing…'});
at(950,()=>tap(ab));
at(1900,()=>{ab.classList.remove('busy');ab.classList.add('done');ab.querySelector('.v22-lb').textContent='Order placed';row(A.querySelector('.v22-list'),'Order #1041 · $24')});
at(2300,()=>{A.querySelector('.v22-m').textContent='One tap, one order'});
setTimeout(go,5200)};go()`),

VCF('lostinput',"Form wiped after an error",'One bad field and the whole form is cleared, so the user types everything again. Fix: keep every value in state after a failed submit and mark only the invalid field.',
`<div class="v23"><div class="v23-app"><p class="v23-ban">Invalid email</p><div class="v23-f"><small>Name</small><div class="v23-i"><span class="v23-t"></span></div></div><div class="v23-f"><small>Email</small><div class="v23-i"><span class="v23-t"></span></div><p class="v23-h"></p></div><div class="v23-btn">Sign up</div></div></div>`,
`<div class="v23"><div class="v23-app"><p class="v23-ban"></p><div class="v23-f"><small>Name</small><div class="v23-i"><span class="v23-t"></span></div></div><div class="v23-f"><small>Email</small><div class="v23-i"><span class="v23-t"></span></div><p class="v23-h"></p></div><div class="v23-btn">Sign up</div></div></div>`,
`.v23{width:100%;max-width:150px;margin-top:8px}
.v23-app{position:relative;background:#f4f5fb;color:#14152a;border-radius:9px;padding:6px 7px;display:flex;flex-direction:column;gap:3px}
.v23-ban{position:absolute;left:5px;right:5px;top:-18px;margin:0;background:#ff5a36;color:#fff;font:700 8.5px/15px system-ui;text-align:center;border-radius:5px;opacity:0;transform:translateY(-4px);transition:all .25s}
.v23-ban.on{opacity:1;transform:none}
.v23-f small{display:block;font-size:7.5px;font-weight:600;color:#5b5e78;margin-bottom:1px}
.v23-i{height:18px;border:1px solid #c9cbe0;border-radius:5px;background:#fff;font-size:9.5px;line-height:16px;padding:0 5px;box-sizing:border-box;white-space:nowrap;overflow:hidden;transition:border-color .2s,background .2s}
.v23-i.flash{background:#ffe6df}
.v23-i.bad{border-color:#ff5a36;box-shadow:0 0 0 2px #ff5a3622}
.v23-i.ok{border-color:#22c08a}
.v23-t{font-weight:600}
.v23-h{margin:1px 0 0;height:10px;font-size:7.5px;line-height:10px;font-weight:600;white-space:nowrap}
.v23-h.bad{color:#d83a17}.v23-h.ok{color:#138a5f}
.v23-btn{position:relative;margin-top:1px;height:19px;border-radius:6px;background:#3b4bff;color:#fff;font:700 9px/19px system-ui;text-align:center;transition:transform .12s}
.v23-btn.hit{transform:scale(.92)}`,
`const at=(ms,f)=>setTimeout(()=>{if(root.isConnected)f()},ms);
const typ=(el,txt,ms,from)=>{for(let k=1;k<=txt.length;k++)at(ms+k*70,()=>{el.textContent=(from||'')+txt.slice(0,k)})};
const go=()=>{if(!root.isConnected)return;
['.uxv-b','.uxv-a'].forEach((s,side)=>{const b=root.querySelector(s+' .v23'),ts=b.querySelectorAll('.v23-t'),is=b.querySelectorAll('.v23-i'),h=b.querySelector('.v23-h'),ban=b.querySelector('.v23-ban'),btn=b.querySelector('.v23-btn');
ts.forEach(t=>t.textContent='');is.forEach(i=>i.className='v23-i');h.className='v23-h';h.textContent='';ban.classList.remove('on');
typ(ts[0],'Minh Tran',300);typ(ts[1],'minh@mail',1050);
at(2100,()=>btn.classList.add('hit'));at(2240,()=>btn.classList.remove('hit'));
if(!side){at(2350,()=>{is.forEach(i=>i.classList.add('flash'));ban.classList.add('on')});
at(2550,()=>{ts.forEach(t=>t.textContent='');is.forEach(i=>i.classList.remove('flash'))});
at(3100,()=>{h.className='v23-h bad';h.textContent='Type it all again'})}
else{at(2350,()=>{is[1].classList.add('bad');h.className='v23-h bad';h.textContent='Missing domain, e.g. .com'});
typ(ts[1],'.com',3200,'minh@mail');
at(3600,()=>{is[1].className='v23-i ok';h.className='v23-h ok';h.textContent='Looks good'})}});
setTimeout(go,5600)};go()`),

VCF('errormsg',"Vague error messages",'A "Something went wrong" toast far from the field tells the user nothing. Fix: say what failed and how to fix it, right under the field, and link it with aria-describedby.',
`<div class="v24"><div class="v24-app"><p class="v24-toast">Something went wrong</p><small>Password</small><div class="v24-i"><span class="v24-t"></span></div><p class="v24-h"></p><div class="v24-btn">Create account</div></div></div>`,
`<div class="v24"><div class="v24-app"><p class="v24-toast"></p><small>Password</small><div class="v24-i"><span class="v24-t"></span></div><p class="v24-h"></p><div class="v24-btn">Create account</div></div></div>`,
`.v24{width:100%;max-width:150px;margin-top:8px}
.v24-app{background:#f4f5fb;color:#14152a;border-radius:9px;padding:5px 7px 7px;display:flex;flex-direction:column}
.v24-toast{margin:0 0 6px;height:15px;border-radius:5px;font:600 8.5px/15px system-ui;text-align:center;color:#fff;background:#14152a;opacity:0;transform:translateY(-3px);transition:all .25s;white-space:nowrap;overflow:hidden}
.uxv-a .v24-toast{visibility:hidden}
.v24-toast.on{opacity:1;transform:none}
.v24-app small{font-size:7.5px;font-weight:600;color:#5b5e78;margin-bottom:1px}
.v24-i{height:19px;border:1px solid #c9cbe0;border-radius:5px;background:#fff;font-size:10px;line-height:17px;padding:0 5px;box-sizing:border-box;letter-spacing:1px;transition:border-color .2s}
.v24-i.bad{border-color:#ff5a36;box-shadow:0 0 0 2px #ff5a3622}
.v24-i.ok{border-color:#22c08a}
.v24-h{margin:2px 0 4px;height:20px;font-size:7.5px;line-height:10px;font-weight:600}
.v24-h.bad{color:#d83a17}.v24-h.ok{color:#138a5f}
.v24-btn{height:19px;border-radius:6px;background:#3b4bff;color:#fff;font:700 9px/19px system-ui;text-align:center;transition:transform .12s}
.v24-btn.hit{transform:scale(.92)}`,
`const at=(ms,f)=>setTimeout(()=>{if(root.isConnected)f()},ms);
const dots=(el,n,ms,from)=>{for(let k=1;k<=n;k++)at(ms+k*110,()=>{el.textContent='•'.repeat(from+k)})};
const go=()=>{if(!root.isConnected)return;
['.uxv-b','.uxv-a'].forEach((s,side)=>{const b=root.querySelector(s+' .v24'),t=b.querySelector('.v24-t'),i=b.querySelector('.v24-i'),h=b.querySelector('.v24-h'),to=b.querySelector('.v24-toast'),btn=b.querySelector('.v24-btn');
t.textContent='';i.className='v24-i';h.className='v24-h';h.textContent='';to.classList.remove('on');
dots(t,5,300,0);at(1300,()=>btn.classList.add('hit'));at(1440,()=>btn.classList.remove('hit'));
if(!side){at(1550,()=>to.classList.add('on'));at(3300,()=>to.classList.remove('on'));at(3700,()=>{btn.classList.add('hit')});at(3840,()=>btn.classList.remove('hit'));at(3950,()=>to.classList.add('on'));at(5100,()=>to.classList.remove('on'))}
else{at(1550,()=>{i.classList.add('bad');h.className='v24-h bad';h.textContent='Use 8 or more characters. You have 5.'});
dots(t,3,2600,5);at(3050,()=>{i.className='v24-i ok';h.className='v24-h ok';h.textContent='Long enough'})}});
setTimeout(go,5600)};go()`),

VCF('emptystate',"Blank empty state",'An empty list renders as nothing, so users think the app is broken. Fix: when items.length is 0, say why it is empty and show the first action as a button.',
`<div class="v25"><div class="v25-app"><b class="v25-hd">Projects</b><div class="v25-area"><div class="v25-sk"><i></i><i></i><i></i></div></div></div></div>`,
`<div class="v25"><div class="v25-app"><b class="v25-hd">Projects</b><div class="v25-area"><div class="v25-sk"><i></i><i></i><i></i></div><div class="v25-es"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 7h7l2 2h9v10H3z" fill="none" stroke="#3b4bff" stroke-width="2" stroke-linejoin="round"/></svg><b>No projects yet</b><span>Create one to start tracking work</span><div class="v25-btn">+ New project</div></div><div class="v25-row">Untitled project</div></div></div></div>`,
`.v25{width:100%;max-width:150px;margin-top:8px}
.v25-app{background:#f4f5fb;color:#14152a;border-radius:9px;padding:6px 7px 7px}
.v25-hd{display:block;font-size:10px;padding-bottom:4px;border-bottom:1px solid #dfe1ee}
.v25-area{position:relative;height:78px}
.v25-sk,.v25-es,.v25-row{position:absolute;left:0;right:0;opacity:0;transition:opacity .3s}
.v25-sk{top:6px;display:flex;flex-direction:column;gap:5px}
.v25-sk i{height:12px;border-radius:4px;background:linear-gradient(90deg,#e3e5f0 0%,#f8f9fd 50%,#e3e5f0 100%);background-size:200% 100%;animation:v25xsh 1s linear infinite}
.v25-sk i:nth-child(2){width:80%}.v25-sk i:nth-child(3){width:60%}
.v25-es{top:4px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px}
.v25-es b{font-size:9.5px}
.v25-es span{font-size:7.5px;color:#5b5e78;line-height:1.2}
.v25-btn{margin-top:3px;padding:0 8px;height:17px;border-radius:6px;background:#3b4bff;color:#fff;font:700 8.5px/17px system-ui;transition:transform .12s}
.v25-btn.hit{transform:scale(.9)}
.v25-row{top:6px;font-size:9px;font-weight:600;background:#fff;border:1px solid #dfe1ee;border-radius:5px;padding:4px 6px;transform:translateY(-4px);transition:opacity .3s,transform .3s}
.v25 .on{opacity:1}.v25-row.on{transform:none}
@keyframes v25xsh{from{background-position:200% 0}to{background-position:0 0}}`,
`const at=(ms,f)=>setTimeout(()=>{if(root.isConnected)f()},ms);
const go=()=>{if(!root.isConnected)return;
['.uxv-b','.uxv-a'].forEach((s,side)=>{const b=root.querySelector(s+' .v25'),sk=b.querySelector('.v25-sk'),es=b.querySelector('.v25-es'),r=b.querySelector('.v25-row'),btn=b.querySelector('.v25-btn');
sk.classList.add('on');if(es)es.classList.remove('on');if(r)r.classList.remove('on');
at(1300,()=>{sk.classList.remove('on');if(es)es.classList.add('on')});
if(side){at(3300,()=>btn.classList.add('hit'));at(3450,()=>btn.classList.remove('hit'));at(3600,()=>{es.classList.remove('on');r.classList.add('on')})}});
setTimeout(go,5600)};go()`),

VCF('infinitespinner',"Spinner that never ends",'The request fails silently and the spinner turns forever. Fix: add a timeout (AbortController), catch the error, and show a message with a Retry button.',
`<div class="v26"><div class="v26-app"><b class="v26-hd">Orders</b><div class="v26-area"><div class="v26-ld on"><i class="v26-sp"></i><span>Loading… <em class="v26-c">0s</em></span></div></div></div></div>`,
`<div class="v26"><div class="v26-app"><b class="v26-hd">Orders</b><div class="v26-area"><div class="v26-ld on"><i class="v26-sp"></i><span>Loading… <em class="v26-c">0s</em></span></div><div class="v26-er"><b>Could not load orders</b><span>Check your connection.</span><div class="v26-btn">Retry</div></div><div class="v26-ls"><p>#1041 · $24</p><p>#1040 · $9.50</p><p>#1039 · $31</p></div></div></div></div>`,
`.v26{width:100%;max-width:150px;margin-top:8px}
.v26-app{background:#f4f5fb;color:#14152a;border-radius:9px;padding:6px 7px 7px}
.v26-hd{display:block;font-size:10px;padding-bottom:4px;border-bottom:1px solid #dfe1ee}
.v26-area{position:relative;height:74px}
.v26-ld,.v26-er,.v26-ls{position:absolute;left:0;right:0;top:0;bottom:0;opacity:0;transition:opacity .3s;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px}
.v26-ld span{font-size:8.5px;color:#5b5e78}
.v26-c{font-style:normal;font-weight:700;color:#14152a}
.uxv-b .v26-c.late{color:#d83a17}
.v26-sp{width:14px;height:14px;border:2px solid #c9cbe0;border-top-color:#3b4bff;border-radius:50%;animation:v26xspin .8s linear infinite}
.v26-er{gap:2px;text-align:center}
.v26-er b{font-size:9px;color:#d83a17}
.v26-er span{font-size:7.5px;color:#5b5e78}
.v26-btn{margin-top:4px;padding:0 12px;height:17px;border-radius:6px;background:#3b4bff;color:#fff;font:700 8.5px/17px system-ui;transition:transform .12s}
.v26-btn.hit{transform:scale(.9)}
.v26-ls{justify-content:flex-start;align-items:stretch;gap:3px;padding-top:5px}
.v26-ls p{margin:0;font-size:8.5px;font-weight:600;background:#fff;border:1px solid #dfe1ee;border-radius:5px;padding:2px 6px}
.v26 .on{opacity:1}
@keyframes v26xspin{to{transform:rotate(360deg)}}`,
`const at=(ms,f)=>setTimeout(()=>{if(root.isConnected)f()},ms);
const B=root.querySelector('.uxv-b .v26'),A=root.querySelector('.uxv-a .v26');
let n=0;const tick=()=>{if(!root.isConnected)return;n++;const c=B.querySelector('.v26-c');c.textContent=n+'s';c.classList.toggle('late',n>10);setTimeout(tick,n>60?220:140)};tick();
const go=()=>{if(!root.isConnected)return;
const ld=A.querySelector('.v26-ld'),er=A.querySelector('.v26-er'),ls=A.querySelector('.v26-ls'),c=A.querySelector('.v26-c'),btn=A.querySelector('.v26-btn');
ld.classList.add('on');er.classList.remove('on');ls.classList.remove('on');
for(let k=0;k<=8;k++)at(k*160,()=>{c.textContent=k+'s'});
at(1500,()=>{ld.classList.remove('on');er.classList.add('on')});
at(3300,()=>btn.classList.add('hit'));at(3450,()=>btn.classList.remove('hit'));
at(3550,()=>{er.classList.remove('on');c.textContent='1s';ld.classList.add('on')});
at(4200,()=>{ld.classList.remove('on');ls.classList.add('on')});
setTimeout(go,6200)};go()`),

VCF('disablednoreason',"Disabled button with no reason",'A greyed Save button gives no hint of what is missing, so the user is stuck. Fix: keep it enabled and validate on tap, or show the missing requirement next to it.',
`<div class="v27"><div class="v27-app"><div class="v27-f"><small>Title</small><div class="v27-i">Team lunch</div></div><div class="v27-f"><small>Date</small><div class="v27-i v27-d"><span class="v27-ph">dd/mm</span></div><p class="v27-h"></p></div><div class="v27-btn off">Save</div></div></div>`,
`<div class="v27"><div class="v27-app"><div class="v27-f"><small>Title</small><div class="v27-i">Team lunch</div></div><div class="v27-f"><small>Date</small><div class="v27-i v27-d"><span class="v27-ph">dd/mm</span></div><p class="v27-h"></p></div><div class="v27-btn">Save</div></div></div>`,
`.v27{width:100%;max-width:150px;margin-top:8px}
.v27-app{background:#f4f5fb;color:#14152a;border-radius:9px;padding:6px 7px 7px;display:flex;flex-direction:column;gap:3px}
.v27-f small{display:block;font-size:7.5px;font-weight:600;color:#5b5e78;margin-bottom:1px}
.v27-i{height:18px;border:1px solid #c9cbe0;border-radius:5px;background:#fff;font-size:9.5px;line-height:16px;font-weight:600;padding:0 5px;box-sizing:border-box;white-space:nowrap;overflow:hidden;transition:border-color .2s}
.v27-ph{color:#8c8fa8;font-weight:400}
.v27-i.bad{border-color:#ff5a36;box-shadow:0 0 0 2px #ff5a3622}
.v27-i.ok{border-color:#22c08a}
.v27-h{margin:1px 0 0;height:10px;font-size:7.5px;line-height:10px;font-weight:600;white-space:nowrap}
.v27-h.bad{color:#d83a17}.v27-h.ok{color:#138a5f}
.v27-btn{position:relative;height:19px;border-radius:6px;background:#3b4bff;color:#fff;font:700 9px/19px system-ui;text-align:center;transition:transform .12s,background .25s}
.v27-btn.off{background:#c9cbe0;color:#f4f5fb}
.v27-btn.done{background:#22c08a}
.v27-btn::after{content:'';position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:#14152a33;opacity:0;pointer-events:none}
.v27-btn.hit::after{animation:v27xtap .45s ease-out}
.v27-btn.hit:not(.off){transform:scale(.92)}
@keyframes v27xtap{0%{opacity:1;transform:scale(.3)}100%{opacity:0;transform:scale(2.4)}}`,
`const at=(ms,f)=>setTimeout(()=>{if(root.isConnected)f()},ms);
const tap=el=>{el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')};
const go=()=>{if(!root.isConnected)return;
['.uxv-b','.uxv-a'].forEach((s,side)=>{const b=root.querySelector(s+' .v27'),d=b.querySelector('.v27-d'),h=b.querySelector('.v27-h'),btn=b.querySelector('.v27-btn');
d.className='v27-i v27-d';d.innerHTML='<span class="v27-ph">dd/mm</span>';h.className='v27-h';h.textContent='';btn.className='v27-btn'+(side?'':' off');btn.textContent='Save';
if(!side){[700,1300,1900,2900,3400].forEach(t=>at(t,()=>tap(btn)));at(2200,()=>{h.className='v27-h bad';h.textContent='Why can’t I save?'})}
else{at(700,()=>tap(btn));at(850,()=>{d.classList.add('bad');h.className='v27-h bad';h.textContent='Pick a date to save'});
at(2200,()=>{d.className='v27-i v27-d ok';d.textContent='Fri 18 Dec';h.className='v27-h';h.textContent=''});
at(2900,()=>tap(btn));at(3050,()=>{btn.classList.add('done');btn.textContent='Saved'})}});
setTimeout(go,5200)};go()`),

VCF('toastspam',"Toast spam",'Every action stacks a new toast until they cover the screen. Fix: keep one toast region, update its text in place ("3 items saved"), and reset its timer on each action.',
`<div class="v28"><div class="v28-app"><p class="v28-r"><span>Photo 1</span><i></i></p><p class="v28-r"><span>Photo 2</span><i></i></p><p class="v28-r"><span>Photo 3</span><i></i></p><p class="v28-r"><span>Photo 4</span><i></i></p><div class="v28-st"></div></div></div>`,
`<div class="v28"><div class="v28-app"><p class="v28-r"><span>Photo 1</span><i></i></p><p class="v28-r"><span>Photo 2</span><i></i></p><p class="v28-r"><span>Photo 3</span><i></i></p><p class="v28-r"><span>Photo 4</span><i></i></p><div class="v28-st"><div class="v28-t one"></div></div></div></div>`,
`.v28{width:100%;max-width:150px;margin-top:8px}
.v28-app{position:relative;background:#f4f5fb;color:#14152a;border-radius:9px;padding:6px 7px;display:flex;flex-direction:column;gap:3px;height:100px;box-sizing:border-box;overflow:hidden}
.v28-r{margin:0;display:flex;align-items:center;justify-content:space-between;font-size:9px;font-weight:600;background:#fff;border:1px solid #dfe1ee;border-radius:5px;padding:3px 6px}
.v28-r i{width:8px;height:8px;border-radius:50%;border:1.5px solid #9a9db8;transition:all .2s}
.v28-r.on i{background:#3b4bff;border-color:#3b4bff;transform:scale(1.2)}
.v28-st{position:absolute;left:5px;right:5px;bottom:5px;display:flex;flex-direction:column-reverse;gap:2px}
.v28-t{height:15px;border-radius:5px;background:#14152a;color:#fff;font:600 8px/15px system-ui;padding:0 6px;box-shadow:0 2px 6px #14152a55;animation:v28xin .25s ease-out;white-space:nowrap;overflow:hidden}
.v28-t.one{opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s;animation:none}
.v28-t.one.on{opacity:1;transform:none}
.v28-t.one.bump{animation:v28xbump .3s ease-out}
.v28-t b{color:#5fe0a8}
@keyframes v28xin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes v28xbump{50%{transform:scale(1.06)}}`,
`const at=(ms,f)=>setTimeout(()=>{if(root.isConnected)f()},ms);
const go=()=>{if(!root.isConnected)return;
const B=root.querySelector('.uxv-b .v28'),A=root.querySelector('.uxv-a .v28');
[B,A].forEach(x=>x.querySelectorAll('.v28-r').forEach(r=>r.classList.remove('on')));B.querySelector('.v28-st').innerHTML='';
const one=A.querySelector('.v28-t');one.classList.remove('on','bump');
const order=[0,1,2,3,0,1];
order.forEach((idx,k)=>at(500+k*450,()=>{
[B,A].forEach(x=>x.querySelectorAll('.v28-r')[idx].classList.add('on'));
const t=document.createElement('div');t.className='v28-t';t.textContent='✓ Photo saved';B.querySelector('.v28-st').appendChild(t);
const n=Math.min(k+1,4);one.innerHTML='<b>✓</b> '+n+' photo'+(n===1?'':'s')+' saved';one.classList.add('on');one.classList.remove('bump');void one.offsetWidth;one.classList.add('bump')}));
at(500+order.length*450+1500,()=>one.classList.remove('on'));
setTimeout(go,5600)};go()`),

VCF('rawdata',"Raw numbers and dates",'Values print straight from the API: 1234567.891, ISO timestamps, "1 items". Fix: Intl.NumberFormat for money, Intl.RelativeTimeFormat or local dates, and Intl.PluralRules for counts.',
`<div class="v29"><div class="v29-app"><p><small>Revenue</small><b class="v29-v"></b></p><p><small>Updated</small><b class="v29-v"></b></p><p><small>Cart</small><b class="v29-v"></b></p></div></div>`,
`<div class="v29"><div class="v29-app"><p><small>Revenue</small><b class="v29-v"></b></p><p><small>Updated</small><b class="v29-v"></b></p><p><small>Cart</small><b class="v29-v"></b></p></div></div>`,
`.v29{width:100%;max-width:150px;margin-top:8px}
.v29-app{background:#f4f5fb;color:#14152a;border-radius:9px;padding:6px 7px;display:flex;flex-direction:column;gap:4px}
.v29-app p{margin:0;background:#fff;border:1px solid #dfe1ee;border-radius:5px;padding:2px 6px}
.v29-app small{display:block;font-size:7px;font-weight:600;color:#5b5e78;text-transform:uppercase;letter-spacing:.04em}
.v29-v{display:block;font-size:10px;line-height:13px;height:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity .2s}
.uxv-b .v29-v{font:600 9px/13px ui-monospace,Menlo,monospace;color:#b2361b;letter-spacing:-.02em}
.v29-v.fade{opacity:0}`,
`const B=root.querySelectorAll('.uxv-b .v29-v'),A=root.querySelectorAll('.uxv-a .v29-v');
const base=Date.parse('2026-12-16T08:31:00Z');
const data=[[1234567.891,-5,'minute',1],[98.5,-2,'hour',2],[20450.1,-1,'day',0]];
const mins={minute:60000,hour:3600000,day:86400000};
const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}),rel=new Intl.RelativeTimeFormat('en',{numeric:'auto'}),pr=new Intl.PluralRules('en-US');
let k=0;
const go=()=>{if(!root.isConnected)return;const d=data[k%data.length];k++;
const iso=new Date(base+d[1]*mins[d[2]]).toISOString().replace('.000','');
const bv=[String(d[0]),iso,d[3]+' items'];
const av=[money.format(d[0]),rel.format(d[1],d[2]),d[3]===0?'Empty':d[3]+' '+(pr.select(d[3])==='one'?'item':'items')];
[B,A].forEach(l=>l.forEach(e=>e.classList.add('fade')));
setTimeout(()=>{if(!root.isConnected)return;B.forEach((e,i)=>{e.textContent=bv[i];e.classList.remove('fade')});A.forEach((e,i)=>{e.textContent=av[i];e.classList.remove('fade')})},220);
setTimeout(go,2000)};go()`),

VCF('fakecontent',"Placeholder content left in",'Lorem ipsum, "John Doe" reviews, made-up "10k+ users" and example.com links ship to production. Fix: write real copy, and leave a section out until you have real data for it.',
`<div class="v30"><div class="v30-app"><b class="v30-x">Lorem ipsum dolor sit amet</b><span class="v30-x">Consectetur adipiscing elit.</span><em class="v30-x v30-badge">10k+ happy users</em><q class="v30-x">Amazing product! John Doe</q><u class="v30-x">example.com/signup</u></div></div>`,
`<div class="v30"><div class="v30-app"><b class="v30-x">Plan homework in 2 minutes</b><span class="v30-x">Free while in beta.</span><div class="v30-x v30-btn">Join the beta</div></div></div>`,
`.v30{width:100%;max-width:150px;margin-top:8px}
.v30-app{background:#f4f5fb;color:#14152a;border-radius:9px;padding:7px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-height:88px;box-sizing:border-box}
.uxv-a .v30-app{justify-content:center;gap:5px}
.v30-x{position:relative;display:block;border-radius:4px;outline:1.5px solid transparent;outline-offset:1px;transition:outline-color .25s,background .25s;max-width:100%}
.v30-app b{font-size:10px;line-height:1.15}
.v30-app span{font-size:8px;color:#5b5e78}
.v30-badge{font-style:normal;font-size:7.5px;font-weight:700;background:#3b4bff1f;color:#3b4bff;padding:1px 5px;border-radius:99px}
.v30-app q{font-size:7.5px;font-style:italic;color:#5b5e78;quotes:none}
.v30-app u{font-size:7.5px;color:#3b4bff}
.v30-btn{font:700 8.5px/17px system-ui;height:17px;padding:0 10px;background:#3b4bff;color:#fff;border-radius:6px;margin-top:2px}
.uxv-b .v30-x.on{outline-color:#ff5a36;background:#ff5a3618}
.uxv-a .v30-x.on{outline-color:#22c08a}
.v30-x::after{content:'';position:absolute;right:-3px;top:-5px;font:800 6.5px/9px system-ui;padding:0 3px;border-radius:3px;color:#fff;opacity:0;transition:opacity .25s}
.uxv-b .v30-x::after{content:'FAKE';background:#ff5a36}
.uxv-a .v30-x::after{content:'REAL';background:#22c08a}
.v30-x.on::after{opacity:1}`,
`const at=(ms,f)=>setTimeout(()=>{if(root.isConnected)f()},ms);
const go=()=>{if(!root.isConnected)return;
['.uxv-b','.uxv-a'].forEach(s=>{const xs=root.querySelectorAll(s+' .v30-x');xs.forEach(x=>x.classList.remove('on'));
xs.forEach((x,i)=>{at(400+i*600,()=>x.classList.add('on'));at(1000+i*600,()=>x.classList.remove('on'))})});
setTimeout(go,4400)};go()`)
);
