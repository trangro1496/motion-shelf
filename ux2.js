// UX laws, part 2
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws'].includes(e.cat)).length,0,

UXL('serialpos',"Serial position effect",'People remember the first and last items of a list best. Before: key items sit in the middle and fade. After: key items go first and last and stick.',
`<div class="u11"><ol class="u11-l"><li>Home</li><li>Search</li><li class="k">Pay</li><li class="k">Cart</li><li>Help</li><li>About</li></ol><b class="u11-m"></b></div>`,
`<div class="u11"><ol class="u11-l"><li class="k">Pay</li><li>Search</li><li>Home</li><li>Help</li><li>About</li><li class="k">Cart</li></ol><b class="u11-m"></b></div>`,
`.u11{width:100%;display:flex;flex-direction:column;gap:5px;padding-top:6px}
.u11-l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}
.u11-l li{font-size:9.5px;line-height:13px;padding:0 7px;border-radius:4px;background:#1b1e3a;color:#9a9db8;opacity:0;transform:translateX(-6px);transition:opacity .3s,transform .3s,filter .5s}
.u11-l li.k{background:#3b4bff;color:#fff;font-weight:700}
.u11-l li.on{opacity:1;transform:none}
.u11-l li.on.u11-f{opacity:.12;filter:blur(1.5px)}
.u11-m{font:700 10px system-ui;text-align:center;height:13px;opacity:0;transition:opacity .3s}
.uxv-b .u11-m{color:#ff8a6a}.uxv-a .u11-m{color:#5fe0a8}`,
`const run=side=>{const b=root.querySelector(side+' .u11'),li=Array.from(b.querySelectorAll('li')),m=b.querySelector('.u11-m'),n=li.length;
const go=()=>{if(!root.isConnected)return;li.forEach(e=>e.classList.remove('on','u11-f'));m.style.opacity=0;
li.forEach((e,i)=>setTimeout(()=>e.classList.add('on'),300+i*220));
setTimeout(()=>{m.textContent='Later...';m.style.opacity=1},300+n*220+300);
setTimeout(()=>{li.forEach((e,i)=>{if(i>0&&i<n-1)e.classList.add('u11-f')});let k=0;li.forEach((e,i)=>{if(e.classList.contains('k')&&(i===0||i===n-1))k++});m.textContent='Recalled: '+k+' of 2 key items'},300+n*220+1000);
setTimeout(go,5600)};go()};run('.uxv-b');run('.uxv-a')`),

