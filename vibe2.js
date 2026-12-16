// Vibe-code fixes, part 2
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws','Vibe-code fixes'].includes(e.cat)).length,0,

VCF('layoutshift',"Layout shift when images load",'An image loads with no space kept for it, so the content jumps down and the tap lands on the wrong thing. Fix: set width and height or aspect-ratio on images to reserve the space.',
`<div class="v11"><div class="v11-pg"><b class="v11-h"></b><div class="v11-im"></div><i class="v11-ad">Ad: Install now</i><s class="v11-tx"></s><s class="v11-tx v11-s"></s><i class="v11-btn">Read article</i><u class="v11-dot"></u><em class="v11-res"></em></div></div>`,
`<div class="v11 v11-fx"><div class="v11-pg"><b class="v11-h"></b><div class="v11-im"></div><i class="v11-ad">Ad: Install now</i><s class="v11-tx"></s><s class="v11-tx v11-s"></s><i class="v11-btn">Read article</i><u class="v11-dot"></u><em class="v11-res"></em></div></div>`,
`.v11{width:100%;height:114px}
.v11-pg{position:relative;height:100%;background:#f4f5fb;border-radius:8px;padding:5px;box-sizing:border-box;overflow:hidden;display:flex;flex-direction:column;gap:4px;color:#14152a}
.v11-h{display:block;flex:none;height:6px;width:55%;border-radius:3px;background:#14152a}
.v11-im{position:relative;flex:none;height:0;border-radius:5px;overflow:hidden;background:#dfe1ee}
.v11-fx .v11-im{height:32px}
.v11-im::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 78% 30%,#ffd166 0 5px,transparent 6px),linear-gradient(160deg,#7d88ff,#3b4bff 60%,#22c08a);opacity:0}
.v11-im.v11-on{height:32px}.v11-im.v11-on::after{opacity:1}
.v11-fx .v11-im::after{transition:opacity .45s}
.v11-btn,.v11-ad{flex:none;height:18px;border-radius:5px;font:700 9px/18px system-ui;font-style:normal;text-align:center;box-sizing:border-box;transition:box-shadow .15s}
.v11-btn{background:#3b4bff;color:#fff}
.v11-ad{background:#ffe3db;color:#c2391a;border:1px dashed #ff5a36;line-height:16px}
.v11-tx{display:block;flex:none;height:3px;border-radius:2px;background:#c9ccdd;text-decoration:none}.v11-s{width:70%}
.v11-hit{box-shadow:0 0 0 2px #14152a}
.v11-dot{position:absolute;left:50%;top:0;width:14px;height:14px;margin-left:-9px;border-radius:50%;border:2px solid #14152a;background:#14152a33;opacity:0;transition:opacity .2s,transform .15s}
.v11-res{position:absolute;top:3px;right:4px;font:700 8px/1.4 system-ui;font-style:normal;padding:0 5px;border-radius:99px;color:#fff;opacity:0;transition:opacity .2s}
.uxv-b .v11-res{background:#ff5a36}.uxv-a .v11-res{background:#22c08a}`,
`const run=(sel,fixed)=>{const pg=root.querySelector(sel+' .v11-pg'),im=pg.querySelector('.v11-im'),b=pg.querySelector('.v11-btn'),ad=pg.querySelector('.v11-ad'),dot=pg.querySelector('.v11-dot'),res=pg.querySelector('.v11-res');
const go=()=>{if(!root.isConnected)return;im.classList.remove('v11-on');b.classList.remove('v11-hit');ad.classList.remove('v11-hit');res.style.opacity=0;dot.style.opacity=0;
const y=b.offsetTop+b.offsetHeight/2;dot.style.top=(y-9)+'px';
setTimeout(()=>{dot.style.opacity=1},500);
setTimeout(()=>{im.classList.add('v11-on')},1350);
setTimeout(()=>{dot.style.transform='scale(.7)';const onBtn=y>=b.offsetTop&&y<=b.offsetTop+b.offsetHeight;(onBtn?b:ad).classList.add('v11-hit');res.textContent=onBtn?'Tapped Read':'Tapped the ad';res.style.opacity=1},1550);
setTimeout(()=>{dot.style.transform=''},1750);
setTimeout(go,4400)};go()};
run('.uxv-b',0);run('.uxv-a',1)`),

