// UX laws, part 4
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws'].includes(e.cat)).length,0,

UXL('recognition',"Recognition over recall","Seeing options beats remembering them. Before: type a code from memory and guess. After: pick it from a list of recent items.",
`<div class="u31"><div class="u31-h">Project code?</div><div class="u31-f"><span class="u31-tx"></span><i class="u31-cur"></i></div><div class="u31-e"></div></div>`,
`<div class="u31"><div class="u31-h">Project code?</div><div class="u31-f"><span class="u31-tx"></span><b class="u31-ok">&#10003;</b></div><div class="u31-l"><i>PRJ-48 Website</i><i>PRJ-31 App</i><i>PRJ-12 Ads</i></div></div>`,
`.u31{width:100%;display:flex;flex-direction:column;gap:5px}
.u31-h{color:#9a9db8;font-size:9px}
.u31-f{height:24px;border-radius:7px;background:#f4f5fb;color:#14152a;display:flex;align-items:center;padding:0 8px;font:700 11px ui-monospace,monospace;box-sizing:border-box}
.u31-cur{width:1px;height:13px;background:#3b4bff;margin-left:1px;animation:u31xb 1s steps(1) infinite}
@keyframes u31xb{50%{opacity:0}}
.u31-e{height:13px;font-size:10px;color:#ff8a6a;opacity:0;transition:opacity .2s}
.u31-e.on{opacity:1}.u31-e.g{color:#c4c6dc}
.u31-ok{margin-left:auto;color:#22c08a;font-size:12px;opacity:0;transition:opacity .2s}
.u31-ok.on{opacity:1}
.u31-l{display:flex;flex-direction:column;gap:3px}
.u31-l i{font-style:normal;font-size:10px;padding:4px 7px;border-radius:6px;background:#1b1e3a;transition:background .2s,transform .2s}
.u31-l i.on{background:#3b4bff;color:#fff;transform:scale(1.03)}`,
`const bx=root.querySelector('.uxv-b .u31'),bt=bx.querySelector('.u31-tx'),be=bx.querySelector('.u31-e'),seq='PRJ-84!<<48#';
const runB=()=>{if(!root.isConnected)return;bt.textContent='';be.className='u31-e';let i=0;
const step=()=>{if(!root.isConnected)return;const ch=seq[i++];if(ch===undefined){setTimeout(runB,1800);return}let w=260;
if(ch==='<'){bt.textContent=bt.textContent.slice(0,-1);be.className='u31-e';w=220}
else if(ch==='!'){be.textContent='No project PRJ-84';be.className='u31-e on';w=1200}
else if(ch==='#'){be.textContent='Found on the 2nd try';be.className='u31-e on g';w=200}
else{bt.textContent+=ch;w=ch==='-'||ch==='8'?520:240}
setTimeout(step,w)};setTimeout(step,600)};runB();
const ax=root.querySelector('.uxv-a .u31'),at=ax.querySelector('.u31-tx'),ok=ax.querySelector('.u31-ok'),it=ax.querySelectorAll('.u31-l i');
const runA=()=>{if(!root.isConnected)return;at.textContent='';ok.classList.remove('on');it[0].classList.remove('on');
setTimeout(()=>{it[0].classList.add('on')},900);setTimeout(()=>{at.textContent='PRJ-48';ok.classList.add('on')},1200);setTimeout(runA,4600)};runA()`),

