/* Browser history for the existing section-based UI; all original handlers remain active. */
(function(){
 'use strict';
 var restoring=false,timer=0,mode='',current=null,index=0,mobileForm=false;
 var detailIds={'con-giap':'zodiacDetail','hoang-dao':'astroDetail','hoa-giap':'hgDetail','kien-thuc':'knowledgeReader','shop':'shopDetail'};
 function same(a,b){return a&&b&&a.page===b.page&&a.mode===b.mode&&a.entry===b.entry;}
 function read(){
  var el=document.querySelector('section.page.active'),page=el?el.id.slice(5):'la-so',detail=document.getElementById(detailIds[page]);
  var entry=detail&&(page==='hoa-giap'?!detail.hidden:detail.classList.contains('show'))?detail.dataset.entry||'':'';
  return {page:page,mode:page==='la-so'?mode:'',entry:entry};
 }
 function url(r){return '#page-'+r.page+(r.mode?'/'+r.mode:r.entry?'/item/'+encodeURIComponent(r.entry):'');}
 function parse(){
  var parts=location.hash.replace(/^#page-/,'').split('/'),page=parts[0];
  if(!document.getElementById('page-'+page))return null;
  var entry='';try{if(parts[1]==='item')entry=decodeURIComponent(parts[2]||'');}catch(e){}
  return {page:page,mode:page==='la-so'&&/^(form|discover)$/.test(parts[1])?parts[1]:'',entry:entry};
 }
 function savePosition(){if(restoring||!current||!history.state||!history.state.tmRoute)return;var st=Object.assign({},history.state,{y:window.scrollY});history.replaceState(st,'',location.href);}
 var scrollTimer=0;window.addEventListener('scroll',function(){clearTimeout(scrollTimer);scrollTimer=setTimeout(savePosition,140);},{passive:true});
 function sync(r){
  var key=r.page==='la-so'?(r.mode==='form'?'la-so-form':r.mode==='discover'?'discover':'la-so'):r.page;
  document.querySelectorAll('[data-hnav]').forEach(function(b){var on=b.dataset.hnav===key;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  var homes=document.querySelectorAll('[data-mtab="la-so"]');homes.forEach(function(b,i){b.classList.toggle('active',r.page==='la-so'&&(r.mode==='form'?i===1:i===0));});
  var nav=document.querySelector('nav.tabs');if(nav&&innerWidth<900){var selected=Array.from(nav.querySelectorAll('[data-tab]')).find(function(b){return b.dataset.tab===r.page&&b.getClientRects().length;});if(selected){var br=selected.getBoundingClientRect(),nr=nav.getBoundingClientRect();nav.scrollTo({left:nav.scrollLeft+br.left-nr.left-(nav.clientWidth-br.width)/2,behavior:restoring?'instant':'smooth'});}}
 }
 function commit(){
  timer=0;if(restoring)return;var r=read();sync(r);
  if(mobileForm){mobileForm=false;var stage=document.getElementById('chartStage');if(stage)stage.scrollIntoView({behavior:'smooth',block:'start'});}
  if(same(current,r))return;
  index++;history.pushState({tmRoute:r,index:index,y:0},'',url(r));current=r;
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(commit,0);}
 document.addEventListener('click',function(e){
  if(restoring||!e.isTrusted)return;
  var t=e.target.closest('button,a');if(!t)return;
  if(t.matches('[data-hnav],[data-tab],[data-mtab],[data-disc-go],[data-seo-tab],#brandHome,#headUser,#ctaMyChart,#ctaExplore,.sign-card,[data-hg-open],[data-back],[data-hg-list],[data-knowledge-open],[data-knowledge-list]'))savePosition();
  if(t.matches('[data-hnav="la-so-form"],#ctaMyChart,[data-disc-go="la-so"]'))mode='form';
  else if(t.matches('[data-hnav="discover"],#ctaExplore'))mode='discover';
  else if(t.matches('#brandHome,[data-hnav="la-so"],nav.tabs [data-tab="la-so"]'))mode='';
  else if(t.matches('[data-mtab="la-so"]')){mode=t.textContent.indexOf('Lá số')>=0?'form':'';mobileForm=mode==='form';}
  schedule();
 },true);
 var observer=new MutationObserver(function(records){if(restoring)return;if(records.some(function(r){return r.target.matches('section.page,#zodiacDetail,#astroDetail,#hgDetail,#knowledgeReader,#shopDetail');}))schedule();});
 document.querySelectorAll('section.page,#zodiacDetail,#astroDetail,#hgDetail,#knowledgeReader,#shopDetail').forEach(function(e){observer.observe(e,{attributes:true,attributeFilter:['class','hidden','data-entry']});});
 function restore(r,y){
  restoring=true;clearTimeout(timer);document.documentElement.classList.add('tm-restoring');mode=r.mode||'';
  var tab=Array.from(document.querySelectorAll('nav.tabs [data-tab]')).find(function(b){return b.dataset.tab===r.page;});if(tab)tab.click();
  var detail=document.getElementById(detailIds[r.page]);
  if(r.page==='shop'&&window.TM_SHOP){window.TM_SHOP.browse();if(r.entry)window.TM_SHOP.open(r.entry);}
  else if(r.page==='kien-thuc'&&window.TM_KNOWLEDGE){window.TM_KNOWLEDGE.browse();if(r.entry)window.TM_KNOWLEDGE.open(r.entry);}
  else if(detail){
   var back=detail.querySelector(r.page==='hoa-giap'?'[data-hg-list]':'[data-back]');
   if(back&&(r.page==='hoa-giap'?!detail.hidden:detail.classList.contains('show')))back.click();
   if(r.entry){var selector=r.page==='hoa-giap'?'#hgResults [data-hg-open]':r.page==='con-giap'?'#zodiacGrid [data-entry]':'#astroGrid [data-entry]';var card=Array.from(document.querySelectorAll(selector)).find(function(b){return (r.page==='hoa-giap'?b.dataset.hgOpen:b.dataset.entry)===r.entry;});if(card)card.click();}
  }
  sync(r);
  requestAnimationFrame(function(){
   var target=mode==='form'?document.getElementById('chartStage'):mode==='discover'?document.getElementById('discoverHead'):null;
   window.scrollTo({top:typeof y==='number'?y:target?Math.max(0,target.getBoundingClientRect().top+scrollY-145):0,behavior:'instant'});
   requestAnimationFrame(function(){current=read();restoring=false;document.documentElement.classList.remove('tm-restoring');});
  });
 }
 window.addEventListener('popstate',function(e){var st=e.state,r=st&&st.tmRoute||parse()||{page:'la-so',mode:'',entry:''};index=st&&st.index||0;restore(r,st&&st.y);});
 window.addEventListener('hashchange',function(){if(restoring)return;var r=parse();if(r&&!same(current,r)){restore(r);history.replaceState({tmRoute:r,index:index,y:0},'',url(r));}});
 history.scrollRestoration='manual';
 var initial=parse();current=read();
 if(initial){current=initial;mode=initial.mode;restore(initial);history.replaceState({tmRoute:current,index:0,y:window.scrollY},'',url(current));}
 else history.replaceState({tmRoute:current,index:0,y:window.scrollY},'',location.pathname+location.search);
})();
