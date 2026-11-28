/* Editorial data, V34. Observances are selected, not exhaustive or public-holiday rules.
 * Sources and conventions are published at /lich-van-nien/quy-uoc-va-nguon/.
 * UN/UNESCO/WHO dates are current observances, not retrospective historical claims. */
(function(){
  'use strict';
  var UN='https://www.un.org/en/observances/list-days-weeks',ED='https://www.unesco.org/en/days/list',WHO='https://www.who.int/campaigns';
  var rows=[
    [24,1,'Ngày Quốc tế Giáo dục',UN],[2,2,'Ngày Đất ngập nước Thế giới',UN],
    [11,2,'Ngày Quốc tế Phụ nữ và Trẻ em gái trong Khoa học',UN],[13,2,'Ngày Phát thanh Thế giới',ED],
    [21,2,'Ngày Quốc tế Tiếng mẹ đẻ',ED],[3,3,'Ngày Động vật hoang dã Thế giới',UN],
    [14,3,'Ngày Quốc tế Toán học',ED],[20,3,'Ngày Quốc tế Hạnh phúc',UN],
    [21,3,'Ngày Quốc tế về Rừng',UN],[21,3,'Ngày Thơ Thế giới',ED],
    [22,3,'Ngày Nước Thế giới',UN],[24,3,'Ngày Thế giới phòng chống lao',WHO],
    [7,4,'Ngày Sức khỏe Thế giới',WHO],[15,4,'Ngày Nghệ thuật Thế giới',ED],
    [22,4,'Ngày Quốc tế Mẹ Trái Đất',UN],[23,4,'Ngày Sách và Bản quyền Thế giới',ED],
    [30,4,'Ngày Quốc tế Jazz',ED],[3,5,'Ngày Tự do Báo chí Thế giới',ED],
    [15,5,'Ngày Quốc tế Gia đình',UN],[16,5,'Ngày Quốc tế Ánh sáng',ED],
    [20,5,'Ngày Ong Thế giới',UN],[21,5,'Ngày Quốc tế Trà',UN],
    [22,5,'Ngày Quốc tế Đa dạng sinh học',UN],[31,5,'Ngày Thế giới không thuốc lá',WHO],
    [5,6,'Ngày Môi trường Thế giới',UN],[7,6,'Ngày An toàn Thực phẩm Thế giới',WHO],
    [8,6,'Ngày Đại dương Thế giới',UN],[14,6,'Ngày Hiến máu Thế giới',WHO],
    [21,6,'Ngày Quốc tế Yoga',UN],[11,7,'Ngày Dân số Thế giới',UN],
    [18,7,'Ngày Quốc tế Nelson Mandela',ED],[28,7,'Ngày Thế giới phòng chống viêm gan',WHO],
    [30,7,'Ngày Quốc tế Hữu nghị',UN],[12,8,'Ngày Quốc tế Thanh niên',ED],
    [8,9,'Ngày Quốc tế Xóa nạn mù chữ',ED],[16,9,'Ngày Quốc tế Bảo vệ tầng ô-dôn',UN],
    [17,9,'Ngày An toàn người bệnh Thế giới',WHO],[21,9,'Ngày Quốc tế Hòa bình',UN],
    [27,9,'Ngày Du lịch Thế giới',UN],[1,10,'Ngày Quốc tế Người cao tuổi',UN],
    [2,10,'Ngày Quốc tế Bất bạo động',UN],[5,10,'Ngày Nhà giáo Thế giới',ED],
    [10,10,'Ngày Sức khỏe Tâm thần Thế giới',WHO],[11,10,'Ngày Quốc tế Trẻ em gái',UN],
    [16,10,'Ngày Lương thực Thế giới',UN],[24,10,'Ngày Liên Hợp Quốc',UN],
    [14,11,'Ngày Thế giới phòng chống đái tháo đường',WHO],[16,11,'Ngày Quốc tế Khoan dung',ED],
    [20,11,'Ngày Trẻ em Thế giới',UN],[25,11,'Ngày Quốc tế Xóa bỏ bạo lực đối với phụ nữ',UN],
    [1,12,'Ngày Thế giới phòng chống AIDS',WHO],[3,12,'Ngày Quốc tế Người khuyết tật',UN],
    [10,12,'Ngày Nhân quyền',UN],[18,12,'Ngày Quốc tế Người di cư',UN]
  ];
  var international=rows.map(function(r){return Object.freeze({day:r[0],month:r[1],name:r[2],category:'international',source:r[3]});});
  var cultural=[
    {day:14,month:2,name:'Valentine · Ngày lễ Tình nhân',category:'cultural'},
    {day:31,month:10,name:'Halloween · sinh hoạt văn hóa phổ biến',category:'cultural'},
    {day:24,month:12,name:'Đêm Giáng sinh',category:'cultural'},
    {day:25,month:12,name:'Lễ Giáng sinh',category:'cultural'}
  ];
  var lucDieu=[
    ['Đại An','Sự yên ổn','Trong cách gọi dân gian, Đại An gợi sự ổn định và giữ nền nếp. Có thể dùng như lời nhắc hoàn thiện việc đang làm, chuẩn bị đủ thông tin và giữ nhịp sinh hoạt quen thuộc. Không có nghĩa mọi việc trong ngày đều an toàn.'],
    ['Lưu Liên','Sự lưu lại','Tên gọi còn gặp là Lưu Niên, gợi tình trạng dây dưa hoặc chờ đợi. Thiên Mệnh diễn giải thành lời nhắc chừa thời gian dự phòng, kiểm tra tiến độ và xác nhận lại lịch hẹn; không dự báo rằng bạn chắc chắn gặp trở ngại.'],
    ['Tốc Hỷ','Niềm vui nhanh','Tốc Hỷ thường được hiểu là niềm vui đến nhanh trong lời luận dân gian. Khi tham khảo, hãy nghĩ đến việc phản hồi tin nhắn, nối lại cuộc trò chuyện hoặc giải quyết một việc nhỏ đã chuẩn bị, không coi đó là lời hứa có tin vui.'],
    ['Xích Khẩu','Lời nói và bất đồng','Xích Khẩu gắn với hình ảnh khẩu thiệt trong quan niệm xưa. Gợi ý thực tế là đọc kỹ câu chữ, hỏi lại khi chưa hiểu và dành khoảng nghỉ trước một cuộc trao đổi căng thẳng. Tranh chấp không được quyết định bởi tên một ngày.'],
    ['Tiểu Cát','Điều thuận nhỏ','Tiểu Cát mang sắc thái thuận lợi vừa phải trong hệ biểu tượng này. Có thể xem như một lời nhắc trân trọng bước tiến nhỏ, làm việc vừa sức và duy trì kết nối. Đây không phải chỉ số xác suất thành công.'],
    ['Không Vong','Khoảng trống và rà soát','Không Vong là tên truyền thống, không phải lời báo mất mát hay tai nạn. Phần diễn giải của Thiên Mệnh hướng tới việc kiểm tra điều còn thiếu, tránh hứa vượt khả năng và chuẩn bị phương án dự phòng; không khuyên hoãn việc cấp thiết.']
  ];
  var truc=[
    ['Kiến','Khởi dựng','Tên Trực Kiến gợi việc dựng nền và bắt đầu. Khi đọc theo văn hóa, hãy liên hệ tới lập kế hoạch, xác định người phụ trách và chuẩn bị nguồn lực; chữ Kiến không thay cho việc đánh giá tính khả thi.'],
    ['Trừ','Dọn bỏ','Trừ gợi hành động loại bớt điều dư thừa. Có thể lấy cảm hứng để sắp lại giấy tờ, dọn góc sinh hoạt và khép việc cũ. Không dùng chữ Trừ để đưa ra khuyến cáo điều trị hoặc nghi lễ hóa giải bắt buộc.'],
    ['Mãn','Đầy đặn','Mãn gợi trạng thái đầy. Đây là dịp tự hỏi nguồn lực đã đủ chưa, phần nào đang quá tải và điều gì nên được phân bổ lại. Các sách chọn ngày không hoàn toàn thống nhất việc nên–kiêng ở Trực này.'],
    ['Bình','Cân bằng','Bình gợi sự điều hòa. Gợi ý biên soạn là xem lại phân chia công việc và trao đổi mong đợi cho rõ. Không suy từ một tên Trực ra kết quả kinh doanh hay mức độ hòa thuận của gia đình.'],
    ['Định','Ổn định','Định được hiểu theo hình ảnh xác lập và giữ vững. Khi dùng để tự nhắc, có thể chốt một thói quen hay ghi lại kế hoạch đã thống nhất; việc ký kết vẫn cần đọc điều khoản và đáp ứng yêu cầu thực tế.'],
    ['Chấp','Nắm giữ','Chấp gợi việc giữ lấy điều đã chọn. Phần đọc của Thiên Mệnh nhấn vào tính nhất quán, theo dõi việc đang thực hiện và phân biệt kiên trì với cố chấp. Không mặc định ngày này tốt hoặc xấu cho mọi loại việc.'],
    ['Phá','Tháo bỏ','Phá là tên truyền thống cho trạng thái phá bỏ, đồng thời có Chi ngày đối xung Chi tháng tiết khí trong quy tắc này. Có thể liên tưởng tới sửa một quy trình chưa ổn, không hiểu là ngày chắc chắn có sự cố.'],
    ['Nguy','Cẩn trọng','Nguy gợi chỗ chênh vênh, cần dè dặt. Thiên Mệnh dùng như lời nhắc rà soát điều kiện an toàn và thông tin còn thiếu. Không gán nguy hiểm cho một em bé sinh vào ngày này hoặc dự báo tai nạn.'],
    ['Thành','Hoàn thành','Thành mang hình ảnh kết quả đã thành hình. Có thể dành sự chú ý cho bước nghiệm thu, đối chiếu danh sách việc và ghi nhận công sức. Hoàn thành thật sự cần bằng chứng, không chỉ một chữ trên lịch.'],
    ['Thu','Thu nhận','Thu gợi việc gom lại và tiếp nhận. Hãy xem như lời nhắc tổng hợp ghi chép, lưu trữ tài liệu và kiểm tra điều đã nhận. Không biến ý nghĩa biểu tượng thành lời khuyên thu nợ hoặc đầu tư.'],
    ['Khai','Mở ra','Khai gợi sự mở đầu hoặc mở rộng. Có thể dùng làm câu hỏi về điều mình muốn học, cuộc trao đổi cần bắt đầu và bước thử nhỏ. Không bảo đảm khai trương vào ngày này sẽ sinh lợi.'],
    ['Bế','Khép lại','Bế gợi việc đóng và giữ. Một cách đọc nhẹ nhàng là hoàn tất phần dang dở, nghỉ ngơi hợp lý và bảo quản đồ dùng. Không có nghĩa phải đóng cửa, hủy lịch hay dừng mọi hoạt động.']
  ];
  var mansionNames=['Giác','Cang','Đê','Phòng','Tâm','Vĩ','Cơ','Đẩu','Ngưu','Nữ','Hư','Nguy','Thất','Bích','Khuê','Lâu','Vị','Mão','Tất','Chủy','Sâm','Tỉnh','Quỷ','Liễu','Tinh','Trương','Dực','Chẩn'];
  var terms=['Xuân phân','Thanh minh','Cốc vũ','Lập hạ','Tiểu mãn','Mang chủng','Hạ chí','Tiểu thử','Đại thử','Lập thu','Xử thử','Bạch lộ','Thu phân','Hàn lộ','Sương giáng','Lập đông','Tiểu tuyết','Đại tuyết','Đông chí','Tiểu hàn','Đại hàn','Lập xuân','Vũ thủy','Kinh trập'];
  window.TM_CALENDAR_CONTENT=Object.freeze({international:Object.freeze(international),cultural:Object.freeze(cultural),lucDieu:lucDieu,truc:truc,mansions:mansionNames,terms:terms,version:'VN-UTC7-34A'});
})();
