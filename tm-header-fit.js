/* Collapse the complete header menu instead of clipping its final labels. */
(function(){
 'use strict';var nav=document.querySelector('.head-nav'),head=document.querySelector('.sh-in'),frame=0;
 if(!nav||!head)return;
 function fit(){
  frame=0;document.documentElement.classList.remove('tm-header-compact');
  var css=getComputedStyle(nav);if(css.display==='none')return;
  var buttons=Array.from(nav.children),gap=parseFloat(css.columnGap)||0;
  var needed=buttons.reduce(function(sum,b){return sum+b.getBoundingClientRect().width;},0)+gap*Math.max(0,buttons.length-1);
  if(needed>nav.clientWidth+1||nav.scrollWidth>nav.clientWidth+1)document.documentElement.classList.add('tm-header-compact');
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(fit);}
 window.addEventListener('resize',schedule,{passive:true});
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(head);
 if(document.fonts)document.fonts.ready.then(schedule);schedule();
})();
