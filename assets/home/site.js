/* Round 11e (Dec 14, 2026): detect missing flex gap support (Chrome before 84) and mark <html> with nofg, so the style.css fallback gives the Pause icon its 9px gap. */
(function(){try{var d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;gap:1px;position:absolute;visibility:hidden';d.appendChild(document.createElement('div'));d.appendChild(document.createElement('div'));document.documentElement.appendChild(d);var ok=d.scrollHeight===1;d.parentNode.removeChild(d);if(!ok)document.documentElement.classList.add('nofg');}catch(e){}})();
(()=>{
/* Dec 15, 2026: all 9 sites, same order as the menu list below (Jarrett, 2:18 AM PT) */
const W=[["prorok","Dylan Prorok","Tattoo Artist"],["wrapstar","Wrapstar","Wraps And Coating"],["starbase","Starbase Wraps","Tesla Wraps"],["rainbow","Rainbow Gardens","Wedding Venue"],["stirling","Stirling Club","Event Venue"],["generations","Generations Kitchen","Restaurant"],["paina","P\u0101\u2018ina Caf\u00e9","Caf\u00e9"],["rana","Rana Levy","Fine Jewelry"],["truheart","Tru Heart Consulting","Sales Team"]];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
let paused=false;
const touchFirst=matchMedia('(pointer:coarse)').matches;// touch phones scroll natively: Lenis's non-passive touch listeners made swipes stall (Oct 30 emulator walk)
const lenis=touchFirst?{raf(){},on(){},stop(){root.style.overflow='hidden'},start(){root.style.overflow=''},scrollTo(y){scrollTo({top:typeof y==='number'?y:0,behavior:'smooth'})}}:new Lenis({lerp:.1,smoothWheel:true});window.__lenis=lenis;
(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})();
lenis.stop();scrollTo(0,0);
// intro: counter 0-100, then curtain up
const intro=$('#intro'),iN=$('#introN'),iB=$('#introBar'),hv=$('#heroV');
ply(hv);
requestAnimationFrame(()=>intro.classList.add('go'));
const t0=performance.now(),DUR=window.__iDUR||2400,SH=1200;let ts=0;
(function tick(t){const p=Math.min(1,(t-t0)/DUR),e=window.__iDUR?(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2):1-Math.pow(1-p,3);iN.textContent=Math.round(e*100);iB.style.width=(e*100)+'%';window.__wd&&window.__wd(p);
 if(p<1){requestAnimationFrame(tick);return}
 /* one full shine sweep over the finished word, then the lift */
 if(!ts)ts=t;const sp=window.__ws?Math.min(1,(t-ts)/SH):1;window.__ws&&window.__ws(sp);
 if(sp<1){requestAnimationFrame(tick);return}
 setTimeout(()=>{intro.classList.add('out');root.classList.add('ready');try{hv.currentTime=0}catch(_){}ply(hv);lenis.start();setTimeout(()=>intro.remove(),1200)},200)})(t0);
// payoff word lands 0.25s after payoff cut (5.5s), then stays
const po=$('#payoff'),PAY=5.75;
function pay(){if(!po.classList.contains('on')&&root.classList.contains('ready')&&(hv.currentTime>=PAY||paused))po.classList.add('on')}
hv.addEventListener('timeupdate',pay);
// fallback: land even if the film stalls, is blocked from autoplay, or loops past the cue unseen
new MutationObserver((m,o)=>{if(root.classList.contains('ready')){o.disconnect();setTimeout(()=>po.classList.add('on'),Math.max(0,(PAY-(hv.currentTime||0))*1000)+600)}}).observe(root,{attributes:true,attributeFilter:['class']});
// words
const big=$('.words');
(function split(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p))f.append(p);else{const s=document.createElement('span');s.className='wd';s.textContent=p;f.append(s)}});c.replaceWith(f)}else if(c.nodeType===1)split(c)})})(big);
const wds=[...big.querySelectorAll('.wd')];
// horizontal track
const track=$('#track'),work=$('.work'),wCount=$('#wCount'),wProg=$('#wProg');const cards=[];
W.forEach((w,i)=>{const a=document.createElement('a');a.className='pc';const live_=w[0]==='prorok';a.href=live_?'https://www.dylanprorok.com/':`https://${w[0]}.jarrettwroten.com/`;a.target='_blank';a.rel='noopener';a.innerHTML=`<div class="pc-f">${`<video class="pc-full" muted loop playsinline preload="none" data-poster="assets/home/film/w-${w[0]}-full.webp?v=${w[0]==='truheart'?'p33':'p26'}"><source src="assets/home/film/w-${w[0]}-full.webm?v=${w[0]==='truheart'?'p33':'p26'}" type="video/webm; codecs=vp9"><source src="assets/home/film/w-${w[0]}-full.mp4?v=${w[0]==='truheart'?'p33':'p26'}" type="video/mp4"></video>`}</div><div class="pc-i"><span class="pc-n" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span class="pc-h">${w[1]}<span class="pc-c">${w[2]}</span><span class="pc-l">${live_?'Client Site, Live':'Live Demo, built from their real footage.'}</span></span><span class="pc-o">${live_?'Open The Live Site':'Open Live Demo'}</span></div>`;
track.append(a);cards.push(a)});
let cur=-1;
/* a card plays while any part of it is on screen; current+-1 stays the preload/play floor */
const live=(c,j)=>Math.abs(j-cur)<=1||!!c.__vis;
/* Playback guarantee: every carousel/hero video plays in every motion mode (no reduced-motion branch anywhere), explicit play() with catch + retry,
   retried again on the first scroll/tap/key, and a 1s watchdog that restarts any card in view that is paused or stalled. */
function ply(v,n){if(!v||paused||v.__done)return;v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.playsInline=true;
 let pr;try{pr=v.play()}catch(_){}
 if(pr&&pr.catch)pr.catch(()=>{n=n||0;if(n<4)setTimeout(()=>ply(v,n+1),400*(n+1))})}