VCF('mobileoverflow',"Sideways scroll on mobile",'One element wider than the screen, often width:100vw or a fixed px width, lets the whole page slide sideways. Fix: max-width:100%, avoid 100vw, add overflow-wrap:anywhere to long text.',
`<div class="v12"><div class="v12-ph"><div class="v12-pg"><div class="v12-nv"><b></b></div><div class="v12-bn">Summer sale, up to 40% off</div><s class="v12-l"></s><s class="v12-l v12-s"></s><div class="v12-u">example.com/blog/how-to-build-a-fast-site</div><i class="v12-bt"></i></div><u class="v12-sb"></u><u class="v12-f"></u></div><small class="v12-c">page 412px &gt; screen 375px</small></div>`,
`<div class="v12"><div class="v12-ph"><div class="v12-pg"><div class="v12-nv"><b></b></div><div class="v12-bn">Summer sale, up to 40% off</div><s class="v12-l"></s><s class="v12-l v12-s"></s><div class="v12-u">example.com/blog/how-to-build-a-fast-site</div><i class="v12-bt"></i></div><u class="v12-f"></u></div><small class="v12-c">fits 375px, no sideways</small></div>`,
`.v12{width:100%;height:114px;display:flex;flex-direction:column;align-items:center;gap:4px}
.v12-ph{position:relative;width:62%;max-width:92px;height:96px;border:2px solid #3a3e66;border-radius:12px;overflow:hidden;background:#f4f5fb;box-sizing:border-box}
.v12-pg{width:100%;color:#14152a}
.uxv-b .v12-pg{animation:v12xw 3.8s ease-in-out infinite}
.uxv-a .v12-pg{animation:v12xa 3.8s ease-in-out infinite}
@keyframes v12xw{0%,28%{transform:none}45%,62%{transform:translateX(-30%)}76%{transform:translateX(4%)}86%,100%{transform:none}}
@keyframes v12xa{0%,30%{transform:none}40%{transform:translateX(-2px)}48%,100%{transform:none}}
.v12-nv{height:10px;background:#14152a;display:flex;align-items:center;padding:0 4px}
.v12-nv b{display:block;width:14px;height:3px;border-radius:2px;background:#7d88ff}
.v12-bn{margin:4px;padding:3px 5px;border-radius:4px;background:linear-gradient(90deg,#3b4bff,#7d88ff);color:#fff;font:700 7px/1.2 system-ui;box-sizing:border-box}
.uxv-b .v12-bn{width:150%;white-space:nowrap}
.uxv-a .v12-bn{max-width:100%}
.v12-l{display:block;height:3px;margin:3px 4px;border-radius:2px;background:#c9ccdd}.v12-s{width:60%}
.v12-u{margin:3px 4px;font:6.5px/1.3 ui-monospace,monospace;color:#3b4bff}
.uxv-b .v12-u{white-space:nowrap}
.uxv-a .v12-u{overflow-wrap:anywhere}
.v12-bt{display:block;margin:4px;height:10px;border-radius:3px;background:#ff5a36}
.v12-sb{position:absolute;left:8px;bottom:2px;width:50%;height:2px;border-radius:2px;background:#14152a77;opacity:0;animation:v12xs 3.8s ease-in-out infinite}
@keyframes v12xs{0%,30%{opacity:0;transform:none}45%,62%{opacity:1;transform:translateX(70%)}80%{opacity:1;transform:none}90%,100%{opacity:0}}
.v12-f{position:absolute;top:52px;left:0;width:12px;height:12px;border-radius:50%;background:#14152a40;border:1.5px solid #14152a;opacity:0;animation:v12xf 3.8s ease-in-out infinite}
@keyframes v12xf{0%,22%{opacity:0;transform:translateX(56px)}28%{opacity:1;transform:translateX(56px)}45%{opacity:1;transform:translateX(16px)}52%,100%{opacity:0;transform:translateX(16px)}}
.v12-c{font:700 9px system-ui;white-space:nowrap}
.uxv-b .v12-c{color:#ff8a6a}.uxv-a .v12-c{color:#5fe0a8}`,
``),

