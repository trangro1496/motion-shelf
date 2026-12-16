// Round 4: App motion. Phone-screen transitions, inserted right after Trending.
window.EFFECTS.splice(window.EFFECTS.filter(e=>e.cat==='Trending').length,0,
{id:'pushnav',cat:'App motion',isNew:1,name:'Push navigation',note:'Tap a row: the detail page slides in from the right while the list eases back and dims.',
html:`<div class="pn"><div class="pn-v pn-a"><header>Inbox</header><ul><li style="--c:#ff7a59">Design review</li><li style="--c:#4a57ff">Launch plan</li><li style="--c:#22c08a">Invoices</li><li style="--c:#b06cff">Team offsite</li></ul></div><div class="pn-v pn-b"><header><button class="pn-k">‹ Inbox</button></header><i></i><h4></h4><p></p><p></p><p class="s"></p></div></div>`,
css:`.pn{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#f4f5fb;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007}
.pn-v{position:absolute;inset:0;background:#f4f5fb;transition:transform .5s cubic-bezier(.32,.72,0,1),filter .5s,box-shadow .5s}
.pn header{height:34px;display:flex;align-items:center;padding:0 12px;font:700 15px system-ui;border-bottom:1px solid #0000000f}
.pn ul{list-style:none;margin:0;padding:4px 0}
.pn li{display:flex;align-items:center;gap:8px;padding:7px 12px;cursor:pointer;transition:background .2s}
.pn li:hover{background:#0000000a}
.pn li::before{content:'';width:18px;height:18px;border-radius:6px;background:var(--c)}
.pn li::after{content:'›';margin-left:auto;opacity:.35;font-size:15px}
.pn-b{transform:translateX(100%)}
.pn.go .pn-a{transform:translateX(-30%);filter:brightness(.82)}
.pn.go .pn-b{transform:none;box-shadow:-10px 0 24px #0002}
.pn-k{border:0;background:none;color:#3b4bff;font:600 13px system-ui;padding:0;cursor:pointer}
.pn-b i{display:block;height:44px;margin:10px 12px 8px;border-radius:10px;background:var(--c)}
.pn-b h4{margin:0 12px 6px;font:700 14px system-ui}
.pn-b p{height:7px;margin:0 12px 6px;border-radius:4px;background:#0000001a}.pn-b p.s{width:55%}`,
js:`const w=root.querySelector('.pn'),b=root.querySelector('.pn-b');
root.querySelectorAll('.pn li').forEach(li=>li.onclick=()=>{b.style.setProperty('--c',li.style.getPropertyValue('--c'));b.querySelector('h4').textContent=li.textContent;w.classList.add('go')});
root.querySelector('.pn-k').onclick=()=>w.classList.remove('go')`},

{id:'sheet',cat:'App motion',isNew:1,name:'Bottom sheet',note:'A sheet springs up over a dimmed page. Drag it down or tap outside to close it.',
html:`<div class="bs"><div class="bs-p"><h5>Photos</h5><div class="bs-g"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><button class="bs-o">Share</button><div class="bs-d"></div><div class="bs-s"><b></b><h6>Share to</h6><div class="bs-r"><span style="--c:#22c08a"></span><span style="--c:#3b4bff"></span><span style="--c:#ff5a36"></span><span style="--c:#ffb020"></span></div><button class="bs-x">Cancel</button></div></div>`,
css:`.bs{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#f4f5fb;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007}
.bs-p{padding:10px 12px}.bs h5{margin:0 0 8px;font:700 15px system-ui}
.bs-g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}.bs-g i{aspect-ratio:4/3;border-radius:6px;background:linear-gradient(135deg,#c9cdf5,#e9d6f0)}
.bs-g i:nth-child(2n){background:linear-gradient(135deg,#ffd0c2,#ffe9b8)}
.bs-o{position:absolute;bottom:10px;left:12px;right:12px;height:28px;border:0;border-radius:10px;background:#3b4bff;color:#fff;font:600 12px system-ui;cursor:pointer}
.bs-d{position:absolute;inset:0;background:#0008;opacity:0;pointer-events:none;transition:opacity .4s}
.bs-s{position:absolute;left:0;right:0;bottom:0;padding:6px 12px 10px;background:#fff;border-radius:16px 16px 0 0;transform:translateY(105%);transition:transform .5s cubic-bezier(.32,.72,0,1);touch-action:none}
.bs.on .bs-d{opacity:1;pointer-events:auto}.bs.on .bs-s{transform:translateY(var(--dy,0px))}
.bs-s.drag{transition:none}
.bs-s b{display:block;width:30px;height:4px;border-radius:2px;background:#0002;margin:0 auto 8px;cursor:grab}
.bs h6{margin:0 0 8px;font:700 12px system-ui}
.bs-r{display:flex;gap:10px;margin-bottom:10px}.bs-r span{width:28px;height:28px;border-radius:50%;background:var(--c);transform:scale(.4);opacity:0;transition:transform .45s cubic-bezier(.3,1.6,.5,1),opacity .3s}
.bs.on .bs-r span{transform:none;opacity:1}
.bs.on .bs-r span:nth-child(2){transition-delay:.05s}.bs.on .bs-r span:nth-child(3){transition-delay:.1s}.bs.on .bs-r span:nth-child(4){transition-delay:.15s}
.bs-x{width:100%;height:26px;border:0;border-radius:9px;background:#0000000d;font:600 12px system-ui;color:#14152a;cursor:pointer}`,
js:`const w=root.querySelector('.bs'),s=root.querySelector('.bs-s');let y0=0,dy=0,on=false;
const close=()=>{w.classList.remove('on');s.style.removeProperty('--dy')};
root.querySelector('.bs-o').onclick=()=>w.classList.add('on');root.querySelector('.bs-d').onclick=close;root.querySelector('.bs-x').onclick=close;
s.onpointerdown=e=>{if(e.target.closest('button'))return;on=true;y0=e.clientY;dy=0;s.classList.add('drag');s.setPointerCapture(e.pointerId)};
s.onpointermove=e=>{if(!on)return;dy=e.clientY-y0;s.style.setProperty('--dy',(dy<0?dy/4:dy)+'px')};
s.onpointerup=s.onpointercancel=()=>{if(!on)return;on=false;s.classList.remove('drag');if(dy>40)close();else s.style.setProperty('--dy','0px')}`},

{id:'cardexpand',cat:'App motion',isNew:1,name:'Card to full screen',note:'Tap a card: it grows into its own page, then shrinks back into place when you close it.',
html:`<div class="se"><h5>Trips</h5><div class="se-g"><button style="--c:linear-gradient(150deg,#ff9a3d,#ff5a36)">Kyoto</button><button style="--c:linear-gradient(150deg,#5ee7ff,#3b4bff)">Lisbon</button><button style="--c:linear-gradient(150deg,#b7f04a,#22c08a)">Oaxaca</button><button style="--c:linear-gradient(150deg,#ff5ac8,#7d88ff)">Hanoi</button></div><div class="se-o"><div class="se-h"></div><div class="se-t"><b></b><p></p><p></p><p class="s"></p></div><button class="se-x" aria-label="Close">×</button></div></div>`,
css:`.se{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#f4f5fb;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007;padding:10px 12px;box-sizing:border-box}
.se h5{margin:0 0 8px;font:700 15px system-ui}
.se-g{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.se-g button{height:54px;border:0;border-radius:10px;background:var(--c);color:#fff;font:700 11px system-ui;padding:6px 8px;display:flex;align-items:flex-end;cursor:pointer;transition:transform .2s}
.se-g button:active{transform:scale(.96)}
.se-o{position:absolute;left:0;top:0;width:100%;height:100%;visibility:hidden;background:#fff;overflow:hidden}
.se-o.on{visibility:visible}
.se-h{height:84px;background:var(--c)}
.se-t{padding:10px 12px;opacity:0;transform:translateY(8px);transition:opacity .25s,transform .3s}
.se-o.full .se-t{opacity:1;transform:none;transition:opacity .3s .2s,transform .4s .2s}
.se-t b{display:block;font:700 15px system-ui;margin-bottom:6px}
.se-t p{height:7px;border-radius:4px;background:#0000001a;margin:0 0 6px}.se-t p.s{width:55%}
.se-x{position:absolute;top:8px;right:8px;width:24px;height:24px;border:0;border-radius:50%;background:#0006;color:#fff;font:16px/1 system-ui;cursor:pointer;opacity:0;transition:opacity .3s}
.se-o.full .se-x{opacity:1}`,
js:`const w=root.querySelector('.se'),o=root.querySelector('.se-o');let src=null;
const box=el=>{const a=el.getBoundingClientRect(),b=w.getBoundingClientRect();return{left:a.left-b.left+'px',top:a.top-b.top+'px',width:a.width+'px',height:a.height+'px',borderRadius:'10px'}};
const full=()=>({left:'0px',top:'0px',width:w.clientWidth+'px',height:w.clientHeight+'px',borderRadius:'0px'});
const clear=()=>o.getAnimations().forEach(a=>a.cancel());
root.querySelectorAll('.se-g button').forEach(btn=>btn.onclick=()=>{src=btn;o.style.setProperty('--c',btn.style.getPropertyValue('--c'));o.querySelector('b').textContent=btn.textContent;clear();o.classList.add('on','full');btn.style.visibility='hidden';o.animate([box(btn),full()],{duration:520,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'})});
o.querySelector('.se-x').onclick=()=>{o.classList.remove('full');const a=o.animate([full(),box(src)],{duration:420,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'});a.onfinish=()=>{o.classList.remove('on');src.style.visibility='';clear()}}`},

{id:'pullrefresh',cat:'App motion',isNew:1,name:'Pull to refresh',note:'Pull the list down: the spinner winds up as you pull, then new items drop in at the top.',
html:`<div class="ptr"><div class="ptr-sp"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 9 9"/></svg></div><div class="ptr-l"><header>Feed</header><ul><li>Maya posted a photo</li><li>Leo liked your post</li><li>Ana started following you</li></ul><small>Pull down</small></div></div>`,
css:`.ptr{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#e4e6f3;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
.ptr-sp{position:absolute;top:8px;left:50%;margin-left:-14px;width:28px;height:28px;border-radius:50%;background:#fff;color:#3b4bff;display:grid;place-items:center;box-shadow:0 2px 8px #0002;opacity:0}
.ptr:not(.drag) .ptr-sp{transition:transform .5s cubic-bezier(.3,1.4,.5,1),opacity .3s}
.ptr.load .ptr-sp svg{animation:prs .7s linear infinite}@keyframes prs{to{transform:rotate(360deg)}}
.ptr-l{position:absolute;inset:0;background:#f4f5fb;transform:translateY(var(--py,0px));transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
.ptr.drag .ptr-l{transition:none}
.ptr header{height:34px;display:flex;align-items:center;padding:0 12px;font:700 15px system-ui}
.ptr ul{list-style:none;margin:0;padding:0}
.ptr li{padding:7px 12px;border-top:1px solid #0000000d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ptr li.nw{animation:prn .6s cubic-bezier(.3,1.4,.5,1);background:#3b4bff12}
@keyframes prn{from{transform:translateY(-100%);opacity:0}}
.ptr small{position:absolute;bottom:8px;left:0;right:0;text-align:center;opacity:.45;font-size:11px}`,
js:`const w=root.querySelector('.ptr'),l=root.querySelector('.ptr-l'),sp=root.querySelector('.ptr-sp'),ul=root.querySelector('.ptr ul'),N=['Kim shared a playlist','Tom replied to you','3 new photos from Ana','Sara mentioned you'];let y0=0,d=0,on=false,busy=false,k=0;
const set=y=>{l.style.setProperty('--py',y+'px');const p=Math.min(1,y/40);sp.style.opacity=p;sp.style.transform='translateY('+(y/2-20)+'px) rotate('+y*6+'deg) scale('+(.6+.4*p)+')'};
w.onpointerdown=e=>{if(busy)return;on=true;y0=e.clientY;d=0;w.classList.add('drag');w.setPointerCapture(e.pointerId)};
w.onpointermove=e=>{if(!on)return;d=Math.max(0,e.clientY-y0);set(80*(1-Math.exp(-d/90)))};
w.onpointerup=w.onpointercancel=()=>{if(!on)return;on=false;w.classList.remove('drag');if(d>60){busy=true;w.classList.add('load');set(44);
setTimeout(()=>{if(!root.isConnected)return;const li=document.createElement('li');li.className='nw';li.textContent=N[k++%N.length];ul.prepend(li);if(ul.children.length>3)ul.lastElementChild.remove();w.classList.remove('load');set(0);busy=false},1100)}else set(0)}`},

{id:'swipedelete',cat:'App motion',isNew:1,name:'Swipe to delete',note:'Swipe a row left to reveal Delete, or keep going to throw it away. The gap closes smoothly.',
html:`<div class="sd"><header>Mail</header><ul></ul><small>Swipe a row left</small></div>`,
css:`.sd{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#f4f5fb;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007}
.sd header{height:34px;display:flex;align-items:center;padding:0 12px;font:700 15px system-ui}
.sd ul{list-style:none;margin:0;padding:0}
.sd li{position:relative;height:36px;background:#e0362c;overflow:hidden;cursor:pointer;transition:height .35s cubic-bezier(.3,.7,.2,1)}
.sd li::after{content:'Delete';position:absolute;right:12px;top:50%;transform:translateY(-50%);color:#fff;font:600 11px system-ui}
.sd li div{position:absolute;inset:0;z-index:1;background:#f4f5fb;border-top:1px solid #0000000d;padding:5px 12px;box-sizing:border-box;touch-action:pan-y;cursor:grab;transition:transform .4s cubic-bezier(.3,1.3,.5,1);user-select:none;-webkit-user-select:none}
.sd li div.drag{transition:none}
.sd li b{display:block;font:600 12px system-ui}.sd li span{opacity:.55;font-size:11px}
.sd li.gone{height:0}
.sd li.gone div{transform:translateX(-110%)!important;transition:transform .25s ease-in}
.sd small{position:absolute;bottom:8px;left:0;right:0;text-align:center;opacity:.45;font-size:11px}`,
js:`const ul=root.querySelector('.sd ul'),M=[['Maya','Lunch on Friday?'],['GitHub','Your build passed'],['Leo','Photos from the trip'],['Bank','Your card statement'],['Ana','Quick question']];let k=0;
const kill=li=>{if(li.classList.contains('gone'))return;li.classList.add('gone');setTimeout(()=>{li.remove();if(root.isConnected&&ul.children.length<3)setTimeout(add,500)},400)};
const add=()=>{if(!root.isConnected)return;const m=M[k++%M.length],li=document.createElement('li');li.innerHTML='<div><b>'+m[0]+'</b><span>'+m[1]+'</span></div>';li.style.height='0';ul.append(li);li.offsetHeight;li.style.height='';
const r=li.firstChild;let x0=0,dx=0,on=false,open=false;
li.onclick=e=>{if(e.target===li)kill(li)};
r.onpointerdown=e=>{on=true;x0=e.clientX;dx=0;r.classList.add('drag');r.setPointerCapture(e.pointerId)};
r.onpointermove=e=>{if(!on)return;dx=Math.min(0,e.clientX-x0+(open?-64:0));r.style.transform='translateX('+dx+'px)'};
r.onpointerup=r.onpointercancel=()=>{if(!on)return;on=false;r.classList.remove('drag');if(dx<-90)kill(li);else if(dx<-30){open=true;r.style.transform='translateX(-64px)'}else{open=false;r.style.transform=''}}};
for(let i=0;i<3;i++)add()`},

{id:'onboard',cat:'App motion',isNew:1,name:'Onboarding pager',note:'Slides glide across while the pictures move at their own speed, and the active dot stretches into a pill.',
html:`<div class="ob"><div class="ob-t"><section style="--k:0"><i style="--c:#ff5a36"></i><b>Plan your week</b><p>Everything in one place</p></section><section style="--k:1"><i style="--c:#3b4bff"></i><b>Share with friends</b><p>Invite them in one tap</p></section><section style="--k:2"><i style="--c:#22c08a"></i><b>Get things done</b><p>Little wins, every day</p></section></div><div class="ob-d"><span></span><span></span><span></span></div><button class="ob-n">Next</button></div>`,
css:`.ob{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#fff;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.ob-t{display:flex;height:118px;transform:translateX(calc(var(--i,0)*-100%));transition:transform .6s cubic-bezier(.32,.72,0,1)}
.ob section{flex:0 0 100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center}
.ob i{width:56px;height:56px;flex-shrink:0;border-radius:18px;background:var(--c);margin-bottom:10px;transform:translateX(calc((var(--i,0) - var(--k))*60px)) rotate(calc((var(--i,0) - var(--k))*20deg));transition:transform .6s cubic-bezier(.32,.72,0,1);box-shadow:0 8px 18px #0002}
.ob b{font:700 13px system-ui}.ob p{margin:2px 0 0;opacity:.55;font-size:11px}
.ob-d{display:flex;justify-content:center;gap:5px;margin-top:10px}
.ob-d span{width:6px;height:6px;border-radius:3px;background:#0002;transition:width .4s cubic-bezier(.3,1.4,.5,1),background .3s}
.ob-d span.on{width:18px;background:#3b4bff}
.ob-n{position:absolute;bottom:8px;right:10px;border:0;background:none;color:#3b4bff;font:700 12px system-ui;cursor:pointer}`,
js:`const w=root.querySelector('.ob'),ds=[...root.querySelectorAll('.ob-d span')],n=root.querySelector('.ob-n');let i=0,touched=0,x0=null;
const go=j=>{i=(j+3)%3;w.style.setProperty('--i',i);ds.forEach((d,k)=>d.classList.toggle('on',k===i));n.textContent=i===2?'Start':'Next'};go(0);
n.onclick=()=>{touched=1;go(i+1)};
w.onpointerdown=e=>{x0=e.clientX};w.onpointerup=e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>30){touched=1;go(i+(dx<0?1:-1))}};
const auto=()=>{if(!root.isConnected)return;if(!touched)go(i+1);setTimeout(auto,2600)};setTimeout(auto,2600)`},

{id:'fabmenu',cat:'App motion',isNew:1,name:'Speed-dial button',note:'The plus turns into a cross and three actions pop out one after another.',
html:`<div class="fb"><header>Notes</header><p></p><p></p><p class="s"></p><p></p><div class="fb-d"></div><ul class="fb-m"><li style="--d:2"><span>Photo</span><i style="--c:#22c08a"></i></li><li style="--d:1"><span>Voice</span><i style="--c:#ffb020"></i></li><li style="--d:0"><span>Note</span><i style="--c:#ff5a36"></i></li></ul><button class="fb-b" aria-label="New">+</button></div>`,
css:`.fb{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#f4f5fb;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007}
.fb header{height:34px;display:flex;align-items:center;padding:0 12px;font:700 15px system-ui}
.fb>p{height:8px;margin:8px 12px;border-radius:4px;background:#0000001a}.fb>p.s{width:50%}
.fb-d{position:absolute;inset:0;background:#f4f5fbd9;backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .3s}
.fb-b{position:absolute;right:12px;bottom:12px;width:40px;height:40px;border:0;border-radius:14px;background:#3b4bff;color:#fff;font:400 26px/1 system-ui;cursor:pointer;box-shadow:0 6px 16px #3b4bff66;transition:transform .45s cubic-bezier(.3,1.6,.5,1),border-radius .3s}
.fb.on .fb-b{transform:rotate(135deg);border-radius:50%}
.fb.on .fb-d{opacity:1;pointer-events:auto}
.fb-m{position:absolute;right:18px;bottom:60px;list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;align-items:flex-end;pointer-events:none}
.fb-m li{display:flex;align-items:center;gap:8px;opacity:0;transform:translateY(14px) scale(.6);transform-origin:right center;transition:transform .4s cubic-bezier(.3,1.6,.5,1),opacity .25s;transition-delay:calc(var(--d)*45ms);cursor:pointer}
.fb.on .fb-m{pointer-events:auto}
.fb.on .fb-m li{opacity:1;transform:none}
.fb-m span{background:#fff;padding:3px 8px;border-radius:7px;font:600 11px system-ui;box-shadow:0 2px 8px #0002}
.fb-m i{width:28px;height:28px;border-radius:50%;background:var(--c);box-shadow:0 4px 10px #0003}`,
js:`const w=root.querySelector('.fb');root.querySelector('.fb-b').onclick=()=>w.classList.toggle('on');root.querySelector('.fb-d').onclick=()=>w.classList.remove('on');root.querySelectorAll('.fb-m li').forEach(l=>l.onclick=()=>w.classList.remove('on'))`},

{id:'appopen',cat:'App motion',isNew:1,name:'App launch zoom',note:'Tap an icon: the app grows out of it to fill the screen. Tap the bar at the bottom to send it home.',
html:`<div class="ao"><div class="ao-h"><button style="--c:linear-gradient(150deg,#ff9a3d,#ff5a36)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#5ee7ff,#3b4bff)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#b7f04a,#22c08a)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#ff5ac8,#7d88ff)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#ffd23f,#ff9a3d)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#fff,#c9cdf5)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#22c08a,#0f7a5a)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#3b4bff,#1d1f5c)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#ff5a36,#b0203a)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#7d88ff,#5ee7ff)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#ffb020,#ffd23f)" aria-label="App"></button><button style="--c:linear-gradient(150deg,#14152a,#3a3e63)" aria-label="App"></button></div><div class="ao-w"><div class="ao-in"><header></header><p></p><p></p><p class="s"></p><p></p></div><i class="ao-bar"></i></div></div>`,
css:`.ao{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:radial-gradient(circle at 20% 10%,#7d88ff,transparent 60%),radial-gradient(circle at 90% 90%,#ff5a36,transparent 55%),#1a1c3a;box-shadow:0 10px 30px #0007}
.ao-h{display:grid;grid-template-columns:repeat(4,30px);justify-content:space-between;row-gap:14px;padding:18px 16px;transition:transform .5s cubic-bezier(.32,.72,0,1),filter .5s,opacity .5s}
.ao-h button{width:30px;height:30px;border:0;border-radius:9px;background:var(--c);cursor:pointer;box-shadow:0 3px 8px #0004;transition:transform .2s}
.ao-h button:active{transform:scale(.9)}
.ao.on .ao-h{transform:scale(.9);filter:blur(2px);opacity:.6}
.ao-w{position:absolute;left:0;top:0;width:100%;height:100%;background:var(--c);visibility:hidden;overflow:hidden;cursor:pointer}
.ao.on .ao-w{visibility:visible}
.ao-in{position:absolute;inset:0;background:#f4f5fb;opacity:0;transition:opacity .2s}
.ao.full .ao-in{opacity:1;transition:opacity .25s .18s}
.ao-in header{height:44px;background:var(--c)}
.ao-in p{height:8px;margin:10px 12px 0;border-radius:4px;background:#0000001a}.ao-in p.s{width:50%}
.ao-bar{position:absolute;bottom:6px;left:50%;width:50px;margin-left:-25px;height:4px;border-radius:2px;background:#14152a;opacity:0;transition:opacity .2s}
.ao.full .ao-bar{opacity:1;transition:opacity .25s .25s}`,
js:`const w=root.querySelector('.ao'),o=root.querySelector('.ao-w');let src=null;
const box=el=>{const a=el.getBoundingClientRect(),b=w.getBoundingClientRect();return{left:a.left-b.left+'px',top:a.top-b.top+'px',width:a.width+'px',height:a.height+'px',borderRadius:'9px'}};
const full=()=>({left:'0px',top:'0px',width:w.clientWidth+'px',height:w.clientHeight+'px',borderRadius:'22px'});
const clear=()=>o.getAnimations().forEach(a=>a.cancel());
root.querySelectorAll('.ao-h button').forEach(btn=>btn.onclick=()=>{if(w.classList.contains('on'))return;src=btn;w.style.setProperty('--c',btn.style.getPropertyValue('--c'));clear();w.classList.add('on','full');o.animate([box(btn),full()],{duration:560,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'})});
o.onclick=()=>{if(!w.classList.contains('full'))return;w.classList.remove('full');const a=o.animate([full(),box(src)],{duration:440,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'});a.onfinish=()=>{w.classList.remove('on');clear()}}`},

{id:'longpress',cat:'App motion',isNew:1,name:'Long-press menu',note:'Hold a message: it lifts, everything else blurs, and a menu pops out right beside it.',
html:`<div class="cm"><header>Chat</header><div class="cm-l"><p class="in">See you at 7?</p><p class="out">Yes, table is booked</p><p class="in">Great. Long-press me</p></div><div class="cm-d"></div><ul class="cm-m"><li>Reply</li><li>Copy</li><li class="r">Delete</li></ul></div>`,
css:`.cm{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#f4f5fb;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.cm header{height:34px;display:flex;align-items:center;padding:0 12px;font:700 15px system-ui}
.cm-l{display:flex;flex-direction:column;gap:6px;padding:0 10px}
.cm-l p{position:relative;margin:0;max-width:78%;padding:6px 10px;border-radius:14px;font-size:11.5px;cursor:pointer;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.cm-l .in{background:#fff;align-self:flex-start;box-shadow:0 1px 2px #0001}
.cm-l .out{background:#3b4bff;color:#fff;align-self:flex-end}
.cm-l p.press{transform:scale(.95);transition:transform .45s ease-out}
.cm-l p.up{z-index:2;transform:scale(1.06);box-shadow:0 8px 20px #0003}
.cm-d{position:absolute;inset:0;background:#14152a40;backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .3s}
.cm.on .cm-d{opacity:1;pointer-events:auto}
.cm-m{position:absolute;z-index:3;top:0;left:0;list-style:none;margin:0;padding:4px;width:110px;box-sizing:border-box;background:#fffffff2;border-radius:12px;box-shadow:0 10px 24px #0003;transform:scale(.3);opacity:0;transition:transform .4s cubic-bezier(.3,1.4,.5,1),opacity .2s;pointer-events:none}
.cm.on .cm-m{transform:none;opacity:1;pointer-events:auto}
.cm-m li{padding:6px 8px;border-radius:8px;font-size:12px;cursor:pointer}
.cm-m li:hover{background:#0000000d}.cm-m li.r{color:#e0362c}`,
js:`const w=root.querySelector('.cm'),m=root.querySelector('.cm-m');let tm,cur=null;
const close=()=>{w.classList.remove('on');if(cur)cur.classList.remove('up');cur=null};
root.querySelectorAll('.cm-l p').forEach(p=>{p.onpointerdown=()=>{p.classList.add('press');tm=setTimeout(()=>{p.classList.remove('press');cur=p;p.classList.add('up');const out=p.classList.contains('out'),mh=m.offsetHeight;let top=p.offsetTop+p.offsetHeight+6,oy='top';if(top+mh>w.clientHeight-4){top=p.offsetTop-mh-6;oy='bottom'}m.style.top=top+'px';m.style.left=(out?p.offsetLeft+p.offsetWidth-m.offsetWidth:p.offsetLeft)+'px';m.style.transformOrigin=oy+' '+(out?'right':'left');w.classList.add('on')},450)};
p.onpointerup=p.onpointerleave=()=>{clearTimeout(tm);p.classList.remove('press')};p.oncontextmenu=e=>e.preventDefault()});
root.querySelector('.cm-d').onclick=close;m.onclick=close`},

{id:'largetitle',cat:'App motion',isNew:1,name:'Collapsing large title',note:'Scroll: the big title shrinks away and a small one settles into a frosted bar at the top.',
html:`<div class="ltt"><div class="ltt-n"><span>Settings</span></div><div class="ltt-s"><h4>Settings</h4><ul><li>Wi-Fi</li><li>Bluetooth</li><li>Notifications</li><li>Sounds</li><li>Focus</li><li>Screen time</li><li>General</li><li>Display</li><li>Privacy</li></ul></div></div>`,
css:`.ltt{position:relative;width:170px;height:168px;border-radius:22px;overflow:hidden;background:#f4f5fb;color:#14152a;font:12px/1.3 system-ui;box-shadow:0 10px 30px #0007}
.ltt-n{position:absolute;top:0;left:0;right:0;height:32px;z-index:1;display:grid;place-items:center;font:700 12px system-ui;border-bottom:1px solid transparent;transition:background .25s,border-color .25s}
.ltt-n span{opacity:0;transform:translateY(6px);transition:opacity .25s,transform .3s}
.ltt.sc .ltt-n{background:#f4f5fbcc;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-color:#00000014}
.ltt.sc .ltt-n span{opacity:1;transform:none}
.ltt-s{position:absolute;inset:0;overflow-y:auto;padding:28px 0 10px;scrollbar-width:none;overscroll-behavior:contain}
.ltt-s::-webkit-scrollbar{display:none}
.ltt h4{margin:0 12px 8px;font:800 24px/1.1 system-ui;letter-spacing:-.02em;transform-origin:left center}
.ltt ul{list-style:none;margin:0 10px;padding:0;background:#fff;border-radius:12px}
.ltt li{padding:8px 10px;border-bottom:1px solid #0000000d}.ltt li:last-child{border:0}`,
js:`const w=root.querySelector('.ltt'),s=root.querySelector('.ltt-s'),h=root.querySelector('.ltt h4');let touched=false,dn=false;
s.onscroll=()=>{const y=s.scrollTop;h.style.transform='scale('+Math.max(.75,1-y/160)+')';h.style.opacity=Math.max(0,1-y/34);w.classList.toggle('sc',y>26)};
s.onwheel=s.onpointerdown=s.ontouchstart=()=>touched=true;
const auto=()=>{if(!root.isConnected||touched)return;dn=!dn;s.scrollTo({top:dn?110:0,behavior:'smooth'});setTimeout(auto,2400)};setTimeout(auto,1600)`}
);