const kickAll=()=>{ply(hv);cards.forEach((c,j)=>{const v=c.querySelector('video');if(v&&live(c,j)&&window.__wn)ply(v)})};
['pointerdown','touchstart','keydown','wheel','scroll'].forEach(e=>addEventListener(e,()=>{kickAll()},{passive:true,once:true}));
/* Autoplay policy can need a real activation (click, tap, key). wheel/scroll are NOT activations, so the one-shot kick above can be spent without unlocking anything. Keep kicking on every real activation. */
['pointerdown','pointerup','mouseup','click','touchend','keydown'].forEach(e=>addEventListener(e,()=>{kickAll();$$('video[data-src]').forEach(v=>{if(v.src&&inView(v))ply(v)})},{passive:true}));
/* No-autoplay fallback: where the browser, OS or policy keeps <video> from advancing, an animated WebP of the same film (assets/home/film/<name>-a.webp, loaded only then) covers the frame. Detection is currentTime, not paused. The video is still retried and the WebP is removed again if it starts to advance. */
function inView(v){const r=v.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth}
function fbUrl(v){let b;if(v===hv)b=matchMedia('(max-width:700px) and (orientation:portrait)').matches?'assets/home/film/hero-sm-p29':'assets/home/film/hero-p29';else{const u=v.dataset.src||(v.querySelector('source')||{}).getAttribute&&v.querySelector('source').getAttribute('src')||v.currentSrc||v.getAttribute('src')||'';b=u.replace(/[?#].*$/,'').replace(/\.(mp4|webm)$/,'')}return b?new URL(b+'-a.webp',document.baseURI).href:''}
function fbShow(v){if(v.__fb)return;const u=fbUrl(v);if(!u)return;const im=new Image();im.className=(v.className+' vfb').trim();im.alt='';im.setAttribute('aria-hidden','true');im.decoding='async';im.style.cssText=v.style.cssText;im.src=u;if(!/^(absolute|fixed)$/.test(getComputedStyle(v).position)){v.__d=v.style.display;v.style.display='none'}v.after(im);v.__fb=im;v.dataset.fb='1'}
function fbHide(v){if(!v.__fb)return;v.__fb.remove();v.__fb=null;if(v.__d!==undefined){v.style.display=v.__d;v.__d=undefined}delete v.dataset.fb}
window.__fbShow=fbShow;
setInterval(()=>{if(document.hidden||!root.classList.contains('ready'))return;[hv,...$$('video')].forEach((v,k,a)=>{if(a.indexOf(v)!==k||v.closest('dialog')||v.__done)return;
 const ci=cards.findIndex(c=>c.contains(v));let want=!paused&&inView(v)&&(ci<0||(window.__wn&&live(cards[ci],ci)));if(v.style.display==='none'&&v.__fb)want=!paused&&inView(v.__fb);
 const t=v.currentTime,adv=v.__lt!==undefined&&(t>v.__lt+.03||t<v.__lt-.5);v.__lt=t;
 if(!want){v.__st=0;v.__ok=0;return}
 if(adv&&!v.paused){v.__st=0;v.__ok=(v.__ok||0)+1;if(v.__fb&&v.__ok>=4)fbHide(v);return}
 v.__ok=0;v.__st=(v.__st||0)+1;if(v.paused||v.ended)ply(v);
 const buffering=!v.error&&v.readyState<3&&v.networkState===2;if(v.__st>=(buffering?12:4))fbShow(v)})},500);
setInterval(()=>{if(paused||document.hidden)return;cards.forEach((c,j)=>{const v=c.querySelector('video');if(!v||!window.__wn||!live(c,j))return;if(v.paused||v.ended)ply(v);else if(v.readyState<2&&v.networkState===3)v.load()})},1000);
function setCur(i){if(!W.length)return;/* Dec 13: carousel empty until the featured med spa plugs in */if(i===cur)return;cur=i;cards.forEach((c,j)=>{c.classList.toggle('on',j===i);const v=c.querySelector('video');if(!v||!window.__wn)return;if(live(c,j)){v.preload='auto';ply(v)}else v.pause()});wCount.textContent=String(i+1).padStart(2,'0');const wn=$('#wName');wn.querySelectorAll('.nm:not(.gone)').forEach(o=>{o.classList.remove('cur');o.classList.add('gone');setTimeout(()=>o.remove(),1000)});const sp=document.createElement('span');sp.className='nm';sp.innerHTML=W[i][1].replace(/(\S+)$/,'<em class="gs">$1</em>');wn.append(sp);sp.style.fontSize='';const aw=wn.clientWidth;if(sp.scrollWidth>aw){sp.style.fontSize=(parseFloat(getComputedStyle(sp).fontSize)*aw/sp.scrollWidth*0.98)+'px'}requestAnimationFrame(()=>requestAnimationFrame(()=>sp.classList.add('cur')))}
{const cio=new IntersectionObserver(es=>es.forEach(e=>{const c=e.target;c.__vis=e.isIntersecting;const v=c.querySelector('video');if(v&&c.__vis&&window.__wn&&!paused){v.preload='auto';ply(v)}}));cards.forEach(c=>cio.observe(c))}
// reveals
const obs=$$('.fade,.mask,.me-p');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});obs.forEach(o=>io.observe(o));
// lazy videos
/* play-once videos (data-once, e.g. the closing corridor walk .end-v): after one full runthrough they hold on the last frame; ply(), the watchdog and the Play button skip them so nothing restarts them (Jarrett, Nov 3 2026: "only 1 runthrough") */
$$('video[data-once]').forEach(v=>v.addEventListener('ended',()=>{v.__done=1;v.pause()}));
const lz=$$('video[data-src]');
const lio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=(v.dataset.webm&&v.canPlayType('video/webm; codecs="vp9"')==='probably')?v.dataset.webm:v.dataset.src;ply(v)}else v.pause()}),{rootMargin:'300px'});lz.forEach(v=>lio.observe(v));
/* hero film: never auto-paused (not when off-screen, hidden, low-power, data saver or reduced motion); only the manual Pause pill stops it. Resumes with retry on view, tab return, any 'pause' it didn't ask for, and a 1s watchdog. */
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ply(hv)})).observe(hv);
hv.addEventListener('pause',()=>{if(!paused&&!document.hidden)setTimeout(()=>{if(hv.paused&&!paused)ply(hv)},60)});
hv.addEventListener('stalled',()=>{if(!paused)ply(hv)});hv.addEventListener('suspend',()=>{if(!paused&&hv.paused)ply(hv)});
/* stuck guard: a hero that reports playing but has not advanced for 2 ticks, or sits at or near its end, is rewound to 0 and played again (QA, Nov 3 2026: frozen at currentTime==duration after a forced reload at 411) */
let hLt=-1,hSt=0;
setInterval(()=>{if(paused||document.hidden)return;if(hv.paused||hv.ended){hLt=-1;hSt=0;ply(hv);return}
 const t=hv.currentTime,d=hv.duration,end=d>0&&isFinite(d)&&t>=d-.1;
 if(Math.abs(t-hLt)>.01){hLt=t;hSt=0;return}
 if((hv.readyState>=3||end)&&++hSt>=2){hLt=-1;hSt=0;if(!(hv.playbackRate>0))hv.playbackRate=1;try{hv.currentTime=0}catch(_){}ply(hv)}},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!paused)ply(hv)});