VCF('vh100',"100vh on phones",'On phones 100vh counts the area behind the browser bars, so the bottom of a full-height hero, and its button, hides under the toolbar. Fix: use height:100dvh or 100svh.',
`<div class="v13"><div class="v13-ph"><div class="v13-ad"><b></b></div><div class="v13-hr"><s></s><s class="v13-s"></s><i class="v13-bt">Get started</i></div><div class="v13-tb"><b></b><b></b><b></b></div></div><small class="v13-c">height: 100vh</small></div>`,
`<div class="v13"><div class="v13-ph"><div class="v13-ad"><b></b></div><div class="v13-hr"><s></s><s class="v13-s"></s><i class="v13-bt">Get started</i></div><div class="v13-tb"><b></b><b></b><b></b></div></div><small class="v13-c">height: 100dvh</small></div>`,
`.v13{width:100%;height:114px;display:flex;flex-direction:column;align-items:center;gap:4px}
.v13-ph{position:relative;width:62%;max-width:92px;height:98px;border:2px solid #3a3e66;border-radius:12px;overflow:hidden;background:#f4f5fb;box-sizing:border-box}
.v13-ad{height:10px;overflow:hidden;background:#e3e5f0;display:flex;align-items:center;justify-content:center;animation:v13xa 5s ease-in-out infinite}
.v13-ad b{display:block;width:60%;height:5px;border-radius:3px;background:#fff}
@keyframes v13xa{0%,38%{height:10px}50%,82%{height:0}94%,100%{height:10px}}
.v13-hr{position:relative;height:94px;background:linear-gradient(170deg,#3b4bff,#1b1e3a);padding:8px 6px;box-sizing:border-box}
.uxv-a .v13-hr{animation:v13xh 5s ease-in-out infinite}
@keyframes v13xh{0%,38%{height:70px}50%,82%{height:94px}94%,100%{height:70px}}
.v13-hr s{display:block;height:5px;width:80%;margin-bottom:4px;border-radius:3px;background:#eef0fb}.v13-hr .v13-s{width:55%;background:#9a9db8}
.v13-bt{position:absolute;left:6px;right:6px;bottom:6px;height:13px;border-radius:4px;background:#ff5a36;color:#fff;font:700 7.5px/13px system-ui;font-style:normal;text-align:center}
.v13-tb{position:absolute;left:0;right:0;bottom:0;height:14px;background:#e3e5f0ee;display:flex;align-items:center;justify-content:space-around;animation:v13xt 5s ease-in-out infinite}
.v13-tb b{display:block;width:8px;height:4px;border-radius:2px;background:#9a9db8}
@keyframes v13xt{0%,38%{transform:none}50%,82%{transform:translateY(100%)}94%,100%{transform:none}}
.v13-c{font:700 9px ui-monospace,monospace;white-space:nowrap}
.uxv-b .v13-c{color:#ff8a6a}.uxv-a .v13-c{color:#5fe0a8}`,
``),

VCF('textclip',"Fixed heights that clip text",'A box with a fixed height cuts off its content when the text grows, such as a longer translation. Fix: use min-height instead of height and let the content size the box.',
`<div class="v14"><div class="v14-cd"><div class="v14-in"><b class="v14-lg">EN</b><p class="v14-t"></p><i class="v14-bt">Buy</i></div></div><small class="v14-c">height: 62px</small></div>`,
`<div class="v14"><div class="v14-cd"><div class="v14-in"><b class="v14-lg">EN</b><p class="v14-t"></p><i class="v14-bt">Buy</i></div></div><small class="v14-c">min-height: 62px</small></div>`,
`.v14{width:100%;height:116px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.v14-cd{height:62px;background:#1b1e3a;border-radius:9px;overflow:hidden;box-sizing:border-box;border:1px solid #ffffff14;transition:height .35s ease,border-color .2s}
.uxv-b .v14-cd.v14-cut{border:1px dashed #ff5a36}
.v14-in{padding:6px 7px;display:flex;flex-direction:column;align-items:flex-start;gap:4px}
.v14-lg{font:700 8px/1 system-ui;padding:2px 4px;border-radius:4px;background:#3b4bff55;color:#eef0fb}
.v14-t{margin:0;font:600 10px/1.3 system-ui;color:#eef0fb}
.v14-bt{font:700 9px/15px system-ui;font-style:normal;padding:0 12px;border-radius:5px;background:#3b4bff;color:#fff}
.v14-c{font:700 9px ui-monospace,monospace;text-align:center}
.uxv-b .v14-c{color:#ff8a6a}.uxv-a .v14-c{color:#5fe0a8}`,
`const L=[['EN','Save 20% today'],['DE','Sparen Sie heute 20 % bei Ihrer ersten Bestellung im Shop'],['VI','Giảm 20% cho đơn hàng đầu tiên của bạn ngay hôm nay']];let i=0;
const set=(sel,fixed)=>{const cd=root.querySelector(sel+' .v14-cd'),inn=cd.querySelector('.v14-in');cd.querySelector('.v14-lg').textContent=L[i][0];cd.querySelector('.v14-t').textContent=L[i][1];
if(fixed){cd.style.height=Math.max(62,inn.offsetHeight+2)+'px'}else{cd.classList.toggle('v14-cut',inn.offsetHeight+2>cd.clientHeight+2)}};
const go=()=>{if(!root.isConnected)return;set('.uxv-b',0);set('.uxv-a',1);i=(i+1)%L.length;setTimeout(go,1900)};go()`),

