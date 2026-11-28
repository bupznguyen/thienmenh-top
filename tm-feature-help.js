/* Shared editorial FAQ and deterministic guidance for the three folk tools. */
(function(){
 'use strict';
 if(window.TM_FEATURE_HELP)return;
 var groups=[
 {
  "cat": "12 · Xem nốt ruồi",
  "items": [
   {
    "id": "mole-start",
    "q": "Xem nốt ruồi theo sơ đồ 78 số như thế nào?",
    "a": "Mở Xem nốt ruồi, chọn Gương mặt, bấm chấm trên hình hoặc nhập số 1–78 rồi chọn Đọc ý nghĩa vị trí. Có lọc vùng, mục lục và phóng to. Số chỉ có nghĩa trong đúng sơ đồ đang dùng; trái/phải trong tên vị trí là phía trên hình, còn bên của chính bạn được ghi chú riêng.",
    "go": "not-ruoi",
    "gl": "Mở sơ đồ nốt ruồi"
   },
   {
    "id": "mole-uncertain",
    "q": "Vì sao sơ đồ nốt ruồi có 24A, 24B nhưng không có chấm 34?",
    "a": "Ảnh nguồn in hai chấm số 24 và thiếu chấm số 34. Công cụ giữ hai chấm dưới tên 24A/24B; mục 34 vẫn đọc được trong danh sách nhưng chưa gắn tọa độ. Không lấy số từ một bản đồ khác để tự gán vị trí.",
    "go": "not-ruoi",
    "gl": "Đối chiếu số trên hình"
   },
   {
    "id": "mole-body",
    "q": "Có xem nốt ruồi trên cơ thể và nốt ruồi son không?",
    "a": "Có sơ đồ cơ thể với 10 vùng. Bạn có thể ghi bên và màu đang quan sát; ý nghĩa nốt son chỉ được nêu khi nguồn của vị trí đó có đề cập. Công cụ không phân tích ảnh da, không chẩn đoán tổn thương và không cộng điểm tốt/xấu từ màu nốt ruồi.",
    "go": "not-ruoi",
    "gl": "Xem các vùng cơ thể"
   },
   {
    "id": "mole-sources",
    "q": "Lời luận nốt ruồi có nguồn và có phải dự báo chắc chắn không?",
    "a": "Mỗi bài đọc dẫn nguồn dân gian và giải thích chỗ dễ nhầm. Hai trang đăng lại cùng bảng không được coi là hai xác minh độc lập. Nội dung giúp tìm hiểu văn hóa, không kết luận tính cách, sức khỏe hay tương lai của một người từ dấu trên da.",
    "go": "not-ruoi",
    "gl": "Đọc nguồn của từng vị trí"
   }
  ]
 },
 {
  "cat": "13 · Sao giải hạn",
  "items": [
   {
    "id": "star-start",
    "q": "Tra sao giải hạn cần nhập những gì, ngày sinh có tự thêm dấu / không?",
    "a": "Nhập ngày sinh dương lịch, năm âm lịch muốn xem và chọn bảng Nam/Nữ; không cần giờ sinh. Nhập hoặc dán 16081990 sẽ thành 16/08/1990. Công cụ đổi ngày theo lịch Việt Nam UTC+7 rồi tính tuổi mụ; người sinh trước Tết có thể thuộc năm âm lịch trước.",
    "go": "sao-giai-han",
    "gl": "Tra sao Cửu Diệu"
   },
   {
    "id": "star-ritual",
    "q": "Hướng dẫn cúng sao có đủ lễ vật, bài vị và bài khấn không?",
    "a": "Kết quả có hướng dẫn riêng cho đủ 9 sao: ngày âm lịch, giờ tham khảo, hướng hành lễ, màu bài vị, danh hiệu, số đèn/nến, lễ vật, trình tự và bài khấn tham khảo. Có liên kết sơ đồ đèn ở nguồn và ghi rõ khi các bài khác nhau về giờ hoặc màu giấy.",
    "go": "sao-giai-han",
    "gl": "Mở cách cúng theo từng sao"
   },
   {
    "id": "star-age",
    "q": "Sao Cửu Diệu tính theo tuổi mụ và có giống sao Tử Vi không?",
    "a": "Tuổi mụ bằng năm âm lịch cần xem trừ năm sinh âm lịch cộng 1. Bảng Nam/Nữ lặp sau 9 tuổi; người sinh trước Tết cần dùng đúng năm sinh âm lịch. Cửu Diệu là một bảng tra dân gian riêng, không phải 14 chính tinh và không cộng với Tam Tai, Kim Lâu hoặc Hoang Ốc thành một điểm hạn chung.",
    "go": "sao-giai-han",
    "gl": "Xem cách tính tuổi và chu kỳ"
   },
   {
    "id": "star-choice",
    "q": "Có bắt buộc cúng sao hay mua đủ một mâm lễ không?",
    "a": "Không. Bạn có thể đọc để hiểu phong tục mà không làm lễ. Lễ vật và giờ là quy ước của các bản tham khảo, không phải điều kiện đã được kiểm chứng để đổi vận. Cầu an trong Phật giáo và phong tục dâng sao được giải thích riêng; nếu dự lễ tại một nơi cụ thể, theo hướng dẫn của nơi đó.",
    "go": "sao-giai-han",
    "gl": "Đọc quy ước và nguồn"
   }
  ]
 },
 {
  "cat": "14 · Xem chỉ tay",
  "items": [
   {
    "id": "palm-start",
    "q": "Xem chỉ tay cần ảnh chụp không và nhận diện bốn đường ra sao?",
    "a": "Không cần tải ảnh hoặc dùng camera. Chọn tay đang xem, bấm tên đường để làm sáng trên sơ đồ rồi chọn dạng gần nhất. Tâm đạo nói về tình cảm; Trí đạo về cách suy nghĩ; Sinh đạo về nhịp sống; Vận mệnh về hướng sự nghiệp. Mỗi kết quả có lời luận, điểm thuận và điều cần lưu ý.",
    "go": "chi-tay",
    "gl": "Nhận diện bốn đường chỉ tay"
   },
   {
    "id": "palm-unknown",
    "q": "Không nhìn rõ một đường chỉ tay hoặc không có đường Vận mệnh thì sao?",
    "a": "Nếu chưa tìm được đường chính, giữ Chưa xác định để công cụ bỏ qua. Chỉ chọn dạng mờ khi vẫn nhận ra được đường. Có 20 bài đọc cho bốn đường; nhánh và nét cắt được giải thích riêng trong lựa chọn đang gộp. Không thấy Vận mệnh không có nghĩa là không có sự nghiệp.",
    "go": "chi-tay",
    "gl": "Chọn những nét quan sát được"
   },
   {
    "id": "palm-life",
    "q": "Sinh đạo ngắn có nghĩa là đoản thọ không?",
    "a": "Không. Sinh đạo là đường cong ôm gốc ngón cái; độ dài của nó không đo tuổi thọ. Phần luận dân gian nói về nhịp sống, sự chủ động và cách thích nghi. Đường ngắn, mờ hoặc đứt không được dùng để dự báo bệnh tật hay một biến cố sẽ xảy ra.",
    "go": "chi-tay",
    "gl": "Đọc về đường Sinh đạo"
   },
   {
    "id": "palm-hand",
    "q": "Xem tay trái hay tay phải, tay thuận có quyết định số phận không?",
    "a": "Có thể quan sát cả hai tay. Hãy chọn đúng tay đang xem và ghi tay thuận để đối chiếu cùng một đường. Nguồn có cách phân tay khác nhau nên Thiên Mệnh không mặc định nam trái, nữ phải; lời đọc không tự thay đổi tốt/xấu chỉ vì giới tính hoặc tay thuận.",
    "go": "chi-tay",
    "gl": "Chọn tay đang quan sát"
   }
  ]
 },
 {
  "cat": "15 · Lưu và chia sẻ công cụ mới",
  "items": [
   {
    "id": "tools-save",
    "q": "Lưu và mở lại kết quả nốt ruồi, sao giải hạn, chỉ tay ở đâu?",
    "a": "Sau khi đọc kết quả, bấm Lưu khi tính năng lưu trữ đang bật. Ba công cụ dùng chung tối đa 30 mục trên trình duyệt này; mở lại ở danh sách đã lưu trong từng công cụ. Mỗi mục giữ phần kết quả đã hiển thị để bạn đọc lại đúng bản đã lưu.",
    "go": "ho-so",
    "gl": "Quản lý tùy chọn lưu trữ"
   },
   {
    "id": "tools-export",
    "q": "Ba công cụ mới có sao chép và tải ảnh PNG không?",
    "a": "Có. Trong kết quả của Xem nốt ruồi, Sao giải hạn và Xem chỉ tay, dùng Sao chép để lấy văn bản hoặc Tải ảnh để lưu PNG. Nội dung Sao giải hạn gồm hướng dẫn, bài khấn và nguồn; bạn tự chọn nơi chia sẻ tệp đã tải.",
    "go": "sao-giai-han",
    "gl": "Tạo kết quả để sao chép hoặc tải ảnh"
   },
   {
    "id": "tools-privacy",
    "q": "Dữ liệu của ba công cụ mới có được gửi lên máy chủ không?",
    "a": "Các phép tra cứu và kết quả được xử lý trong trình duyệt. Khi bật lưu và chủ động bấm Lưu, mục được ghi trên thiết bị này. Có thể tắt lưu, xóa và hoàn tác trong Hồ sơ của tôi. Website vẫn có kết nối để tải tài nguyên và thống kê nếu bạn đồng ý; thông tin form không được gửi qua tích hợp thống kê.",
    "go": "ho-so",
    "gl": "Hồ sơ và quyền riêng tư"
   }
  ]
 }
];
 var astroItems=[{"id":"astro-reading","q":"Mỗi cung hoàng đạo có những phần nội dung chi tiết nào?","a":"Đủ 12 cung có bài riêng: biểu tượng, điểm mạnh, mặt cần tự quan sát, công việc và tiền, tình cảm và giao tiếp, tình huống đời thường, gợi ý thực hành cùng FAQ. Mở thẻ cung để đọc trong ứng dụng hoặc vào bộ bài /cung-hoang-dao/ để đọc trang riêng, kể cả khi tắt JavaScript.","go":"hoang-dao","gl":"Đọc bài chi tiết của từng cung"},{"id":"astro-cusp","q":"Ngày giao cung có phải vừa thuộc hai cung không?","a":"Theo cách chia 12 phần của hoàng đạo nhiệt đới, vị trí Mặt Trời tại một thời điểm thuộc một cung cụ thể. Bảng ngày phổ biến chỉ là ước lượng; gần mốc chuyển cần năm, giờ sinh và múi giờ cùng dữ liệu thiên văn. Thiên Mệnh chưa tính chính xác vị trí này.","go":"hoang-dao","gl":"Tra bảng ngày và đọc giới hạn"},{"id":"astro-air","q":"Vì sao Bảo Bình thuộc Khí dù có hình người mang nước?","a":"Biểu tượng và nhóm nguyên tố là hai lớp quy ước khác nhau. Trong chiêm tinh phương Tây phổ biến, Bảo Bình thuộc Khí cùng Song Tử và Thiên Bình. Bốn nguyên tố Lửa, Đất, Khí, Nước khác hệ ngũ hành Á Đông.","go":"hoang-dao","gl":"Xem bốn nhóm nguyên tố"},{"id":"astro-rulers","q":"Vì sao Bọ Cạp, Bảo Bình và Song Ngư có hai hành tinh chủ quản?","a":"Truyền thống dùng Sao Hỏa cho Bọ Cạp, Sao Thổ cho Bảo Bình, Sao Mộc cho Song Ngư. Nhiều hệ hiện đại dùng thêm Sao Diêm Vương, Sao Thiên Vương, Sao Hải Vương tương ứng. Bài đọc ghi rõ hai quy ước, không coi đó là phép dự báo số phận.","go":"hoang-dao","gl":"Đọc quy ước của từng cung"},{"id":"astro-scope","q":"Thiên Mệnh đã tính Mặt Trăng, cung Mọc và bản đồ sao đầy đủ chưa?","a":"Chưa. Bộ cung hiện dùng bảng ngày phổ biến để tra nhanh cung Mặt Trời. Trang không tự điền Mặt Trăng, cung Mọc, nhà hay góc hợp. Các lớp đó cần dữ liệu sinh thích hợp và phép tính thiên văn được kiểm chứng.","go":"hoang-dao","gl":"Đọc đúng phạm vi công cụ"}];
 var items=groups.reduce(function(all,g){return all.concat(g.items);},[]);
 items=items.concat(astroItems);
 function fold(text){return String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();}
 function byId(id){return items.find(function(x){return x.id===id;});}
 var toolNames={'not-ruoi':'Xem nốt ruồi','sao-giai-han':'Sao giải hạn','chi-tay':'Xem chỉ tay'};
 if(typeof FAQ!=='undefined'){
  groups.forEach(function(g){if(!FAQ.some(function(x){return x.cat===g.cat;}))FAQ.push(g);});
  var astroGroup=FAQ.find(function(g){return g.cat.indexOf('4 · ')===0;});if(astroGroup)astroGroup.items=astroGroup.items.concat(astroItems);
  renderFaq(document.getElementById('faqSearch').value);
 }
 if(typeof MODULE_NAMES!=='undefined')Object.keys(toolNames).forEach(function(k){MODULE_NAMES[k]=toolNames[k];});
 if(typeof CONTEXT_MSGS!=='undefined'){
  CONTEXT_MSGS['hoang-dao']='Bạn đang ở <b>12 Cung Hoàng Đạo</b> ✦ Mỗi cung có bài đọc chi tiết, tình huống đời thường và FAQ riêng. Ta có thể giải thích ngày giao cung, nguyên tố hoặc giới hạn của bản đồ sao.';
  CONTEXT_MSGS['not-ruoi']='Bạn đang ở <b>Xem nốt ruồi</b> ✦ Ta có thể chỉ cách tra 78 số, chọn vùng cơ thể, giải thích 24A/24B và cách lưu kết quả. Không cần gửi ảnh cá nhân.';
  CONTEXT_MSGS['sao-giai-han']='Bạn đang ở <b>Sao giải hạn</b> ✦ Nhập ngày sinh dương lịch, năm âm lịch và bảng Nam/Nữ. Ta có thể hướng dẫn tuổi mụ, lễ vật, bài vị, bài khấn và nguồn của chín sao.';
  CONTEXT_MSGS['chi-tay']='Bạn đang ở <b>Xem chỉ tay</b> ✦ Chọn tay đang quan sát rồi nhận diện Tâm đạo, Trí đạo, Sinh đạo và Vận mệnh. Nét chưa thấy rõ có thể để Chưa xác định; không cần tải ảnh.';
  var previousContext=updateFairyContext;
  updateFairyContext=function(){
   previousContext();
   var choices={
    'hoang-dao':['Đọc chi tiết cung Bạch Dương','Ngày giao cung thuộc cung nào?','Vì sao Bảo Bình thuộc Khí?'],
    'not-ruoi':['Tra 78 số nốt ruồi thế nào?','Vì sao có 24A và 24B?','Lưu kết quả nốt ruồi ở đâu?'],
    'sao-giai-han':['Tra sao Cửu Diệu cần nhập gì?','Có lễ vật và bài khấn không?','Sao Cửu Diệu tính tuổi mụ thế nào?'],
    'chi-tay':['Nhận diện bốn đường chỉ tay','Sinh đạo ngắn có đoản thọ không?','Không thấy đường Vận mệnh thì sao?']
   },box=document.getElementById('fairySuggests'),list=choices[currentModule];
   if(!box||!list)return;
   box.innerHTML='<span class="fs-label">Gợi ý cho khu vực này</span>'+list.map(function(q){return '<button type="button" class="fs-chip">'+esc(q)+'</button>';}).join('');
   box.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){fairySay(esc(b.textContent),true);fairyAnswer(b.textContent);});});
  };
  updateFairyContext();
 }
 var astroSigns=[{"id":"aries","name":"Bạch Dương","url":"/cung-hoang-dao/bach-duong/","keys":["bạch dương","aries"],"intro":"Bạch Dương (Aries) gắn với hình tượng cừu đực và chủ đề bắt đầu trong chiêm tinh phương Tây. Thuộc nhóm Lửa, thể Tiên phong, cung này thường được dùng để kể về sự chủ động: nhìn thấy việc cần làm, bước tới thử rồi điều chỉnh từ trải nghiệm. Đọc hình tượng ấy có ích khi bạn muốn quan sát cách mình khởi động một mục tiêu; nó không xác định sẵn tính cách của mọi người sinh cùng khoảng ngày."},{"id":"taurus","name":"Kim Ngưu","url":"/cung-hoang-dao/kim-nguu/","keys":["kim ngưu","taurus"],"intro":"Kim Ngưu (Taurus) mang biểu tượng bò đực, thuộc nguyên tố Đất và thể Kiên định. Trong ngôn ngữ chiêm tinh, cung này gợi việc vun đắp, cảm nhận bằng giác quan và giữ nhịp ổn định. Giá trị của hình tượng nằm ở câu hỏi: điều gì thực sự nuôi dưỡng cuộc sống của mình, và điều gì mình chỉ giữ lại vì đã quen?"},{"id":"gemini","name":"Song Tử","url":"/cung-hoang-dao/song-tu/","keys":["song tử","gemini"],"intro":"Song Tử (Gemini), biểu tượng cặp song sinh, thuộc nguyên tố Khí và thể Linh hoạt. Cung này thường gợi nhịp trao đổi, học hỏi và nhìn sự việc từ nhiều phía. “Hai mặt” là cách gọi dễ gây hiểu sai; hình tượng có thể được đọc giản dị hơn là khả năng đổi góc nhìn khi có thông tin mới."},{"id":"cancer","name":"Cự Giải","url":"/cung-hoang-dao/cu-giai/","keys":["cự giải","cancer"],"intro":"Cự Giải (Cancer), biểu tượng cua, thuộc nguyên tố Nước và thể Tiên phong. Hình tượng này gợi sự chăm sóc chủ động, ký ức và nhu cầu có một nơi an toàn để quay về. Lớp vỏ cua có thể là một cách kể về ranh giới cá nhân; nó không chứng minh người Cự Giải yếu đuối hay phải sống theo một kiểu gia đình nhất định."},{"id":"leo","name":"Sư Tử","url":"/cung-hoang-dao/su-tu/","keys":["sư tử","leo"],"intro":"Sư Tử (Leo), biểu tượng sư tử, thuộc nguyên tố Lửa và thể Kiên định. Cung này thường gắn với sự biểu đạt, niềm vui sáng tạo và mong muốn được nhìn nhận. Hình tượng tỏa sáng có thể gợi một câu hỏi thực tế: mình muốn tạo ra điều gì đáng tự hào, và người khác có không gian đóng góp vào đó không?"},{"id":"virgo","name":"Xử Nữ","url":"/cung-hoang-dao/xu-nu/","keys":["xử nữ","virgo"],"intro":"Xử Nữ (Virgo) thuộc nguyên tố Đất và thể Linh hoạt. Hình tượng thường được gắn với phân biệt, sắp xếp và chăm chút công việc. Đọc cung này có thể bắt đầu từ câu hỏi: chi tiết nào thực sự giúp cuộc sống tốt hơn, và chi tiết nào đang lấy thời gian chỉ vì mình chưa thấy đủ yên tâm?"},{"id":"libra","name":"Thiên Bình","url":"/cung-hoang-dao/thien-binh/","keys":["thiên bình","libra"],"intro":"Thiên Bình (Libra), biểu tượng cán cân, thuộc nguyên tố Khí và thể Tiên phong. Hình tượng này nhấn vào việc nhìn nhiều phía, thiết lập quan hệ và tìm một thỏa thuận có thể cùng sống với nhau. Cân bằng không nhất thiết là chia đôi mọi việc; đôi khi cần nhìn nhu cầu khác nhau để phân chia công bằng hơn."},{"id":"scorpio","name":"Bọ Cạp","url":"/cung-hoang-dao/bo-cap/","keys":["bọ cạp","scorpio"],"intro":"Bọ Cạp (Scorpio), còn được gọi là Thiên Yết hoặc Thần Nông, thuộc nguyên tố Nước và thể Kiên định. Hình tượng thường xoay quanh sự tập trung, điều khó nói và cách con người đối diện thay đổi. Có thể đọc nó như lời mời tìm hiểu điều nằm sau phản ứng của mình, thay vì kết luận ai đó bí hiểm hoặc nguy hiểm từ cung sinh."},{"id":"sagittarius","name":"Nhân Mã","url":"/cung-hoang-dao/nhan-ma/","keys":["nhân mã","sagittarius"],"intro":"Nhân Mã (Sagittarius), biểu tượng người bắn cung, thuộc nguyên tố Lửa và thể Linh hoạt. Chủ đề thường gặp là học hỏi, khám phá và tìm một ý nghĩa rộng hơn cho trải nghiệm. Hình ảnh mũi tên gợi hướng đi; nó cũng nhắc rằng một mục tiêu ở xa cần những bước cụ thể ngay dưới chân."},{"id":"capricorn","name":"Ma Kết","url":"/cung-hoang-dao/ma-ket/","keys":["ma kết","capricorn"],"intro":"Ma Kết (Capricorn), biểu tượng dê biển trong truyền thống hoàng đạo, thuộc nguyên tố Đất và thể Tiên phong. Cung này thường được kể qua mục tiêu dài hạn, cấu trúc và trách nhiệm. Một cách đọc hữu ích là xem bạn đang xây điều gì theo thời gian, tiêu chuẩn thành công do ai đặt và chi phí để duy trì nó."},{"id":"aquarius","name":"Bảo Bình","url":"/cung-hoang-dao/bao-binh/","keys":["bảo bình","aquarius"],"intro":"Bảo Bình (Aquarius), biểu tượng người mang nước, thuộc nguyên tố Khí và thể Kiên định. Tên gọi dễ khiến người đọc nhầm sang nhóm Nước. Trong hệ chiêm tinh, chủ đề của cung thường là ý tưởng, mạng lưới và cách tổ chức cuộc sống chung; hình tượng chiếc bình không quyết định nguyên tố của cung."},{"id":"pisces","name":"Song Ngư","url":"/cung-hoang-dao/song-ngu/","keys":["song ngư","pisces"],"intro":"Song Ngư (Pisces), biểu tượng hai con cá, thuộc nguyên tố Nước và thể Linh hoạt. Chủ đề thường gặp là tưởng tượng, cảm thông và khả năng cảm nhận nhiều lớp của một trải nghiệm. Có thể dùng hình tượng ấy để suy ngẫm về cách mình sáng tạo và quan tâm, đồng thời giữ chỗ cho những dữ kiện cần kiểm tra."}];
 var palmGuides=[{"id":"heart","name":"Tâm đạo","text":"Tâm đạo được thuật xem tay dùng để luận cách yêu, cách bộc lộ cảm xúc và mong muốn trong một mối quan hệ. Nét rõ, liền thường gắn với sự ổn định; nét cong với sự cởi mở; nét ngắn với cách yêu kín đáo, trọng không gian riêng. Để nhận diện, hãy tìm đường chính nằm trên Trí đạo, không lấy những vạch ngắn ở mép dưới ngón út làm Tâm đạo.","url":"/xem-chi-tay/duong-tam-dao/"},{"id":"head","name":"Trí đạo","text":"Trí đạo được dùng để luận cách tiếp cận vấn đề: thực tế hay giàu tưởng tượng, thiên về làm ngay hay cân nhắc nhiều hướng. Đường khá thẳng thường gắn với tư duy có trình tự; cong xuống với sự sáng tạo; chạc ở cuối với khả năng diễn đạt và nhìn nhiều góc độ. Đầu đường có thể chạm Sinh đạo rồi tách ra; hãy lần theo mạch đi ngang để không nhầm hai đường.","url":"/xem-chi-tay/duong-tri-dao/"},{"id":"life","name":"Sinh đạo","text":"Sinh đạo, còn gọi là đường đời, được thuật xem tay liên hệ với nhịp sống, mức độ cởi mở với trải nghiệm và những thay đổi trong cuộc sống. Vòng cung rộng thường gắn với sự nhiệt tình, thích hoạt động; ôm sát gốc ngón cái với sự thận trọng, cần cảm giác an toàn. Đường này uốn quanh gò Kim Tinh, tức phần thịt nổi ở gốc ngón cái. Chiều dài Sinh đạo không đo tuổi thọ.","url":"/xem-chi-tay/duong-sinh-dao/"},{"id":"fate","name":"Vận mệnh","text":"Đường Vận mệnh, còn gọi là đường Định mệnh hoặc đường sự nghiệp, được dùng để luận mục tiêu công việc, sự kiên trì và những lần đổi hướng. Nét rõ thường gắn với định hướng ổn định; đoạn rời với chuyển biến; nhánh với những hướng làm việc khác nhau. Đây là đường hướng về ngón giữa, khác đường Thái Dương hướng về ngón áp út. Không thấy Vận mệnh vẫn có thể có một sự nghiệp tốt.","url":"/xem-chi-tay/duong-van-menh/"}];
 function classify(text){
  var q=fold(text),active=document.querySelector('section.page.active'),page=active?active.id.slice(5):'';
  if(/nam mo|mo thay|giac mo/.test(q))return null;
  var explicitAstro=/cung|hoang dao|zodiac|astrolog|nguyen to|chu quan/.test(q)||page==='hoang-dao';
  var sign=astroSigns.find(function(d){return d.keys.some(function(k,i){var key=fold(k);return i===0?q.indexOf(key)>=0:(explicitAstro||q===key)&&new RegExp('(^|[^a-z])'+key+'([^a-z]|$)').test(q);});});
  if(/giao cung|giap ranh|hai cung/.test(q))return 'astro-cusp';
  if(/bao binh/.test(q)&&/khi|nuoc|nguyen to/.test(q))return 'astro-air';
  if(/chu quan|chu tinh/.test(q)&&(/cung|hoang dao/.test(q)||sign))return 'astro-rulers';
  if(/cung moc|mat trang|ban do sao|big three/.test(q))return 'astro-scope';
  if(sign)return 'astro-sign:'+sign.id;
  if(/cung hoang dao|chi tiet cung|bai doc cung/.test(q))return 'astro-reading';
  if(/chuc nang moi|tinh nang moi|cong cu moi/.test(q))return 'overview';
  var mole=/not ruoi|24a|24b|so 34|cham 34|so do 78/.test(q);
  var palm=/chi tay|sinh dao|tam dao|tri dao|van menh|doan tho|tay trai|tay phai|tay thuan|duong tri tue|duong tinh cam/.test(q);
  var star=/sao giai han|cuu dieu|cung sao|dang sao|bai vi|bai khan|le vat|la hau|tho tu|thuy dieu|thai bach|van hon|van han|ke do|moc duc/.test(q)||(/thai am|thai duong/.test(q)&&page==='sao-giai-han');
  var current=mole?'not-ruoi':palm?'chi-tay':star?'sao-giai-han':toolNames[page]?page:'';
  if(current&&/luu|mo lai|lich su|30 muc/.test(q))return /xoa|du lieu|may chu|rieng tu/.test(q)?'tools-privacy':'tools-save';
  if(current&&/sao chep|tai anh|png|xuat anh|chia se/.test(q))return 'tools-export';
  if(current&&/du lieu|may chu|rieng tu|tai khoan/.test(q))return 'tools-privacy';
  if(mole){
   if(/24|34/.test(q))return 'mole-uncertain';
   if(/co the|not son|mau do|mau sac/.test(q))return 'mole-body';
   if(/nguon|chac chan|chinh xac|du bao|tot xau/.test(q))return 'mole-sources';
   return 'mole-start';
  }
  if(palm){
   if(/doan tho|tuoi tho/.test(q))return 'palm-life';
   if(/khong thay|khong co|khong ro|chua xac dinh/.test(q))return 'palm-unknown';
   if(/tay trai|tay phai|tay thuan|nam trai|nu phai/.test(q))return 'palm-hand';
   if(/tam dao|duong tinh cam/.test(q))return 'palm-line:heart';
   if(/tri dao|duong tri tue/.test(q))return 'palm-line:head';
   if(/sinh dao/.test(q))return 'palm-line:life';
   if(/van menh/.test(q))return 'palm-line:fate';
   return 'palm-start';
  }
  if(star){
   if(/bat buoc|mua|doi van|phai cung|chua|phat giao/.test(q))return 'star-choice';
   if(/tuoi mu|chu ky|truoc tet|tu vi|chinh tinh/.test(q))return 'star-age';
   if(/cung|bai vi|bai khan|le vat|den|nen|huong|gio|la hau|tho tu|thuy dieu|thai bach|van hon|ke do|moc duc/.test(q))return 'star-ritual';
   return 'star-start';
  }
  if(current==='sao-giai-han'&&/ngay sinh|dau \/|nhap ngay|dd.mm/.test(q))return 'star-start';
  return null;
 }
 function link(tab,label){return '<button type="button" class="btn ghost small" data-feature-go="'+tab+'">'+label+'</button>';}
 function reply(id){
  var item=byId(id),html;
  if(id.indexOf('palm-line:')===0){var guide=palmGuides.find(function(d){return d.id===id.slice(10);});html='<b>'+esc(guide.name)+'</b><p>'+esc(guide.text)+'</p><p><a href="'+guide.url+'">Đọc ý nghĩa từng dạng '+esc(guide.name)+'</a></p>'+link('chi-tay','Mở công cụ Xem chỉ tay');}
  else if(id.indexOf('astro-sign:')===0){var sign=astroSigns.find(function(d){return d.id===id.slice(11);});html='<b>'+esc(sign.name)+'</b><p>'+esc(sign.intro)+'</p><p><a href="'+sign.url+'">Đọc bài '+esc(sign.name)+' đầy đủ</a></p>'+link('hoang-dao','Mở 12 thẻ cung');}
  else if(id==='overview')html='<b>Ba công cụ mới của Thiên Mệnh</b><p>Xem nốt ruồi: tra 78 số trên mặt và 10 vùng cơ thể. Sao giải hạn: tra Cửu Diệu và đọc cách cúng từng sao. Xem chỉ tay: nhận diện bốn đường, chọn trong 20 dạng đã biên soạn. Cả ba có lưu, sao chép và tải PNG.</p>'+Object.keys(toolNames).map(function(k){return link(k,toolNames[k]);}).join('');
  else html='<b>'+esc(item.q)+'</b><p>'+esc(item.a)+'</p>'+link(item.go,esc(item.gl));
  fairySay(html);fairyState('talking');
  document.querySelectorAll('#fairyLog [data-feature-go]').forEach(function(b){if(b.dataset.bound)return;b.dataset.bound='1';b.addEventListener('click',function(){fairyNav(b.dataset.featureGo);closeFairy();});});
  setTimeout(resetFairyIdle,600);
 }
 if(typeof fairyAnswer==='function'){
  var previous=fairyAnswer;
  fairyAnswer=function(text){var id=classify(text);if(id){reply(id);return;}return previous(text);};
 }
 window.TM_FEATURE_HELP={groups:groups,classify:classify};
})();