// counter: Dylan's real figure (within 30 days)
const num=$('#dpNum');let counted=false;
function count(){if(counted||!num)return;counted=true;const to=30,s=performance.now(),D=1600;(function f(t){const p=Math.min(1,(t-s)/D),e=1-Math.pow(1-p,4);num.textContent=Math.round(to*e);if(p<1&&!paused)requestAnimationFrame(f);else num.textContent='30'})(s)}
if(num&&!matchMedia('(prefers-reduced-motion: reduce)').matches){/* Dec 15: reduced motion keeps the static 30; static HTML and the pre-scroll DOM both read 30 (Dec 13, 2026); the count starts from 0 only when it plays */new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();count()}},{rootMargin:'0px 0px -15% 0px'}).observe(num);setTimeout(()=>{if(!counted&&num.getBoundingClientRect().top<innerHeight)count()},4000)}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pp')&&paused&&num){counted=true;num.textContent='30'}});

// stacked cards + end film + header
const stackCards=$$('.card'),endW=$('.end-v-w'),bar=$('#bar');let last=0;
function onScroll(){const vh=innerHeight,y=scrollY;
 const b=big.getBoundingClientRect();/* lights word by word from entering (top at 90% of the screen) to fully lit once its last line is above 70% (and its top above 45%), so the gold payoff is always fully lit at any resting position where the demo cards show below it */const lz0=vh*.9,lz1=Math.min(vh*.45,vh*.7-b.height);const p=Math.min(1,Math.max(0,(lz0-b.top)/Math.max(1,lz0-lz1)));const n=Math.round(p*wds.length);wds.forEach((w,i)=>w.classList.toggle('lit',i<n||paused));
 if(work&&track){const r=work.getBoundingClientRect(),span=r.height-vh;/* r34: start the slide only once the pin locks (it sticks at minus the heading height, --wtH) */const o=Math.min(span-1,parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--wtH'))||0);const q=Math.min(1,Math.max(0,(-r.top-o)/(span-o)));
 const max=track.scrollWidth-innerWidth;track.style.transform=`translate3d(${-q*max}px,0,0)`;wProg.style.width=(q*100)+'%';
 const center=innerWidth/2;let best=0,bd=1e9;cards.forEach((c,j)=>{const cr=c.getBoundingClientRect();const d=Math.abs(cr.left+cr.width/2-center);if(d<bd){bd=d;best=j}});if(matchMedia('(max-width:700px)').matches);else if(q>=.985)best=cards.length-1;else if(q<=.015)best=0;if(r.top<vh&&r.bottom>0)setCur(best);}
 if(innerWidth>860)stackCards.forEach((c,i)=>{const nx=stackCards[i+1];if(!nx){c.style.transform='';return}const nr=nx.getBoundingClientRect(),cr=c.getBoundingClientRect();const k=Math.min(1,Math.max(0,(cr.bottom-nr.top)/cr.height));c.style.transform=`scale(${1-k*.06})`;c.style.filter=`brightness(${1-k*.35})`});
 const er=endW.getBoundingClientRect();const ep=Math.min(1,Math.max(0,(vh-er.top)/(vh*.9)));const ins=18*(1-ep);endW.style.clipPath=`inset(0 ${ins}% 0 ${ins}% round 8px)`;
 /* Dec 15: solid at 80px like the inner pages, so the hero headline never scrolls under a see-through bar on phones */bar.classList.toggle('solid',y>80);last=y;
 if(y+vh>=document.documentElement.scrollHeight-40){root.classList.add('done');obs.forEach(o=>o.classList.add('in'))}}
lenis.on('scroll',onScroll);addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();setCur(0);
{const wk=document.querySelector('.work');if(wk)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){window.__wn=1;o.disconnect();const k=cur;cur=-1;setCur(k)}},{rootMargin:'100% 0px'}).observe(wk)}
setInterval(()=>obs.forEach(o=>{if(o.getBoundingClientRect().top<innerHeight)o.classList.add('in')}),900);
// pause
const pp=$('#pp');pp.onclick=()=>{paused=!paused;pp.setAttribute('aria-pressed',paused);pp.setAttribute('aria-label',paused?'Play motion':'Pause motion');pp.querySelector('.pp-t').textContent=paused?'Play':'Pause';root.classList.toggle('paused',paused);
 const vs=$$('video');if(paused){vs.forEach(v=>v.pause());po.classList.add('on');wds.forEach(w=>w.classList.add('lit'));obs.forEach(o=>o.classList.add('in'));if(num)num.textContent='30';counted=true}else{hv.play().catch(()=>{});const c=cards[cur];c&&c.querySelector('video')&&c.querySelector('video').play().catch(()=>{});lz.forEach(v=>{if(v.src&&!v.__done&&v.getBoundingClientRect().top<innerHeight&&v.getBoundingClientRect().bottom>0)v.play().catch(()=>{})})}};
