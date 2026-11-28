/* Native CSS artwork motion; no GIF/video, no continuous JS animation loop. */
(function(){
 'use strict';
 var cards=Array.from(document.querySelectorAll('.feat-grid .feat-card'));
 cards.forEach(function(card,i){var image=card.querySelector('.fc-img');if(!image)return;var magic=document.createElement('span');magic.className='fc-magic';magic.setAttribute('aria-hidden','true');image.appendChild(magic);card.style.setProperty('--fc-delay',(-i*1.3)+'s');});
 // Decorative gold stays inside the shop card and shares its visibility pause.
 var shopCard=document.querySelector('.feat-grid .fc-shop-wide');
 if(shopCard){
  var rain=document.createElement('span');rain.className='fc-gold-rain';rain.setAttribute('aria-hidden','true');
  var coin='<svg viewBox="0 0 36 40" fill="none" focusable="false"><ellipse cx="19" cy="21" rx="13" ry="16" fill="#9b651e"/><ellipse cx="16" cy="19" rx="13" ry="16" fill="#edc366" stroke="#ffe5a2" stroke-width="1.4"/><ellipse cx="16" cy="19" rx="9.5" ry="12.2" stroke="#a9772b" stroke-width="1.2"/><path d="M12 14h8v10h-8z" fill="#6c491d" stroke="#ffe1a0" stroke-width="1.3"/><path d="M8 11c2-4 6-6 9-5" stroke="#fff0bf" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var ingot='<svg viewBox="0 0 48 36" fill="none" focusable="false"><path d="M3 10c4 1 7 4 10 8h22c3-4 6-7 10-8l-5 14c-8 10-24 10-32 0Z" fill="#c99435" stroke="#f6d88e" stroke-width="1.2"/><path d="M3 10c7 2 12 5 21 5s14-3 21-5c-3 8-11 12-21 12S6 18 3 10Z" fill="#ffe09a"/><ellipse cx="24" cy="14" rx="10" ry="7" fill="#edb950" stroke="#ffe8b0" stroke-width="1.2"/><path d="M17 12c2-3 6-4 9-3M12 25c6 4 16 5 24 0" stroke="#fff0bc" stroke-width="1.5" stroke-linecap="round"/></svg>';
  [7,25,48,71,91,16,38,61,82].forEach(function(left,i){
   var drop=document.createElement('span');drop.className='fc-gold-drop';
   drop.style.cssText='left:'+left+'%;--gold-duration:'+(9+i%4*1.6)+'s;--gold-delay:'+(-i*2.7-1.8)+'s;--gold-drift:'+(i%2?'-18px':'22px')+';--gold-angle:'+(i%2?-24:22)+'deg;--gold-opacity:'+(i%3===0?'.23':'.17')+';--gold-size:'+(i%3===0?'34px':'23px');
   drop.innerHTML=i%3===0?ingot:coin;rain.appendChild(drop);
  });
  shopCard.insertBefore(rain,shopCard.firstChild);
 }
 if('IntersectionObserver' in window){var observer=new IntersectionObserver(function(entries){entries.forEach(function(e){e.target.classList.toggle('fc-motion-active',e.isIntersecting);});},{threshold:.08});cards.forEach(function(c){observer.observe(c);});}
 else cards.forEach(function(c){c.classList.add('fc-motion-active');});
 function visibility(){document.documentElement.classList.toggle('tm-home-paused',document.hidden);}document.addEventListener('visibilitychange',visibility);visibility();
 var fine=matchMedia('(hover:hover) and (pointer:fine)'),reduced=matchMedia('(prefers-reduced-motion:reduce)'),active=null,frame=0,px=0,py=0;
 cards.forEach(function(card){card.addEventListener('pointermove',function(e){if(!fine.matches||reduced.matches||document.documentElement.classList.contains('rm'))return;active=card;px=e.clientX;py=e.clientY;if(frame)return;frame=requestAnimationFrame(function(){frame=0;if(!active)return;var r=active.getBoundingClientRect();active.style.setProperty('--fc-light-x',Math.round((px-r.left)/r.width*100)+'%');active.style.setProperty('--fc-light-y',Math.round((py-r.top)/r.height*100)+'%');});},{passive:true});card.addEventListener('pointerleave',function(){if(active===card)active=null;card.style.removeProperty('--fc-light-x');card.style.removeProperty('--fc-light-y');});});
})();
