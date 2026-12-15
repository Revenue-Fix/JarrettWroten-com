/* Pause handlers run after page.js toggles .paused (setTimeout 0). Portable homepage section motion for service pages: search demo, Dylan count, work strip. Does not touch the homepage hero or loader. */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const P=()=>root.classList.contains('paused');
$$('.words').forEach(big=>{(function split(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p))f.append(p);else{const s=document.createElement('span');s.className='wd';s.textContent=p;f.append(s)}});c.replaceWith(f)}else if(c.nodeType===1)split(c)})})(big);
 const wds=[...big.querySelectorAll('.wd')];
 function light(){const vh=innerHeight,b=big.getBoundingClientRect();const lz0=vh*.9,lz1=Math.min(vh*.45,vh*.7-b.height);const prog=Math.min(1,Math.max(0,(lz0-b.top)/Math.max(1,lz0-lz1)));const n=Math.round(prog*wds.length);wds.forEach((w,i)=>w.classList.toggle('lit',i<n||P()))}
 addEventListener('scroll',light,{passive:true});addEventListener('resize',light);light();
 const pp=document.getElementById('pp');if(pp)pp.addEventListener('click',()=>requestAnimationFrame(light));
});
function ply(v,n){if(!v||P()||v.__done)return;v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.playsInline=true;
 let pr;try{pr=v.play()}catch(_){}
 if(pr&&pr.catch)pr.catch(()=>{n=n||0;if(n<4)setTimeout(()=>ply(v,n+1),400*(n+1))})}

const num=$('#dpNum');let counted=false;
function count(){if(counted||!num)return;counted=true;const to=30,s=performance.now(),D=1600;(function f(t){const p=Math.min(1,(t-s)/D),e=1-Math.pow(1-p,4);num.textContent=Math.round(to*e);if(p<1&&!P())requestAnimationFrame(f);else num.textContent='30'})(s)}
if(num){num.textContent='0';new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();count()}},{rootMargin:'0px 0px -15% 0px'}).observe(num);setTimeout(()=>{if(!counted&&num.getBoundingClientRect().top<innerHeight)count()},4000)}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pp')&&P()&&num){counted=true;num.textContent='30'}});

(function(){const d=document.getElementById('svDemo');if(!d)return;
const T=[
 {g:'ac repair las vegas',a:'Who should I call for AC repair in Las Vegas?',t:'AC Repair',t2:'heating and cooling company'},
 {g:'roofer las vegas',a:'Who’s a good roofer in Las Vegas?',t:'Roofer',t2:'roofer'},
 {g:'auto repair shop las vegas',a:'Where should I take my car in Las Vegas?',t:'Auto Repair Shop',t2:'auto repair shop'},
 {g:'cosmetic dentist las vegas',a:'Who’s a good cosmetic dentist in Las Vegas?',t:'Cosmetic Dentist',t2:'cosmetic dentist'},
 {g:'med spa las vegas',a:'What’s a good med spa in Las Vegas?',t:'Med Spa',t2:'med spa'}];
const q=k=>d.querySelector('[data-k="'+k+'"]');const G=q('g'),A=q('a'),t=q('t'),t2=q('t2');
let i=0,timers=[],running=false,seen=false;
function clear(){timers.forEach(clearTimeout);timers=[]}
function at(ms,f){timers.push(setTimeout(f,ms))}
function type(el,s,ms0,per){if(!el)return;el.textContent='';for(let k=0;k<=s.length;k++)at(ms0+k*per,()=>{el.textContent=s.slice(0,k)})}
function final(){clear();const c=T[i];if(G)G.textContent=c.g;if(A)A.textContent=c.a;if(t)t.textContent=c.t;if(t2)t2.textContent=c.t2;d.className='sv-demo s-g s-r s-y s-a s-ans'}
function run(){if(P()){final();running=false;return}running=true;clear();const c=T[i];if(t)t.textContent=c.t;if(t2)t2.textContent=c.t2;
 d.className='sv-demo anim';const pg=46,pa=30;
 type(G,c.g,250,pg);const g1=250+c.g.length*pg;
 at(g1+150,()=>d.classList.add('s-g'));
 at(g1+500,()=>d.classList.add('s-r'));
 at(g1+1100,()=>d.classList.add('s-y'));
 const a0=g1+700;type(A,c.a,a0,pa);const a1=a0+c.a.length*pa;
 at(a1+200,()=>d.classList.add('s-a'));
 at(a1+700,()=>d.classList.add('s-ans'));
 at(Math.max(g1+1100,a1+700)+3600,()=>{i=(i+1)%T.length;d.classList.add('s-out');at(600,run)})}
new IntersectionObserver(es=>{const e=es[0];if(e.isIntersecting){if(!running){seen=true;run()}}else if(running){final();running=false}},{threshold:.25}).observe(d);
const pp=document.getElementById('pp');
if(pp)pp.addEventListener('click',()=>setTimeout(()=>{if(P()){final();running=false}else if(seen){const r=d.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)run()}},0));
})();