UXL('progressive',"Progressive disclosure","Show the basics first, the rest on request. Before: every field at once. After: two fields, with more options one tap away.",
`<div class="u32"><p class="u32-r"><span>Name</span><s></s></p><p class="u32-r"><span>Email</span><s></s></p><p class="u32-r"><span>Phone</span><s></s></p><p class="u32-r"><span>Company</span><s></s></p><p class="u32-r"><span>VAT ID</span><s></s></p><p class="u32-r"><span>Referral</span><s></s></p><p class="u32-r"><span>Timezone</span><s></s></p><p class="u32-r"><span>Notes</span><s></s></p><b class="u32-btn">Sign up</b></div>`,
`<div class="u32"><p class="u32-r"><span>Name</span><s></s></p><p class="u32-r"><span>Email</span><s></s></p><i class="u32-more">More options &#9662;</i><div class="u32-x"><p class="u32-r"><span>Company</span><s></s></p></div><b class="u32-btn">Sign up</b></div>`,
`.u32{width:100%;display:flex;flex-direction:column;gap:3px}
.u32-r{margin:0;display:flex;align-items:center;gap:4px;height:9px;font-size:8px;color:#9a9db8;transition:color .15s}
.u32-r span{width:38px;flex:none}
.u32-r s{flex:1;height:8px;border-radius:2px;background:#1b1e3a;border:1px solid #ffffff1a;transition:border-color .15s}
.u32-r.on{color:#ff8a6a}.u32-r.on s{border-color:#ff5a36}
.u32-btn{margin-top:2px;text-align:center;font:700 9px system-ui;padding:3px 0;border-radius:5px;background:#3b4bff;color:#fff;transition:transform .15s}
.u32-btn.p{transform:scale(.92)}
.uxv-a .u32{gap:5px}
.uxv-a .u32-r{height:16px;font-size:10px}
.uxv-a .u32-r span{width:46px}
.uxv-a .u32-r s{height:14px;border-radius:4px}
.uxv-a .u32-r.on{color:#5fe0a8}.uxv-a .u32-r.on s{border-color:#22c08a}
.uxv-a .u32-btn{font-size:11px;padding:4px 0;border-radius:7px}
.u32-more{font-style:normal;font-size:9px;color:#7d88ff;transition:opacity .15s}
.u32-more.p{opacity:.5}
.u32-x{max-height:0;overflow:hidden;opacity:0;transition:max-height .45s ease,opacity .45s}
.u32-x.open{max-height:20px;opacity:1}`,
`const b=root.querySelector('.uxv-b .u32'),br=b.querySelectorAll('.u32-r'),bb=b.querySelector('.u32-btn');
const runB=()=>{if(!root.isConnected)return;let n=0,last=-1;
const hop=()=>{if(!root.isConnected)return;br.forEach(r=>r.classList.remove('on'));if(n++>=13){bb.classList.add('p');setTimeout(()=>bb.classList.remove('p'),200);setTimeout(runB,1200);return}
let k=Math.floor(Math.random()*br.length);if(k===last)k=(k+3)%br.length;last=k;br[k].classList.add('on');setTimeout(hop,300)};hop()};runB();
const a=root.querySelector('.uxv-a .u32'),ar=a.querySelectorAll('.u32-r'),mo=a.querySelector('.u32-more'),x=a.querySelector('.u32-x'),ab=a.querySelector('.u32-btn');
const on=k=>{ar.forEach((r,i)=>r.classList.toggle('on',i===k))};
const runA=()=>{if(!root.isConnected)return;x.classList.remove('open');on(-1);
setTimeout(()=>on(0),500);setTimeout(()=>on(1),1000);
setTimeout(()=>{on(-1);mo.classList.add('p')},1600);setTimeout(()=>{mo.classList.remove('p');x.classList.add('open')},1800);
setTimeout(()=>on(2),2400);setTimeout(()=>{on(-1);ab.classList.add('p')},3100);setTimeout(()=>ab.classList.remove('p'),3300);
setTimeout(()=>x.classList.remove('open'),4200);setTimeout(runA,5000)};runA()`),

