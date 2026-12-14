/* Booked, Picked, Found demo. Motion always on (no reduced motion branch); one Pause control. */
(function(){
var D=document,H=D.documentElement,W=window;
if(!W.gsap||!W.Lenis){return;} /* no libs: the page stays in plain readable flow */
H.classList.add('js');
var g=W.gsap,E='expo.out';
var beats=[].slice.call(D.querySelectorAll('.beat'));
var stages=beats.map(function(b){return b.querySelector('.stage');});
var GN=7;/* gift v3 (Dec 13, 2026, Jarrett TASK2): seven gift beats (hero, quick win, texts, emails, past clients, DIY vs. Done-For-You, setup and compliance accordions), then the trimmed demo (quote, Not Alone, Get Booked, three steps, ask) */
var FAST=function(i){return i>=2&&i<=4;}; /* Dec 11, 2026 (Jarrett): only the texts and emails scenes scroll faster; every other scene keeps its original length and fade */
var RI=6; /* the accordion beat: its length grows with whatever is open */
var LEN=[0.3,1.4,1.7,2.2,1.8,1.5,1.7,1.2,1.9,1.5,1.5,1.2].map(function(l,i){return FAST(i)?Math.max(.7,Math.round(l*42)/100):l;}); /* scroll per beat, in screens; kept scenes keep their Dec 11 lengths */
var vh=0,starts=[],ends=[],total=0,W_=0,lenis=null,paused=false,lastW=0,cur=0;
function $(s,r){return (r||D).querySelector(s);} function $$(s,r){return [].slice.call((r||D).querySelectorAll(s));}
function clamp(v){return v<0?0:v>1?1:v;} function sm(t){t=clamp(t);return t*t*(3-2*t);}

var fx=[];
/* ---------- per beat scroll timelines (normalized) ---------- */
var tls=[];
function T(){var t=g.timeline({paused:true,defaults:{ease:'power2.out'}});tls.push(t);return t;}
/* gift r1: gift hero builds on load (like the demo opening), then drifts on the way out; each pack beat brings its cards in one after another */
g.timeline({repeat:-1,delay:1}).set('.bg1 .g1,.bg1 .g3',{opacity:0,y:10}).set('.bg1 .g2',{opacity:0}).set('.bg1 .msd:first-child',{opacity:0})
 .to('.bg1 .msd:first-child',{opacity:1,duration:.5,ease:E},.2).to('.bg1 .g1',{opacity:1,y:0,duration:.7,ease:E},1.4)
 .to('.bg1 .g2',{opacity:1,duration:.5,ease:E},3.2).to('.bg1 .g3',{opacity:1,y:0,duration:.7,ease:E},4.2)
 .to('.bg1 .ph-in > *',{opacity:0,duration:.5,ease:'power2.in'},8).to({},{duration:.4});
g.timeline({delay:.05}).from('.bg1 .ph',{y:40,opacity:0,duration:1,ease:E},.3).from('.bg1 .gprev',{y:12,opacity:0,duration:.8,ease:E},.55).from('.bg1 .h2 .ln',{y:60,opacity:0,duration:.9,ease:E,stagger:.1},0).from('.bg1 .sub,.bg1 .gown',{y:20,opacity:0,duration:.8,ease:E},1.3).from('.bg1 .cue',{opacity:0,duration:1,ease:E},.9);
T().to('.bg1 .h2',{y:-30,duration:1},0).to('.bg1 .sub',{y:-16,duration:1},0);

/* gift v3 quick win: the bright panel lands, the location pages fill in, a light sweep crosses it */
var fxMiss=$$('.bg-fix .fx-miss');
T().from('.bg-fix .fx-box',{y:40,opacity:0,duration:.14},0)
   .from('.bg-fix .fx-eb,.bg-fix .fx-h,.bg-fix .fx-p,.bg-fix .fx-do,.bg-fix .fx-why',{y:20,opacity:0,duration:.1,stagger:.04},.06)
   .from('.bg-fix .fx-col',{y:30,opacity:0,duration:.12,stagger:.05},.12)
   .from('.bg-fix .fx-c:not(.fx-miss),.bg-fix .fx-none',{x:-10,opacity:0,duration:.06,stagger:.012},.2)
   .fromTo('.bg-fix .fx-box',{'--sh':'-120%'},{'--sh':'120%',duration:.3,ease:'power1.inOut'},.3)
   .to({},{duration:.3});
/* the fix, on a loop: each missing partner fills gold, holds, then clears */
var fxLoop=g.timeline({repeat:-1,repeatDelay:1.2,delay:1});
fxLoop.to(fxMiss,{'--fill':1,color:'#17130a',duration:.6,ease:E,stagger:.18},1.4).to({},{duration:2.4}).to(fxMiss,{'--fill':0,color:'rgba(23,19,10,.45)',duration:.5,ease:'power2.in'});
['.bg2','.bg3','.bg4'].forEach(function(b){var t=T();if(b==='.bg2')t.from('.bg2 .gr-lede,.bg2 .bl-sw',{y:16,opacity:0,duration:.05,stagger:.01},.01);t.from(b+' .h2',{y:24,opacity:0,duration:.04},0).from(b+' .gpk > *',{y:24,opacity:0,duration:.06,stagger:.01},.02).to({},{duration:.75});});
/* gift v3 DIY vs. Done-For-You: the line draws across the card, the checks draw one by one, then the button */
T().from('.bg-diy .h2',{y:40,opacity:0,duration:.12},0).from('.bg-diy .dy-p',{y:24,opacity:0,duration:.12},.08)
   .from('.bg-diy .dy-card',{y:40,opacity:0,duration:.14},.1).fromTo('.bg-diy .dy-card',{'--ln':0},{'--ln':1,duration:.24,ease:'power2.inOut'},.18)
   .from('.bg-diy .dy-ul li',{x:-20,opacity:0,duration:.08,stagger:.07},.26).fromTo('.bg-diy .dy-ul li',{'--ck':24},{'--ck':0,duration:.1,stagger:.07},.3)
   .from('.bg-diy .dy-btn',{y:16,opacity:0,duration:.1},.5).from('.bg-diy .dy-m',{opacity:0,duration:.08},.58).to({},{duration:.3});
/* gift v3 accordions: closed by default; the open content rides up through its window as you scroll, with no inner scrollbar */
var GRr=$('.bg-rules .gr-run'),GRw=$('.bg-rules .gr-win'),GRo=0,GRt=0,GRk=0,GRp0=0;
T().from('.bg-rules .h2',{y:24,opacity:0,duration:.04},0).from('.bg-rules .ac',{y:24,opacity:0,duration:.05,stagger:.01},.01)
   .to({},{duration:.84,ease:'none',onUpdate:function(){var lp=this.progress();GRt=lp<=GRp0?(GRp0>0?GRk*lp/GRp0:0):GRk+(GRo-GRk)*(lp-GRp0)/(1-GRp0);if(GRr)GRr.style.transform='translate3d(0,'+(-GRt).toFixed(1)+'px,0)';}},.08).to({},{duration:.08});
/* quote: the line rises, the name follows */
T().from('.bqt .qt-c',{y:50,opacity:0,duration:.18},0).from('.bqt .qt-a',{y:16,opacity:0,duration:.12},.16).to({},{duration:.4});
/* not alone: four sourced numbers count up */
var cns=$$('.bs .cn');
T().from('.bs .h2',{y:40,opacity:0,duration:.12},0)
   .from('.bs .sub',{y:20,opacity:0,duration:.1},.08)
   .from('.bs .sc',{y:50,opacity:0,duration:.14,stagger:.07},.2);
cns.forEach(function(c,i){var to=+c.getAttribute('data-to'),o={v:0};tls[tls.length-1].to(o,{v:to,duration:.26,ease:'power1.out',onUpdate:function(){c.textContent=Math.round(o.v);}},.24+i*.07);});
tls[tls.length-1].from('.bs .sc-s',{opacity:0,duration:.08,stagger:.05},.5).to({},{duration:.22});
/* 5 booked: the missed call turns into a booking, then a review */
T().from('.b5 .h2',{y:40,opacity:0,duration:.12},0)
   .from('.b5 .ph',{y:50,opacity:0,duration:.14},.04)
   .from('.b5 .msd',{opacity:0,y:10,duration:.06},.12)
   .to('.b5 .t1',{opacity:1,y:0,duration:.07},.2)
   .to('.b5 .t2',{opacity:1,y:0,duration:.07},.3)
   .to('.b5 .t3',{opacity:1,scale:1,duration:.07,ease:'back.out(2)'},.4)
   .to('.b5 .t4',{opacity:1,y:0,duration:.07},.52)
   .to('.b5 .t5',{opacity:1,duration:.07},.6)
   .from('.b5 .sub',{y:24,opacity:0,duration:.12},.24)
   .to({},{duration:.22});
/* tease: the three offers, in order */
T().from('.bt .h2',{y:40,opacity:0,duration:.12},0)
   .from('.bt .of',{y:50,opacity:0,duration:.14,stagger:.09},.1)
   .from('.bt .of-n',{opacity:0,scale:.7,duration:.1,stagger:.09},.16)
   .to({},{duration:.3});
/* 7 ask: the gold line draws round the button */
var rect=$('.cta-r'),svg=$('.cta-svg'),btn=$('#cta'),rlen=1;
function sizeCta(){var w=btn.offsetWidth+14,h=btn.offsetHeight+14;svg.setAttribute('width',w);svg.setAttribute('height',h);svg.setAttribute('viewBox','0 0 '+w+' '+h);
 rect.setAttribute('x',.8);rect.setAttribute('y',.8);rect.setAttribute('width',w-1.6);rect.setAttribute('height',h-1.6);var rr=Math.min((h-1.6)/2,40);rect.setAttribute('rx',rr);rect.setAttribute('ry',rr);
 rlen=2*(w+h);try{if(rect.getTotalLength){var L=rect.getTotalLength();if(L>0)rlen=L;}}catch(e){}rect.style.strokeDasharray=rlen;}
sizeCta();
T().from('.b7 .h2 .ln',{y:50,opacity:0,duration:.16,stagger:.06},0)
   .from('.b7 .sub',{opacity:0,y:20,duration:.12},.2)
   .fromTo(rect,{strokeDashoffset:function(){return rlen;}},{strokeDashoffset:0,duration:.32,ease:'power2.inOut'},.24)
   .from(btn,{opacity:0,scale:.96,duration:.14},.44)
   .from('.cta-note',{opacity:0,y:10,duration:.12},.5).from('.b7 .ftr',{opacity:0,duration:.14},.54).to({},{duration:.2});

/* ---------- layout + render ---------- */
var track=$('#track');
function layout(){vh=H.clientHeight;W_=.42*vh;var y=0;starts=[];ends=[];
  if(GRr&&GRw){GRo=Math.max(0,GRr.scrollHeight-GRw.clientHeight);LEN[RI]=Math.max(1.7,.7+1.3*GRo/vh);}
  LEN.forEach(function(l){starts.push(y);y+=l*vh;ends.push(y);});total=y;track.style.height=(total+vh)+'px';}
function render(y){if(paused)return;var n=stages.length;
  for(var i=0;i<n;i++){
    var h2=(FAST(i)?.3*vh:W_)/2,en=i===0?1:sm((y-starts[i])/h2),ex=i===n-1?1:1-sm((y-(ends[i]-h2))/h2);
    var o=Math.min(en,ex),s=en<1?.94+.06*en:(ex<1?1+.06*(1-ex):1),st=stages[i];
    if(o<=.001){if(st._v!==0){st.style.visibility='hidden';st.style.opacity=0;st._v=0;}fx.forEach(function(f){if(f.i===i&&f.on){f.on=false;f.t.pause(0);}});continue;}
    st.style.visibility='visible';st.style.opacity=o;st.style.transform=s===1?'':'scale('+s+')';st._v=1;
    tls[i].progress(clamp((y-starts[i])/(FAST(i)?Math.max(.05*vh,(ends[i]-starts[i])-h2-.1*vh):(ends[i]-starts[i])*.86)));
    if(o>.5){cur=i;fx.forEach(function(f){if(f.i===i&&!f.on){f.on=true;f.t.restart();}});}}
}
/* r3 B2-1 (Blind Review r2): a scroll that stops between scenes, or early in a scene while its content is still building in, used to rest on a near black screen.
   When scrolling rests, the scene nearest that resting point comes fully in and its build finishes, within about 400ms. Any scroll hands control straight back to render(). */
var SETTLE_FLOOR=[0,.75,.75,.75,.75,.75,.75,.75,.75,.75,.75,.75],IDLE_MS=60,settled=false,idleT=0,settleTw=[],lastY=-1;
function killSettle(){settleTw.forEach(function(t){t.kill();});settleTw=[];}
function sceneP(i,y){var h2=(FAST(i)?.3*vh:W_)/2;return clamp((y-starts[i])/(FAST(i)?Math.max(.05*vh,(ends[i]-starts[i])-h2-.1*vh):(ends[i]-starts[i])*.86));}
function settle(){if(paused)return;var y=W.scrollY||0,n=stages.length,k=0,bd=1e9;
  for(var i=0;i<n;i++){var m=(starts[i]+ends[i])/2,d=Math.abs(y-m);if(d<bd){bd=d;k=i;}}
  var rides=false;for(var q=0;q<n;q++)if(beats[q].id==="g-rules"&&GRo>0&&y>=starts[q]&&y<=ends[q]){k=q;rides=true;} /* inside the accordion scene its open rules ride on scroll: that scene comes fully in, its ride position is never touched */
  killSettle();settled=true;
  for(var j=0;j<n;j++){var st=stages[j];
    if(j===k){st.style.visibility='visible';st._v=1;settleTw.push(g.to(st,{opacity:1,scale:1,duration:.3,ease:'power2.out',overwrite:true}));
      if(j!==0){var p=sceneP(j,y);var tg=Math.max(p,rides?.08:SETTLE_FLOOR[j]);if(tls[j].progress()<tg-.01)settleTw.push(g.to(tls[j],{progress:tg,duration:.32,ease:'power2.out'}));}
      fx.forEach(function(f){if(f.i===j&&!f.on){f.on=true;f.t.restart();}});
    }else if(st._v!==0){settleTw.push(g.to(st,{opacity:0,duration:.22,ease:'power2.out',overwrite:true,onComplete:(function(s){return function(){if(settled){s.style.visibility='hidden';s._v=0;}};})(st)}));}}}
/* any layout change or programmatic scroll (accordion toggle, resize, fonts, skip link) re-renders where the reader is and then settles like any other stop */
function reflow(y){if(settled){settled=false;killSettle();}render(y);lastY=W.scrollY||0;clearTimeout(idleT);idleT=setTimeout(settle,IDLE_MS);}
function onScrollIdle(){var y=W.scrollY||0;if(y===lastY)return;clearTimeout(idleT);lastY=y;if(settled){settled=false;killSettle();render(y);}idleT=setTimeout(settle,IDLE_MS);}
W.addEventListener('scroll',onScrollIdle,{passive:true});
function startLenis(){lenis=new Lenis({lerp:.1,smoothWheel:true,wheelMultiplier:1});
  lenis.on('scroll',function(e){if(settled&&Math.abs(e.scroll-(W.scrollY||0))<.5&&Math.abs(e.scroll-lastY)<.5){hdr(e.direction,e.scroll);return;}if(settled){settled=false;killSettle();}render(e.scroll);hdr(e.direction,e.scroll);});}
var hd=$('#hdr');function hdr(){hd.classList.remove('up');}
/* r34a16: publish the header's real rendered height so stages clear it (the button can change height with fonts and width) */
(function(){function setH(){H.style.setProperty('--hdrH',Math.ceil(hd.getBoundingClientRect().height)+'px');}setH();addEventListener('resize',setH,{passive:true});addEventListener('load',setH);document.fonts&&document.fonts.ready.then(setH);if('ResizeObserver' in window)new ResizeObserver(setH).observe(hd);})();
/* r34a16: on short phone screens each beat's content scales down just enough to sit between the header and the Pause button (never below 0.72); the booking button itself never scales */
(function(){var mq=matchMedia('(max-width:760px)'),ss=[].slice.call(document.querySelectorAll('.stage'));
function nat(st){var top=1e9,bot=-1e9;[].forEach.call(st.children,function(c){var cs=getComputedStyle(c);if(cs.position==='absolute'||cs.position==='fixed'||cs.display==='none')return;var t=c.offsetTop,b=t+Math.max(c.offsetHeight,c.scrollHeight);if(t<top)top=t;if(b>bot)bot=b;});return bot>top?bot-top:0;}
function fit(){ss.forEach(function(st){st.style.removeProperty('--fz');});if(!mq.matches)return;
 ss.forEach(function(st){if(st.parentNode.classList.contains('bg-rules'))return;var cs=getComputedStyle(st),av=(H.classList.contains('static')?innerHeight:st.clientHeight)-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),n=nat(st);
  var fx=0;[].forEach.call(st.querySelectorAll(':scope > .cta-wrap'),function(c){fx+=c.offsetHeight;});if(n>av&&av>fx){st.style.setProperty('--fz',Math.max(.72,Math.floor((av-fx)/(n-fx)*98)/100));}});}
window.__fit=fit;var tm;function q(){clearTimeout(tm);tm=setTimeout(fit,60);}
fit();addEventListener('resize',q,{passive:true});addEventListener('load',fit);document.fonts&&document.fonts.ready.then(fit);if('ResizeObserver' in window)new ResizeObserver(q).observe(hd);
var pb=document.getElementById('pause');pb&&pb.addEventListener('click',function(){setTimeout(fit,30)});})();/* r34a11: header and its booking button float, always visible */
g.ticker.add(function(t){if(lenis)lenis.raf(t*1000);});g.ticker.lagSmoothing(0);
layout();startLenis();render(W.scrollY||0);lastW=W.innerWidth;
addEventListener('load',function(){if(paused)return;layout();reflow(lenis?lenis.scroll:W.scrollY);});document.fonts&&document.fonts.ready.then(function(){if(paused)return;layout();reflow(lenis?lenis.scroll:W.scrollY);});
W.addEventListener('resize',function(){var w=W.innerWidth;if(w===lastW&&Math.abs(H.clientHeight-vh)<120)return;lastW=w;if(paused)return;layout();sizeCta();reflow(lenis?lenis.scroll:W.scrollY);});


/* gift v3 accordions: after one opens or closes, re-measure the beat and keep the tapped header where it was on screen */
W.__acChange=function(btn){if(paused){return;}var keep=GRt,y0=W.scrollY||0;layout();
  /* the reader stays exactly where they are: the rules ride picks up from this scroll position with the content where it already sits */
  var pr=sceneP(RI,y0);GRk=Math.min(keep,GRo);GRp0=Math.max(0,Math.min(1,(pr-.08)/.84));
  reflow(y0);};
/* in page jumps (skip link) */
function goBeat(i){if(paused){beats[i].scrollIntoView();return;}var y=i===0?0:starts[i]+.55*(ends[i]-starts[i]);if(i===beats.length-1)y=total;
  lenis.scrollTo(y,{duration:1.6,easing:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}});}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var el=D.getElementById(a.getAttribute('href').slice(1));var i=beats.indexOf(el&&el.closest('.beat'));if(i<0)return;e.preventDefault();goBeat(i);setTimeout(function(){btn.focus({preventScroll:true});},1700);});});