$('#top').onclick=()=>lenis.scrollTo(0,{duration:1.8,easing:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2});
})();
(()=>{const $=s=>document.querySelector(s),root=document.documentElement;
const wrap=$('#heroWrap'),hv=$('#heroV'),hc=$('.hero-c'),secs=[...document.querySelectorAll('[data-theme]')],cards=[...document.querySelectorAll('.pc')],work=$('.work'),tr=$('#track');
let snapT=0,snapping=false;
function loop(){const vh=innerHeight;
 const r=wrap.getBoundingClientRect();const p=Math.min(1,Math.max(0,-r.top/(vh*(innerWidth<=700?.24:innerWidth<=860?.35:.6))));const e=p*p*(3-2*p);
 hv.style.setProperty('--ix',(e*4)+'vw');hv.style.setProperty('--iy',(e*5)+'vh');hv.style.setProperty('--ir',(e*22)+'px');hc.style.transform=`translate3d(0,${-e*14}vh,0)`;hc.style.opacity=1-e*.9;hv.__fb&&(hv.__fb.style.cssText=hv.style.cssText);
 let th='dark';for(const s of secs){const b=s.getBoundingClientRect();if(b.top<vh*.5&&b.bottom>vh*.5){th=s.dataset.theme;break}}root.classList.toggle('light',th==='light');
 const cx=innerWidth/2;cards.forEach(c=>{const b=c.getBoundingClientRect();const d=(b.left+b.width/2-cx)/innerWidth;c.style.setProperty('--px',(-d*60)+'px')});
 requestAnimationFrame(loop)}
loop();
// snap the strip to the nearest card when scrolling settles inside it (inertia from Lenis, then snap)
const L=window.__lenis;
addEventListener('scroll',()=>{clearTimeout(snapT);if(snapping)return;snapT=setTimeout(()=>{if(work&&tr){const r=work.getBoundingClientRect(),vh=innerHeight,span=r.height-vh;if(r.top>0||r.bottom<vh)return;const q=-r.top/span,max=tr.scrollWidth-innerWidth;
 const offs=cards.map(c=>Math.min(1,Math.max(0,(c.offsetLeft+c.offsetWidth/2-innerWidth/2)/max)));let best=offs[0];offs.forEach(o=>{if(Math.abs(o-q)<Math.abs(best-q))best=o});
 const target=scrollY+(best-q)*span;if(Math.abs(target-scrollY)<4)return;snapping=true;(L?L.scrollTo(target,{duration:.9,easing:t=>1-Math.pow(1-t,4),onComplete:()=>snapping=false}):(scrollTo({top:target,behavior:'smooth'}),setTimeout(()=>snapping=false,900)));setTimeout(()=>snapping=false,1100)}},160)},{passive:true});
// cursor
const cur=$('#cur');let mx=-100,my=-100,x=-100,y=-100;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;cur.classList.add('on');cur.classList.toggle('big',!!e.target.closest('.pc'));cur.classList.toggle('hide',!e.target.closest('.pc')&&!!e.target.closest('a,button'))});
{const tk=document.getElementById('track');if(tk){const off=()=>cur.classList.remove('big');tk.addEventListener('pointerleave',off);document.documentElement.addEventListener('pointerleave',()=>cur.classList.remove('on','big'));addEventListener('scroll',()=>{const r=tk.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||!(document.elementFromPoint(mx,my)||document.body).closest('.pc'))cur.classList.remove('big')},{passive:true})}}
(function c(){x+=(mx-x)*.18;y+=(my-y)*.18;cur.style.transform=`translate3d(${x}px,${y}px,0)`;requestAnimationFrame(c)})();
// drag strip
if(tr){let dn=false,sx=0,sy=0,moved=0,lx=0;
tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=true;sx=e.clientX;lx=e.clientX;sy=scrollY;moved=0;tr.classList.add('drag');e.preventDefault()});
addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-sx;lx=e.clientX;moved=Math.max(moved,Math.abs(dx));const span=work.offsetHeight-innerHeight,max=tr.scrollWidth-innerWidth;scrollTo(0,sy-dx*span/max)});
addEventListener('pointerup',()=>{if(!dn)return;dn=false;tr.classList.remove('drag');
  /* r4 (Dec 12, 2026): a drag past 40px settles on the next card in the drag direction; the nearest-card snap used to pull a short drag back to the card it started on */
  const dx=lx-sx;if(Math.abs(dx)<40)return;const span=work.offsetHeight-innerHeight,max=tr.scrollWidth-innerWidth;if(span<=0||max<=0)return;
  const r=work.getBoundingClientRect();if(r.top>0||r.bottom<innerHeight)return;
  const offs=cards.map(c=>Math.min(1,Math.max(0,(c.offsetLeft+c.offsetWidth/2-innerWidth/2)/max)));
  const q0=Math.min(1,Math.max(0,(sy-(scrollY+r.top))/span));
  let i0=0;offs.forEach((o,i)=>{if(Math.abs(o-q0)<Math.abs(offs[i0]-q0))i0=i});
  const q=-r.top/span;let near=0;offs.forEach((o,i)=>{if(Math.abs(o-q)<Math.abs(offs[near]-q))near=i});
  let ti=dx<0?Math.max(near,Math.min(offs.length-1,i0+1)):Math.min(near,Math.max(0,i0-1));
  const target=scrollY+(offs[ti]-q)*span;clearTimeout(snapT);snapping=true;
  (L?L.scrollTo(target,{duration:.9,easing:t=>1-Math.pow(1-t,4),onComplete:()=>snapping=false}):(scrollTo({top:target,behavior:'smooth'}),setTimeout(()=>snapping=false,900)));setTimeout(()=>snapping=false,1100)});
