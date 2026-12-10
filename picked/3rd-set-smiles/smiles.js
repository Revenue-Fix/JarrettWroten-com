/* 3rd Set concept motion: title rises, the scoreboard fills set by set and Set 3 flips to gold on a loop, and the photo world pushes in slowly with hard cuts between Dr. Phillips and the real office. */
(()=>{const g=window.gsap;if(!g)return;
 g.from('h1 .ln>span',{yPercent:110,duration:1.1,ease:'expo.out',stagger:.09,delay:.2});
 g.from('.sub,.go',{y:18,opacity:0,duration:1,ease:'expo.out',stagger:.1,delay:.6});
 g.from('.cell',{y:14,opacity:0,duration:.8,ease:'expo.out',stagger:.18,delay:.1});
 const fl=document.querySelector('.flip');
 g.timeline({repeat:-1,delay:1.1}).to(fl,{rotateX:180,duration:.9,ease:'back.out(1.6)'}).to({},{duration:5}).to(fl,{rotateX:360,duration:.9,ease:'back.out(1.6)'}).set(fl,{rotateX:0}).to({},{duration:.6});
 const shots=[...document.querySelectorAll('.shot')],imgs=shots.map(s=>s.querySelector('img'));
 g.from('.world',{clipPath:'inset(0 0 0 100%)',duration:1.3,ease:'expo.inOut'});
 const tl=g.timeline({repeat:-1});const D=4.2;
 shots.forEach((s,i)=>{const t=i*D;
  tl.set(shots,{opacity:0},t).set(s,{opacity:1},t).fromTo(imgs[i],{scale:1.0},{scale:1.12,duration:D+.4,ease:'none'},t);});
})();