VCF('longwords',"Long names break the layout",'A long name or email cannot shrink inside a flex row, so it pushes the buttons out. Fix: min-width:0 on the text, then overflow-wrap:anywhere or ellipsis with the full text in a title.',
`<div class="v15"><div class="v15-cd"><div class="v15-r"><b class="v15-av">A</b><span class="v15-n">Ann Lee</span><i class="v15-bt">Invite</i></div><div class="v15-r"><b class="v15-av v15-o">M</b><span class="v15-n v15-x">Max Ober</span><i class="v15-bt">Invite</i></div></div><small class="v15-tip"></small><small class="v15-c">min-width: auto</small></div>`,
`<div class="v15"><div class="v15-cd"><div class="v15-r"><b class="v15-av">A</b><span class="v15-n">Ann Lee</span><i class="v15-bt">Invite</i></div><div class="v15-r"><b class="v15-av v15-o">M</b><span class="v15-n v15-x">Max Ober</span><i class="v15-bt">Invite</i></div></div><small class="v15-tip"></small><small class="v15-c">min-width:0 + ellipsis</small></div>`,
`.v15{position:relative;width:100%;height:112px;display:flex;flex-direction:column;justify-content:center;gap:5px}
.v15-cd{background:#f4f5fb;border-radius:8px;padding:5px;display:flex;flex-direction:column;gap:4px;overflow:hidden;color:#14152a}
.v15-r{display:flex;align-items:center;gap:5px;height:20px}
.v15-av{flex:none;width:16px;height:16px;border-radius:50%;background:#7d88ff;color:#fff;font:700 8px/16px system-ui;text-align:center}.v15-av.v15-o{background:#ff5a36}
.v15-n{font:600 9px system-ui;white-space:nowrap;flex:1}
.uxv-b .v15-n{flex:none}
.uxv-a .v15-n{min-width:0;overflow:hidden;text-overflow:ellipsis}
.v15-bt{flex:none;margin-left:auto;font:700 8px/16px system-ui;font-style:normal;padding:0 7px;border-radius:5px;background:#3b4bff;color:#fff}
.v15-tip{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:3px 5px;border-radius:5px;background:#14152a;border:1px solid #ffffff22;color:#eef0fb;font:8.5px/1.3 system-ui;overflow-wrap:anywhere;opacity:0;transform:translateY(-3px);transition:opacity .2s,transform .2s;pointer-events:none}
.v15-tip.v15-on{opacity:1;transform:none}
.v15-tip.v15-on+.v15-c{opacity:0}
.v15-c{transition:opacity .2s}
.uxv-b .v15-tip{display:none}
.v15-c{font:700 9px ui-monospace,monospace;text-align:center}
.uxv-b .v15-c{color:#ff8a6a}.uxv-a .v15-c{color:#5fe0a8}`,
`const S='Max Ober',LONG='maximilian.oberhauser-schmidt@company.example';const xs=[].slice.call(root.querySelectorAll('.v15-x')),tip=root.querySelector('.uxv-a .v15-tip');let long=0;
const go=()=>{if(!root.isConnected)return;long=!long;xs.forEach(x=>{x.textContent=long?LONG:S;x.title=long?LONG:''});tip.textContent=LONG;tip.classList.remove('v15-on');
if(long)setTimeout(()=>{if(long)tip.classList.add('v15-on')},800);setTimeout(go,long?3000:1600)};go()`),