(function(){
const W=[["prorok","Dylan Prorok","Tattoo Artist"],["wrapstar","Wrapstar","Wraps And Coating"],["starbase","Starbase Wraps","Tesla Wraps"],["rainbow","Rainbow Gardens","Wedding Venue"],["stirling","Stirling Club","Event Venue"],["generations","Generations Kitchen","Restaurant"],["paina","P\u0101\u2018ina Caf\u00e9","Caf\u00e9"],["rana","Rana Levy","Fine Jewelry"],["truheart","Tru Heart Consulting","Sales Team"]];
const track=document.getElementById('track'),work=document.querySelector('section.work'),wCount=document.getElementById('wCount'),wProg=document.getElementById('wProg');
if(!track||!work)return;
const cards=[];
W.forEach((w,i)=>{const a=document.createElement('a');a.className='pc';const live_=w[0]==='prorok';a.href=live_?'https://www.dylanprorok.com/':`https://${w[0]}.jarrettwroten.com/`;a.target='_blank';a.rel='noopener';
 const ver=w[0]==='truheart'?'p33':'p26';
 a.innerHTML=`<div class="pc-f"><video class="pc-full" muted loop playsinline preload="none" data-poster="/assets/home/film/w-${w[0]}-full.webp?v=${ver}"><source src="/assets/home/film/w-${w[0]}-full.webm?v=${ver}" type="video/webm; codecs=vp9"><source src="/assets/home/film/w-${w[0]}-full.mp4?v=${ver}" type="video/mp4"></video></div><div class="pc-i"><span class="pc-n" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span class="pc-h">${w[1]}<span class="pc-c">${w[2]}</span><span class="pc-l">${live_?'Client Site, Live':'Live Demo, built from their real footage.'}</span></span><span class="pc-o">${live_?'Open The Live Site':'Open Live Demo'}</span></div>`;
 track.append(a);cards.push(a)});
let cur=-1;
const live=(c,j)=>Math.abs(j-cur)<=1||!!c.__vis;
function setCur(i){if(i===cur)return;cur=i;cards.forEach((c,j)=>{c.classList.toggle('on',j===i);const v=c.querySelector('video');if(!v)return;if(live(c,j)){v.preload='auto';if(!P())ply(v)}else v.pause()});
 if(wCount)wCount.textContent=String(i+1).padStart(2,'0');
 const wn=$('#wName');if(!wn)return;
 wn.querySelectorAll('.nm:not(.gone)').forEach(o=>{o.classList.remove('cur');o.classList.add('gone');setTimeout(()=>o.remove(),1000)});
 const sp=document.createElement('span');sp.className='nm';sp.innerHTML=W[i][1].replace(/(\S+)$/,'<em class="gs">$1</em>');wn.append(sp);sp.style.fontSize='';
 const aw=wn.clientWidth;if(sp.scrollWidth>aw){sp.style.fontSize=(parseFloat(getComputedStyle(sp).fontSize)*aw/sp.scrollWidth*0.98)+'px'}
 requestAnimationFrame(()=>requestAnimationFrame(()=>sp.classList.add('cur')))}
function onScroll(){const vh=innerHeight,r=work.getBoundingClientRect(),span=Math.max(1,r.height-vh);
 /* r34: the desktop pin sticks at minus the heading height (--wtH), so the track only starts sliding once the pin has locked; before, it slid while the section was still scrolling up, which read as a diagonal move */const o=Math.min(span-1,parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--wtH'))||0);
 const q=Math.min(1,Math.max(0,(-r.top-o)/(span-o)));
 const max=track.scrollWidth-innerWidth;
 track.style.transform=`translate3d(${-q*max}px,0,0)`;
 if(wProg)wProg.style.width=(q*100)+'%';
 const center=innerWidth/2;let best=0,bd=1e9;
 cards.forEach((c,j)=>{const cr=c.getBoundingClientRect();const d=Math.abs(cr.left+cr.width/2-center);if(d<bd){bd=d;best=j}});
 if(matchMedia('(max-width:700px)').matches);else if(q>=.985)best=cards.length-1;else if(q<=.015)best=0;
 if(r.top<vh&&r.bottom>0)setCur(best)}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();setCur(0);
window.__wn=1;
{const cio=new IntersectionObserver(es=>es.forEach(e=>{const c=e.target;c.__vis=e.isIntersecting;const v=c.querySelector('video');if(v&&c.__vis&&!P()){v.preload='auto';ply(v)}}));cards.forEach(c=>cio.observe(c))}
(function(){const t=track,pg=wProg;const mq=matchMedia('(max-width:700px)');
 let tk=false;t.addEventListener('scroll',()=>{if(!mq.matches)return;const m=t.scrollWidth-t.clientWidth;if(pg&&m>0)pg.style.width=(t.scrollLeft/m*100)+'%';/* Round 11c (Dec 14, 2026): on phones the counter follows the swiped card, the one whose center is closest to the track center */if(tk)return;tk=true;requestAnimationFrame(()=>{tk=false;if(!mq.matches)return;const tr=t.getBoundingClientRect(),cx=tr.left+tr.width/2;let best=0,bd=1e9;[...t.children].forEach((c,j)=>{const cr=c.getBoundingClientRect();const d=Math.abs(cr.left+cr.width/2-cx);if(d<bd){bd=d;best=j}});setCur(best)})},{passive:true})})();
const f=()=>{root.style.setProperty('--trackH',track.clientHeight+'px')};f();addEventListener('resize',f,{passive:true});
const pp=document.getElementById('pp');
if(pp)pp.addEventListener('click',()=>setTimeout(()=>{if(P()){cards.forEach(c=>{const v=c.querySelector('video');if(v)v.pause()})}else{cards.forEach((c,j)=>{const v=c.querySelector('video');if(v&&live(c,j))ply(v)})}},0));
})();
})();