UXL('systemstatus',"Visibility of system status","Always show what the system is doing. Before: a tap with no feedback, so the user taps again. After: a progress bar and a clear done state.",
`<div class="u33"><div class="u33-file"><i class="u33-ic"></i>report.pdf</div><b class="u33-btn">Upload</b><div class="u33-bar"><i></i></div><div class="u33-st"></div></div>`,
`<div class="u33"><div class="u33-file"><i class="u33-ic"></i>report.pdf</div><b class="u33-btn">Upload</b><div class="u33-bar"><i></i></div><div class="u33-st"></div></div>`,
`.u33{width:100%;display:flex;flex-direction:column;align-items:center;gap:7px}
.u33-file{display:flex;align-items:center;gap:6px;font-size:10px;padding:5px 8px;border-radius:7px;background:#1b1e3a;width:100%;box-sizing:border-box}
.u33-ic{width:9px;height:11px;border-radius:2px;background:#ff5a36;flex:none}
.u33-btn{font:700 11px system-ui;padding:6px 16px;border-radius:8px;background:#3b4bff;color:#fff;transition:transform .12s,opacity .2s}
.u33-btn.p{transform:scale(.88)}.u33-btn.w{opacity:.55}
.u33-bar{width:100%;height:6px;border-radius:9px;background:#ffffff14;overflow:hidden}
.uxv-b .u33-bar{visibility:hidden}
.u33-bar i{display:block;height:100%;width:0;background:#22c08a;border-radius:9px}
.u33-st{height:13px;font-size:10px;color:#9a9db8}
.u33-st.g{color:#5fe0a8;font-weight:700}.u33-st.o{color:#ff8a6a}`,
`const press=btn=>{btn.classList.add('p');setTimeout(()=>btn.classList.remove('p'),150)};
const b=root.querySelector('.uxv-b .u33'),bb=b.querySelector('.u33-btn'),bs=b.querySelector('.u33-st');
const runB=()=>{if(!root.isConnected)return;bs.textContent='';bs.className='u33-st';
setTimeout(()=>press(bb),600);setTimeout(()=>{press(bb);bs.textContent='Did it work?';bs.className='u33-st o'},1700);
setTimeout(()=>{press(bb);bs.textContent='Tapped 3 times...'},2500);setTimeout(()=>{bs.textContent='Done';bs.className='u33-st'},3600);setTimeout(runB,5400)};runB();
const a=root.querySelector('.uxv-a .u33'),ab=a.querySelector('.u33-btn'),af=a.querySelector('.u33-bar i'),as=a.querySelector('.u33-st');
const runA=()=>{if(!root.isConnected)return;af.style.width='0';as.textContent='';as.className='u33-st';ab.textContent='Upload';ab.classList.remove('w');
setTimeout(()=>{if(!root.isConnected)return;press(ab);ab.textContent='Uploading';ab.classList.add('w');const t0=performance.now(),D=2400;
const tick=now=>{if(!root.isConnected)return;const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,2);af.style.width=(e*100)+'%';
if(k<1){as.textContent='Uploading '+Math.round(e*100)+'%';requestAnimationFrame(tick)}else{as.textContent='✓ Uploaded';as.className='u33-st g';ab.textContent='Upload';ab.classList.remove('w')}};requestAnimationFrame(tick)},600);
setTimeout(runA,5400)};runA()`),

UXL('errorprevention',"Error prevention","Stop mistakes before they happen. Before: rules shown only after a failed submit. After: live checks, and the button waits until the input is valid.",
`<div class="u34"><div class="u34-lb">Password</div><div class="u34-f"><span class="u34-tx"></span></div><b class="u34-btn">Create account</b><div class="u34-err">Needs 8+ characters and a number</div></div>`,
`<div class="u34"><div class="u34-lb">Password</div><div class="u34-f"><span class="u34-tx"></span></div><div class="u34-ck"><p><i></i>8+ characters</p><p><i></i>1 number</p></div><b class="u34-btn">Create account</b></div>`,
`.u34{width:100%;display:flex;flex-direction:column;gap:5px}
.u34-lb{font-size:9px;color:#9a9db8}
.u34-f{height:22px;border-radius:7px;background:#f4f5fb;color:#14152a;display:flex;align-items:center;padding:0 8px;font:700 11px system-ui;letter-spacing:1px;border:1px solid transparent;box-sizing:border-box}
.u34-f.bad{border-color:#ff5a36;animation:u34xs .35s}
@keyframes u34xs{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.u34-btn{text-align:center;font:700 10px system-ui;padding:5px 0;border-radius:7px;background:#3b4bff;color:#fff;transition:transform .12s,background .25s,color .25s}
.u34-btn.p{transform:scale(.92)}
.uxv-a .u34-btn{background:#2a2d4a;color:#6c6f8c}
.uxv-a .u34-btn.ok{background:#3b4bff;color:#fff}
.uxv-a .u34-btn.dn{background:#22c08a;color:#fff}
.u34-err{font-size:9px;line-height:1.25;color:#ff8a6a;min-height:23px;opacity:0;transition:opacity .2s}
.u34-err.on{opacity:1}
.u34-ck{display:flex;flex-direction:column;gap:3px}
.u34-ck p{margin:0;display:flex;align-items:center;gap:5px;font-size:9px;color:#9a9db8;transition:color .2s}
.u34-ck i{width:7px;height:7px;border-radius:50%;border:1px solid #9a9db8;transition:background .2s,border-color .2s}
.u34-ck p.ok{color:#eef0fb}.u34-ck p.ok i{background:#22c08a;border-color:#22c08a}`,
`const dots=n=>new Array(n+1).join('•');
const b=root.querySelector('.uxv-b .u34'),bf=b.querySelector('.u34-f'),bt=b.querySelector('.u34-tx'),bb=b.querySelector('.u34-btn'),be=b.querySelector('.u34-err');
const runB=()=>{if(!root.isConnected)return;bt.textContent='';bf.classList.remove('bad');be.classList.remove('on');
for(let i=1;i<=5;i++)setTimeout(()=>{bt.textContent=dots(i)},400+i*180);
setTimeout(()=>{bb.classList.add('p')},1700);setTimeout(()=>{bb.classList.remove('p');bf.classList.add('bad');be.classList.add('on')},1850);setTimeout(runB,4800)};runB();
const a=root.querySelector('.uxv-a .u34'),at=a.querySelector('.u34-tx'),ab=a.querySelector('.u34-btn'),ck=a.querySelectorAll('.u34-ck p');
const runA=()=>{if(!root.isConnected)return;at.textContent='';ck.forEach(p=>p.classList.remove('ok'));ab.className='u34-btn';ab.textContent='Create account';
for(let i=1;i<=9;i++)setTimeout(()=>{at.textContent=dots(i);if(i>=8)ck[0].classList.add('ok');if(i===9){ck[1].classList.add('ok');ab.classList.add('ok')}},400+i*170);
setTimeout(()=>ab.classList.add('p'),2400);setTimeout(()=>{ab.classList.remove('p');ab.classList.add('dn');ab.textContent='✓ Created'},2550);setTimeout(runA,4800)};runA()`),

