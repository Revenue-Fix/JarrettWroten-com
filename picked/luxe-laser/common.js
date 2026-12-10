/* Get Picked concepts: video start helper and Pause control. Motion runs for everyone; Pause is the only stop. */
window.ply=function(v){if(!v)return;v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');
 if(document.documentElement.classList.contains('static'))return;
 const p=v.play();if(p&&p.catch)p.catch(()=>{const go=()=>{v.play().catch(()=>{});['pointerdown','touchstart','scroll','keydown'].forEach(e=>removeEventListener(e,go,true))};['pointerdown','touchstart','scroll','keydown'].forEach(e=>addEventListener(e,go,{capture:true,passive:true}))})};
(()=>{const b=document.getElementById('pause'),h=document.documentElement;if(!b)return;
 b.addEventListener('click',()=>{const on=!h.classList.contains('static');h.classList.toggle('static',on);b.setAttribute('aria-pressed',on);b.textContent=on?'Play Animations':'Pause Animations';
  document.querySelectorAll('video').forEach(v=>on?v.pause():ply(v));if(window.gsap)on?gsap.globalTimeline.pause():gsap.globalTimeline.resume();});
 document.querySelectorAll('video').forEach(ply);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)document.querySelectorAll('video').forEach(v=>v.paused&&ply(v))});
})();