UXL('zeigarnik',"Zeigarnik effect",'Unfinished tasks stay on the mind. Before: setup says "all set" and is never finished. After: a checklist shows 2 steps left, so people come back.',
`<div class="u12"><div class="u12-c"><b>Welcome!</b><span>You are all set.</span><i class="u12-btn">Close</i></div><small class="u12-m">Profile 60% done, never finished</small></div>`,
`<div class="u12"><div class="u12-c"><b>Your profile <em class="u12-n">3/5</em></b><ul class="u12-k"><li class="d">Name</li><li class="d">Photo</li><li class="d">Email</li><li>Phone</li><li>Goals</li></ul></div><small class="u12-m"></small></div>`,
`.u12{width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:6px}
.u12-c{width:100%;box-sizing:border-box;background:#f4f5fb;color:#14152a;border-radius:9px;padding:7px 8px;display:flex;flex-direction:column;gap:4px;transition:opacity .45s,transform .45s}
.u12-c b{font:700 10.5px system-ui;display:flex;justify-content:space-between}
.u12-c span{font-size:9.5px;color:#55587a}
.u12-n{font-style:normal;color:#3b4bff}
.u12-btn{align-self:flex-start;font:700 9px system-ui;font-style:normal;background:#3b4bff;color:#fff;border-radius:6px;padding:3px 10px;transition:transform .15s}
.u12-btn.u12-p{transform:scale(.88)}
.u12-c.u12-g{opacity:0;transform:translateY(-10px) scale(.96)}
.u12-k{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:1px}
.u12-k li{font-size:9px;line-height:12px;display:flex;align-items:center;gap:5px;color:#14152a}
.u12-k li::before{content:'';width:9px;height:9px;border-radius:50%;border:1.5px solid #9a9db8;box-sizing:border-box;flex:none;transition:background .3s,border-color .3s}
.u12-k li.d{color:#8a8da8;text-decoration:line-through}
.u12-k li.d::before{background:#22c08a;border-color:#22c08a}
.u12-k li.u12-o{animation:u12xp 1s ease-in-out infinite}
@keyframes u12xp{50%{color:#3b4bff;transform:translateX(2px)}}
.u12-m{font:700 9.5px system-ui;text-align:center;min-height:12px;transition:opacity .3s}
.uxv-b .u12-m{color:#ff8a6a;opacity:0}.uxv-a .u12-m{color:#5fe0a8}`,
`const bb=root.querySelector('.uxv-b .u12'),bc=bb.querySelector('.u12-c'),bt=bb.querySelector('.u12-btn'),bm=bb.querySelector('.u12-m');
const gb=()=>{if(!root.isConnected)return;bc.classList.remove('u12-g');bm.style.opacity=0;
setTimeout(()=>bt.classList.add('u12-p'),1300);setTimeout(()=>{bt.classList.remove('u12-p');bc.classList.add('u12-g')},1500);
setTimeout(()=>bm.style.opacity=1,2000);setTimeout(gb,5000)};gb();
const ab=root.querySelector('.uxv-a .u12'),li=Array.from(ab.querySelectorAll('li')),n=ab.querySelector('.u12-n'),am=ab.querySelector('.u12-m');
const ga=()=>{if(!root.isConnected)return;li.forEach((e,i)=>{e.classList.toggle('d',i<3);e.classList.remove('u12-o')});li[3].classList.add('u12-o');n.textContent='3/5';am.textContent='2 steps left';
setTimeout(()=>{li[3].classList.remove('u12-o');li[3].classList.add('d');li[4].classList.add('u12-o');n.textContent='4/5';am.textContent='1 step left'},1700);
setTimeout(()=>{li[4].classList.remove('u12-o');li[4].classList.add('d');n.textContent='5/5';am.textContent='Finished'},2700);
setTimeout(ga,5000)};ga()`),

UXL('goalgradient',"Goal-gradient effect",'People speed up as a goal gets close. Before: no goal in sight, buying slows and stops. After: 10 clear slots and a countdown, pace picks up to the reward.',
`<div class="u13"><b class="u13-h">Rewards</b><div class="u13-g"></div><small class="u13-m"></small></div>`,
`<div class="u13"><b class="u13-h">Coffee card <em class="u13-n"></em></b><div class="u13-g"></div><small class="u13-m"></small></div>`,
`.u13{width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:6px}
.u13-h{font:700 10px system-ui;align-self:stretch;display:flex;justify-content:space-between;color:#eef0fb}
.u13-n{font-style:normal;color:#7d88ff}
.u13-g{display:grid;grid-template-columns:repeat(5,18px);gap:5px}
.u13-g i{width:18px;height:18px;border-radius:50%;box-sizing:border-box;display:grid;place-items:center;font:700 9px system-ui;font-style:normal;color:#fff;transition:background .25s,transform .25s,border-color .25s,opacity .25s}
.uxv-b .u13-g i{background:#1b1e3a;opacity:0;transform:scale(.4)}
.uxv-b .u13-g i.on{background:#7d88ff;opacity:1;transform:none}
.uxv-a .u13-g i{border:1.5px dashed #ffffff33}
.uxv-a .u13-g i.on{background:#22c08a;border:1.5px solid #22c08a;animation:u13xp .3s}
@keyframes u13xp{50%{transform:scale(1.25)}}
.u13-m{font:700 9.5px system-ui;text-align:center;min-height:12px}
.uxv-b .u13-m{color:#ff8a6a}.uxv-a .u13-m{color:#5fe0a8}`,
`const mk=side=>{const b=root.querySelector(side+' .u13'),g=b.querySelector('.u13-g');for(let i=0;i<10;i++)g.appendChild(document.createElement('i'));return b};
const B=mk('.uxv-b'),bi=Array.from(B.querySelectorAll('.u13-g i')),bm=B.querySelector('.u13-m');
const gb=()=>{if(!root.isConnected)return;bi.forEach(e=>e.classList.remove('on'));bm.textContent='Keep buying!';let t=300;
[400,600,850,1150,1500].forEach((d,i)=>{t+=d;setTimeout(()=>{bi[i].classList.add('on')},t)});
setTimeout(()=>bm.textContent='No goal in sight. Quit at 5',t+500);setTimeout(gb,t+2300)};gb();
const A=mk('.uxv-a'),ai=Array.from(A.querySelectorAll('.u13-g i')),am=A.querySelector('.u13-m'),an=A.querySelector('.u13-n');
const ga=()=>{if(!root.isConnected)return;ai.forEach(e=>e.classList.remove('on'));an.textContent='0/10';am.textContent='10 to go';let t=300;
[600,520,450,390,340,290,250,210,180,150].forEach((d,i)=>{t+=d;setTimeout(()=>{ai[i].classList.add('on');an.textContent=(i+1)+'/10';am.textContent=i===9?'Free coffee!':(i>=6?'Almost there: ':'')+(9-i)+' to go'},t)});
setTimeout(ga,6000)};ga()`),