VCF('stretchedimg',"Stretched images",'An image forced into a box with a different shape gets squashed or stretched. Fix: object-fit:cover plus an aspect-ratio on the box.',
`<div class="v16"><div class="v16-fr"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><rect width="100" height="100" fill="#7d88ff"/><circle cx="80" cy="20" r="9" fill="#ffd166"/><path d="M0 80Q30 60 55 78T100 70V100H0z" fill="#22c08a"/><circle cx="50" cy="55" r="22" fill="#f2c6a0"/><circle cx="42" cy="51" r="2.6" fill="#14152a"/><circle cx="58" cy="51" r="2.6" fill="#14152a"/><path d="M42 63q8 6 16 0" stroke="#14152a" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg></div><small class="v16-c">width + height forced</small></div>`,
`<div class="v16"><div class="v16-fr"><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><rect width="100" height="100" fill="#7d88ff"/><circle cx="80" cy="20" r="9" fill="#ffd166"/><path d="M0 80Q30 60 55 78T100 70V100H0z" fill="#22c08a"/><circle cx="50" cy="55" r="22" fill="#f2c6a0"/><circle cx="42" cy="51" r="2.6" fill="#14152a"/><circle cx="58" cy="51" r="2.6" fill="#14152a"/><path d="M42 63q8 6 16 0" stroke="#14152a" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg></div><small class="v16-c">object-fit: cover</small></div>`,
`.v16{width:100%;height:112px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.v16-fr{height:78px;width:40%;border-radius:8px;overflow:hidden;border:1px solid #ffffff22;animation:v16xw 4.4s ease-in-out infinite}
.v16-fr svg{display:block;width:100%;height:100%}
@keyframes v16xw{0%,12%{width:36%}45%,62%{width:100%}95%,100%{width:36%}}
.v16-c{font:700 9px ui-monospace,monospace;white-space:nowrap}
.uxv-b .v16-c{color:#ff8a6a}.uxv-a .v16-c{color:#5fe0a8}`,
``),

VCF('stickyanchor',"Sticky header hides the heading",'A jump link scrolls the heading to the very top, right under the sticky header. Fix: scroll-margin-top on headings, equal to the header height.',
`<div class="v17"><div class="v17-vp"><div class="v17-ct"><s></s><s class="v17-s"></s><b class="v17-sec">Features</b><s></s><s class="v17-s"></s><i class="v17-im"></i><s></s><b class="v17-sec v17-tg">Pricing</b><p class="v17-pr">$9 / month</p><s></s><s class="v17-s"></s><s></s></div><div class="v17-hd"><b>Home</b><b class="v17-lk">Pricing</b></div><u class="v17-dot"></u><em class="v17-res">Heading hidden</em></div></div>`,
`<div class="v17 v17-fx"><div class="v17-vp"><div class="v17-ct"><s></s><s class="v17-s"></s><b class="v17-sec">Features</b><s></s><s class="v17-s"></s><i class="v17-im"></i><s></s><b class="v17-sec v17-tg">Pricing</b><p class="v17-pr">$9 / month</p><s></s><s class="v17-s"></s><s></s></div><div class="v17-hd"><b>Home</b><b class="v17-lk">Pricing</b></div><u class="v17-dot"></u><em class="v17-res">Heading in view</em></div></div>`,
`.v17{width:100%;height:114px}
.v17-vp{position:relative;height:100%;background:#f4f5fb;border-radius:8px;overflow:hidden;color:#14152a}
.v17-ct{position:absolute;left:0;right:0;top:0;padding:22px 6px 40px;display:flex;flex-direction:column;gap:4px;transition:transform .8s cubic-bezier(.4,0,.2,1)}
.v17-ct s{display:block;height:4px;border-radius:2px;background:#c9ccdd}.v17-ct .v17-s{width:65%}
.v17-sec{font:800 10px/14px system-ui}
.v17-tg{color:#3b4bff;border-radius:3px;transition:background .3s}.v17-tg.v17-on{background:#3b4bff22}
.v17-im{display:block;height:24px;border-radius:5px;background:linear-gradient(135deg,#7d88ff,#ff5a36)}
.v17-pr{margin:0;font:700 9px system-ui}
.v17-hd{position:absolute;left:0;right:0;top:0;height:18px;background:#14152a;display:flex;align-items:center;gap:8px;padding:0 6px;z-index:2;font:600 8px system-ui;color:#9a9db8}
.v17-hd .v17-lk{color:#7d88ff;text-decoration:underline}
.v17-dot{position:absolute;top:2px;left:0;z-index:3;width:12px;height:12px;border-radius:50%;border:1.5px solid #fff;background:#ffffff44;opacity:0;transition:opacity .2s,transform .15s}
.v17-res{position:absolute;left:50%;bottom:5px;z-index:3;transform:translateX(-50%);font:700 8px/1.5 system-ui;font-style:normal;white-space:nowrap;padding:0 6px;border-radius:99px;color:#fff;opacity:0;transition:opacity .25s}
.uxv-b .v17-res{background:#ff5a36}.uxv-a .v17-res{background:#22c08a}`,
`const run=sel=>{const w=root.querySelector(sel+' .v17'),vp=w.querySelector('.v17-vp'),ct=w.querySelector('.v17-ct'),tg=w.querySelector('.v17-tg'),lk=w.querySelector('.v17-lk'),dot=w.querySelector('.v17-dot'),res=w.querySelector('.v17-res'),fx=w.classList.contains('v17-fx');
const go=()=>{if(!root.isConnected)return;ct.style.transform='';res.style.opacity=0;tg.classList.remove('v17-on');dot.style.left=(lk.offsetLeft+lk.offsetWidth/2-6)+'px';
setTimeout(()=>{dot.style.opacity=1},400);
setTimeout(()=>{dot.style.transform='scale(.7)'},800);
setTimeout(()=>{dot.style.transform='';dot.style.opacity=0;ct.style.transform='translateY('+(-(tg.offsetTop-(fx?22:0)))+'px)';tg.classList.add('v17-on')},950);
setTimeout(()=>{res.style.opacity=1},1800);
setTimeout(()=>{res.style.opacity=0;ct.style.transform=''},4200);
setTimeout(go,5200)};go()};
run('.uxv-b');run('.uxv-a')`),

