/* Spa name (Dec 11, 2026). A link like /?spa=Glow%20Aesthetics fills every [data-spa] with that spa's name,
   and the name carries to the next page in this tab. Text only (textContent), never HTML from the URL.
   With no name, the default text in the page stays, so no brackets ever show. */
(function(){
var D=document,K='jwSpa',n='';
function clean(s){return String(s||'').replace(/<[^>]*>/g,'').replace(/[\u0000-\u001f\u007f<>{}\[\]"\\]/g,'').replace(/\s+/g,' ').trim().slice(0,60)}
try{var q=new URLSearchParams(location.search);n=clean(q.get('spa')||q.get('shop'));if(n)sessionStorage.setItem(K,n);else n=clean(sessionStorage.getItem(K));}catch(e){}
if(!n)return;
[].forEach.call(D.querySelectorAll('[data-spa]'),function(el){el.textContent=n;el.title=n;el.classList.add('is-spa')});
})();