UXL('occam',"Occam's razor",'The simplest design that works is usually best. Before: a sign-up asks for 6 fields. After: only the 2 it needs, done in a fraction of the time.',
`<div class="u14"><div class="u14-f"><i>Full name</i><i>Email</i><i>Phone</i><i>Username</i><i>Password</i><i>Repeat password</i><b class="u14-btn">Sign up</b></div><small class="u14-m"></small></div>`,
`<div class="u14"><div class="u14-f"><i>Email</i><i>Password</i><b class="u14-btn">Sign up</b></div><small class="u14-m"></small></div>`,
`.u14{width:100%;display:flex;flex-direction:column;gap:5px;padding-top:6px}
.u14-f{display:flex;flex-direction:column;gap:3px;background:#f4f5fb;border-radius:8px;padding:6px}
.u14-f i{font-style:normal;font-size:8px;line-height:9px;color:#9a9db8;border:1px solid #d9dbea;border-radius:3px;padding:1px 4px;background:#fff;position:relative;transition:border-color .2s,color .2s}
.uxv-a .u14-f i{font-size:9.5px;line-height:13px;padding:2px 5px}
.u14-f i.u14-a{border-color:#3b4bff}
.u14-f i.u14-d{color:#14152a}
.u14-f i.u14-d::after{content:'✓';position:absolute;right:4px;color:#22c08a;font-weight:700}
.u14-btn{font:700 9px system-ui;text-align:center;color:#fff;background:#3b4bff;border-radius:5px;padding:3px;margin-top:1px;transition:transform .15s,background .3s}
.u14-btn.u14-p{transform:scale(.92);background:#22c08a}
.u14-m{font:700 9.5px system-ui;text-align:center;min-height:12px}
.uxv-b .u14-m{color:#ff8a6a}.uxv-a .u14-m{color:#5fe0a8}`,
`const run=side=>{const b=root.querySelector(side+' .u14'),f=Array.from(b.querySelectorAll('.u14-f i')),btn=b.querySelector('.u14-btn'),m=b.querySelector('.u14-m'),st=480;
const go=()=>{if(!root.isConnected)return;f.forEach(e=>e.classList.remove('u14-a','u14-d'));btn.classList.remove('u14-p');m.textContent='0 s';
f.forEach((e,i)=>{setTimeout(()=>{e.classList.add('u14-a');m.textContent=(i*8)+' s'},300+i*st);setTimeout(()=>{e.classList.remove('u14-a');e.classList.add('u14-d')},300+i*st+st-60)});
const end=300+f.length*st;setTimeout(()=>{btn.classList.add('u14-p');m.textContent=f.length+' fields, '+(f.length*8)+' s'},end);
setTimeout(go,5400)};go()};run('.uxv-b');run('.uxv-a')`),

