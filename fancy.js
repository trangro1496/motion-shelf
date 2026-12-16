// Round 4: six showpiece effects, placed near the top of Trending.
window.EFFECTS.splice(1,0,
{id:'holo',cat:'Trending',isNew:1,name:'Holographic card',note:'A foil card that tilts toward the pointer, with a rainbow sheen and glare that follow it.',
html:`<div class="ho"><div class="ho-c"><div class="ho-f"></div><div class="ho-g"></div><b>MS</b><span>Motion Shelf<br><small>Pro member · 2027</small></span></div></div>`,
css:`.ho{perspective:700px}
.ho-c{position:relative;width:200px;height:126px;border-radius:14px;background:linear-gradient(135deg,#1b1e3a,#2a2f5e);color:#fff;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .5s cubic-bezier(.2,.8,.2,1);overflow:hidden;box-shadow:0 20px 40px #0008;font:600 13px system-ui;padding:16px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between}
.ho-c.on{transition:transform .08s linear}
.ho-f{position:absolute;inset:0;background:conic-gradient(from calc(var(--px,50)*3.6deg) at calc(var(--px,50)*1%) calc(var(--py,50)*1%),#ff5a36,#ffd23f,#5ee7ff,#7d88ff,#ff5ac8,#ff5a36);mix-blend-mode:color-dodge;opacity:.45}
.ho-g{position:absolute;inset:0;background:radial-gradient(circle at calc(var(--px,50)*1%) calc(var(--py,50)*1%),#fff9,transparent 45%);mix-blend-mode:overlay}
.ho-c b{position:relative;font:800 22px system-ui;letter-spacing:-.02em}
.ho-c span{position:relative;line-height:1.3}.ho-c small{font-weight:400;opacity:.7}`,
js:`const c=root.querySelector('.ho-c');let over=false,t=0;
const set=(x,y)=>{c.style.setProperty('--px',x);c.style.setProperty('--py',y);c.style.setProperty('--rx',((50-y)*.28)+'deg');c.style.setProperty('--ry',((x-50)*.36)+'deg')};
root.onpointermove=e=>{const r=c.getBoundingClientRect();over=true;c.classList.add('on');set(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)),Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100)))};
root.onpointerleave=()=>{over=false;c.classList.remove('on')};
(function loop(){if(!root.isConnected)return;if(!over){t+=.012;set(50+38*Math.sin(t),50+30*Math.cos(t*1.3))}requestAnimationFrame(loop)})()`},

{id:'xray',cat:'Trending',isNew:1,name:'X-ray reveal',note:'A lens follows the pointer and shows the finished design under the wireframe. Press to open it wide.',
html:`<div class="xr"><div class="xr-a"><i></i><i></i><i></i><p>Wireframe</p></div><div class="xr-b"><i></i><i></i><i></i><p>Final design</p></div></div>`,
css:`.xr{position:relative;width:240px;height:150px;border-radius:14px;overflow:hidden;cursor:none;touch-action:none}
.xr-a,.xr-b{position:absolute;inset:0;padding:16px 16px 36px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:44px 1fr;gap:10px;box-sizing:border-box;border-radius:14px}
.xr-a{background:#0d0f1c;border:1px dashed #3a3e63}
.xr-a i{border:1.5px dashed #4b5080;border-radius:8px}
.xr-a i:first-child,.xr-b i:first-child{grid-column:1/3}
.xr p{position:absolute;bottom:12px;left:16px;margin:0;font:600 12px system-ui;color:#7f84b0}
.xr-b{background:linear-gradient(135deg,#3b4bff,#ff5a36);clip-path:circle(var(--r,44px) at var(--x,50%) var(--y,50%));transition:clip-path .18s ease-out}
.xr-b i{border-radius:8px;background:#ffffff38;box-shadow:inset 0 1px #fff6}
.xr-b i:first-child{background:#fff;opacity:.9}
.xr-b p{color:#fff}`,
js:`const w=root.querySelector('.xr'),b=root.querySelector('.xr-b');let over=0,t=0;
w.onpointermove=e=>{over=1;const r=w.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')};
w.onpointerleave=()=>{over=0;b.style.removeProperty('--r')};
w.onpointerdown=()=>b.style.setProperty('--r','300px');w.onpointerup=()=>b.style.removeProperty('--r');
(function loop(){if(!root.isConnected)return;if(!over){t+=.02;b.style.setProperty('--x',120+80*Math.cos(t)+'px');b.style.setProperty('--y',75+38*Math.sin(t*1.7)+'px')}requestAnimationFrame(loop)})()`},

{id:'confetti',cat:'Trending',isNew:1,name:'Confetti burst',note:'Click to fire a burst of paper confetti that flutters and falls with gravity.',
html:`<button class="cnf">Celebrate</button><canvas class="cnf-c"></canvas>`,
css:`.cnf{position:relative;z-index:1;border:0;border-radius:999px;padding:12px 24px;background:linear-gradient(135deg,#ff5a36,#ff8a3d);color:#fff;font:700 15px system-ui;cursor:pointer;box-shadow:0 8px 24px #ff5a3655;transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.cnf:active{transform:scale(.92)}
.cnf-c{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}`,
js:`const b=root.querySelector('.cnf'),cv=root.querySelector('.cnf-c'),x=cv.getContext('2d'),C=['#ff5a36','#ffd23f','#5ee7ff','#7d88ff','#22c08a','#ff5ac8'];let P=[],run=false;
function fire(){const d=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);const r=b.getBoundingClientRect(),o=cv.getBoundingClientRect(),cx=r.left-o.left+r.width/2,cy=r.top-o.top+4;
for(let i=0;i<90;i++){const a=-Math.PI/2+(Math.random()-.5)*1.7,s=4+Math.random()*6;P.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,w:4+Math.random()*5,h:6+Math.random()*6,c:C[i%C.length],l:1})}
if(!run){run=true;loop()}}
function loop(){if(!root.isConnected)return;const W=cv.clientWidth,H=cv.clientHeight;x.clearRect(0,0,W,H);P=P.filter(p=>p.l>0&&p.y<H+20);
for(const p of P){p.vy+=.18;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.l-=.006;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,Math.cos(p.r*2));x.globalAlpha=Math.min(1,p.l*2);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
if(P.length)requestAnimationFrame(loop);else run=false}
b.onclick=fire`},

{id:'swipestack',cat:'Trending',isNew:1,name:'Swipe card stack',note:'Drag the top card left or right: it tilts, shows LIKE or NOPE, and flies off as the next card steps up.',
html:`<div class="swk"><div class="swk-c"></div><div class="swk-c"></div><div class="swk-c"></div></div>`,
css:`.swk{position:relative;width:130px;height:150px;touch-action:none}
.swk-c{position:absolute;inset:0;border-radius:16px;color:#fff;font:700 15px system-ui;display:flex;align-items:flex-end;padding:12px;box-sizing:border-box;box-shadow:0 10px 24px #0007;cursor:grab;transition:transform .45s cubic-bezier(.3,1.3,.5,1),opacity .3s;user-select:none;-webkit-user-select:none}
.swk-c.drag{transition:none;cursor:grabbing}
.swk-c em{position:absolute;top:12px;font:800 12px system-ui;padding:2px 7px;border:2px solid;border-radius:6px;font-style:normal}
.swk-c .y{left:10px;color:#b6ffd2;transform:rotate(-12deg);opacity:var(--o,0)}
.swk-c .n{right:10px;color:#ffd0d0;transform:rotate(12deg);opacity:var(--n,0)}`,
js:`const w=root.querySelector('.swk'),cs=[...w.children],D=[['Kyoto','#ff5a36','#ff9a3d'],['Lisbon','#3b4bff','#5ee7ff'],['Oaxaca','#22c08a','#b7f04a'],['Reykjavik','#7d88ff','#ff5ac8'],['Hanoi','#ffb020','#ff5a36']];let k=0,idle=0,on=false,sx=0,dx=0,dir=1;
const fill=c=>{const d=D[k++%D.length];c.style.background='linear-gradient(160deg,'+d[1]+','+d[2]+')';c.innerHTML='<em class="y">LIKE</em><em class="n">NOPE</em>'+d[0]};
const lay=()=>cs.forEach((c,i)=>{c.style.zIndex=3-i;c.style.transform='translateY('+i*9+'px) scale('+(1-i*.06)+')';c.style.opacity=1});
cs.forEach(fill);lay();
const fling=s=>{const c=cs.shift();c.style.zIndex=4;c.style.transform='translateX('+s*260+'px) translateY(-20px) rotate('+s*26+'deg)';c.style.opacity=0;lay();
setTimeout(()=>{if(!root.isConnected)return;c.classList.add('drag');c.style.setProperty('--o',0);c.style.setProperty('--n',0);fill(c);c.style.zIndex=0;c.style.transform='translateY(18px) scale(.88)';c.offsetWidth;c.classList.remove('drag');cs.push(c);lay()},380)};
w.onpointerdown=e=>{if(e.target.closest('.swk-c')!==cs[0])return;on=true;idle=0;sx=e.clientX;dx=0;cs[0].classList.add('drag');w.setPointerCapture(e.pointerId)};
w.onpointermove=e=>{if(!on)return;dx=e.clientX-sx;const c=cs[0];c.style.transform='translateX('+dx+'px) rotate('+dx/10+'deg)';c.style.setProperty('--o',Math.max(0,dx/70));c.style.setProperty('--n',Math.max(0,-dx/70))};
w.onpointerup=w.onpointercancel=()=>{if(!on)return;on=false;const c=cs[0];c.classList.remove('drag');if(Math.abs(dx)>60)fling(Math.sign(dx));else{c.style.setProperty('--o',0);c.style.setProperty('--n',0);lay()}};
(function auto(){if(!root.isConnected)return;if(++idle>2&&!on){cs[0].style.setProperty(dir>0?'--o':'--n',1);const s=dir;setTimeout(()=>fling(s),250);dir=-dir}setTimeout(auto,1800)})()`},

{id:'voicewave',cat:'Trending',isNew:1,name:'Voice orb',note:'A glowing orb with a ring of bars that dances while the AI speaks and calms down while it listens.',
html:`<div class="vw"><canvas></canvas><button class="vw-b">Tap to talk</button></div>`,
css:`.vw{display:flex;flex-direction:column;align-items:center;gap:4px}
.vw canvas{width:132px;height:132px}
.vw-b{border:0;background:#ffffff14;color:#cfd3ff;border-radius:999px;padding:5px 12px;font:600 12px system-ui;cursor:pointer;transition:background .2s}
.vw-b:hover{background:#ffffff22}`,
js:`const cv=root.querySelector('canvas'),b=root.querySelector('.vw-b'),x=cv.getContext('2d'),d=devicePixelRatio||1,S=170;cv.width=cv.height=S*d;x.scale(d,d);let amp=.1,tgt=.1,t=0,man=false,ph=0;
const lab=s=>{if(b.textContent!==s)b.textContent=s};
b.onclick=()=>{man=true;tgt=tgt>.5?.1:1;lab(tgt>.5?'Speaking…':'Tap to talk')};
(function loop(){if(!root.isConnected)return;t+=.016;
if(!man){ph+=.016;const on=(ph%5)<3;tgt=on?1:.1;lab(on?'Speaking…':'Listening…')}
amp+=(tgt-amp)*.06;x.clearRect(0,0,S,S);const c=S/2,R=34+amp*4;
const g=x.createRadialGradient(c,c,4,c,c,R+6);g.addColorStop(0,'#fff');g.addColorStop(.35,'#7d88ff');g.addColorStop(1,'#3b4bff');x.fillStyle=g;x.beginPath();x.arc(c,c,R+Math.sin(t*3)*2*amp,0,7);x.fill();
const n=56;x.lineCap='round';x.lineWidth=3;
for(let i=0;i<n;i++){const a=i/n*Math.PI*2+t*.3,v=(Math.sin(i*.7+t*6)+Math.sin(i*1.9-t*4.3)+Math.sin(i*.31+t*2.1))/3,L=4+amp*(14+v*14),r0=R+8;
x.strokeStyle='hsl('+(230+((i/n*360+t*60)%100))+' 95% 70%)';x.globalAlpha=.55+.45*amp;x.beginPath();x.moveTo(c+Math.cos(a)*r0,c+Math.sin(a)*r0);x.lineTo(c+Math.cos(a)*(r0+L),c+Math.sin(a)*(r0+L));x.stroke()}
x.globalAlpha=1;requestAnimationFrame(loop)})()`},

{id:'particletext',cat:'Trending',isNew:1,name:'Particle text',note:'A word made of dots that scatter away from the pointer and spring back. Click to blow it apart.',
html:`<canvas class="pt"></canvas>`,
css:`.pt{width:100%;height:100%;cursor:crosshair;touch-action:none}`,
js:`const cv=root.querySelector('.pt'),x=cv.getContext('2d'),d=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;if(W&&H){cv.width=W*d;cv.height=H*d;x.scale(d,d);
const o=document.createElement('canvas');o.width=W;o.height=H;const ox=o.getContext('2d');ox.fillStyle='#fff';ox.font='800 '+Math.min(64,W/4.2)+'px system-ui,sans-serif';ox.textAlign='center';ox.textBaseline='middle';ox.fillText('Motion',W/2,H/2);
const px=ox.getImageData(0,0,W,H).data,P=[];for(let y=0;y<H;y+=3)for(let i=0;i<W;i+=3)if(px[(y*W+i)*4+3]>128)P.push({hx:i,hy:y,x:Math.random()*W,y:Math.random()*H,vx:0,vy:0});
let mx=0,my=0,hov=false,t=0;
cv.onpointermove=e=>{const r=cv.getBoundingClientRect();hov=true;mx=e.clientX-r.left;my=e.clientY-r.top};cv.onpointerleave=()=>hov=false;
cv.onclick=()=>P.forEach(p=>{const a=Math.random()*6.28,s=4+Math.random()*8;p.vx+=Math.cos(a)*s;p.vy+=Math.sin(a)*s});
(function loop(){if(!root.isConnected)return;if(!hov){t+=.012;mx=W/2+Math.sin(t)*W*.48;my=H/2+Math.sin(t*2.3)*22}x.clearRect(0,0,W,H);
for(const p of P){const dx=p.x-mx,dy=p.y-my,dd=dx*dx+dy*dy;if(dd<1600){const f=(1600-dd)/1600*3,l=Math.sqrt(dd)||1;p.vx+=dx/l*f;p.vy+=dy/l*f}
p.vx+=(p.hx-p.x)*.05;p.vy+=(p.hy-p.y)*.05;p.vx*=.82;p.vy*=.82;p.x+=p.vx;p.y+=p.vy;x.fillStyle=Math.abs(p.vx)+Math.abs(p.vy)>.6?'#ff7a59':'#cfd3ff';x.fillRect(p.x,p.y,2,2)}
requestAnimationFrame(loop)})()}`}
);