VCF('zindex',"Dropdown hidden under the next card",'A dropdown inside a card with overflow:hidden or its own stacking context gets cut off or covered by the next card. Fix: render it in the top layer with popover or a portal.',
`<div class="v18"><div class="v18-cd v18-c1"><b>Project A</b><i class="v18-mb">&#8943;</i><div class="v18-m"><span>Edit</span><span>Share</span><span class="v18-d">Delete</span></div></div><div class="v18-cd v18-c2"><b>Project B</b></div><u class="v18-dot"></u><small class="v18-c">clipped by overflow:hidden</small></div>`,
`<div class="v18 v18-fx"><div class="v18-cd v18-c1"><b>Project A</b><i class="v18-mb">&#8943;</i></div><div class="v18-cd v18-c2"><b>Project B</b></div><div class="v18-m"><span>Edit</span><span>Share</span><span class="v18-d">Delete</span></div><u class="v18-dot"></u><small class="v18-c">popover in top layer</small></div>`,
`.v18{position:relative;width:100%;height:110px;display:flex;flex-direction:column;justify-content:center;gap:6px}
.v18-cd{position:relative;height:36px;border-radius:8px;background:#1b1e3a;border:1px solid #ffffff1a;padding:0 8px;display:flex;align-items:center;box-sizing:border-box;font:700 10px system-ui;color:#eef0fb}
.v18-c1{overflow:hidden}
.v18-c2{z-index:1;background:#23274a}
.v18-mb{position:absolute;right:6px;top:8px;width:20px;height:18px;border-radius:5px;background:#ffffff14;color:#eef0fb;font:700 12px/16px system-ui;font-style:normal;text-align:center}
.v18-m{position:absolute;right:6px;top:28px;width:66px;padding:3px;border-radius:7px;background:#f4f5fb;color:#14152a;display:flex;flex-direction:column;gap:1px;opacity:0;transform:translateY(-4px) scale(.96);transform-origin:top right;transition:opacity .18s,transform .18s;box-shadow:0 6px 18px #0008}
.v18-fx .v18-m{z-index:5;top:calc(50% - 32px)}
.v18-m span{font:600 9px/14px system-ui;padding:0 5px;border-radius:4px}.v18-m span:first-child{background:#3b4bff22}
.v18-m .v18-d{color:#d13b1c}
.v18-on .v18-m{opacity:1;transform:none}
.v18-dot{position:absolute;right:9px;top:calc(50% - 40px);z-index:6;width:12px;height:12px;border-radius:50%;border:1.5px solid #fff;background:#ffffff44;opacity:0;transition:opacity .2s,transform .15s}
.v18-c{font:700 8.5px ui-monospace,monospace;text-align:center;white-space:nowrap}
.uxv-b .v18-c{color:#ff8a6a}.uxv-a .v18-c{color:#5fe0a8}`,
`const run=sel=>{const w=root.querySelector(sel+' .v18'),dot=w.querySelector('.v18-dot'),mb=w.querySelector('.v18-mb'),m=w.querySelector('.v18-m'),fx=w.classList.contains('v18-fx');
const place=()=>{const top=mb.parentNode.offsetTop+mb.offsetTop;dot.style.top=(top+3)+'px';if(fx)m.style.top=(top+mb.offsetHeight+3)+'px'};
const go=()=>{if(!root.isConnected)return;w.classList.remove('v18-on');place();
setTimeout(()=>{dot.style.opacity=1},400);
setTimeout(()=>{dot.style.transform='scale(.7)'},900);
setTimeout(()=>{dot.style.transform='';dot.style.opacity=0;w.classList.add('v18-on')},1050);
setTimeout(()=>{w.classList.remove('v18-on')},3700);
setTimeout(go,4600)};go()};
run('.uxv-b');run('.uxv-a')`),

