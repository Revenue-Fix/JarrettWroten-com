/* Luxe concept motion: title lines rise, films settle, and a red aiming beam leaves the teal X in their logo, rides a teal sweep and lands on the real beam in their own footage, on a loop for as long as the page is open. */
(()=>{const g=window.gsap;if(!g)return;
 g.from('h1 .ln>span',{yPercent:110,duration:1.1,ease:'expo.out',stagger:.08,delay:.15});
 g.from('.sub,.go',{y:18,opacity:0,duration:1,ease:'expo.out',stagger:.1,delay:.55});
 g.from('.film video',{scale:1.12,duration:2.4,ease:'expo.out',stagger:.12});
 g.from('.film',{clipPath:'inset(100% 0 0 0)',duration:1.3,ease:'expo.inOut',stagger:.14});
 const hero=document.querySelector('.hero'),svg=document.querySelector('.sweep'),p=document.getElementById('sw'),c=document.getElementById('beam'),logo=document.querySelector('.logo img'),fa=document.querySelector('.fa'),vid=fa&&fa.querySelector('video');
 if(!p||!c||!logo||!fa)return;
 let L=1;
 function beamPt(){const r=fa.getBoundingClientRect(),w=r.width,h=r.height,s=Math.max(w/720,h/1280),W=720*s,H=1280*s;
  const op=getComputedStyle(vid).objectPosition.split(' ').map(v=>parseFloat(v)/100);return{x:r.left+(w-W)*op[0]+.298*W,y:r.top+(h-H)*op[1]+.552*H}}
 function layout(){const hr=hero.getBoundingClientRect(),lr=logo.getBoundingClientRect();
  const sx=lr.left-hr.left+lr.width*.56,sy=lr.top-hr.top+lr.height*.36,b=beamPt(),ex=b.x-hr.left,ey=b.y-hr.top;
  const phone=innerWidth<=760,dx=ex-sx,dy=ey-sy;
  const d=phone?`M${sx} ${sy} C ${sx+190} ${sy-10}, ${ex+150} ${ey-dy*.55}, ${ex} ${ey}`:`M${sx} ${sy} C ${sx+dx*.85} ${sy-40}, ${ex-20} ${sy+dy*.2}, ${ex} ${ey}`;
  p.setAttribute('d',d);L=p.getTotalLength();p.style.strokeDasharray=L;}
 layout();p.style.strokeDashoffset=L;
 addEventListener('resize',()=>{layout();p.style.strokeDashoffset=0});addEventListener('fitcta',()=>{layout();p.style.strokeDashoffset=0});
 g.to(p,{strokeDashoffset:0,duration:1.8,ease:'power2.inOut',delay:.4});
 const st={t:0},put=()=>{const q=p.getPointAtLength(st.t*L);c.setAttribute('cx',q.x);c.setAttribute('cy',q.y)};
 g.timeline({repeat:-1,delay:.6}).set(c,{opacity:1}).to(st,{t:1,duration:2.8,ease:'power2.inOut',onUpdate:put}).to(c,{opacity:0,duration:.5}).to(st,{t:0,duration:0,onComplete:put}).to({},{duration:1.4});
 g.to('.go',{boxShadow:'0 0 0 10px rgba(255,42,31,0)',startAt:{boxShadow:'0 0 0 0 rgba(255,42,31,.45)'},duration:1.6,repeat:-1,ease:'power2.out',delay:2});
})();