UXL('forgiveness',"Forgiveness (undo)","Let people undo instead of scaring them. Before: an Are you sure dialog, then the item is gone for good. After: delete at once, with an Undo toast.",
`<div class="u35"><div class="u35-r"><i></i>Trip photos</div><div class="u35-r k"><i></i>Invoice.pdf</div><div class="u35-r"><i></i>Notes</div><div class="u35-st"></div><div class="u35-dlg"><div><b>Delete forever?</b><span>This can't be undone.</span><p><u class="u35-c">Cancel</u><u class="u35-d">Delete</u></p></div></div></div>`,
`<div class="u35"><div class="u35-r"><i></i>Trip photos</div><div class="u35-r k"><i></i>Invoice.pdf</div><div class="u35-r"><i></i>Notes</div><div class="u35-toast">Deleted <b class="u35-u">Undo</b></div></div>`,
`.u35{width:100%;position:relative;height:104px}
.u35-r{display:flex;align-items:center;gap:6px;height:20px;margin-bottom:4px;padding:0 7px;border-radius:6px;background:#1b1e3a;font-size:10px;overflow:hidden;transition:transform .35s,opacity .35s,height .35s .1s,margin .35s .1s,background .2s}
.u35-r i{width:8px;height:8px;border-radius:2px;background:#7d88ff;flex:none}
.u35-r.sel{background:#3b4bff55}
.u35-r.gone{height:0;opacity:0;margin-bottom:0;transform:translateX(-110%)}
.u35-st{font-size:10px;font-weight:700;color:#ff8a6a;opacity:0;transition:opacity .3s}
.u35-st.on{opacity:1}
.u35-dlg{position:absolute;inset:0;display:grid;place-items:center;background:#0d0f1cd9;opacity:0;pointer-events:none;transition:opacity .2s}
.u35-dlg.on{opacity:1}
.u35-dlg>div{width:92%;box-sizing:border-box;padding:7px;border-radius:8px;background:#f4f5fb;color:#14152a;display:flex;flex-direction:column;gap:2px;font-size:9px}
.u35-dlg b{font-size:10px}.u35-dlg span{color:#5b5e7a}
.u35-dlg p{margin:4px 0 0;display:flex;gap:4px}
.u35-dlg u{flex:1;text-decoration:none;text-align:center;padding:3px 0;border-radius:5px;font-weight:700;transition:transform .12s}
.u35-c{background:#dfe1ee}.u35-d{background:#ff5a36;color:#fff}
.u35-dlg u.p{transform:scale(.88)}
.u35-toast{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:center;padding:6px 9px;border-radius:8px;background:#f4f5fb;color:#14152a;font-size:10px;transform:translateY(12px);opacity:0;transition:transform .3s cubic-bezier(.3,.9,.3,1),opacity .3s}
.u35-toast.on{transform:none;opacity:1}
.u35-u{color:#3b4bff;transition:transform .12s;display:inline-block}
.u35-u.p{transform:scale(.85)}`,
`const b=root.querySelector('.uxv-b .u35'),bk=b.querySelector('.u35-r.k'),dl=b.querySelector('.u35-dlg'),dd=b.querySelector('.u35-d'),st=b.querySelector('.u35-st');
const runB=()=>{if(!root.isConnected)return;bk.className='u35-r k';st.classList.remove('on');st.textContent='';
setTimeout(()=>bk.classList.add('sel'),500);setTimeout(()=>dl.classList.add('on'),900);
setTimeout(()=>dd.classList.add('p'),2100);setTimeout(()=>{dd.classList.remove('p');dl.classList.remove('on');bk.classList.add('gone')},2300);
setTimeout(()=>{st.textContent='Oops. Gone for good.';st.classList.add('on')},3000);setTimeout(runB,5600)};runB();
const a=root.querySelector('.uxv-a .u35'),ak=a.querySelector('.u35-r.k'),to=a.querySelector('.u35-toast'),un=a.querySelector('.u35-u');
const runA=()=>{if(!root.isConnected)return;ak.className='u35-r k';to.classList.remove('on');
setTimeout(()=>ak.classList.add('sel'),500);setTimeout(()=>{ak.classList.add('gone');to.classList.add('on')},800);
setTimeout(()=>un.classList.add('p'),2200);setTimeout(()=>{un.classList.remove('p');to.classList.remove('on');ak.className='u35-r k'},2400);setTimeout(runA,4800)};runA()`),