VCF('offscreenmenu',"Menu opens off screen",'A menu near the right edge opens to the right and runs off screen. Fix: measure the space with getBoundingClientRect and flip it to the side with room.',
`<div class="v19"><div class="v19-pg"><div class="v19-tb"><b class="v19-lg"></b><i class="v19-av">R</i></div><s></s><s class="v19-s"></s><s></s><div class="v19-m"><span>Profile</span><span>Settings</span><span>Sign out</span></div><u class="v19-dot"></u><u class="v19-ed"></u></div><small class="v19-c">opens off screen</small></div>`,
`<div class="v19 v19-fx"><div class="v19-pg"><div class="v19-tb"><b class="v19-lg"></b><i class="v19-av">R</i></div><s></s><s class="v19-s"></s><s></s><div class="v19-m"><span>Profile</span><span>Settings</span><span>Sign out</span></div><u class="v19-dot"></u></div><small class="v19-c">flipped to fit</small></div>`,
`.v19{width:100%;height:112px;display:flex;flex-direction:column;gap:4px}
.v19-pg{position:relative;flex:1;background:#f4f5fb;border-radius:8px;overflow:hidden;color:#14152a;padding:0 6px}
.v19-tb{height:24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #dfe1ee;margin:0 -6px 6px;padding:0 6px}
.v19-lg{display:block;width:26px;height:5px;border-radius:3px;background:#14152a}
.v19-av{width:16px;height:16px;border-radius:50%;background:#ff5a36;color:#fff;font:700 8px/16px system-ui;font-style:normal;text-align:center}
.v19-pg s{display:block;height:4px;margin-bottom:5px;border-radius:2px;background:#c9ccdd}.v19-pg .v19-s{width:60%}
.v19-m{position:absolute;top:24px;left:0;width:76px;padding:3px;border-radius:7px;background:#fff;box-shadow:0 4px 14px #14152a40;display:flex;flex-direction:column;gap:1px;opacity:0;transform:translateY(-4px);transition:opacity .18s,transform .18s}
.v19-m span{font:600 9px/14px system-ui;padding:0 5px;white-space:nowrap;border-radius:4px}.v19-m span:first-child{background:#3b4bff1c}
.v19-on .v19-m{opacity:1;transform:none}
.v19-dot{position:absolute;top:6px;left:0;width:12px;height:12px;border-radius:50%;border:1.5px solid #14152a;background:#14152a33;opacity:0;transition:opacity .2s,transform .15s}
.v19-ed{position:absolute;top:0;bottom:0;right:0;width:3px;background:#ff5a36;opacity:0;transition:opacity .2s}
.v19-on .v19-ed{opacity:1}
.v19-c{font:700 9px system-ui;text-align:center}
.uxv-b .v19-c{color:#ff8a6a}.uxv-a .v19-c{color:#5fe0a8}`,
`const run=sel=>{const w=root.querySelector(sel+' .v19'),pg=w.querySelector('.v19-pg'),av=w.querySelector('.v19-av'),m=w.querySelector('.v19-m'),dot=w.querySelector('.v19-dot'),fx=w.classList.contains('v19-fx');
const go=()=>{if(!root.isConnected)return;w.classList.remove('v19-on');dot.style.left=(av.offsetLeft+2)+'px';
let left=av.offsetLeft;if(fx){const pr=pg.getBoundingClientRect(),ar=av.getBoundingClientRect(),mw=m.offsetWidth;if(ar.left+mw>pr.right-4)left=(ar.right-pr.left)-mw}m.style.left=left+'px';
setTimeout(()=>{dot.style.opacity=1},400);
setTimeout(()=>{dot.style.transform='scale(.7)'},900);
setTimeout(()=>{dot.style.transform='';dot.style.opacity=0;w.classList.add('v19-on')},1050);
setTimeout(()=>{w.classList.remove('v19-on')},3800);
setTimeout(go,4700)};go()};
run('.uxv-b');run('.uxv-a')`),

