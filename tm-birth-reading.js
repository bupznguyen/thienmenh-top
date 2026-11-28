/* Thiên Mệnh: a reading from a civil birth date, separate from an hour-based chart. */
(function(global){'use strict';
 var VERSION='birth-reading-1.0.0';
 var STEM_SLUG=['giap','at','binh','dinh','mau','ky','canh','tan','nham','quy'];
 var BRANCH_SLUG=['ty','suu','dan','mao','thin','ty','ngo','mui','than','dau','tuat','hoi'];
 var MODALITY=['Tiên phong','Kiên định','Linh hoạt'];
 var ASTRO_IDS=['aries','taurus','gemini','cancer','leo','virgo','libra','scorpio','sagittarius','capricorn','aquarius','pisces'];
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
 function date(s){return s.day+'/'+s.month+'/'+s.year;}
 function lunar(s){return s.day+'/'+s.month+(s.leap?' nhuận':'')+'/'+s.year;}
 function section(id,title,parts){return {id:id,title:title,parts:parts.filter(function(p){return p.text;})};}
 function part(label,text){return {label:label,text:text};}
 function build(input){
  var s=input.solar,cal=global.TM_CALENDAR.details(s),hg=global.TM_HOA.fromLunarYear(cal.lunar.year),z=input.zodiac,p=input.profile,e=input.editorial,a=input.astro;
  if(!z||z.canChi!==hg.branch||!p||!e||!a)throw new Error('Chưa tải đủ nội dung đọc theo ngày sinh. Vui lòng tải lại trang.');
  var ai=ASTRO_IDS.indexOf(a.id),depth=input.astroDepth||[],context=input.astroContext||[],ed=hg.editorial,symbol=hg.symbol;
  var beforeTet=cal.lunar.year!==s.year;
  var cusp=(s.month===a.from[0]&&s.day===a.from[1])||(s.month===a.to[0]&&s.day===a.to[1]);
  var facts=[
   {label:'Con giáp theo năm âm lịch',value:z.name+' · '+z.animal},
   {label:'Nạp âm năm sinh',value:hg.napAm+' · '+hg.element},
   {label:'Thiên Can năm sinh',value:hg.stem+' · '+hg.yinYang+' '+hg.stemElement},
   {label:'Địa Chi năm sinh',value:hg.branch+' · hành '+hg.branchElement},
   {label:'Can Chi ngày sinh',value:cal.dayName},
   {label:'Cung hoàng đạo theo bảng ngày',value:a.name+' · '+a.dates}
  ];
  var sections=[
   section('portrait','01 · Chân dung gợi ý từ năm '+hg.name,[
    part('Nét riêng của Hoa Giáp',ed[0]),part('Góc nhìn từ tuổi '+hg.branch,e.core),
    part('Điểm mạnh để tự đối chiếu',p.strong),part('Mặt cần cân bằng',p.shadow)
   ]),
   section('element','02 · Hiểu nạp âm '+hg.napAm,[
    part('Hình tượng: '+symbol[0],symbol[1]),part('Một cách vận dụng',symbol[2]),
    part('Ba hành cần phân biệt','Can '+hg.stem+' thuộc '+hg.stemElement+', Chi '+hg.branch+' thuộc '+hg.branchElement+', còn nạp âm '+hg.napAm+' thuộc '+hg.element+'. Đây là ba lớp quy ước khác nhau, nên việc tên hành không trùng nhau không phải lỗi tính. Nạp âm năm sinh cũng khác Ngũ Hành Cục của lá số Tử Vi.'),
    part('Đọc cùng hoàn cảnh thực tế','Hình tượng nạp âm là chất liệu văn hóa để suy ngẫm về cách mình hành động và thích nghi. Nó không xác định cơ thể đang thừa hay thiếu một hành, không quyết định nghề nghiệp, màu bắt buộc hoặc khả năng thành công. Hai người cùng năm sinh vẫn có trải nghiệm và lựa chọn khác nhau.')
   ]),
   section('work','03 · Công việc & cách dùng nguồn lực',[
    part('Góc nhìn riêng của '+hg.name,ed[1]),part('Nhịp làm việc của tuổi '+hg.branch,e.work),
    part('Thói quen phối hợp',p.work+' '+p.comm),
    part('Thử với một việc đang làm','Chọn một nhiệm vụ hiện tại, viết kết quả cần bàn giao và thời hạn rõ ràng. Xem gợi ý nào ở trên giúp mình tiến thêm một bước, rồi thử trong một tuần. Với việc liên quan tiền bạc, quyết định dựa trên ngân sách, điều khoản và dữ kiện thực tế; hồ sơ này không tính lợi nhuận hay dự báo thu nhập.')
   ]),
   section('relationships','04 · Tình cảm, gia đình & giao tiếp',[
    part('Góc nhìn riêng của '+hg.name,ed[2]),part('Cách giữ kết nối',e.relation),
    part('Khi chịu áp lực',p.pressure),
    part('Một cuộc trò chuyện có thể thử','Chọn một việc gần đây khiến mình vui hoặc khó chịu. Nói theo ba ý: chuyện gì đã xảy ra, mình cảm thấy thế nào và mình mong một thay đổi cụ thể nào. Hỏi người kia có cách hiểu khác không. Các mô tả cùng tuổi không đủ để kết luận hợp hay khắc một người, cũng không xác định thời điểm kết hôn hoặc chuyện tương lai của gia đình.')
   ]),
   section('astro','05 · Góc nhìn hoàng đạo: '+a.name,[
    part('Bảng ngày đang dùng',a.dates+' dương lịch · nguyên tố '+a.element+' · tính chất '+MODALITY[ai%3]+' · hành tinh chủ quản '+a.planet+'. Đây là bảng khoảng ngày phổ biến, chưa tính kinh độ Mặt Trời theo thời điểm sinh.'),
    part('Điểm để tự quan sát',depth[0]||a.trait),part('Trong công việc',context[0]||a.career),part('Trong quan hệ',context[1]||a.love),
    part('Một tình huống để thử',depth[1]),
    part('Phạm vi của góc nhìn này',(cusp?'Ngày sinh nằm ở ranh giới khoảng ngày của bảng. Cung thực tế có thể khác tùy năm, giờ và nơi sinh; tên cung trên chỉ là kết quả tra bảng. ':'')+'Hệ hoàng đạo phương Tây được đọc riêng với Can Chi và nạp âm. Không cộng các lớp thành một điểm tính cách. Hồ sơ này chưa tính Mặt Trăng, cung Mọc, các nhà hay góc hợp; không suy ra chúng từ ngày sinh.')
   ]),
   section('practice','06 · Ví dụ & câu hỏi tự đối chiếu',[
    part('Tình huống từ Hoa Giáp '+hg.name,ed[3]),part('Tình huống của tuổi '+hg.branch,e.example),
    part('Lấy lại nhịp cân bằng',e.balance),
    part('Ba câu hỏi cho tuần này','Điểm nào trong những mô tả trên đúng với một tình huống cụ thể của mình, và điểm nào không đúng? Mình đang cần thêm ranh giới, sự kiên trì hay sự phối hợp? Một việc nhỏ nào có thể thử trong bảy ngày rồi đánh giá bằng kết quả thực tế?')
   ])
  ];
  var links=[
   {title:'Hồ sơ '+hg.name+' trong 60 Hoa Giáp',href:'/60-hoa-giap/'+STEM_SLUG[hg.index%10]+'-'+BRANCH_SLUG[hg.index%12]+'/'},
   {title:'Can Chi và 12 con giáp',href:'/kien-thuc/can-chi-va-con-giap/'},
   {title:'Hiểu ngũ hành',href:'/kien-thuc/hieu-ngu-hanh/'},
   {title:'Nguồn gốc cung hoàng đạo',href:'/kien-thuc/nguon-goc-hoang-dao/'},
   {title:'Quy ước lập lá số Tử Vi',href:'/kien-thuc/an-sao-quy-uoc/'}
  ];
  return {version:VERSION,solar:{day:s.day,month:s.month,year:s.year},lunar:cal.lunar,yearName:hg.name,zodiacName:z.name,napAm:hg.napAm,element:hg.element,astroName:a.name,beforeTet:beforeTet,cusp:cusp,facts:facts,sections:sections,links:links};
 }
 function render(m){
  var h='<div class="birth-reading" data-birth-profile><div class="birth-intro"><span class="birth-kicker">HỒ SƠ THEO NGÀY SINH</span><h3>'+(m.hasChart?'Đọc hồ sơ theo ngày sinh':'Chưa biết giờ sinh, vẫn có thể khám phá')+'</h3><p>Dưới đây là dữ kiện lịch và sáu phần đọc từ năm sinh, nạp âm, con giáp cùng hoàng đạo. Các đoạn diễn giải là góc nhìn văn hóa để tự đối chiếu với trải nghiệm của mình.</p><span class="birth-tag">Không cần giờ sinh</span><span class="birth-tag">'+esc(m.yearName)+' · '+esc(m.napAm)+'</span></div>';
  h+='<div class="birth-facts" aria-label="Dữ kiện tra theo ngày sinh">'+m.facts.map(function(f){return '<div><span>'+esc(f.label)+'</span><b>'+esc(f.value)+'</b></div>';}).join('')+'</div>';
  if(m.beforeTet)h+='<p class="birth-boundary">Ngày '+date(m.solar)+' còn thuộc năm '+m.lunar.year+' âm lịch, nên dùng tuổi '+esc(m.yearName)+' theo mốc Tết, không lấy riêng năm dương lịch '+m.solar.year+'.</p>';
  h+='<nav class="birth-jumps" aria-label="Các phần đọc"><span>Đọc nhanh</span>'+m.sections.map(function(s){return '<button type="button" data-birth-jump="'+s.id+'">'+esc(s.title.split(' · ')[0])+' · '+esc({portrait:'Chân dung',element:'Nạp âm',work:'Công việc',relationships:'Quan hệ',astro:'Hoàng đạo',practice:'Tự đối chiếu'}[s.id])+'</button>';}).join('')+'</nav>';
  m.sections.forEach(function(s){h+='<section class="birth-section" data-birth-section="'+s.id+'"><h3 tabindex="-1">'+esc(s.title)+'</h3><p class="birth-section-note">'+(s.id==='astro'?'Tra bảng ngày dương lịch · diễn giải hoàng đạo phương Tây':'Diễn giải biểu tượng theo năm sinh · không phải kết luận từ bàn sao')+'</p><div class="birth-reading-grid">'+s.parts.map(function(p){return '<div><h4>'+esc(p.label)+'</h4><p>'+esc(p.text)+'</p></div>';}).join('')+'</div></section>';});
  h+='<section class="birth-section birth-next"><h3>Tài liệu đọc tiếp</h3><div class="birth-reading-grid"><div><h4>Tài liệu dành cho hồ sơ này</h4><ul>'+m.links.map(function(l){return '<li><a href="'+l.href+'">'+esc(l.title)+'</a></li>';}).join('')+'</ul></div>'+(m.hasChart?'':'<div class="tuvi-missing" role="note"><h4>Bàn sao Tử Vi cần thêm giờ sinh</h4><p>Mệnh, Thân, vị trí sao và đại hạn chưa được lập. Khi tìm được giờ sinh từ giấy tờ hoặc người thân, anh/chị có thể bổ sung để mở bàn sao; toàn bộ phần đọc theo ngày sinh ở trên vẫn dùng được.</p><button type="button" class="btn ghost small" data-birth-add-time>Bổ sung giờ sinh</button></div>')+'</div></section>';
  h+='<details class="birth-method"><summary>Cách xác định dữ kiện & nguồn nội dung</summary><p>Ngày dương '+date(m.solar)+' được đổi sang '+lunar(m.lunar)+' âm lịch bằng lõi lịch Việt Nam UTC+7 của website. Năm Can Chi đổi tại Tết; nạp âm tra bảng 60 Hoa Giáp. Can Chi ngày tính theo ngày dân sự đổi lúc 00:00. Khi chưa có giờ, lựa chọn giờ Tý và an sao tháng nhuận chưa được áp dụng.</p><p>Nội dung Hoa Giáp, con giáp và hoàng đạo do Thiên Mệnh biên soạn từ các hồ sơ sẵn có trên website. Năm sinh quyết định nhóm bài Hoa Giáp/con giáp; ngày và tháng dương quyết định nhóm bài hoàng đạo. Không dùng tên, giới tính hoặc số ngẫu nhiên để tạo lời luận. Các mô tả không thay cho việc tìm hiểu con người thực tế.</p><p>Phiên bản nội dung: '+esc(VERSION)+'. Chỉ mang tính tham khảo văn hóa, giải trí; không phải dự đoán khoa học.</p></details>';
  h+='<div class="export-row"><button type="button" class="btn" id="exportLaSo">⬇ Xuất toàn bộ hồ sơ ngày sinh</button></div></div>';
  return h;
 }
 function summary(m){return 'Hồ sơ theo ngày sinh tại Thiên Mệnh: '+m.yearName+' · '+m.napAm+' ('+m.element+') · '+m.astroName+' theo bảng ngày. '+(m.hasChart?'Phần bài đọc theo ngày sinh tách riêng với bàn sao Tử Vi.':'Chưa có giờ sinh; đọc theo năm và ngày, chưa lập bàn sao Tử Vi.')+' Nội dung tham khảo văn hóa.';}
 function exportReading(m,name){
  var canvas=document.createElement('canvas'),g=canvas.getContext('2d'),width=1200,margin=60,lines=[],y=72;
  function add(t,size,color,bold,space){g.font=(bold?'bold ':'')+size+'px sans-serif';var line='',words=String(t).split(/\s+/);words.forEach(function(w){var next=line?line+' '+w:w;if(g.measureText(next).width>width-margin*2&&line){lines.push({text:line,y:y,size:size,color:color,bold:bold});y+=Math.ceil(size*1.65);line=w;}else line=next;});if(line){lines.push({text:line,y:y,size:size,color:color,bold:bold});y+=Math.ceil(size*1.65);}y+=space||0;}
  add('THIÊN MỆNH · HỒ SƠ THEO NGÀY SINH',30,'#f4e2b0',true,10);
  add(String(name||'Hồ sơ của bạn').slice(0,120),29,'#f4e2b0',true,8);
  add('Dương lịch '+date(m.solar)+' · Âm lịch '+lunar(m.lunar),22,'#c6c5d9',false,16);
  m.facts.forEach(function(f){add(f.label+': '+f.value,22,'#edeaf5',false,4);});
  if(m.beforeTet)add('Ngày sinh còn thuộc năm '+m.lunar.year+' âm lịch; tuổi đổi theo Tết.',22,'#f4e2b0',false,10);
  add('Diễn giải chung theo năm/ngày sinh để tự đối chiếu. Ảnh này chỉ chứa hồ sơ ngày sinh, không gồm bàn sao.',22,'#c6c5d9',false,20);
  m.sections.forEach(function(s){add(s.title,28,'#f4e2b0',true,12);s.parts.forEach(function(p){add(p.label,23,'#f4e2b0',true,2);add(p.text,22,'#edeaf5',false,12);});y+=12;});
  add('Đọc tiếp tại thienmenh.top',26,'#f4e2b0',true,6);m.links.forEach(function(l){add(l.title+' · thienmenh.top'+l.href,20,'#c6c5d9',false,4);});
  add('Thiên Mệnh biên soạn · '+VERSION+' · Nội dung văn hóa tham khảo, không phải dự đoán khoa học.',20,'#c6c5d9',false,12);
  canvas.width=width;canvas.height=Math.ceil(y+margin);g.fillStyle='#141127';g.fillRect(0,0,width,canvas.height);
  lines.forEach(function(l){g.font=(l.bold?'bold ':'')+l.size+'px sans-serif';g.fillStyle=l.color;g.fillText(l.text,margin,l.y);});
  canvas.toBlob(function(blob){if(!blob)return;var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='thien-menh-ho-so-ngay-sinh.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);},'image/png');
 }
 function bind(root,m,name){
  root.querySelectorAll('[data-birth-jump]').forEach(function(b){b.addEventListener('click',function(){var h=root.querySelector('[data-birth-section="'+b.dataset.birthJump+'"] h3');if(h){h.scrollIntoView({block:'start',behavior:'instant'});h.focus({preventScroll:true});}});});
  var add=root.querySelector('[data-birth-add-time]');if(add)add.addEventListener('click',function(){var c=document.getElementById('fNoTime'),t=document.getElementById('fTime');if(c){c.checked=false;c.dispatchEvent(new Event('change'));}if(t){t.scrollIntoView({block:'center',behavior:'instant'});t.focus({preventScroll:true});}});
  var exp=root.querySelector('#exportLaSo');if(exp)exp.addEventListener('click',function(){exportReading(m,name);});
 }
 global.TM_BIRTH_READING=Object.freeze({version:VERSION,build:build,render:render,bind:bind,summary:summary,exportReading:exportReading});
})(window);