UXL('pareto',"Pareto principle",'About 80% of use comes from 20% of the features. Before: 12 equal buttons, the two people use most are tiny. After: those two are big, the rest sit under More.',
`<div class="u15"><div class="u15-g"><i>Reply</i><i>Tag</i><i>Snooze</i><i>Print</i><i>Spam</i><i>Send</i><i>Move</i><i>Label</i><i>Mute</i><i>Flag</i><i>Rules</i><i>Export</i></div><small class="u15-m">All tools look equal</small></div>`,
`<div class="u15"><div class="u15-g"><i class="u15-big">Reply</i><i class="u15-big">Send</i><i class="u15-more">More (10)</i></div><small class="u15-m">The 2 most used, up front</small></div>`,
`.u15{width:100%;display:flex;flex-direction:column;gap:6px;padding-top:6px}
.u15-g{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.u15-g i{position:relative;overflow:hidden;font-style:normal;font-size:8px;line-height:14px;text-align:center;border-radius:4px;background:#1b1e3a;color:#9a9db8;transition:background .4s}
.uxv-b .u15-g i.u15-h{background:#ff5a3633;color:#ffb39f}
.uxv-a .u15-g{grid-template-columns:1fr 1fr;gap:5px}
.uxv-a .u15-g i.u15-big{font:700 11px/34px system-ui;background:#3b4bff;color:#fff;border-radius:8px}
.uxv-a .u15-g i.u15-more{grid-column:1/3;font-size:9px;line-height:16px}
.u15-r{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;opacity:.7;animation:u15xr .6s ease-out forwards;pointer-events:none}
@keyframes u15xr{to{transform:scale(2.6);opacity:0}}
.u15-m{font:700 9.5px system-ui;text-align:center}
.uxv-b .u15-m{color:#ff8a6a}.uxv-a .u15-m{color:#5fe0a8}`,
`const run=(side,hot,cold)=>{const b=root.querySelector(side+' .u15'),it=Array.from(b.querySelectorAll('.u15-g i'));let n=0;
const tap=()=>{if(!root.isConnected)return;n++;const pick=n%5===0?cold[n%cold.length]:hot[n%2],e=it[pick];
const r=document.createElement('span');r.className='u15-r';r.style.left=(30+Math.random()*40)+'%';r.style.top=(30+Math.random()*40)+'%';e.appendChild(r);setTimeout(()=>r.remove(),650);
if(side==='.uxv-b'){if(n%14===0)it.forEach(x=>x.classList.remove('u15-h'));else if(n%14>5)hot.forEach(h=>it[h].classList.add('u15-h'))}
setTimeout(tap,380)};tap()};
run('.uxv-b',[0,5],[3,8,10]);run('.uxv-a',[0,1],[2])`),

