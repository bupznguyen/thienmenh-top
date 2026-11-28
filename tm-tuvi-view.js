/* Thiên Mệnh — deterministic natal chart rendering. No remote requests. */
(function(global){'use strict';
 var BRIGHT={M:'Miếu',V:'Vượng','Đ':'Đắc',B:'Bình hòa',H:'Hãm'};
 var CUNG_URLS={'Mệnh':'cung-menh','Phụ Mẫu':'cung-phu-mau','Phúc Đức':'cung-phuc-duc','Điền Trạch':'cung-dien-trach','Quan Lộc':'cung-quan-loc','Nô Bộc':'cung-no-boc','Thiên Di':'cung-thien-di','Tật Ách':'cung-tat-ach','Tài Bạch':'cung-tai-bach','Tử Tức':'cung-tu-tuc','Phu Thê':'cung-phu-the','Huynh Đệ':'cung-huynh-de'};
 var STAR_URLS={1:'tu-vi',2:'liem-trinh',3:'thien-dong',4:'vu-khuc',5:'thai-duong',6:'thien-co',7:'thien-phu',8:'thai-am',9:'tham-lang',10:'cu-mon',11:'thien-tuong',12:'thien-luong',13:'that-sat',14:'pha-quan'};
 var POS=[[4,3],[4,2],[4,1],[3,1],[2,1],[1,1],[1,2],[1,3],[1,4],[2,4],[3,4],[4,4]];
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
 function date(s){return s.day+'/'+s.month+'/'+s.year;}
 function lunar(s){return s.day+'/'+s.month+(s.leap?' nhuận':'')+'/'+s.year;}
 function rules(c){return (c.conventions.leapRule==='split-month'?'Tháng nhuận: ngày 1–15 giữ tháng, từ 16 tính tháng kế':'Tháng nhuận: giữ số tháng âm lịch')+' · '+(c.conventions.dayRule==='zi-start'?'Đổi ngày an sao từ 23:00':'Đổi ngày an sao từ 00:00')+' · UTC+7';}
 function star(s){return '<span class="tuvi-star'+(s.major?' tuvi-major':'')+(s.id>=92&&s.id<=95?' tuvi-hoa':'')+'" data-star-id="'+s.id+'">'+(STAR_URLS[s.id]?'<a href="/kien-thuc/sao-'+STAR_URLS[s.id]+'/">'+esc(s.name)+'</a>':esc(s.name))+(s.brightness?' <abbr title="'+esc(BRIGHT[s.brightness])+'">'+esc(s.brightness)+'</abbr>':'')+'</span>';}
 function details(p){
  var major=p.stars.filter(function(s){return s.major;}),other=p.stars.filter(function(s){return !s.major&&!s.stage;}),stage=p.stars.find(function(s){return s.stage;});
  return '<div class="tuvi-majors">'+(major.length?major.map(star).join(''):'<span class="tuvi-empty">Vô chính diệu</span>')+'</div>'+
   '<div class="tuvi-aux">'+other.map(star).join('')+'</div>'+
   '<div class="tuvi-palace-foot">'+(stage?esc(stage.name)+' · ':'')+'Đại hạn '+p.decade.from+'–'+p.decade.to+' tuổi mụ</div>';
 }
 function render(c,name,reading){
  var natal=global.TM_CALENDAR.solar(c.solar.day,c.solar.month,c.solar.year);
  var h='<div class="result-card tuvi-result"><div class="result-name">'+esc(name||(c.complete?'Lá số của bạn':'Hồ sơ theo ngày sinh'))+'</div><div class="result-sub">'+esc(c.gender||'')+' · Dương lịch '+date(c.solar)+' · '+(c.time?esc(c.time):'Chưa rõ giờ sinh')+'</div>';
  h+='<div class="kv-grid"><div class="kv"><div class="k">Âm lịch ngày sinh</div><div class="v">'+lunar(natal)+'</div></div><div class="kv"><div class="k">'+(c.complete?'Can Chi năm dùng an sao':'Can Chi năm sinh')+'</div><div class="v">'+esc(c.yearStem+' '+c.yearBranch)+'</div></div>';
  if(c.complete)h+='<div class="kv"><div class="k">Mệnh · Thân</div><div class="v">'+esc(c.palaces[c.menh].branch)+' · '+esc(c.palaces[c.than].branch)+'</div></div><div class="kv"><div class="k">Ngũ hành cục</div><div class="v">'+esc(c.cucName)+'</div></div>';
  h+='</div>';
  if(!global.TM_BIRTH_READING||!reading)throw new Error('Chưa tải được hồ sơ theo ngày sinh. Vui lòng tải lại trang.');
  h+=global.TM_BIRTH_READING.render(reading);
  if(!c.complete)return h+'</div>';
  h+='<details class="block" id="tuviChartDetails" open><summary>Bàn sao &amp; đại hạn</summary>';
  h+='<p class="tuvi-rules">'+esc(rules(c))+'</p>';
  if(c.conventions.dayRule==='zi-start'&&c.time&&c.time.slice(0,2)==='23')h+='<p class="info-box">Sinh lúc '+esc(c.time)+': theo lựa chọn đổi ngày từ 23:00, ngày dùng an sao là '+date(c.effectiveSolar)+' dương lịch, tức '+lunar(c.lunar)+' âm lịch. Ngày sinh đã nhập vẫn được giữ nguyên.</p>';
  if(c.lunar.leap)h+='<p class="info-box">Ngày sinh dùng an sao thuộc tháng nhuận. Tháng dùng an Mệnh, Thân và các sao theo tháng là <b>'+c.effectiveMonth+'</b>; ngày âm lịch vẫn là '+c.lunar.day+'. Kết quả có thể khác khi đổi quy ước tháng nhuận.</p>';
  h+='<div class="tuvi-actions"><button type="button" class="btn ghost small" data-tuvi-layout aria-pressed="false">Xem dạng danh sách</button><a href="/kien-thuc/an-sao-quy-uoc/">Quy ước và nguồn đối chiếu</a></div><p class="tuvi-mobile-note">Trên màn hình nhỏ, các cung xếp thành danh sách để dễ đọc.</p>';
  h+='<div class="tuvi-board" aria-label="Lá số Tử Vi 12 cung">';
  h+='<div class="tuvi-center"><h3>THIÊN MỆNH</h3><p>'+esc(name||'Lá số Tử Vi')+'</p><p>'+esc(c.yinYang+' '+c.gender)+'<br>'+esc(c.yearStem+' '+c.yearBranch)+'<br>'+lunar(c.lunar)+' âm lịch<br>Giờ '+esc(['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'][c.hourIndex])+'</p><p><b>'+esc(c.cucName)+'</b></p><p>'+c.starCount+' sao · gồm 14 chính tinh<br>Tứ Hóa · Tuần/Triệt<br>Đại hạn '+(c.direction===1?'thuận':'nghịch')+'</p><small>Quy tắc Việt Nam<br>Tham khảo văn hóa</small></div>';
  c.palaces.forEach(function(p){h+='<article class="tuvi-palace'+(p.index===c.menh?' tuvi-menh':'')+'" data-palace-index="'+p.index+'" style="grid-row:'+POS[p.index][0]+';grid-column:'+POS[p.index][1]+'"><header><h4><a href="/kien-thuc/'+CUNG_URLS[p.name]+'/">'+esc(p.name)+'</a></h4>'+(p.body?'<span class="tuvi-body">THÂN</span>':'')+'</header><div class="tuvi-branch">'+esc(p.stem+' '+p.branch)+(p.tuan?' <b class="tuvi-barrier">Tuần</b>':'')+(p.triet?' <b class="tuvi-barrier">Triệt</b>':'')+'</div>'+details(p)+'</article>';});
  h+='</div><p class="qual-note">M: Miếu · V: Vượng · Đ: Đắc · B: Bình hòa · H: Hãm. Sao không có ký hiệu là mục chưa có giá trị trong bảng trạng thái đang dùng; không tự suy ra là bình hòa. “Vô chính diệu” nghĩa là cung không có 14 chính tinh, không phải thiếu dữ liệu.</p>';
  h+='<div class="block"><h3>Đại hạn theo từng cung</h3><p>Khởi từ số cục tại Mệnh; Dương nam, Âm nữ đi thuận, Âm nam, Dương nữ đi nghịch. Tuổi ở đây là tuổi mụ theo quy tắc, không phải ngày sinh nhật dương lịch.</p><div class="tuvi-decades">'+c.palaces.slice().sort(function(a,b){return a.decade.from-b.decade.from;}).map(function(p){return '<div><b>'+p.decade.from+'–'+p.decade.to+'</b><span>'+esc(p.name+' · '+p.branch)+'</span></div>';}).join('')+'</div></div>';
  h+='<div class="block"><h3>Đọc lá số theo dữ kiện</h3><p>Vị trí cung, sao, Tứ Hóa và các khoảng đại hạn trên được tính từ dữ liệu sinh cùng quy ước đã chọn. Chưa sinh lời luận cá nhân về sự kiện, sức khỏe hay tài chính từ các sao này. Các bài trong Thư Các là tài liệu học chung.</p><p><a href="/kien-thuc/hoc-14-chinh-tinh/">Học 14 chính tinh</a> · <a href="/kien-thuc/tu-hoa-doc-sau/">Đọc Tứ Hóa</a> · <a href="/kien-thuc/van-han-khong-danh-dong/">Phân biệt các tầng vận</a></p><p class="qual-note">Bộ sao và bảng trạng thái theo <a href="'+esc(global.TM_TUVI.source)+'" target="_blank" rel="noopener noreferrer">doanguyen/lasotuvi</a>; vị trí 14 chính tinh, Mệnh–Thân và Cục được đối chiếu thêm với iztro. Một số quy tắc phụ tinh khác giữa các trường phái; xem quy ước để đối chiếu cùng hệ.</p></div>';
  h+='<div class="export-row"><button type="button" class="btn" id="exportTuviChart">⬇ Xuất ảnh đủ cung và sao</button></div><p class="qual-note">Tính cục bộ trên trình duyệt. Nội dung văn hóa tham khảo; không phải dự đoán khoa học.</p></details></div>';
  return h;
 }
 function exportChart(c,name){
  if(!c.complete)return;
  var cellHeight=Math.max(520,150+26*Math.max.apply(null,c.palaces.map(function(p){return p.stars.filter(function(s){return !s.stage;}).length;}))),footerY=180+4*cellHeight;
  var canvas=document.createElement('canvas');canvas.width=2000;canvas.height=footerY+180;
  var g=canvas.getContext('2d');g.fillStyle='#101a26';g.fillRect(0,0,2000,canvas.height);g.fillStyle='#f4e2b0';g.font='bold 38px serif';g.fillText('THIÊN MỆNH · LÁ SỐ TỬ VI',55,58);g.font='25px sans-serif';g.fillText(String(name||'Lá số của bạn').slice(0,70),55,102);g.font='21px sans-serif';g.fillText(date(c.solar)+' · '+c.time+' · '+c.gender+' · Âm lịch dùng an sao '+lunar(c.lunar),55,140);
  function text(s,x,y,w,font,color){g.font=font;g.fillStyle=color;var line='',lines=[];String(s).split(' ').forEach(function(word){var test=line?line+' '+word:word;if(g.measureText(test).width>w&&line){lines.push(line);line=word;}else line=test;});if(line)lines.push(line);lines.forEach(function(t,i){g.fillText(t,x,y+i*26);});return lines.length*26;}
  c.palaces.forEach(function(p){var x=40+(POS[p.index][1]-1)*480,y=180+(POS[p.index][0]-1)*cellHeight;g.strokeStyle=p.index===c.menh?'#e9c77f':'#526174';g.lineWidth=p.index===c.menh?3:1;g.strokeRect(x,y,480,cellHeight);g.fillStyle='#f4e2b0';g.font='bold 25px serif';g.fillText(p.name+(p.body?' · THÂN':''),x+16,y+36);g.font='21px sans-serif';g.fillText(p.stem+' '+p.branch+(p.tuan?' · Tuần':'')+(p.triet?' · Triệt':''),x+16,y+68);var yy=y+105;p.stars.filter(function(s){return !s.stage;}).sort(function(a,b){return Number(b.major)-Number(a.major);}).forEach(function(s){yy+=text(s.name+(s.brightness?' ('+s.brightness+')':''),x+16,yy,448,s.major?'bold 22px sans-serif':'20px sans-serif',s.major?'#f4e2b0':'#e5eaf0');});var stage=p.stars.find(function(s){return s.stage;});g.font='18px sans-serif';g.fillStyle='#bec8d4';g.fillText((stage?stage.name+' · ':'')+'Đại hạn '+p.decade.from+'–'+p.decade.to,x+16,y+cellHeight-20);});
  g.font='bold 34px serif';g.fillStyle='#f4e2b0';g.fillText('THIÊN MỆNH',800,930);text(name||'Lá số của bạn',575,1000,850,'28px serif','#f4e2b0');text(c.yearStem+' '+c.yearBranch+' · '+c.cucName,575,1110,850,'26px sans-serif','#e5eaf0');text('Mệnh tại '+c.palaces[c.menh].branch+' · Thân tại '+c.palaces[c.than].branch,575,1190,850,'26px sans-serif','#e5eaf0');text(rules(c),575,1280,850,'22px sans-serif','#bec8d4');text('Đại hạn '+(c.direction===1?'thuận':'nghịch')+' · Tuổi mụ',575,1420,850,'22px sans-serif','#bec8d4');text('109 sao theo bộ quy tắc Việt Nam; diễn giải văn hóa tham khảo.',575,1500,850,'22px sans-serif','#bec8d4');
  text(rules(c),45,footerY+60,1910,'20px sans-serif','#bec8d4');text('M: Miếu · V: Vượng · Đ: Đắc · B: Bình hòa · H: Hãm · Engine '+c.version,45,footerY+100,1910,'20px sans-serif','#bec8d4');text('Nguồn bộ sao: doanguyen/lasotuvi (MIT). Không phải dự đoán khoa học.',45,footerY+140,1910,'20px sans-serif','#bec8d4');
  canvas.toBlob(function(blob){if(!blob)return;var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='thien-menh-la-so-tu-vi.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);},'image/png');
 }
 function bind(root,c,name,reading){
  root.classList.remove('tuvi-list');
  global.TM_BIRTH_READING.bind(root,reading,name);
  if(!c.complete)return;
  var b=root.querySelector('[data-tuvi-layout]');if(b)b.addEventListener('click',function(){var list=root.classList.toggle('tuvi-list');b.setAttribute('aria-pressed',String(list));b.textContent=list?'Xem dạng bàn sao':'Xem dạng danh sách';});
  var exp=root.querySelector('#exportTuviChart');if(exp)exp.addEventListener('click',function(){exportChart(c,name);});
 }
 global.TM_TUVI_VIEW=Object.freeze({render:render,bind:bind,exportChart:exportChart});
})(window);
