
(function thienMenhRefinement(){
 'use strict';
 var root=document.documentElement;
 var menu=document.getElementById('tmMoreMenu');
 var panel=document.getElementById('fairyPanel');
 var fab=document.getElementById('fairyFab');
 var active=document.querySelector('section.page.active');
 function syncPage(){
  active=document.querySelector('section.page.active');
  var tab=active?active.id.replace('page-',''):'la-so';
  root.classList.toggle('tm-inner',tab!=='la-so');
  document.querySelectorAll('[data-tm-go]').forEach(function(b){
   if(b.dataset.tmGo===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
 }
 document.querySelectorAll('section.page').forEach(function(el){
  new MutationObserver(syncPage).observe(el,{attributes:true,attributeFilter:['class']});
 });
 syncPage();
 document.querySelectorAll('[data-tm-go]').forEach(function(b){b.addEventListener('click',function(){
  var target=document.querySelector('nav.tabs button[data-tab="'+b.dataset.tmGo+'"]');
  if(target)target.click();
  menu.open=false;
  var heading=active&&active.querySelector('h2');
  if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
 });});
 document.addEventListener('click',function(e){if(menu.open&&!menu.contains(e.target))menu.open=false;});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
 // Measure the actual bottom bar instead of hard-coding a second mobile offset.
 function sizeAssistant(){
  var nav=document.querySelector('.mobile-nav');
  var navHeight=nav&&getComputedStyle(nav).display!=='none'?nav.getBoundingClientRect().height:0;
  var vv=window.visualViewport;
  var height=vv?vv.height:window.innerHeight;
  var keyboard=vv?Math.max(0,window.innerHeight-vv.height-vv.offsetTop):0;
  root.style.setProperty('--tm-vh',height+'px');
  root.style.setProperty('--tm-nav-bottom',(keyboard>100?0:navHeight)+'px');
  root.style.setProperty('--tm-keyboard',keyboard+'px');
 }
 var sizeRaf=0;
 function scheduleSize(){if(!sizeRaf)sizeRaf=requestAnimationFrame(function(){sizeRaf=0;sizeAssistant();});}
 window.addEventListener('resize',scheduleSize,{passive:true});
 if(window.visualViewport){visualViewport.addEventListener('resize',scheduleSize,{passive:true});visualViewport.addEventListener('scroll',scheduleSize,{passive:true});}
 sizeAssistant();
 var returnTarget=null;
 document.addEventListener('click',function(e){var b=e.target.closest('#fairyFab,#mobileFairy');if(b)returnTarget=b;},true);
 function syncFairy(){
  if(!panel||!fab)return;
  var open=!panel.hidden;
  fab.dataset.panelOpen=String(open);
  fab.setAttribute('aria-expanded',String(open));
  var mobile=document.getElementById('mobileFairy');
  if(mobile){mobile.setAttribute('aria-expanded',String(open));mobile.setAttribute('aria-controls','fairyPanel');}
  sizeAssistant();
  if(!open&&returnTarget&&returnTarget.isConnected){returnTarget.focus({preventScroll:true});returnTarget=null;}
 }
 if(panel){new MutationObserver(syncFairy).observe(panel,{attributes:true,attributeFilter:['hidden']});syncFairy();}
 // Persist only the visual theme preference; leave all profile/storage keys unchanged.
 var theme=document.getElementById('themeToggle');
 try{var saved=localStorage.getItem('tm_ui_theme');if(saved==='light')root.setAttribute('data-theme','light');}catch(e){}
 if(theme){
  var light=root.getAttribute('data-theme')==='light';theme.textContent=light?'☀':'☾';theme.setAttribute('aria-pressed',String(light));
  theme.addEventListener('click',function(){try{localStorage.setItem('tm_ui_theme',root.getAttribute('data-theme')==='light'?'light':'dark');}catch(e){}});
 }
 document.querySelectorAll('img').forEach(function(img){img.decoding='async';});
 var hero=document.querySelector('.hero>img');if(hero){hero.loading='eager';hero.fetchPriority='high';}
})();

