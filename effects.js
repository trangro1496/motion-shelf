// Each effect: id, cat, name, note, html, css, js (optional, receives the demo root element)
window.EFFECTS = [
// ---------- Buttons ----------
{id:'ripple',cat:'Buttons',name:'Ripple press',note:'A ring spreads from the exact point you click.',
html:`<button class="rp-btn">Click anywhere</button>`,
css:`.rp-btn{position:relative;overflow:hidden;padding:14px 26px;border:0;border-radius:12px;background:#1d2bd8;color:#fff;font:600 15px system-ui;cursor:pointer}
.rp-btn span{position:absolute;border-radius:50%;background:rgba(255,255,255,.45);transform:scale(0);animation:rp .6s ease-out forwards;pointer-events:none}
@keyframes rp{to{transform:scale(4);opacity:0}}`,
js:`root.querySelector('.rp-btn').addEventListener('click',e=>{const b=e.currentTarget,r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),d=document.createElement('span');d.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';b.appendChild(d);setTimeout(()=>d.remove(),600)})`},
{id:'magnetic',cat:'Buttons',name:'Magnetic hover',note:'The button leans toward the cursor, then snaps back.',
html:`<button class="mg-btn">Hover me</button>`,
css:`.mg-btn{padding:14px 28px;border:2px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:600 15px system-ui;cursor:pointer;transition:transform .25s cubic-bezier(.2,.8,.2,1)}`,
js:`const b=root.querySelector('.mg-btn');root.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.3+'px,'+(e.clientY-r.top-r.height/2)*.4+'px)'});root.addEventListener('pointerleave',()=>b.style.transform='')`},
{id:'fill',cat:'Buttons',name:'Liquid fill',note:'Colour pours in from below on hover.',
html:`<button class="lf-btn"><span>Get started</span></button>`,
css:`.lf-btn{position:relative;overflow:hidden;padding:14px 28px;border:2px solid #4a57ff;border-radius:12px;background:transparent;color:#4a57ff;font:600 15px system-ui;cursor:pointer;transition:color .35s}
.lf-btn::before{content:"";position:absolute;left:-10%;right:-10%;top:100%;height:160%;background:#4a57ff;border-radius:40% 40% 0 0;transition:top .45s cubic-bezier(.3,.7,.2,1)}
.lf-btn span{position:relative}.lf-btn:hover{color:#fff}.lf-btn:hover::before{top:-20%}`},
{id:'squish',cat:'Buttons',name:'Squish press',note:'A soft squash on press, a spring on release.',
html:`<button class="sq-btn">Press</button>`,
css:`.sq-btn{padding:16px 34px;border:0;border-radius:16px;background:#ff5a36;color:#fff;font:700 16px system-ui;cursor:pointer;box-shadow:0 6px 0 #c23c1d;transition:transform .35s cubic-bezier(.3,1.8,.5,1),box-shadow .2s}
.sq-btn:active{transform:translateY(5px) scale(1.04,.92);box-shadow:0 1px 0 #c23c1d;transition-duration:.08s}`},
{id:'loadok',cat:'Buttons',name:'Submit → loading → done',note:'One button walks through three states.',
html:`<button class="ld-btn"><span class="t">Send</span><i></i><b>✓</b></button>`,
css:`.ld-btn{position:relative;width:150px;height:50px;border:0;border-radius:25px;background:#1d2bd8;color:#fff;font:600 15px system-ui;cursor:pointer;transition:width .35s,background .3s}
.ld-btn i,.ld-btn b{position:absolute;inset:0;margin:auto;opacity:0}
.ld-btn i{width:20px;height:20px;border:3px solid #fff;border-right-color:transparent;border-radius:50%}
.ld-btn b{height:20px;font-size:20px;line-height:20px;transform:scale(.3);transition:.3s cubic-bezier(.3,1.8,.5,1)}
.ld-btn.busy{width:50px}.ld-btn.busy .t{opacity:0}.ld-btn.busy i{opacity:1;animation:sp .7s linear infinite}
.ld-btn.ok{width:50px;background:#12a150}.ld-btn.ok .t{opacity:0}.ld-btn.ok b{opacity:1;transform:none}
@keyframes sp{to{transform:rotate(1turn)}}`,
js:`const b=root.querySelector('.ld-btn');b.onclick=()=>{if(b.className!=='ld-btn')return;b.classList.add('busy');setTimeout(()=>{b.className='ld-btn ok'},1400);setTimeout(()=>{b.className='ld-btn'},2800)}`},
{id:'shimmer',cat:'Buttons',name:'Shimmer border',note:'A light runs around the edge forever.',
html:`<button class="sh-btn">Upgrade</button>`,
css:`.sh-btn{position:relative;padding:14px 30px;border:0;border-radius:14px;background:#111;color:#fff;font:600 15px system-ui;cursor:pointer;isolation:isolate}
.sh-btn::before{content:"";position:absolute;inset:-2px;border-radius:16px;background:conic-gradient(from var(--a),#1d2bd8,#5ee7ff,#ff5a36,#1d2bd8);z-index:-1;animation:shr 3s linear infinite}
.sh-btn::after{content:"";position:absolute;inset:1px;border-radius:13px;background:#111;z-index:-1}
@property --a{syntax:'<angle>';initial-value:0deg;inherits:false}
@keyframes shr{to{--a:360deg}}`},

// ---------- Search ----------
{id:'expand',cat:'Search',name:'Expanding search',note:'An icon grows into a field when you need it.',
html:`<label class="ex-s"><input placeholder="Search…" aria-label="Search"><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></span></label>`,
css:`.ex-s{position:relative;display:inline-block}
.ex-s input{width:48px;height:48px;padding:0 0 0 46px;border:2px solid currentColor;border-radius:24px;background:transparent;color:inherit;font:16px system-ui;outline:0;cursor:pointer;transition:width .45s cubic-bezier(.3,1.3,.5,1)}
.ex-s input:focus{width:230px;cursor:text}
.ex-s span{position:absolute;left:0;top:0;width:48px;height:48px;display:grid;place-items:center;pointer-events:none}`},
{id:'underline',cat:'Search',name:'Focus underline',note:'A line draws out from the centre on focus.',
html:`<div class="ul-s"><input placeholder="Find a template" aria-label="Find"><i></i></div>`,
css:`.ul-s{position:relative;width:240px}
.ul-s input{width:100%;padding:10px 2px;border:0;border-bottom:1px solid #8888;background:transparent;color:inherit;font:16px system-ui;outline:0}
.ul-s i{position:absolute;left:0;right:0;bottom:0;height:2px;background:#1d2bd8;transform:scaleX(0);transition:transform .35s ease}
.ul-s input:focus+i{transform:scaleX(1)}`},
{id:'typing',cat:'Search',name:'Typing placeholder',note:'Suggestions type themselves into the empty field.',
html:`<input class="ty-s" aria-label="Search">`,
css:`.ty-s{width:260px;padding:12px 16px;border:2px solid #8886;border-radius:12px;background:transparent;color:inherit;font:16px system-ui;outline:0;transition:border-color .2s}
.ty-s:focus{border-color:#1d2bd8}`,
js:`const el=root.querySelector('.ty-s'),w=['Try "pricing page"','Try "login form"','Try "dark mode"'];let i=0,j=0,del=false;(function tick(){if(!root.isConnected)return;const s=w[i];j+=del?-1:1;el.placeholder=s.slice(0,j);let t=del?35:80;if(!del&&j===s.length){del=true;t=1200}else if(del&&j===0){del=false;i=(i+1)%w.length;t=300}setTimeout(tick,t)})()`},
{id:'palette',cat:'Search',name:'Command palette',note:'Press the button (or Ctrl+K) and a palette drops in.',
html:`<button class="cp-open">Open ⌘K</button><div class="cp" hidden><input placeholder="Type a command" aria-label="Command"><ul><li>New file</li><li>Share link</li><li>Settings</li></ul></div>`,
css:`.cp-open{padding:10px 18px;border:1px solid #8886;border-radius:10px;background:transparent;color:inherit;font:14px system-ui;cursor:pointer}
.cp{position:absolute;left:50%;top:50%;width:260px;padding:8px;border-radius:14px;background:#fff;color:#111;box-shadow:0 20px 50px #0004;transform:translate(-50%,-50%);animation:cpin .28s cubic-bezier(.2,1.2,.4,1)}
.cp input{width:100%;padding:10px;border:0;border-bottom:1px solid #eee;font:15px system-ui;outline:0}
.cp ul{list-style:none;margin:6px 0 0;padding:0;font:14px system-ui}.cp li{padding:8px 10px;border-radius:8px;opacity:0;animation:cpli .3s forwards}
.cp li:nth-child(2){animation-delay:.05s}.cp li:nth-child(3){animation-delay:.1s}.cp li:hover{background:#eef}
@keyframes cpin{from{opacity:0;transform:translate(-50%,-44%) scale(.96)}}
@keyframes cpli{from{opacity:0;transform:translateY(4px)}to{opacity:1}}`,
js:`const p=root.querySelector('.cp'),o=root.querySelector('.cp-open');const show=()=>{p.hidden=false;o.hidden=true;p.querySelector('input').focus()};o.onclick=show;p.querySelector('input').onblur=()=>setTimeout(()=>{p.hidden=true;o.hidden=false},150);root.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();show()}})`},

// ---------- Toggles ----------
{id:'spring',cat:'Toggles',name:'Spring switch',note:'The knob overshoots slightly, like a real spring.',
html:`<label class="sw"><input type="checkbox" checked aria-label="Toggle"><i></i></label>`,
css:`.sw input{position:absolute;opacity:0}.sw i{display:block;width:60px;height:34px;border-radius:17px;background:#8885;cursor:pointer;position:relative;transition:background .3s}
.sw i::after{content:"";position:absolute;left:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px #0003;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.sw input:checked+i{background:#1d2bd8}.sw input:checked+i::after{transform:translateX(26px)}
.sw input:focus-visible+i{outline:2px solid #1d2bd8;outline-offset:3px}`},
{id:'daynight',cat:'Toggles',name:'Day / night',note:'Sun turns into moon as the sky darkens.',
html:`<label class="dn"><input type="checkbox" aria-label="Dark mode"><i></i></label>`,
css:`.dn input{position:absolute;opacity:0}.dn i{display:block;width:76px;height:38px;border-radius:19px;background:#8fd3ff;cursor:pointer;position:relative;transition:background .5s}
.dn i::after{content:"";position:absolute;left:5px;top:5px;width:28px;height:28px;border-radius:50%;background:#ffcf3a;box-shadow:inset 0 0 0 0 #fff;transition:transform .5s cubic-bezier(.4,1.4,.5,1),background .5s,box-shadow .5s}
.dn input:checked+i{background:#1b1f45}.dn input:checked+i::after{transform:translateX(38px);background:#1b1f45;box-shadow:inset -9px -3px 0 0 #f4f1e6}`},
{id:'checkdraw',cat:'Toggles',name:'Drawn checkbox',note:'The tick is drawn with a pen stroke.',
html:`<label class="cd"><input type="checkbox"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6"/><path d="M7 12.5l3.2 3.2L17 9"/></svg><span>Remember me</span></label>`,
css:`.cd{display:inline-flex;align-items:center;gap:10px;font:16px system-ui;cursor:pointer}.cd input{position:absolute;opacity:0}
.cd svg{width:28px;height:28px;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.cd rect{stroke:#8889;transition:fill .25s,stroke .25s}.cd path{stroke:#fff;stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset .35s .1s ease}
.cd input:checked+svg rect{fill:#1d2bd8;stroke:#1d2bd8}.cd input:checked+svg path{stroke-dashoffset:0}`},
{id:'segment',cat:'Toggles',name:'Sliding segments',note:'One pill glides between the options.',
html:`<div class="sg"><i></i><button class="on">Day</button><button>Week</button><button>Month</button></div>`,
css:`.sg{position:relative;display:inline-flex;padding:4px;border-radius:12px;background:#8882}
.sg button{position:relative;z-index:1;width:76px;padding:9px 0;border:0;background:none;color:inherit;font:600 14px system-ui;cursor:pointer}
.sg i{position:absolute;top:4px;bottom:4px;left:4px;width:76px;border-radius:9px;background:#fff;box-shadow:0 2px 8px #0002;transition:transform .35s cubic-bezier(.3,1.3,.5,1)}
.sg button.on{color:#111}`,
js:`const s=root.querySelector('.sg'),i=s.querySelector('i');s.querySelectorAll('button').forEach((b,n)=>b.onclick=()=>{s.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));i.style.transform='translateX('+n*76+'px)'})`},

// ---------- Loaders ----------
{id:'dots',cat:'Loaders',name:'Wave dots',note:'Three dots rise one after another.',
html:`<div class="wd"><i></i><i></i><i></i></div>`,
css:`.wd{display:flex;gap:8px}.wd i{width:12px;height:12px;border-radius:50%;background:#1d2bd8;animation:wd 1s infinite ease-in-out}
.wd i:nth-child(2){animation-delay:.15s}.wd i:nth-child(3){animation-delay:.3s}
@keyframes wd{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-12px);opacity:1}}`},
{id:'skeleton',cat:'Loaders',name:'Skeleton shimmer',note:'Grey shapes with a light sweep while content loads.',
html:`<div class="sk"><i class="a"></i><div><i></i><i class="s"></i></div></div>`,
css:`.sk{display:flex;gap:12px;width:240px}.sk i{display:block;height:12px;margin:6px 0;border-radius:6px;background:linear-gradient(90deg,#8882 25%,#8884 50%,#8882 75%);background-size:300% 100%;animation:sk 1.3s infinite}
.sk .a{width:44px;height:44px;border-radius:50%;margin:0;flex:none}.sk div{flex:1}.sk .s{width:60%}
@keyframes sk{from{background-position:100% 0}to{background-position:-50% 0}}`},
{id:'ring',cat:'Loaders',name:'Progress ring',note:'A ring fills with the number counting up.',
html:`<div class="pr"><svg viewBox="0 0 44 44"><circle r="18" cx="22" cy="22"/><circle class="v" r="18" cx="22" cy="22"/></svg><b>0%</b></div>`,
css:`.pr{position:relative;width:96px;height:96px}.pr svg{width:100%;height:100%;transform:rotate(-90deg)}
.pr circle{fill:none;stroke:#8883;stroke-width:4}.pr .v{stroke:#1d2bd8;stroke-linecap:round;stroke-dasharray:113;stroke-dashoffset:113}
.pr b{position:absolute;inset:0;display:grid;place-items:center;font:700 18px system-ui}`,
js:`const v=root.querySelector('.v'),b=root.querySelector('b');let p=0;(function t(){if(!root.isConnected)return;p=p>=100?0:p+1;v.style.strokeDashoffset=113-113*p/100;b.textContent=p+'%';setTimeout(t,p===100?900:25)})()`},
{id:'bar',cat:'Loaders',name:'Indeterminate bar',note:'For waits you cannot measure.',
html:`<div class="ib"><i></i></div>`,
css:`.ib{width:240px;height:6px;border-radius:3px;background:#8883;overflow:hidden}.ib i{display:block;width:40%;height:100%;border-radius:3px;background:#1d2bd8;animation:ib 1.2s infinite cubic-bezier(.6,0,.4,1)}
@keyframes ib{from{transform:translateX(-100%)}to{transform:translateX(250%)}}`},

// ---------- Cards ----------
{id:'tilt',cat:'Cards',name:'3D tilt',note:'The card tilts toward the cursor with a moving glare.',
html:`<div class="tl"><b>Pro plan</b><span>$12 / month</span></div>`,
css:`.tl{width:200px;height:120px;padding:18px;border-radius:18px;background:linear-gradient(135deg,#1d2bd8,#5ee7ff);color:#fff;font:15px system-ui;display:flex;flex-direction:column;justify-content:space-between;transition:transform .2s;transform-style:preserve-3d;position:relative;overflow:hidden}
.tl b{font-size:20px}.tl::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at var(--x,50%) var(--y,50%),#fff6,transparent 50%);opacity:0;transition:opacity .2s}
.tl:hover::after{opacity:1}`,
js:`const c=root.querySelector('.tl');c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform='perspective(600px) rotateY('+(x-.5)*18+'deg) rotateX('+(.5-y)*18+'deg)';c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%')});c.addEventListener('pointerleave',()=>c.style.transform='')`},
{id:'lift',cat:'Cards',name:'Lift and reveal',note:'The card rises and a hidden action slides up.',
html:`<div class="lr"><b>Sunset trip</b><p>3 days · 2 people</p><button>Book now</button></div>`,
css:`.lr{width:200px;padding:18px;border-radius:16px;background:#fff;color:#111;font:14px system-ui;box-shadow:0 2px 8px #0002;overflow:hidden;transition:transform .3s,box-shadow .3s}
.lr b{font-size:17px}.lr p{margin:6px 0 0;color:#666}.lr button{margin-top:0;max-height:0;opacity:0;width:100%;padding:0;border:0;border-radius:10px;background:#1d2bd8;color:#fff;font:600 14px system-ui;transition:all .3s}
.lr:hover{transform:translateY(-6px);box-shadow:0 16px 30px #0003}.lr:hover button{margin-top:12px;max-height:44px;padding:10px;opacity:1}`},
{id:'flip',cat:'Cards',name:'Flip card',note:'Click to turn the card over.',
html:`<div class="fc"><div><div class="f">Question?</div><div class="b">Answer!</div></div></div>`,
css:`.fc{width:200px;height:120px;perspective:800px;cursor:pointer}.fc>div{position:relative;width:100%;height:100%;transition:transform .6s cubic-bezier(.3,1.2,.5,1);transform-style:preserve-3d}
.fc.on>div{transform:rotateY(180deg)}.fc .f,.fc .b{position:absolute;inset:0;display:grid;place-items:center;border-radius:16px;font:700 18px system-ui;backface-visibility:hidden}
.fc .f{background:#1d2bd8;color:#fff}.fc .b{background:#ff5a36;color:#fff;transform:rotateY(180deg)}`,
js:`const c=root.querySelector('.fc');c.onclick=()=>c.classList.toggle('on')`},

// ---------- Inputs ----------
{id:'float',cat:'Inputs',name:'Floating label',note:'The label moves up instead of disappearing.',
html:`<label class="fl"><input placeholder=" "><span>Email address</span></label>`,
css:`.fl{position:relative;display:block;width:240px}.fl input{width:100%;padding:20px 14px 8px;border:2px solid #8886;border-radius:12px;background:transparent;color:inherit;font:16px system-ui;outline:0;transition:border-color .2s}
.fl span{position:absolute;left:16px;top:15px;color:#888;font:16px system-ui;pointer-events:none;transform-origin:left;transition:transform .2s,color .2s}
.fl input:focus{border-color:#1d2bd8}.fl input:focus+span,.fl input:not(:placeholder-shown)+span{transform:translateY(-10px) scale(.75);color:#1d2bd8}`},
{id:'shake',cat:'Inputs',name:'Error shake',note:'A quick head-shake when the answer is wrong. Type anything, press Enter.',
html:`<form class="er"><input placeholder="Password" type="password" aria-label="Password"><small>Wrong password, try again</small></form>`,
css:`.er input{width:220px;padding:12px 14px;border:2px solid #8886;border-radius:12px;background:transparent;color:inherit;font:16px system-ui;outline:0}
.er small{display:block;height:18px;margin-top:6px;color:#e0362c;font:13px system-ui;opacity:0;transition:opacity .2s}
.er.bad input{border-color:#e0362c;animation:shk .4s}.er.bad small{opacity:1}
@keyframes shk{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}`,
js:`const f=root.querySelector('.er');f.onsubmit=e=>{e.preventDefault();f.classList.remove('bad');void f.offsetWidth;f.classList.add('bad')}`},
{id:'otp',cat:'Inputs',name:'Code boxes',note:'Each digit pops in and jumps to the next box.',
html:`<div class="otp"><input maxlength="1" inputmode="numeric" aria-label="Digit 1"><input maxlength="1" inputmode="numeric" aria-label="Digit 2"><input maxlength="1" inputmode="numeric" aria-label="Digit 3"><input maxlength="1" inputmode="numeric" aria-label="Digit 4"></div>`,
css:`.otp{display:flex;gap:10px}.otp input{width:46px;height:54px;border:2px solid #8886;border-radius:12px;background:transparent;color:inherit;text-align:center;font:700 22px system-ui;outline:0;transition:border-color .2s,transform .2s}
.otp input:focus{border-color:#1d2bd8}.otp input.f{animation:pop .25s cubic-bezier(.3,1.8,.5,1);border-color:#1d2bd8}
@keyframes pop{50%{transform:scale(1.15)}}`,
js:`const ins=[...root.querySelectorAll('.otp input')];ins.forEach((el,i)=>{el.oninput=()=>{el.classList.toggle('f',!!el.value);if(el.value&&ins[i+1])ins[i+1].focus()};el.onkeydown=e=>{if(e.key==='Backspace'&&!el.value&&ins[i-1])ins[i-1].focus()}})`},

// ---------- Feedback ----------
{id:'toast',cat:'Feedback',name:'Toast',note:'Slides in, waits, slides away.',
html:`<button class="ts-b">Save</button><div class="ts">✓ Changes saved</div>`,
css:`.ts-b{padding:10px 20px;border:0;border-radius:10px;background:#1d2bd8;color:#fff;font:600 14px system-ui;cursor:pointer}
.ts{position:absolute;left:50%;bottom:14px;padding:10px 16px;border-radius:10px;background:#111;color:#fff;font:14px system-ui;white-space:nowrap;transform:translate(-50%,140%);opacity:0;transition:transform .4s cubic-bezier(.3,1.4,.5,1),opacity .3s}
.ts.on{transform:translate(-50%,0);opacity:1}`,
js:`const t=root.querySelector('.ts');root.querySelector('.ts-b').onclick=()=>{t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1800)}`},
{id:'heart',cat:'Feedback',name:'Like burst',note:'The heart pops and throws a ring of sparks.',
html:`<button class="hb" aria-label="Like">♥</button>`,
css:`.hb{position:relative;width:64px;height:64px;border:0;border-radius:50%;background:none;color:#8888;font-size:34px;cursor:pointer;transition:color .2s}
.hb.on{color:#ff3b5c;animation:hb .45s cubic-bezier(.3,1.8,.5,1)}
.hb::after{content:"";position:absolute;inset:6px;border-radius:50%;border:3px solid #ff3b5c;opacity:0}
.hb.on::after{animation:ring .5s ease-out}
@keyframes hb{30%{transform:scale(.7)}60%{transform:scale(1.25)}}@keyframes ring{from{transform:scale(.4);opacity:1}to{transform:scale(1.4);opacity:0}}`,
js:`const h=root.querySelector('.hb');h.onclick=()=>h.classList.toggle('on')`},
{id:'copied',cat:'Feedback',name:'Copy confirm',note:'The icon swaps to a tick for a moment.',
html:`<button class="cc"><span class="a">Copy link</span><span class="b">Copied ✓</span></button>`,
css:`.cc{position:relative;display:grid;padding:10px 18px;border:1px solid #8886;border-radius:10px;background:transparent;color:inherit;font:600 14px system-ui;cursor:pointer;overflow:hidden}
.cc span{grid-area:1/1;transition:transform .3s,opacity .3s}.cc .b{transform:translateY(120%);opacity:0;color:#12a150}
.cc.on .a{transform:translateY(-120%);opacity:0}.cc.on .b{transform:none;opacity:1}`,
js:`const c=root.querySelector('.cc');c.onclick=()=>{c.classList.add('on');setTimeout(()=>c.classList.remove('on'),1500)}`},
{id:'badge',cat:'Feedback',name:'Badge bump',note:'The count jumps when something new arrives.',
html:`<button class="bd">Inbox <b>3</b></button>`,
css:`.bd{position:relative;padding:12px 22px;border:1px solid #8886;border-radius:12px;background:transparent;color:inherit;font:600 15px system-ui;cursor:pointer}
.bd b{position:absolute;top:-9px;right:-9px;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:#ff3b5c;color:#fff;font:700 13px/24px system-ui}
.bd b.go{animation:bump .4s cubic-bezier(.3,1.8,.5,1)}@keyframes bump{40%{transform:scale(1.45) translateY(-3px)}}`,
js:`const b=root.querySelector('.bd b');root.querySelector('.bd').onclick=()=>{b.textContent=+b.textContent+1;b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}`},

// ---------- Navigation ----------
{id:'tabline',cat:'Navigation',name:'Sliding tab line',note:'The underline travels to the tab you pick.',
html:`<nav class="tb"><button class="on">Overview</button><button>Reviews</button><button>Pricing</button><i></i></nav>`,
css:`.tb{position:relative;display:flex;gap:6px;border-bottom:1px solid #8884}.tb button{padding:10px 12px;border:0;background:none;color:inherit;opacity:.6;font:600 14px system-ui;cursor:pointer;transition:opacity .2s}
.tb button.on{opacity:1}.tb i{position:absolute;bottom:-1px;height:3px;border-radius:2px;background:#1d2bd8;transition:left .35s cubic-bezier(.3,1.3,.5,1),width .35s}`,
js:`const n=root.querySelector('.tb'),l=n.querySelector('i'),bs=[...n.querySelectorAll('button')];const go=b=>{bs.forEach(x=>x.classList.toggle('on',x===b));l.style.left=b.offsetLeft+'px';l.style.width=b.offsetWidth+'px'};bs.forEach(b=>b.onclick=()=>go(b));requestAnimationFrame(()=>go(bs[0]))`},
{id:'burger',cat:'Navigation',name:'Menu to close',note:'Three lines fold into an X.',
html:`<button class="hm" aria-label="Menu"><i></i><i></i><i></i></button>`,
css:`.hm{width:52px;height:52px;border:0;border-radius:12px;background:#8882;cursor:pointer;display:grid;place-content:center;gap:6px}
.hm i{display:block;width:24px;height:2.5px;border-radius:2px;background:currentColor;transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .2s}
.hm.on i:nth-child(1){transform:translateY(8.5px) rotate(45deg)}.hm.on i:nth-child(2){opacity:0;transform:scaleX(0)}.hm.on i:nth-child(3){transform:translateY(-8.5px) rotate(-45deg)}`,
js:`const h=root.querySelector('.hm');h.onclick=()=>h.classList.toggle('on')`},
{id:'bubble',cat:'Navigation',name:'Bottom bar bubble',note:'App-style tab bar where the active icon lifts in a bubble.',
html:`<nav class="bb"><button class="on">⌂<span>Home</span></button><button>⌕<span>Search</span></button><button>♡<span>Saved</span></button><button>☺<span>Me</span></button></nav>`,
css:`.bb{display:flex;gap:4px;padding:8px;border-radius:20px;background:#111;color:#fff}
.bb button{display:flex;align-items:center;gap:0;padding:10px 14px;border:0;border-radius:14px;background:none;color:#fff9;font:20px system-ui;cursor:pointer;transition:background .3s,color .3s,gap .3s}
.bb span{max-width:0;overflow:hidden;font:600 13px system-ui;white-space:nowrap;transition:max-width .35s}
.bb button.on{background:#1d2bd8;color:#fff;gap:8px}.bb button.on span{max-width:70px}`,
js:`const bs=[...root.querySelectorAll('.bb button')];bs.forEach(b=>b.onclick=()=>bs.forEach(x=>x.classList.toggle('on',x===b)))`},

// ---------- Text ----------
{id:'counter',cat:'Text',name:'Rolling number',note:'Digits roll up to the new value.',
html:`<div class="rn"><b>0</b><small>users this month</small><button>Replay</button></div>`,
css:`.rn{text-align:center;font:14px system-ui}.rn b{display:block;font:800 40px system-ui;font-variant-numeric:tabular-nums}.rn small{opacity:.7}
.rn button{display:block;margin:10px auto 0;padding:6px 12px;border:1px solid #8886;border-radius:8px;background:none;color:inherit;font:13px system-ui;cursor:pointer}`,
js:`const b=root.querySelector('b');const run=()=>{const to=48210,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);b.textContent=Math.round(to*e).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)})(t0)};root.querySelector('button').onclick=run;run()`},
{id:'stagger',cat:'Text',name:'Word stagger',note:'Words rise in one after another.',
html:`<p class="ws">Ship small things, often, and watch what people do.</p>`,
css:`.ws{max-width:260px;margin:0;font:700 20px/1.3 system-ui;cursor:pointer}.ws span{display:inline-block;opacity:0;transform:translateY(12px);animation:ws .5s forwards cubic-bezier(.2,.8,.2,1)}
@keyframes ws{to{opacity:1;transform:none}}`,
js:`const p=root.querySelector('.ws'),txt=p.textContent;const run=()=>{p.innerHTML=txt.split(' ').map((w,i)=>'<span style="animation-delay:'+i*.07+'s">'+w+'</span>').join(' ')};p.onclick=run;run()`},
{id:'gradtext',cat:'Text',name:'Moving gradient text',note:'A slow colour drift through the letters.',
html:`<h3 class="gt">Make it move</h3>`,
css:`.gt{margin:0;font:800 34px system-ui;background:linear-gradient(90deg,#1d2bd8,#5ee7ff,#ff5a36,#1d2bd8);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:gt 6s linear infinite}
@keyframes gt{to{background-position:300% 0}}`}
];