UXL('parkinson',"Parkinson's law",'Work expands to fill the time it is given. Before: an open-ended form with no time frame drags on. After: 3 short questions labeled about 1 min, done fast.',
`<div class="u16"><div class="u16-h"><b>Tell us anything</b><span class="u16-t">0:00</span></div><div class="u16-x"><span class="u16-w"></span><i class="u16-cur"></i></div><small class="u16-m"></small></div>`,
`<div class="u16"><div class="u16-h"><b>3 questions, ~1 min</b><span class="u16-t">0:00</span></div><div class="u16-q"><p><i></i><i></i><i></i></p><p><i></i><i></i><i></i></p><p><i></i><i></i><i></i></p></div><small class="u16-m"></small></div>`,
`.u16{width:100%;display:flex;flex-direction:column;gap:5px;padding-top:8px}
.u16-h{display:flex;justify-content:space-between;align-items:baseline;gap:4px;font-size:9.5px}
.u16-h b{font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.u16-t{font:700 10px ui-monospace,monospace;color:#9a9db8}
.u16-x{background:#f4f5fb;color:#14152a;border-radius:7px;height:54px;padding:5px 6px;font-size:9px;line-height:12px;box-sizing:border-box;overflow:hidden}
.u16-cur{display:inline-block;width:1px;height:10px;background:#3b4bff;vertical-align:-1px;animation:u16xb .8s steps(1) infinite}
@keyframes u16xb{50%{opacity:0}}
.u16-q{display:flex;flex-direction:column;gap:4px;background:#f4f5fb;border-radius:7px;padding:6px}
.u16-q p{margin:0;display:flex;gap:4px}
.u16-q i{flex:1;height:11px;border-radius:4px;background:#dcdef0;transition:background .25s,transform .2s}
.u16-q i.on{background:#22c08a;transform:scale(1.06)}
.u16-m{font:700 9.5px system-ui;text-align:center;min-height:12px}
.uxv-b .u16-m{color:#ff8a6a}.uxv-a .u16-m{color:#5fe0a8}`,
`const fmt=s=>Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);
const B=root.querySelector('.uxv-b .u16'),bw=B.querySelector('.u16-w'),bt=B.querySelector('.u16-t'),bm=B.querySelector('.u16-m');
const script=[['+','I like the app'],['-',3],['+','colors. But the'],['-',7],['+','Also maybe the']];
const gb=()=>{if(!root.isConnected)return;bw.textContent='';bm.textContent='No time frame';let s=0,t=200;
script.forEach(st=>{if(st[0]==='+'){for(const ch of st[1]){t+=70;setTimeout(()=>{bw.textContent+=ch;s+=3;bt.textContent=fmt(s)},t)}}else{for(let k=0;k<st[1];k++){t+=45;setTimeout(()=>{bw.textContent=bw.textContent.slice(0,-1);s+=4;bt.textContent=fmt(s)},t)}}t+=250});
setTimeout(()=>bm.textContent='Still going at '+bt.textContent,t+200);setTimeout(gb,t+1700)};gb();
const A=root.querySelector('.uxv-a .u16'),rows=Array.from(A.querySelectorAll('.u16-q p')),at=A.querySelector('.u16-t'),am=A.querySelector('.u16-m');
const ga=()=>{if(!root.isConnected)return;A.querySelectorAll('.u16-q i').forEach(e=>e.classList.remove('on'));at.textContent='0:00';am.textContent='Question 1 of 3';
[1,0,2].forEach((c,i)=>setTimeout(()=>{rows[i].children[c].classList.add('on');at.textContent=fmt((i+1)*15);am.textContent=i<2?'Question '+(i+2)+' of 3':'Done in 0:45'},700+i*650));
setTimeout(ga,5200)};ga()`),

