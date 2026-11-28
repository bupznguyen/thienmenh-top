/* Small progressive enhancements. Content is visible without this script. */
(function(){
 'use strict';
 var head=document.querySelector('.site-head');
 function syncNavigationSize(){var root=document.documentElement;root.style.setProperty('--tm-viewport-width',root.clientWidth+'px');if(head)root.style.setProperty('--tm-header-height',head.getBoundingClientRect().height+'px');}
 syncNavigationSize();window.addEventListener('resize',syncNavigationSize,{passive:true});
 if(head&&'ResizeObserver' in window)new ResizeObserver(syncNavigationSize).observe(head);
 var meter=document.createElement('div');meter.className='tm-scroll-meter';meter.setAttribute('aria-hidden','true');document.body.appendChild(meter);
 var top=document.createElement('button');top.type='button';top.className='tm-top';top.textContent='↑';top.setAttribute('aria-label','Về đầu trang');document.body.appendChild(top);
 var frame=0;
 function update(){frame=0;var y=window.scrollY||0,total=document.documentElement.scrollHeight-window.innerHeight;meter.style.transform='scaleX('+(total>0?Math.min(1,y/total):0)+')';top.classList.toggle('show',y>650);document.documentElement.classList.toggle('tm-scrolled',y>20);}
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});update();
 top.addEventListener('click',function(){window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.contains('rm')?'auto':'smooth'});});
 var fine=matchMedia('(hover:hover) and (pointer:fine)'),motion=matchMedia('(prefers-reduced-motion:reduce)');
 var active=null,spotFrame=0,px=0,py=0;
 document.addEventListener('pointermove',function(e){
  if(!fine.matches||motion.matches||document.documentElement.classList.contains('rm'))return;
  var card=e.target.closest('.info-box,.guide-card,.tm-star-item');
  if(active!==card){if(active)active.classList.remove('tm-spotlight');active=card;if(active)active.classList.add('tm-spotlight');}
  if(!active)return;px=e.clientX;py=e.clientY;
  if(!spotFrame)spotFrame=requestAnimationFrame(function(){spotFrame=0;if(!active)return;var r=active.getBoundingClientRect();active.style.setProperty('--tm-x',(px-r.left)+'px');active.style.setProperty('--tm-y',(py-r.top)+'px');});
 },{passive:true});
 document.addEventListener('input',function(e){if(!e.target.matches('[data-star-search]'))return;var guide=e.target.closest('.tm-star-guide'),q=normalize(e.target.value),count=0;guide.querySelectorAll('.tm-star-item').forEach(function(item){var show=normalize(item.textContent).indexOf(q)>=0;item.hidden=!show;if(show)count++;});var empty=guide.querySelector('.tm-star-empty');if(empty)empty.hidden=count>0;});
 function normalize(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');}
})();