/* ---------- Pause animations (WCAG 2.2.2): shows everything as plain screens ---------- */
var pb=$('#pause');
pb.addEventListener('click',function(){
  if(!paused){var at=Math.max(cur,0);paused=true;H.classList.add('static');pb.setAttribute('aria-pressed','true');pb.textContent='Play Animations';
    g.globalTimeline.pause();tls.forEach(function(t){t.progress(1);});fx.forEach(function(f){f.on=true;f.t.progress(1).pause();});
    fxMiss.forEach(function(x){x.style.removeProperty('--fill');x.style.color='';});
    if(lenis){lenis.destroy();lenis=null;}
    stages.forEach(function(s){s.style.cssText='';s._v=undefined;});hd.classList.remove('up');
    beats[at].scrollIntoView();cur=at;
  }else{var at2=0,y=W.scrollY;beats.forEach(function(b,i){if(b.offsetTop<=y+H.clientHeight/2)at2=i;});
    paused=false;H.classList.remove('static');pb.setAttribute('aria-pressed','false');pb.textContent='Pause Animations';
    stages.forEach(function(s){s._v=undefined;});g.globalTimeline.resume();layout();startLenis();var ty=at2===0?0:starts[at2]+.55*(ends[at2]-starts[at2]);
    W.scrollTo(0,ty);lenis.scrollTo(ty,{immediate:true});reflow(ty);}
});
W.__dd={render:render,starts:function(){return starts;},ends:function(){return ends;},total:function(){return total;}};
})();
