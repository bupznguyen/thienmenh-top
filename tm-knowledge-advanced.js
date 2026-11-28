(function(){
 'use strict';
 var classic=['Tử Vi Đẩu Số Toàn Thư — văn bản cổ, đọc với bối cảnh lịch sử','https://zh.wikisource.org/wiki/紫微斗數全書/全覽'];
 var rules=['iztro — quy ước tính toán và khác biệt trường phái','https://www.iztro.com/en_US/posts/config-n-plugin'];
 var stars=['iztro — hệ thống 14 chính tinh','https://www.iztro.com/en_US/learn/major-star'];
 var periods=['iztro — các tầng vận hạn','https://www.iztro.com/en_US/learn/horoscope'];
 var waite=['A. E. Waite — The Pictorial Key to the Tarot, phần III (văn bản lịch sử)','https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot/Part_3'];
 var museum=['Victoria and Albert Museum — lịch sử Tarot','https://www.vam.ac.uk/articles/tarot-cards'];
 var entries=[
 {id:'an-sao-quy-uoc',category:'Tử Vi',icon:'✦',title:'Trước khi an sao: đúng dữ liệu, rõ quy ước',dek:'Một ngày sinh chưa đủ để có lá số chính xác theo một hệ quy tắc. Cần biết mình đang dùng lịch nào và xử lý các ranh giới ra sao.',sections:[
 ['Một bản ghi sinh cần những gì?',[
 'Hãy giữ cả ngày dương lịch ban đầu, giờ sinh ghi nhận được và nơi sinh. Đừng chỉ chép lại ngày âm từ trí nhớ rồi bỏ mất dữ liệu gốc. Với trường hợp sinh ở nước ngoài, giờ địa phương và múi giờ phải được làm rõ trước khi chuyển lịch; không mặc định mọi người đều sinh ở Việt Nam.',
 'Ví dụ tự học: giấy tờ ghi 23 giờ 30 phút ngày 10, nhưng gia đình nhớ là “đêm ngày 10”. Hai thông tin này chưa giải quyết được cách tính ngày cho giờ Tý muộn. Thay vì chọn đáp án nghe hợp tính cách nhất, hãy ghi lại sự không chắc chắn và so sánh hai cấu hình có nhãn rõ ràng.'
 ]],
 ['Những lựa chọn phải công khai',[
 'Tài liệu cấu hình iztro cho thấy các lựa chọn khác nhau về ranh giới năm theo đầu năm âm lịch hay Lập Xuân, ngày của giờ Tý muộn, mốc tuổi, thuật toán an sao và bảng Tứ Hóa. Vì vậy hai chương trình cho kết quả khác nhau chưa đủ để kết luận bên nào sai: trước hết phải so cùng đầu vào và cùng quy ước.',
 'Tháng nhuận cũng phải được ghi nhận riêng, không bỏ chữ “nhuận” rồi coi như tháng thường. Lịch âm Việt Nam không nên bị thay bằng một bộ chuyển lịch khác mà chưa đối chiếu. Một công cụ đáng tin cần nêu phạm vi ngày hỗ trợ và cách xử lý trường hợp biên, chứ không chỉ hiện bảng sao đẹp.'
 ]],
 ['Thử an Mệnh và Thân bằng tay',[
 'Theo quy tắc trong tài liệu an sao iztro: từ Dần là tháng Giêng, đếm thuận đến tháng sinh; tại đó lấy giờ Tý làm mốc, đếm nghịch đến giờ sinh để an Mệnh, đếm thuận để an Thân.',
 'Ví dụ tự tính, tháng 3 thường và giờ Mão: đếm Dần → Mão → Thìn; từ Thìn lùi ba bước được Sửu (Mệnh), tiến ba bước được Mùi (Thân). Đây chỉ là bài tập hai vị trí, không phải một lá số đã an đủ sao.'
 ]],
 ['Từ dữ kiện đến lời luận',[
 'Nên kiểm tra thành từng lớp: dữ liệu sinh; chuyển lịch; vị trí Mệnh và Thân; Cục; chính tinh và phụ tinh; các tầng thời gian. Mỗi lớp cần lưu được kết quả trung gian để truy nguyên lỗi. Phần luận giải chỉ bắt đầu sau khi vị trí sao đã được kiểm chứng.',
 'Nếu thiếu giờ sinh, hãy nói “chưa đủ dữ liệu để xác nhận các cung và sao phụ thuộc giờ”, thay vì âm thầm lấy giờ Tý làm kết quả thật. Thiên Mệnh hiện có khung cung tham khảo; bài này là kiến thức về quy trình, không có nghĩa site đã hoàn thành bộ máy an sao đầy đủ.'
 ]]],takeaway:'Một lá số có thể tái lập phải cho biết đầu vào, quy ước và phiên bản tính. Hợp cảm giác không phải phép kiểm thử thuật toán.',sources:[rules,['iztro — khẩu quyết an sao, mục an Mệnh/Thân','https://www.iztro.com/en_US/learn/setup'],classic]},
 {id:'tam-phuong-tu-chinh',category:'Tử Vi',icon:'◇',title:'Đọc một cung trong mạng lưới Tam phương Tứ chính',dek:'Tập nhìn quan hệ giữa các cung thay vì lấy một tên sao làm phán quyết cho cả cuộc đời.',sections:[
 ['Đừng đọc một ô như một câu trả lời độc lập',[
 'Trong ngôn ngữ Tử Vi, Tam phương Tứ chính xét cung đang đọc cùng hai cung tam hợp và cung đối diện. Trên vòng 12 vị trí, có thể đánh dấu cung gốc, các vị trí cách 4 và 8 bước, rồi vị trí cách 6 bước. Đây là cách nhận biết quan hệ hình học, chưa phải phép cộng điểm tốt xấu.',
 'Khi tra bảng, hãy đọc đúng tên cung tại các vị trí ấy. Đừng nhầm “cung số 4” với “cách cung đang xét 4 bước”, hoặc xoay màn hình rồi coi chiều trái phải của hình vẽ là quy tắc an cung.'
 ]],
 ['Một bài tập đọc chủ đề công việc',[
 'Bài tập do Thiên Mệnh đề xuất: trước khi tra sao, viết ba dữ kiện thực tế về công việc — vai trò hiện tại, điều muốn thay đổi và ràng buộc đang có. Sau đó ghi nhận những cung mà phương pháp đang dùng yêu cầu xét liên hệ. Hãy tách hai cột “trên bàn số có gì” và “tôi liên tưởng điều gì”.',
 'Chẳng hạn, suy nghĩ về nghề nghiệp có thể làm bạn nhận ra mình muốn tăng thu nhập nhưng không muốn đổi nơi sống. Điều có ích là nhận diện mâu thuẫn mục tiêu ấy. Không được biến một tổ hợp sao thành kết luận rằng chắc chắn phải chuyển việc hoặc ra nước ngoài.'
 ]],
 ['Hội chiếu không xóa khác biệt',[
 'Sao ở cung đang xét, ở cung đối diện hay ở cung liên hệ không phải cùng một vị trí. Khi ghi chú nên dùng từ chính xác: tọa thủ ở đâu, liên hệ đến đâu và theo quy ước nào. Nếu chỉ chép một danh sách sao dài mà không giữ vị trí, người đọc sau sẽ không kiểm tra lại được.',
 'Kết thúc bằng một câu có giới hạn: “Theo cách đọc đang học, tổ hợp này gợi chủ đề cần cân nhắc; quyết định thực tế còn phụ thuộc kỹ năng, điều kiện sống và lựa chọn.” Tránh lấy lá số để đánh giá phẩm chất đồng nghiệp hay định đoạt quan hệ của người khác.'
 ]]],takeaway:'Đọc liên hệ giữa các cung giúp tránh luận một sao một nghĩa; nó không biến biểu tượng thành bằng chứng về sự kiện tương lai.',sources:[classic,periods]},
 {id:'hoc-14-chinh-tinh',category:'Tử Vi',icon:'✧',title:'Học 14 chính tinh mà không biến thành 14 nhãn tính cách',dek:'Một phương pháp lập sổ học sao: tên gọi, vị trí, tổ hợp và giới hạn diễn giải.',sections:[
 ['Trước hết, nhận diện đúng hệ tên',[
 'Mười bốn chính tinh thường được gọi bằng các tên: Tử Vi, Thiên Cơ, Thái Dương, Vũ Khúc, Thiên Đồng, Liêm Trinh, Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát và Phá Quân. Đây là danh mục trong hệ thống Tử Vi; không đồng nhất với 14 thiên thể quan sát trên bầu trời.',
 'Đừng trộn danh mục này với Cửu Diệu dân gian hay cung hoàng đạo phương Tây. Cùng gặp chữ “Thái Dương” hoặc “Thái Âm” không có nghĩa mọi bảng đang nói về cùng một phép tính.'
 ]],
 ['Làm một trang sổ cho mỗi sao',[
 'Thiên Mệnh đề xuất bốn ô ghi chép: tên sao và tên tương ứng trong nguồn; vị trí trên bàn số đang học; các sao đi cùng hoặc liên hệ; câu hỏi đời sống do chính bạn đặt ra. Thêm một dòng “điều chưa biết” để tránh lấp khoảng trống bằng suy đoán.',
 'Ví dụ, khi đọc một đoạn văn nhấn mạnh trách nhiệm, đừng viết ngay “người này sinh ra làm lãnh đạo”. Hãy chuyển thành câu hỏi mở: “Tôi đang chịu trách nhiệm nào, có quyền quyết định tương xứng không, và có đang ôm việc quá mức?” Đây là bài tập tự quan sát của Thiên Mệnh, không phải bản dịch nghĩa cố định của một sao.'
 ]],
 ['Vô chính diệu, miếu vượng và tổ hợp',[
 'Một cung không có chính tinh không phải là một lĩnh vực “không có gì”, cũng không tự động là xấu. Các cách đọc còn xét sao khác và những cung liên hệ. Hai chính tinh cùng cung cũng không nên bị ghép bằng cách nối nguyên hai đoạn mô tả tính cách.',
 'Miếu, vượng, đắc, hãm là thuật ngữ đánh giá trong truyền thống, không phải điểm đo khoa học. Khi đối chiếu nguồn, ghi rõ bảng đang dùng; không dùng một chữ “hãm” để khiến người đọc lo sợ về bệnh tật, hôn nhân hay tuổi thọ. Nếu lời luận không chỉ ra dữ kiện và cách suy ra, hãy coi đó là ý kiến cần kiểm tra.'
 ]]],takeaway:'Học tên sao là bước đầu. Đọc có trách nhiệm đòi hỏi giữ ngữ cảnh và thừa nhận điều chưa xác định.',sources:[stars,classic]},
 {id:'tu-hoa-doc-sau',category:'Tử Vi',icon:'❖',title:'Tứ Hóa: phân biệt lớp gốc và lớp thời gian',dek:'Lộc, Quyền, Khoa, Kỵ không nên bị rút gọn thành bốn con dấu “tốt” hoặc “xấu”.',sections:[
 ['Bốn tên gọi, không phải bốn vật phẩm',[
 'Tứ Hóa thường được nhắc đến với bốn tên Hóa Lộc, Hóa Quyền, Hóa Khoa và Hóa Kỵ. Khi xem một bàn số, câu hỏi đầu tiên nên là: hóa nào gắn với sao nào, nằm ở cung nào và được xác định từ tầng nào? Chỉ thấy chữ Lộc chưa đủ để kết luận sắp có tiền.',
 'Để học dễ hơn, bạn có thể tự đặt câu hỏi về nguồn lực, trách nhiệm, sự ghi nhận và điều đang vướng mắc. Đây là khung câu hỏi thực hành do Thiên Mệnh xây dựng, không thay bảng an Tứ Hóa và cũng không phải bốn nghĩa duy nhất được mọi trường phái chấp nhận.'
 ]],
 ['Đừng trộn màu của nhiều tầng',[
 'Tài liệu chuyên môn phân biệt Tứ Hóa bản mệnh với các lớp Tứ Hóa theo thời gian. Nếu giao diện dùng cùng một ký hiệu mà không ghi chú nguồn, người đọc rất dễ tưởng một dấu của năm đang xét là đặc điểm gốc suốt đời.',
 'Cách ghi sổ nên là một hàng cho mỗi dấu: tầng gốc hay tầng vận; căn cứ tính; sao liên quan; cung nhận dấu. Khi hai phần mềm khác nhau, hãy đối chiếu bảng theo Thiên Can và cấu hình trước khi đối chiếu lời luận.'
 ]],
 ['Một ví dụ luyện cách đặt câu hỏi',[
 'Giả sử một bài luận khiến bạn chú ý đến “trách nhiệm trong công việc”. Hãy hỏi: trách nhiệm đó có văn bản rõ không, mình có đủ thời gian không, người phối hợp là ai? Nếu lại có chủ đề “vướng mắc”, hãy kiểm tra khâu bàn giao, thay vì mặc định sắp bị đồng nghiệp hại.',
 'Kết quả thực hành tốt là danh sách việc có thể xác minh: làm rõ phạm vi, lưu thỏa thuận, xin phản hồi. Không nên dùng Tứ Hóa để cáo buộc một người gian dối, chẩn đoán bệnh hay khuyên đầu tư. Các quyết định ấy cần dữ kiện và tư vấn phù hợp, không dựa vào biểu tượng.'
 ]]],takeaway:'Luôn ghi tầng và nguồn của một dấu Hóa. Tách dữ kiện trên bàn số khỏi lời diễn giải của người đọc.',sources:[['iztro — Tứ Hóa','https://www.iztro.com/en_US/learn/mutagen'],rules]},
 {id:'van-han-khong-danh-dong',category:'Tử Vi',icon:'◷',title:'Đại hạn, Tiểu hạn, Lưu niên: ba lớp không thể đánh đồng',dek:'Hiểu tên của từng lớp trước khi hỏi “năm nay tốt hay xấu”; phân biệt vận Tử Vi với Cửu Diệu và các phép tính tuổi dân gian.',sections:[
 ['Mỗi lớp trả lời một câu hỏi khác',[
 'Trong hệ thống được tài liệu iztro trình bày, Đại hạn bao quát một chặng mười năm; Tiểu hạn đi theo tuổi mụ; Lưu niên là lớp của năm đang xét. Vị trí khởi đầu và cách tiến không đồng nhất. Vì vậy không thể lấy một phép tính tuổi rồi đổi nhãn thành cả ba loại vận.',
 'Theo quy tắc được nguồn này sử dụng, Đại hạn bắt đầu tại Mệnh, tuổi khởi theo Cục; chiều thuận hay nghịch tùy âm dương năm sinh và giới tính trong quy ước truyền thống. Đó là thông số của phương pháp, không phải nhận xét về bản sắc hay giá trị của một người.'
 ]],
 ['Tách khỏi sao hạn dân gian',[
 'Cửu Diệu, Tam Tai, Kim Lâu và Hoang Ốc là những hệ quy ước dân gian khác, không thay thế việc an các tầng vận Tử Vi. Một trang có hiển thị “sao chiếu mệnh” theo tuổi vẫn có thể chưa tính được Lưu niên của lá số.',
 'Trên Thiên Mệnh hiện tại, phần giai đoạn cuộc đời là gợi ý tổng quát, không phải Đại hạn được an từ sao. Các mục sao hạn dân gian cũng không phải dự báo Lưu niên. Muốn nâng cấp thành vận Tử Vi cá nhân cần hoàn thiện, kiểm thử và công bố bộ quy tắc trước.'
 ]],
 ['Đọc năm để chuẩn bị, không để chờ phán quyết',[
 'Bài tập của Thiên Mệnh: chọn một chủ đề bạn thật sự đang xử lý trong năm, viết hai khả năng trái chiều và dấu hiệu thực tế giúp phân biệt chúng. Nếu lo đổi việc, hai khả năng có thể là chuyển vai trò trong công ty hoặc đi tìm nơi mới; dấu hiệu cần kiểm tra là ngân sách, kỹ năng và đề nghị cụ thể.',
 'Ghi câu đọc trước khi sự kiện xảy ra, rồi đọc lại cả phần đúng lẫn phần sai. Đừng chỉ giữ những câu khớp. Không lấy một biểu tượng bất lợi làm lý do bỏ khám bệnh, trì hoãn việc cần thiết hoặc mua vật phẩm “giải hạn”. Kiến thức truyền thống nên được trình bày như văn hóa, không thành cam kết dự báo.'
 ]]],takeaway:'Một dòng luận theo năm chỉ đáng kiểm tra khi biết nó được tính từ lớp nào; độ chi tiết của câu chữ không chứng minh độ chính xác.',sources:[periods,classic]},
 {id:'tarot-doc-hinh-anh',category:'Tarot',icon:'✶',title:'Đọc Tarot sâu hơn từ hình ảnh, vị trí và câu hỏi',dek:'Bớt học thuộc từ khóa, thêm cách giải thích có căn cứ và biết dừng ở điều lá bài không thể xác nhận.',sections:[
 ['Đặt đúng bộ bài vào đúng bối cảnh',[
 'Tư liệu của bảo tàng V&A đặt nguồn gốc Tarot trong văn hóa chơi bài châu Âu, trước các ứng dụng bói toán về sau. Điều này giúp tránh câu chuyện rằng mọi hình ảnh Tarot đều là thông điệp cổ xưa có một cách hiểu bất biến.',
 'Khi học theo Rider–Waite–Smith, hãy ghi tên hệ hình ảnh đang dùng. Một bộ bài khác có thể đổi cảnh, biểu tượng và cách đánh số. Đừng gán mô tả một cảnh trong RWS cho một bộ bài không có cảnh ấy.'
 ]],
 ['Ba cột: thấy gì, hiểu gì, kiểm tra gì?',[
 'Bài tập Thiên Mệnh: cột đầu chỉ ghi điều nhìn thấy, chưa phán đoán; cột thứ hai ghi liên tưởng; cột thứ ba ghi dữ kiện còn thiếu. Ví dụ với Eight of Pentacles, có thể quan sát một người đang làm việc với nhiều đồng xu. Từ đó bạn liên tưởng đến luyện tập, rồi hỏi mình đang luyện kỹ năng gì và đo tiến bộ bằng cách nào.',
 'Nếu ở vị trí “nguồn lực”, liên tưởng ấy có thể trở thành lời nhắc tận dụng kinh nghiệm đã có. Nếu ở “điểm cần xem lại”, câu hỏi có thể là mình đang chăm chỉ đúng chỗ hay lặp việc không còn ích lợi. Cùng lá bài, câu hỏi thay đổi vì vị trí thay đổi; không cần bịa thêm một sự kiện sắp xảy ra.'
 ]],
 ['Từ trải bài sang một hành động nhỏ',[
 'Thử câu hỏi “Tôi cần cân nhắc gì trước cuộc trao đổi về khối lượng công việc?” thay cho “Sếp có ghét tôi không?”. Câu đầu hướng vào điều bạn có thể chuẩn bị; câu sau đòi đoán ý nghĩ người khác mà lá bài không xác minh được.',
 'Một kết luận vừa đủ gồm: điều khiến bạn chú ý, điều chưa biết và một bước có thể làm trong tuần. Chẳng hạn liệt kê ba đầu việc đang quá tải rồi xin thống nhất mức ưu tiên. Đây là thực hành tự phản tư, không phải cách đọc suy nghĩ, chẩn đoán tâm lý hay bằng chứng để quyết định thay người khác.'
 ]]],takeaway:'Hình ảnh là điểm khởi đầu cho suy ngẫm. Hãy để thực tế kiểm tra câu chuyện, thay vì ép thực tế khớp lá bài.',sources:[museum,waite]},
 {id:'tarot-la-nguoc-va-nhan-vat',category:'Tarot',icon:'↻',title:'Lá ngược và lá nhân vật: thêm chiều sâu, bớt dán nhãn',dek:'Chọn phương pháp trước khi rút; không đổi luật chỉ để nhận câu trả lời mình thích.',sections:[
 ['Lá ngược không bắt buộc là điều xấu',[
 'Sách của Waite có nghĩa xuôi và ngược, nhưng không nên coi mọi từ ngữ đầu thế kỷ XX là lời khuyên phù hợp cho hôm nay. Một số cách diễn đạt lịch sử mang định kiến; Thiên Mệnh không dùng chúng để đánh giá giới tính, ngoại hình hay phẩm giá.',
 'Bạn có thể thực hành có hoặc không có lá ngược, miễn nói trước cách dùng. Với cách đọc tự phản tư, Thiên Mệnh đề xuất xem lá ngược như lời mời hỏi lại cách biểu hiện của chủ đề, không như một điềm dữ bắt buộc.'
 ]],
 ['Ba giả thuyết, chọn bằng bối cảnh',[
 'Khung luyện tập riêng của Thiên Mệnh gồm: bị chặn, quá mức, hoặc hướng vào bên trong. Không cần dùng cả ba cùng lúc. Ví dụ, nếu một chủ đề gợi “nghỉ ngơi”, bạn có thể đang thiếu điều kiện để nghỉ, dùng sự tránh né thay cho phục hồi, hoặc cần khoảng yên tĩnh riêng. Hãy hỏi dữ kiện nào ủng hộ từng khả năng.',
 'Nếu không có dữ kiện để phân biệt, hãy ghi “chưa rõ”, không phán mạnh hơn. Trải bài không xác định bạn mắc bệnh gì; mệt kéo dài hay khó chịu cần được đánh giá bằng cách phù hợp, không giải quyết bằng một lá bài.'
 ]],
 ['Page, Knight, Queen, King như những vai trò',[
 'Bài tập hiện đại của Thiên Mệnh là thử đọc lá nhân vật như một cách hành động: người mới học, người đi thử, người chăm sóc chất lượng, người chịu trách nhiệm định hướng. Đây là lăng kính thực hành, không phải nghĩa duy nhất hay bản dịch nguyên văn của Waite.',
 'Một người có thể đóng nhiều vai trong cùng ngày. Vì thế Queen không bắt buộc chỉ một phụ nữ, King không xác nhận một người đàn ông lớn tuổi, và Knight không chứng minh có ai sắp nhắn tin. Hãy hỏi “tình huống này cần cách hành động nào?” trước khi hỏi lá bài đang chỉ đích danh ai.'
 ]]],takeaway:'Nhất quán về phương pháp quan trọng hơn cố tìm một nghĩa vừa ý. Không biết là một câu trả lời hợp lệ.',sources:[waite]},
 {id:'tarot-celtic-doc-lien-ket',category:'Tarot',icon:'✥',title:'Trải 10 lá: đọc mối liên hệ thay vì 10 đoạn rời',dek:'Hướng dẫn cho biến thể Celtic Cross của Thiên Mệnh, kèm bài tập về việc đổi nghề và cách kiểm tra suy luận.',sections:[
 ['Ghi sơ đồ trước khi bắt đầu',[
 'Celtic Cross có nhiều biến thể. Waite mô tả một sơ đồ trong phần III của The Pictorial Key to the Tarot; thứ tự một số vị trí khác sơ đồ Thiên Mệnh. Không nên lấy số thứ tự từ sách khác rồi ghép vào trải bài trên site.',
 'Thiên Mệnh dùng thứ tự: 1 Hiện tại; 2 Thử thách; 3 Nền tảng; 4 Quá khứ gần; 5 Mục tiêu; 6 Tương lai gần; 7 Bản thân; 8 Môi trường; 9 Hy vọng & Lo ngại; 10 Kết quả. Trên site, “tương lai” và “kết quả” chỉ là hướng suy ngẫm nếu giữ cách tiếp cận hiện tại, không phải sự kiện chắc chắn.'
 ]],
 ['Đọc theo cặp, rồi mới nối thành câu chuyện',[
 'Bài tập Thiên Mệnh: đọc 1–2 để tách tình hình khỏi trở ngại; 3–4 để xem thói quen nền khác điều vừa xảy ra thế nào; 5–7 để so điều muốn đạt với cách mình đang tham gia; 8–9 để tách tác động bên ngoài khỏi nỗi lo của bản thân. Cuối cùng dùng 6–10 đặt câu hỏi về hướng đi có thể thử.',
 'Chẳng hạn, mong muốn nghỉ việc ở vị trí mục tiêu không đồng nghĩa môi trường chắc chắn độc hại. Ngược lại, lo sợ ở vị trí 9 không phải bằng chứng về kế hoạch của đồng nghiệp. Mỗi suy luận cần trả lời được: nó đến từ vị trí nào, từ hình ảnh nào, và dữ kiện thực tế nào còn thiếu?' 
 ]],
 ['Bài tập đổi nghề mà không giao quyết định cho bài',[
 'Hãy đặt câu hỏi “Tôi cần chuẩn bị gì trước khi cân nhắc chuyển nghề trong ba tháng tới?”. Nếu liên tưởng chung xoay quanh học kỹ năng và thiếu thông tin, kết luận hữu ích là thử một khóa ngắn, trò chuyện với người trong nghề và tính chi phí học. Không kết luận “ba tháng nữa chắc có việc mới”.',
 'Ghi lại một phương án khác cũng phù hợp với trải bài, ví dụ đổi dự án thay vì nghỉ hẳn. Khi có hai cách giải thích hợp lý, hãy tìm thông tin ngoài đời để quyết định. Nếu trải bài khiến bạn càng hoang mang, có thể dừng, không cần rút thêm cho đến khi ra lá dễ chịu.'
 ]]],takeaway:'Trải nhiều lá chỉ giúp đặt nhiều góc nhìn hơn; không tự động khiến dự báo chính xác hơn. Hành động và bằng chứng vẫn thuộc về đời thực.',sources:[waite]}
 ];
 entries.forEach(function(a){a.level='Chuyên đề';});
 window.TM_KNOWLEDGE_ARTICLES=(window.TM_KNOWLEDGE_ARTICLES||[]).concat(entries);
})();
