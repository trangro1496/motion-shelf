// UX laws, shown as a comparison: Before (the law ignored) on the left, After (the law applied) on the right.
// UXL() builds one card. Every card's CSS carries the shared frame, so a copied card works on its own.
window.UXL=window.UXL||((id,name,note,before,after,css,js)=>({id,cat:'UX laws',isNew:1,name,note,
html:'<div class="uxv"><div class="uxv-b"><em>Before</em>'+before+'</div><div class="uxv-a"><em>After</em>'+after+'</div></div>',
css:`.uxv{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;height:100%;font:11px/1.3 system-ui;color:#eef0fb}
.uxv>div{position:relative;min-width:0;border-radius:12px;background:#0d0f1c;border:1px solid #ffffff14;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 8px 8px;box-sizing:border-box}
.uxv>.uxv-a{border-color:#22c08a55;box-shadow:inset 0 0 24px #22c08a14}
.uxv>div>em{position:absolute;top:6px;left:8px;z-index:3;font:700 9px system-ui;font-style:normal;letter-spacing:.05em;text-transform:uppercase;padding:2px 7px;border-radius:99px}
.uxv>.uxv-b>em{background:#ff5a3624;color:#ff8a6a}.uxv>.uxv-a>em{background:#22c08a24;color:#5fe0a8}
`+css,js}));
window.EFFECTS.splice(window.EFFECTS.filter(e=>e.cat==='Trending'||e.cat==='App motion').length,0,

UXL('fitts',"Fitts's law",'Big, close targets are faster to hit. Before: a tiny link far from the thumb. After: a large button where the thumb already is.',
`<div class="u01"><i class="u01-t s">Buy</i><svg class="u01-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><small class="u01-l"></small></div>`,
`<div class="u01"><i class="u01-t l">Buy now</i><svg class="u01-c" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg><small class="u01-l"></small></div>`,
`.u01{position:relative;align-self:stretch;flex:1}
.u01-t{position:absolute;font-style:normal;display:grid;place-items:center;color:#fff;background:#3b4bff;transition:transform .15s}
.u01-t.s{right:2px;top:2px;padding:1px 4px;border-radius:4px;font-size:8px}
.u01-t.l{left:6%;right:6%;bottom:22px;height:32px;border-radius:10px;font:700 12px system-ui}
.u01-t.hit{transform:scale(.88)}
.u01-c{position:absolute;left:0;top:0;width:12px;height:15px;z-index:2;transition-property:transform;transition-timing-function:cubic-bezier(.3,.9,.3,1);filter:drop-shadow(0 1px 2px #000a)}
.u01-l{position:absolute;right:0;bottom:0;font:700 11px system-ui}
.uxv-b .u01-l{color:#ff8a6a}.uxv-a .u01-l{color:#5fe0a8}`,
`const run=(side,ms,label)=>{const box=root.querySelector(side+' .u01'),t=box.querySelector('.u01-t'),c=box.querySelector('.u01-c'),l=box.querySelector('.u01-l');
const go=()=>{if(!root.isConnected)return;c.style.transitionDuration='0ms';c.style.transform='translate(4px,'+(box.clientHeight-20)+'px)';l.textContent='';
setTimeout(()=>{c.style.transitionDuration=ms+'ms';c.style.transform='translate('+(t.offsetLeft+t.offsetWidth/2)+'px,'+(t.offsetTop+t.offsetHeight/2)+'px)';
setTimeout(()=>{t.classList.add('hit');l.textContent=label;setTimeout(()=>t.classList.remove('hit'),160)},ms)},500);setTimeout(go,ms+2800)};go()};
run('.uxv-b',1200,'1.2 s');run('.uxv-a',400,'0.4 s')`)
);