tr.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation()}},true);}
})();
(()=>{const $=s=>document.querySelector(s);
const W=[["prorok","Dylan Prorok","Tattoo Artist"],["wrapstar","Wrapstar","Wraps And Coating"],["starbase","Starbase Wraps","Tesla Wraps"],["rainbow","Rainbow Gardens","Wedding Venue"],["stirling","Stirling Club","Event Venue"],["generations","Generations Kitchen","Restaurant"],["paina","P\u0101\u2018ina Caf\u00e9","Caf\u00e9"],["rana","Rana Levy","Fine Jewelry"],["truheart","Tru Heart Consulting","Sales Team"]];
const ml=$('#menuL');W.forEach((w,i)=>{const li=document.createElement('li');li.className='m-in';li.style.transitionDelay=(0.12+i*0.03)+'s';li.innerHTML=`<a href="${w[0]==='prorok'?'https://www.dylanprorok.com/':`https://${w[0]}.jarrettwroten.com/`}" target="_blank" rel="noopener">${w[1]}<span>${w[2]}</span></a>`;ml.append(li)});{const li=document.createElement('li');li.className='m-in';li.style.transitionDelay=(0.12+W.length*0.03)+'s';li.innerHTML='<a href="/portfolio/">Portfolio<span>All Sites</span></a>';ml.append(li)}
const menu=$('#menu'),mb=$('#mbtn'),mc=$('#mclose');let last=null;
function open(){last=document.activeElement;menu.hidden=false;requestAnimationFrame(()=>menu.classList.add('open'));mb.setAttribute('aria-expanded','true');window.__lenis&&window.__lenis.stop();document.documentElement.style.overflow='hidden';setTimeout(()=>mc.focus(),50)}
function close(){menu.classList.remove('open');mb.setAttribute('aria-expanded','false');window.__lenis&&window.__lenis.start();document.documentElement.style.overflow='';setTimeout(()=>{menu.hidden=true},800);(last||mb).focus()}
mb.onclick=open;mc.onclick=close;
addEventListener('keydown',e=>{if(menu.hidden)return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...menu.querySelectorAll('a,button')];const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setTimeout(close,100)));
// header CTA: only between hero and finale (one primary CTA per view)
const bar=$('#bar'),hero=$('#heroWrap'),end=$('.end');
function cta(){const vh=innerHeight,h=hero.getBoundingClientRect(),e=end.getBoundingClientRect();bar.classList.toggle('cta',h.bottom<vh*.4&&e.top>vh*.85)}
addEventListener('scroll',cta,{passive:true});cta();
})();

/* walkthrough (opt-in, restored) */
(()=>{const wo=document.getElementById('walkOpen'),dlg=document.getElementById('walkDialog');if(!wo||!dlg)return;
if(!dlg.showModal){wo.addEventListener('click',()=>{location.href='assets/home/walk/golden-arrival-approved.mp4'});return}
const v=document.getElementById('walkVideo'),sc=document.getElementById('walkScrub'),end=document.getElementById('walkEnd'),cl=document.getElementById('walkClose'),rp=document.getElementById('walkReplay');
const L=()=>window.__lenis||null;
function start(){end.hidden=true;v.currentTime=0;const p=v.play();if(p&&p.catch)p.catch(()=>{})}
wo.addEventListener('click',()=>{dlg.showModal();try{L()&&L().stop()}catch(e){}v.preload='auto';start();cl.focus()});
cl.addEventListener('click',()=>{v.pause();if(dlg.open)dlg.close()});
dlg.addEventListener('close',()=>{v.pause();try{L()&&L().start()}catch(e){}wo.focus()});
rp.addEventListener('click',start);
v.addEventListener('timeupdate',()=>{if(v.duration)sc.value=Math.round(v.currentTime/v.duration*1000)});
v.addEventListener('ended',()=>{end.hidden=false});
sc.addEventListener('input',()=>{if(v.duration){v.pause();v.currentTime=sc.value/1000*v.duration;end.hidden=true}});
sc.addEventListener('change',()=>{if(v.currentTime<v.duration-0.05){const p=v.play();if(p&&p.catch)p.catch(()=>{})}});})();

/* device QA: give the mobile card frame the real track height so the card never runs into the name line */
(function(){const t=document.getElementById('track');if(!t)return;const f=()=>{document.documentElement.style.setProperty('--trackH',t.clientHeight+'px')};f();addEventListener('resize',f,{passive:true});addEventListener('orientationchange',()=>setTimeout(f,300));addEventListener('load',f)})();

/* 1012 phones: the work strip is a native swipe carousel (no long pinned scroll) */
(function(){const t=document.getElementById('track'),pg=document.getElementById('wProg');if(!t)return;const mq=matchMedia('(max-width:700px)');
t.addEventListener('scroll',()=>{if(!mq.matches)return;const m=t.scrollWidth-t.clientWidth;dispatchEvent(new Event('scroll'));if(pg&&m>0)pg.style.width=(t.scrollLeft/m*100)+'%'},{passive:true})})();

/* AI Search Visibility demo: a search and an AI question, then the business lands first.
   No rankings, ratings or numbers. Final state is the default markup, so it
   reads complete with JS off or motion paused. */
(function(){const d=document.getElementById('svDemo');if(!d)return;const root=document.documentElement;
const T=[
 {g:'ac repair las vegas',a:'Who should I call for AC repair in Las Vegas?',t:'AC Repair',t2:'heating and cooling company'},
 {g:'roofer las vegas',a:'Who’s a good roofer in Las Vegas?',t:'Roofer',t2:'roofer'},
 {g:'auto repair shop las vegas',a:'Where should I take my car in Las Vegas?',t:'Auto Repair Shop',t2:'auto repair shop'},
 {g:'cosmetic dentist las vegas',a:'Who’s a good cosmetic dentist in Las Vegas?',t:'Cosmetic Dentist',t2:'cosmetic dentist'},
 {g:'med spa las vegas',a:'What’s a good med spa in Las Vegas?',t:'Med Spa',t2:'med spa'}];
const q=k=>d.querySelector('[data-k="'+k+'"]');const G=q('g'),A=q('a'),t=q('t'),t2=q('t2');
let i=0,timers=[],running=false,seen=false;const P=()=>root.classList.contains('paused');
function clear(){timers.forEach(clearTimeout);timers=[]}
function at(ms,f){timers.push(setTimeout(f,ms))}
function type(el,s,ms0,per){el.textContent='';for(let k=0;k<=s.length;k++)at(ms0+k*per,()=>{el.textContent=s.slice(0,k)})}
function final(){clear();const c=T[i];G.textContent=c.g;A.textContent=c.a;t.textContent=c.t;t2.textContent=c.t2;d.className='sv-demo s-g s-r s-y s-a s-ans'}
function run(){if(P()){final();running=false;return}running=true;clear();const c=T[i];t.textContent=c.t;t2.textContent=c.t2;
 d.className='sv-demo anim';const pg=46,pa=30;
 type(G,c.g,250,pg);const g1=250+c.g.length*pg;
 at(g1+150,()=>d.classList.add('s-g'));          // results area appears
 at(g1+500,()=>d.classList.add('s-r'));          // other results load
 at(g1+1100,()=>d.classList.add('s-y'));         // your business lands first
 const a0=300;type(A,c.a,a0,pa); /* r5: the ChatGPT question types alongside the Google query so neither pane sits empty */const a1=a0+c.a.length*pa;
 at(a1+200,()=>d.classList.add('s-a'));
 at(a1+700,()=>d.classList.add('s-ans'));
 at(Math.max(g1+1100,a1+700)+3600,()=>{i=(i+1)%T.length;d.classList.add('s-out');at(600,run)})}
new IntersectionObserver(es=>{const e=es[0];if(e.isIntersecting){if(!running){seen=true;run()}}else if(running){final();running=false}},{threshold:.25}).observe(d);
document.getElementById('pp').addEventListener('click',()=>{if(P()){final();running=false}else if(seen){const r=d.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)run()}});
})();