UXL('consistency',"Consistency and standards","Same things should look and sit the same. Before: the main button moves and changes style on every step. After: one style, one place, so the hand knows where to go.",
`<div class="u36"><b class="u36-h">Step 1 of 3</b><i class="u36-ln"></i><i class="u36-ln s"></i><span class="u36-b">Next</span><i class="u36-t"></i></div>`,
`<div class="u36"><b class="u36-h">Step 1 of 3</b><i class="u36-ln"></i><i class="u36-ln s"></i><span class="u36-b u36-k0">Next</span><i class="u36-t"></i></div>`,
`.u36{width:100%;height:108px;position:relative;border-radius:10px;background:#f4f5fb;color:#14152a;overflow:hidden}
.u36-h{position:absolute;left:8px;top:7px;font:700 9px system-ui}
.u36-ln{position:absolute;left:8px;right:22px;top:24px;height:5px;border-radius:3px;background:#dfe1ee}
.u36-ln.s{top:34px;right:46px}
.u36-b{position:absolute;font:700 10px system-ui;padding:5px 10px;border-radius:7px;text-align:center;transition:transform .12s}
.u36-b.p{transform:scale(.88)}
.u36-k0{left:8px;right:8px;bottom:8px;background:#3b4bff;color:#fff}
.u36-k1{right:8px;bottom:8px;background:#3b4bff;color:#fff}
.u36-k2{left:8px;top:46px;background:none;color:#ff5a36;border:1px solid #ff5a36;border-radius:99px;padding:3px 9px}
.u36-k3{left:22%;right:22%;bottom:24px;background:#22c08a;color:#fff;border-radius:3px}
.u36-t{position:absolute;left:0;top:0;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:2px solid #ff5a36;box-sizing:border-box;transition:transform .45s cubic-bezier(.3,.9,.3,1);pointer-events:none}
.uxv-a .u36-t{border-color:#22c08a}`,
`const run=(side,styles,labels,wait,gap)=>{const s=root.querySelector(side+' .u36'),h=s.querySelector('.u36-h'),bt=s.querySelector('.u36-b'),t=s.querySelector('.u36-t'),ln=s.querySelector('.u36-ln.s');
const aim=()=>{t.style.transform='translate('+(bt.offsetLeft+bt.offsetWidth/2)+'px,'+(bt.offsetTop+bt.offsetHeight/2)+'px)'};
const go=()=>{if(!root.isConnected)return;let k=0;
const step=()=>{if(!root.isConnected)return;if(k>=3){setTimeout(go,1100);return}
h.textContent='Step '+(k+1)+' of 3';ln.style.right=(30+k*14)+'px';bt.className='u36-b '+styles[k];bt.textContent=labels[k];
setTimeout(aim,wait);setTimeout(()=>bt.classList.add('p'),wait+500);setTimeout(()=>{bt.classList.remove('p');k++;step()},wait+700+gap)};
step()};
bt.className='u36-b '+styles[0];aim();go()};
run('.uxv-b',['u36-k1','u36-k2','u36-k3'],['Next','Continue','OK'],450,350);
run('.uxv-a',['u36-k0','u36-k0','u36-k0'],['Next','Next','Finish'],80,250)`),

