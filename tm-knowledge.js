(function(){
 'use strict';
 var articles=window.TM_KNOWLEDGE_ARTICLES||[],root=document.getElementById('page-kien-thuc');if(!root)return;
 var library=document.getElementById('knowledgeLibrary'),reader=document.getElementById('knowledgeReader'),grid=document.getElementById('knowledgeGrid'),search=document.getElementById('knowledgeSearch'),count=document.getElementById('knowledgeCount'),filter='',level='',fontSize=16;
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
 function normalize(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');}
 function readingGuide(a){
  var g=(window.TM_READING_GUIDE||{})[a.id];if(!g)return;
  var summary=document.createElement('section');summary.className='tm-reading-answer';summary.setAttribute('aria-label','Câu trả lời ngắn');
  summary.innerHTML='<span class="tm-reading-label">ĐỌC NHANH</span><h2>Điểm chính của bài</h2><p>'+esc(g.answer)+'</p><ul>'+g.points.map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ul>';
  reader.querySelector('.kt-paper-head').after(summary);
  reader.querySelector('.kt-takeaway').textContent='Điều cần nhớ: '+g.takeaway;
  if(g.example){var e=g.example,example=document.createElement('section');example.className='tm-reading-example';example.id='kt-example';example.innerHTML='<h2>Ví dụ để hiểu rõ hơn</h2><p><strong>Tình huống:</strong> '+esc(e.situation)+'</p><p><strong>Cách đọc:</strong> '+esc(e.interpretation)+'</p><p><strong>Bước tiếp theo:</strong> '+esc(e.action)+'</p>';reader.querySelector('.kt-takeaway').before(example);var item=document.createElement('li');item.innerHTML='<a href="#kt-example" data-knowledge-section="example">Ví dụ để hiểu rõ hơn</a>';reader.querySelector('.kt-toc ol').lastElementChild.before(item);}
 }
 function time(a){return Math.max(2,Math.ceil((a.sections.map(function(s){return s[0]+' '+s[1].join(' ');}).join(' ').split(/\s+/).length)/230));}
 function relatedLinks(p){
  if(!p.startsWith('Đọc tiếp: '))return '';
  var items=p.slice('Đọc tiếp: '.length).split(/\s*·\s*/).map(function(item){return /^(.+?)\s*\((\/(?:kien-thuc\/[a-z0-9-]+|la-so-tu-vi)\/)\)$/.exec(item.trim());});
  if(items.some(function(m){return !m;}))return '';
  return '<ul class="kt-reading-links">'+items.map(function(m){
   var id=m[2].split('/')[2],inReader=articles.some(function(a){return a.id===id;});
   return '<li><a href="'+esc(m[2])+'"'+(inReader?' data-knowledge-open="'+esc(id)+'"':'')+'>'+esc(m[1])+' <span aria-hidden="true">→</span></a></li>';
  }).join('')+'</ul>';
 }
 function sectionHtml(s,i){var faq=s[0].indexOf('Câu hỏi thường gặp')===0;return '<section id="kt-section-'+i+'"><h2>'+esc(s[0])+'</h2>'+s[1].map(function(p){var at=p.indexOf('?');if(faq&&at>0)return '<details class="kt-qa"><summary>'+esc(p.slice(0,at+1))+'</summary><p>'+esc(p.slice(at+1).trim())+'</p></details>';return relatedLinks(p)||'<p>'+esc(p)+'</p>';}).join('')+'</section>';}
 function cover(a){if(a.illustration)return a.illustration.src;return a.id==='doc-tarot-tu-dau'?'tarot-moon.webp':({'Nhập môn':'library-hero.webp','Hoàng đạo':'library-zodiac.webp','Tử Vi':'library-orient.webp','Thần số học':'library-numbers.webp','Tarot':'tarot-cards.webp','Can Chi & Ngũ hành':'library-orient.webp','Tướng Số':'library-hero.webp','Phong Thủy':'library-orient.webp'})[a.category]||'library-hero.webp';}
 function render(){var q=normalize(search.value),shown=articles.filter(function(a){return (!filter||a.category===filter)&&(!level||(a.level||'Nhập môn')===level)&&normalize(a.title+' '+a.dek+' '+a.category+' '+a.sections.map(function(s){return s[0]+' '+s[1].join(' ');}).join(' ')).indexOf(q)>=0;});grid.innerHTML=shown.map(function(a){return '<button type="button" class="kt-card" data-knowledge-open="'+a.id+'"><span class="kt-card-top"><span>'+esc(a.category)+' · '+esc(a.level||'Nhập môn')+'</span><span class="kt-symbol" aria-hidden="true">'+a.icon+'</span></span><img class="kt-cover" src="'+cover(a)+'" alt="" loading="lazy" width="900" height="500" /><h3>'+esc(a.title)+'</h3><p>'+esc(a.dek)+'</p><span class="kt-card-foot"><span>Khoảng '+time(a)+' phút đọc</span><span>Mở quyển sách ↗</span></span></button>';}).join('')||'<p class="kt-empty">Chưa có bài phù hợp. Thử từ ngắn hơn, không dấu hoặc chọn “Tất cả” ở cả hai bộ lọc.</p>';count.textContent=shown.length+' / '+articles.length+' bài kiến thức';}
 var categories=['Tất cả'].concat(Array.from(new Set(articles.map(function(a){return a.category;}))));
 document.getElementById('knowledgeFilters').innerHTML=categories.map(function(c,i){return '<button type="button" class="kt-filter" data-knowledge-filter="'+esc(i?c:'')+'" aria-pressed="'+(!i)+'">'+esc(c)+'</button>';}).join('');
 var levels=document.createElement('div');levels.className='kt-filters';levels.setAttribute('role','group');levels.setAttribute('aria-label','Chọn mức độ bài đọc');levels.innerHTML=['Tất cả mức độ','Nhập môn','Chuyên đề'].map(function(c,i){return '<button type="button" class="kt-filter" data-knowledge-level="'+esc(i?c:'')+'" aria-pressed="'+(!i)+'">'+esc(c)+'</button>';}).join('');document.getElementById('knowledgeFilters').after(levels);
 function open(id){
  var a=articles.find(function(a){return a.id===id;});if(!a)return;
  var n=articles.indexOf(a),timeline=a.timeline?'<div class="kt-timeline" aria-label="Các chặng lịch sử">'+a.timeline.map(function(t){return '<div class="kt-time"><b>'+esc(t[0])+'</b><span>'+esc(t[1])+'</span></div>';}).join('')+'</div>':'';
  reader.innerHTML='<div class="kt-reader-tools"><button type="button" class="kt-back" data-knowledge-list>← Mục lục thư các</button><div class="kt-font" role="group" aria-label="Cỡ chữ đọc"><span>Cỡ chữ</span><button type="button" data-knowledge-font="-1" aria-label="Giảm cỡ chữ">A−</button><button type="button" data-knowledge-font="1" aria-label="Tăng cỡ chữ">A+</button></div></div><div class="kt-layout"><details class="kt-toc" open><summary>Trong quyển này</summary><ol>'+a.sections.map(function(s,i){return '<li><a href="#kt-section-'+i+'" data-knowledge-section="'+i+'">'+esc(s[0])+'</a></li>';}).join('')+'<li><a href="#kt-sources" data-knowledge-section="sources">Nguồn & đọc thêm</a></li></ol></details><div><article class="kt-paper" style="--kt-size:'+fontSize+'px"><header class="kt-paper-head"><div class="kt-eyebrow">Thiên Mệnh · '+esc(a.category)+'</div><h1 tabindex="-1">'+esc(a.title)+'</h1><p class="kt-dek">'+esc(a.dek)+'</p><div class="kt-meta">Biên soạn cho Thiên Mệnh · khoảng '+time(a)+' phút đọc · cập nhật '+esc(a.updated||'20/10/2026')+'</div></header>'+timeline+'<div class="kt-prose">'+a.sections.map(sectionHtml).join('')+'</div><aside class="kt-takeaway">'+esc(a.takeaway)+'</aside><section class="kt-sources" id="kt-sources"><h2>Nguồn & đọc thêm</h2>'+(a.sources.length?'<ul>'+a.sources.map(function(s){return '<li><a href="'+esc(s[1])+'" target="_blank" rel="noopener noreferrer">'+esc(s[0])+'</a></li>';}).join('')+'</ul><p>Các nguồn dùng để đối chiếu lịch sử và thuật ngữ; ví dụ đời sống cùng câu hỏi tự quan sát do Thiên Mệnh biên soạn. Phần thực hành là cách tiếp cận nhập môn, không đại diện cho mọi trường phái.</p>':'<p>Bài hướng dẫn do Thiên Mệnh biên soạn. Đây là gợi ý cách học và thực hành, không phải tường thuật một lịch sử hay quy tắc duy nhất. Bạn có thể đọc các bài nguồn gốc trong cùng thư viện để đối chiếu tài liệu.</p>')+'</section><div class="kt-page-end">✧ THIÊN MỆNH · THƯ CÁC ✧</div></article><nav class="kt-next" aria-label="Đọc tiếp">'+(n?'<button type="button" data-knowledge-open="'+articles[n-1].id+'"><small>← Quyển trước</small>'+esc(articles[n-1].title)+'</button>':'')+(n<articles.length-1?'<button type="button" data-knowledge-open="'+articles[n+1].id+'"><small>Quyển tiếp →</small>'+esc(articles[n+1].title)+'</button>':'')+'</nav></div></div>';
  if(a.illustration){var figure=document.createElement('figure');figure.className='kt-diagram';var image=document.createElement('img');image.src=a.illustration.src;image.alt=a.illustration.alt;image.width=800;image.height=520;image.decoding='async';var caption=document.createElement('figcaption');caption.textContent=a.illustration.caption;figure.appendChild(image);figure.appendChild(caption);reader.querySelector('.kt-paper-head').after(figure);}
  if(a.depthVersion){var related=articles.filter(function(x){return x.category===a.category&&x.id!==a.id;}).slice(0,3);var relatedNav=document.createElement('nav');relatedNav.className='kt-related';relatedNav.setAttribute('aria-label','Bài liên quan cùng chủ đề');relatedNav.innerHTML='<h2>Đọc tiếp cùng chủ đề</h2>'+related.map(function(x){return '<p><button type="button" class="kt-back" data-knowledge-open="'+esc(x.id)+'">'+esc(x.title)+' →</button></p>';}).join('');reader.querySelector('.kt-takeaway').after(relatedNav);}
  readingGuide(a);
  var standalone=document.createElement('a');standalone.href=a.url||'/kien-thuc/'+a.id+'/';standalone.textContent='Bản đọc độc lập ↗';standalone.className='kt-back';reader.querySelector('.kt-reader-tools').appendChild(standalone);
  if(a.sources.length)reader.querySelector('.kt-sources p').textContent='Nguồn dùng để đối chiếu lịch sử, thuật ngữ và quy ước được nêu trong bài. Ví dụ cùng bài tập tự quan sát do Thiên Mệnh biên soạn; không đại diện cho mọi trường phái và không xác nhận khả năng dự báo khoa học.';
  if(innerWidth<=760)reader.querySelector('.kt-toc').open=false;
  reader.dataset.entry=id;reader.classList.add('show');reader.hidden=false;library.hidden=true;
  requestAnimationFrame(function(){if(document.documentElement.classList.contains('tm-restoring'))return;reader.scrollIntoView({behavior:document.documentElement.classList.contains('rm')?'auto':'smooth',block:'start'});reader.querySelector('h1').focus({preventScroll:true});});
 }
 function browse(){reader.hidden=true;reader.classList.remove('show');library.hidden=false;delete reader.dataset.entry;var title=root.querySelector('.kt-hero h2');if(title)title.focus({preventScroll:true});}
 function onKnowledgeIndexClick(e){
  // A real navigation request means the index. Synthetic clicks during history
  // restoration must preserve the article that tm-navigation restores afterwards.
  if(!e.isTrusted)return;
  var jump=e.target.closest('nav.tabs [data-tab="kien-thuc"], [data-hnav="kien-thuc"], [data-tm-go="kien-thuc"], [data-seo-tab="kien-thuc"]');
  if(jump)browse();
 }
 document.addEventListener('click',onKnowledgeIndexClick);
 root.addEventListener('click',function(e){
  var b=e.target.closest('[data-knowledge-open]');if(b){if(b.matches('a')){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();}open(b.dataset.knowledgeOpen);return;}
  var back=e.target.closest('[data-knowledge-list]');if(back){browse();root.scrollIntoView({behavior:'smooth',block:'start'});return;}
  var f=e.target.closest('[data-knowledge-filter]');if(f){filter=f.dataset.knowledgeFilter;root.querySelectorAll('[data-knowledge-filter]').forEach(function(x){x.setAttribute('aria-pressed',String(x===f));});render();return;}
  var l=e.target.closest('[data-knowledge-level]');if(l){level=l.dataset.knowledgeLevel;root.querySelectorAll('[data-knowledge-level]').forEach(function(x){x.setAttribute('aria-pressed',String(x===l));});render();return;}
  var size=e.target.closest('[data-knowledge-font]');if(size){fontSize=Math.min(21,Math.max(15,fontSize+Number(size.dataset.knowledgeFont)));reader.querySelector('.kt-paper').style.setProperty('--kt-size',fontSize+'px');return;}
  var section=e.target.closest('[data-knowledge-section]');if(section){e.preventDefault();var k=section.dataset.knowledgeSection,target=document.getElementById(k==='sources'?'kt-sources':'kt-section-'+k);if(target)target.scrollIntoView({behavior:document.documentElement.classList.contains('rm')?'auto':'smooth',block:'start'});}
 });
 var more=document.querySelector('#tmMoreMenu .tm-menu-list');if(more&&!more.querySelector('[data-tm-go="kien-thuc"]')){var menuButton=document.createElement('button');menuButton.type='button';menuButton.dataset.tmGo='kien-thuc';menuButton.textContent='📖 Kiến thức · Thư Các';menuButton.addEventListener('click',function(){var tab=document.querySelector('nav.tabs [data-tab="kien-thuc"]');if(tab)tab.click();document.getElementById('tmMoreMenu').open=false;});more.prepend(menuButton);}
 search.addEventListener('input',render);window.TM_KNOWLEDGE={open:open,browse:browse};render();
 document.addEventListener('click',function(e){var b=e.target.closest('[data-deep-read]');if(!b)return;var tab=document.querySelector('nav.tabs [data-tab="kien-thuc"]');if(tab){tab.click();open(b.dataset.deepRead);}});
})();
