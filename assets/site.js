(function(){
 var bar=document.getElementById('bar'),m=document.getElementById('menu');
 m.onclick=function(){var x=bar.classList.toggle('open');m.setAttribute('aria-expanded',x)};
 document.getElementById('nav').onclick=function(){bar.classList.remove('open');m.setAttribute('aria-expanded',false)};
 document.querySelectorAll('.cp').forEach(function(c){c.onclick=function(){
  var t=c.previousElementSibling.textContent.replace(/^\$ /gm,'');
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){c.textContent='Copied'},function(){c.textContent='Press Ctrl+C'});
  setTimeout(function(){c.textContent='Copy'},1600)}});
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.1});
  document.querySelectorAll('.sec h2,.sec .body').forEach(function(el){el.classList.add('rv');io.observe(el)})}
 var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},4000);
 fetch('https://explorer.qbtc-core.org/api/get_info',{signal:ctl.signal}).then(function(r){return r.json()}).then(function(d){
  if(d&&d.current_height){document.getElementById('stxt').textContent='Block '+Number(d.current_height).toLocaleString('en-US');document.getElementById('sdot').className='dot on'}
 }).catch(function(){}).finally(function(){clearTimeout(to)});
})();