/* hero CTA glides to the bottom-center dock as you scroll (one element; position and size follow scroll progress, rAF + light lerp; identical in every motion mode) */
(()=>{
const svA=document.querySelector('#search .sv-top'),svZ=document.querySelector('#search .sv-say');
const btn=document.querySelector('.hero-f .btn'),slot=document.querySelector('.hero-f'),hero=document.querySelector('.hero'),hc=document.querySelector('.hero-c'),end=document.querySelector('.end');
if(!btn||!slot||!hero)return;
const mqS=matchMedia('(max-width:860px)');
const probe=document.createElement('div');probe.setAttribute('aria-hidden','true');
probe.style.cssText='position:fixed;left:0;width:0;height:0;visibility:hidden;pointer-events:none';document.body.appendChild(probe);
let BIG=null,BIGt=0,hdT=0;let ax=0,ay=0,hw=0,dw=0,dh=0,dx=0,dy=0,sc=1,P=300,pd=0,tp=0,raf=0,last=0,ready=false,off=false,lf=0,fb=0;
btn.classList.add('dock-btn');
function ty(){if(!hc)return 0;const t=getComputedStyle(hc).transform;if(!t||t==='none')return 0;const m=t.match(/matrix(3d)?\(([^)]+)\)/);if(!m)return 0;const v=m[2].split(',').map(parseFloat);return m[1]?v[13]:v[5]}
function measure(){
 /* hero state: measure in the slot; dock state: measure as the fixed glide button */
 btn.classList.remove('fade');const inSlot=btn.parentNode===slot;
 if(!inSlot){btn.classList.remove('glide');btn.style.transform='';slot.appendChild(btn)}
 slot.style.minHeight='';const r=btn.getBoundingClientRect();hw=r.width;
 ax=r.left;ay=r.top+scrollY-ty()-scrollY+scrollY; /* viewport y at scrollY 0 */
 ay=r.top+scrollY-ty();
 slot.style.minHeight=r.height+'px';
 btn.classList.add('glide');document.body.appendChild(btn);btn.style.transform='translate(0,0)';
 dw=btn.offsetWidth;dh=btn.offsetHeight;
 probe.style.bottom=mqS.matches?'calc(16px + env(safe-area-inset-bottom,0px))':'calc(22px + env(safe-area-inset-bottom,0px))';
 const pb=probe.getBoundingClientRect().top;
 dx=Math.round((innerWidth-dw)/2);dy=pb-dh;
 sc=dw?hw/dw:1;
 P=Math.max(240,hero.offsetHeight*.7);
}
function draw(){
 const e=pd,s=sc+(1-sc)*e,x=ax+(dx-ax)*e,y=ay+(dy-ay)*e;
 btn.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${s.toFixed(4)})`;
}
/* r5 (Nov 23): dock-in comes from where the button really is (its rect against the dock target), not from a progress number */
function docked(){if(!ready||!dw)return false;const r=btn.getBoundingClientRect(),tY=Math.max(4,Math.abs(ay-dy)*.04),tW=Math.max(3,Math.abs(dw-hw)*.06+2);return Math.abs(r.top-dy)<=tY&&Math.abs(r.left-dx)<=tY&&Math.abs(r.width-dw)<=tW}
function endCheck(){
 /* steps aside (fades, untappable) wherever it would sit on the search section's headline, demo cards or copy, so it never covers text or the demo's Call/Website buttons */
 let sv=false;if(svA&&svZ){const b=btn.getBoundingClientRect(),M=56,t=svA.getBoundingClientRect().top,z=svZ.getBoundingClientRect().bottom;sv=b.bottom+M>t&&b.top-M<z}
 /* r5 (Dec 12, 2026): it also steps aside while a display heading passes through its band, so the band never clips a headline (fresh juror: 'Get Booked' cut off) */
 let hd=false;if(pd>.5){if(!BIG||BIGt<Date.now()-4000){BIG=[...document.querySelectorAll('h1,h2,h3,.big,[class*="chap"],[class*="ttl"]')].filter(e=>parseFloat(getComputedStyle(e).fontSize)>=44);BIGt=Date.now()}const bz=innerHeight-(dh+64);hd=BIG.some(e=>{const r=e.getBoundingClientRect();return r.height>0&&r.top<innerHeight&&r.bottom>bz})}
 if(hd){hdT=Date.now();clearTimeout(window.__hdto);window.__hdto=setTimeout(endCheck,420)}const hold=Date.now()-hdT<350;
 const o=sv||hd||hold||(pd>.98&&!!end&&end.getBoundingClientRect().top<innerHeight*.75);
 btn.classList.toggle('dock-sv',sv);btn.classList.toggle('dock-in',docked());if(o!==off){off=o;btn.classList.toggle('dock-off',o);btn.tabIndex=o?-1:0;btn.setAttribute('aria-hidden',o?'true':'false')}
 bandUpdate();
}
/* r3 (Dec 12, 2026): reserved band. While the docked CTA is on screen, page content is clipped above a band that holds only the CTA, so the CTA never sits on copy. */
const BANDCSS='.dock-band{position:fixed;left:0;right:0;bottom:0;z-index:69;pointer-events:none;background:var(--bg,#0b0b0a);transition:background-color 1.1s cubic-bezier(.65,0,.35,1)}'+
 '.dock-band::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,transparent,rgba(226,191,114,.38) 22%,rgba(226,191,114,.38) 78%,transparent)}'+ /* r6: a hard framed edge, no fade over copy (juror6: the bar covered card text) */
 'html.dock-banded{clip-path:inset(0 0 var(--dockband,0px) 0)}'; /* r4 (Dec 12, 2026): clip the viewport bottom, so the band never sits over copy; the old rule clipped the bottom of the tall main box */
let band=null,bandOn=false,bandH=0;
function bandInit(){if(band)return;const s=document.createElement('style');s.id='dock-band-css';s.textContent=BANDCSS;document.head.appendChild(s);band=document.createElement('div');band.className='dock-band';band.setAttribute('aria-hidden','true');document.body.appendChild(band);}
function bandUpdate(){
 bandInit();
 const r=btn.getBoundingClientRect(),cs=getComputedStyle(btn);
 const shown=ready&&!off&&cs.visibility!=='hidden'&&parseFloat(cs.opacity)>.05&&scrollY>2;
 const h=shown?Math.max(0,Math.round(innerHeight-r.top+12)):0;
 if(h!==bandH){bandH=h;band.style.height=h+'px';document.documentElement.style.setProperty('--dockband',h+'px');}
 if((h>0)!==bandOn){bandOn=h>0;document.documentElement.classList.toggle('dock-banded',bandOn);}
}
/* r4 (Dec 12, 2026): the CTA fades back in over .3s after it steps aside; when that fade ends no frame runs, so recheck the band when the fade finishes */
btn.addEventListener('transitionend',e=>{if(e.propertyName==='opacity'||e.propertyName==='visibility')bandUpdate()});
btn.addEventListener('transitioncancel',()=>bandUpdate());
function frame(t){
 raf=0;lf=performance.now();const dt=Math.min(64,t-(last||t));last=t;
 tp=Math.min(1,Math.max(0,scrollY/P));
 const k=1-Math.exp(-dt/85);pd+=(tp-pd)*k;
 if(Math.abs(tp-pd)<.0006)pd=tp;
 draw();endCheck();
 if(pd!==tp){raf=requestAnimationFrame(frame)}else last=0;
}
/* if animation frames stall (screen dimmed, throttled or occluded tab) the glide still lands: after 160ms with no frame, snap to the scroll position */
function snap(){fb=0;if(performance.now()-lf<140)return;if(raf){cancelAnimationFrame(raf);raf=0}last=0;tp=Math.min(1,Math.max(0,scrollY/P));pd=tp;draw();endCheck()}
function sched(){if(!raf)raf=requestAnimationFrame(frame);clearTimeout(fb);fb=setTimeout(snap,160)}
function init(snap){measure();tp=Math.min(1,Math.max(0,scrollY/P));if(snap)pd=tp;draw();endCheck();ready=true;sched()}
addEventListener('scroll',sched,{passive:true});
let rt=0;const re=()=>{clearTimeout(rt);rt=setTimeout(()=>init(true),120)};addEventListener('resize',re);addEventListener('orientationchange',re);
const vv=window.visualViewport;if(vv){vv.addEventListener('resize',re);vv.addEventListener('scroll',sched,{passive:true})}
addEventListener('scrollend',sched,{passive:true});addEventListener('pageshow',re);document.addEventListener('visibilitychange',()=>{if(!document.hidden)re()});
new MutationObserver(sched).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
const go=()=>init(true);
if(document.readyState==='complete')go();else addEventListener('load',go);
setTimeout(go,1200);setTimeout(go,4000);
window.__glide=()=>({pd,tp,P,ax,ay,dx,dy,sc,hw,dw,dh});
})();

/* purple comet v2: canvas-drawn on the gold CTA border. Long smooth tail (~80% of the perimeter, 140 additive segments, no banding) fading from bright lavender at the head to nothing,
   with a layered, tapered head bloom. Clipped to a thin ring inside the pill edge so the label/tap target stay clean. One shared rAF loop, only visible buttons draw, 3.4s loop, runs in every motion mode. */
(()=>{
const LOOP=3400,N=200,TAIL=.98;
const items=[];let raf=0;
function add(btn){
 if(!btn||btn.querySelector('canvas.comet2'))return;
 const old=btn.querySelector('svg.comet');old&&old.remove();
 const cv=document.createElement('canvas');cv.className='comet2';cv.setAttribute('aria-hidden','true');btn.appendChild(cv);
 const it={btn,cv,ctx:cv.getContext('2d'),w:0,h:0,vis:true,dpr:1};
 function fit(){const w=btn.offsetWidth,h=btn.offsetHeight;if(!w||!h)return;const d=Math.min(2,window.devicePixelRatio||1);it.w=w;it.h=h;it.dpr=d;cv.width=Math.round(w*d);cv.height=Math.round(h*d);it.geo=null;draw(it,performance.now())}
 fit();
 if('ResizeObserver' in window)new ResizeObserver(fit).observe(btn);else addEventListener('resize',fit);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{it.vis=e.isIntersecting;kick()})).observe(btn);
 items.push(it);
}
function geo(it){
 const ins=2.2,W=it.w-2*ins,H=it.h-2*ins,r=H/2,S=Math.max(0,W-2*r),P=2*S+2*Math.PI*r;
 return it.geo={ins,r,S,P,band:Math.max(8,Math.min(12,it.h*.23))}}
function at(g,s){
 s=((s%g.P)+g.P)%g.P;const {ins,r,S}=g,A=Math.PI*r;
 if(s<S)return[ins+r+s,ins,0];s-=S;
 if(s<A){const a=-Math.PI/2+s/r;return[ins+r+S+Math.cos(a)*r,ins+r+Math.sin(a)*r,a+Math.PI/2]}s-=A;
 if(s<S)return[ins+r+S-s,ins+2*r,Math.PI];s-=S;
 const a=Math.PI/2+s/r;return[ins+r+Math.cos(a)*r,ins+r+Math.sin(a)*r,a+Math.PI/2]}
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const C0=[236,224,255],C1=[167,123,255],C2=[124,74,230];/* Dec 15, 2026: purple comet restored from dcb993a (Jarrett, 12:06 AM PT: fix only how the buttons look) */
function col(u){return u<.18?mix(C0,C1,u/.18):mix(C1,C2,Math.min(1,(u-.18)/.82))}
function draw(it,now){
 const g=it.geo||geo(it),c=it.ctx,d=it.dpr;if(!it.w)return;
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,it.w,it.h);
 const sh=((now%LOOP)/LOOP)*g.P,Lt=g.P*TAIL;
 c.save();
 /* clip to a thin ring just inside the pill edge (keeps the label area untouched) */
 const R=it.h/2,b=g.band,ir=Math.max(1,R-b);
 c.beginPath();rr(c,0,0,it.w,it.h,R);rr(c,b,b,it.w-2*b,it.h-2*b,ir);c.clip('evenodd');
 c.globalCompositeOperation='lighter';c.lineCap='butt';c.lineJoin='round';
 for(let pass=0;pass<2;pass++){
  c.lineWidth=pass?2.3:5.6;
  for(let i=0;i<N;i++){
   const u0=i/N,u1=(i+1)/N,um=(u0+u1)/2,a=Math.pow(1-um,.7)*(pass?.9:.38);
   const p0=at(g,sh-u0*Lt),p1=at(g,sh-u1*Lt),k=col(um);
   c.strokeStyle='rgba('+k[0]+','+k[1]+','+k[2]+','+a.toFixed(3)+')';
   c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}}
 /* head: tapered bloom leading into the tail, three soft blurred layers + a tight white-lavender core (no hard dot) */
 const H=at(g,sh);
 const L=[[-9,30,9.5,'139,92,246',.72],[-4,16,6.5,'196,162,255',.7],[-1.2,6.2,3.1,'243,234,255',.95]];
 L.forEach(l=>{c.save();c.translate(H[0],H[1]);c.rotate(H[2]);c.translate(l[0],0);c.scale(l[1]/l[2],1);
  const gr=c.createRadialGradient(0,0,0,0,0,l[2]);gr.addColorStop(0,'rgba('+l[3]+','+l[4]+')');gr.addColorStop(.45,'rgba('+l[3]+','+(l[4]*.4).toFixed(3)+')');gr.addColorStop(1,'rgba('+l[3]+',0)');
  c.fillStyle=gr;c.beginPath();c.arc(0,0,l[2],0,Math.PI*2);c.fill();c.restore()});
 c.restore();
 it.head=H}
function rr(c,x,y,w,h,r){c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.arc(x+w-r,y+r,r,-Math.PI/2,Math.PI/2);c.lineTo(x+r,y+h);c.arc(x+r,y+r,r,Math.PI/2,Math.PI*1.5);c.closePath()}
function live(it){return it.vis&&it.w&&!it.btn.classList.contains('dock-off')&&it.btn.getClientRects().length>0}
function frame(now){raf=0;let any=false;items.forEach(it=>{if(live(it)){draw(it,now);any=true}});if(any)raf=requestAnimationFrame(frame)}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick()});
addEventListener('scroll',kick,{passive:true});
addEventListener('click',kick,true);
window.__cometDbg={items,draw,geo,at,TAIL,LOOP};
function run(){document.querySelectorAll('.hero-f .btn, .btn.dock-btn, .end-a .btn, .menu-cta').forEach(add);kick()}
run();setInterval(kick,1500);
})();

/* p32: fit the Boomerang diagram to the Free Search Audit card frame (desktop/laptop; below 861px it flows at natural size) */
(()=>{const f=document.querySelector('.card-f.bm');if(!f)return;const p=f.querySelector('.bm-p'),n=f.querySelector('.bm-in'),mq=matchMedia('(min-width:861px)');
 const fit=()=>{if(!mq.matches){n.style.width='';n.style.transform='';return}const fw=p.clientWidth,fh=p.clientHeight;if(!fw||!fh)return;let w=fw,s=1,h=0;
  for(let i=0;i<5;i++){n.style.width=w+'px';h=n.offsetHeight;s=Math.min(1,fh/h,fw/w);const nw=Math.max(fw,fw/s);if(Math.abs(nw-w)<1)break;w=nw}
  n.style.width=w+'px';h=n.offsetHeight;s=Math.min(1,fh/h,fw/w);const x=(fw-w*s)/2,y=(fh-h*s)/2;n.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'};
 fit();if('ResizeObserver' in window)new ResizeObserver(fit).observe(p);addEventListener('resize',fit,{passive:true});mq.addEventListener&&mq.addEventListener('change',fit);
 document.fonts&&document.fonts.ready.then(fit);document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',fit)})();
