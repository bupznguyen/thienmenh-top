(function(){
  'use strict';
  if (!Array.isArray(window.TM_DREAMS)) return;
  var more = [
    {
      slug:'nam-mo-thay-ho', title:'Nằm mơ thấy hổ', cat:'dong-vat', lean:'trung-tinh',
      keys:['mơ thấy hổ','nằm mơ thấy cọp','mơ hổ đuổi','mơ hổ vào nhà','mơ hổ con'],
      intro:'Hổ xuất hiện trong truyện kể Việt Nam như biểu tượng của sức mạnh, uy nghi và phần bản năng khó thuần phục. Vì vậy, mơ thấy hổ thường được dân gian đọc theo hai hướng: có thêm dũng khí để đối diện việc lớn, hoặc đang đứng trước một sức ép khiến mình phải giữ ranh giới rõ ràng.',
      meaning:['Theo cách luận dân gian, hổ đứng yên hoặc đi bên cạnh gợi hình ảnh sức mạnh được kiểm soát: người mơ có thể đang lấy lại sự tự tin, sẵn sàng nói rõ quan điểm hoặc gánh một trách nhiệm lớn hơn. Hổ gầm, rượt đuổi hay chặn đường lại nghiêng về lời nhắc đừng đối đầu hấp tấp với người có quyền lực hoặc một tình huống đang căng thẳng.','Nếu tỉnh dậy với cảm giác bình tĩnh, giấc mơ có thể phản ánh mong muốn chủ động hơn. Nếu cảm thấy sợ hãi, hãy xem gần đây mình có bị thúc ép, cạnh tranh hoặc phải bảo vệ điều gì không. Cảm xúc trong mơ thường hữu ích hơn việc cố gắn nhãn tốt hay xấu cho con hổ.'],
      variants:[{t:'Mơ thấy hổ đuổi',x:'Dân gian coi đây là lời nhắc về áp lực chưa được xử lý. Thay vì vội kết luận có điềm dữ, hãy xem mình đang né cuộc trao đổi, thời hạn hay trách nhiệm nào.'},{t:'Mơ thấy hổ vào nhà',x:'Hình ảnh hổ bước vào không gian riêng thường được liên hệ với một thay đổi mạnh trong gia đình hoặc công việc. Hổ hiền gợi sự bảo trợ; hổ dữ nhắc giữ bình tĩnh và ranh giới.'},{t:'Mơ thấy hổ con',x:'Hổ con tượng trưng cho tiềm năng còn nhỏ nhưng giàu năng lượng. Giấc mơ có thể gợi một dự định mới cần được rèn luyện đều đặn thay vì nóng vội.'}],
       related:['nam-mo-thay-voi','nam-mo-thay-bi-duoi','nam-mo-thay-ngua'], note:'Nếu gần đây vừa xem phim, đọc tin hoặc ghé nơi có hình ảnh hổ, ký ức ban ngày cũng có thể đi vào giấc mơ.'
    },
    {
      slug:'nam-mo-thay-rua', title:'Nằm mơ thấy rùa', cat:'dong-vat', lean:'lanh',
      keys:['mơ thấy rùa','mơ rùa vàng','mơ rùa bò vào nhà','mơ bắt được rùa','mơ rùa biển'],
      intro:'Rùa gắn với sự bền bỉ, trường tồn và nhịp đi chậm mà chắc trong văn hóa Á Đông. Giấc mơ thấy rùa vì thế thường được dân gian xem là lời khuyên kiên nhẫn, bảo toàn sức lực và tin vào tiến trình lâu dài.',
      meaning:['Rùa bò đều trên đường hoặc bơi trong nước trong được luận theo hướng ổn định: việc đang làm có thể tiến chậm nhưng không vô ích. Hình ảnh chiếc mai còn gợi nhu cầu có một khoảng an toàn để nghỉ ngơi, suy nghĩ kỹ trước khi bước tiếp.','Ở góc tự soi chiếu, hãy nhớ xem trong mơ bạn muốn thúc con rùa đi nhanh hay chỉ lặng lẽ quan sát. Sự sốt ruột có thể phản ánh áp lực về tiến độ; cảm giác yên tâm lại cho thấy bạn đang chấp nhận nhịp phát triển phù hợp với mình.'],
      variants:[{t:'Mơ thấy rùa bò vào nhà',x:'Dân gian thường luận là sự yên ổn và tin vui đến chậm. Hãy chú ý những cơ hội nhỏ, bền hơn là những lời hứa quá nhanh.'},{t:'Mơ thấy rùa vàng',x:'Màu vàng làm nổi bật ý nghĩa quý giá và thành quả tích lũy. Đây là hình ảnh nhắc trân trọng nền tảng đã có và quản lý nguồn lực cẩn thận.'},{t:'Mơ thấy rùa bị lật ngửa',x:'Giấc mơ có thể diễn tả cảm giác chậm chạp hoặc bất lực tạm thời. Việc cần làm là tìm điểm tựa và nhờ hỗ trợ, không phải cố gắng một mình.'}],
       related:['nam-mo-thay-ca','nam-mo-thay-bien','nam-mo-thay-boi'], note:null
    },
    {
      slug:'nam-mo-thay-khi', title:'Nằm mơ thấy khỉ', cat:'dong-vat', lean:'trung-tinh',
      keys:['mơ thấy khỉ','mơ khỉ đuổi','mơ khỉ vào nhà','mơ đàn khỉ','mơ khỉ con'],
      intro:'Khỉ là hình ảnh của sự lanh lợi, tò mò và khả năng bắt chước. Trong sổ mơ dân gian, mơ thấy khỉ thường nhắc người mơ dùng sự linh hoạt đúng chỗ, đồng thời để ý những trò đùa hoặc lời nói tưởng nhẹ nhưng có thể gây hiểu lầm.',
      meaning:['Khỉ vui vẻ, chuyền cành được luận là đầu óc nhanh nhạy và môi trường có nhiều ý tưởng mới. Khỉ giành đồ, phá phách hoặc trêu chọc lại gợi một tình huống thiếu nghiêm túc, nơi bạn cần kiểm tra thông tin thay vì tin ngay vẻ bề ngoài.','Giấc mơ cũng có thể phản ánh cảm giác mình đang phải thích nghi liên tục hoặc cư xử theo kỳ vọng của người khác. Hãy nhớ xem bạn quan sát con khỉ, chơi cùng nó hay bị nó làm phiền; vai trò ấy giúp hiểu rõ hơn bối cảnh cảm xúc.'],
      variants:[{t:'Mơ thấy khỉ đuổi',x:'Hình ảnh bị đuổi thường gắn với một việc nhỏ nhưng dai dẳng. Hãy xử lý từng đầu việc và tránh tranh luận theo cảm xúc.'},{t:'Mơ thấy khỉ vào nhà',x:'Dân gian xem đây là dấu hiệu có khách hoặc chuyện vui nhộn, nhưng cũng nhắc cất giữ giấy tờ, đồ dùng cẩn thận và thống nhất nguyên tắc trong nhà.'},{t:'Mơ thấy khỉ con',x:'Khỉ con tượng trưng cho sự tò mò và học hỏi. Một kỹ năng mới hoặc dự án thử nghiệm có thể đang cần không gian để phát triển.'}],
       related:['nam-mo-thay-nguoi-la','nam-mo-thay-bi-duoi','nam-mo-thay-chia-khoa'], note:null
    },
    {
      slug:'nam-mo-thay-ca-sau', title:'Nằm mơ thấy cá sấu', cat:'dong-vat', lean:'than-trong',
      keys:['mơ thấy cá sấu','mơ cá sấu đuổi','mơ cá sấu cắn','mơ cá sấu dưới nước','mơ giết cá sấu'],
      intro:'Cá sấu thường gợi một mối nguy nằm im dưới mặt nước: điều chưa rõ, cảm xúc bị nén hoặc ranh giới cần được bảo vệ. Dân gian vì thế xếp giấc mơ này vào nhóm nhắc nhở thận trọng, nhưng không đồng nghĩa chắc chắn sẽ có chuyện xấu.',
      meaning:['Nếu cá sấu ở xa hoặc nằm yên, giấc mơ có thể gợi bạn đã nhận ra một rủi ro nhưng vẫn còn thời gian quan sát. Nếu bị đuổi hoặc cắn, hình ảnh ấy thường phản chiếu cảm giác bị dồn ép, thiếu tin tưởng hoặc sợ một vấn đề bùng lên bất ngờ.','Hãy đối chiếu với đời sống thực tế: có thỏa thuận nào chưa rõ, cuộc trò chuyện nào đang né tránh, hay môi trường nào khiến bạn luôn cảnh giác không. Một bước kiểm tra thông tin và đặt giới hạn cụ thể hữu ích hơn việc lo lắng vì giấc mơ.'],
      variants:[{t:'Mơ thấy cá sấu đuổi',x:'Thường được hiểu là áp lực đang tiến gần. Chia vấn đề thành phần nhỏ và tìm người hỗ trợ có thể giúp lấy lại cảm giác chủ động.'},{t:'Mơ thấy cá sấu dưới nước',x:'Nước che khuất con vật gợi những yếu tố chưa lộ rõ. Dân gian khuyên quan sát thêm trước khi ký kết hoặc quyết định vội.'},{t:'Mơ thoát khỏi cá sấu',x:'Hình ảnh thoát được nguy hiểm thường mang sắc thái tích cực: bạn đang tìm ra cách bảo vệ mình hoặc vượt qua một giai đoạn căng thẳng.'}],
       related:['nam-mo-thay-nuoc','nam-mo-thay-bi-duoi','nam-mo-thay-duoi-nuoc'], note:'Nếu giấc mơ gây sợ hãi kéo dài hoặc làm mất ngủ, nên ưu tiên nghỉ ngơi và trao đổi với người có chuyên môn thay vì dựa vào lời đoán.'
    },
    {
      slug:'nam-mo-thay-sam-set', title:'Nằm mơ thấy sấm sét', cat:'thien-nhien', lean:'trung-tinh',
      keys:['mơ thấy sấm sét','mơ thấy chớp','mơ sét đánh','mơ sét đánh vào nhà','mơ trời giông bão'],
      intro:'Sấm sét xuất hiện đột ngột, sáng và mạnh nên thường tượng trưng cho một cú thức tỉnh, tin tức bất ngờ hoặc cảm xúc bị dồn nén. Cách luận phụ thuộc nhiều vào việc bạn thấy choáng sợ hay cảm thấy bầu trời trở nên sáng rõ.',
      meaning:['Dân gian xem tiếng sấm như lời báo một sự chuyển động lớn: chuyện im lặng lâu ngày có thể được nói ra, hoặc một quyết định cần được đưa ra rõ ràng. Sét ở xa nghiêng về cảnh báo sớm; sét đánh gần gợi cảm giác sự việc đã chạm đến giới hạn.','Ở lớp tự soi chiếu, giấc mơ có thể liên quan đến căng thẳng, xung đột hoặc một ý tưởng bất ngờ. Hãy ghi lại điều xảy ra ngay trước tiếng sét trong mơ, vì chi tiết đó thường chỉ ra vấn đề bạn đang muốn nhìn thẳng.'],
      variants:[{t:'Mơ thấy sét đánh gần mình',x:'Hình ảnh mạnh này thường phản chiếu cảm giác bị bất ngờ hoặc chịu áp lực. Hãy kiểm tra an toàn và thông tin thực tế trước khi phản ứng.'},{t:'Mơ thấy sét đánh vào nhà',x:'Ngôi nhà đại diện cho không gian riêng và gia đình. Giấc mơ có thể nhắc về một cuộc trao đổi cần bình tĩnh, không phải lời khẳng định tai họa.'},{t:'Mơ thấy bầu trời sáng sau sấm sét',x:'Sau giông trời sáng là hình ảnh tích cực: căng thẳng có thể được giải tỏa khi sự thật hoặc quyết định đã rõ hơn.'}],
       related:['nam-mo-thay-mua','nam-mo-thay-lua','nam-mo-thay-chay-nha'], note:null
    },
    {
      slug:'nam-mo-thay-cau-vong', title:'Nằm mơ thấy cầu vồng', cat:'thien-nhien', lean:'lanh',
      keys:['mơ thấy cầu vồng','mơ cầu vồng đôi','mơ cầu vồng sau mưa','mơ đi dưới cầu vồng'],
      intro:'Cầu vồng xuất hiện sau mưa và hội tụ nhiều màu sắc, vì vậy trong dân gian thường tượng trưng cho hy vọng, sự hòa giải và một giai đoạn nhẹ nhõm hơn sau khó khăn.',
      meaning:['Mơ thấy cầu vồng rõ nét thường được luận là tâm trạng đang mở ra, một mối quan hệ có cơ hội làm lành hoặc dự định cũ tìm được hướng tiếp cận mới. Cầu vồng ở xa gợi mục tiêu đáng hướng tới; cầu vồng gần nhắc trân trọng niềm vui đang có.','Giấc mơ cũng có thể xuất hiện khi bạn cần một hình ảnh cân bằng sau chuỗi ngày căng thẳng. Hãy ghi lại màu hoặc cảnh vật nổi bật, rồi liên hệ với điều khiến bạn thấy hy vọng trong đời sống hiện tại.'],
      variants:[{t:'Mơ thấy cầu vồng đôi',x:'Dân gian coi đây là biểu tượng của sự đồng hành và niềm vui nhân đôi. Ở góc tự soi chiếu, nó có thể gợi hai lựa chọn đều mang tiềm năng.'},{t:'Mơ thấy cầu vồng sau mưa',x:'Hình ảnh này nhấn mạnh quá trình hồi phục: khó khăn không bị phủ nhận, nhưng cảm giác nhẹ nhõm đang dần trở lại.'},{t:'Mơ thấy cầu vồng mờ dần',x:'Giấc mơ có thể nhắc một cơ hội hoặc cảm hứng cần được ghi lại và thực hiện bằng bước nhỏ, thay vì chỉ chờ cảm xúc.'}],
       related:['nam-mo-thay-mua','nam-mo-thay-mat-troi','nam-mo-thay-hoa'], note:null
    },
    {
      slug:'nam-mo-thay-tuyet', title:'Nằm mơ thấy tuyết', cat:'thien-nhien', lean:'trung-tinh',
      keys:['mơ thấy tuyết','mơ tuyết rơi','mơ đi trên tuyết','mơ bão tuyết','mơ tuyết tan'],
      intro:'Tuyết hiếm gặp trong đời sống phần lớn người Việt nên khi xuất hiện trong mơ thường mang cảm giác lạ, yên tĩnh hoặc lạnh giá. Dân gian đọc hình ảnh này như một khoảng tạm dừng để làm mới, nhưng cũng có thể phản ánh sự xa cách cảm xúc.',
      meaning:['Tuyết rơi nhẹ, cảnh vật sáng và yên bình thường được hiểu là nhu cầu nghỉ ngơi, làm sạch những rối ren cũ. Bão tuyết hoặc bị lạc giữa tuyết lại gợi cảm giác cô lập, thiếu thông tin hoặc chưa tìm được hướng đi.','Hãy nhớ nhiệt độ và cảm giác cơ thể trong mơ: ấm áp giữa tuyết khác hoàn toàn với lạnh cóng. Sự đối lập ấy giúp nhận ra bạn đang tận hưởng khoảng lặng hay đang cần kết nối và hỗ trợ nhiều hơn.'],
      variants:[{t:'Mơ thấy tuyết rơi nhẹ',x:'Hình ảnh này nghiêng về sự tĩnh tâm và khởi đầu sạch sẽ. Một khoảng nghỉ ngắn có thể giúp nhìn vấn đề rõ hơn.'},{t:'Mơ thấy bão tuyết',x:'Bão tuyết gợi sự quá tải và khó quan sát. Đừng quyết định vội khi thông tin còn mờ; hãy tìm một điểm tựa thực tế.'},{t:'Mơ thấy tuyết tan',x:'Tuyết tan tượng trưng cho cảm xúc được làm ấm và tình thế bắt đầu chuyển động sau thời gian trì trệ.'}],
       related:['nam-mo-thay-mua','nam-mo-thay-lac-duong','nam-mo-thay-nuoc'], note:null
    },
    {
      slug:'nam-mo-thay-nguoi-yeu', title:'Nằm mơ thấy người yêu', cat:'con-nguoi', lean:'trung-tinh',
      keys:['mơ thấy người yêu','mơ người yêu bỏ mình','mơ người yêu ngoại tình','mơ cãi nhau với người yêu','mơ người yêu cũ và mới'],
      intro:'Mơ thấy người yêu thường phản chiếu cách bạn đang cảm nhận sự gần gũi, an toàn và giao tiếp trong mối quan hệ. Nội dung giấc mơ không phải bằng chứng đối phương đang làm điều gì; cảm xúc của chính bạn mới là manh mối nên được xem xét trước.',
      meaning:['Một giấc mơ ấm áp có thể chỉ là ký ức và mong muốn được kết nối nhiều hơn. Giấc mơ xa cách, bỏ đi hoặc im lặng thường xuất hiện khi bạn lo mất kết nối, đang bận rộn hoặc có điều chưa nói rõ.','Thay vì dùng giấc mơ để nghi ngờ, hãy tự hỏi mình cần điều gì: được lắng nghe, có thời gian bên nhau, hay thống nhất một ranh giới. Nếu cần trao đổi, nên bắt đầu từ cảm xúc của bản thân chứ không buộc tội dựa trên giấc mơ.'],
      variants:[{t:'Mơ thấy người yêu bỏ mình',x:'Giấc mơ thường gắn với nỗi sợ mất kết nối hoặc thay đổi, không chứng minh chuyện chia tay sẽ xảy ra. Hãy nhìn vào chất lượng giao tiếp thực tế.'},{t:'Mơ thấy người yêu ngoại tình',x:'Nội dung này dễ gây bất an nhưng không phải bằng chứng phản bội. Nó có thể phản ánh thiếu an toàn, so sánh bản thân hoặc một ranh giới cần được nói rõ.'},{t:'Mơ thấy hai người vui vẻ bên nhau',x:'Hình ảnh tích cực có thể cho thấy cảm giác được đồng hành hoặc mong muốn dành thêm thời gian chất lượng cho nhau.'}],
       related:['nam-mo-thay-nguoi-yeu-cu','nam-mo-thay-hon-nhau','nam-mo-thay-dam-cuoi'], note:'Không nên kiểm tra, buộc tội hay ra quyết định về mối quan hệ chỉ dựa trên nội dung một giấc mơ.'
    },
    {
      slug:'nam-mo-thay-cai-nhau', title:'Nằm mơ thấy cãi nhau', cat:'con-nguoi', lean:'than-trong',
      keys:['mơ thấy cãi nhau','mơ cãi nhau với người thân','mơ cãi nhau với người yêu','mơ cãi nhau với đồng nghiệp'],
      intro:'Cãi nhau trong mơ thường là hình ảnh của cảm xúc bị kìm lại, một ranh giới chưa rõ hoặc nỗi lo bị hiểu sai. Dân gian coi đây là lời nhắc giữ lời ăn tiếng nói, còn góc tự soi chiếu tập trung vào điều bạn chưa thể diễn đạt khi thức.',
      meaning:['Nếu bạn là người nói lớn trong mơ, có thể đang có nhu cầu được nghe và công nhận. Nếu chỉ đứng im hoặc bỏ đi, giấc mơ có thể phản ánh xu hướng né xung đột. Người xuất hiện trong mơ không nhất thiết là nguyên nhân thật; họ đôi khi đại diện cho một vai trò hoặc cảm giác quen thuộc.','Hãy ghi lại một câu bạn nhớ nhất và điều mình muốn người kia hiểu. Nếu vấn đề có thật, chọn thời điểm bình tĩnh để trao đổi bằng sự việc cụ thể, tránh dùng giấc mơ làm bằng chứng hay khơi lại mâu thuẫn.'],
      variants:[{t:'Mơ cãi nhau với người thân',x:'Giấc mơ có thể gắn với kỳ vọng gia đình hoặc chuyện nhỏ bị để lâu. Một cuộc nói chuyện ngắn, đúng việc thường hữu ích hơn suy diễn.'},{t:'Mơ cãi nhau với người yêu',x:'Thường phản ánh nỗi lo không được hiểu hoặc thiếu thời gian kết nối. Hãy kiểm tra cảm xúc và nhu cầu thật trước khi nói chuyện.'},{t:'Mơ cãi nhau với đồng nghiệp',x:'Hình ảnh này có thể liên quan đến áp lực vai trò, trách nhiệm hoặc cách phối hợp. Làm rõ đầu việc và kỳ vọng là bước thực tế nhất.'}],
       related:['nam-mo-thay-danh-nhau','nam-mo-thay-khoc','nam-mo-thay-nguoi-yeu'], note:null
    },
    {
      slug:'nam-mo-thay-di-du-lich', title:'Nằm mơ thấy đi du lịch', cat:'hanh-dong', lean:'lanh',
      keys:['mơ thấy đi du lịch','mơ đi du lịch nước ngoài','mơ đi du lịch cùng gia đình','mơ lỡ chuyến đi','mơ đi biển du lịch'],
      intro:'Đi du lịch trong mơ thường gắn với nhu cầu đổi không khí, mở rộng trải nghiệm hoặc thoát khỏi một nhịp sống lặp lại. Điểm đến, người đồng hành và việc hành trình có thuận lợi hay không sẽ làm ý nghĩa thay đổi.',
      meaning:['Một chuyến đi vui vẻ được dân gian luận là tinh thần cởi mở và cơ hội học điều mới. Chuẩn bị mãi không đi được hoặc lỡ chuyến lại gợi cảm giác kế hoạch bị trì hoãn, có quá nhiều việc nhỏ cản bước.','Giấc mơ không nhất thiết báo một chuyến đi thật. Nó có thể là lời nhắc tạo thay đổi vừa sức: thử tuyến đường mới, dành một ngày nghỉ hoặc bắt đầu học điều mình tò mò.'],
      variants:[{t:'Mơ đi du lịch cùng gia đình',x:'Hình ảnh này nhấn mạnh nhu cầu chia sẻ thời gian và tạo kỷ niệm chung. Có thể bắt đầu từ một hoạt động nhỏ thay vì chờ chuyến đi lớn.'},{t:'Mơ đi du lịch nước ngoài',x:'Điểm đến xa lạ tượng trưng cho trải nghiệm và kỹ năng mới. Hãy xem điều gì trong cuộc sống đang thôi thúc bạn bước khỏi vùng quen thuộc.'},{t:'Mơ bị lỡ chuyến đi',x:'Thường phản ánh lo trễ kế hoạch hoặc chưa chuẩn bị đủ. Kiểm tra lại thời hạn và ưu tiên sẽ giúp giảm cảm giác này.'}],
       related:['nam-mo-thay-tre-gio','nam-mo-thay-bien','nam-mo-thay-xe'], note:null
    },
    {
      slug:'nam-mo-thay-chuyen-nha', title:'Nằm mơ thấy chuyển nhà', cat:'hanh-dong', lean:'trung-tinh',
      keys:['mơ thấy chuyển nhà','mơ dọn nhà mới','mơ chuyển về nhà cũ','mơ đóng gói đồ đạc'],
      intro:'Chuyển nhà là thay đổi cả không gian sống lẫn thói quen, nên trong mơ thường tượng trưng cho một giai đoạn chuyển tiếp. Giấc mơ có thể xuất hiện khi bạn muốn làm mới cuộc sống hoặc đang lo về sự xáo trộn sắp tới.',
      meaning:['Dọn đến nơi sáng sủa, rộng rãi được luận là tâm thế sẵn sàng đổi mới. Chuyển nhà vội, thất lạc đồ hoặc không tìm được chỗ ở lại phản ánh cảm giác thiếu chuẩn bị và sợ mất sự ổn định.','Hãy chú ý món đồ bạn cố mang theo hoặc bỏ lại trong mơ. Nó có thể đại diện cho thói quen, trách nhiệm hay mối quan hệ bạn đang cân nhắc giữ lại khi bước sang giai đoạn mới.'],
      variants:[{t:'Mơ dọn vào nhà mới',x:'Đây là hình ảnh của khởi đầu và sắp xếp lại ưu tiên. Một thay đổi nhỏ trong không gian thật cũng có thể tạo cảm giác mới mẻ.'},{t:'Mơ chuyển về nhà cũ',x:'Nhà cũ thường gợi ký ức hoặc cách ứng xử quen thuộc đang quay lại. Hãy xem điều gì đáng giữ và điều gì đã không còn phù hợp.'},{t:'Mơ làm mất đồ khi chuyển nhà',x:'Giấc mơ phản ánh nỗi lo bỏ sót hoặc mất kiểm soát. Một danh sách cụ thể sẽ hữu ích hơn việc cố ghi nhớ mọi thứ.'}],
       related:['nam-mo-thay-nha-moi','nam-mo-thay-lac-duong','nam-mo-thay-chia-khoa'], note:null
    },
    {
      slug:'nam-mo-thay-quan-ao', title:'Nằm mơ thấy quần áo', cat:'do-vat', lean:'trung-tinh',
      keys:['mơ thấy quần áo','mơ mặc quần áo mới','mơ quần áo rách','mơ thay quần áo','mơ mua quần áo'],
      intro:'Quần áo là lớp hình ảnh ta đưa ra trước người khác, nên giấc mơ về trang phục thường liên quan đến vai trò, sự tự tin và cách bạn muốn được nhìn nhận trong một hoàn cảnh cụ thể.',
      meaning:['Mặc bộ đồ vừa vặn, thoải mái có thể phản ánh cảm giác phù hợp với vai trò hiện tại. Quần áo chật, rách, sai hoàn cảnh hoặc không tìm được đồ để mặc thường gợi lo lắng về đánh giá xã hội, sự chuẩn bị hoặc cảm giác không được là chính mình.','Màu sắc và người đang nhìn bạn trong mơ là hai chi tiết đáng ghi lại. Hãy tự hỏi bạn đang cố đáp ứng kỳ vọng của ai, và có điều gì cần điều chỉnh để cảm thấy tự nhiên hơn.'],
      variants:[{t:'Mơ mặc quần áo mới',x:'Dân gian xem đây là dấu hiệu làm mới hình ảnh và đón vai trò mới. Hãy chuẩn bị kỹ thay vì chỉ chú ý vẻ bề ngoài.'},{t:'Mơ thấy quần áo rách',x:'Hình ảnh này có thể phản ánh sự dễ tổn thương hoặc lo bị đánh giá. Đó không phải lời khẳng định chuyện xấu sẽ xảy ra.'},{t:'Mơ thay quần áo liên tục',x:'Việc thử nhiều bộ đồ gợi bạn đang cân nhắc nhiều vai trò hoặc chưa tìm được cách thể hiện phù hợp.'}],
       related:['nam-mo-thay-khoa-than','nam-mo-thay-soi-guong','nam-mo-thay-di-thi'], note:null
    }
  ];
  var known = Object.create(null);
  window.TM_DREAMS.forEach(function(d){ known[d.slug] = true; });
  more.forEach(function(d){ if (!known[d.slug]) window.TM_DREAMS.push(d); });
})();