UXL('affordance',"Affordances and signifiers","Things should look like what they do. Before: a flat word the user has to hunt for. After: a raised button and an underlined link, clicked on the first try.",
`<div class="u37"><div class="u37-c"><p class="u37-ti">Your plan is ready</p><span class="u37-k">Learn more</span><span class="u37-a">Continue</span></div><svg class="u37-cur" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><i class="u37-q">?</i></div>`,
`<div class="u37"><div class="u37-c"><p class="u37-ti">Your plan is ready</p><span class="u37-k">Learn more</span><span class="u37-a">Continue</span></div><svg class="u37-cur" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><i class="u37-q">?</i></div>`,
`.u37{width:100%;height:100px;position:relative}
.u37-c{position:absolute;inset:0;border-radius:10px;background:#f4f5fb;color:#14152a;padding:10px;box-sizing:border-box;display:flex;flex-direction:column;gap:8px}
.u37-ti{margin:0;font:700 10px system-ui}
.u37-k,.u37-a{font-size:10px;color:#14152a;align-self:flex-start;transition:transform .1s,box-shadow .1s,opacity .15s}
.u37-a.p{opacity:.5}
.uxv-a .u37-k{color:#3b4bff;text-decoration:underline;font-size:9px}
.uxv-a .u37-a{align-self:stretch;margin-top:auto;text-align:center;font:700 11px system-ui;color:#fff;background:#3b4bff;padding:6px 0;border-radius:8px;box-shadow:0 3px 0 #2633c4,0 4px 8px #3b4bff55}
.uxv-a .u37-a.p{opacity:1;transform:translateY(2px);box-shadow:0 1px 0 #2633c4}
.u37-cur{position:absolute;left:0;top:0;width:12px;height:15px;z-index:2;transition:transform .6s cubic-bezier(.3,.9,.3,1);filter:drop-shadow(0 1px 2px #000a)}
.u37-q{position:absolute;right:8px;top:6px;font:900 14px system-ui;font-style:normal;color:#ff5a36;opacity:0;transform:scale(.5);transition:opacity .2s,transform .2s}
.u37-q.on{opacity:1;transform:none}`,
`const run=(side,path,pause,qAt)=>{const r=root.querySelector(side+' .u37'),c=r.querySelector('.u37-cur'),q=r.querySelector('.u37-q'),a=r.querySelector('.u37-a');
const pt=el=>[el.offsetLeft+Math.min(el.offsetWidth*.5,30),el.offsetTop+el.offsetHeight*.6];
const go=()=>{if(!root.isConnected)return;c.style.transitionDuration='0ms';c.style.transform='translate('+(r.clientWidth-16)+'px,'+(r.clientHeight-18)+'px)';q.classList.remove('on');
let t=300;path.forEach((sel,i)=>{const el=r.querySelector(sel);setTimeout(()=>{if(!root.isConnected)return;const p=pt(el);c.style.transitionDuration='600ms';c.style.transform='translate('+p[0]+'px,'+p[1]+'px)';if(i===qAt)q.classList.add('on')},t);t+=pause});
setTimeout(()=>{a.classList.add('p');q.classList.remove('on')},t);setTimeout(()=>a.classList.remove('p'),t+200);setTimeout(go,t+2000)};go()};
run('.uxv-b',['.u37-ti','.u37-k','.u37-ti','.u37-a'],800,2);
run('.uxv-a',['.u37-a'],800,-1)`),

