/* Get Found + Get Picked template motion. Runs for everyone; the Pause button is the only stop, and it shows everything at once. */
(function(){
 var H=document.documentElement,on=function(){return !H.classList.contains('static')};
 /* reveals: lines rise and fix cards swap as they come into view */
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
 document.querySelectorAll('.m,.rise,.fix').forEach(function(el){io.observe(el)});
 /* the hero lines rise in order on load */
 document.querySelectorAll('.hero .m').forEach(function(el,i){setTimeout(function(){el.classList.add('in')},250+i*140)});
 /* the search card types the shop's own name, then shows their own Google profile with the problem in it */
 var card=document.getElementById('search');
 if(card){var q=card.querySelector('.q'),name=card.dataset.q,gen=0;
  function type(s,i,done){if(!on()){q.textContent=s;return done()}if(i>s.length)return done();q.textContent=s.slice(0,i);setTimeout(function(){type(s,i+1,done)},55+Math.random()*45)}
  function run(){var g=++gen;card.classList.add('wait');q.textContent='';
   setTimeout(function(){type(name,0,function(){
    setTimeout(function(){card.classList.remove('wait')},300);
    setTimeout(function(){if(g!==gen)return;if(on())run()},7400)})},600)}
  /* the search runs in the first seconds so the opening screen is never still */
  card.classList.remove('wait');setTimeout(function(){if(on())run()},1100);
  document.getElementById('pause').addEventListener('click',function(){setTimeout(function(){if(on())run();else{gen++;q.textContent=name;card.classList.remove('wait')}},0)});
 }
 /* a line that types itself the first time its screen opens */
 function typeLine(p){var s=p.dataset.t,sp=p.querySelector('span'),i=0;if(p.dataset.done)return;p.dataset.done=1;
  if(!on()){sp.textContent=s;return}sp.textContent='';setTimeout(function step(){if(!on()){sp.textContent=s;return}i++;sp.textContent=s.slice(0,i);if(i<s.length)setTimeout(step,38+Math.random()*30)},700)}
 /* the rebuilt homepage scrolls inside its frame as the visitor scrolls the page */
 document.querySelectorAll('.built').forEach(function(w){var v=w.querySelector('.s-view'),pg=w.querySelector('.s-page'),sc=w.querySelectorAll('.s-screen'),tr=w.querySelector('.s-track b'),n=sc.length;
  /* the frame pins under the bar while all its screens play, so every screen is seen whole */
  var run=document.createElement('div');run.className='s-run';w.parentNode.insertBefore(run,w);run.appendChild(w);
  function size(){var vh=innerHeight,b=document.getElementById('bar'),bh=b?b.offsetHeight:0,fh=w.offsetHeight;
   run.style.setProperty('--stick',Math.min(bh+16,Math.max(0,vh-fh-8))+'px');run.style.setProperty('--run',(fh+(n-1)*vh*.85+vh*.25)+'px')}
  function onScroll(){if(!on()){pg.style.removeProperty('--sy');sc.forEach(function(s){s.classList.add('on')});return}
   var r=run.getBoundingClientRect(),vh=innerHeight,h=v.clientHeight,st=parseFloat(run.style.getPropertyValue('--stick'))||0,span=Math.max(1,run.offsetHeight-w.offsetHeight);
   var p=Math.max(0,Math.min(1,(st-r.top)/span));var t=p*(n-1),i0=Math.min(n-2,Math.floor(t)),f=Math.max(0,Math.min(1,(t-i0-.35)/.3));f=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;var k=i0+f;
   pg.style.setProperty('--sy',(-k*h)+'px');if(tr)tr.style.setProperty('--ty',(p*199)+'%');
   sc.forEach(function(s,i){if(r.top<vh*.8&&k>=i-.9&&!s.classList.contains('on')){s.classList.add('on');s.querySelectorAll('.s-type').forEach(typeLine)}})}
  size();addEventListener('load',function(){size();onScroll()});addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',function(){size();onScroll()});onScroll();
 });
 /* header stays pinned so Pause is always in reach */
 var bar=document.getElementById('bar');
 /* jump links land right under the pinned bar, whatever its height */
 function pad(){document.documentElement.style.scrollPaddingTop=bar.offsetHeight+'px'}pad();addEventListener('resize',pad);
 /* smooth scroll, and the long ease back to the top */
 if(window.Lenis){var lenis=new Lenis({lerp:.1});window.lenis=lenis;(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0);
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=a.getAttribute('href');e.preventDefault();lenis.scrollTo(t==='#top'?0:t,{duration:1.8,easing:function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},offset:0})})})}
 /* copy buttons */
 document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.dataset.copy).textContent,l=b.textContent;
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Copied'},function(){b.textContent='Select and Copy'}).then(function(){setTimeout(function(){b.textContent=l},1800)})})});
 /* character count on the description */
 document.querySelectorAll('[data-count]').forEach(function(c){c.textContent=document.getElementById(c.dataset.count).textContent.length});
 /* the fixed Google card writes its description in once it's seen */
 var gd=document.querySelector('.gp-desc[data-full]');
 if(gd){var full=gd.dataset.full,started=false;gd.textContent=full;
  new IntersectionObserver(function(es,o){if(es[0].isIntersecting&&!started&&on()){started=true;o.disconnect();var i=0;gd.textContent='';(function step(){if(!on()){gd.textContent=full;return}i+=2;gd.textContent=full.slice(0,i);if(i<full.length)setTimeout(step,18)})()}},{threshold:.5}).observe(gd)}
 /* Pause: stop every moving part and show everything */
 var pb=document.getElementById('pause');
 pb.addEventListener('click',function(){var st=on();H.classList.toggle('static',st);pb.setAttribute('aria-pressed',st);pb.textContent=st?'Play Animations':'Pause Animations';
  if(st){document.querySelectorAll('.m,.rise,.fix').forEach(function(el){el.classList.add('in')});if(gd)gd.textContent=gd.dataset.full;document.querySelectorAll('.s-type').forEach(function(p){p.querySelector('span').textContent=p.dataset.t})}
  else{dispatchEvent(new Event('scroll'))}});
})();
