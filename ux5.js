// UX laws, part 5
window.EFFECTS.splice(window.EFFECTS.filter(e=>['Trending','App motion','UX laws'].includes(e.cat)).length,0,

UXL('decoy',"Decoy effect",'A nearby third option changes how the others look. Before: small or large, hard to judge. After: a medium shows the large is only 50 cents more.',
`<div class="u41"><div class="u41-l"><div class="u41-r"><b>Small</b><span>$3</span></div><div class="u41-r"><b>Large</b><span>$7</span></div><i class="u41-k"></i></div><p class="u41-m"><span class="u41-m1">Small or large?</span><span class="u41-m2">Still unsure...</span></p></div>`,
`<div class="u41"><div class="u41-l"><div class="u41-r"><b>Small</b><span>$3</span></div><div class="u41-r"><b>Medium</b><span>$6.50</span></div><div class="u41-r"><b>Large</b><small>+50&cent;</small><span>$7</span></div><i class="u41-k"></i></div><p class="u41-m"><span class="u41-m1">Comparing...</span><span class="u41-m2">Large is clear value</span></p></div>`,
`.u41{width:100%;max-width:150px;font-size:10px}
.u41-l{position:relative;display:flex;flex-direction:column;gap:4px}
.u41-r{display:flex;align-items:center;gap:4px;height:22px;padding:0 7px;border-radius:7px;background:#1b1e3a}
.u41-r b{font-weight:600;flex:1}
.u41-r span{font-weight:700}
.u41-r small{font-size:8px;color:#5fe0a8;background:#22c08a22;padding:1px 4px;border-radius:99px}
.u41-k{position:absolute;left:0;right:0;top:0;height:22px;border:2px solid #ff8a6a;border-radius:7px;box-sizing:border-box;animation:u41xa 5s ease-in-out infinite}
.uxv-a .u41-k{border-color:#22c08a;animation-name:u41xb}
@keyframes u41xa{0%,8%{transform:translateY(0)}20%,28%{transform:translateY(26px)}40%,48%{transform:translateY(0)}60%,68%{transform:translateY(26px)}80%,100%{transform:translateY(0)}}
@keyframes u41xb{0%,8%{transform:translateY(0);opacity:0}24%{transform:translateY(52px);opacity:1}32%{transform:translateY(52px) scale(1.05)}40%,100%{transform:translateY(52px);opacity:1}}
.u41-m{position:relative;height:13px;margin:8px 0 0;text-align:center;font-size:9.5px}
.u41-m span{position:absolute;inset:0;white-space:nowrap}
.u41-m1{color:#9a9db8;animation:u41xc 5s infinite}
.u41-m2{opacity:0;animation:u41xd 5s infinite}
.uxv-b .u41-m2{color:#ff8a6a}.uxv-a .u41-m2{color:#5fe0a8}
@keyframes u41xc{0%,30%{opacity:1}36%,100%{opacity:0}}
@keyframes u41xd{0%,32%{opacity:0}40%,100%{opacity:1}}`,
''),

UXL('framing',"Framing effect",'The same fact feels different by how it is put. Before: a bare yearly total. After: the monthly cost people compare with, and the yearly total right below it.',
`<div class="u42"><div class="u42-c"><b>Pro plan</b><p class="u42-p">$96<small> / year</small></p><i class="u42-n">Charged once a year</i></div><p class="u42-q">That sounds like a lot</p></div>`,
`<div class="u42"><div class="u42-c"><b>Pro plan</b><p class="u42-p">$8<small> / month</small></p><i class="u42-n">Billed $96 yearly</i></div><p class="u42-q">Easy to compare</p></div>`,
`.u42{width:100%;max-width:140px;display:flex;flex-direction:column;align-items:center;gap:8px}
.u42-c{width:100%;box-sizing:border-box;background:#f4f5fb;color:#14152a;border-radius:10px;padding:8px 10px;animation:u42xa 5s ease-out infinite}
.u42-c b{font-size:8.5px;color:#5a5d78;text-transform:uppercase;letter-spacing:.05em}
.u42-p{margin:2px 0 0;font:800 20px/1.1 system-ui;white-space:nowrap}
.u42-p small{font:600 10px system-ui;color:#5a5d78}
.u42-n{display:block;font-style:normal;font-size:9px;color:#4a4d63;margin-top:2px}
.u42-q{margin:0;padding:3px 8px;border-radius:99px;font-size:9.5px;white-space:nowrap;opacity:0;animation:u42xb 5s infinite}
.uxv-b .u42-q{background:#ff5a3624;color:#ff8a6a}.uxv-a .u42-q{background:#22c08a24;color:#5fe0a8}
.uxv-a .u42-p{color:#3b4bff}
@keyframes u42xa{0%{opacity:0;transform:scale(.92)}10%,90%{opacity:1;transform:none}100%{opacity:0;transform:none}}
@keyframes u42xb{0%,30%{opacity:0;transform:translateY(4px)}38%,86%{opacity:1;transform:none}94%,100%{opacity:0}}`,
''),

UXL('socialproof',"Social proof",'People look at what others did when unsure. Before: no signal, the shopper drifts away. After: a real rating and review count, so they add it with confidence.',
`<div class="u43"><div class="u43-c"><div class="u43-i"></div><div class="u43-t"><b>Desk lamp</b><span>$24</span><em>No reviews shown</em></div></div><div class="u43-b"><span class="u43-b1">Add to cart</span></div><svg class="u43-k" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg></div>`,
`<div class="u43"><div class="u43-c"><div class="u43-i"></div><div class="u43-t"><b>Desk lamp</b><span>$24</span><em><i class="u43-s"></i> 4.6 &middot; 1,204 reviews</em></div></div><div class="u43-b"><span class="u43-b1">Add to cart</span><span class="u43-b2">Added &#10003;</span></div><svg class="u43-k" viewBox="0 0 16 20"><path d="M1 1l13 9-6 1.5 3.5 7-2.5 1-3.5-7L1 17z" fill="#fff" stroke="#000"/></svg></div>`,
`.u43{position:relative;width:100%;max-width:150px;height:92px}
.u43-c{display:flex;gap:7px;align-items:center;background:#f4f5fb;color:#14152a;border-radius:10px;padding:7px}
.u43-i{flex:none;width:34px;height:40px;border-radius:7px;background:radial-gradient(circle at 50% 30%,#ffd27a 0 7px,transparent 8px),linear-gradient(#3b4bff,#3b4bff) 50% 70%/3px 18px no-repeat,linear-gradient(#14152a,#14152a) 50% 92%/16px 4px no-repeat,#e4e6f2}
.u43-t{min-width:0;display:flex;flex-direction:column;font-size:10px;line-height:1.25}
.u43-t span{font-weight:800}
.u43-t em{font-style:normal;font-size:8.5px;line-height:1.2;color:#6a6d88}
.u43-s{display:inline-block;position:relative;width:8px;height:8px;vertical-align:-1px;background:#c9ccdb;clip-path:polygon(50% 0,63% 35%,100% 38%,71% 61%,80% 100%,50% 78%,20% 100%,29% 61%,0 38%,37% 35%)}
.uxv-a .u43-s{background:#e8a019;animation:u43xs 5s infinite}
.uxv-a .u43-t em{color:#14152a;font-weight:600}
.u43-b{position:relative;margin-top:7px;height:22px;border-radius:8px;background:#3b4bff;color:#fff;font:700 10px/22px system-ui;text-align:center;overflow:hidden}
.u43-b span{position:absolute;inset:0}
.uxv-a .u43-b{animation:u43xb 5s infinite}
.uxv-a .u43-b1{animation:u43xo 5s infinite}
.u43-b2{opacity:0;animation:u43xi 5s infinite}
.u43-k{position:absolute;z-index:2;width:11px;height:14px;left:90%;top:100%;filter:drop-shadow(0 1px 2px #000a);animation:u43xa 5s ease-in-out infinite}
.uxv-a .u43-k{animation-name:u43xc}
@keyframes u43xs{0%,10%{transform:scale(1)}18%{transform:scale(1.6)}26%,100%{transform:scale(1)}}
@keyframes u43xa{0%{left:90%;top:100%;opacity:1}30%,52%{left:30%;top:76%}62%{left:62%;top:42%}72%{left:40%;top:50%}92%{left:94%;top:100%;opacity:1}100%{left:94%;top:100%;opacity:0}}
@keyframes u43xc{0%,10%{left:90%;top:100%}32%{left:22%;top:76%;transform:none}38%{left:22%;top:76%;transform:scale(.8)}44%,88%{left:22%;top:76%;transform:none}100%{left:90%;top:100%}}
@keyframes u43xb{0%,38%{background:#3b4bff}42%,92%{background:#22c08a}100%{background:#3b4bff}}
@keyframes u43xo{0%,38%{opacity:1}42%,92%{opacity:0}100%{opacity:1}}
@keyframes u43xi{0%,38%{opacity:0}42%,92%{opacity:1}100%{opacity:0}}`,
''),

UXL('laborillusion',"Labor illusion",'Showing the work makes a wait feel worth it. Before: a bare spinner for 3.5 s. After: the same wait shows the real steps being done.',
`<div class="u44"><div class="u44-s"><div class="u44-w"><i class="u44-sp"></i><span>Searching...</span></div><div class="u44-r"><b>12 flights found</b><i></i><i></i></div></div><p class="u44-n">Wait: 3.5 s</p></div>`,
`<div class="u44"><div class="u44-s"><div class="u44-w u44-st"><p><i class="u44-ck"></i>Checking 120 airlines</p><p><i class="u44-ck"></i>Comparing 2,300 fares</p><p><i class="u44-ck"></i>Sorting by price</p></div><div class="u44-r"><b>12 flights found</b><i></i><i></i></div></div><p class="u44-n">Wait: 3.5 s</p></div>`,
`.u44{width:100%;max-width:150px}
.u44-s{position:relative;height:80px;background:#f4f5fb;color:#14152a;border-radius:10px;overflow:hidden}
.u44-w,.u44-r{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;font-size:9.5px}
.u44-w{animation:u44xo 5s infinite}
.u44-r{opacity:0;animation:u44xi 5s infinite;align-items:stretch;padding:0 9px}
.u44-r b{font-size:10px}
.u44-r i{height:16px;border-radius:5px;background:#e2e5f3;display:block;position:relative}
.u44-r i::before{content:"";position:absolute;left:5px;top:5px;width:45%;height:6px;border-radius:3px;background:#7d88ff}
.u44-sp{width:16px;height:16px;border-radius:50%;border:2.5px solid #d5d8e8;border-top-color:#3b4bff;animation:u44xs .8s linear infinite}
.u44-st{align-items:stretch;padding:0 8px;gap:5px}
.u44-st p{margin:0;display:flex;align-items:center;gap:5px;font-size:9px;white-space:nowrap;opacity:.35;animation:u44xp1 5s infinite}
.u44-st p:nth-child(2){animation-name:u44xp2}.u44-st p:nth-child(3){animation-name:u44xp3}
.u44-ck{flex:none;width:9px;height:9px;border-radius:50%;border:1.5px solid #9a9db8;box-sizing:border-box;position:relative}
.u44-st p .u44-ck{animation:u44xc1 5s infinite}.u44-st p:nth-child(2) .u44-ck{animation-name:u44xc2}.u44-st p:nth-child(3) .u44-ck{animation-name:u44xc3}
.u44-n{margin:6px 0 0;text-align:center;font-size:9px;color:#9a9db8}
@keyframes u44xs{to{transform:rotate(360deg)}}
@keyframes u44xo{0%,66%{opacity:1}72%,100%{opacity:0}}
@keyframes u44xi{0%,68%{opacity:0;transform:translateY(5px)}74%,96%{opacity:1;transform:none}100%{opacity:0}}
@keyframes u44xp1{0%{opacity:.35}4%,100%{opacity:1}}
@keyframes u44xp2{0%,16%{opacity:.35}20%,100%{opacity:1}}
@keyframes u44xp3{0%,32%{opacity:.35}36%,100%{opacity:1}}
@keyframes u44xc1{0%,14%{background:transparent;border-color:#9a9db8}17%,100%{background:#22c08a;border-color:#22c08a}}
@keyframes u44xc2{0%,30%{background:transparent;border-color:#9a9db8}33%,100%{background:#22c08a;border-color:#22c08a}}
@keyframes u44xc3{0%,47%{background:transparent;border-color:#9a9db8}50%,100%{background:#22c08a;border-color:#22c08a}}`,
''),

UXL('perceivedperf',"Perceived performance",'How fast it feels matters as much as how fast it is. Before: blank screen, then everything pops in. After: the layout shows at once and fills in, same 3 s.',
`<div class="u45"><div class="u45-s"><i class="u45-sp"></i><div class="u45-c"><i class="u45-im"></i><i class="u45-av"></i><i class="u45-l1"></i><i class="u45-l2"></i></div></div><p class="u45-n">Blank, then all at once</p></div>`,
`<div class="u45"><div class="u45-s u45-sk"><div class="u45-g"><i class="u45-im"></i><i class="u45-av"></i><i class="u45-l1"></i><i class="u45-l2"></i></div><div class="u45-c"><i class="u45-im"></i><i class="u45-av"></i><i class="u45-l1"></i><i class="u45-l2"></i></div></div><p class="u45-n">Shape first, then content</p></div>`,
`.u45{width:100%;max-width:140px}
.u45-s{position:relative;height:90px;background:#f4f5fb;border-radius:10px;overflow:hidden}
.u45-sp{position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;border:2.5px solid #d5d8e8;border-top-color:#3b4bff;box-sizing:border-box;animation:u45xs .8s linear infinite,u45xo 5s infinite}
.u45-c,.u45-g{position:absolute;inset:0}
.u45-s i{position:absolute;display:block;border-radius:5px}
.u45-im{left:8px;right:8px;top:8px;height:40px}
.u45-av{left:8px;top:56px;width:20px;height:20px;border-radius:50%!important}
.u45-l1{left:34px;right:20px;top:58px;height:7px}
.u45-l2{left:34px;right:40px;top:70px;height:6px}
.u45-c .u45-im{background:linear-gradient(135deg,#7d88ff,#3b4bff 60%,#22c08a)}
.u45-c .u45-av{background:#ff5a36}
.u45-c .u45-l1{background:#14152a}
.u45-c .u45-l2{background:#9a9db8}
.u45-c i{opacity:0;animation:u45xp 5s infinite}
.u45-g i{background:linear-gradient(90deg,#e3e5f1 0,#eef0f8 50%,#e3e5f1 100%) 0 0/200% 100%;animation:u45xg 1.2s linear infinite}
.u45-sk .u45-c .u45-im{animation-name:u45xq1}.u45-sk .u45-c .u45-av{animation-name:u45xq2}.u45-sk .u45-c .u45-l1{animation-name:u45xq3}.u45-sk .u45-c .u45-l2{animation-name:u45xq4}
.u45-n{margin:6px 0 0;text-align:center;font-size:9px;color:#9a9db8;white-space:nowrap}
.uxv-a .u45-n{color:#5fe0a8}
@keyframes u45xs{to{transform:rotate(360deg)}}
@keyframes u45xo{0%,30%{opacity:1}31%,96%{opacity:0}100%{opacity:1}}
@keyframes u45xp{0%,30%{opacity:0}32%,92%{opacity:1}97%,100%{opacity:0}}
@keyframes u45xq1{0%,10%{opacity:0}15%,92%{opacity:1}97%,100%{opacity:0}}
@keyframes u45xq2{0%,17%{opacity:0}22%,92%{opacity:1}97%,100%{opacity:0}}
@keyframes u45xq3{0%,23%{opacity:0}28%,92%{opacity:1}97%,100%{opacity:0}}
@keyframes u45xq4{0%,27%{opacity:0}32%,92%{opacity:1}97%,100%{opacity:0}}
@keyframes u45xg{to{background-position:-200% 0}}`,
''),

UXL('thumbzone',"Thumb zone",'On a phone, the thumb easily reaches the lower middle of the screen. Before: the main button sits top-left, out of reach. After: it sits at the bottom, inside the easy zone.',
`<div class="u46"><div class="u46-p"><i class="u46-z"></i><b class="u46-b">Pay</b><i class="u46-t"></i></div><p class="u46-n">Stretch to reach</p></div>`,
`<div class="u46"><div class="u46-p"><i class="u46-z"></i><b class="u46-b">Pay</b><i class="u46-t"></i></div><p class="u46-n">Easy reach</p></div>`,
`.u46{display:flex;flex-direction:column;align-items:center}
.u46-p{position:relative;width:62px;height:94px;border:2px solid #3a3f6b;border-radius:12px;background:#f4f5fb;overflow:hidden}
.u46-z{position:absolute;inset:0;background:radial-gradient(circle at 100% 100%,#22c08a38 0 62px,transparent 63px)}
.u46-b{position:absolute;display:grid;place-items:center;color:#fff;background:#3b4bff;font:700 8px system-ui;border-radius:5px;left:5px;top:6px;width:24px;height:12px}
.uxv-a .u46-b{left:6px;right:6px;top:auto;bottom:7px;width:auto;height:16px;border-radius:6px;font-size:9px}
.u46-t{position:absolute;left:36px;top:60px;width:18px;height:18px;border-radius:50%;background:#ffcfa8cc;border:1.5px solid #e59a6e;box-sizing:border-box;animation:u46xa 5s ease-in-out infinite}
.uxv-a .u46-t{animation-name:u46xb}
.uxv-b .u46-b{animation:u46xp 5s infinite}
.uxv-a .u46-b{animation:u46xq 5s infinite}
.u46-n{margin:5px 0 0;font-size:9px;white-space:nowrap}
.uxv-b .u46-n{color:#ff8a6a}.uxv-a .u46-n{color:#5fe0a8}
@keyframes u46xa{0%,10%{transform:none}50%{transform:translate(-25px,-51px) scale(1.1)}56%{transform:translate(-25px,-51px) scale(.95)}62%{transform:translate(-25px,-51px) scale(1.1)}90%,100%{transform:none}}
@keyframes u46xb{0%,10%{transform:none}24%{transform:translate(-12px,12px)}28%{transform:translate(-12px,12px) scale(.85)}34%{transform:translate(-12px,12px)}55%,100%{transform:none}}
@keyframes u46xp{0%,54%{filter:none}57%{filter:brightness(1.4)}62%,100%{filter:none}}
@keyframes u46xq{0%,26%{filter:none}29%{filter:brightness(1.4)}34%,100%{filter:none}}`,
''),

UXL('hierarchy',"Visual hierarchy",'Size, weight and colour tell the eye where to look first. Before: everything looks the same, the eye wanders. After: title, price, then the button, in that order.',
`<div class="u47"><div class="u47-c"><b>Trail shoes</b><span>$89</span><em>Light, grippy, waterproof</em><u>Add to cart</u></div><i class="u47-e"></i></div>`,
`<div class="u47"><div class="u47-c"><b>Trail shoes</b><span>$89</span><em>Light, grippy, waterproof</em><u>Add to cart</u></div><i class="u47-e"></i></div>`,
`.u47{position:relative;width:100%;max-width:140px}
.u47-c{display:flex;flex-direction:column;gap:3px;background:#f4f5fb;color:#5a5d78;border-radius:10px;padding:9px 10px;font-size:10px;line-height:1.2}
.u47-c b,.u47-c span,.u47-c em,.u47-c u{font:400 10px/1.25 system-ui;text-decoration:none;font-style:normal}
.uxv-a .u47-c b{font:800 13px/1.2 system-ui;color:#14152a}
.uxv-a .u47-c span{font:800 13px/1.2 system-ui;color:#3b4bff}
.uxv-a .u47-c em{font-size:9px;color:#6a6d88}
.uxv-a .u47-c u{margin-top:4px;background:#3b4bff;color:#fff;font-weight:700;text-align:center;padding:4px 0;border-radius:7px}
.u47-e{position:absolute;left:0;top:0;width:16px;height:16px;margin:-8px;border-radius:50%;background:#ff5a3614;border:2px solid #ff8a6a;box-sizing:border-box;animation:u47xa 5s ease-in-out infinite}
.uxv-a .u47-e{background:#22c08a14;border-color:#22c08a;animation-name:u47xb}
@keyframes u47xa{0%{left:70%;top:60%}14%{left:20%;top:80%}28%{left:80%;top:22%}42%{left:35%;top:45%}56%{left:75%;top:82%}70%{left:25%;top:18%}85%{left:60%;top:50%}100%{left:70%;top:60%}}
@keyframes u47xb{0%,12%{left:12%;top:18%}22%,38%{left:12%;top:38%}50%,58%{left:50%;top:82%}63%{left:50%;top:82%;transform:scale(1.5)}68%,92%{left:50%;top:82%;transform:none}100%{left:12%;top:18%}}`,
''),

UXL('contrast',"Colour contrast",'Text needs enough contrast to read (WCAG AA: 4.5:1). Before: pale grey text at 1.7:1 fades in glare. After: dark text at 7.6:1 stays readable.',
`<div class="u48"><div class="u48-s"><b>Opening hours</b><span>Mon-Fri 9:00-18:00</span><u>Book</u><i class="u48-g"></i></div><p class="u48-n">Text 1.7:1, fails</p></div>`,
`<div class="u48"><div class="u48-s"><b>Opening hours</b><span>Mon-Fri 9:00-18:00</span><u>Book</u><i class="u48-g"></i></div><p class="u48-n">Text 7.6:1, passes AA</p></div>`,
`.u48{width:100%;max-width:140px}
.u48-s{position:relative;display:flex;flex-direction:column;gap:3px;background:#f4f5fb;color:#b9bccb;border-radius:10px;padding:9px 10px;overflow:hidden}
.u48-s b{font:700 11px system-ui}
.u48-s span{font-size:9.5px;white-space:nowrap}
.u48-s u{align-self:flex-start;margin-top:4px;text-decoration:none;background:#8fdcbc;color:#fff;font:700 9.5px system-ui;padding:3px 12px;border-radius:6px}
.uxv-a .u48-s b{color:#14152a}.uxv-a .u48-s span{color:#4a4d63}.uxv-a .u48-s u{background:#1f7a58}
.u48-g{position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,#ffffffb0 50%,transparent 70%) no-repeat;background-size:250% 100%;animation:u48xg 5s ease-in-out infinite}
.u48-n{margin:6px 0 0;text-align:center;font-size:9px;font-weight:700;white-space:nowrap;animation:u48xn 5s infinite}
.uxv-b .u48-n{color:#ff8a6a}.uxv-a .u48-n{color:#5fe0a8}
@keyframes u48xg{0%,20%{background-position:150% 0}60%,100%{background-position:-60% 0}}
@keyframes u48xn{0%,38%{transform:none}44%{transform:scale(1.12)}50%,100%{transform:none}}`,
''),

UXL('picturesuperiority',"Picture superiority effect",'Pictures are remembered better than words alone. Before: a word list, half forgotten later. After: each item has an icon, and all of them come back.',
`<div class="u49"><div class="u49-g"><p><span>Wi-Fi</span></p><p class="u49-f"><span>Battery</span><i class="u49-q">?</i></p><p><span>Camera</span></p><p class="u49-f"><span>Lock</span><i class="u49-q">?</i></p><i class="u49-l">Later...</i></div><p class="u49-n"><span class="u49-n1">Look at the list</span><span class="u49-n2">Recalled 2 of 4</span></p></div>`,
`<div class="u49"><div class="u49-g"><p><span><svg viewBox="0 0 24 24"><path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/></svg>Wi-Fi</span></p><p><span><svg viewBox="0 0 24 24"><rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/></svg>Battery</span></p><p><span><svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>Camera</span></p><p><span><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Lock</span></p><i class="u49-l">Later...</i></div><p class="u49-n"><span class="u49-n1">Look at the list</span><span class="u49-n2">Recalled 4 of 4</span></p></div>`,
`.u49{width:100%;max-width:140px}
.u49-g{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:5px}
.u49-g p{position:relative;margin:0;height:34px;border-radius:8px;background:#1b1e3a;display:grid;place-items:center;overflow:hidden}
.u49-g p span{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:9.5px;font-weight:600}
.u49-g svg{width:14px;height:14px;fill:none;stroke:#7d88ff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.u49-f span{animation:u49xf 5s infinite}
.u49-q{position:absolute;inset:0;display:grid;place-items:center;font:700 14px system-ui;font-style:normal;color:#ff8a6a;opacity:0;animation:u49xq 5s infinite}
.u49-l{position:absolute;inset:-2px;display:grid;place-items:center;border-radius:9px;background:#0d0f1c;color:#9a9db8;font-style:normal;font-size:10px;opacity:0;animation:u49xl 5s infinite}
.u49-n{position:relative;height:13px;margin:7px 0 0;font-size:9.5px;text-align:center}
.u49-n span{position:absolute;inset:0;white-space:nowrap}
.u49-n1{color:#9a9db8;animation:u49xa 5s infinite}
.u49-n2{opacity:0;font-weight:700;animation:u49xb 5s infinite}
.uxv-b .u49-n2{color:#ff8a6a}.uxv-a .u49-n2{color:#5fe0a8}
@keyframes u49xl{0%,34%{opacity:0}40%,52%{opacity:1}58%,100%{opacity:0}}
@keyframes u49xf{0%,40%{opacity:1}46%,96%{opacity:0}100%{opacity:1}}
@keyframes u49xq{0%,52%{opacity:0}60%,94%{opacity:1}100%{opacity:0}}
@keyframes u49xa{0%,34%{opacity:1}38%,96%{opacity:0}100%{opacity:1}}
@keyframes u49xb{0%,54%{opacity:0}60%,94%{opacity:1}100%{opacity:0}}`,
''),

UXL('reciprocity',"Reciprocity",'People like to give back after they get something. Before: a sign-up wall first, so they leave. After: the plan is given free first, then a light offer to save it.',
`<div class="u50"><div class="u50-s"><div class="u50-w"><i class="u50-x">&times;</i><b>Sign up to see your plan</b><i class="u50-in">email</i><u>Sign up</u></div><div class="u50-o">Left the app</div></div></div>`,
`<div class="u50"><div class="u50-s"><div class="u50-v"><b>Your budget plan</b><p><i>Rent</i><s style="--u50w:80%"></s></p><p><i>Food</i><s style="--u50w:55%"></s></p><p><i>Save</i><s style="--u50w:35%"></s></p></div><div class="u50-sh"><span>Keep it?</span><u><em class="u50-u1">Save free</em><em class="u50-u2">Saved &#10003;</em></u></div></div></div>`,
`.u50{width:100%;max-width:140px}
.u50-s{position:relative;height:104px;background:#f4f5fb;color:#14152a;border-radius:10px;overflow:hidden;font-size:9.5px}
.u50-w{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:0 10px}
.u50-w b{font:700 10px/1.2 system-ui;padding-right:10px}
.u50-in{font-style:normal;height:16px;line-height:16px;padding:0 6px;border:1px solid #c9ccdb;border-radius:5px;color:#6a6d88;font-size:9px;background:#fff}
.u50-s u{text-decoration:none;display:block;text-align:center;background:#3b4bff;color:#fff;font:700 9.5px/18px system-ui;border-radius:6px;position:relative;height:18px;overflow:hidden}
.u50-x{position:absolute;top:5px;right:6px;width:14px;height:14px;border-radius:50%;font:700 11px/14px system-ui;font-style:normal;text-align:center;color:#6a6d88;animation:u50xx 5s infinite}
.u50-o{position:absolute;inset:0;display:grid;place-items:center;background:#0d0f1cee;color:#ff8a6a;font-weight:700;opacity:0;animation:u50xo 5s infinite}
.u50-v{position:absolute;inset:0;padding:8px 10px;display:flex;flex-direction:column;gap:5px}
.u50-v b{font:700 10px system-ui}
.u50-v p{margin:0;display:flex;align-items:center;gap:5px}
.u50-v p i{font-style:normal;width:24px;font-size:8.5px;color:#4a4d63}
.u50-v s{height:6px;border-radius:3px;background:#3b4bff;width:0;animation:u50xb 5s ease-out infinite}
.u50-v p:nth-of-type(2) s{background:#22c08a;animation-delay:.15s}.u50-v p:nth-of-type(3) s{background:#ff5a36;animation-delay:.3s}
.u50-sh{position:absolute;left:0;right:0;bottom:0;padding:6px 8px 7px;background:#fff;box-shadow:0 -3px 10px #14152a22;border-radius:10px 10px 0 0;display:flex;align-items:center;gap:6px;transform:translateY(130%);animation:u50xs 5s ease-out infinite}
.u50-sh span{flex:1;font-size:8.5px;font-weight:600;white-space:nowrap}
.u50-sh u{flex:none;width:58px;animation:u50xc 5s infinite}
.u50-sh em{position:absolute;inset:0;font-style:normal}
.u50-u1{animation:u50x1 5s infinite}.u50-u2{opacity:0;animation:u50x2 5s infinite}
@keyframes u50xx{0%,36%{background:transparent;transform:none}40%{background:#ff5a3640;transform:scale(1.3)}46%,100%{background:transparent;transform:none}}
@keyframes u50xo{0%,44%{opacity:0}52%,92%{opacity:1}100%{opacity:0}}
@keyframes u50xb{0%{width:0}20%,94%{width:var(--u50w)}100%{width:0}}
@keyframes u50xs{0%,40%{transform:translateY(130%)}50%,92%{transform:none}100%{transform:translateY(130%)}}
@keyframes u50xc{0%,66%{background:#3b4bff;transform:none}70%{transform:scale(.9)}74%,92%{background:#22c08a;transform:none}100%{background:#3b4bff}}
@keyframes u50x1{0%,70%{opacity:1}74%,96%{opacity:0}100%{opacity:1}}
@keyframes u50x2{0%,70%{opacity:0}74%,94%{opacity:1}100%{opacity:0}}`,
'')
);