UXL('proximity',"Law of proximity",'Things close together read as one group. Before: labels sit halfway between fields, so pairs are unclear. After: each label hugs its field and groups get space.',
`<div class="u17"><div class="u17-f"><b>First name</b><i></i><b>Last name</b><i></i><b>Email</b><i></i></div></div>`,
`<div class="u17"><div class="u17-f"><b>First name</b><i></i><b>Last name</b><i></i><b>Email</b><i></i></div></div>`,
`.u17{width:100%;padding-top:6px}
.u17-f{display:flex;flex-direction:column;background:#f4f5fb;border-radius:8px;padding:2px 7px 7px}
.u17-f b{font:700 9px/11px system-ui;color:#55587a;margin-top:6px;transition:margin .6s cubic-bezier(.3,.9,.3,1),color .2s;align-self:flex-start;padding:0 2px;border-radius:3px}
.u17-f i{height:12px;border:1px solid #d9dbea;background:#fff;border-radius:3px;margin-top:6px;transition:margin .6s cubic-bezier(.3,.9,.3,1),border-color .2s,box-shadow .2s}
.uxv-a .u17-f.u17-g b{margin-top:10px}.uxv-a .u17-f.u17-g b:first-child{margin-top:4px}
.uxv-a .u17-f.u17-g i{margin-top:1px}
.u17-f b.u17-on{background:#3b4bff;color:#fff}
.uxv-b .u17-f i.u17-on{border-color:#ff5a36;box-shadow:0 0 0 2px #ff5a3640}
.uxv-a .u17-f i.u17-on{border-color:#22c08a;box-shadow:0 0 0 2px #22c08a40}`,
`const B=root.querySelector('.uxv-b .u17-f'),bl=Array.from(B.querySelectorAll('b')),bf=Array.from(B.querySelectorAll('i'));
const clr=(x)=>x.querySelectorAll('.u17-on').forEach(e=>e.classList.remove('u17-on'));
let k=1;const gb=()=>{if(!root.isConnected)return;clr(B);bl[k].classList.add('u17-on');
setTimeout(()=>bf[k-1].classList.add('u17-on'),300);setTimeout(()=>{bf[k-1].classList.remove('u17-on');bf[k].classList.add('u17-on')},800);setTimeout(()=>{bf[k-1].classList.add('u17-on')},1300);
setTimeout(()=>{k=k===1?2:1;gb()},2300)};gb();
const A=root.querySelector('.uxv-a .u17-f'),al=Array.from(A.querySelectorAll('b')),af=Array.from(A.querySelectorAll('i'));
const ga=()=>{if(!root.isConnected)return;clr(A);A.classList.remove('u17-g');
setTimeout(()=>A.classList.add('u17-g'),700);
[0,1,2].forEach(i=>setTimeout(()=>{clr(A);al[i].classList.add('u17-on');af[i].classList.add('u17-on')},1700+i*800));
setTimeout(()=>clr(A),1700+3*800);setTimeout(ga,5200)};ga()`),

UXL('similarity',"Law of similarity",'Things that look alike are seen as doing the same job. Before: a status badge looks like a button and buttons all differ. After: actions share one look, status looks different.',
`<div class="u18"><div class="u18-r"><span>Order #12</span><i class="u18-s">Paid</i></div><div class="u18-r u18-acts"><i class="u18-x1">Save</i><i class="u18-x2">Edit</i><i class="u18-x3">Share</i></div><svg class="u18-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><small class="u18-m"></small></div>`,
`<div class="u18"><div class="u18-r"><span>Order #12</span><em class="u18-st">Paid</em></div><div class="u18-r u18-acts"><i class="u18-o">Save</i><i class="u18-o u18-t">Edit</i><i class="u18-o">Share</i></div><svg class="u18-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><small class="u18-m"></small></div>`,
`.u18{position:relative;width:100%;height:100px;display:flex;flex-direction:column;gap:8px;padding-top:12px;box-sizing:border-box}
.u18-r{display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:9.5px}
.u18-acts{justify-content:flex-start}
.u18-r i{font-style:normal;font:700 9px/16px system-ui;padding:0 7px;border-radius:6px;transition:transform .15s}
.u18-s{background:#3b4bff;color:#fff}
.u18-x1{background:#7d88ff;color:#14152a}.u18-x2{color:#9a9db8;padding:0 2px!important}.u18-x3{border:1px dashed #ff5a36;color:#ff8a6a;border-radius:2px!important}
.u18-o{border:1px solid #7d88ff;color:#c9cdff;background:#3b4bff22}
.u18-st{font-style:normal;font-size:9px;color:#5fe0a8;display:flex;align-items:center;gap:4px}
.u18-st::before{content:'';width:6px;height:6px;border-radius:50%;background:#22c08a}
.u18-r i.u18-p{transform:scale(.88)}
.u18-r i.u18-k{animation:u18xs .4s}
@keyframes u18xs{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.u18-c{position:absolute;left:0;top:0;width:11px;height:14px;z-index:2;transition:transform .7s cubic-bezier(.3,.9,.3,1);filter:drop-shadow(0 1px 2px #000a)}
.u18-m{position:absolute;left:0;right:0;bottom:0;font:700 9.5px system-ui;text-align:center}
.uxv-b .u18-m{color:#ff8a6a}.uxv-a .u18-m{color:#5fe0a8}`,
`const run=(side,sel,ok,msg)=>{const b=root.querySelector(side+' .u18'),t=b.querySelector(sel),c=b.querySelector('.u18-c'),m=b.querySelector('.u18-m');
const go=()=>{if(!root.isConnected)return;c.style.transitionDuration='0ms';c.style.transform='translate(10px,'+(b.clientHeight-22)+'px)';m.textContent='';
setTimeout(()=>{c.style.transitionDuration='700ms';c.style.transform='translate('+(t.offsetLeft+t.offsetWidth/2)+'px,'+(t.offsetTop+t.offsetHeight/2)+'px)'},500);
setTimeout(()=>{t.classList.add(ok?'u18-p':'u18-k');m.textContent=msg},1300);setTimeout(()=>t.classList.remove('u18-p','u18-k'),1700);
setTimeout(go,4200)};go()};
run('.uxv-b','.u18-s',0,'Looks like a button. Is not.');run('.uxv-a','.u18-t',1,'Same look, same job')`),