UXL('mapping',"Natural mapping","Controls should mirror what they control. Before: four knobs in a row for a 2x2 stove, so you guess. After: knobs laid out like the burners, right on the first try.",
`<div class="u38"><div class="u38-w"><div class="u38-s"><i class="u38-bn"></i><i class="u38-bn"></i><i class="u38-bn"></i><i class="u38-bn"></i></div><div class="u38-k"><i class="u38-kn"></i><i class="u38-kn"></i><i class="u38-kn"></i><i class="u38-kn"></i></div></div><div class="u38-m"></div></div>`,
`<div class="u38"><div class="u38-w"><div class="u38-s"><i class="u38-bn"></i><i class="u38-bn"></i><i class="u38-bn"></i><i class="u38-bn"></i></div><div class="u38-k"><i class="u38-kn"></i><i class="u38-kn"></i><i class="u38-kn"></i><i class="u38-kn"></i></div></div><div class="u38-m"></div></div>`,
`.u38{width:100%;display:flex;flex-direction:column;align-items:center;gap:6px}
.u38-w{display:flex;flex-direction:column;align-items:center;gap:8px}
.uxv-a .u38-w{flex-direction:row;gap:10px}
.u38-s{display:grid;grid-template-columns:26px 26px;gap:6px;padding:6px;border-radius:8px;background:#1b1e3a}
.u38-bn{width:26px;height:26px;border-radius:50%;border:2px solid #3a3d5c;box-sizing:border-box;transition:background .3s,border-color .3s,box-shadow .3s;outline:1px dashed transparent;outline-offset:2px}
.u38-bn.want{outline-color:#9a9db8}
.u38-bn.on{border-color:#ff5a36;background:radial-gradient(circle,#ff5a36 0 30%,#ff5a3655 31% 60%,transparent 61%);box-shadow:0 0 10px #ff5a36aa}
.u38-k{display:flex;gap:7px}
.uxv-a .u38-k{display:grid;grid-template-columns:14px 14px;gap:7px}
.u38-kn{position:relative;width:14px;height:14px;border-radius:50%;background:#f4f5fb;transition:transform .3s}
.u38-kn::after{content:'';position:absolute;left:6px;top:1px;width:2px;height:6px;border-radius:1px;background:#14152a}
.u38-kn.t{transform:rotate(90deg)}
.u38-m{height:13px;font:700 10px system-ui}
.uxv-b .u38-m{color:#ff8a6a}.uxv-a .u38-m{color:#5fe0a8}`,
`const run=(side,steps,len)=>{const r=root.querySelector(side+' .u38'),bn=r.querySelectorAll('.u38-bn'),kn=r.querySelectorAll('.u38-kn'),m=r.querySelector('.u38-m');
const go=()=>{if(!root.isConnected)return;bn.forEach(e=>e.className='u38-bn');kn.forEach(e=>e.className='u38-kn');m.textContent='';bn[1].classList.add('want');
steps.forEach(s=>setTimeout(()=>{if(!root.isConnected)return;if(s[1]==='k')kn[s[2]].classList.toggle('t',s[3]);if(s[1]==='b')bn[s[2]].classList.toggle('on',s[3]);if(s[1]==='m')m.textContent=s[2]},s[0]));
setTimeout(go,len)};go()};
run('.uxv-b',[[700,'k',1,1],[1000,'b',2,1],[1100,'m','Wrong burner'],[2000,'k',1,0],[2100,'b',2,0],[2100,'m',''],[2600,'k',2,1],[2900,'b',1,1],[3000,'m','2nd try']],5400);
run('.uxv-a',[[700,'k',1,1],[900,'b',1,1],[1000,'m','First try']],4400)`),

