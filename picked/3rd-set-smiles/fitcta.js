/* Keep the hero button at least 60px clear of the fixed Preview tag and Pause strip, even with large phone text.
   Steps, applied only while needed: on phones hide the subtitle, then let the footage shrink further, and as a last resort start the button below the first screen so it never sits under the strip. */
(function(){
  var d=document.documentElement,CLEAR=60,steps=['fit1','fit2'];
  function go(){return document.querySelector('.copy .go')}
  function bad(){var g=go();if(!g)return false;var r=g.getBoundingClientRect();if(r.top>=innerHeight)return false;return [].some.call(document.querySelectorAll('.tag,.pause'),function(t){var s=t.getBoundingClientRect();return r.left<s.right+16&&r.right>s.left-16&&r.bottom>s.top-CLEAR})}
  function fit(){
    var g=go();if(!g)return;
    d.classList.remove('fit1','fit2');g.style.marginTop='';
    for(var i=0;innerWidth<=760&&i<steps.length&&bad();i++)d.classList.add(steps[i]);
    if(bad()){var r=g.getBoundingClientRect();g.style.marginTop=(parseFloat(getComputedStyle(g).marginTop)+innerHeight-r.top+24)+'px'}
  }
  var q;function later(){clearTimeout(q);q=setTimeout(function(){fit();dispatchEvent(new Event('fitcta'))},120)}
  fit();addEventListener('load',later);addEventListener('resize',later);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
  if(window.ResizeObserver){var h1=document.querySelector('.copy h1');if(h1)new ResizeObserver(later).observe(h1)}
})();