UXL('commonregion',"Law of common region",'Items inside a shared box read as one group. Before: one flat list, the eye scans row by row. After: Account and Payment boxes, the eye jumps straight to the right one.',
`<div class="u19"><div class="u19-w"><i>Name</i><i>Email</i><i>Password</i><i class="u19-t">Card</i><i>Billing</i><i>Invoices</i><b class="u19-hl"></b></div><small class="u19-m"></small></div>`,
`<div class="u19"><div class="u19-w"><div class="u19-box"><b>Account</b><i>Name</i><i>Email</i><i>Password</i></div><div class="u19-box u19-pay"><b>Payment</b><i class="u19-t">Card</i><i>Billing</i><i>Invoices</i></div><b class="u19-hl"></b></div><small class="u19-m"></small></div>`,
`.u19{width:100%;display:flex;flex-direction:column;gap:5px;padding-top:6px}
.u19-w{position:relative;display:flex;flex-direction:column;gap:2px}
.u19-w i{font-style:normal;font-size:9px;line-height:12px;padding:0 6px;color:#c9cbe0;position:relative;z-index:1}
.uxv-b .u19-w i{border-bottom:1px solid #ffffff10}
.u19-box{background:#1b1e3a;border:1px solid #ffffff1a;border-radius:7px;padding:2px 0 3px;display:flex;flex-direction:column;position:relative;z-index:1}
.u19-box+.u19-box{margin-top:3px}
.u19-box b{font:700 8px/11px system-ui;color:#7d88ff;padding:0 6px;text-transform:uppercase;letter-spacing:.04em}
.u19-w i{line-height:11px}
.u19-hl{position:absolute;left:0;right:0;top:0;height:12px;border-radius:5px;z-index:2;pointer-events:none;opacity:0;transition:top .3s cubic-bezier(.3,.9,.3,1),height .3s,opacity .2s,left .3s,right .3s}
.uxv-b .u19-hl{border:1.5px solid #ff5a36}.uxv-a .u19-hl{border:1.5px solid #22c08a}
.u19-hl.u19-ok{background:#22c08a22}
.u19-m{font:700 9.5px system-ui;text-align:center;min-height:12px}
.uxv-b .u19-m{color:#ff8a6a}.uxv-a .u19-m{color:#5fe0a8}`,
`const to=(h,e,w)=>{const wr=w.getBoundingClientRect(),r=e.getBoundingClientRect();h.style.top=(r.top-wr.top-1)+'px';h.style.height=(r.height+2)+'px';h.style.opacity=1};
const B=root.querySelector('.uxv-b .u19'),bw=B.querySelector('.u19-w'),bh=B.querySelector('.u19-hl'),bi=Array.from(bw.querySelectorAll('i')),bm=B.querySelector('.u19-m');
const gb=()=>{if(!root.isConnected)return;bh.style.opacity=0;bh.classList.remove('u19-ok');bm.textContent='Find: Card';
[0,1,2,3].forEach(i=>setTimeout(()=>{to(bh,bi[i],bw);bm.textContent=i<3?'Find: Card... '+(i+1):'Found in 4 looks'},500+i*600));
setTimeout(gb,5000)};gb();
const A=root.querySelector('.uxv-a .u19'),aw=A.querySelector('.u19-w'),ah=A.querySelector('.u19-hl'),am=A.querySelector('.u19-m');
const ga=()=>{if(!root.isConnected)return;ah.style.opacity=0;ah.classList.remove('u19-ok');am.textContent='Find: Card';
setTimeout(()=>{to(ah,aw.querySelector('.u19-pay'),aw);am.textContent='Payment group'},500);
setTimeout(()=>{to(ah,aw.querySelector('.u19-t'),aw);ah.classList.add('u19-ok');am.textContent='Found in 2 looks'},1100);
setTimeout(ga,5000)};ga()`),