VCF('fontflash',"Font swap jump",'The page shows a fallback font, then the web font swaps in with other widths, so lines rewrap and content jumps. Fix: preload the font, use font-display:optional or a size-adjust matched fallback.',
`<div class="v20"><div class="v20-cd"><b class="v20-f">fallback font</b><p class="v20-t">Ship faster with fewer bugs in every single release you make.</p><i class="v20-bt">Start free</i></div><small class="v20-c"></small></div>`,
`<div class="v20 v20-fx"><div class="v20-cd"><b class="v20-f">fallback font</b><p class="v20-t"><span>Ship faster with</span><span>fewer bugs in every</span><span>single release you</span><span>make.</span></p><i class="v20-bt">Start free</i></div><small class="v20-c"></small></div>`,
`.v20{width:100%;height:114px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.v20-cd{background:#1b1e3a;border:1px solid #ffffff14;border-radius:9px;padding:6px 8px;display:flex;flex-direction:column;align-items:flex-start;gap:4px;transition:opacity .25s}
.v20-f{font:700 7.5px/1 system-ui;padding:2px 4px;border-radius:4px;background:#ffffff14;color:#9a9db8;transition:background .2s,color .2s}
.v20-web .v20-f{background:#3b4bff55;color:#eef0fb}
.v20-t{margin:0;color:#eef0fb;font-size:9px;line-height:13px;font-family:"Times New Roman",Times,serif}
.v20-web .v20-t{font-family:Verdana,Geneva,sans-serif;font-size:10px}
.v20-fx .v20-t span{display:block;white-space:nowrap}
.v20-fx .v20-t{font-family:Arial,Helvetica,sans-serif;font-size:11.2px}
.v20-fx.v20-web .v20-t{font-family:Verdana,Geneva,sans-serif;font-size:10px}
.v20-bt{font:700 9px/15px system-ui;font-style:normal;padding:0 10px;border-radius:5px;background:#3b4bff;color:#fff}
.v20-c{font:700 9px system-ui;text-align:center;height:12px;opacity:0;transition:opacity .25s}
.uxv-b .v20-c{color:#ff8a6a}.uxv-a .v20-c{color:#5fe0a8}`,
`const run=sel=>{const w=root.querySelector(sel+' .v20'),cd=w.querySelector('.v20-cd'),f=w.querySelector('.v20-f'),b=w.querySelector('.v20-bt'),c=w.querySelector('.v20-c'),fx=w.classList.contains('v20-fx');
const go=()=>{if(!root.isConnected)return;cd.style.opacity=0;c.style.opacity=0;setTimeout(()=>{w.classList.remove('v20-web');f.textContent='fallback font';c.style.opacity=0;cd.style.opacity=1;const y0=b.offsetTop,t=w.querySelector('.v20-t'),n0=Math.round(t.offsetHeight/13);
setTimeout(()=>{w.classList.add('v20-web');f.textContent='web font loaded';const dy=b.offsetTop-y0;const n1=Math.round(t.offsetHeight/13);c.textContent=dy?'Rewrapped: '+n0+' to '+n1+' lines':(fx?'Same line breaks, no jump':'Swapped');c.style.opacity=1},1300)},250);
setTimeout(go,4800)};go()};
run('.uxv-b');run('.uxv-a')`)
);
