(function(){
 'use strict';
 var D=window.TM_FOLK_DATA,allMoles=window.TM_MOLE_ATLAS.points.concat(window.TM_FOLK_DATA.moles),KEY='tm_folk_journal_v1',last={},roots={},names={mole:'Xem nốt ruồi',star:'Sao giải hạn',palm:'Xem chỉ tay'};
 var sections={mole:'not-ruoi',star:'sao-giai-han',palm:'chi-tay'};
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
 function options(rows){return rows.map(function(x){return '<option value="'+esc(x[0])+'">'+esc(x[1])+'</option>';}).join('');}
 function field(label,name,content,wide){return '<label'+(wide?' class="folk-wide"':'')+'>'+esc(label)+'<select name="'+name+'">'+content+'</select></label>';}
 function note(s){return '<p class="folk-note">'+s+'</p>';}
 function article(title,text){return '<article class="folk-reading"><h4>'+esc(title)+'</h4><p>'+esc(text)+'</p></article>';}
 function readStore(){
  var raw=localStorage.getItem(KEY);if(!raw)return [];
  var rows=JSON.parse(raw);
  if(!Array.isArray(rows)||rows.some(function(x){return !x||!names[x.kind]||typeof x.id!=='string'||typeof x.title!=='string'||!x.input||typeof x.when!=='string';}))throw new Error('Dữ liệu lưu không đúng định dạng. Bạn có thể xóa trong Hồ sơ của tôi.');
  return rows.slice(0,30);
 }
 function allowed(){try{return JSON.parse(localStorage.getItem('mv3_settings')||'{}').saving!==false;}catch(e){return false;}}
 function status(kind,s){roots[kind].querySelector('[data-folk-message]').textContent=s;}
 function histories(){
  Object.keys(roots).forEach(function(kind){
   var box=roots[kind].querySelector('[data-folk-saved]'),rows;
   try{rows=readStore().filter(function(x){return x.kind===kind;});}catch(e){box.textContent='Chưa đọc được dữ liệu đã lưu. '+e.message;return;}
   box.innerHTML=rows.length?'<ul>'+rows.map(function(x){return '<li><div><b>'+esc(x.title)+'</b><small>'+esc(new Date(x.when).toLocaleString('vi-VN'))+'</small></div><div class="folk-actions"><button type="button" class="btn ghost small" data-folk-open="'+esc(x.id)+'">Mở lại</button><button type="button" class="btn ghost small" data-folk-delete="'+esc(x.id)+'" aria-label="Bỏ lưu '+esc(x.title)+'">Bỏ lưu</button></div></li>';}).join('')+'</ul>':'<p class="folk-small">Chưa có kết quả đã lưu. Sau khi xem, bấm “Lưu trên thiết bị” để giữ lại. Tối đa 30 kết quả chung cho ba công cụ.</p>';
  });
 }
 // Keep the source atlas anchors fixed; the closed contours follow the ears and jaw.
 function face(){return '<svg viewBox="0 0 500 706" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path data-mole-silhouette="ear-left" d="M94 267C69 221 42 231 36 279C25 335 29 399 49 438C60 461 78 466 92 445L86 407Z" fill="currentColor" fill-opacity=".04" stroke-opacity=".5"/><path data-mole-silhouette="ear-right" d="M419 266C447 222 477 232 482 279C491 333 487 393 469 432C458 458 437 466 420 443L423 408Z" fill="currentColor" fill-opacity=".04" stroke-opacity=".5"/><path d="M181 635L166 694M347 634L365 694" stroke-opacity=".5"/><path data-mole-silhouette="face" d="M92 192C91 70 408 69 417 192C437 258 439 337 430 408C427 508 396 581 350 630Q268 703 180 635C112 582 84 510 80 407Z" stroke-opacity=".6" fill="currentColor" fill-opacity=".04"/><path d="M106 255Q170 218 231 266M284 265Q344 214 407 250M113 322Q170 298 223 327Q170 352 113 322M295 328Q348 299 405 321Q350 351 295 328M244 300L229 415Q226 450 262 452Q305 450 294 415L280 301M211 425Q197 440 228 444M310 424Q325 440 297 445M188 498Q228 481 265 498Q303 482 334 498Q266 533 188 498M223 545Q264 536 299 546" stroke-opacity=".5"/><ellipse cx="172" cy="325" rx="10" ry="8"/><ellipse cx="348" cy="325" rx="10" ry="8"/></g></svg>';}
 function body(){return '<svg viewBox="0 0 300 400" fill="none" aria-hidden="true"><path data-mole-silhouette="body" d="M125 66C103 41 109 4 150 4S197 41 175 66L173 84L210 99Q216 102 219 113L249 209L255 225Q258 238 247 242Q234 246 229 233L223 219L196 146L202 234L190 365L198 378Q204 392 190 392H166Q158 392 157 382L150 270L143 382Q142 392 134 392H110Q96 392 102 378L110 365L98 234L104 146L77 219L71 233Q66 246 53 242Q42 238 45 225L51 209L81 113Q84 102 90 99L127 84Z" fill="currentColor" fill-opacity=".04" stroke="currentColor" stroke-width="2" stroke-opacity=".6" stroke-linejoin="round"/><path d="M115 129Q150 145 185 129M113 209Q150 219 187 209M50 216L74 225M226 225L250 216M110 365L143 367M157 367L190 365" stroke="currentColor" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/></svg>';}
 function mountMole(root){
  var A=window.TM_MOLE_ATLAS,zoom=false;
  root.querySelector('[data-folk-mount]').innerHTML='<form data-folk-form="mole" novalidate><div class="folk-layout folk-mole-layout"><div class="folk-panel"><div class="folk-toggle" aria-label="Chọn sơ đồ"><button type="button" data-mole-group="face" aria-pressed="true">Gương mặt · 78 số</button><button type="button" data-mole-group="body" aria-pressed="false">Cơ thể · 10 vùng</button><button type="button" data-mole-zoom aria-pressed="false">Phóng to</button></div><div data-mole-map></div><p class="folk-caption">Chọn chấm, dùng danh sách hoặc nhập số. Khi phóng to, cuộn trong khung để xem các vùng. Trái / phải trong tên vị trí là phía trên hình.</p><p class="folk-note" data-mole-map-note>Ảnh nguồn in hai chấm số 24 và không có chấm số 34. Hai chấm được ghi 24A / 24B; mục 34 vẫn tra được bằng danh sách nhưng chưa được gắn lên hình.</p><details class="folk-atlas-index"><summary>Mục lục đầy đủ 78 số</summary><div class="folk-atlas-list">'+A.points.map(function(p){return '<button type="button" data-mole-number="'+p.number+'">'+esc(p.name)+'</button>';}).join('')+'</div></details></div><div class="folk-panel"><h3>Chọn đúng số trên sơ đồ</h3><div class="folk-fields">'+field('Sơ đồ tham khảo','group',options([['face','Gương mặt · 78 số'],['body','Cơ thể · 10 vùng']]),true)+field('Lọc vùng trên mặt','area',options([['all','Tất cả vùng']].concat(Object.keys(A.areas).map(function(k){return [k,A.areas[k]];}))),true)+'<div class="folk-wide" data-mole-number-field><label>Tra nhanh số trên hình<input type="number" name="pointNumber" min="1" max="78" step="1" placeholder="1–78"></label><button type="button" class="btn ghost small" data-mole-number-go>Chọn số này</button><p class="folk-small">Cùng một số phải được đọc trong đúng bộ sơ đồ 78 vị trí này.</p></div>'+field('Vị trí nốt ruồi','position','',true)+field('Bên của chính bạn (ghi chú)','side',options([['unknown','Không ghi thêm'],['center','Ở giữa'],['left','Bên trái'],['right','Bên phải']]))+field('Màu bạn quan sát','color',options([['unknown','Không xác định'],['dark','Nâu / đen'],['red','Đỏ (dân gian gọi “son”)']]))+'</div>'+note('Chọn đúng vị trí để đọc lời luận dân gian, ý nghĩa riêng và những điểm dễ nhầm. Có thể ghi thêm màu và bên của chính bạn.')+'<button class="btn" type="submit">Đọc ý nghĩa vị trí →</button><p class="folk-error" data-folk-error role="alert"></p><details class="folk-source-note"><summary>Nguồn và quy ước đánh số</summary><p class="folk-small">Theo sơ đồ 78 số ở mục mặt nam trong bài ATP Software anh cung cấp; Lịch Ngày Tốt dùng cùng sơ đồ và bảng. Hai nguồn này không phải hai phép xác minh độc lập. Những vị trí chưa rõ được ghi rõ tại mục 24 và 34. Các vùng tổng quát từ phiên bản cũ vẫn mở lại được.</p>'+A.sources.map(function(s){return '<p><a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+'</a></p>';}).join('')+'</details></div></div></form>';
  var form=root.querySelector('form');
  function pins(items,faceMode){
   return items.flatMap(function(p){
    var anchors=p.anchors||[{x:p.x,y:p.y,label:p.number}];
    return anchors.filter(function(a){return a.x!==null&&a.y!==null;}).map(function(a){
     var x=faceMode?a.x/5:a.x,y=faceMode?a.y/7.06:a.y;
     var below=(p.labelBelow&&p.number!==45&&p.number!==46)||p.number===10||p.number===12||p.number===71||p.number===73;
     return '<button type="button" class="folk-pin'+(faceMode?' folk-number-pin':'')+'" style="left:'+x+'%;top:'+y+'%" data-mole-pin="'+esc(p.id)+'" aria-label="'+esc(p.name+(p.anchors?' · chấm '+a.label:''))+'" title="'+esc(p.name)+'" aria-pressed="false">'+(faceMode?'<span class="folk-pin-label'+(below?' label-below':'')+'">'+a.label+'</span>':'')+'</button>';
    });
   }).join('');
  }
  function draw(keep){
   var faceMode=form.elements.group.value==='face',sel=form.elements.position,old=keep||sel.value;
   var items=faceMode?A.points:D.moles.filter(function(p){return p.group==='body';});
   if(faceMode&&form.elements.area.value!=='all')items=items.filter(function(p){return p.area===form.elements.area.value;});
   var legacy=D.moles.filter(function(p){return p.group==='face';});
   sel.innerHTML=options(items.map(function(p){return [p.id,p.name];}))+(faceMode?'<optgroup label="Vùng tổng quát · dữ liệu bản cũ">'+options(legacy.map(function(p){return [p.id,p.name+' (bản vùng tổng quát)'];}))+'</optgroup>':'');
   if(items.concat(faceMode?legacy:[]).some(function(p){return p.id===old;}))sel.value=old;
   form.elements.area.closest('label').hidden=!faceMode;root.querySelector('[data-mole-number-field]').hidden=!faceMode;root.querySelector('[data-mole-map-note]').hidden=!faceMode;root.querySelector('.folk-atlas-index').hidden=!faceMode;
   root.querySelectorAll('[data-mole-group]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.moleGroup===form.elements.group.value));});
   var mapItems=faceMode?A.points:D.moles.filter(function(p){return p.group==='body';});
   root.querySelector('[data-mole-map]').innerHTML='<div class="folk-map-viewport"><div class="folk-map'+(faceMode?' folk-map-numbered':'')+(zoom?' folk-map-zoomed':'')+'">'+(faceMode?face():body())+pins(mapItems,faceMode)+'</div></div><p class="folk-selected" data-mole-selected></p>';
   highlight();
  }
  function highlight(){
   var selected=allMoles.find(function(p){return p.id===form.elements.position.value;});
   root.querySelector('[data-mole-selected]').textContent=selected?selected.name+(selected.unverified?' · Ảnh nguồn chưa thống nhất':''):'';
   form.elements.pointNumber.value=selected&&selected.number?selected.number:'';
   root.querySelectorAll('[data-mole-pin]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.molePin===form.elements.position.value));});
  }
  function choose(number){
   if(!Number.isInteger(number)||number<1||number>78){root.querySelector('[data-folk-error]').textContent='Nhập một số nguyên từ 1 đến 78.';return false;}
   root.querySelector('[data-folk-error]').textContent='';form.elements.group.value='face';form.elements.area.value='all';draw(A.points[number-1].id);return true;
  }
  form.addEventListener('change',function(e){if(e.target.name==='group'){form.elements.area.value='all';draw();}if(e.target.name==='area')draw();if(e.target.name==='position')highlight();});
  root.addEventListener('click',function(e){
   var b=e.target.closest('[data-mole-group],[data-mole-pin],[data-mole-number-go],[data-mole-number],[data-mole-related],[data-mole-zoom]');if(!b)return;
   if(b.dataset.moleGroup){form.elements.group.value=b.dataset.moleGroup;form.elements.area.value='all';draw();}
   else if(b.dataset.molePin){form.elements.area.value='all';draw(b.dataset.molePin);}
   else if(b.hasAttribute('data-mole-number-go'))choose(Number(form.elements.pointNumber.value));
   else if(b.dataset.moleNumber)choose(Number(b.dataset.moleNumber));
   else if(b.dataset.moleRelated){if(choose(Number(b.dataset.moleRelated)))form.requestSubmit();}
   else{zoom=!zoom;b.textContent=zoom?'Thu về toàn bộ':'Phóng to';b.setAttribute('aria-pressed',String(zoom));draw();}
  });
  root._restore=function(input){form.elements.group.value=input.group;form.elements.area.value='all';draw(input.position);['position','side','color'].forEach(function(k){if(form.elements[k]&&input[k])form.elements[k].value=input[k];});highlight();};draw();
 }

 function mountPalm(root){
  root.querySelector('[data-folk-mount]').innerHTML='<form data-folk-form="palm" novalidate><div class="folk-layout"><div class="folk-panel"><h3>Nhận diện bốn đường chính</h3><div class="folk-line-map"><svg viewBox="0 0 290 370" fill="none" aria-hidden="true"><path d="M94 332C70 320 68 290 50 260L17 207C2 182 19 171 35 191L65 224 56 87C53 60 78 57 81 84L91 147 87 46C86 18 112 16 114 44L124 143 128 56C130 30 154 31 155 58L156 154 172 98C179 74 203 81 196 106L185 171 204 245C215 286 193 309 187 332Z" stroke="currentColor" stroke-opacity=".4" stroke-width="2" fill="currentColor" fill-opacity=".03"/>'+D.lines.map(function(x){return '<path class="palm-line" data-palm-path="'+x.id+'" d="'+x.path+'" stroke="'+x.color+'" stroke-linecap="round"/>';}).join('')+'</svg></div><div class="folk-line-tabs" aria-label="Đánh dấu đường trên sơ đồ">'+D.lines.map(function(x,i){return '<button type="button" data-palm-line="'+x.id+'" aria-pressed="'+(i===0)+'">'+x.name+'</button>';}).join('')+'</div><div class="folk-guide" data-palm-guide></div><p class="folk-caption">Bấm tên đường để làm sáng trên hình. Quan sát đường chính dưới ánh sáng đều; không cần có đủ bốn đường mới đọc được.</p></div><div class="folk-panel"><h3>Chọn dạng đường tay của bạn</h3><div class="folk-fields">'+field('Bàn tay đang xem','hand',options([['right','Tay phải'],['left','Tay trái']]))+field('Tay thuận của bạn','dominant',options([['unknown','Không xác định'],['right','Tay phải'],['left','Tay trái'],['both','Cả hai tay']]))+D.lines.map(function(x){return field(x.name+' · '+x.alias,x.id,options([['unknown','Chưa xác định / bỏ qua']].concat(x.states.map(function(s){return [s[0],s[1]];}))),true);}).join('')+'</div>'+note('Chọn ít nhất một đường để đọc lời luận tương ứng. Mỗi bài đọc giải thích ý nghĩa dân gian, điểm thuận và điều cần lưu ý. Đường chưa thấy rõ có thể để Chưa xác định.')+'<button class="btn" type="submit">Xem bài đọc chỉ tay →</button><p class="folk-error" data-folk-error role="alert"></p></div></div></form>';
  function guide(id){var line=D.lines.find(function(x){return x.id===id;});root.querySelectorAll('[data-palm-path]').forEach(function(p){p.classList.toggle('active',p.dataset.palmPath===id);});root.querySelectorAll('[data-palm-line]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.palmLine===id));});root.querySelector('[data-palm-guide]').innerHTML='<h4>'+line.name+' · '+line.alias+'</h4><p class="folk-small">'+esc(line.loc)+'</p><p class="folk-small">'+esc(line.intro)+'</p>';}
  root.addEventListener('click',function(e){var b=e.target.closest('[data-palm-line]');if(b)guide(b.dataset.palmLine);});
  root.querySelector('form').addEventListener('focusin',function(e){if(D.lines.some(function(x){return x.id===e.target.name;}))guide(e.target.name);});
  function mirror(){
   var right=root.querySelector('[name=hand]').value==='right';
   root.querySelector('.folk-line-map').style.transform=right?'scaleX(-1)':'';
   var caption=root.querySelector('[data-palm-orientation]');
   if(!caption){caption=document.createElement('p');caption.className='folk-selected';caption.setAttribute('data-palm-orientation','');root.querySelector('.folk-line-map').before(caption);}
   caption.textContent='Lòng bàn tay '+(right?'phải':'trái')+' · Ngón cái bên '+(right?'phải':'trái')+' hình';
  }
  root.querySelector('[name=hand]').addEventListener('change',mirror);
  root._restore=function(input){var f=root.querySelector('form');Object.keys(input).forEach(function(k){if(f.elements[k])f.elements[k].value=input[k];});mirror();};guide('heart');mirror();
 }
 // Keep the typing/caret behavior aligned with formatTypedDate in the site's date inputs.
 function formatStarDate(text,event){
  var source=text.value,start=text.selectionStart==null?source.length:text.selectionStart;
  var digitsBefore=(source.slice(0,start).match(/\d/g)||[]).length,digits=(source.match(/\d/g)||[]).join('').slice(0,8);
  var deleting=!!(event&&/^delete/i.test(event.inputType||'')),slashes=(source.match(/\//g)||[]).length;
  var formatted=digits.slice(0,2);
  if(digits.length>2||(digits.length===2&&(!deleting||slashes>=1)))formatted+='/';
  formatted+=digits.slice(2,4);
  if(digits.length>4||(digits.length===4&&(!deleting||slashes>=2)))formatted+='/';
  formatted+=digits.slice(4,8);
  if(formatted===source)return;
  var atEnd=start>=source.length,pos=0,seen=0;
  text.value=formatted;
  if(atEnd&&!deleting)pos=formatted.length;
  else if(digitsBefore){
   for(pos=0;pos<formatted.length;pos++){if(/\d/.test(formatted.charAt(pos))&&++seen===digitsBefore){pos++;break;}}
  }
  try{text.setSelectionRange(pos,pos);}catch(e){}
 }
 function mountStar(root){
  var now=window.TM_CALENDAR.today(),year=window.TM_CALENDAR.solar(now.day,now.month,now.year).year;
  root.querySelector('[data-folk-mount]').innerHTML='<div class="folk-layout"><div class="folk-panel"><span class="folk-eyebrow">Cửu Diệu · Chu kỳ 9 năm</span><h3>Một năm, một biểu tượng</h3><p>Tra sao theo <b>tuổi mụ</b> và bảng Nam / Nữ trong dân gian. Không cần giờ sinh. Ngày sinh trước Tết được tính theo năm âm lịch trước.</p><ol class="folk-steps"><li>Đổi ngày sinh dương sang âm lịch Việt Nam (UTC+7).</li><li>Tuổi mụ = năm âm lịch cần xem − năm sinh âm lịch + 1.</li><li>Đối chiếu bảng Cửu Diệu và xem chu kỳ tiếp theo.</li></ol>'+note('Cửu Diệu là phép tra dân gian riêng, không phải chính tinh của lá số Tử Vi. Cầu an là sinh hoạt tín ngưỡng tự nguyện, không có nghi thức nào được bảo đảm “xóa hạn”.')+'<a href="/kien-thuc/van-han-khong-danh-dong/">Đọc về các hệ vận hạn →</a></div><div class="folk-panel"><form data-folk-form="star" novalidate><h3>Tra sao chiếu mệnh</h3><label>Dùng hồ sơ gia đình (tùy chọn)<select name="person"><option value="">Tự nhập ngày sinh</option></select></label><label>Ngày sinh dương lịch<input name="dob" type="text" inputmode="numeric" placeholder="dd/mm/yyyy" maxlength="10" autocomplete="off" aria-describedby="folk-date-help"></label><p id="folk-date-help" class="folk-small">Nhập đủ ngày, tháng, năm. Hỗ trợ năm 1900–2100.</p><div class="folk-fields"><label>Năm âm lịch cần xem<input name="year" type="number" min="1900" max="2100" step="1" value="'+year+'"></label>'+field('Bảng tra dân gian','table',options([['','Chọn bảng Nam / Nữ'],['Nam','Bảng Nam'],['Nữ','Bảng Nữ']]))+'</div><p class="folk-small">Tên “Nam / Nữ” giữ đúng tên hai bảng truyền thống; bạn chủ động chọn bảng muốn tham khảo.</p><button class="btn" type="submit">Tra sao & cách cầu an →</button><p class="folk-error" data-folk-error role="alert"></p></form></div></div>';
  var form=root.querySelector('form');form.addEventListener('change',function(e){if(e.target.name!=='person')return;try{var p=JSON.parse(localStorage.getItem('mv4_people')||'[]').find(function(x){return String(x.id)===e.target.value;});if(!p)return;var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(p.dob);if(m)form.elements.dob.value=m[3]+'/'+m[2]+'/'+m[1];form.elements.table.value=['Nam','Nữ'].includes(p.gender)?p.gender:'';}catch(err){status('star','Chưa đọc được hồ sơ gia đình. Bạn vẫn có thể tự nhập.');}});
  form.elements.dob.addEventListener('input',function(e){formatStarDate(e.target,e);});
  ['dob','table'].forEach(function(key){form.elements[key].addEventListener('input',function(){form.elements.person.value='';});});
 }
 function people(){
  var sel=roots.star&&roots.star.querySelector('[name=person]');if(!sel)return;var selected=sel.value;
  try{var rows=JSON.parse(localStorage.getItem('mv4_people')||'[]');if(!Array.isArray(rows))rows=[];sel.innerHTML='<option value="">Tự nhập ngày sinh</option>'+options(rows.filter(function(p){return p&&p.id&&p.dob;}).map(function(p){return [p.id,p.name||'Hồ sơ chưa đặt tên'];}));sel.value=selected;}catch(e){sel.innerHTML='<option value="">Tự nhập ngày sinh</option>';}
 }
 function readingSources(sources,title,preamble){
  return '<details class="folk-reading-sources"><summary>'+esc(title||'Nguồn tham khảo của bài đọc')+'</summary>'+(preamble?'<p>'+esc(preamble)+'</p>':'')+sources.map(function(s){return '<p><a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+'</a></p>';}).join('')+'</details>';
 }
 function richArticle(title,paragraphs){return '<article class="folk-reading folk-rich-reading"><h4>'+esc(title)+'</h4>'+paragraphs.filter(Boolean).map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</article>';}
 function buildMole(input){
  var m=allMoles.find(function(p){return p.id===input.position&&p.group===input.group;});
  if(!m||!['unknown','center','left','right'].includes(input.side)||!['unknown','dark','red'].includes(input.color))throw new Error('Hãy chọn lại vị trí và thông tin quan sát.');
  var side={unknown:'Không ghi thêm bên',center:'Ở giữa',left:'Bên trái của bạn',right:'Bên phải của bạn'}[input.side],color={unknown:'Chưa xác định màu',dark:'Nâu / đen',red:'Đỏ · tên dân gian: nốt ruồi son'}[input.color];
  var A=window.TM_MOLE_ATLAS,c=m.reading;
  var quickReading='<section class="tm-result-answer"><span class="tm-reading-label">Ý CHÍNH THEO LỜI LUẬN DÂN GIAN</span><h4>'+esc(c.heading)+'</h4><p>'+esc(c.takeaway)+'</p></section>';
  var sourceList=m.number?A.sources:D.regionSources.filter(function(s){return c.sourceIds.includes(s.id);});
  var uncertain=m.number===24?note('Lưu ý số 24: ảnh in hai chấm, tại vùng đuôi mày và dưới mắt bên trái hình. Hai chấm được đánh 24A / 24B để đối chiếu; chưa gán một chấm trong đó thành số 34.'):m.number===34?note('Chưa định vị số 34: bảng chữ có lời giải nhưng hình không in số này. Bạn đang đọc theo số trong bảng, không phải một vị trí đã được xác minh trên mặt.'):'';
  var related=m.number?A.points.filter(function(p){return p.area===m.area&&p.number!==m.number;}).slice(0,4):[];
  var mapInfo=m.number?'Bài này theo đúng số '+m.number+' trong bộ 78 mục. Tên trái/phải trong vị trí là phía trên hình; bên của chính bạn được lưu riêng. Không thay lời luận bằng số ở một bản đồ khác.':m.group==='face'?'Đây là cách đọc cả vùng, dùng được với các kết quả đã lưu từ bản cũ. Muốn đối chiếu một chấm cụ thể, hãy dùng bộ 78 số; các điểm sát nhau có thể được nguồn luận rất khác.':'Sơ đồ cơ thể chọn theo vùng rộng. Nếu dấu nằm ở ranh giới hai vùng, đọc cả hai phần để hiểu khác biệt trong tên gọi; không tự ghép thành một lời phán mới.';
  var colorInfo=input.color==='red'?'Trong nhiều bản truyền miệng, “son” là chữ dùng cho sắc đỏ và thường đi cùng lời chúc cát tường. Những mục có điều kiện màu trong bảng nguồn đã được nêu ngay trong lời luận; không mặc định cứ đỏ là đổi toàn bộ ý nghĩa.':input.color==='dark'?'Bảng dân gian thường dùng chữ “đen”, “sẫm” hoặc “sắc xấu”, nhưng cách phân màu của các bài đăng không thống nhất. Lời đọc chính bám vào mục vị trí; ô màu này chỉ ghi điều bạn quan sát, không cộng thêm điểm cát/hung.':'Một số lời luận cổ có điều kiện riêng về màu. Khi chưa xác định màu, đọc phần ý nghĩa theo vị trí và giữ nguyên điều kiện ấy; không tự coi dấu đang xem là nốt ruồi son.';
  return {title:'Nốt ruồi · '+m.name,sub:m.theme+' · '+side+' · '+color,html:uncertain+quickReading+'<div class="folk-mole-reading">'+richArticle(c.heading,[c.lore])+richArticle('Hiểu rõ ý nghĩa của lời luận',[c.explanation])+richArticle('Vị trí và những điểm dễ nhầm',[c.detail])+richArticle('Gợi ý suy ngẫm trong đời sống',[c.reflection])+'<p class="folk-small">Phần gợi ý đời sống do Thiên Mệnh biên soạn để tự suy ngẫm; không phải dự báo hoặc cách thay đổi vận số.</p></div><details><summary>Đối chiếu vị trí, màu và hai bên</summary><p>'+esc(mapInfo)+'</p><p>'+esc(colorInfo)+'</p></details>'+note('Lời luận dân gian được biên soạn để tham khảo văn hóa, không xác nhận tính cách hay tương lai của một người. Không dùng bài đọc để quyết định tẩy nốt ruồi.')+readingSources(sourceList,m.number?'Nguồn của số '+m.number+' và quy ước sơ đồ':'Nguồn của bài đọc vùng',m.number?'ATP Software và Lịch Ngày Tốt đăng cùng hình và bảng 78 mục; đây là cùng một quy ước, không phải hai xác nhận độc lập. Thiên Mệnh diễn đạt lại lời luận, lược các lời quy tội người thân và dự đoán bệnh tật, tuổi thọ.':'Các nguồn dùng cách chia vùng khác nhau. Thiên Mệnh ghi rõ phần nào là lời truyền miệng và phân biệt các vị trí nhỏ nằm trong cùng một vùng.')+(related.length?'<div class="folk-related"><h4>Các số khác trong cùng vùng</h4><div class="folk-actions">'+related.map(function(p){return '<button type="button" class="btn ghost small" data-mole-related="'+p.number+'">Số '+p.number+'</button>';}).join(' ')+'</div></div>':'')+'<p><a href="/kien-thuc/not-rui-tren-guong-mat/">Đọc thêm về cách gọi các vùng trên mặt →</a></p>'};
 }
 function buildPalm(input){
  if(!['left','right'].includes(input.hand)||!['left','right','both','unknown'].includes(input.dominant))throw new Error('Hãy chọn lại bàn tay đang xem.');
  var count=0,selected=[],body=D.lines.map(function(line){
   var value=input[line.id];if(value==='unknown')return article(line.name+' · chưa xác định',line.loc+' Bạn chưa chọn dạng của đường này. Hãy bấm tên đường trên sơ đồ để nhận diện; phần ý nghĩa được để trống.');
   var state=line.states.find(function(s){return s[0]===value;});if(!state)throw new Error('Hãy chọn lại đặc điểm đường '+line.name+'.');count++;
   var c=line.reading.states.find(function(s){return s.id===value;});selected.push({line:line,c:c});
   return '<article class="folk-reading" data-palm-reading="'+esc(line.id)+'"><span class="folk-eyebrow">'+esc(line.theme)+'</span>\n<h4>'+esc(line.name+' · '+state[1])+'</h4><p class="folk-reading-lead">'+esc(c.heading)+'</p><p>'+esc(c.lore)+'</p><p><b>Điểm thuận:</b> '+esc(c.strength)+'</p><p><b>Điều cần lưu ý:</b> '+esc(c.watch)+'</p></article>';
  }).join('');if(!count)throw new Error('Chọn đặc điểm của ít nhất một đường; dùng hình và các nút tên đường để nhận diện.');
  var hand=input.hand==='left'?'tay trái':'tay phải',dominant=input.dominant==='unknown'?'Chưa xác định tay thuận':input.dominant==='both'?'Thuận cả hai tay':input.hand===input.dominant?'Đang xem tay thuận':'Đang xem tay không thuận';
  var contextKey=input.dominant==='unknown'?'unknown':input.dominant==='both'?'both':input.hand===input.dominant?'active':'passive';
  var summary=selected.map(function(item){return item.line.name+': '+item.c.takeaway;});
  var quickPalm='<section class="tm-result-answer"><span class="tm-reading-label">ĐIỂM CHÍNH TỪ '+count+' ĐƯỜNG ĐÃ CHỌN</span><h4>Bài đọc chỉ tay của bạn</h4>'+summary.map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</section>';
  return {title:'Chỉ tay · '+hand,sub:count+'/4 đường đã chọn · '+dominant,html:quickPalm+'<div class="folk-result-grid">'+body+'</div>'+richArticle('Cách đối chiếu hai bàn tay',[D.palmHandContext[contextKey]])+note('Đây là lời luận dân gian để tìm hiểu và suy ngẫm. Nếp tay không đo trí thông minh, sức khỏe, tuổi thọ hay quyết định kết quả tình cảm, sự nghiệp.')+readingSources(D.palmSources,'Nguồn tham khảo và cách biên soạn','Thiên Mệnh đối chiếu các nguồn, viết lại bằng lời dễ hiểu. Phần điểm thuận và điều cần lưu ý là gợi ý biên tập từ chủ đề của từng lời luận. Nhánh, nét cắt và đoạn đứt được giải thích riêng khi cùng nằm trong một lựa chọn. Dạng Vận mệnh ngắn chưa rõ vị trí được đọc theo chủ đề công việc từng giai đoạn, không gán mốc tuổi; đây là diễn giải biên tập, không phải quy tắc chung của mọi nguồn. Các cách phân tay khác nhau nên không mặc định nam trái, nữ phải.')+'<p><a href="/xem-chi-tay/">Đọc hướng dẫn và ý nghĩa đầy đủ của bốn đường chỉ tay →</a></p>'};
 }

 function starList(items,ordered,attr){
  var tag=ordered?'ol':'ul';
  return '<'+tag+' class="folk-steps"'+(attr?' '+attr:'')+'>'+items.map(function(x){return '<li><b>'+esc(x.title)+'.</b> '+esc(x.text)+'</li>';}).join('')+'</'+tag+'>';
 }
 function starFacts(g){
  var facts=[['Ngày âm lịch','Ngày '+g.day+' hằng tháng'],['Giờ tham khảo',g.time||'Nguồn chính không ghi giờ thống nhất'],['Hướng hành lễ',g.direction],['Số đèn / nến',g.candles+' ngọn'],['Màu giấy bài vị',g.paper]];
  return '<dl class="folk-star-facts" data-star-facts>'+facts.map(function(x){return '<div><dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd></div>';}).join('')+'</dl><p class="folk-small">Ngày ở đây là ngày âm lịch. Hướng là hướng người hành lễ quay mặt về theo bản tham khảo. '+esc(g.timeNote||'')+'</p><p><b>Danh hiệu bài vị:</b></p><p class="folk-star-tablet">'+esc(g.tablet)+'</p>';
 }
 function buildStar(input){
  var r=D.starReading(input),g=D.starGuides[r.name],c=D.starCommon;
  if(!g)throw new Error('Chưa tìm thấy hướng dẫn của sao này. Vui lòng tải lại trang.');
  var tone={good:'Cát tinh theo bảng dân gian',mid:'Bình tinh theo bảng dân gian',bad:'Sao thường đi kèm lời nhắc thận trọng'}[r.tone];
  var purpose=r.tone==='good'?'nghênh sao, cầu an':'dâng sao, cầu an';
  var prayer=c.prayer.map(function(p){return p.replace(/\{(name|year|tablet|purpose)\}/g,function(_,key){return {name:r.name,year:r.year,tablet:g.tablet,purpose:purpose}[key];});});
  var sources=D.starSources.filter(function(s){return g.sourceIds.includes(s.id);});
  var notes=(g.ritualNotes||[]).map(function(p){return '<p>'+esc(p)+'</p>';}).join('');
  var diagram=g.diagram&&g.diagram.articleUrl?'<p><a href="'+esc(g.diagram.articleUrl)+'" target="_blank" rel="noopener noreferrer">Đối chiếu sơ đồ xếp '+g.candles+' đèn của '+esc(r.name)+' trong bài nguồn →</a></p>':'';
  var rows=Array.from({length:9},function(_,i){return '<tr><td>'+(i+1)+'</td><td>'+D.starAt(i+1,'Nam')+'</td><td>'+D.starAt(i+1,'Nữ')+'</td></tr>';}).join('');
  return {title:r.name+' · năm '+r.year,sub:'Bảng '+r.table+' · '+r.age+' tuổi mụ · '+tone,html:
   '<div class="folk-result-grid">'+richArticle(r.name+' trong cách luận dân gian',g.intro)+
   '<article class="folk-reading"><h4>Cách tính kết quả này</h4><p>Ngày sinh âm lịch: <b>'+r.birth.day+'/'+r.birth.month+(r.birth.leap?' nhuận':'')+'/'+r.birth.year+'</b> (UTC+7).</p><p>Tuổi mụ: <b>'+r.year+' − '+r.birth.year+' + 1 = '+r.age+'</b>.<br>Vị trí trong chu kỳ: tuổi mụ chia 9 dư <b>'+(r.age%9)+'</b> → bảng '+r.table+' → <b>'+esc(r.name)+'</b>.</p><p class="folk-small">Năm '+r.year+' bắt đầu từ Tết âm lịch. Ngày sinh trước Tết có thể thuộc năm âm lịch trước; tháng nhuận không làm đổi năm sinh.</p></article></div>'+
   '<p class="folk-note">Phần dưới ghi lại phong tục để tìm hiểu văn hóa. Không có căn cứ kiểm chứng rằng làm lễ, mua vật phẩm hay trả tiền có thể xóa hạn hoặc bảo đảm sức khỏe, tài lộc. Bạn có thể không thực hành. Không vay tiền làm lễ; không để nến, hương đang cháy thiếu người trông coi và tuân thủ quy định phòng cháy tại nơi ở.</p><article class="folk-reading folk-star-ritual"><span class="folk-eyebrow">Nghi lễ dân gian · Hướng dẫn theo từng sao</span><h3>Cách cúng sao '+esc(r.name)+'</h3><p>'+esc(c.intro)+'</p><h4>Ngày giờ, hướng và bài vị</h4>'+starFacts(g)+notes+diagram+'</article>'+
   '<article class="folk-reading folk-star-section"><h3>Lễ vật cho sao '+esc(r.name)+'</h3>'+starList(c.offerings,false)+'<p class="folk-small">Điểm riêng cần nhớ cho '+esc(r.name)+': bài vị màu '+esc(g.paper.toLowerCase())+', '+g.candles+' đèn / nến. Các món giấy trong bản lễ cũ được ghi ở phần lưu ý của từng sao và nguồn bên dưới.</p></article>'+
   '<article class="folk-reading folk-star-section"><h3>Trình tự hành lễ tại nhà</h3>'+starList(c.steps,true,'data-star-steps')+'</article>'+
   '<article class="folk-reading folk-star-section"><h3>Bài khấn sao '+esc(r.name)+' tham khảo</h3><p class="folk-small">'+esc(c.prayerIntro)+'</p><div class="folk-star-prayer" data-star-prayer>'+prayer.map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</div><p class="folk-small">'+esc(c.prayerOutro)+'</p></article>'+
   '<div class="folk-star-section"><h3>Những điều thường hỏi khi dâng sao</h3>'+c.faq.map(function(x){return '<details><summary>'+esc(x.q)+'</summary><p>'+esc(x.a)+'</p></details>';}).join('')+'</div>'+
   note(esc(c.context))+
   readingSources(sources,'Nguồn đối chiếu cho sao '+r.name,'Thông số nghi lễ được đối chiếu theo các bài dân gian dẫn dưới đây; những khác biệt được ghi ngay trong hướng dẫn. Lễ vật, cách bày và bài khấn được Thiên Mệnh biên soạn lại.')+
   readingSources(c.contextSources,'Cầu an trong Phật giáo: nguồn bối cảnh','Hai bài Báo Giác Ngộ giúp phân biệt cầu an trong Phật giáo với phong tục dâng sao; không dùng để xác nhận giờ hoặc số đèn.')+
   '<h3 class="folk-star-section">'+r.timeline.length+' năm trong cùng chu kỳ</h3><div class="folk-table-scroll"><table><caption class="folk-small">Giữ nguyên bảng '+r.table+'; chỉ năm và tuổi mụ thay đổi</caption><thead><tr><th scope="col">Năm âm lịch</th><th scope="col">Tuổi mụ</th><th scope="col">Sao Cửu Diệu</th></tr></thead><tbody>'+r.timeline.map(function(x,i){return '<tr'+(i===0?' class="folk-current"':'')+'><td>'+x.year+'</td><td>'+x.age+'</td><td>'+x.name+'</td></tr>';}).join('')+'</tbody></table></div>'+
   '<details><summary>Xem đầy đủ bảng tra và quy ước</summary><p>Chu kỳ lặp sau 9 tuổi: tuổi 1, 10, 19… dùng cùng dòng; tuổi 2, 11, 20… dùng dòng kế tiếp. Bảng giữ nguyên từ bản v49.6.3 của Thiên Mệnh.</p><table><thead><tr><th>Tuổi mụ mẫu</th><th>Bảng Nam</th><th>Bảng Nữ</th></tr></thead><tbody>'+rows+'</tbody></table><p>Dòng tuổi 9 tương ứng dư 0; năm sinh tính là 1 tuổi. Cửu Diệu có quy tắc riêng, không cộng chung Tam Tai, Kim Lâu và Hoang Ốc thành một mức hạn.</p></details><p><a href="/sao-giai-han/">Đọc hướng dẫn đầy đủ của cả chín sao →</a> · <a href="/kien-thuc/van-han-khong-danh-dong/">Phân biệt các hệ vận hạn →</a></p>'};
 }

 var builders={mole:buildMole,star:buildStar,palm:buildPalm};
 function plainReading(html){
  var body=document.createElement('div');body.innerHTML=html;
  function text(node){
   if(node.nodeType===3)return node.textContent;
   if(node.nodeType!==1)return '';
   var content=Array.from(node.childNodes).map(text).join('');
   if(node.tagName==='A')return content+' — '+new URL(node.getAttribute('href'),'https://thienmenh.top').href;
   if(node.tagName==='BR')return '\n';
   if(/^(TD|TH)$/.test(node.tagName))return content+' | ';
   return content+(/^(P|H3|H4|LI|TR|DT|DD|SUMMARY|ARTICLE|DETAILS|TABLE|DIV)$/.test(node.tagName)?'\n\n':'');
  }
  return text(body).replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
 }
 function render(kind,input,focus){
  if(kind==='mole')input={group:input.group,position:input.position,side:input.side,color:input.color};
  var root=roots[kind],error=root.querySelector('[data-folk-error]');error.textContent='';
  try{
   var model=builders[kind](input),out=root.querySelector('[data-folk-result]');
   out.innerHTML='<div class="folk-result-head"><span class="folk-eyebrow">'+names[kind]+' · Bản đọc tham khảo</span><h3>'+esc(model.title)+'</h3><p class="folk-lead">'+esc(model.sub)+'</p></div>'+model.html+'<div class="folk-actions"><button class="btn" type="button" data-folk-save>Lưu trên thiết bị</button><button class="btn ghost" type="button" data-folk-export>Tải ảnh kết quả</button><button class="btn ghost" type="button" data-folk-copy>Sao chép bài đọc</button></div><p class="folk-small">Kết quả giữ đúng lựa chọn lúc bấm xem. Chỉnh thông tin rồi bấm xem lại để tạo bài đọc mới. Dữ liệu lưu tại trình duyệt; quản lý tại từng công cụ hoặc xóa chung trong Hồ sơ của tôi.</p>';
   last[kind]={input:Object.assign({},input),title:model.title,text:model.title+'\n'+model.sub+'\n\n'+plainReading(model.html)+'\n\nTHIÊN MỆNH · Văn hóa tham khảo · thienmenh.top'};
   out.hidden=false;status(kind,'Đã tạo bài đọc.');if(focus){out.focus({preventScroll:true});out.scrollIntoView({behavior:'auto',block:'start'});}return true;
  }catch(e){error.textContent=e.message;return false;}
 }
 function exportPng(kind){
  var m=last[kind];if(!m)return Promise.resolve();
  return (document.fonts?document.fonts.ready:Promise.resolve()).then(function(){
   var c=document.createElement('canvas'),ctx=c.getContext('2d');if(!ctx)throw new Error('Trình duyệt chưa hỗ trợ xuất ảnh.');c.width=1200;ctx.font='25px "Be Vietnam Pro", sans-serif';
   var lines=[];m.text.split('\n').forEach(function(p){if(!p.trim()){lines.push('');return;}var row='';p.split(/\s+/).forEach(function(w){var next=row?row+' '+w:w;if(ctx.measureText(next).width<=1040){row=next;return;}if(row){lines.push(row);row='';}for(var ch of w){if(row&&ctx.measureText(row+ch).width>1040){lines.push(row);row='';}row+=ch;}});if(row)lines.push(row);});
   c.height=200+lines.length*43;ctx.fillStyle='#17151e';ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle='#a78b5c';ctx.strokeRect(30,30,1140,c.height-60);ctx.font='25px "Be Vietnam Pro", sans-serif';ctx.fillStyle='#eee5d8';lines.forEach(function(line,i){ctx.fillText(line,80,100+i*43);});
   return new Promise(function(resolve,reject){c.toBlob(function(blob){if(!blob){reject(new Error('Chưa tạo được ảnh.'));return;}var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='thien-menh-'+sections[kind]+'.png';a.click();setTimeout(function(){URL.revokeObjectURL(url);},1000);resolve();},'image/png');});
  });
 }
 Object.keys(names).forEach(function(kind){
  var root=document.querySelector('[data-folk-tool="'+kind+'"]');if(!root)return;roots[kind]=root;
  ({mole:mountMole,star:mountStar,palm:mountPalm})[kind](root);
  var footer=document.createElement('div');footer.innerHTML='<section class="folk-result" data-folk-result tabindex="-1" aria-label="Kết quả '+names[kind]+'" hidden></section><p class="folk-small" data-folk-message role="status" aria-live="polite"></p><section class="folk-history"><h3>Kết quả đã lưu trên thiết bị</h3><div data-folk-saved></div><a href="/#page-ho-so">Quản lý lưu trữ trong Hồ sơ của tôi →</a></section>';root.appendChild(footer);
  root.querySelector('form').addEventListener('submit',function(e){e.preventDefault();render(kind,Object.fromEntries(new FormData(e.target)),true);});
  root.addEventListener('click',async function(e){
   var b=e.target.closest('[data-folk-save],[data-folk-export],[data-folk-copy],[data-folk-open],[data-folk-delete]');if(!b)return;
   try{
    if(b.hasAttribute('data-folk-save')){
     if(!allowed()){status(kind,'Chưa lưu: chức năng lưu đang tắt. Bật trong Hồ sơ của tôi nếu bạn muốn lưu.');return;}
     var m=last[kind],rows=readStore();if(!m)return;
     rows=rows.filter(function(x){return !(x.kind===kind&&JSON.stringify(x.input)===JSON.stringify(m.input));});
     rows.unshift({id:crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2),kind:kind,title:m.title,input:m.input,when:new Date().toISOString()});localStorage.setItem(KEY,JSON.stringify(rows.slice(0,30)));histories();status(kind,'Đã lưu kết quả đang hiển thị trên thiết bị này.');
    }else if(b.hasAttribute('data-folk-delete')){
     localStorage.setItem(KEY,JSON.stringify(readStore().filter(function(x){return x.id!==b.dataset.folkDelete;})));histories();status(kind,'Đã bỏ lưu kết quả.');
    }else if(b.hasAttribute('data-folk-open')){
     var row=readStore().find(function(x){return x.id===b.dataset.folkOpen;});if(!row)return;
     var form=root.querySelector('form');if(root._restore)root._restore(row.input);else Object.keys(row.input).forEach(function(k){if(form.elements[k])form.elements[k].value=row.input[k];});
     render(kind,row.input,true);
    }else if(b.hasAttribute('data-folk-copy')){await navigator.clipboard.writeText(last[kind].text);status(kind,'Đã sao chép bài đọc.');}
    else {b.disabled=true;await exportPng(kind);status(kind,'Đã tạo ảnh kết quả để tải về.');}
   }catch(err){status(kind,'Chưa thực hiện được. '+err.message);}finally{b.disabled=false;}
  });
 });
 function sync(){people();histories();}
 Object.keys(roots).forEach(function(kind){new MutationObserver(function(){if(roots[kind].classList.contains('active'))sync();}).observe(roots[kind],{attributes:true,attributeFilter:['class']});});
 window.addEventListener('storage',sync);window.addEventListener('tm-folk-storage-changed',sync);
 window.TM_FOLK={refresh:sync};sync();
})();