UXL('defaulteffect',"Default effect","Most people keep the default. Before: a protective setting is off by default, so few get it. After: on by default for the user's good, and still easy to switch off.",
`<div class="u39"><div class="u39-row"><span>Auto-backup</span><small>default</small><i class="u39-tg"></i></div><div class="u39-d"></div><div class="u39-m"><b class="u39-n">0</b> of 20 people protected</div></div>`,
`<div class="u39"><div class="u39-row"><span>Auto-backup</span><small>default</small><i class="u39-tg on"></i></div><div class="u39-d"></div><div class="u39-m"><b class="u39-n">0</b> of 20 people protected</div></div>`,
`.u39{width:100%;display:flex;flex-direction:column;gap:8px}
.u39-row{display:flex;align-items:center;gap:4px;padding:6px 7px;white-space:nowrap;border-radius:8px;background:#f4f5fb;color:#14152a;font:700 10px system-ui}
.u39-row small{margin-left:auto;font:400 7.5px system-ui;color:#5b5e7a}
.u39-tg{position:relative;width:22px;height:12px;border-radius:9px;background:#b9bcd0;flex:none}
.u39-tg::after{content:'';position:absolute;left:2px;top:2px;width:8px;height:8px;border-radius:50%;background:#fff;transition:left .2s}
.u39-tg.on{background:#22c08a}.u39-tg.on::after{left:12px}
.u39-d{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;justify-items:center}
.u39-d i{width:9px;height:9px;border-radius:50%;border:1px solid #3a3d5c;box-sizing:border-box;transition:background .25s,border-color .25s,transform .25s}
.u39-d i.y{background:#22c08a;border-color:#22c08a;transform:scale(1.1)}
.u39-d i.n{background:#3a3d5c;border-color:#3a3d5c}
.u39-m{font-size:9px;color:#9a9db8}
.u39-n{font-size:12px}
.uxv-b .u39-n{color:#ff8a6a}.uxv-a .u39-n{color:#5fe0a8}`,
`const run=(side,base,flip)=>{const r=root.querySelector(side+' .u39'),d=r.querySelector('.u39-d'),n=r.querySelector('.u39-n');
for(let i=0;i<20;i++)d.appendChild(document.createElement('i'));const dots=d.querySelectorAll('i');
const go=()=>{if(!root.isConnected)return;dots.forEach(e=>e.className='');n.textContent='0';let c=0;
dots.forEach((e,i)=>setTimeout(()=>{if(!root.isConnected)return;const y=flip.indexOf(i)>=0?!base:base;e.className=y?'y':'n';if(y)c++;n.textContent=c},400+i*90));
setTimeout(go,5000)};go()};
run('.uxv-b',false,[3,11,16]);run('.uxv-a',true,[6,14])`),

UXL('anchoring',"Anchoring effect","The first number seen shapes how the next is judged. Before: a lone price with nothing to compare. After: a true reference point, the monthly cost over a full year.",
`<div class="u40"><div class="u40-c"><small>Yearly plan</small><b class="u40-p">$192</b><small>per year</small></div><div class="u40-q">Is that a good deal?</div></div>`,
`<div class="u40"><div class="u40-c"><div class="u40-ref">Monthly: $24 &times; 12 = <s>$288</s></div><div class="u40-y"><small>Yearly</small> <b class="u40-p">$192</b></div><span class="u40-sv">You save $96</span></div></div>`,
`.u40{width:100%;display:flex;flex-direction:column;align-items:center;gap:8px}
.u40-c{width:100%;box-sizing:border-box;padding:9px;border-radius:10px;background:#f4f5fb;color:#14152a;display:flex;flex-direction:column;align-items:center;gap:3px}
.u40-c small{font-size:9px;color:#5b5e7a}
.u40-p{font:800 20px system-ui;line-height:1.1}
.u40-q{font-size:10px;color:#ff8a6a;padding:4px 8px;border-radius:8px;background:#ff5a3620;opacity:0;transform:translateY(4px) scale(.9);transition:opacity .3s,transform .3s}
.u40-q.on{opacity:1;transform:none}
.u40-ref,.u40-y,.u40-sv{opacity:0;transform:translateY(4px);transition:opacity .35s,transform .35s}
.u40-ref{font-size:9px;color:#5b5e7a}
.u40-ref s{color:#14152a}
.u40-y{display:flex;align-items:baseline;gap:5px}
.u40-sv{font:700 9px system-ui;color:#fff;background:#22c08a;padding:2px 8px;border-radius:99px}
.u40 .on{opacity:1;transform:none}`,
`const q=root.querySelector('.uxv-b .u40-q');
const runB=()=>{if(!root.isConnected)return;q.classList.remove('on');setTimeout(()=>q.classList.add('on'),1200);setTimeout(runB,4800)};runB();
const a=root.querySelector('.uxv-a .u40'),parts=[a.querySelector('.u40-ref'),a.querySelector('.u40-y'),a.querySelector('.u40-sv')];
const runA=()=>{if(!root.isConnected)return;parts.forEach(p=>p.classList.remove('on'));parts.forEach((p,i)=>setTimeout(()=>p.classList.add('on'),400+i*700));setTimeout(runA,4800)};runA()`)
);