UXL('connectedness',"Law of uniform connectedness",'Elements joined by a line read as related. Before: loose dots, so Help looks like step 4. After: Cart, Ship and Pay are linked by one line, Help sits apart.',
`<div class="u20"><div class="u20-row"><p><i>1</i><span>Cart</span></p><p><i>2</i><span>Ship</span></p><p><i>3</i><span>Pay</span></p><p><i>?</i><span>Help</span></p></div><small class="u20-m"></small></div>`,
`<div class="u20"><div class="u20-row"><b class="u20-ln"><b class="u20-fl"></b></b><p><i>1</i><span>Cart</span></p><p><i>2</i><span>Ship</span></p><p><i>3</i><span>Pay</span></p></div><a class="u20-help">? Help</a><small class="u20-m">3 steps, clearly linked</small></div>`,
`.u20{width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:8px}
.u20-row{position:relative;display:flex;justify-content:space-between;width:100%;max-width:150px}
.u20-row p{margin:0;display:flex;flex-direction:column;align-items:center;gap:3px;position:relative;z-index:1;width:28px}
.u20-row i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font:700 9px system-ui;font-style:normal;background:#1b1e3a;border:1.5px solid #ffffff2a;color:#9a9db8;transition:background .3s,border-color .3s,color .3s,transform .3s}
.u20-row span{font-size:8.5px;color:#9a9db8}
.u20-row i.on{background:#3b4bff;border-color:#7d88ff;color:#fff;transform:scale(1.1)}
.uxv-b .u20-row i.u20-q{background:#ff5a3633;border-color:#ff5a36;color:#ffb39f}
.u20-ln{position:absolute;left:14px;right:14px;top:10px;height:3px;margin-top:-1px;border-radius:2px;background:#ffffff22;overflow:hidden}
.u20-fl{position:absolute;left:0;top:0;bottom:0;width:0;background:#7d88ff;transition:width .6s cubic-bezier(.3,.9,.3,1)}
.u20-help{font-size:8.5px;color:#9a9db8;border:1px solid #ffffff22;border-radius:99px;padding:1px 8px}
.u20-m{font:700 9.5px system-ui;text-align:center;min-height:12px}
.uxv-b .u20-m{color:#ff8a6a}.uxv-a .u20-m{color:#5fe0a8}`,
`const run=(side)=>{const b=root.querySelector(side+' .u20'),c=Array.from(b.querySelectorAll('.u20-row i')),fl=b.querySelector('.u20-fl'),m=b.querySelector('.u20-m'),isB=side==='.uxv-b';
const go=()=>{if(!root.isConnected)return;c.forEach(e=>e.classList.remove('on','u20-q'));if(fl)fl.style.width='0%';if(isB)m.textContent='Which dots belong?';
[0,1,2].forEach(i=>setTimeout(()=>{c[i].classList.add('on');if(fl)fl.style.width=(i*50)+'%'},400+i*800));
if(isB)setTimeout(()=>{c[3].classList.add('u20-q');m.textContent='Is Help step 4?'},400+3*800);
setTimeout(go,5000)};go()};run('.uxv-b');run('.uxv-a')`)
);
