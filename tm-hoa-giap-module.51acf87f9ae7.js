/* Structured 60 Hoa Giáp: traditional identifiers + separately authored reflection.
   This is not a natal-star/transit calculation engine. */
(function(global){
 'use strict';
 var STEM=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
 var BRANCH=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
 var IDS=['ty','suu','dan','mao','thin','ti','ngo','mui','than','dau','tuat','hoi'];
 var ANIMALS=['Chuột','Trâu','Hổ','Mèo','Rồng','Rắn','Ngựa','Dê','Khỉ','Gà','Chó','Heo'];
 var STEM_EL=['Mộc','Mộc','Hỏa','Hỏa','Thổ','Thổ','Kim','Kim','Thủy','Thủy'];
 var BRANCH_EL=['Thủy','Thổ','Mộc','Mộc','Thổ','Hỏa','Hỏa','Thổ','Kim','Kim','Thổ','Thủy'];
 var NAMES=['Hải Trung Kim','Lư Trung Hỏa','Đại Lâm Mộc','Lộ Bàng Thổ','Kiếm Phong Kim','Sơn Đầu Hỏa','Giản Hạ Thủy','Thành Đầu Thổ','Bạch Lạp Kim','Dương Liễu Mộc','Tuyền Trung Thủy','Ốc Thượng Thổ','Tích Lịch Hỏa','Tùng Bách Mộc','Trường Lưu Thủy','Sa Trung Kim','Sơn Hạ Hỏa','Bình Địa Mộc','Bích Thượng Thổ','Kim Bạch Kim','Phú Đăng Hỏa','Thiên Hà Thủy','Đại Trạch Thổ','Thoa Xuyến Kim','Tang Đố Mộc','Đại Khê Thủy','Sa Trung Thổ','Thiên Thượng Hỏa','Thạch Lựu Mộc','Đại Hải Thủy'];
 var ELEMENTS=['Kim','Hỏa','Mộc','Thổ','Kim','Hỏa','Thủy','Thổ','Kim','Mộc','Thủy','Thổ','Hỏa','Mộc','Thủy','Kim','Hỏa','Mộc','Thổ','Kim','Hỏa','Thủy','Thổ','Kim','Mộc','Thủy','Thổ','Hỏa','Mộc','Thủy'];
 // Each symbol has a distinct metaphor and practical reflection; not a prediction.
 var SYMBOLS=[
 ['kim loại trong biển','Giá trị có thể tồn tại trước khi được nhìn thấy. Hình tượng này gợi việc bồi đắp năng lực bên trong thay vì vội tìm sự công nhận.','Cho người khác thấy tiến độ bằng những kết quả nhỏ, đừng chỉ chờ một lần tỏa sáng.'],
 ['lửa trong lò','Sức nóng có ích khi được giữ trong một cấu trúc phù hợp. Đây là hình ảnh của việc rèn kỹ năng bằng thực hành có hướng dẫn.','Chọn nhịp làm việc có giới hạn để nhiệt huyết không biến thành kiệt sức.'],
 ['cây trong rừng lớn','Sự phát triển của một cây gắn với cả hệ sinh thái. Hình tượng gợi xây quan hệ cộng tác và nền tảng lâu dài.','Phân biệt trách nhiệm của mình với việc gánh thay cả tập thể.'],
 ['đất ven đường','Giá trị nằm ở việc tạo nền cho những bước đi khác nhau. Hình tượng gợi sự ổn định, phục vụ và những công việc cần tính liên tục.','Giữ ranh giới rõ ràng để sự sẵn lòng hỗ trợ không trở thành bị sử dụng quá mức.'],
 ['kim loại ở lưỡi kiếm','Sự sắc bén cần đi cùng mục đích và khả năng tự chủ. Hình tượng gợi tư duy phân định, kỹ năng chuyên sâu và sự quyết đoán có trách nhiệm.','Kiểm tra cách diễn đạt trước khi biến một nhận xét đúng thành lời nói gây tổn thương.'],
 ['lửa trên núi','Ánh lửa có thể nhìn thấy từ xa, gợi cảm hứng và tầm nhìn. Nó mời ta cân bằng khát vọng với điều kiện thực tế để duy trì nỗ lực.','Chia mục tiêu lớn thành việc nhỏ thay vì chỉ giữ một hình ảnh thành công ở phía trước.'],
 ['nước ở khe thấp','Dòng chảy nhỏ có thể nuôi dưỡng đều đặn mà ít gây chú ý. Hình tượng gợi chiều sâu, sự lắng nghe và tiến bộ âm thầm.','Nói rõ nhu cầu của mình thay vì mong người khác tự nhận ra.'],
 ['đất ở thành lũy','Cấu trúc bảo vệ có ích khi vẫn có cổng để trao đổi. Hình tượng gợi nguyên tắc, an toàn và việc xây những giới hạn lành mạnh.','Thử điều chỉnh một quy tắc khi hoàn cảnh đổi khác, thay vì giữ nó chỉ vì đã quen.'],
 ['kim loại trong quá trình tinh luyện','Sự hoàn thiện cần thời gian để loại phần chưa phù hợp. Hình tượng gợi khả năng học, thử nghiệm và sửa sản phẩm qua phản hồi.','Xác định thế nào là đủ tốt để tránh sửa mãi mà không đưa việc vào thực tế.'],
 ['cây dương liễu','Mềm dẻo không đồng nghĩa với thiếu gốc rễ. Hình tượng gợi sự tinh tế và thích nghi khi biết giữ những giá trị cốt lõi.','Tập nói không một cách rõ ràng khi sự thuận theo làm bạn mất phương hướng.'],
 ['nước trong nguồn suối','Nguồn trong cần được bảo vệ để tiếp tục chảy. Hình tượng gợi việc làm mới kiến thức và giữ những thói quen nuôi dưỡng chất lượng công việc.','Giải quyết điều đang làm đục dòng chảy: một lịch làm việc quá kín hoặc một cam kết thiếu rõ ràng.'],
 ['đất trên mái nhà','Một mái che chỉ bền khi từng phần khớp nhau. Hình tượng gợi trách nhiệm chăm sóc và sự cẩn thận với các chi tiết liên quan đến nhiều người.','Thống nhất phần việc thay vì tự cho rằng mình phải lo mọi thứ.'],
 ['lửa sấm sét','Một thay đổi đột ngột có thể đánh thức điều đang trì trệ. Hình tượng gợi sức bật và việc dùng khoảnh khắc quyết tâm để mở đầu hành động.','Dừng một nhịp trước quyết định lớn để phân biệt sự sáng rõ với cảm xúc nhất thời.'],
 ['cây tùng bách','Sức bền được thể hiện qua nhiều mùa chứ không chỉ lúc thuận lợi. Hình tượng gợi sự nhất quán và chuẩn mực nghề nghiệp.','Cho phép đổi cách làm khi mục tiêu vẫn giữ nguyên; bền bỉ không cần đồng nghĩa với cứng nhắc.'],
 ['nước chảy dài','Một dòng sông cần nhịp chảy và đường đi. Hình tượng gợi quá trình tích lũy, chuyển giao và kết nối nhiều chặng của một công việc.','Xác định điểm dừng từng chặng để không phân tán theo mọi cơ hội mới.'],
 ['kim loại trong cát','Giá trị cần được nhận diện và sàng lọc. Hình tượng gợi khả năng tìm điểm mạnh giữa những việc tưởng nhỏ hoặc rời rạc.','Dựa vào tiêu chí đánh giá cụ thể, đừng xem mọi cơ hội đều có cùng giá trị.'],
 ['lửa dưới núi','Nguồn ấm gần gũi gợi việc giữ nhiệt cho sinh hoạt và những công việc thiết thực. Tính hữu ích nằm ở khả năng duy trì một nhịp đều.','Để người khác cùng góp sức thay vì một mình giữ lửa cho cả nhóm.'],
 ['cây trên đất bằng','Không gian thoáng tạo cơ hội bén rễ và lan rộng. Hình tượng gợi sự gần gũi, khả năng cộng tác và xây nền từ những điều bình thường.','Lựa chọn một hướng ưu tiên trước khi mở rộng sang quá nhiều việc.'],
 ['đất trên vách','Một bức vách tạo ranh giới và không gian riêng. Hình tượng gợi khả năng tổ chức, bảo vệ điều quý và làm rõ quy ước chung.','Kiểm tra xem ranh giới đang bảo vệ bạn hay ngăn một cuộc trao đổi cần thiết.'],
 ['kim loại đã được tinh chế','Chất lượng có thể thể hiện ở độ chính xác và tính nhất quán. Hình tượng gợi sự tôn trọng tiêu chuẩn và những đóng góp được làm đến nơi đến chốn.','Để tiêu chuẩn hỗ trợ sự tiến bộ thay vì dùng chúng để phủ nhận mọi kết quả chưa hoàn hảo.'],
 ['ánh lửa đèn','Một ngọn đèn không cần lớn để soi rõ bước gần nhất. Hình tượng gợi sự hướng dẫn, chia sẻ hiểu biết và chăm sóc những việc nhỏ nhưng có ích.','Nêu điều mình biết và cả điều chưa biết, tránh biến sự giúp đỡ thành lời khẳng định quá chắc chắn.'],
 ['nước từ trời','Nước mưa gợi sự phân phối và làm mới. Hình tượng mời ta suy nghĩ về cách nguồn lực chung được sử dụng để nhiều người cùng hưởng lợi.','Thống nhất kỳ vọng để sự hào phóng có giới hạn và không tạo lệ thuộc.'],
 ['đất vùng rộng','Không gian rộng cần được quy hoạch trước khi sử dụng. Hình tượng gợi khả năng dung nạp, kết nối nhiều nhu cầu và sắp xếp nguồn lực.','Thu hẹp phạm vi một việc trước khi nhận thêm trách nhiệm.'],
 ['kim loại làm trang sức','Giá trị gồm cả chất liệu lẫn cách được thể hiện. Hình tượng gợi sự tinh tế, khả năng trình bày và tôn trọng trải nghiệm của người tiếp nhận.','Kiểm tra chất lượng bên trong trước khi dành quá nhiều công sức cho vẻ ngoài.'],
 ['gỗ cây dâu','Một cây gắn với đời sống và nghề thủ công gợi giá trị của sự nuôi dưỡng, kỹ năng thực hành và đóng góp đều đặn cho cộng đồng.','Dành một phần thời gian cho việc phát triển riêng, ngoài những công việc phục vụ người khác.'],
 ['nước ở khe lớn','Dòng chảy mạnh cần một lòng dẫn phù hợp. Hình tượng gợi sự học hỏi qua trải nghiệm và việc biến năng lượng thành tiến bộ có định hướng.','Giảm tốc khi thiếu thông tin; chuyển động nhiều chưa chắc đã tới đúng nơi.'],
 ['đất pha cát','Sự ổn định phụ thuộc vào cách các thành phần được kết hợp. Hình tượng gợi khả năng điều chỉnh phương pháp theo điều kiện thực tế.','Kiểm tra lại nền tảng một kế hoạch trước khi tăng quy mô hoặc cam kết dài hạn.'],
 ['lửa trên trời','Ánh sáng rộng gợi lý tưởng, sự minh bạch và khả năng truyền cảm hứng. Hình tượng mời ta đưa điều mình tin vào những hành động quan sát được.','Để chỗ cho những sắc thái khác nhau, tránh yêu cầu mọi người cùng nhiệt độ với mình.'],
 ['cây thạch lựu','Hạt và quả gợi kết quả được hình thành từ nhiều bước chăm sóc. Hình tượng nhấn mạnh sự kiên trì có mục đích và cách bảo vệ thành quả.','Phân biệt việc giữ gìn điều đã có với sự ngại thay đổi khi điều kiện đã khác.'],
 ['nước biển lớn','Không gian rộng gợi khả năng nhìn nhiều góc độ và kết nối những nguồn lực xa nhau. Nó cũng nhắc về nhu cầu có một hướng đi rõ.','Đặt giới hạn cho số việc đang theo đuổi để chiều rộng không làm mất chiều sâu.']
 ];
 var STEM_STYLE=[
 ['khởi tạo và vươn lên','bắt đầu một hướng đi rồi xây nền cho nó','vội quyết định trước khi nghe đủ ý kiến'],
 ['mềm dẻo và kết nối','tìm đường tiến nhờ hợp tác và điều chỉnh tinh tế','thuận theo quá nhiều mong đợi khác nhau'],
 ['biểu đạt và lan tỏa','trình bày ý tưởng rõ để mọi người cùng hành động','để sự hứng khởi lấn át khả năng duy trì'],
 ['tập trung và giữ nhiệt','làm một việc có chiều sâu, chăm chút trải nghiệm cụ thể','ôm một điều băn khoăn quá lâu mà không trao đổi'],
 ['xây nền và giữ nhịp','tổ chức nguồn lực và tạo quy trình có thể tin cậy','giữ một cách làm dù nó đã ít phù hợp'],
 ['nuôi dưỡng và sắp xếp','chia việc hợp lý và chăm sóc những phần việc ít được chú ý','gánh trách nhiệm thay người khác'],
 ['phân định và hành động','làm rõ tiêu chí và quyết định sau khi kiểm chứng','đánh giá quá nhanh bằng một tiêu chuẩn duy nhất'],
 ['tinh chỉnh và chọn lọc','nâng chất lượng bằng quan sát và phản hồi cụ thể','cầu toàn tới mức trì hoãn việc đưa ra kết quả'],
 ['mở rộng và lưu chuyển','kết nối thông tin từ nhiều phía, tìm đường đi linh hoạt','theo quá nhiều hướng mà thiếu ưu tiên'],
 ['lắng nghe và thẩm thấu','hiểu hoàn cảnh trước khi chọn một bước vừa sức','giữ suy nghĩ bên trong khiến người khác khó hiểu nhu cầu']
 ];
 var ANIMAL_STYLE=[
 ['quan sát cơ hội','ghi nhận tín hiệu nhỏ và chuẩn bị phương án','nói rõ điều đang lo thay vì tự suy đoán'],
 ['bền bỉ thực hành','tạo tiến độ đều bằng thói quen và cam kết','cho nhau thời gian thích nghi với thay đổi'],
 ['chủ động thử thách','nhận việc khó khi đã có phạm vi và phương án','phân biệt quyết đoán với áp đặt'],
 ['tinh tế trong quan hệ','chăm trải nghiệm và chất lượng giao tiếp','trao đổi bất đồng sớm, không chỉ tránh tranh luận'],
 ['nhìn bức tranh rộng','kết nối mục tiêu chung với việc làm cụ thể','lắng nghe cả nhu cầu nhỏ trong một kế hoạch lớn'],
 ['suy xét có chiều sâu','tìm hiểu kỹ trước khi chọn thời điểm hành động','chia sẻ quá trình cân nhắc để tránh tạo khoảng cách'],
 ['tự do và chuyển động','tiến bộ qua trải nghiệm, trao đổi và việc có nhịp nhanh','thỏa thuận rõ không gian riêng và cam kết chung'],
 ['hòa hợp và sáng tạo','tìm giải pháp biết cân nhắc con người và thẩm mỹ','nói nhu cầu cá nhân mà không chỉ chiều lòng tập thể'],
 ['thử nghiệm linh hoạt','học nhanh bằng cách thử và chỉnh dựa trên kết quả','giữ lời hẹn ngay cả khi xuất hiện điều mới hấp dẫn'],
 ['trật tự và chỉn chu','làm rõ đầu việc và tiêu chuẩn hoàn thành','góp ý theo hành vi cụ thể thay vì phán xét người'],
 ['uy tín và bảo vệ','xây niềm tin bằng hành động nhất quán','hỏi thẳng thay vì kiểm tra hoặc lo thay người khác'],
 ['rộng lòng và hưởng thụ','tạo môi trường dễ hợp tác và biết ghi nhận','đặt giới hạn rõ trong việc cho, nhận và chia sẻ']
 ];
 /* Mỗi Hoa Giáp có bốn đoạn biên soạn riêng: chân dung, cách làm việc,
    quan hệ và một ví dụ cụ thể. Thứ tự đúng theo chu kỳ từ Giáp Tý. */
 var HG_EDITORIAL=[
  /* 01 Giáp Tý */ [
   "Giáp Tý gợi hình ảnh một mầm cây tìm đường trong nơi nhiều chuyển động: nhanh trí, thích mở lối và đặc biệt nhạy với tín hiệu mới.",
   "Họ phát huy khi được thử một ý tưởng rồi đo kết quả sớm. Cần ghi lại tiêu chí dừng để sự linh hoạt không biến thành đổi hướng liên tục.",
   "Trong quan hệ, sự quan tâm thường nằm ở việc nhớ chi tiết và chuẩn bị trước. Nói rõ nỗi lo sẽ tốt hơn âm thầm suy đoán.",
   "Ví dụ: khi nhóm sắp ra mắt sản phẩm, Giáp Tý có thể phát hiện nhu cầu khách hàng sớm; hãy thử với nhóm nhỏ trước khi mở rộng ngân sách."
  ],
  /* 02 Ất Sửu */ [
   "Ất Sửu mang sắc thái mềm mà bền: không ồn ào, nhưng đã bén rễ thì khó bị lay chuyển bởi trở ngại ngắn hạn.",
   "Cách làm phù hợp là tiến từng bước có lịch rõ ràng. Khi quy trình cũ chậm lại, thay một mắt xích mỗi lần sẽ dễ thành công hơn đổi toàn bộ.",
   "Họ hay chăm người khác bằng hành động thiết thực. Đừng chờ đối phương tự hiểu; một câu nói thẳng về nhu cầu sẽ làm sự tận tâm bớt nặng nề.",
   "Ví dụ: quản lý quỹ gia đình, Ất Sửu có thể đều đặn ghi từng khoản; mỗi quý nên xem lại mục tiêu thay vì chỉ tiếp tục tiết kiệm theo thói quen."
  ],
  /* 03 Bính Dần */ [
   "Bính Dần giống ngọn lửa trong lò: có sức thúc đẩy mạnh, thích hành động rõ và thường làm người khác tin rằng việc khó vẫn có thể bắt đầu.",
   "Hợp vai trò mở dự án, xử lý khủng hoảng hoặc đứng ra quyết định. Một người đồng hành giỏi chi tiết sẽ giúp nhiệt huyết trở thành kết quả bền.",
   "Tình cảm nồng nhiệt nhưng dễ nói quá nhanh lúc bực. Tạm dừng mười phút trước cuộc trao đổi quan trọng thường hiệu quả hơn cố phân thắng thua.",
   "Ví dụ: khi cửa hàng gặp phản hồi xấu, Bính Dần có thể trực tiếp xin lỗi khách; sau đó cần cùng đội sửa quy trình, không chỉ giải quyết bằng khí thế."
  ],
  /* 04 Đinh Mão */ [
   "Đinh Mão là ánh lửa nhỏ được giữ kỹ: tinh tế, quan sát cảm xúc tốt và có khả năng làm một không gian trở nên ấm áp.",
   "Họ hợp công việc cần chăm trải nghiệm, thẩm mỹ hoặc hướng dẫn từng người. Đặt hạn chót giúp tránh chỉnh sửa mãi một chi tiết ít ảnh hưởng.",
   "Khi không đồng ý, Đinh Mão dễ im lặng để giữ hòa khí. Góp ý sớm bằng một tình huống cụ thể sẽ nhẹ hơn để thất vọng tích tụ.",
   "Ví dụ: trong buổi họp, Đinh Mão có thể nhận ra đồng nghiệp mới chưa được lắng nghe và chủ động mời họ trình bày trước khi chốt phương án."
  ],
  /* 05 Mậu Thìn */ [
   "Mậu Thìn gợi một nền đất rộng đang thành hình: có tầm nhìn, thích việc lớn và muốn tạo cấu trúc đủ chắc cho nhiều người cùng dựa vào.",
   "Thế mạnh nằm ở tổ chức nguồn lực và đặt mục tiêu dài hạn. Rủi ro là mở quá nhiều hạng mục; mỗi giai đoạn chỉ nên giữ vài ưu tiên có người chịu trách nhiệm rõ.",
   "Họ thường bảo vệ gia đình bằng cách lo việc lớn. Hãy nhớ hỏi điều người thân thật sự cần, thay vì mặc định kế hoạch tốt nhất là kế hoạch của mình.",
   "Ví dụ: Mậu Thìn có thể dẫn một dự án xây nhà rất tốt nếu giao riêng người theo ngân sách, tiến độ và chất lượng thay vì tự duyệt mọi chi tiết."
  ],
  /* 06 Kỷ Tỵ */ [
   "Kỷ Tỵ có xu hướng nhìn sâu hơn bề mặt, kiên nhẫn gom dữ kiện rồi mới chọn thời điểm. Sự kín đáo tạo chiều sâu nhưng đôi lúc gây khoảng cách.",
   "Phù hợp với phân tích, nghiên cứu và việc cần độ tin cậy. Nên xác định trước mức thông tin “đủ dùng”, tránh trì hoãn vì muốn chắc chắn hoàn toàn.",
   "Họ coi trọng riêng tư và lòng tin. Khi nghi ngờ, đặt câu hỏi trung tính tốt hơn thử lòng hoặc tự kiểm chứng trong im lặng.",
   "Ví dụ: trước khi ký hợp đồng, Kỷ Tỵ dễ phát hiện điều khoản mơ hồ; hãy kèm đề xuất sửa cụ thể để cuộc thương lượng tiếp tục tiến lên."
  ],
  /* 07 Canh Ngọ */ [
   "Canh Ngọ mang nhịp nhanh, thẳng và thích tự quyết. Khi có mục tiêu rõ, họ đủ dứt khoát để cắt bỏ việc rườm rà và tiến rất xa.",
   "Hợp môi trường bán hàng, vận hành hiện trường hoặc dự án cần tốc độ. Danh sách việc phải hoàn tất giúp họ không bỏ phần cuối khi hứng thú ban đầu giảm.",
   "Trong quan hệ, Canh Ngọ quý sự thành thật và không thích bị kiểm soát. Lịch hẹn, lời hứa cụ thể sẽ khiến tự do đi cùng cảm giác an toàn.",
   "Ví dụ: nhận chuyến công tác gấp, Canh Ngọ có thể xoay lịch trong một giờ; hãy bàn trước ai tiếp quản các đầu việc đang dang dở."
  ],
  /* 08 Tân Mùi */ [
   "Tân Mùi kết hợp sự nhạy cảm với tiêu chuẩn khá cao: muốn mọi thứ đẹp, đúng và không làm ai bị bỏ lại phía sau.",
   "Họ phù hợp thiết kế, biên tập, chăm sóc hoặc công việc cần tay nghề tinh. Cần phân biệt lỗi bắt buộc sửa với phần chỉ là sở thích cá nhân.",
   "Sự tử tế khiến họ dễ nhận thêm việc hoặc chi tiền giúp người thân. Một giới hạn nói từ đầu sẽ bảo vệ cả mối quan hệ lẫn nguồn lực.",
   "Ví dụ: chuẩn bị đám cưới, Tân Mùi có thể chăm từng trải nghiệm của khách; nên giao bớt hậu cần và giữ một khoản dự phòng cố định."
  ],
  /* 09 Nhâm Thân */ [
   "Nhâm Thân giống dòng nước luồn qua nhiều lối: học nhanh, ứng biến giỏi và thường tìm ra phương án khi người khác tưởng đã hết đường.",
   "Họ phát huy ở công nghệ, kinh doanh, truyền thông hoặc xử lý sự cố. Chọn một dự án chủ lực giúp các ý tưởng mới không kéo năng lượng đi quá xa.",
   "Nhâm Thân dùng tiếng cười để kết nối, nhưng chuyện nghiêm túc cần được gọi đúng tên. Nói cảm xúc trước khi pha trò sẽ tránh hiểu lầm.",
   "Ví dụ: nhà cung cấp hủy phút chót, Nhâm Thân có thể tìm phương án thay; sau đó nên viết lại quy trình dự phòng cho cả đội."
  ],
  /* 10 Quý Dậu */ [
   "Quý Dậu có con mắt rà soát tinh và khả năng biến thông tin rời rạc thành trật tự. Sự chỉn chu tốt nhất khi phục vụ mục tiêu, không phải để chứng minh ai đúng.",
   "Hợp kiểm soát chất lượng, dữ liệu, tài chính hoặc việc cần chuẩn xác. Một định nghĩa rõ về “đủ tốt” giúp họ bàn giao đúng hạn.",
   "Họ giữ lời và quan tâm bằng việc chuẩn bị kỹ. Khi góp ý, chọn thời điểm riêng tư và nói về hành vi cụ thể sẽ dễ được đón nhận.",
   "Ví dụ: Quý Dậu phát hiện số liệu sai trước buổi thuyết trình; hãy sửa phần ảnh hưởng quyết định trước, các lỗi trình bày có thể xử lý sau."
  ],
  /* 11 Giáp Tuất */ [
   "Giáp Tuất muốn xây điều mới nhưng vẫn đặt nặng chữ tín. Họ dễ trở thành người đứng ra bảo vệ nguyên tắc khi tập thể chưa thống nhất.",
   "Phù hợp vai trò quản lý dự án, pháp chế hoặc cộng đồng. Cần thử giao quyền theo mốc kiểm tra thay vì tự làm mọi việc vì sợ người khác không chắc chắn.",
   "Sự trung thành rất rõ, song nỗi lo bị thất hứa có thể khiến họ phòng thủ. Thỏa thuận mong đợi từ đầu giúp bớt phải đoán ý nhau.",
   "Ví dụ: lập nhóm thiện nguyện, Giáp Tuất có thể xây quy tắc minh bạch; hãy dành một nhiệm vụ nhỏ để thành viên mới có cơ hội tạo niềm tin."
  ],
  /* 12 Ất Hợi */ [
   "Ất Hợi mang sự mềm mại, rộng lòng và dễ tạo cảm giác an toàn. Họ kết nối tốt qua những điều giản dị hơn là màn thể hiện lớn.",
   "Hợp dịch vụ, giáo dục, ẩm thực hoặc công việc cần kiên nhẫn với con người. Lịch làm việc có khoảng nghỉ giúp lòng nhiệt tình không bị cạn.",
   "Họ sẵn sàng nhường và giúp, đôi khi quá mức. Nói rõ mình có thể hỗ trợ đến đâu khiến sự tử tế bền hơn.",
   "Ví dụ: đồng nghiệp cần đổi ca, Ất Hợi có thể nhận giúp; hãy thống nhất ngày họ hoàn lại ca thay vì chỉ nói “không sao”."
  ],
  /* 13 Bính Tý */ [
   "Bính Tý là năng lượng sáng và nhanh trong một đầu óc quan sát sắc. Họ dễ nảy ra cách kể chuyện hoặc phương án khiến vấn đề trở nên dễ hiểu.",
   "Hợp truyền thông, bán hàng, đào tạo và sản phẩm số. Trước khi chạy theo ý tưởng mới, nên hoàn tất một phiên bản dùng được của ý tưởng đang làm.",
   "Trong giao tiếp họ hoạt bát nhưng vẫn có phần dè chừng. Chia sẻ cả điều chưa chắc chắn giúp người khác hiểu quá trình, không chỉ thấy kết luận.",
   "Ví dụ: Bính Tý có thể nghĩ ra khẩu hiệu hay cho chiến dịch; hãy thử với mười khách hàng thật trước khi in toàn bộ tài liệu."
  ],
  /* 14 Đinh Sửu */ [
   "Đinh Sửu giữ nhiệt bền và âm thầm: không cần được thúc liên tục, miễn là họ hiểu công việc có ích cho ai và vì sao.",
   "Phù hợp nghề kỹ thuật, thủ công, chăm sóc hoặc vận hành ổn định. Họ nên báo sớm khi quá tải, vì vẻ bình tĩnh dễ khiến người khác giao thêm việc.",
   "Tình cảm được thể hiện bằng sự có mặt đều đặn. Một lời khen thành tiếng rất cần thiết, không nên chỉ nghĩ rằng hành động đã nói thay tất cả.",
   "Ví dụ: Đinh Sửu có thể chăm một khách hàng lâu năm rất chu đáo; khi yêu cầu vượt phạm vi, hãy báo chi phí và thời hạn mới rõ ràng."
  ],
  /* 15 Mậu Dần */ [
   "Mậu Dần có lực tiến mạnh nhưng thực tế hơn vẻ ngoài. Họ muốn chinh phục việc khó bằng nền tảng chắc, không chỉ nhờ sự liều lĩnh.",
   "Hợp quản lý hiện trường, xây dựng đội ngũ hoặc kinh doanh có tài sản thật. Nên dành một vòng kiểm tra rủi ro trước khi cam kết vốn lớn.",
   "Họ bảo vệ người thân và thích đứng ra giải quyết. Đôi khi điều người kia cần chỉ là được lắng nghe, không phải một kế hoạch hành động ngay.",
   "Ví dụ: thấy bạn gặp khó, Mậu Dần có thể lập tức đề nghị cho vay; tốt hơn là hỏi nhu cầu, khả năng trả và lựa chọn khác trước."
  ],
  /* 16 Kỷ Mão */ [
   "Kỷ Mão biết tạo trật tự bằng sự mềm mỏng. Họ thường nhìn ra cách sắp xếp khiến nhiều người cùng thấy mình được tôn trọng.",
   "Phù hợp điều phối, nhân sự, nội dung hoặc dịch vụ cao cấp. Quyết định tốt hơn khi tiêu chí được viết ra, thay vì cân nhắc mãi cảm nhận của từng bên.",
   "Họ coi trọng hòa khí nhưng có thể che giấu bực bội. Nói một điều cụ thể ngay khi còn nhỏ sẽ tránh cuộc bùng nổ muộn.",
   "Ví dụ: chia lịch trực, Kỷ Mão có thể cân bằng nguyện vọng của mọi người; cần công bố nguyên tắc để lần sau không phải thương lượng từ đầu."
  ],
  /* 17 Canh Thìn */ [
   "Canh Thìn có tầm nhìn lớn và khả năng cắt qua sự chần chừ. Họ mạnh khi biến khát vọng thành những quyết định có thứ tự.",
   "Hợp tái cấu trúc, mở thị trường hoặc lãnh đạo giai đoạn chuyển đổi. Hãy giữ một bảng chỉ số ngắn để biết tốc độ đang tạo giá trị hay chỉ tạo bận rộn.",
   "Họ hào sảng nhưng có tiêu chuẩn cao với người gần gũi. Hỏi xem đối phương muốn góp ý hay chỉ muốn được nghe sẽ giảm va chạm.",
   "Ví dụ: Canh Thìn có thể quyết định nâng cấp toàn bộ cửa hàng; thử trước ở một khu vực giúp kiểm chứng chi phí và phản ứng khách hàng."
  ],
  /* 18 Tân Tỵ */ [
   "Tân Tỵ sắc sảo, kín đáo và rất chú ý chất lượng. Họ thường không nói nhiều cho đến khi đã thấy điểm cốt lõi của vấn đề.",
   "Hợp kiểm toán, chiến lược, nghiên cứu hoặc nghề cần bảo mật. Đừng để mong muốn hoàn hảo khiến báo cáo quan trọng đến quá muộn.",
   "Trong tình cảm, họ cần sự tinh tế và đáng tin. Khi tổn thương, nên mô tả sự việc thay vì rút lui để người kia tự đoán.",
   "Ví dụ: Tân Tỵ nhận ra đối tác né một câu hỏi; hãy ghi yêu cầu bằng văn bản và đặt hạn phản hồi, thay vì âm thầm loại bỏ họ."
  ],
  /* 19 Nhâm Ngọ */ [
   "Nhâm Ngọ là dòng chảy mạnh, ưa trải nghiệm và học bằng cách đi thật. Họ thường truyền cảm hứng vì dám thử điều người khác còn cân nhắc.",
   "Hợp du lịch, thương mại, truyền thông và dự án đa địa điểm. Một hệ thống ghi chú và lịch nhắc giúp kinh nghiệm không trôi qua mà không thành tài sản.",
   "Họ cởi mở, dễ kết bạn nhưng cần không gian riêng. Báo trước khi thay đổi kế hoạch thể hiện tôn trọng mà không làm mất tự do.",
   "Ví dụ: Nhâm Ngọ thấy cơ hội bán hàng ở tỉnh khác và muốn đi ngay; hãy xác nhận khách, chi phí và người trực việc cũ trước khi lên đường."
  ],
  /* 20 Quý Mùi */ [
   "Quý Mùi nhạy với bối cảnh và có khả năng xoa dịu những chỗ căng. Sự mềm dẻo của họ không yếu; đó là năng lực đổi cách tiếp cận.",
   "Hợp tư vấn, giáo dục, chăm sóc và sáng tạo. Cần dành khung giờ riêng cho việc ưu tiên, nếu không yêu cầu của người khác sẽ lấp đầy ngày.",
   "Họ lắng nghe tốt nhưng dễ mang tâm trạng người khác về nhà. Một câu kết rõ sau cuộc trò chuyện giúp họ trả lại phần trách nhiệm không thuộc mình.",
   "Ví dụ: bạn gọi than thở muộn, Quý Mùi có thể nghe rất lâu; hãy nói “mình còn mười lăm phút” để vừa quan tâm vừa giữ sức."
  ],
  /* 21 Giáp Thân */ [
   "Giáp Thân thích khám phá cách mới và ít bị trói bởi câu “xưa nay vẫn thế”. Họ có tài biến trở ngại thành bài thử thú vị.",
   "Hợp khởi nghiệp, sản phẩm, quảng cáo hoặc cải tiến quy trình. Muốn đi xa, mỗi thử nghiệm cần có giả thuyết, thời hạn và tiêu chí kết luận.",
   "Họ hoạt ngôn, vui vẻ và dễ tạo mạng lưới rộng. Giữ một lời hứa nhỏ đúng hạn quan trọng hơn nhiều lời mời hào hứng.",
   "Ví dụ: Giáp Thân đề xuất công cụ mới tiết kiệm thời gian; hãy chạy thử một tuần với một nhóm và ghi lỗi trước khi buộc toàn công ty đổi."
  ],
  /* 22 Ất Dậu */ [
   "Ất Dậu vừa linh hoạt vừa chỉn chu, biết chỉnh một chi tiết mà không làm cả hệ thống xáo trộn. Họ thường nâng chất lượng bằng góp ý kín đáo.",
   "Phù hợp biên tập, chăm sóc thương hiệu, hành chính hoặc y tế. Cần xác định việc nào đáng đạt 100% và việc nào 80% đã đủ.",
   "Họ quan tâm qua sự ngăn nắp và nhắc nhở. Trước khi sửa cách làm của người thân, hãy hỏi họ có muốn nhận đề xuất hay không.",
   "Ví dụ: Ất Dậu thấy hồ sơ khách hàng thiếu thống nhất; tạo mẫu chung và hướng dẫn ngắn sẽ hiệu quả hơn tự mình sửa từng hồ sơ mãi mãi."
  ],
  /* 23 Bính Tuất */ [
   "Bính Tuất mang sự thẳng sáng và lòng bảo vệ mạnh. Họ sẵn sàng lên tiếng khi thấy điều bất công, kể cả lúc số đông im lặng.",
   "Hợp đào tạo, quản lý đội, pháp lý hoặc dịch vụ công. Trước khi phản ứng, kiểm tra đủ hai phía giúp sự chính trực không thành phán xét vội.",
   "Họ yêu bằng lòng trung thành và sự hiện diện. Khi lo, nên nói “mình sợ điều gì” thay vì đưa ra hàng loạt quy tắc kiểm soát.",
   "Ví dụ: Bính Tuất thấy đồng nghiệp bị đổ lỗi và lên tiếng bảo vệ; sau đó hãy đề nghị xem lại dữ liệu để giải quyết tận gốc."
  ],
  /* 24 Đinh Hợi */ [
   "Đinh Hợi là ngọn đèn ấm trong không gian chung: dễ gần, biết khích lệ và thường khiến người khác thấy mình được đón nhận.",
   "Hợp nhà hàng, dịch vụ, giáo dục hoặc xây cộng đồng. Họ cần bảng chi phí rõ, vì sự hào phóng dễ làm lợi nhuận bị mỏng mà không nhận ra.",
   "Trong quan hệ, họ thích chăm sóc bằng bữa ăn và thời gian bên nhau. Vấn đề cần được nói rõ, không nên cho qua chỉ để bữa cơm yên.",
   "Ví dụ: Đinh Hợi tổ chức buổi gặp rất chu đáo; hãy chốt ngân sách và chia phần chuẩn bị để niềm vui không kèm một tuần kiệt sức."
  ],
  /* 25 Mậu Tý */ [
   "Mậu Tý kết hợp óc quan sát với nhu cầu tạo nền an toàn. Họ hay nghĩ trước một bước về tiền, thời gian và phương án dự phòng.",
   "Hợp tài chính, hậu cần, quản trị rủi ro hoặc vận hành. Cần phân biệt dự phòng hữu ích với việc giữ quá nhiều nguồn lực không được dùng.",
   "Họ chăm gia đình bằng chuẩn bị chu đáo nhưng đôi khi lo thay người khác. Hỏi trực tiếp giúp biến quan tâm thành hỗ trợ đúng nhu cầu.",
   "Ví dụ: Mậu Tý có thể lập quỹ khẩn cấp rất sớm; sau khi đạt mục tiêu, hãy chuyển phần dư sang học tập hoặc đầu tư có kế hoạch."
  ],
  /* 26 Kỷ Sửu */ [
   "Kỷ Sửu giống thửa đất được chăm đều: thực tế, kiên nhẫn và hiểu giá trị của việc lặp lại đúng cách qua thời gian.",
   "Phù hợp sản xuất, kế toán, nông nghiệp hoặc quản lý tài sản. Kiểm tra định kỳ hiệu quả giúp họ không tiếp tục một thói quen chỉ vì đã quen.",
   "Họ đáng tin nhưng ít khi nhờ giúp. Nói sớm rằng mình đang quá tải cho phép người thân chia sẻ trước khi sự mệt mỏi thành cáu gắt.",
   "Ví dụ: Kỷ Sửu có thể duy trì cửa hàng ổn định nhiều năm; mỗi mùa nên hỏi khách cũ điều gì cần đổi thay vì chỉ giữ nguyên cách bán."
  ],
  /* 27 Canh Dần */ [
   "Canh Dần dứt khoát, thích đối diện thẳng và có sức kéo tập thể qua giai đoạn khó. Điểm cần luyện là dùng lực đúng chỗ.",
   "Hợp lãnh đạo chuyển đổi, thi đấu, kinh doanh hoặc xử lý khủng hoảng. Một danh sách điều không được đánh đổi giúp họ tránh chiến thắng ngắn hạn nhưng mất nền tảng.",
   "Trong quan hệ, họ bảo vệ mạnh và phản ứng nhanh. Hỏi lại ý người kia trước khi can thiệp sẽ giữ được sự tôn trọng.",
   "Ví dụ: khi dự án trễ, Canh Dần có thể cắt ngay phần thừa; trước đó hãy hỏi người làm trực tiếp để không bỏ nhầm bước giữ chất lượng."
  ],
  /* 28 Tân Mão */ [
   "Tân Mão tinh tế, có gu và nhạy với sự thiếu cân đối. Họ giỏi làm mọi thứ đẹp hơn nhưng cũng dễ tự gây áp lực vì tiêu chuẩn cao.",
   "Hợp thiết kế, ngoại giao, tư vấn hoặc nghề thủ công. Nên trình bản nháp sớm để nhận phản hồi, thay vì chỉnh một mình đến khi gần hết hạn.",
   "Họ giao tiếp nhẹ nhàng và cần môi trường tôn trọng. Khi bị tổn thương, một lời mô tả rõ ràng tốt hơn rút lui mà không báo lý do.",
   "Ví dụ: Tân Mão chuẩn bị bộ nhận diện rất chỉn chu; cho khách xem ba phương án thô trước sẽ tránh làm kỹ một hướng không được chọn."
  ],
  /* 29 Nhâm Thìn */ [
   "Nhâm Thìn nhìn xa và có khả năng kết nối nhiều dòng thông tin thành một viễn cảnh lớn. Họ mạnh ở mở rộng hơn là giữ nhịp chi tiết.",
   "Hợp đầu tư, phát triển thị trường, chiến lược hoặc dự án quốc tế. Mỗi kế hoạch lớn cần một người vận hành và các mốc tiền mặt rõ ràng.",
   "Họ rộng rãi, truyền cảm hứng nhưng đôi khi nói quá tầm hiện tại. Chia sẻ cả giới hạn khiến lời hứa đáng tin hơn.",
   "Ví dụ: Nhâm Thìn nhìn thấy cơ hội mở thêm chi nhánh; thử điểm bán ngắn hạn sẽ cho dữ liệu thật trước khi ký thuê dài."
  ],
  /* 30 Quý Tỵ */ [
   "Quý Tỵ lắng sâu, biết chờ và thường hiểu điều chưa được nói thành lời. Trực giác có giá trị nhất khi được kiểm tra bằng dữ kiện.",
   "Hợp nghiên cứu người dùng, tâm lý, phân tích hoặc đầu tư thận trọng. Hãy ghi riêng điều biết chắc, điều suy đoán và điều cần hỏi thêm.",
   "Họ yêu kín đáo và cần niềm tin. Chia sẻ từng phần suy nghĩ giúp người gần gũi không cảm thấy bị đứng ngoài.",
   "Ví dụ: Quý Tỵ cảm thấy đối tác còn do dự; thay vì đoán lý do, hãy hỏi điều kiện nào khiến họ có thể quyết định."
  ],
  /* 31 Giáp Ngọ */ [
   "Giáp Ngọ có sức khởi động mạnh, thích tự do và học nhanh khi được trực tiếp trải nghiệm. Họ thường mở đường bằng tinh thần thử trước.",
   "Hợp kinh doanh mới, sự kiện, du lịch hoặc bán hàng. Một lịch hoàn tất rõ ràng giúp ý tưởng nảy mầm thành dự án thay vì chỉ là chuyến phiêu lưu.",
   "Họ nhiệt tình, thẳng và dễ kéo người khác vào nhịp của mình. Hỏi xem người kia có đủ thời gian sẽ tránh biến hào hứng thành áp lực.",
   "Ví dụ: Giáp Ngọ muốn tổ chức chuyến đi ngay cuối tuần; hãy chốt ngân sách, người tham gia và phương án hủy trước khi đặt cọc."
  ],
  /* 32 Ất Mùi */ [
   "Ất Mùi phát triển bằng sự mềm dẻo và chăm sóc đều. Họ thường tạo ra cái đẹp hoặc cảm giác thuộc về từ những đóng góp nhỏ.",
   "Hợp giáo dục, nội dung, trị liệu nghệ thuật hoặc dịch vụ cộng đồng. Cần bảo vệ thời gian làm việc sâu, không để mọi lời nhờ chen ngang.",
   "Họ dễ đồng cảm và muốn tránh làm ai thất vọng. Một lời từ chối tử tế, kèm lựa chọn khác, sẽ tốt hơn nhận lời rồi kiệt sức.",
   "Ví dụ: Ất Mùi được nhờ sửa bài gấp; có thể hẹn xem một phần vào ngày mai thay vì thức đêm làm toàn bộ miễn phí."
  ],
  /* 33 Bính Thân */ [
   "Bính Thân sáng, nhanh và có tài làm ý tưởng phức tạp trở nên sinh động. Họ tạo động lực tốt khi được phép thử và phản hồi ngay.",
   "Hợp giảng dạy, giải trí, bán hàng hoặc sản phẩm sáng tạo. Cần một người hoặc công cụ giữ lịch để phần hào hứng không lấn phần bàn giao.",
   "Họ kết nối bằng sự dí dỏm, nhưng có lúc dùng vui vẻ để tránh chuyện khó. Nói câu nghiêm túc trước rồi mới làm nhẹ không khí.",
   "Ví dụ: Bính Thân thuyết trình ý tưởng rất cuốn hút; hãy gửi bản phạm vi và giá sau buổi họp để mọi người hiểu cùng một cam kết."
  ],
  /* 34 Đinh Dậu */ [
   "Đinh Dậu giữ một ngọn lửa có trật tự: tận tâm, chuẩn xác và thích biến điều tốt thành điều thật sự chỉn chu.",
   "Hợp nghề cần quy trình và chăm từng điểm chạm. Họ nên để lại khoảng đệm cho sai số, vì không phải tình huống nào cũng vận hành như bảng kế hoạch.",
   "Họ quan tâm bằng lời nhắc và sự chuẩn bị. Khen điều đã làm được trước khi góp ý phần thiếu sẽ giúp cuộc nói chuyện bớt nặng.",
   "Ví dụ: Đinh Dậu soạn thực đơn sự kiện rất kỹ; nên có một món thay thế linh hoạt cho khách báo dị ứng vào phút cuối."
  ],
  /* 35 Mậu Tuất */ [
   "Mậu Tuất là hình ảnh bức thành có người canh: vững, có nguyên tắc và luôn nghĩ tới sự an toàn của tập thể.",
   "Hợp quản trị, an toàn, pháp lý hoặc quản lý tài sản. Họ cần cập nhật quy tắc khi hoàn cảnh đổi, tránh giữ một hàng rào đã không còn bảo vệ đúng chỗ.",
   "Họ chung thủy và gánh trách nhiệm lâu dài. Hãy để người thân tự chịu phần việc phù hợp, bởi bảo vệ quá mức có thể làm cả hai mệt.",
   "Ví dụ: Mậu Tuất quản tiền chung rất cẩn thận; nên cùng gia đình thống nhất khoản tự do cá nhân để kỷ luật không thành kiểm soát."
  ],
  /* 36 Kỷ Hợi */ [
   "Kỷ Hợi mang sự hiền hòa trên một nền thực tế. Họ biết tạo cảm giác đủ đầy nhưng vẫn muốn mọi việc có trật tự và giới hạn.",
   "Hợp ẩm thực, dịch vụ, bất động sản hoặc chăm sóc dài hạn. Một bảng giá rõ giúp họ phục vụ tận tình mà không thường xuyên làm quá phần đã nhận.",
   "Họ coi trọng sum họp và dễ tha thứ. Tuy vậy, chuyện lặp lại cần được thảo luận bằng thỏa thuận mới chứ không chỉ bỏ qua.",
   "Ví dụ: Kỷ Hợi cho người thân ở nhờ; hãy thống nhất thời gian, chi phí và việc nhà ngay từ đầu để giữ hòa khí."
  ],
  /* 37 Canh Tý */ [
   "Canh Tý phản ứng nhanh và giỏi phân biệt phần cốt lõi với phần thừa. Họ thường thấy rủi ro sớm và muốn xử lý ngay.",
   "Hợp kiểm soát gian lận, vận hành, công nghệ hoặc thương lượng. Trước khi cắt một phương án, nên kiểm tra xem dữ liệu mới hay nỗi lo đang dẫn quyết định.",
   "Họ kín đáo nhưng bảo vệ người thân bằng việc chuẩn bị phương án. Chia sẻ kế hoạch giúp người khác cùng gánh, không chỉ nhận kết quả cuối.",
   "Ví dụ: Canh Tý thấy chi phí quảng cáo tăng và dừng nhanh; hãy giữ một thử nghiệm nhỏ để biết nguyên nhân trước khi bỏ toàn kênh."
  ],
  /* 38 Tân Sửu */ [
   "Tân Sửu kết hợp sức bền với tay nghề tinh: không chỉ làm cho xong mà muốn kết quả đứng vững qua thời gian.",
   "Hợp kỹ thuật chính xác, thủ công cao cấp, tài chính hoặc quản lý chất lượng. Cần chấp nhận bản mẫu chưa hoàn hảo để nhận phản hồi thật.",
   "Họ thể hiện tình cảm qua sự ổn định và trách nhiệm. Một chút linh hoạt với kế hoạch của người thân giúp nề nếp không trở nên cứng.",
   "Ví dụ: Tân Sửu đóng một món đồ rất chắc; đưa bản thử cho người dùng sớm sẽ biết kích thước có thật sự thuận tiện."
  ],
  /* 39 Nhâm Dần */ [
   "Nhâm Dần có sức tiến nhưng biết đổi đường khi gặp vật cản. Họ vừa ưa thử thách vừa có khả năng đọc dòng chảy của tình huống.",
   "Hợp phát triển kinh doanh, cứu hộ, lãnh đạo dự án hoặc thể thao. Đặt ranh giới rủi ro trước cuộc chơi giúp sự gan dạ không thành liều lĩnh.",
   "Họ bảo vệ mạnh, nói thẳng và dễ nóng khi thấy bất công. Hỏi thêm một câu trước khi kết luận sẽ giữ được cả công bằng lẫn quan hệ.",
   "Ví dụ: Nhâm Dần thấy đội bị giao hạn vô lý và phản đối; hãy mang theo dữ liệu khối lượng, nguồn lực và một lịch thay thế."
  ],
  /* 40 Quý Mão */ [
   "Quý Mão tinh tế với cảm xúc và giỏi lắng nghe những khoảng im lặng. Họ có thể giúp người khác gọi tên điều còn mơ hồ.",
   "Hợp tư vấn, nghiên cứu định tính, viết lách hoặc chăm sóc khách hàng. Cần chốt đầu ra rõ để việc lắng nghe không kéo dài mà thiếu quyết định.",
   "Họ cần sự dịu dàng và không thích đối đầu. Một thông điệp ngắn bằng văn bản có thể giúp nói điều khó mà vẫn giữ bình tĩnh.",
   "Ví dụ: khách hàng nói “không sao” nhưng phản hồi lạnh, Quý Mão có thể hỏi ba câu cụ thể để tìm đúng điểm chưa hài lòng."
  ],
  /* 41 Giáp Thìn */ [
   "Giáp Thìn mang tinh thần kiến tạo lớn: thấy đất trống là nghĩ tới điều có thể mọc lên. Họ dễ truyền tầm nhìn cho nhiều người.",
   "Hợp sáng lập, kiến trúc, phát triển tổ chức hoặc dự án xã hội. Tầm nhìn nên được chia thành giai đoạn với ngân sách và người sở hữu từng kết quả.",
   "Họ hào phóng nhưng đôi khi mặc định mọi người cùng tham vọng. Hỏi về nhịp riêng của người thân giúp kế hoạch chung bớt áp lực.",
   "Ví dụ: Giáp Thìn muốn mở trung tâm cộng đồng; trước tiên có thể thuê không gian theo buổi và đo số người tham gia thật."
  ],
  /* 42 Ất Tỵ */ [
   "Ất Tỵ đi đường vòng khéo léo, biết khi nào nên tiến và khi nào nên chờ. Họ thích thay đổi tinh tế hơn là đối đầu công khai.",
   "Hợp ngoại giao, nghiên cứu, thiết kế chiến lược hoặc đàm phán. Cần đặt ngày ra quyết định để việc thu thập thêm thông tin không kéo dài vô hạn.",
   "Họ mở lòng chậm nhưng gắn bó sâu. Nói trước rằng mình cần thời gian suy nghĩ sẽ tốt hơn biến mất khỏi cuộc trò chuyện.",
   "Ví dụ: Ất Tỵ nhận ra hai phòng ban tranh quyền; họ có thể đề xuất dự án thử chung, nơi trách nhiệm được đo bằng kết quả."
  ],
  /* 43 Bính Ngọ */ [
   "Bính Ngọ rực, nhanh và đầy sức sống. Họ thường kéo người khác ra khỏi trạng thái chần chừ bằng một bước hành động rất cụ thể.",
   "Hợp sân khấu, kinh doanh, sự kiện hoặc công việc di chuyển nhiều. Giữ lịch nghỉ và quỹ dự phòng giúp tốc độ cao không làm cơ thể và tài chính quá tải.",
   "Họ yêu nhiệt thành và cần cảm giác cùng trải nghiệm. Đừng hứa trong lúc quá hào hứng điều mà lịch thực tế không thể giữ.",
   "Ví dụ: Bính Ngọ có thể chốt một buổi biểu diễn trong vài phút; hãy kiểm tra hợp đồng, thiết bị và thời gian tập trước khi công bố."
  ],
  /* 44 Đinh Mùi */ [
   "Đinh Mùi là sự ấm áp có chiều sâu: biết nuôi dưỡng ý tưởng và con người bằng chú ý đều đặn, không cần phô trương.",
   "Hợp giảng dạy, nghệ thuật, chăm sóc đội nhóm hoặc nghề làm bằng tay. Họ nên định giá công sức rõ, tránh coi phần chăm thêm là nghĩa vụ miễn phí.",
   "Họ rất nhạy với lời nói và dễ nhớ lâu một thái độ. Chia sẻ cảm nhận ngay khi còn bình tĩnh giúp đối phương có cơ hội điều chỉnh.",
   "Ví dụ: Đinh Mùi hướng dẫn nhân viên mới rất tận tâm; hãy tạo tài liệu chung để sự hỗ trợ không phụ thuộc mãi vào thời gian cá nhân."
  ],
  /* 45 Mậu Thân */ [
   "Mậu Thân linh hoạt nhưng vẫn quan tâm hiệu quả thực tế. Họ thích tìm mẹo thông minh để một hệ thống nặng nề trở nên gọn hơn.",
   "Hợp tối ưu vận hành, logistics, sản phẩm hoặc môi giới. Mỗi cải tiến cần đo cả thời gian tiết kiệm lẫn lỗi mới có thể phát sinh.",
   "Họ giao tiếp vui và nhanh, đôi lúc khiến người chậm hơn bị bỏ lại. Tóm tắt quyết định bằng văn bản giúp cả nhóm theo kịp.",
   "Ví dụ: Mậu Thân tự động hóa báo cáo trong một ngày; hãy chạy song song với cách cũ một kỳ để kiểm tra số liệu trước khi thay hoàn toàn."
  ],
  /* 46 Kỷ Dậu */ [
   "Kỷ Dậu coi trọng nền nếp và tính hữu dụng. Họ có khả năng sắp một nơi lộn xộn thành hệ thống ai cũng dùng được.",
   "Hợp hành chính, lưu trữ, kế toán hoặc quản lý cửa hàng. Nên hỏi người sử dụng trước khi thiết kế quy trình, tránh hệ thống đẹp nhưng khó làm theo.",
   "Họ chăm gia đình bằng việc giữ mọi thứ đúng chỗ. Hãy để lại một vùng linh hoạt cho thói quen khác nhau của từng người.",
   "Ví dụ: Kỷ Dậu sắp kho rất khoa học; dán nhãn bằng từ đội thực sự dùng sẽ hiệu quả hơn thuật ngữ chỉ mình họ hiểu."
  ],
  /* 47 Canh Tuất */ [
   "Canh Tuất thẳng, vững và sẵn sàng đặt ranh giới. Họ thường là người nói “không” khi tập thể đang bị cuốn theo một lựa chọn rủi ro.",
   "Hợp kiểm soát nội bộ, an ninh, pháp lý hoặc quản lý khủng hoảng. Cần đưa ra cả phương án thay thế để sự phản biện mở đường, không chỉ đóng cửa.",
   "Họ coi trọng sự nhất quán và có thể phản ứng mạnh với lời hứa thất bại. Phân biệt sai sót một lần với mẫu hành vi lặp lại giúp đánh giá công bằng.",
   "Ví dụ: Canh Tuất từ chối ký khi thiếu hồ sơ; đồng thời gửi danh sách giấy tờ và lịch duyệt mới để công việc tiếp tục."
  ],
  /* 48 Tân Hợi */ [
   "Tân Hợi có vẻ dễ chịu nhưng bên trong là gu chọn lọc rõ. Họ thích sự thoải mái có chất lượng, không phải xuề xòa.",
   "Hợp dịch vụ cao cấp, ẩm thực, nghệ thuật ứng dụng hoặc chăm sóc khách hàng. Kiểm soát chi phí ẩn giúp trải nghiệm đẹp vẫn có lợi nhuận.",
   "Họ hào phóng và muốn người gần gũi được hưởng điều tốt. Một ngân sách quà tặng riêng giúp tình cảm không kéo theo áp lực tiền bạc.",
   "Ví dụ: Tân Hợi muốn nâng cấp bữa tiệc cho khách; hãy chọn một điểm đáng nhớ thay vì tăng chất lượng ở mọi hạng mục."
  ],
  /* 49 Nhâm Tý */ [
   "Nhâm Tý thu thập thông tin nhanh và biết luân chuyển nó đến đúng nơi. Họ thường phát hiện cơ hội nhờ nghe nhiều nguồn khác nhau.",
   "Hợp dữ liệu, thương mại, nghiên cứu thị trường hoặc kết nối đối tác. Cần xác minh nguồn trước khi chia sẻ để tốc độ không làm giảm độ tin cậy.",
   "Họ quan tâm bằng cách tìm giải pháp và cảnh báo sớm. Đôi khi người thân chỉ cần được nghe, nên hỏi trước có muốn nhận lời khuyên không.",
   "Ví dụ: Nhâm Tý nghe tin mặt bằng tốt sắp trống; hãy kiểm tra hợp đồng, lưu lượng khách và chi phí sửa trước khi đặt cọc."
  ],
  /* 50 Quý Sửu */ [
   "Quý Sửu trầm, bền và có sức chứa cảm xúc lớn. Họ ít phản ứng ngay, thường cần thời gian để hiểu điều gì thật sự quan trọng.",
   "Hợp công việc dài hạn, nghiên cứu, lưu trữ hoặc chăm sóc chuyên sâu. Báo tiến độ định kỳ giúp người khác thấy công việc vẫn đang đi tới.",
   "Họ chịu đựng giỏi nhưng không nên dùng im lặng làm thước đo tình yêu. Nói sớm một giới hạn sẽ tránh mệt mỏi tích tụ.",
   "Ví dụ: Quý Sửu nhận chăm người thân dài ngày; nên lập lịch luân phiên và thống nhất chi phí để trách nhiệm được chia đều."
  ],
  /* 51 Giáp Dần */ [
   "Giáp Dần là sức bật của cây non trong rừng: muốn vươn nhanh, tìm không gian riêng và không ngại cạnh tranh để trưởng thành.",
   "Hợp mở dự án, huấn luyện, thể thao hoặc kinh doanh. Mỗi tham vọng cần một kỹ năng nền được luyện đều, không chỉ dựa vào tinh thần xông lên.",
   "Họ yêu chủ động và bảo vệ, nhưng cần tôn trọng lựa chọn của người kia. Đề nghị giúp thay vì tự quyết giúp tình cảm dễ thở hơn.",
   "Ví dụ: Giáp Dần muốn đứng ra giải quyết tranh chấp cho bạn; hãy hỏi người bạn muốn được bảo vệ, tư vấn hay chỉ được lắng nghe."
  ],
  /* 52 Ất Mão */ [
   "Ất Mão mềm, có duyên kết nối và biết lớn lên qua quan hệ hợp tác. Họ thường chọn cách thuyết phục thay vì ép buộc.",
   "Hợp đối tác, quan hệ khách hàng, thiết kế hoặc giáo dục. Đừng né con số và thời hạn; sự rõ ràng giúp thiện chí biến thành kết quả.",
   "Họ coi trọng sự tinh tế và dễ chạnh lòng trước thái độ cộc. Nói rõ cách mình muốn được trao đổi tốt hơn mong người kia tự nhận ra.",
   "Ví dụ: Ất Mão kết nối hai bên cùng có lợi; hãy ghi lại trách nhiệm và tỷ lệ chia sẻ để mối quan hệ không dựa hoàn toàn vào thiện cảm."
  ],
  /* 53 Bính Thìn */ [
   "Bính Thìn là ánh sáng ở vị trí cao: dễ được chú ý, có khí thế và muốn tạo ảnh hưởng vượt khỏi phạm vi nhỏ.",
   "Hợp lãnh đạo, truyền thông đại chúng, giáo dục hoặc dự án công. Cần kiểm chứng lời hứa bằng nguồn lực thật trước khi công bố rộng.",
   "Họ nồng nhiệt và tự hào về người thân, nhưng đôi khi vô tình đặt kỳ vọng quá cao. Ghi nhận nỗ lực hiện tại quan trọng hơn thúc người khác thành phiên bản mình muốn.",
   "Ví dụ: Bính Thìn tuyên bố mục tiêu tăng gấp đôi; hãy công bố cùng kế hoạch tuyển người, ngân sách và mốc kiểm tra đầu tiên."
  ],
  /* 54 Đinh Tỵ */ [
   "Đinh Tỵ là ngọn lửa soi trong chỗ kín: tập trung, trực giác tốt và có khả năng nhìn ra động cơ phía sau lời nói.",
   "Hợp điều tra, tư vấn, y sinh, chiến lược hoặc nghề cần tập trung sâu. Cần có đồng nghiệp phản biện để trực giác được thử bằng góc nhìn khác.",
   "Họ gắn bó sâu nhưng rất sợ bị phản bội. Thỏa thuận rõ về riêng tư và ranh giới sẽ lành mạnh hơn kiểm tra lẫn nhau.",
   "Ví dụ: Đinh Tỵ nhận ra khách hàng không nói hết vấn đề; đặt câu hỏi mở và giữ im lặng đủ lâu sẽ hiệu quả hơn ép họ trả lời."
  ],
  /* 55 Mậu Ngọ */ [
   "Mậu Ngọ có năng lượng di chuyển nhưng vẫn muốn tạo thành quả nhìn thấy được. Họ thích tự tay biến ý tưởng thành nơi chốn hoặc hoạt động cụ thể.",
   "Hợp tổ chức sự kiện, xây dựng, bán lẻ hoặc vận hành chuỗi. Một ngân sách chặn trên giúp quyết định nhanh mà không làm dòng tiền hụt bất ngờ.",
   "Họ hào sảng, thích đưa người thân đi trải nghiệm. Cần thống nhất mức chi và thời gian nghỉ, tránh niềm vui của mình thành áp lực của người khác.",
   "Ví dụ: Mậu Ngọ muốn mở quán lưu động; thử ba cuối tuần với thiết bị thuê sẽ cho dữ liệu trước khi mua xe riêng."
  ],
  /* 56 Kỷ Mùi */ [
   "Kỷ Mùi biết nuôi dưỡng không gian chung bằng việc nhỏ và đều. Họ thường là người giữ nhịp để một nhóm không quên yếu tố con người.",
   "Hợp nhân sự, giáo dục, chăm sóc, nông nghiệp hoặc nội dung. Hãy đo cả kết quả, không chỉ cảm giác mọi người hài lòng.",
   "Họ quan tâm sâu nhưng dễ nhận trách nhiệm cảm xúc thay người khác. Đồng hành không có nghĩa là phải giải quyết mọi vấn đề hộ họ.",
   "Ví dụ: Kỷ Mùi thấy thành viên xuống tinh thần và nhận bớt việc; nên cùng họ lập kế hoạch trở lại thay vì gánh vô thời hạn."
  ],
  /* 57 Canh Thân */ [
   "Canh Thân nhanh, sắc và rất giỏi tháo nút thắt. Họ thích giải pháp gọn, đôi khi bỏ qua việc người khác cần thời gian để thích nghi.",
   "Hợp kỹ thuật, đàm phán, sửa lỗi hoặc tối ưu chi phí. Trước khi thay quy trình, nên cho đội thử và ghi câu hỏi thường gặp.",
   "Họ nói thẳng, thích sự thông minh và độc lập. Khi góp ý, giảm sắc độ câu chữ sẽ giữ nguyên hiệu quả mà không làm người nghe phòng thủ.",
   "Ví dụ: Canh Thân rút quy trình mười bước còn bốn; hãy kiểm tra với nhân viên mới để chắc rằng các bước bị bỏ thật sự không cần."
  ],
  /* 58 Tân Dậu */ [
   "Tân Dậu có cảm nhận mạnh về chuẩn mực, danh dự và chất lượng trình bày. Họ muốn kết quả vừa đúng bên trong vừa đẹp bên ngoài.",
   "Hợp thương hiệu, kiểm định, tài chính hoặc nghề cần uy tín cá nhân. Đừng để vẻ ngoài hoàn hảo che mất việc kiểm tra giá trị cốt lõi.",
   "Họ nghiêm túc với lời hứa và mong người khác cũng vậy. Khi ai đó sai, hãy nói điều cần sửa lần này thay vì gắn nhãn tính cách.",
   "Ví dụ: Tân Dậu chuẩn bị hồ sơ gọi vốn rất đẹp; trước buổi gặp cần dành thời gian kiểm chứng doanh thu và giả định tăng trưởng."
  ],
  /* 59 Nhâm Tuất */ [
   "Nhâm Tuất kết hợp lòng trung thành với khả năng nhìn nhiều phía. Họ muốn bảo vệ người của mình nhưng vẫn có thể thay đổi cách làm khi có dữ kiện mới.",
   "Hợp hòa giải, luật, quản trị rủi ro hoặc dẫn dắt cộng đồng. Ghi rõ nguyên tắc bất biến và phần có thể thương lượng giúp quyết định nhất quán.",
   "Họ đáng tin, thường là nơi người khác tìm đến lúc khó. Cần dành chỗ cho nhu cầu của mình, không chỉ làm người giải quyết khủng hoảng.",
   "Ví dụ: Nhâm Tuất đứng giữa tranh chấp gia đình; hãy cho từng bên nói riêng rồi chốt vấn đề cụ thể, tránh mang mọi mâu thuẫn cũ vào một cuộc họp."
  ],
  /* 60 Quý Hợi */ [
   "Quý Hợi sâu, rộng và dễ tiếp nhận nhiều kiểu người. Họ thường cảm được bầu không khí chung trước khi tìm ra lời phù hợp.",
   "Hợp ngoại giao, chăm sóc, nghiên cứu xã hội hoặc công việc kết nối nguồn lực. Chọn phạm vi rõ giúp lòng rộng không thành dàn trải.",
   "Họ chân thành, ít muốn tranh chấp và dễ cho thêm một cơ hội. Ranh giới cần được nói thành lời, nhất là với tiền bạc và thời gian.",
   "Ví dụ: Quý Hợi muốn hỗ trợ nhiều dự án cộng đồng; chọn một dự án chính mỗi quý sẽ tạo tác động rõ hơn chia nhỏ nguồn lực cho tất cả."
  ]
 ];
 var COLORS={Kim:'#e7dbb3',Mộc:'#9ec9a6',Thủy:'#a5c9f1',Hỏa:'#efb09d',Thổ:'#d7ba8b'};
 function esc(s){return String(s).replace(/[&<>"']/g,function(x){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x];});}
 function norm(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();}
 function record(k){
  if(!Number.isInteger(k)||k<0||k>59)return null;
  var ci=k%10,bi=k%12,ni=Math.floor(k/2),years=[];
  for(var y=1864+k;y<=2103;y+=60)years.push(y);
  return {index:k,stem:STEM[ci],branch:BRANCH[bi],name:STEM[ci]+' '+BRANCH[bi],animal:ANIMALS[bi],animalId:IDS[bi],yinYang:ci%2?'Âm':'Dương',stemElement:STEM_EL[ci],branchElement:BRANCH_EL[bi],napAm:NAMES[ni],element:ELEMENTS[ni],years:years,symbol:SYMBOLS[ni],stemStyle:STEM_STYLE[ci],animalStyle:ANIMAL_STYLE[bi],editorial:HG_EDITORIAL[k],knowledge_version:'hg-editorial-2026.10-v2'};
 }
 var ALL=Array.from({length:60},function(_,k){return record(k);});
 function fromLunarYear(y){return record(((y-1984)%60+60)%60);}
 function resolveDate(iso,convert){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))throw new Error('Vui lòng nhập ngày sinh đầy đủ.');
  var p=iso.split('-').map(Number),dt=new Date(Date.UTC(p[0],p[1]-1,p[2]));
  if(p[0]<1900||p[0]>2100||dt.getUTCFullYear()!==p[0]||dt.getUTCMonth()!==p[1]-1||dt.getUTCDate()!==p[2])throw new Error('Ngày không hợp lệ hoặc nằm ngoài khoảng 1900–2100.');
  if(typeof convert!=='function')throw new Error('Chưa có bộ chuyển đổi âm lịch.');
  var lunar=convert(p[2],p[1],p[0]);
  return {profile:fromLunarYear(lunar.year),lunar:lunar,solar:iso};
 }
 function factors(r){return [r.stem+' · '+r.yinYang+' '+r.stemElement,r.branch+' · '+r.animal+' · hành của chi '+r.branchElement,r.napAm+' · nạp âm '+r.element];}
 function image(r,cls){return '<img class="'+cls+'" src="'+global.TM_GUARDIANS[r.animalId]+'" alt="Linh thú '+r.animal+'" decoding="async" loading="lazy" width="768" height="768">';}
 function card(r){return '<button type="button" class="hg-card" data-hg-open="'+r.index+'" style="--hg-color:'+COLORS[r.element]+'">'+image(r,'hg-card-image')+'<span class="hg-card-copy"><b>'+esc(r.name)+'</b><span>'+esc(r.napAm)+'</span><small>'+r.yinYang+' · '+r.element+' · '+r.years.slice(-3).join(' / ')+'</small></span><span aria-hidden="true">↗</span></button>';}
 function animalHtml(id){
  var list=ALL.filter(function(r){return r.animalId===id;});
  return '<div class="block hg-animal-block"><div class="hg-section-title"><h3>5 Hoa Giáp của tuổi '+esc(list[0].branch)+'</h3><button type="button" class="icon-btn" data-hg-browse>Xem đủ 60 Hoa Giáp →</button></div><p>Cùng một con giáp có 5 tổ hợp Can Chi khác nhau. Chọn một mục để xem nạp âm, hình tượng và phần diễn giải riêng.</p><div class="hg-animal-list">'+list.map(card).join('')+'</div><p class="qual-note">Các năm trên là nhãn năm âm lịch tương ứng. Nếu sinh trước Tết, hãy tra bằng ngày sinh đầy đủ để xác định đúng năm âm lịch.</p></div>';
 }
 function detail(r,context){
  var n=r.symbol,e=r.editorial||[];
  var birth=context?'<p class="hg-date-match">Ngày sinh '+esc(context.solar)+' → âm lịch '+context.lunar.day+'/'+context.lunar.month+'/'+context.lunar.year+' → <b>'+esc(r.name)+'</b>.</p>':'';
  return '<article class="hg-detail-card" style="--hg-color:'+COLORS[r.element]+'"><button type="button" class="back-link" data-hg-list>← Danh sách 60 Hoa Giáp</button><div class="hg-detail-hero">'+image(r,'hg-detail-image')+'<div><span class="hg-eyebrow">Hồ sơ Hoa Giáp · '+(r.index+1)+'/60</span><h3 tabindex="-1" id="hgDetailTitle">'+esc(r.name)+'</h3><p>'+r.napAm+' · '+r.yinYang+' · tuổi '+r.branch+'</p><span class="hg-tag">Biểu tượng văn hóa · không phải lá số an sao</span></div></div>'+birth+
   '<section class="hg-facts"><h4>Dữ kiện & quy ước truyền thống</h4><dl><div><dt>Thiên Can</dt><dd>'+r.stem+' · '+r.stemElement+'</dd></div><div><dt>Địa Chi</dt><dd>'+r.branch+' · '+r.animal+' · '+r.branchElement+'</dd></div><div><dt>Âm / Dương</dt><dd>'+r.yinYang+'</dd></div><div><dt>Nạp âm</dt><dd>'+r.napAm+' · '+r.element+'</dd></div><div><dt>Năm âm lịch tương ứng</dt><dd>'+r.years.join(', ')+'</dd></div><div><dt>Hình tượng nạp âm</dt><dd>'+esc(n[0])+'</dd></div></dl><p class="qual-note">Hành của Can, hành của Chi và hành nạp âm là ba thuộc tính khác nhau. Không dùng riêng năm dương lịch để kết luận tuổi khi chưa đối chiếu ngày sinh.</p></section>'+
   '<section class="hg-reading"><h4>Diễn giải dễ hiểu — biên soạn riêng cho '+esc(r.name)+'</h4><p class="qual-note">Nội dung dưới dùng Can, Chi và nạp âm làm chất liệu văn hóa để tự quan sát; không khẳng định tính cách hoặc dự đoán tương lai của một người.</p><div class="hg-reading-grid">'+
   '<div><h5>Chân dung gợi ý</h5><p>'+esc(e[0]||n[1])+'</p></div>'+
   '<div><h5>Hình tượng '+r.napAm+'</h5><p>'+esc(n[1])+'</p><p>'+esc(n[2])+'</p></div>'+
   '<div><h5>Công việc & cách dùng nguồn lực</h5><p>'+esc(e[1]||n[2])+'</p></div>'+
   '<div><h5>Quan hệ & giao tiếp</h5><p>'+esc(e[2]||'Nói rõ mong đợi và kiểm tra lại điều mình đang suy đoán.')+'</p></div>'+
   '<div><h5>Ví dụ đời thường</h5><p>'+esc(e[3]||'Thử áp dụng một thay đổi nhỏ, quan sát kết quả rồi mới mở rộng.')+'</p></div>'+
   '<div><h5>Câu hỏi tự soi chiếu</h5><p>Trong hoàn cảnh hiện tại, phẩm chất nào của '+esc(r.name)+' đang hữu ích? Điều gì cần thêm dữ kiện, thêm giới hạn hoặc thêm sự phối hợp với người khác?</p></div></div></section>'+
   '<details class="hg-evidence"><summary>Vì sao có phần diễn giải này?</summary><p><b>Dữ kiện đầu vào:</b></p><ul>'+factors(r).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><p><b>Phương pháp:</b> mỗi Hoa Giáp có đoạn biên soạn riêng, dùng hình tượng Can, Chi và nạp âm để tạo câu hỏi tự quan sát; không ghép câu theo một văn mẫu chung. Không có điểm số, xác suất hay lời đoán vận. Hai người cùng Hoa Giáp không nhất thiết có cùng tính cách.</p><p><b>Giới hạn:</b> chưa dùng tháng, ngày, giờ sinh để an sao; không có Đại Hạn/Lưu Niên từ hồ sơ này. Không suy ra sức khỏe, tuổi thọ hoặc kết quả tài chính.</p></details>'+
   '<details class="hg-evidence"><summary>Nguồn & phiên bản nội dung</summary><p>HG-CYCLE-01: ghép tuần tự 10 Can với 12 Chi trong chu kỳ 60. HG-NAPAM-01: bảng 30 nạp âm truyền thống đang dùng trong ứng dụng.</p><p>Đối chiếu bảng tên gọi: <a href="https://locmenh.com/tra-cuu/hoa-giap" target="_blank" rel="noopener noreferrer">Lộc Mệnh · 60 Hoa Giáp</a> · <a href="https://amlichvietnam.vn/kien-thuc/lich-am/60-hoa-giap" target="_blank" rel="noopener noreferrer">Lịch Âm Việt Nam · Lục thập hoa giáp</a>.</p><p>Diễn giải biểu tượng do Thiên Mệnh biên soạn cho giao diện này, không trích nguyên bài nguồn và không gán cho một trường phái Tử Vi cụ thể. Phiên bản: '+r.knowledge_version+'.</p></details><div class="card-actions"><button type="button" class="btn ghost small" data-hg-export="'+r.index+'">Xuất hồ sơ Hoa Giáp</button><button type="button" class="icon-btn" data-hg-list>Tra mục khác</button></div></article>';
 }
 function find(q,element){q=norm(q).trim();return ALL.filter(function(r){return (!element||r.element===element)&&(!q||norm(r.name+' '+r.branch.replace('Tỵ','Tị')+' '+r.animal+' '+r.napAm+' '+r.years.join(' ')).indexOf(q)>=0);});}
 var selected=null;
 function show(k,context){
  var r=record(Number(k));if(!r)return;
  if(typeof global.goToTab==='function')global.goToTab('hoa-giap');
  global.scrollTo({top:0,behavior:'instant'});
  var list=document.getElementById('hgResults'),box=document.getElementById('hgDetail');
  if(!box)return;selected=r;list.hidden=true;box.hidden=false;box.dataset.entry=String(r.index);box.innerHTML=detail(r,context);
  requestAnimationFrame(function(){box.scrollIntoView({behavior:'instant',block:'start'});var title=document.getElementById('hgDetailTitle');if(title)title.focus({preventScroll:true});});
 }
 function browse(){
  if(typeof global.goToTab==='function')global.goToTab('hoa-giap');
  var list=document.getElementById('hgResults'),box=document.getElementById('hgDetail');if(!list||!box)return;
  box.hidden=true;list.hidden=false;
  var input=document.getElementById('hgSearch');if(input)input.focus({preventScroll:true});
 }
 function init(){
  var input=document.getElementById('hgSearch'),filter=document.getElementById('hgElement'),box=document.getElementById('hgResults'),counter=document.getElementById('hgCount');
  if(!box)return;
  function render(){var list=find(input.value,filter.value);box.innerHTML=list.length?list.map(card).join(''):'<p class="hg-empty">Chưa có kết quả phù hợp. Thử tên Can Chi hoặc nạp âm khác.</p>';counter.textContent=list.length+' / 60 Hoa Giáp';}
  input.addEventListener('input',render);filter.addEventListener('change',render);render();
  document.addEventListener('click',function(e){
   var open=e.target.closest('[data-hg-open]');if(open){show(open.dataset.hgOpen);return;}
   if(e.target.closest('[data-hg-browse]')||e.target.closest('[data-hg-list]')){browse();return;}
   var exp=e.target.closest('[data-hg-export]');
   if(exp&&typeof global.shareImage==='function'){
    var r=record(Number(exp.dataset.hgExport)),zd=global.ZODIAC&&global.ZODIAC.find(function(z){return z.id===r.animalId;});
    global.shareImage('Hồ Sơ Hoa Giáp',r.name+' · '+r.napAm,[r.yinYang+' · Can '+r.stemElement+' · Chi '+r.branchElement+' · Nạp âm '+r.element,'Năm âm lịch: '+r.years.join(', '),'Hình tượng: '+r.symbol[0],r.symbol[1],'Gợi ý tự quan sát: '+r.symbol[2],'Nội dung biểu tượng văn hóa, không phải lá số an sao hay dự đoán cá nhân.'],'hoa-giap-'+r.index+'.png',{mascots:zd?[zd]:[],caption:r.name+' · '+r.napAm});
   }
  });
  document.getElementById('hgBirthForm').addEventListener('submit',function(e){
   e.preventDefault();var err=document.getElementById('hgDateError');err.textContent='';
   try{var found=resolveDate(document.getElementById('hgBirthDate').value,global.solar2lunar);show(found.profile.index,found);}catch(ex){err.textContent=ex.message;}
  });
 }
 global.TM_HOA={all:ALL,record:record,fromLunarYear:fromLunarYear,resolveDate:resolveDate,find:find,animalHtml:animalHtml,detail:detail,show:show,browse:browse,init:init};
})(window);
