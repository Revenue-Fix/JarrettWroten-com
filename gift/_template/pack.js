/* Speed To Lead Gift Pack, scan layout: copy buttons (text copied exactly as shown), Pause Animations, GA4 and Clarity events */
(function(){
var D=document,H=D.documentElement;
function fb(t){var a=D.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';D.body.appendChild(a);a.select();try{D.execCommand('copy');}catch(e){}D.body.removeChild(a);return Promise.resolve();}
function cp(t){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).catch(function(){return fb(t);});return fb(t);}
function track(name,params,ctag,cval){
 if(window.gtag)window.gtag('event',name,params||{});
 if(window.clarity){if(ctag&&cval)window.clarity('set',ctag,cval);window.clarity('event',name);}
}
/* textContent, so a message copies the same whether its details is open or closed; the subject line gets its own line */
function msgText(el){var t='';[].forEach.call(el.childNodes,function(n){t+=(n.nodeType===1&&n.classList.contains('sj'))?n.textContent+'\n':n.textContent;});return t.trim();}
var st=D.getElementById('cpst');
D.addEventListener('click',function(e){
 var b=e.target&&e.target.closest?e.target.closest('.cpy'):null;
 if(b){
  var id=b.getAttribute('data-c')||'',el=D.getElementById(id);if(!el)return;
  var k=b.closest('.msg'),lbl=k?(k.querySelector('.mk').textContent||'').trim():id;
  var sh=window.JW_SHOP||{},slug=sh.slug||location.pathname.replace(/^\/+|\/+$/g,'')||'gift';
  track('gift_copy_click',{message_id:id,message_label:lbl,shop_slug:slug,shop_name:sh.name||'',page_path:location.pathname},'copied_message',id);
  if(window.clarity)window.clarity('set','gift_copy','yes');
  cp(msgText(el)).then(function(){b.textContent='Copied';b.classList.add('ok');if(st)st.textContent=lbl+' copied';clearTimeout(b._t);b._t=setTimeout(function(){b.textContent='Copy';b.classList.remove('ok');if(st)st.textContent='';},1600);});
  return;
 }
 var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
 if(!a)return;
 var h=a.getAttribute('href')||'',sh2=window.JW_SHOP||{},slug2=sh2.slug||'gift';
 var n=/calendar\.google\.com|calendar\.app\.google|\/book\/?(#|$)/.test(h)?'book_call_click':h.indexOf('tel:')===0?'phone_click':h.indexOf('mailto:')===0?'email_click':'';
 if(n)track(n,{link_text:(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,80),shop_slug:slug2,shop_name:sh2.name||'',page_path:location.pathname});
});
var p=D.getElementById('pause');
if(p)p.addEventListener('click',function(){var on=p.getAttribute('aria-pressed')!=='true';p.setAttribute('aria-pressed',on?'true':'false');p.textContent=on?'Play Animations':'Pause Animations';H.classList.toggle('still',on);});
})();
