/* Editorial answers shared by the app and standalone articles. */
(function () {
  'use strict';
  var entries = {};
  function add(id, answer, points, takeaway, example) {
    entries[id] = { answer: answer, points: points, takeaway: takeaway, example: example || null };
  }
  add('bat-dau',
    'Muốn hiểu một kết quả trên Thiên Mệnh, hãy xác định nó được tạo từ ngày sinh, phép tính hay lá bài nào, rồi mới đọc phần diễn giải. Mỗi công cụ dùng một hệ quy tắc riêng.',
    ['Hoàng đạo dùng ngày, tháng sinh; Can Chi và nạp âm cần xác định đúng năm âm lịch.', 'Tử Vi tổ chức dữ liệu theo cung và sao; Tarot đọc hình ảnh cùng vị trí trong trải bài.', 'So sánh hai kết quả bằng cùng đầu vào và cùng quy ước trước khi so câu chữ.'],
    'Khi hai kết quả khác nhau, kiểm tra ngày sinh và quy ước tính trước. Đây là cách tìm nguyên nhân hữu ích hơn việc chọn đoạn nghe hợp mình nhất.');
  add('nguon-goc-hoang-dao',
    'Có 12 cung vì vòng hoàng đạo được chia thành 12 phần bằng nhau, mỗi phần 30 độ. Cung chiêm tinh và chòm sao thiên văn là hai cách chia bầu trời khác nhau.',
    ['Con số 12 thuộc hệ chia vòng hoàng đạo đã phát triển qua lịch sử.', 'Chòm sao thực tế có kích thước và ranh giới không bằng nhau.', 'Khi tra ngày sinh, cần biết bảng đang dùng hệ hoàng đạo nào.'],
    'Tra cung theo một hệ nhất quán. Sự khác nhau giữa cung và chòm sao giải thích vì sao các bảng trên mạng có thể cho ngày ranh giới khác nhau.');
  add('tu-vi-nhap-mon',
    'Một lá số Tử Vi được đọc theo ba bước: xác định đúng dữ liệu sinh, nhận diện 12 cung, rồi xét sao trong từng cung cùng các cung liên hệ. Một sao riêng lẻ chưa đủ tạo thành lời luận.',
    ['Cung cho biết chủ đề đang đọc, chẳng hạn tiền bạc hay nghề nghiệp.', 'Sao là hệ biểu tượng được đặt vào các chủ đề ấy theo quy tắc an sao.', 'Phân biệt bản số đã an sao với bài giới thiệu ý nghĩa chung của cung và sao.'],
    'Bắt đầu bằng tên và chủ đề của 12 cung. Chỉ chuyển sang luận sao khi đã xác định cách lập bản số.');
  add('than-so-hoc',
    'Thần số học rút gọn các chữ số của ngày sinh hoặc tên theo một công thức, rồi gán ý nghĩa biểu tượng cho kết quả. Phải ghi rõ công thức, nhất là cách xử lý các số 11, 22 hoặc 33.',
    ['Cùng dữ liệu nhưng khác cách giữ số đặc biệt có thể cho kết quả khác.', 'Có thể kiểm tra phép cộng bằng tay.', 'Ý nghĩa của con số là lớp diễn giải tiếp sau phép tính.'],
    'Muốn đối chiếu một con số, viết ra từng bước cộng và quy tắc rút gọn. Đó là phần có thể kiểm tra lại trực tiếp.');
  add('lich-su-tarot',
    'Tarot có lịch sử gắn với trò chơi bài ở châu Âu trước khi trở thành công cụ diễn giải huyền học. Những hệ biểu tượng quen thuộc hiện nay được bổ sung qua nhiều giai đoạn.',
    ['Tách lịch sử bộ bài khỏi những câu chuyện về nguồn gốc huyền bí.', 'Hình ảnh và cách đọc thay đổi giữa các bộ bài.', 'Biết bộ bài đang dùng giúp hiểu vì sao cùng một lá có cách mô tả khác.'],
    'Khi học Tarot, ghi tên bộ bài và truyền thống diễn giải. Điều này giúp so sánh nghĩa lá chính xác hơn.');
  add('can-chi-va-con-giap',
    'Con giáp chỉ là phần Địa Chi. Muốn biết đầy đủ tuổi Can Chi và nạp âm, cần ghép Thiên Can với Địa Chi thành một trong 60 tổ hợp Hoa Giáp.',
    ['10 Can và 12 Chi luân phiên tạo vòng 60 tổ hợp hợp lệ.', 'Hai người cùng con giáp có thể khác Can và khác nạp âm.', 'Ngày sinh trước Tết cần được đối chiếu với năm âm lịch.'],
    'Tra cả Can lẫn Chi sau khi xác định đúng năm âm lịch; chỉ biết con giáp thì chưa đủ tra nạp âm.');
  add('hieu-ngu-hanh',
    'Ngũ hành mô tả năm nhóm vận động và quan hệ: Mộc, Hỏa, Thổ, Kim, Thủy. Tương sinh diễn tả sự tiếp sức; tương khắc diễn tả sự kiềm chế trong hệ biểu tượng này.',
    ['Vòng sinh: Mộc → Hỏa → Thổ → Kim → Thủy → Mộc.', 'Vòng khắc: Mộc → Thổ → Thủy → Hỏa → Kim → Mộc.', 'Phân biệt hành sinh cho mình, hành mình sinh ra, hành mình khắc và hành khắc mình.'],
    'Với mệnh Thủy: Kim sinh Thủy, Thủy sinh Mộc, Thủy khắc Hỏa và Thổ khắc Thủy. Đọc đủ chiều quan hệ sẽ tránh nhầm “được sinh” với “sinh cho”.');
  add('doc-tarot-tu-dau',
    'Đọc Tarot rõ nhất khi đi từ câu hỏi đến vị trí, rồi mới tới nghĩa lá. Sau khi ghép các lá, cần chốt một điều đáng chú ý và một việc có thể làm tiếp.',
    ['Đặt câu hỏi cụ thể về phần mình có thể tác động.', 'Cùng một lá ở vị trí thử thách và lời khuyên có vai trò khác nhau.', 'Dùng nghĩa xuôi hoặc ngược theo đúng chiều lá đã rút.'],
    'Kết thúc lần đọc bằng một hành động có thể kiểm tra, chẳng hạn hẹn cuộc trao đổi hoặc hoàn thành một việc nhỏ; ghi lại kết quả để xem lại.');
  add('an-sao-quy-uoc',
    'Muốn lập lại cùng một lá số, cần có cùng dữ liệu sinh và cùng quy ước về lịch, múi giờ, giờ sinh, tháng nhuận. Thiếu một trong các điều này, hai bộ máy có thể cho kết quả khác.',
    ['Giữ lại ngày sinh gốc trước khi đổi lịch.', 'Công khai cách xử lý giờ sinh và tháng nhuận.', 'Đối chiếu các trường hợp có đáp án chuẩn trước khi so lời luận.'],
    'Khi báo lỗi lá số, gửi đầu vào và quy ước đã chọn cùng phần kết quả khác nhau. Nhờ vậy có thể xác định lỗi tính hay khác trường phái.');
  add('tam-phuong-tu-chinh',
    'Tam phương Tứ chính là cách đọc một cung cùng ba cung liên hệ: hai cung tam hợp và một cung đối diện. Cách đọc này đặt chủ đề vào mạng lưới thay vì tách riêng một cung.',
    ['Xác định cung đang xét trước.', 'Tìm hai cung tam hợp và cung xung chiếu.', 'Đọc các sao và chủ đề liên hệ trong cùng một lớp thời gian.'],
    'Đừng chốt lời luận ngay khi thấy một sao. Hãy xem cung chứa sao, hai cung tam hợp và cung đối trước.');
  add('hoc-14-chinh-tinh',
    '14 chính tinh là nhóm sao trọng tâm trong nhiều cách đọc Tử Vi. Nên học theo chủ đề biểu tượng và cách kết hợp với cung, thay vì nhớ 14 đoạn tính cách rời nhau.',
    ['Học tên sao và chủ đề chính.', 'Đọc sao trong chủ đề của cung chứa nó.', 'Xét sao đi cùng và cung liên hệ trước khi tổng hợp.'],
    'Lập bảng gồm tên sao, chủ đề, cung chứa và các sao đi kèm. Bốn cột này hữu ích hơn việc học thuộc một nhãn tốt hoặc xấu.');
  add('tu-hoa-doc-sau',
    'Tứ Hóa gồm Lộc, Quyền, Khoa, Kỵ. Khi đọc, phải biết dấu Hóa thuộc lớp gốc hay lớp thời gian và phát sinh từ Can nào, vì cùng tên Hóa có thể thuộc các lớp khác nhau.',
    ['Ghi rõ lớp đang xét: gốc, hạn hay năm.', 'Xác định nguồn Can trước khi tra sao Hóa.', 'Ghép ý nghĩa Hóa với sao và cung đang mang nó.'],
    'Một dấu Hóa cần được ghi đủ nguồn, lớp và vị trí. Thiếu các thông tin ấy thì chưa nên so lời luận giữa hai bản số.');
  add('van-han-khong-danh-dong',
    'Đại hạn, Tiểu hạn và Lưu niên là các lớp thời gian khác nhau trong cách đọc Tử Vi. Muốn hiểu lời luận theo năm, trước hết cần biết nó được tạo từ lớp nào.',
    ['Đại hạn nói về một chặng dài theo hệ hạn đang dùng.', 'Tiểu hạn và Lưu niên cần được phân biệt theo quy ước tính.', 'Đối chiếu lớp thời gian với nền bản số trước khi tổng hợp.'],
    'Khi đọc một dự luận theo năm, hãy tìm tên lớp hạn và cách tính ngay trong kết quả. Không gộp mọi mục có chữ “năm” thành cùng một phương pháp.');
  add('tarot-doc-hinh-anh',
    'Hình ảnh giúp đọc Tarot sâu hơn khi được nối với câu hỏi và vị trí lá. Hãy mô tả chi tiết nhìn thấy trước, rồi giải thích nó đang gợi cách hiểu nào trong tình huống cụ thể.',
    ['Quan sát nhân vật, hướng nhìn, động tác và vật thể nổi bật.', 'Phân biệt chi tiết có trên lá với suy đoán thêm của mình.', 'Chọn cách hiểu khớp vị trí và dữ kiện hiện có.'],
    'Ghi một chi tiết hình ảnh, một cách hiểu và một dữ kiện để đối chiếu. Ba phần ấy tạo một lập luận rõ ràng hơn danh sách từ khóa.');
  add('tarot-la-nguoc-va-nhan-vat',
    'Lá ngược có thể được đọc như chủ đề bị cản, thiếu, quá mức hoặc diễn ra bên trong. Lá Hoàng gia thường gợi vai trò hay cách hành động; cần dùng bối cảnh để chọn cách hiểu phù hợp.',
    ['Chọn một quy tắc đọc lá ngược và dùng nhất quán.', 'Xét vị trí lá trước khi gán nó cho một người.', 'Đọc Page, Knight, Queen, King như những vai trò có thể thay đổi.'],
    'Với lá ngược, chọn một cách hiểu có lý do từ hoàn cảnh. Với lá nhân vật, xác định vai trò mà lá gợi ra trước khi nghĩ tới một người cụ thể.');
  add('tarot-celtic-doc-lien-ket',
    'Celtic Cross rõ nhất khi đọc thành các cụm liên hệ: hiện tại với thử thách, nền tảng với quá khứ, bản thân với môi trường, rồi mới tổng hợp hướng đi.',
    ['Xác định vai trò của từng vị trí trong mẫu trải đang dùng.', 'So các cặp lá có quan hệ thay vì đọc mười đoạn tách rời.', 'Chốt điểm căng chính và một điều kiện có thể thay đổi.'],
    'Nếu mười lá khiến bạn rối, quay về cặp Hiện tại – Thử thách. Chỉ khi hiểu mâu thuẫn trung tâm mới ghép thêm các cụm còn lại.');
  add('tarot-bon-bo-an-phu',
    'Trong cách đọc Tarot phổ biến, Gậy gắn với động lực và hành động; Cốc với cảm xúc; Kiếm với suy nghĩ và quyết định; Xu với nguồn lực và đời sống thực tế.',
    ['Một bộ xuất hiện nhiều giúp nhận ra chủ đề nổi bật của trải bài.', 'Số và hình ảnh phân biệt các lá trong cùng bộ.', 'Vị trí lá quyết định chủ đề đó đang là thuận lợi, khó khăn hay lời khuyên.'],
    'Nhận diện bộ trước để biết câu chuyện đang xoay quanh việc gì; sau đó dùng số, hình ảnh và vị trí để đọc sắc thái riêng.');
  add('so-trong-tarot',
    'Số trong Tarot giúp theo dõi một tiến trình: Át mở đầu, các số giữa phát triển chủ đề, Mười khép hoặc làm đầy một vòng. Bốn lá Hoàng gia bổ sung góc nhìn về vai trò và cách hành động.',
    ['Cùng số nhưng khác bộ sẽ chuyển sang lĩnh vực khác.', 'Không dùng một bảng số thay toàn bộ hình ảnh trên lá.', 'Phân biệt tiến trình của lá số với vai trò của lá Hoàng gia.'],
    'Thử so Hai Cốc với Hai Kiếm: đều gợi tính hai phía, nhưng một bên nhấn quan hệ, một bên nhấn cân nhắc và quyết định.');
  add('cung-menh-va-cung-than',
    'Cung Mệnh và cung Thân là hai điểm đọc khác nhau trong Tử Vi: Mệnh là một cung trong hệ 12 cung, còn Thân được an vào một cung theo quy tắc riêng và bổ sung trọng tâm cho cách luận.',
    ['Không xem Thân là cung thứ 13.', 'Vị trí Mệnh và Thân cần dữ liệu tháng, giờ sinh theo quy ước an cung.', 'Đọc hai điểm cùng nhau, rồi xem các sao và cung liên hệ.'],
    'Xác định Mệnh ở đâu và Thân cư cung nào trước. Hai thông tin ấy giúp hiểu cấu trúc bài đọc trước khi đi vào lời luận.');
  add('tai-bach-va-quan-loc',
    'Tài Bạch và Quan Lộc trả lời hai câu hỏi liên quan nhưng khác nhau: nguồn lực và cách kiếm, giữ tiền; công việc và vai trò nghề nghiệp. Đọc cùng nhau giúp tránh đồng nhất chức danh với thu nhập.',
    ['Quan Lộc tập trung vào nghề và cách làm việc.', 'Tài Bạch tập trung vào nguồn lực và cách sử dụng tiền.', 'Xét thêm Mệnh và các cung liên hệ để hiểu toàn cảnh của hệ luận.'],
    'Khi tự đối chiếu, tách kỹ năng nghề nghiệp khỏi thói quen tài chính: làm tốt một nghề và quản lý tốt dòng tiền là hai việc cần được xem riêng.');
  add('nhan-tuong-nhap-mon',
    'Nhân tướng học truyền thống dùng những khung như Tam đình, Ngũ quan và Ngũ nhạc để gọi tên, chia vùng và diễn giải gương mặt. Giá trị của bài nhập môn là giúp hiểu hệ từ vựng ấy.',
    ['Tam đình chia mặt thành ba phần theo chiều dọc.', 'Ngũ quan gọi năm bộ phận thường được sách tướng bàn tới.', 'Quan sát hình dáng và lời gán vận mệnh là hai bước khác nhau.'],
    'Sau bài này, bạn có thể nhận diện các vùng trong sơ đồ và hiểu sách xưa đang nói tới đâu. Ngoại hình không đủ để kết luận tính cách hay số phận.');
  add('chi-tay-ba-duong-chinh',
    'Ba đường thường được gọi là Tâm đạo, Trí đạo và Sinh đạo. Muốn đọc bài dân gian đúng vị trí, cần nhận diện đường trước, rồi mới đối chiếu dạng nét mình đang thấy.',
    ['Tâm đạo nằm ở phần trên lòng bàn tay, gần gốc các ngón.', 'Trí đạo thường chạy ngang vùng giữa lòng bàn tay.', 'Sinh đạo ôm quanh vùng gốc ngón cái.'],
    'Hãy dùng sơ đồ để gọi đúng tên đường. Độ dài Sinh đạo không phải phép đo tuổi thọ; các nét tay chỉ giúp đối chiếu hệ kể chuyện dân gian trong bài.');
  add('phong-thuy-nhap-mon',
    'Khi áp dụng phong thủy cho căn phòng, nên bắt đầu từ lối đi, ánh sáng, thông gió và cách sử dụng không gian. Khí và hướng là lớp ngôn ngữ truyền thống giúp tổ chức cách quan sát đó.',
    ['Xác định công năng chính của từng góc phòng.', 'Kiểm tra ánh sáng, độ thoáng và vật cản trên lối đi.', 'Thay một yếu tố mỗi lần để biết điều gì giúp sinh hoạt dễ chịu hơn.'],
    'Ưu tiên căn phòng dễ sử dụng trước khi mua vật phẩm. Một lối đi thông thoáng hoặc vị trí ngồi bớt chói là thay đổi có thể quan sát được ngay.');
  add('ngu-hanh-trong-khong-gian-song',
    'Có thể dùng ngũ hành như bảng gợi ý phối màu, chất liệu và hình khối. Mục tiêu thực tế là tạo không gian hài hòa và hợp công năng, thay vì cố đưa đủ năm hành vào mọi góc.',
    ['Chọn một gam nền và một vài điểm nhấn.', 'Xét ánh sáng thật vì cùng một màu sẽ đổi cảm giác theo căn phòng.', 'Giữ vật liệu dễ vệ sinh và bố trí thuận tiện.'],
    'Chọn màu theo ánh sáng, sở thích và công năng; dùng ngũ hành để gợi ý phối hợp. Không cần đổi toàn bộ đồ đạc chỉ để đủ năm nhóm biểu tượng.');
  add('phong-thuy-goc-lam-viec',
    'Một góc làm việc nên giúp bạn nhìn rõ, ngồi thoải mái và ít bị gián đoạn. Ý “lưng có điểm tựa, mắt có khoảng mở” có thể chuyển thành cách chọn chỗ ngồi ổn định và khoảng nhìn thoáng.',
    ['Đặt màn hình sao cho ánh sáng không phản chiếu gây chói.', 'Giữ khu vực tay, chân và lối đi không vướng đồ.', 'Chọn vật trang trí nhỏ, đủ chỗ cho công việc chính.'],
    'Sửa một bất tiện đang có trước: chói màn hình, dây điện vướng hoặc thiếu chỗ đặt tay. Đánh giá lại sau vài ngày làm việc rồi mới đổi tiếp.');
  add('tam-dinh-tren-guong-mat',
    'Tam đình là ba vùng dọc của gương mặt: từ chân tóc tới chân mày, từ chân mày tới đầu mũi, và từ đầu mũi tới cằm. Cách chia này dùng để mô tả tỉ lệ trong sách tướng.',
    ['Giữ rõ các mốc khi so hình minh họa với mặt thật.', 'Góc chụp và chân tóc làm cảm giác tỉ lệ thay đổi.', 'Các lời gán ba giai đoạn cuộc đời là lớp diễn giải dân gian.'],
    'Điều cần nhớ là ba cặp mốc chia vùng. Hiểu đúng mốc giúp đọc sơ đồ, còn tỉ lệ khuôn mặt không quyết định một giai đoạn đời người.');
  add('ngu-nhac-tuong-mat',
    'Ngũ nhạc mượn hình ảnh năm ngọn núi để gọi năm vùng: trán, mũi, cằm và hai gò má. Sách tướng dùng quan hệ giữa các vùng để nói về sự cân đối.',
    ['Trọng tâm là quan hệ toàn mặt, không chỉ độ cao một vùng.', 'Tên gọi núi là phép ví von văn hóa.', 'Ánh sáng và biểu cảm có thể làm vùng nổi hoặc lõm trông khác.'],
    'Khi gặp “Ngũ nhạc”, hãy nghĩ tới năm vùng được so với nhau. Biết tên vùng sẽ giúp hiểu câu văn cổ mà không biến nó thành thước đo con người.');
  add('tuong-tran-trong-nhan-tuong',
    'Sách tướng thường chia trán theo độ cao, rộng và đường nét để kể chuyện về giai đoạn đầu đời hay công danh. Đây là cách phân loại truyền thống; hình dáng trán không đo trí thông minh.',
    ['Độ cao phụ thuộc mốc chân tóc được chọn.', 'Trán vuông, tròn, rộng, hẹp mô tả các đặc điểm khác nhau.', 'Tách mô tả hình dáng khỏi phẩm chất mà sách xưa gán cho nó.'],
    'Đọc các dạng trán để hiểu cách người xưa gọi tên. Muốn đánh giá năng lực, cần xem kiến thức, việc làm và kết quả thực tế.');
  add('doc-tuong-qua-doi-mat',
    'Trong bài này, hình mắt là đặc điểm đường nét; thần mắt là cách người xưa mô tả ấn tượng biểu cảm. Hai khái niệm cần được tách ra vì biểu cảm thay đổi theo hoàn cảnh.',
    ['Hình mắt và ánh nhìn không phải cùng một yếu tố.', 'Cảm giác mệt, tập trung hay căng thẳng có thể đổi biểu cảm.', 'Không suy sự trung thực hay thiện ác từ kiểu mắt.'],
    'Dùng bài để phân biệt thuật ngữ hình mắt và thần mắt. Khi giao tiếp, lời nói, hành vi và bối cảnh cho thông tin rõ hơn một dáng mắt.');
  add('tuong-mui-trong-nhan-tuong',
    'Các mốc chính của mũi trong sách tướng gồm sơn căn ở gốc mũi, phần sống mũi, chuẩn đầu ở đầu mũi và hai cánh mũi. Hiểu tên mốc giúp đọc đúng vị trí mà nguồn đang bàn.',
    ['Phân biệt gốc, sống, đầu và cánh mũi.', 'Cụm “tài bạch” gắn với mũi là biểu tượng trong sách tướng.', 'Không suy thu nhập hay khả năng giữ tiền từ kích thước mũi.'],
    'Bốn mốc là phần nhận diện có thể học từ sơ đồ. Chuyện tiền bạc cần được xem qua thu nhập, chi phí và thói quen quản lý.');
  add('tuong-mieng-va-moi',
    'Sách tướng mô tả miệng qua độ rộng, hai khóe và độ dày môi. Các đặc điểm này giúp gọi tên hình dáng; lời gán về giao tiếp hay hậu vận là lớp kể chuyện truyền thống.',
    ['Phân biệt hình miệng khi nghỉ với biểu cảm khi nói hoặc cười.', 'Độ dày môi không chứng minh phẩm chất hay sự chung thủy.', 'Muốn hiểu cách giao tiếp, quan sát lời nói và cách giữ lời.'],
    'Điều có thể cải thiện trong giao tiếp là cách diễn đạt và lắng nghe. Dáng môi không phải điều kiện để một người giao tiếp tử tế.');
  add('tuong-tai-trong-nhan-tuong',
    'Bài về tướng tai giúp phân biệt vành tai, phần trong và dái tai, cùng cách sách xưa diễn giải chúng. “Phúc thọ” gắn với dái tai là biểu tượng văn hóa.',
    ['Nhận diện từng phần trước khi đọc các dạng tai.', 'Dái tai dính và rời đều là những biến thiên hình thể.', 'Hình dáng tai không cho biết trí tuệ hay tuổi thọ.'],
    'Sau khi đọc, bạn nên gọi đúng các phần tai và nhận ra đâu là mô tả hình thể, đâu là lời gán nghĩa của sách truyền thống.');
  add('not-rui-tren-guong-mat',
    'Lời luận nốt ruồi thay đổi theo vị trí và bộ sơ đồ đang dùng. Muốn đối chiếu đúng bài, cần chọn cùng bản đồ và đúng số hoặc vùng; không ghép số của bản đồ này với nghĩa của bản đồ khác.',
    ['Ghi rõ số trên sơ đồ và vị trí so với mày, mắt, mũi hoặc miệng.', 'Kiểm tra trái, phải được gọi theo hình hay theo người.', 'So lời luận và nguồn của đúng vị trí đã chọn.'],
    'Chọn vị trí chính xác trước khi đọc nghĩa dân gian. Lời luận không phải căn cứ để quyết định giữ hay tẩy một nốt ruồi.');
  add('cac-go-tren-ban-tay',
    'Các gò là những vùng mô mềm được thuật xem tay đặt tên theo hệ biểu tượng. Bài giúp nhận diện vị trí từng gò và phân biệt nó với các đường chỉ tay.',
    ['Xác định gò nằm dưới ngón nào hoặc ở vùng nào của lòng bàn tay.', 'Đối chiếu tên gọi giữa sơ đồ và nguồn đang đọc.', 'Độ nổi của mô tay không phải phép đo năng lực hay tình trạng cơ thể.'],
    'Học vị trí và tên gò trước, rồi đọc ý nghĩa truyền thống kèm nguồn. Không dùng độ đầy của gò để chẩn đoán hay định giá một người.');
  add('hinh-dang-ban-tay-va-ngu-hanh',
    'Cách chia tay Kim, Mộc, Thủy, Hỏa, Thổ ghép hình lòng bàn tay, ngón và đường nét thành các nhóm biểu tượng. Các nguồn có thể phân nhóm khác nhau nên cần đọc theo cùng một sơ đồ.',
    ['Xem các tiêu chí hình dạng mà nguồn đang dùng.', 'Chấp nhận đặc điểm thực tế có thể nằm giữa nhiều nhóm.', 'Giữ việc phân loại ở mức mô tả văn hóa.'],
    'Chỉ phân nhóm khi đã nêu tiêu chí và nguồn. Nếu tay có đặc điểm pha trộn, mô tả từng nét sẽ rõ hơn cố ép vào một hành.');

  var cung = {
    'menh': ['Mệnh', 'bản thân và cách thể hiện trong hệ luận', 'Bắt đầu từ cung Mệnh, rồi đọc cùng Tài Bạch, Quan Lộc và Thiên Di.', 'Tách chủ đề bản thân khỏi các chủ đề tiền, nghề và môi trường để thấy chúng liên hệ thế nào.'],
    'phu-mau': ['Phụ Mẫu', 'quan hệ với cha mẹ và bề trên', 'Đọc chủ đề nâng đỡ, kỳ vọng và cách liên hệ giữa các thế hệ.', 'Đối chiếu bằng cách gia đình đang giao tiếp và hỗ trợ nhau; tránh gán phẩm chất cho cha mẹ từ một biểu tượng.'],
    'phuc-duc': ['Phúc Đức', 'nền gia đình, truyền thống và đời sống tinh thần', 'Phân biệt câu chuyện phúc tổ trong sách xưa với điều kiện sống cụ thể.', 'Tìm một giá trị gia đình muốn giữ và một thói quen có thể tiếp nối trong hiện tại.'],
    'dien-trach': ['Điền Trạch', 'nhà cửa, đất đai và không gian gắn bó', 'Xét chủ đề chỗ ở trong liên hệ với nguồn lực và hoàn cảnh gia đình.', 'Nếu đang đổi chỗ ở, liệt kê nhu cầu, chi phí và điều kiện thực tế trước khi đọc thêm lời luận.'],
    'quan-loc': ['Quan Lộc', 'công việc, vai trò và đường nghề', 'Đọc cùng Mệnh và Tài Bạch để phân biệt cách làm việc với thu nhập.', 'Chọn một kỹ năng nghề cần cải thiện và một tiêu chí kiểm tra tiến bộ.'],
    'no-boc': ['Nô Bộc', 'bạn bè, cộng sự và quan hệ hợp tác', 'Hiểu tên gọi trong bối cảnh lịch sử rồi liên hệ với cách phối hợp ngày nay.', 'Đối chiếu bằng sự rõ ràng của cam kết, trách nhiệm và phản hồi trong một quan hệ cụ thể.'],
    'thien-di': ['Thiên Di', 'môi trường bên ngoài, giao tiếp và di chuyển', 'Đọc đối chiếu với Mệnh để nhìn quan hệ giữa bản thân và hoàn cảnh.', 'Khi cân nhắc đổi môi trường, ghi rõ điều kiện mới hỗ trợ hoặc cản trở mục tiêu nào.'],
    'tat-ach': ['Tật Ách', 'cách sách Tử Vi truyền thống bàn về sức khỏe và trở ngại', 'Phân biệt thuật ngữ trong hệ luận với thông tin khám và chẩn đoán.', 'Nhu cầu chăm sóc thực tế cần dựa vào triệu chứng, thói quen và đánh giá chuyên môn, không dựa vào sao.'],
    'tai-bach': ['Tài Bạch', 'nguồn tiền, cách kiếm và sử dụng nguồn lực', 'Đọc cùng Quan Lộc để phân biệt công việc với dòng tiền.', 'Lập ba dòng: tiền vào, chi cố định và khoản dự phòng. Đây là dữ kiện để tự đối chiếu chủ đề tài chính.'],
    'tu-tuc': ['Tử Tức', 'con cái và quan hệ giữa các thế hệ', 'Giữ việc đọc ở chủ đề gia đình và trách nhiệm chăm sóc.', 'Nếu quan tâm chuyện nuôi dạy, chọn một nhu cầu cụ thể của trẻ để trao đổi; cung này không xác định khả năng sinh sản.'],
    'phu-the': ['Phu Thê', 'hôn nhân, bạn đời và cách sống chung', 'Đọc chủ đề quan hệ thay vì dùng sao để đánh giá một người chưa được gặp.', 'Đối chiếu bằng cách hai người chia trách nhiệm, giải quyết bất đồng và tôn trọng ranh giới.'],
    'huynh-de': ['Huynh Đệ', 'anh chị em và các quan hệ gần gũi cùng thế hệ', 'Xét chủ đề gắn bó, khác biệt và hỗ trợ trong quan hệ.', 'Chọn một cuộc trao đổi thực tế về nhu cầu hoặc trách nhiệm chung thay vì suy đoán thay người thân.']
  };
  Object.keys(cung).forEach(function (slug) {
    var c = cung[slug];
    add('ho-so-cung-' + slug, 'Cung ' + c[0] + ' tập trung vào ' + c[1] + '. Muốn đọc sâu, cần xét sao trong cung và các cung liên hệ.',
      [c[2], 'Phân biệt bài giới thiệu ý nghĩa cung với kết quả của một bản số đã an sao.'], c[3]);
  });
  var stars = {
    'tu-vi': ['Tử Vi', 'điều phối và trách nhiệm', 'Khả năng tổ chức cần đi cùng việc phân quyền; ôm hết việc có thể làm chậm cả nhóm.', 'Viết rõ việc nào mình quyết định và việc nào có thể giao.'],
    'thien-co': ['Thiên Cơ', 'tính toán, học hỏi và đổi cách làm', 'Linh hoạt hữu ích khi có tiêu chí; đổi kế hoạch liên tục lại làm mất hướng.', 'Chọn một phương án thử và đặt mốc đánh giá trước khi đổi tiếp.'],
    'thai-duong': ['Thái Dương', 'sự công khai, chủ động và cho đi', 'Vai trò dẫn dắt cần có giới hạn nguồn lực để việc giúp đỡ không thành quá tải.', 'Chốt phạm vi trách nhiệm trước khi nhận hỗ trợ thêm một việc.'],
    'vu-khuc': ['Vũ Khúc', 'kỷ luật, quyết đoán và quản lý nguồn lực', 'Sự rành mạch có ích cho kế hoạch nhưng cần được nối với giao tiếp và phối hợp.', 'Dùng một bảng theo dõi thời gian hoặc ngân sách để kiểm tra kế hoạch.'],
    'thien-dong': ['Thiên Đồng', 'sự hòa dịu, dễ thích nghi và nhu cầu an ổn', 'Giữ hòa khí cần đi cùng khả năng nói rõ điều mình cần, tránh trì hoãn chuyện khó.', 'Nói rõ một nhu cầu và một giới hạn trong cuộc trao đổi đang bị né tránh.'],
    'liem-trinh': ['Liêm Trinh', 'nguyên tắc, tự chủ và ranh giới', 'Nguyên tắc giúp giữ định hướng; áp dụng quá cứng có thể gây xung đột với hoàn cảnh.', 'Phân biệt điều bắt buộc phải giữ với điều có thể thương lượng.'],
    'thien-phu': ['Thiên Phủ', 'gìn giữ, tổ chức và tích lũy', 'Ổn định có giá trị khi vẫn dành chỗ cho việc cập nhật và thử cách mới.', 'Kiểm kê nguồn lực đang có trước khi nhận thêm một cam kết.'],
    'thai-am': ['Thái Âm', 'sự tinh tế, nội tâm và tích lũy', 'Suy xét kỹ cần được cân bằng với việc diễn đạt nhu cầu để người khác hiểu.', 'Viết điều đang nghĩ thành một câu có thể trao đổi trực tiếp.'],
    'tham-lang': ['Tham Lang', 'ham muốn, giao tiếp và trải nghiệm đa dạng', 'Nhiều mối quan tâm cần có thứ tự ưu tiên để giữ được nguồn lực và cam kết.', 'Chọn một ưu tiên trong số các việc hấp dẫn đang muốn theo đuổi.'],
    'cu-mon': ['Cự Môn', 'ngôn ngữ, phân tích và tranh luận', 'Khả năng đặt câu hỏi phát huy khi phân biệt phản biện vấn đề với công kích người.', 'Trước khi phản hồi, ghi một dữ kiện và một câu hỏi cần làm rõ.'],
    'thien-tuong': ['Thiên Tướng', 'hỗ trợ, công bằng và vai trò trung gian', 'Giữ cân bằng giữa các bên cần tiêu chí rõ thay vì cố làm mọi người hài lòng.', 'Thống nhất tiêu chí chung trước khi hòa giải hoặc chia trách nhiệm.'],
    'thien-luong': ['Thiên Lương', 'che chở, nguyên tắc và hướng dẫn', 'Giúp đỡ có ích khi tôn trọng quyền tự quyết của người được giúp.', 'Hỏi người kia cần cách hỗ trợ nào trước khi đưa lời khuyên.'],
    'that-sat': ['Thất Sát', 'tính quyết liệt, độc lập và hành động mở đường', 'Quyết đoán cần được đặt cạnh khả năng chịu hậu quả và kế hoạch dự phòng.', 'Xác định một điều kiện dừng trước khi thực hiện bước khó quay lại.'],
    'pha-quan': ['Phá Quân', 'thay đổi, bỏ cấu trúc cũ và xây cách mới', 'Đổi mới cần biết phần nào nên giữ để tránh phá bỏ cả những gì còn hữu ích.', 'Tách kế hoạch thành ba phần: giữ lại, thay đổi và thử ở quy mô nhỏ.']
  };
  Object.keys(stars).forEach(function (slug) {
    var s = stars[slug];
    add('ho-so-sao-' + slug, 'Sao ' + s[0] + ' thường được dùng làm hình tượng về ' + s[1] + ' trong Tử Vi truyền thống. Ý nghĩa cụ thể thay đổi theo cung chứa sao và các sao đi cùng.',
      [s[2], 'Đọc đây là hồ sơ học về sao; chưa thể gán đặc điểm cho một người chỉ từ tên sao.'], s[3]);
  });

  function example(id, situation, interpretation, action) {
    entries[id].example = { situation: situation, interpretation: interpretation, action: action };
  }
  example('doc-tarot-tu-dau',
    'Bạn đang cân nhắc có nên trao đổi lại về khối lượng công việc và rút Tám Xu ở vị trí lời khuyên.',
    'Chủ đề luyện tập và làm việc có phương pháp của Tám Xu hướng sự chú ý vào cách chuẩn bị. Ở vị trí lời khuyên, lá gợi chuẩn bị dữ liệu công việc và một đề xuất cụ thể.',
    'Ghi ba đầu việc đang phụ trách, thời gian mỗi việc và một phương án chia lại. Mang bảng này vào cuộc trao đổi rồi ghi kết quả để xem lại.');
  example('tarot-doc-hinh-anh',
    'Bạn hỏi về việc làm chung một dự án và thấy nhân vật trong Ba Xu đang trao đổi quanh một công trình.',
    'Chi tiết cùng nhìn vào công việc gợi chủ đề phối hợp và phản hồi. Nếu ở vị trí thử thách, cần xem nhóm đã thống nhất tiêu chuẩn hoàn thành hay chưa.',
    'Thống nhất một bản mẫu, người phản hồi và thời điểm duyệt. Như vậy ý nghĩa hình ảnh được chuyển thành cách phối hợp có thể kiểm tra.');
  example('tarot-celtic-doc-lien-ket',
    'Trong trải bài về dự án, Hiện tại là Tám Xu, Thử thách là Hai Kiếm và Môi trường là Ba Xu.',
    'Có thể ghép thành một mạch: đang cần làm chắc phần việc, nhưng còn một quyết định chưa rõ; sự phối hợp là bối cảnh đáng xem. Hai Kiếm ở vị trí thử thách khiến việc chốt tiêu chí quan trọng hơn tăng tốc ngay.',
    'Viết quyết định đang bị trì hoãn, người cần tham gia và dữ liệu còn thiếu. Chốt tiêu chí ấy trước buổi làm việc tiếp theo.');
  example('tarot-la-nguoc-va-nhan-vat',
    'Bạn rút Knight of Wands ngược ở vị trí lời khuyên khi đang muốn nhận thêm một dự án.',
    'Một cách hiểu phù hợp là động lực đang đi nhanh hơn khả năng theo đuổi. Cần đối chiếu với lịch và các cam kết hiện có để biết cách hiểu này có đúng hoàn cảnh.',
    'Kiểm tra số giờ còn trống và điều kiện hoàn thành. Nếu lịch đã kín, đề xuất lùi thời điểm hoặc giảm phạm vi thay vì nhận lời ngay.');
  example('phong-thuy-goc-lam-viec',
    'Bàn làm việc cạnh cửa sổ có nắng chiếu lên màn hình vào buổi chiều, còn dây sạc vắt qua lối đi.',
    'Trong trường hợp này, độ chói và lối đi là hai vấn đề nhận diện được. Chưa cần thêm vật trang trí để giải quyết cảm giác bất tiện của góc làm việc.',
    'Thử xoay màn hình hoặc che bớt nắng, sau đó thu dây về mép bàn. Kiểm tra lại vào đúng khung giờ buổi chiều và điều chỉnh từng yếu tố.');
  example('ngu-hanh-trong-khong-gian-song',
    'Một phòng nhỏ đã có sàn gỗ và nhiều đồ nâu nhưng bạn muốn thêm cảm giác nhẹ, thoáng.',
    'Nếu tiếp tục thêm nhiều đồ gỗ chỉ vì muốn nhấn Mộc, phòng có thể chật hơn. Có thể giữ chất liệu sẵn có, dùng nền sáng và giảm số vật trên bề mặt để tạo cân bằng thị giác.',
    'Thử một mảng vải hoặc đồ nhỏ trước, quan sát dưới ánh sáng ban ngày lẫn buổi tối. Giữ phương án giúp phòng dễ dùng và dễ vệ sinh hơn.');
  example('tam-dinh-tren-guong-mat',
    'Hai ảnh của cùng một người cho cảm giác phần trán dài ngắn khác nhau vì một ảnh hất tóc, ảnh kia để mái.',
    'Mốc chân tóc bị che và góc chụp đã thay đổi cảm giác vùng thượng đình. Chưa thể so tỉ lệ bằng hai ảnh có điều kiện khác nhau.',
    'Dùng hình chính diện với mốc nhận diện rõ để học cách chia vùng. Dừng ở việc mô tả ba vùng, không suy các giai đoạn vận mệnh từ số đo.');
  example('nhan-tuong-nhap-mon',
    'Bạn gặp hai cụm “trung đình” và “chuẩn đầu” trong cùng một bài tướng mặt.',
    'Trung đình là một vùng lớn trong cách chia Tam đình; chuẩn đầu là một mốc nhỏ ở đầu mũi. Hai cụm khác cấp độ nên không thể dùng thay nhau.',
    'Mở sơ đồ, xác định vùng lớn trước rồi tìm mốc nhỏ trong vùng. Cách này giúp hiểu câu văn cụ thể thay vì ghi nhớ một danh sách lời phán.');
  example('hieu-ngu-hanh',
    'Một người mang nạp âm thuộc Thủy nhìn thấy hai cụm “Kim sinh Thủy” và “Thủy sinh Mộc”.',
    'Ở cụm đầu, Thủy nhận sự sinh từ Kim. Ở cụm sau, Thủy là bên sinh cho Mộc. Đó là hai chiều quan hệ khác nhau của cùng một hành.',
    'Vẽ Thủy ở giữa, mũi tên từ Kim đi vào và mũi tên sang Mộc đi ra. Cách vẽ giúp nhớ đúng chủ thể thay vì nhầm cả hai là “hợp mình”.');
  example('tai-bach-va-quan-loc',
    'Một người có chuyên môn tốt nhưng tiền cuối tháng vẫn thiếu vì thu nhập thất thường và chi phí cố định cao.',
    'Chủ đề nghề nghiệp và chủ đề dòng tiền không hoàn toàn trùng nhau. Cách đọc hai cung gợi nên tách năng lực làm nghề khỏi cách tổ chức nguồn lực.',
    'Lập lịch thu nhập và chi phí theo tháng; đồng thời chọn một kỹ năng nghề cần phát triển. Giữ hai kế hoạch riêng để nhận ra vấn đề nằm ở đâu.');
  window.TM_READING_GUIDE = entries;
})();
