/* Existing optional libraries load on first use; failed downloads can be retried. */
(function(){
 'use strict';
 var definitions={
  astro:['tm-astro-editorial.js?v=abc520ec6fe3'],
  knowledge:['tm-knowledge-data.js?v=d4320ee956b7','tm-knowledge-advanced.js?v=9a4353985a85','tm-knowledge-expanded.js?v=6616514151bd','tm-knowledge-tuongso.js?v=d4c178cd3f7a','tm-knowledge-depth.js?v=584ee690b19c','tm-knowledge-illustrations.js?v=d3622dea7e54','tm-knowledge-cung.js?v=6c8fecab72cf','tm-knowledge-chinh-tinh.js?v=30234b4ddf37','tm-reading-guide.js?v=a15fbca78a8d','tm-knowledge.js?v=81742ce388f3'],
  folk:['tm-folk-data.js?v=02bd28147e66','tm-mole-atlas.js?v=836111b27388','tm-folk.js?v=3a7e2f4c24c1'],
  shop:['tm-shop-data.js?v=548e5b7102bb','tm-shop-editorial.js?v=6edacc536a3b','tm-shop-added-v42.2.js?v=c7b0a11a8867','tm-shop.js?v=76e27b0c25e0']
 };
 var scripts=Object.create(null),states={},pending={};
 var sections={astro:[document.getElementById('page-hoang-dao')],knowledge:[document.getElementById('page-kien-thuc')],shop:[document.getElementById('page-shop')],folk:Array.from(document.querySelectorAll('[data-folk-tool]'))};
 var titles={astro:'bài đọc cung hoàng đạo',knowledge:'Thư Các',shop:'Vật phẩm',folk:'công cụ dân gian'};
 function script(src){
  if(scripts[src])return scripts[src];
  scripts[src]=new Promise(function(resolve,reject){
   var el=document.createElement('script');el.src='/'+src;el.async=false;
   el.onload=resolve;
   el.onerror=function(){delete scripts[src];el.remove();reject(new Error('Unable to load '+src));};
   document.head.appendChild(el);
  });
  return scripts[src];
 }
 function status(name,failed){
  sections[name].filter(Boolean).forEach(function(root){
  var box=root.querySelector('[data-module-status]');
  if(!box){box=document.createElement('p');box.setAttribute('data-module-status','');box.setAttribute('role','status');root.prepend(box);}
  box.textContent=failed?'Chưa mở được '+titles[name]+'. Kiểm tra kết nối và thử lại.':'Đang mở '+titles[name]+'…';
  if(failed){var retry=document.createElement('button');retry.type='button';retry.className='btn ghost small';retry.textContent='Thử lại';retry.addEventListener('click',function(){load(name).catch(function(){});});box.append(' ',retry);}
  root.setAttribute('aria-busy',failed?'false':'true');
  });
 }
 function load(name){
  if(states[name]&&states[name].done)return Promise.resolve();
  if(states[name]&&states[name].promise)return states[name].promise;
  status(name,false);
  var state=states[name]={done:false,promise:null};
  state.promise=definitions[name].reduce(function(chain,src){return chain.then(function(){return script(src);});},Promise.resolve()).then(function(){
   state.done=true;state.promise=null;
   sections[name].filter(Boolean).forEach(function(root){var box=root.querySelector('[data-module-status]');if(box)box.remove();root.setAttribute('aria-busy','false');});
   var task=pending[name];delete pending[name];
   if(task){var api=name==='knowledge'?window.TM_KNOWLEDGE:window.TM_SHOP;if(api&&api[task.method])api[task.method].apply(api,task.args);}
  }).catch(function(error){state.promise=null;status(name,true);throw error;});
  return state.promise;
 }
 function proxy(name){
  var api={};['browse','open'].forEach(function(method){api[method]=function(){pending[name]={method:method,args:Array.prototype.slice.call(arguments)};load(name).catch(function(){});};});return api;
 }
 window.TM_KNOWLEDGE=proxy('knowledge');window.TM_SHOP=proxy('shop');
 window.TM_MODULES={load:load,ready:function(name){return !!(states[name]&&states[name].done);}};
 function sync(){
  if(sections.astro[0]&&sections.astro[0].classList.contains('active'))load('astro').catch(function(){});
  if(sections.folk.some(function(el){return el.classList.contains('active');}))load('folk').catch(function(){});
  if(sections.knowledge[0]&&sections.knowledge[0].classList.contains('active'))load('knowledge').catch(function(){});
  if(sections.shop[0]&&sections.shop[0].classList.contains('active')||document.querySelector('#page-tuong-hop.active,#page-gia-dinh.active'))load('shop').catch(function(){});
 }
 document.querySelectorAll('section.page').forEach(function(el){new MutationObserver(sync).observe(el,{attributes:true,attributeFilter:['class']});});
 // A deep-reading click may originate outside the library before its listener exists.
 document.addEventListener('click',function(e){
  var button=e.target.closest('[data-deep-read]');if(!button||window.TM_MODULES.ready('knowledge'))return;
  e.preventDefault();e.stopImmediatePropagation();load('knowledge').then(function(){if(button.isConnected)button.click();}).catch(function(){});
 },true);
 sync();
})();
