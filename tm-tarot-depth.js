(function(){
 'use strict';
 var positions={
 'Hiện tại':'Đọc lá này như góc nhìn về tình huống đang diễn ra, không phải kết luận về toàn bộ con người bạn.',
 'Thử thách':'Ở vị trí thử thách, ngay cả một phẩm chất tích cực cũng có thể trở thành điều cần điều chỉnh khi dùng quá mức hoặc sai thời điểm.',
 'Nền tảng':'Hãy liên hệ với thói quen hoặc điều kiện đã có từ trước; phân biệt điều bạn biết với câu chuyện bạn đang tự kể.',
 'Quá khứ':'Dùng để nhìn lại điều đã trải qua, không xem lá bài là bằng chứng xác nhận một sự kiện bị quên.',
 'Quá khứ gần':'Hỏi điều vừa xảy ra đang ảnh hưởng cách phản ứng của bạn thế nào, thay vì dùng lá này để xác nhận ký ức.',
 'Hiện tại / Lời khuyên':'Đọc như một cách tiếp cận có thể thử, không như mệnh lệnh phải làm theo.',
 'Mục tiêu':'Đây là điều hướng tới hoặc tiêu chuẩn bạn đặt ra; mong muốn không đồng nghĩa với điều chắc chắn sẽ đạt.',
 'Tương lai':'Hãy xem đây là kịch bản để cân nhắc nếu cách hành động hiện tại tiếp tục, không phải lời hẹn về một sự kiện.',
 'Tương lai gần':'Chọn một dấu hiệu thực tế để theo dõi trong thời gian tới; lá bài không cung cấp ngày tháng chắc chắn.',
 'Bản thân':'Tập trung vào vai trò, phản ứng và phần bạn có thể chủ động thay đổi, không quy mọi trách nhiệm cho bản thân.',
 'Môi trường':'Liệt kê tác động bên ngoài có thể kiểm chứng. Không suy từ lá bài rằng một người đang nghĩ xấu hay lừa dối bạn.',
 'Hy vọng & Lo ngại':'Tách điều mong mỏi khỏi điều sợ hãi. Cảm giác mạnh không tự biến thành bằng chứng.',
 'Kết quả':'Dùng như hướng đi giả định để xem lại lựa chọn. Kết quả đời thực còn phụ thuộc hành động, hoàn cảnh và người khác.'};
 var topics={general:['Tình huống chung','Điều gì trong thông điệp này khớp với dữ kiện hiện có?','Viết một điều đã biết, một điều còn thiếu và một bước nhỏ có thể kiểm tra.'],love:['Tình cảm','Bạn có thể diễn đạt nhu cầu này thế nào mà không đoán thay suy nghĩ của người kia?','Chuẩn bị một câu nói về cảm nhận và nhu cầu của mình; tôn trọng quyền từ chối và ranh giới đôi bên.'],work:['Công việc / học tập','Thông điệp này liên quan tới kỹ năng, khối lượng việc hay cách phối hợp nào cụ thể?','Chọn một đầu việc nhỏ, đặt tiêu chí hoàn tất và xin phản hồi từ người phù hợp.'],choice:['Cân nhắc lựa chọn','Mỗi phương án cần điều kiện gì và điều gì có thể khiến bạn đổi quyết định?','So sánh hai phương án bằng dữ kiện, chi phí và khả năng quay lại; chưa rõ thì tìm thêm thông tin.']};
 function read(dn,topic){var t=topics[topic]||topics.general,c=dn.card,k=(dn.reversed?c.kwR:c.kwU)||[];return {position:positions[dn.pos]||'Đọc lá theo câu hỏi đã chọn và đối chiếu dữ kiện, không dùng để xác nhận một tương lai cố định.',focus:'Với '+c.vn+(dn.reversed?' ở chiều ngược':' ở chiều xuôi')+', thử chọn một từ khóa để suy ngẫm: '+k.slice(0,3).join(' · ')+'.',question:t[1],action:t[2],orientation:dn.reversed?'Chiều ngược: thử phân biệt chủ đề đang bị cản, biểu hiện quá mức hay diễn ra bên trong. Không mặc định cả ba đều đúng; chọn bằng bối cảnh.':'Chiều xuôi không có nghĩa mọi thứ đều thuận lợi; ý nghĩa còn phụ thuộc vị trí và cách bạn vận dụng.'};}
 function overview(drawn,topic,coaches){
  if(!drawn||!drawn.length)return null;
  function meaning(d){return String(d.reversed?d.card.rev:d.card.up);}
  var advice=drawn.find(function(d){return /lời khuyên|điều cần cân nhắc/i.test(d.pos);});
  var focus=advice||drawn.find(function(d){return /hiện tại|bạn lúc này/i.test(d.pos);})||drawn[0];
  var choices=drawn.filter(function(d){return /lựa chọn [ab]/i.test(d.pos);});
  var rows=choices.length===2?choices.map(function(d){return {label:d.pos+' · '+d.card.vn+(d.reversed?' (ngược)':''),text:meaning(d)};}):[{label:focus.pos+' · '+focus.card.vn+(focus.reversed?' (ngược)':''),text:meaning(focus)}];
  if(choices.length===2&&advice)rows.push({label:advice.pos+' · '+advice.card.vn+(advice.reversed?' (ngược)':''),text:meaning(advice)});
  var coach=coaches&&coaches[focus.card.en],action=coach?coach[1]:read(focus,topic).action;
  if(coach&&focus.reversed)action='Trước khi thực hiện, kiểm tra điều gì đang cản bước này. '+action;
  return {rows:rows,action:action,question:read(focus,topic).question};
 }
 function pairs(drawn){var out=[],names=drawn.map(function(d){return d.card.en;}),has=function(a,b){return names.indexOf(a)>=0&&names.indexOf(b)>=0;};
 if(has('The Lovers','The Devil'))out.push('The Lovers — The Devil: thử phân biệt một lựa chọn tự nguyện với điều mình đang thấy khó buông. Không dùng cặp này để cáo buộc ngoại tình hoặc thao túng.');
 if(has('The Tower','The Star'))out.push('The Tower — The Star: đặt việc xem lại cấu trúc cũ cạnh khả năng phục hồi. Hãy xác định điều có thể sửa bằng một bước thực tế, không suy rằng tai họa chắc chắn xảy ra.');
 if(has('The Hermit','Three of Cups'))out.push('The Hermit — Three of Cups: cân bằng thời gian ở riêng với sự kết nối. Bạn cần khoảng yên tĩnh hay một cuộc trò chuyện đúng người?');
 for(var i=0;i<drawn.length-1&&out.length<3;i++){var a=drawn[i],b=drawn[i+1];out.push('Đặt “'+a.card.vn+'” tại '+a.pos+' cạnh “'+b.card.vn+'” tại '+b.pos+': từ khóa nào bổ trợ nhau, từ khóa nào cho thấy hai nhu cầu khác nhau? Giữ cả hai vị trí khi ghép nghĩa, không ép hai lá thành một lời phán.');}
 return out.slice(0,3);}
 window.TMTarotDepth={read:read,pairs:pairs,topics:topics,overview:overview};
})();
