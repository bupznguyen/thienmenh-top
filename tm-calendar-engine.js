/* Vietnamese civil calendar. Reuses the site's astronomical UTC+7 core.
 * Dates are civil Gregorian dates, not browser-local instants. No remote API. */
(function(){
  'use strict';
  var core=window.TM_LUNAR_CORE;
  if(!core)return;
  var CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
  var CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
  var HOURS=[[0,1,3,6,8,9],[2,3,5,8,10,11],[0,1,4,5,7,10],[0,2,3,6,7,9],[2,4,5,8,9,11],[1,4,6,7,10,11]];
  var SOLAR={'1-1':'Tết Dương lịch','3-2':'Ngày thành lập Đảng Cộng sản Việt Nam','8-3':'Ngày Quốc tế Phụ nữ','26-3':'Ngày thành lập Đoàn TNCS Hồ Chí Minh','30-4':'Ngày Giải phóng miền Nam, thống nhất đất nước','1-5':'Ngày Quốc tế Lao động','7-5':'Ngày chiến thắng Điện Biên Phủ','19-5':'Ngày sinh Chủ tịch Hồ Chí Minh','1-6':'Ngày Quốc tế Thiếu nhi','28-6':'Ngày Gia đình Việt Nam','27-7':'Ngày Thương binh – Liệt sĩ','19-8':'Ngày Cách mạng tháng Tám thành công','2-9':'Quốc khánh Việt Nam','10-10':'Ngày Giải phóng Thủ đô','20-10':'Ngày Phụ nữ Việt Nam','20-11':'Ngày Nhà giáo Việt Nam','22-12':'Ngày thành lập Quân đội nhân dân Việt Nam'};
  var LUNAR={'1-1':'Mùng Một Tết Nguyên đán','2-1':'Mùng Hai Tết','3-1':'Mùng Ba Tết','15-1':'Tết Nguyên tiêu','3-3':'Tết Hàn thực','10-3':'Giỗ Tổ Hùng Vương','15-4':'Lễ Phật đản (ngày âm lịch truyền thống)','5-5':'Tết Đoan ngọ','7-7':'Thất tịch','15-7':'Lễ Vu lan','15-8':'Tết Trung thu','23-12':'Ngày ông Công, ông Táo'};
  var cache=new Map();
  function mod(a,b){return(a%b+b)%b;}
  function civil(d,m,y){return{day:d,month:m,year:y};}
  function valid(d,m,y){
    if(!Number.isInteger(d)||!Number.isInteger(m)||!Number.isInteger(y)||y<1900||y>2100||m<1||m>12||d<1)return false;
    return d<=new Date(Date.UTC(y,m,0)).getUTCDate();
  }
  function stamp(s){return Date.UTC(s.year,s.month-1,s.day);}
  function fromStamp(ms){var dt=new Date(ms);return civil(dt.getUTCDate(),dt.getUTCMonth()+1,dt.getUTCFullYear());}
  function solar(d,m,y){if(!valid(d,m,y))throw new Error('Ngày dương lịch không hợp lệ. Chọn năm từ 1900 đến 2100.');return core.solar2lunar(d,m,y);}
  function lunar(d,m,y,leap){
    if(!Number.isInteger(y)||y<1899||y>2100||!Number.isInteger(m)||m<1||m>12||!Number.isInteger(d)||d<1||d>30)throw new Error('Ngày âm lịch không hợp lệ.');
    if(!cache.has(y)){
      var map=new Map(),start=Math.max(Date.UTC(y,0,1),Date.UTC(1900,0,1)),end=Math.min(Date.UTC(y+1,2,1),Date.UTC(2101,0,1));
      for(var ms=start;ms<end;ms+=86400000){var s=fromStamp(ms),l=core.solar2lunar(s.day,s.month,s.year);if(l.year===y)map.set([l.day,l.month,l.leap?1:0].join('-'),s);}
      if(cache.size>=6)cache.delete(cache.keys().next().value);
      cache.set(y,map);
    }
    var found=cache.get(y).get([d,m,leap?1:0].join('-'));
    if(!found)throw new Error('Ngày hoặc tháng nhuận này không tồn tại, hoặc kết quả nằm ngoài phạm vi dương lịch 1900–2100. Hãy kiểm tra lại.');
    return Object.assign({},found);
  }
  function holidays(s,l){
    l=l||solar(s.day,s.month,s.year);var result=[];
    if(SOLAR[s.day+'-'+s.month])result.push(SOLAR[s.day+'-'+s.month]);
    if(!l.leap&&LUNAR[l.day+'-'+l.month])result.push(LUNAR[l.day+'-'+l.month]);
    if(l.month===12&&l.day>=29){var n=fromStamp(stamp(s)+86400000),nl=core.solar2lunar(n.day,n.month,n.year);if(nl.day===1&&nl.month===1)result.push('Tất niên · đêm Giao thừa');}
    var extra=window.TM_CALENDAR_CONTENT;
    if(extra){extra.international.concat(extra.cultural).forEach(function(h){if(h.day===s.day&&h.month===s.month&&result.indexOf(h.name)<0)result.push(h.name);});}
    return result;
  }
  function observances(s,l){
    var extra=window.TM_CALENDAR_CONTENT,all=holidays(s,l);
    return all.map(function(name){var match=extra&&extra.international.concat(extra.cultural).find(function(h){return h.name===name;}),existingInternational=name==='Ngày Quốc tế Phụ nữ'||name==='Ngày Quốc tế Lao động';return{name:name,category:match?match.category:existingInternational?'international':'vietnam',source:match?match.source||'':''};});
  }
  function almanac(s){
    var data=window.TM_CALENDAR_CONTENT;if(!data||!core.sunSector)return null;
    var l=solar(s.day,s.month,s.year),j=core.jdFromDate(s.day,s.month,s.year),ci=mod(j+9,10),bi=mod(j+1,12);
    // Civil-day convention: a solar term takes effect on its UTC+7 transition date.
    // Close of day is used only to choose the civil date; no precise ingress time is claimed.
    var start=core.sunSector(j,24),end=core.sunSector(j+1-1e-7,24),monthBranch=core.solarMonthBranch(s.day,s.month,s.year);
    var ti=mod(bi-monthBranch,12),li=mod(l.month+l.day-2,6),mi=mod(j+11,28),taboos=[];
    if([3,7,13,18,22,27].indexOf(l.day)>=0)taboos.push({name:'Tam Nương',rule:'Ngày '+l.day+' âm lịch, thuộc bộ 3, 7, 13, 18, 22, 27.'});
    if([5,14,23].indexOf(l.day)>=0)taboos.push({name:'Nguyệt Kỵ',rule:'Ngày '+l.day+' âm lịch, thuộc bộ 5, 14, 23.'});
    if(ti===6)taboos.push({name:'Nguyệt Phá',rule:'Chi ngày '+CHI[bi]+' đối xung Chi tháng tiết khí '+CHI[monthBranch]+'.'});
    return{version:data.version,taboos:taboos,lucDieu:{index:li,name:data.lucDieu[li][0],symbol:data.lucDieu[li][1],text:data.lucDieu[li][2]},
      truc:{index:ti,name:data.truc[ti][0],symbol:data.truc[ti][1],text:data.truc[ti][2],monthBranch:CHI[monthBranch]},
      mansion:{index:mi,name:data.mansions[mi],group:['Thanh Long · phương Đông','Huyền Vũ · phương Bắc','Bạch Hổ · phương Tây','Chu Tước · phương Nam'][Math.floor(mi/7)]},
      solarTerm:{name:data.terms[end],previous:data.terms[start],transition:start!==end},
      directions:{hy:['Đông Bắc','Tây Bắc','Tây Nam','Nam','Đông Nam'][ci%5],tai:['Đông Nam','Đông Nam','Đông','Đông','Bắc','Nam','Tây Nam','Tây Nam','Tây','Tây Bắc'][ci]}};
  }
  function details(s){
    var l=solar(s.day,s.month,s.year),j=core.jdFromDate(s.day,s.month,s.year),ci=mod(j+9,10),bi=mod(j+1,12),yi=mod(l.year-4,10),mi=mod(yi*2+l.month+1,10),cycle=mod(j+49,60);
    return{lunar:l,weekday:new Date(stamp(s)).getUTCDay(),dayName:CAN[ci]+' '+CHI[bi],monthName:CAN[mi]+' '+CHI[mod(l.month+1,12)],yearName:CAN[yi]+' '+CHI[mod(l.year-4,12)],napAm:core.napAm[Math.floor(cycle/2)],holidays:holidays(s,l),observances:observances(s,l),almanac:almanac(s),hours:HOURS[bi%6].map(function(i){return{name:CHI[i],range:i===0?'23:00–01:00':String(i*2-1).padStart(2,'0')+':00–'+String(i*2+1).padStart(2,'0')+':00'};})};
  }
  function today(){var parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Ho_Chi_Minh',day:'numeric',month:'numeric',year:'numeric'}).formatToParts(new Date()),r={};parts.forEach(function(p){if(p.type!=='literal')r[p.type]=Number(p.value);});return civil(r.day,r.month,r.year);}
  window.TM_CALENDAR=Object.freeze({valid:valid,solar:solar,lunar:lunar,details:details,holidays:holidays,observances:observances,almanac:almanac,today:today,stamp:stamp,fromStamp:fromStamp});
})();
