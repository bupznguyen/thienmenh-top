
    "use strict";

    /* ================= DỮ LIỆU 12 CON GIÁP ================= */
    /* scores theo thang truyền thống tham khảo: TD=tài lộc/công danh, TC=tình cảm, SK=sức khỏe, GD=gia đạo */
    var ZODIAC = [
      { id:"ty", name:"Tuổi Tý", animal:"Chuột", glyph:"🐭", canChi:"Tý", han:"子", element:"Thủy",
        years:[1936,1948,1960,1972,1984,1996,2008,2020],
        trait:"Thông minh, nhanh nhạy và cực kỳ giỏi quan sát. Người tuổi Tý có trực giác sắc bén về tiền bạc và cơ hội, tính cách hướng nội nhưng khi cần lại rất quyết đoán. Điểm yếu là đôi khi lo xa, tính toán quá nhiều khiến bỏ lỡ thời cơ.",
        career:"Hợp các nghề cần đầu óc phân tích và sự khéo léo: tài chính, kinh doanh, công nghệ, nghiên cứu. Tiền vận bình thường, trung vận từ 35–45 tuổi là giai đoạn bứt phá mạnh nhất, hậu vận sung túc nếu biết giữ tiền.",
        love:"Đào hoa nhưng kén chọn, yêu sâu đậm và chung thủy khi đã lập gia đình. Hợp nhất với tuổi Thìn và Thân (tam hợp), xung khắc với tuổi Ngọ.",
        health:"Cần chú ý thận, đường tiết niệu và giấc ngủ. Tránh thức khuya kéo dài, nên duy trì thói quen vận động nhẹ buổi sáng.",
        lucky:"Số 2, 3 · Màu xanh dương, vàng · Hướng Bắc",
        scores:{ td:82, tc:74, sk:68, gd:78 } },
      { id:"suu", name:"Tuổi Sửu", animal:"Trâu", glyph:"🐮", canChi:"Sửu", han:"丑", element:"Thổ",
        years:[1937,1949,1961,1973,1985,1997,2009,2021],
        trait:"Chăm chỉ, kiên nhẫn và đáng tin cậy bậc nhất trong 12 con giáp. Tuổi Sửu ít nói nhưng làm đâu chắc đó, sống có nguyên tắc và trách nhiệm. Đôi lúc hơi bảo thủ, chậm thay đổi trước cái mới.",
        career:"Thành công đến từ sự bền bỉ: hợp nông nghiệp, xây dựng, quản lý, kỹ thuật. Tài lộc tích lũy chậm mà chắc, càng về hậu vận càng vững vàng, ít khi trắng tay.",
        love:"Yêu chân thành, gia đình là trung tâm cuộc đời. Hợp nhất với tuổi Tỵ và Dậu (tam hợp), nên tránh tuổi Mùi vì dễ xung đột quan điểm.",
        health:"Chú ý dạ dày, hệ tiêu hóa và xương khớp. Nên ăn uống điều độ, tránh lao lực quá sức trong thời gian dài.",
        lucky:"Số 1, 9 · Màu đỏ, xanh lá · Hướng Nam",
        scores:{ td:78, tc:80, sk:72, gd:88 } },
      { id:"dan", name:"Tuổi Dần", animal:"Hổ", glyph:"🐯", canChi:"Dần", han:"寅", element:"Mộc",
        years:[1938,1950,1962,1974,1986,1998,2010,2022],
        trait:"Mạnh mẽ, dũng cảm và có khí chất lãnh đạo bẩm sinh. Tuổi Dần quyết đoán, dám nghĩ dám làm, không chịu khuất phục. Mặt trái là tính nóng và cái tôi lớn, dễ vướng thị phi nếu không tiết chế.",
        career:"Hợp vị trí quản lý, quân đội, kinh doanh lớn, chính trị. Sự nghiệp nhiều thăng trầm thời trẻ, từ trung vận trở đi uy danh và tài lộc đều đi lên rõ rệt.",
        love:"Yêu mãnh liệt, chiếm hữu cao, cần bạn đời biết nhường nhịn và tôn trọng không gian riêng. Hợp nhất với tuổi Ngọ và Tuất (tam hợp), kỵ tuổi Thân.",
        health:"Chú ý gan, huyết áp và các chấn thương do vận động mạnh. Nên học cách kiềm chế cảm xúc để bảo vệ tim mạch.",
        lucky:"Số 1, 3, 4 · Màu xanh lá, cam · Hướng Đông",
        scores:{ td:85, tc:70, sk:75, gd:72 } },
      { id:"mao", name:"Tuổi Mão", animal:"Mèo", glyph:"🐱", canChi:"Mão", han:"卯", element:"Mộc",
        years:[1939,1951,1963,1975,1987,1999,2011,2023],
        trait:"Dịu dàng, tinh tế và yêu hòa bình. Tuổi Mão có gu thẩm mỹ tốt, giao tiếp khéo léo, biết tránh xung đột một cách thông minh. Điểm yếu là đôi khi thiếu quyết đoán và ngại rủi ro.",
        career:"Hợp nghệ thuật, thiết kế, ngoại giao, giáo dục, dịch vụ. Tài lộc đến đều đặn nhờ quan hệ tốt; trung vận có quý nhân phù trợ, hậu vận an nhàn.",
        love:"Lãng mạn và chung thủy, là mẫu bạn đời lý tưởng của nhiều người. Hợp nhất với tuổi Hợi và Mùi (tam hợp), nên cẩn trọng với tuổi Dậu.",
        health:"Chú ý hệ hô hấp, dị ứng và tinh thần căng thẳng. Nên dành thời gian cho thiên nhiên và các hoạt động thư giãn.",
        lucky:"Số 3, 4, 6 · Màu hồng, tím, xanh dương · Hướng Đông",
        scores:{ td:74, tc:86, sk:70, gd:84 } },
      { id:"thin", name:"Tuổi Thìn", animal:"Rồng", glyph:"🐲", canChi:"Thìn", han:"辰", element:"Thổ",
        years:[1940,1952,1964,1976,1988,2000,2012,2024],
        trait:"Uy nghi, tham vọng và tràn đầy năng lượng. Tuổi Thìn sinh ra để làm việc lớn, tự tin và có sức hút đặc biệt với đám đông. Cần đề phòng tính tự cao và nóng vội trong các quyết định quan trọng.",
        career:"Là con giáp có vận sự nghiệp sáng nhất: hợp lãnh đạo, khởi nghiệp, bất động sản, chính trị. Thời trẻ gặp thử thách để rèn giũa, trung vận thăng hoa, danh vọng và tài lộc song toàn.",
        love:"Đào hoa, tiêu chuẩn cao, kết hôn muộn thường hạnh phúc hơn. Hợp nhất với tuổi Tý và Thân (tam hợp), xung với tuổi Tuất.",
        health:"Nhìn chung thể chất tốt; chú ý tiêu hóa và huyết áp khi bước vào trung niên. Tránh ôm đồm quá nhiều việc cùng lúc.",
        lucky:"Số 1, 6, 7 · Màu vàng, bạc · Hướng Tây",
        scores:{ td:92, tc:72, sk:80, gd:76 } },
      { id:"ti", name:"Tuổi Tỵ", animal:"Rắn", glyph:"🐍", canChi:"Tỵ", han:"巳", element:"Hỏa",
        years:[1941,1953,1965,1977,1989,2001,2013,2025],
        trait:"Sâu sắc, bí ẩn và có trực giác gần như siêu nhiên. Tuổi Tỵ ít khi bộc lộ hết suy nghĩ, hành động thận trọng nhưng cực kỳ chính xác. Đôi lúc đa nghi và khó tin người.",
        career:"Hợp nghiên cứu, tài chính, đầu tư, tâm lý học, y học. Tiền bạc đến từ trí tuệ hơn là sức lực; càng trưởng thành càng giàu có, hậu vận viên mãn.",
        love:"Yêu kín đáo nhưng sâu đậm, ghen ngầm. Hợp nhất với tuổi Sửu và Dậu (tam hợp), kỵ tuổi Hợi vì tính cách trái ngược.",
        health:"Chú ý tim mạch, huyết áp và hệ thần kinh. Nên thiền định hoặc tập yoga để cân bằng tâm trí.",
        lucky:"Số 2, 8, 9 · Màu đỏ, vàng nhạt · Hướng Nam",
        scores:{ td:84, tc:76, sk:66, gd:74 } },
      { id:"ngo", name:"Tuổi Ngọ", animal:"Ngựa", glyph:"🐴", canChi:"Ngọ", han:"午", element:"Hỏa",
        years:[1942,1954,1966,1978,1990,2002,2014,2026],
        trait:"Phóng khoáng, nhiệt huyết và yêu tự do. Tuổi Ngọ nhanh nhẹn, hài hước, đi đến đâu cũng mang theo năng lượng tích cực. Điểm yếu là thiếu kiên nhẫn, dễ chán khi công việc lặp lại.",
        career:"Hợp du lịch, truyền thông, thể thao, kinh doanh tự do. Sự nghiệp lên nhanh nhưng cũng dễ biến động; biết dừng đúng lúc và tích lũy thì hậu vận rất tốt.",
        love:"Đào hoa, yêu nhanh và cuồng nhiệt, cần bạn đời hiểu tính bay nhảy. Hợp nhất với tuổi Dần và Tuất (tam hợp), xung khắc tuổi Tý.",
        health:"Thể chất khỏe; chú ý tim mạch và các bệnh do lao lực, di chuyển nhiều. Nên ngủ đủ giấc.",
        lucky:"Số 2, 3, 7 · Màu vàng, xanh lá · Hướng Nam",
        scores:{ td:80, tc:82, sk:78, gd:70 } },
      { id:"mui", name:"Tuổi Mùi", animal:"Dê", glyph:"🐐", canChi:"Mùi", han:"未", element:"Thổ",
        years:[1943,1955,1967,1979,1991,2003,2015,2027],
        trait:"Hiền lành, giàu lòng trắc ẩn và có tâm hồn nghệ sĩ. Tuổi Mùi sống tình cảm, ghét xung đột, luôn nghĩ cho người khác trước bản thân. Cần mạnh mẽ hơn để không bị lợi dụng lòng tốt.",
        career:"Hợp nghệ thuật, chăm sóc, giáo dục, xã hội. Tài lộc ở mức khá, hay có lộc bất ngờ từ người thân, bạn bè; hậu vận bình yên, ít sóng gió.",
        love:"Chung thủy, mơ về một tổ ấm êm đềm và thường được toại nguyện. Hợp nhất với tuổi Hợi và Mão (tam hợp), nên tránh tuổi Sửu.",
        health:"Chú ý dạ dày, hệ miễn dịch và tâm trạng. Tránh ôm nỗi buồn một mình, nên chia sẻ với người tin cậy.",
        lucky:"Số 2, 7 · Màu xanh lá, đỏ, tím · Hướng Nam",
        scores:{ td:70, tc:88, sk:64, gd:90 } },
      { id:"than", name:"Tuổi Thân", animal:"Khỉ", glyph:"🐵", canChi:"Thân", han:"申", element:"Kim",
        years:[1944,1956,1968,1980,1992,2004,2016,2028],
        trait:"Lanh lợi, hài hước và ứng biến nhanh bậc nhất. Tuổi Thân giỏi xã giao, nhiều tài lẻ, luôn tìm ra lối đi riêng trong khó khăn. Đôi khi hơi nghịch ngợm và thiếu kiên trì với việc dài hạn.",
        career:"Hợp kinh doanh, marketing, giải trí, công nghệ. Cơ hội đến liên tục, biết chọn lọc thì trung vận phát đạt lớn; tiền bạc vào ra nhanh nên cần kế hoạch tiết kiệm.",
        love:"Thu hút, vui tính, yêu đương sôi nổi nhưng cần thời gian mới ổn định. Hợp nhất với tuổi Tý và Thìn (tam hợp), kỵ tuổi Dần.",
        health:"Chú ý hệ thần kinh, vai gáy và mắt do làm việc trí óc nhiều. Nên vận động ngoài trời thường xuyên.",
        lucky:"Số 4, 9 · Màu trắng, vàng · Hướng Tây",
        scores:{ td:83, tc:78, sk:71, gd:73 } },
      { id:"dau", name:"Tuổi Dậu", animal:"Gà", glyph:"🐔", canChi:"Dậu", han:"酉", element:"Kim",
        years:[1945,1957,1969,1981,1993,2005,2017,2029],
        trait:"Cẩn thận, sắc sảo và có óc tổ chức. Tuổi Dậu chú trọng hình thức, làm việc có kế hoạch, mắt nhìn chi tiết rất tinh. Mặt trái là hay phê phán và cầu toàn quá mức.",
        career:"Hợp kế toán, kiểm toán, y tế, quản trị, thời trang. Tài lộc ổn định nhờ tính toán giỏi; trung vận là thời kỳ tích lũy mạnh nhất, hậu vận dư dả.",
        love:"Yêu nghiêm túc, đặt tiêu chuẩn cao cho bạn đời. Hợp nhất với tuổi Sửu và Tỵ (tam hợp), nên cẩn trọng với tuổi Mão.",
        health:"Chú ý hô hấp, da và hệ tiêu hóa. Nên hạn chế thức khuya và đồ ăn cay nóng.",
        lucky:"Số 5, 7, 8 · Màu vàng, nâu · Hướng Tây",
        scores:{ td:79, tc:73, sk:69, gd:77 } },
      { id:"tuat", name:"Tuổi Tuất", animal:"Chó", glyph:"🐶", canChi:"Tuất", han:"戌", element:"Thổ",
        years:[1946,1958,1970,1982,1994,2006,2018,2030],
        trait:"Trung thành, chính trực và giàu tinh thần nghĩa hiệp. Tuổi Tuất là người bạn đáng tin nhất, luôn bảo vệ người thân. Đôi khi lo lắng thái quá và khó mở lòng với người lạ.",
        career:"Hợp luật pháp, an ninh, y tế, công tác xã hội. Sự nghiệp đi lên chậm mà chắc nhờ uy tín; càng lớn tuổi càng được trọng dụng, hậu vận an ổn.",
        love:"Một khi đã yêu là chung thủy tuyệt đối, gia đình hòa thuận. Hợp nhất với tuổi Dần và Ngọ (tam hợp), xung với tuổi Thìn.",
        health:"Chú ý dạ dày, khớp và tinh thần lo âu. Nên tập thể dục đều đặn và giữ nhịp sinh hoạt ổn định.",
        lucky:"Số 3, 4, 9 · Màu xanh lá, đỏ, tím · Hướng Đông",
        scores:{ td:76, tc:84, sk:73, gd:86 } },
      { id:"hoi", name:"Tuổi Hợi", animal:"Heo", glyph:"🐷", canChi:"Hợi", han:"亥", element:"Thủy",
        years:[1947,1959,1971,1983,1995,2007,2019,2031],
        trait:"Hiền hậu, hào phóng và có phúc khí dồi dào. Tuổi Hợi sống lạc quan, biết hưởng thụ, đối xử tốt với mọi người nên hay gặp may mắn bất ngờ. Cần tránh quá tin người trong chuyện tiền bạc.",
        career:"Hợp ẩm thực, dịch vụ, tài chính, bất động sản. Tài lộc thuộc nhóm tốt nhất 12 con giáp: tiền đến đều, hậu vận sung túc, con cháu đề huề.",
        love:"Chân thành, lãng mạn, hôn nhân thường êm ấm hạnh phúc. Hợp nhất với tuổi Mão và Mùi (tam hợp), nên cẩn trọng với tuổi Tỵ.",
        health:"Chú ý cân nặng, gan và đường huyết do tính thích ăn ngon. Nên kiểm soát khẩu phần và vận động nhẹ mỗi ngày.",
        lucky:"Số 2, 5, 8 · Màu vàng, xám, nâu · Hướng Bắc",
        scores:{ td:86, tc:85, sk:67, gd:89 } }
    ];

    /* ============ HỒ SƠ CẤU TRÚC 12 CON GIÁP (V6, mục J) ============
       Mỗi con giáp có hồ sơ riêng theo mẫu: bản sắc cốt lõi · sự nghiệp ·
       tài chính · tình cảm · gia đạo — chưng cất từ phần luận giải truyền
       thống của chính con giáp đó, không dùng một văn mẫu chung. */
    var ZPRO = {
      ty:{ strong:"Nhanh nhạy, quan sát tinh, trực giác tốt về cơ hội và tiền bạc.", shadow:"Dễ lo xa, tính toán quá nhiều nên đôi khi bỏ lỡ thời cơ.", pressure:"Thu mình lại để phân tích; càng bị dồn càng cần không gian yên tĩnh.", comm:"Kín đáo, nói ít nhưng trúng ý; thích trao đổi một-một hơn đám đông.", env:"Môi trường cần phân tích, dữ liệu và sự khéo léo: tài chính, công nghệ, nghiên cứu.", work:"Làm việc độc lập tốt, lập kế hoạch kỹ trước khi hành động.", lead:"Lãnh đạo bằng chiến lược và thông tin hơn là hô hào.", risk:"Dễ ôm việc vì cầu toàn; cần học cách ủy quyền.", money:"Thái độ thận trọng, giỏi tích lũy dần và nhận ra cơ hội sớm.", mStrong:"Giữ tiền tốt, ít tiêu bốc đồng.", mWatch:"Đừng để nỗi lo thiếu an toàn khiến bạn bỏ lỡ khoản đầu tư hợp lý.", loveStyle:"Yêu kín đáo, thể hiện bằng sự chăm sóc và chu cấp thiết thực.", loveNeed:"Cần cảm giác an toàn và một người đáng tin tuyệt đối.", loveFriction:"Dễ ghen ngầm và suy diễn khi đối phương im lặng.", family:"Là người lo xa cho cả nhà: thường âm thầm chuẩn bị tài chính và phương án dự phòng cho người thân." },
      suu:{ strong:"Kiên nhẫn, bền bỉ, đã hứa là làm đến nơi đến chốn.", shadow:"Bảo thủ, chậm đổi hướng kể cả khi hoàn cảnh đã khác.", pressure:"Im lặng chịu đựng và làm việc nhiều hơn; ít khi than thở.", comm:"Ít nói, chậm rãi, lời nói có trọng lượng vì hiếm khi nói thừa.", env:"Môi trường ổn định, quy củ, đề cao thâm niên và tay nghề: xây dựng, kỹ thuật, quản lý.", work:"Đều đặn, chắc chắn, hợp việc dài hạn hơn là chạy theo dự án ngắn.", lead:"Lãnh đạo bằng gương mẫu: làm trước, nói sau.", risk:"Ngại thay đổi công cụ và quy trình mới; dễ kiệt sức vì ôm việc.", money:"Tích lũy chậm mà chắc; tiêu tiền cho những thứ bền, dùng được lâu.", mStrong:"Kỷ luật tài chính cao, hiếm khi trắng tay.", mWatch:"Quá thận trọng có thể khiến tiền “đứng yên” quá lâu.", loveStyle:"Yêu bằng hành động: lo cho gia đình từng bữa ăn, giấc ngủ.", loveNeed:"Cần sự ổn định và tôn trọng nhịp sống chậm rãi của mình.", loveFriction:"Khó nói ra cảm xúc nên đối phương đôi khi thấy lạnh lùng.", family:"Trụ cột thầm lặng của gia đình; con cháu thường tìm đến khi cần điểm tựa vững." },
      dan:{ strong:"Quyết đoán, dũng cảm, khí chất dẫn đầu tự nhiên.", shadow:"Nóng tính và cái tôi lớn; dễ vướng thị phi khi tranh luận.", pressure:"Đối đầu trực diện; càng áp lực càng hành động mạnh.", comm:"Thẳng, nhanh, thích nói thẳng vào vấn đề.", env:"Môi trường có thử thách và quyền tự quyết: quản lý, kinh doanh lớn, khởi nghiệp.", work:"Thích việc lớn, chán việc lặp lại vụn vặt.", lead:"Lãnh đạo bằng uy phong và sự quyết liệt; cần người phó biết “hãm phanh”.", risk:"Quyết định lúc nóng giận là rủi ro lớn nhất.", money:"Kiếm được nhiều nhưng cũng tiêu mạnh cho thể diện và trải nghiệm.", mStrong:"Dám đầu tư vào cơ hội lớn.", mWatch:"Cần quỹ dự phòng riêng trước khi mở rộng.", loveStyle:"Yêu mãnh liệt, chủ động theo đuổi và bảo vệ người mình thương.", loveNeed:"Cần được tôn trọng không gian riêng và vị thế.", loveFriction:"Tính chiếm hữu và nóng nảy khi ghen.", family:"Thích quyết định việc lớn trong nhà; hợp làm người đại diện gia đình đối ngoại." },
      mao:{ strong:"Tinh tế, khéo giao tiếp, gu thẩm mỹ tốt và biết tránh xung đột.", shadow:"Đôi khi thiếu quyết đoán, ngại rủi ro nên chậm nắm cơ hội.", pressure:"Rút lui để lấy lại cân bằng; không hợp bị dồn ép trực diện.", comm:"Mềm mỏng, biết lắng nghe, giỏi hòa giải.", env:"Môi trường đề cao thẩm mỹ và quan hệ: nghệ thuật, thiết kế, ngoại giao, dịch vụ.", work:"Làm việc theo cảm hứng có tổ chức; hợp việc cần sự tỉ mỉ, tinh tế.", lead:"Lãnh đạo bằng thuyết phục và tạo đồng thuận.", risk:"Trì hoãn quyết định khó; dễ né tránh cuộc nói chuyện cần thiết.", money:"Tiêu tiền cho chất lượng sống và cái đẹp; nhìn chung biết cân đối.", mStrong:"Thu nhập đều nhờ quan hệ tốt và uy tín mềm.", mWatch:"Dễ cả nể mà cho vay / bảo lãnh thay người khác.", loveStyle:"Lãng mạn, tinh tế, chăm chút từng chi tiết nhỏ cho người thương.", loveNeed:"Cần sự dịu dàng và một tổ ấm yên bình, ít sóng gió.", loveFriction:"Hay giữ ấm ức trong lòng thay vì nói thẳng.", family:"Là “keo mềm” của gia đình: người hòa giải các thế hệ với nhau." },
      thin:{ strong:"Tự tin, tham vọng, năng lượng lớn và sức hút với đám đông.", shadow:"Dễ tự cao và nóng vội trong quyết định quan trọng.", pressure:"Tăng tốc và mở rộng mặt trận thay vì thu hẹp.", comm:"Hào sảng, thích nói chuyện lớn, truyền cảm hứng tốt.", env:"Nơi có sân khấu và tầm ảnh hưởng: lãnh đạo, khởi nghiệp, bất động sản.", work:"Hợp việc mở đường, đặt tầm nhìn; việc vận hành chi tiết nên giao người khác.", lead:"Lãnh đạo bằng tầm nhìn và khí thế.", risk:"Ôm đồm quá nhiều mặt trận cùng lúc.", money:"Kiếm tiền gắn với danh tiếng và quy mô; dòng tiền thường lớn.", mStrong:"Dám nghĩ lớn về tài chính.", mWatch:"Tránh đầu tư theo cảm xúc và lời rủ rê lúc đang hưng phấn.", loveStyle:"Tiêu chuẩn cao, yêu người khiến mình tự hào; đào hoa.", loveNeed:"Cần được ngưỡng mộ và tôn trọng tham vọng.", loveFriction:"Cái tôi lớn khiến việc nói lời xin lỗi trở nên khó khăn.", family:"Thường là người “nâng tầm” của gia đình: kỳ vọng cao với con cháu nhưng cũng che chở mạnh." },
      ti:{ strong:"Sâu sắc, thận trọng, trực giác mạnh và độ chính xác cao.", shadow:"Đa nghi, khó tin người, giữ kín cảm xúc quá mức.", pressure:"Im lặng quan sát rất lâu rồi mới ra quyết định dứt khoát.", comm:"Ít lời, chọn lọc; mỗi câu nói thường có chủ đích.", env:"Môi trường cần chiều sâu và độc lập: nghiên cứu, đầu tư, phân tích, tâm lý.", work:"Làm việc âm thầm, hiệu quả cao khi được tự chủ.", lead:"Lãnh đạo bằng mưu lược và sự chuẩn bị kỹ.", risk:"Bỏ lỡ cơ hội vì chờ “chắc chắn tuyệt đối”.", money:"Kiếm tiền bằng trí tuệ hơn sức lực; giỏi chờ thời điểm.", mStrong:"Kiên nhẫn với khoản đầu tư dài hạn.", mWatch:"Đừng để sự đa nghi làm mất đối tác tốt.", loveStyle:"Yêu kín đáo nhưng sâu đậm, quan tâm bằng cách âm thầm lo liệu.", loveNeed:"Cần lòng tin tuyệt đối và sự riêng tư được tôn trọng.", loveFriction:"Ghen ngầm và khó mở lời khi tổn thương.", family:"Ít phô trương tình cảm nhưng là người lo việc lớn, việc khó cho gia đình." },
      ngo:{ strong:"Nhiệt huyết, phóng khoáng, phản ứng nhanh và giàu năng lượng.", shadow:"Thiếu kiên nhẫn, dễ chán việc lặp lại, quyết định theo hứng.", pressure:"Cần vận động và thay đổi không gian để xả áp lực.", comm:"Hài hước, cởi mở, kết bạn nhanh ở mọi môi trường.", env:"Môi trường năng động, nhiều di chuyển: truyền thông, du lịch, kinh doanh tự do.", work:"Bùng nổ theo đợt; hợp dự án ngắn, nhịp nhanh.", lead:"Lãnh đạo bằng cảm hứng và tốc độ.", risk:"Bắt đầu nhiều hơn hoàn thành; cần người đồng hành giữ nhịp.", money:"Kiếm nhanh, tiêu cũng nhanh cho trải nghiệm và bạn bè.", mStrong:"Nhiều nguồn thu nhờ quan hệ rộng.", mWatch:"Phải tự động hóa tiết kiệm, đừng trông vào ý chí.", loveStyle:"Yêu nhanh, cuồng nhiệt, thích cảm giác mới mẻ trong tình cảm.", loveNeed:"Cần tự do và một người bạn đời không kiểm soát.", loveFriction:"Dễ nguội khi mối quan hệ trở nên quá đều đặn.", family:"Mang tiếng cười và năng lượng về nhà; thích đưa gia đình đi trải nghiệm." },
      mui:{ strong:"Hiền lành, giàu lòng trắc ẩn, có tâm hồn nghệ sĩ.", shadow:"Dễ bị lợi dụng lòng tốt, ngại nói “không”.", pressure:"Cần được lắng nghe và vỗ về; tránh đối đầu trực diện.", comm:"Nhẹ nhàng, biết đặt mình vào vị trí người khác.", env:"Môi trường nhân văn, ít cạnh tranh khốc liệt: nghệ thuật, giáo dục, chăm sóc, xã hội.", work:"Làm tốt khi được tin tưởng và có không gian sáng tạo.", lead:"Lãnh đạo bằng sự quan tâm; hợp vai trò chăm sóc đội nhóm.", risk:"Ôm việc của người khác về mình.", money:"Tiêu tiền vì người thân nhiều hơn vì mình.", mStrong:"Hay có lộc bất ngờ từ quan hệ thân tình.", mWatch:"Cần ranh giới rõ ràng trong chuyện tiền bạc giúp đỡ.", loveStyle:"Chung thủy, mơ về tổ ấm êm đềm và chăm sóc tỉ mỉ.", loveNeed:"Cần sự dịu dàng, ổn định cảm xúc từ bạn đời.", loveFriction:"Hay nhường nhịn quá mức rồi tích tụ buồn bực.", family:"Trung tâm cảm xúc của gia đình; nhớ hết ngày giỗ, ngày sinh của mọi người." },
      than:{ strong:"Lanh lợi, ứng biến nhanh, giỏi xã giao và nhiều tài lẻ.", shadow:"Thiếu kiên trì với việc dài hạn, đôi khi đùa quá đà.", pressure:"Tìm lối đi vòng thông minh thay vì đối đầu.", comm:"Hoạt ngôn, hài hước, giỏi phá băng không khí.", env:"Môi trường biến động nhanh: kinh doanh, marketing, giải trí, công nghệ.", work:"Hợp việc cần ý tưởng và xử lý tình huống hơn là quy trình cứng.", lead:"Lãnh đạo bằng sự linh hoạt và mạng lưới quan hệ.", risk:"Ôm nhiều cơ hội cùng lúc dẫn đến dàn trải.", money:"Tiền vào ra nhanh; hợp nhiều nguồn thu nhỏ.", mStrong:"Nhạy với xu hướng kiếm tiền mới.", mWatch:"Cần kế hoạch tiết kiệm cố định hằng tháng.", loveStyle:"Vui tính, thu hút; cần thời gian mới thật sự ổn định.", loveNeed:"Cần một người bạn đời cũng là bạn chơi được.", loveFriction:"Dễ bị hiểu lầm là thiếu nghiêm túc.", family:"Cây hài của gia đình; giỏi kết nối các thành viên xa nhau." },
      dau:{ strong:"Cẩn thận, sắc sảo, mắt nhìn chi tiết và óc tổ chức tốt.", shadow:"Cầu toàn và hay phê phán khiến người khác áp lực.", pressure:"Lập danh sách, rà soát lại từng chi tiết để lấy lại kiểm soát.", comm:"Thẳng thắn, chú trọng sự chính xác trong lời nói.", env:"Môi trường cần độ chính xác: kế toán, kiểm toán, y tế, quản trị, thời trang.", work:"Làm việc có kế hoạch, ghét sự cẩu thả.", lead:"Lãnh đạo bằng tiêu chuẩn và quy trình rõ ràng.", risk:"Soi chi tiết quá lâu làm chậm tiến độ chung.", money:"Tính toán giỏi, tích lũy ổn định theo kế hoạch.", mStrong:"Ít khi mua sắm bốc đồng.", mWatch:"Đừng để tính cầu toàn làm lỡ thương vụ tốt.", loveStyle:"Yêu nghiêm túc, tiêu chuẩn cao, quan tâm bằng sự chu đáo.", loveNeed:"Cần bạn đời gọn gàng trong cả lời hứa lẫn việc nhà.", loveFriction:"Hay nhắc lỗi cũ và góp ý vào lúc không phù hợp.", family:"Người giữ nền nếp và sổ sách của gia đình; lễ tết thường do tuổi Dậu quán xuyến." },
      tuat:{ strong:"Trung thành, chính trực, đáng tin và giàu tinh thần nghĩa hiệp.", shadow:"Lo lắng thái quá, khó mở lòng với người lạ.", pressure:"Càng lo càng muốn kiểm soát và chuẩn bị phương án xấu nhất.", comm:"Chân thành, ít vòng vo; đã nói là giữ lời.", env:"Môi trường đề cao uy tín và trách nhiệm: luật pháp, an ninh, y tế, công tác xã hội.", work:"Đi lên chậm mà chắc nhờ uy tín tích lũy.", lead:"Lãnh đạo bằng sự công bằng và bảo vệ người dưới.", risk:"Khó tin tưởng nên chậm ủy quyền.", money:"Tiêu dùng có nguyên tắc, ưu tiên an toàn cho gia đình.", mStrong:"Hiếm khi dính vào đầu tư mạo hiểm.", mWatch:"Đừng để nỗi lo tài chính làm mất ngủ triền miên.", loveStyle:"Đã yêu là chung thủy tuyệt đối, bảo vệ gia đình đến cùng.", loveNeed:"Cần sự trung thực và nhất quán từ bạn đời.", loveFriction:"Hay lo xa thay cho cả hai, dễ tạo cảm giác nặng nề.", family:"Người gác cổng của gia đình: ai gặp khó cũng tìm đến tuổi Tuất đầu tiên." },
      hoi:{ strong:"Hiền hậu, hào phóng, lạc quan và có phúc khí trong quan hệ.", shadow:"Quá tin người, nhất là trong chuyện tiền bạc.", pressure:"Tìm đến ăn ngon, bạn tốt và giấc ngủ để hồi phục.", comm:"Dễ gần, ít để bụng, nói chuyện thoải mái.", env:"Môi trường dịch vụ, con người: ẩm thực, tài chính, bất động sản, dịch vụ.", work:"Làm việc hiệu quả khi tinh thần thoải mái.", lead:"Lãnh đạo bằng sự hào sảng và đãi ngộ tốt.", risk:"Cả nể trong hợp đồng và cho vay.", money:"Tiền đến đều; biết hưởng thụ nhưng cũng biết để dành khi có mục tiêu rõ.", mStrong:"Quan hệ rộng mang lại cơ hội tài chính tự nhiên.", mWatch:"Mọi khoản cho vay cần giấy tờ rõ ràng, kể cả với người thân.", loveStyle:"Chân thành, lãng mạn kiểu gần gũi; hôn nhân thường êm ấm.", loveNeed:"Cần sự ấm áp và những bữa cơm nhà đúng nghĩa.", loveFriction:"Ít khi xung đột, nhưng dễ xuề xòa cho qua chuyện cần nói rõ.", family:"Người giữ hòa khí và mâm cơm sum họp của cả nhà." }
    };
    /* Bản diễn giải dễ đọc, có tình huống cụ thể; không gắn nhãn tuyệt đối cho người đọc. */
    var ZODIAC_EDITORIAL = {
      ty:{core:"Tý thường để ý những chi tiết người khác bỏ qua và nhanh chóng nối chúng thành một phương án. Sự nhạy bén này hữu ích khi cần xoay xở, nhưng cũng dễ biến thành lo xa nếu mọi khả năng đều được nghĩ tới cùng lúc.",work:"Trong công việc, Tý hợp vai trò cần thu thập thông tin, tính chi phí hoặc phát hiện rủi ro sớm. Cách tiến bộ tốt nhất là chọn một ưu tiên rõ, thay vì giữ năm phương án dự phòng mà chưa bắt đầu phương án nào.",relation:"Tý quan tâm bằng việc nhớ điều nhỏ, chuẩn bị trước và âm thầm giúp đỡ. Khi bất an, nên hỏi thẳng thay vì tự ghép các dấu hiệu thành một câu chuyện chưa được kiểm chứng.",example:"Ví dụ: trước một chuyến đi nhóm, người tuổi Tý có thể là người kiểm tra vé, giờ xe và quỹ chung. Điểm cần nhớ là chia việc cho người khác, không tự ôm hết rồi mệt.",balance:"Một danh sách ba việc quan trọng trong ngày giúp đầu óc bớt chạy theo quá nhiều khả năng."},
      suu:{core:"Sửu tạo cảm giác vững vì đã nhận việc thì thường làm đến nơi đến chốn. Nhịp chậm không có nghĩa là thiếu năng lực; đó là cách họ kiểm tra nền móng trước khi đi xa.",work:"Sửu phát huy tốt ở dự án dài hơi, nơi chất lượng được tạo bằng kỷ luật hằng ngày. Khi quy trình cũ không còn hiệu quả, thử thay từng bước nhỏ sẽ dễ chịu hơn một cuộc đổi mới quá đột ngột.",relation:"Họ ít nói lời hoa mỹ nhưng thường thể hiện tình cảm qua việc sửa đồ, đưa đón hoặc lo bữa ăn. Người thân nên nói rõ điều mình cần, vì Sửu không phải lúc nào cũng đoán được cảm xúc phía sau sự im lặng.",example:"Ví dụ: trong một nhóm mở cửa hàng, Sửu có thể kiên trì theo dõi kho và dòng tiền suốt nhiều tháng. Một buổi rà soát định kỳ giúp họ biết lúc nào nên bỏ cách làm không còn phù hợp.",balance:"Nghỉ đúng giờ cũng là một phần của trách nhiệm; bền bỉ không đồng nghĩa với làm thay tất cả mọi người."},
      dan:{core:"Dần dễ bước lên trước khi tình huống cần người quyết định. Lòng can đảm giúp họ mở đường, còn bài học quan trọng là phân biệt giữa dẫn dắt và áp đặt.",work:"Dần hợp môi trường có thử thách, quyền chủ động và kết quả đo được. Trước quyết định lớn, một khoảng dừng ngắn để nghe ý kiến trái chiều thường giúp sức mạnh của họ đi đúng hướng.",relation:"Họ bảo vệ người thân rất mạnh và muốn tình cảm rõ ràng. Trong tranh luận, giảm âm lượng nhưng giữ nguyên thông điệp sẽ hiệu quả hơn việc cố thắng ngay tại chỗ.",example:"Ví dụ: khi dự án gặp sự cố, Dần có thể xung phong nói chuyện với khách hàng và nhận trách nhiệm. Sau đó nên cùng đội mổ xẻ nguyên nhân, thay vì tự mình xử lý mọi hậu quả.",balance:"Hoạt động thể chất, đi bộ nhanh hoặc chơi thể thao giúp xả bớt năng lượng trước một cuộc trao đổi khó."},
      mao:{core:"Mão nhạy với bầu không khí và biết chọn cách nói khiến người khác dễ nghe. Sự mềm mại là thế mạnh, miễn là không dùng nó để né mọi quyết định khó.",work:"Họ hợp việc cần thẩm mỹ, chăm sóc trải nghiệm hoặc hòa giải nhiều ý kiến. Đặt hạn chót cho chính mình giúp Mão chuyển từ cân nhắc sang hành động mà vẫn giữ được sự tinh tế.",relation:"Mão thường tạo cảm giác ấm áp bằng cử chỉ nhỏ và không gian dễ chịu. Khi có điều không ổn, nói sớm một câu cụ thể tốt hơn giữ im lặng cho đến lúc hụt hẫng tích tụ.",example:"Ví dụ: trong buổi họp có hai bên căng thẳng, Mão có thể tóm tắt điểm chung rồi đề xuất bước thử nhỏ. Sau cuộc họp, họ vẫn cần ghi rõ ai chịu trách nhiệm để sự hòa thuận không thay cho tiến độ.",balance:"Một góc yên tĩnh, thời gian với cây cối hoặc công việc thủ công thường giúp họ phục hồi sự tập trung."},
      thin:{core:"Thìn thường nhìn thấy bức tranh lớn và truyền được niềm tin rằng việc khó vẫn có thể làm. Sức hút mạnh nhất khi tầm nhìn đi kèm cam kết cụ thể và sự khiêm tốn với chi tiết.",work:"Thìn hợp khởi xướng, thuyết trình và kéo nguồn lực về cùng một mục tiêu. Họ nên chọn ít mặt trận hơn, giao quyền rõ hơn và chấp nhận rằng người khác có thể đạt kết quả bằng cách khác mình.",relation:"Họ rộng rãi, thích mang điều tốt đẹp đến cho người mình thương và cũng mong được ghi nhận. Một lời xin lỗi ngắn, đúng lúc giúp mối quan hệ bền hơn nhiều so với việc cố giữ hình ảnh luôn đúng.",example:"Ví dụ: khi tổ chức sự kiện, Thìn có thể đặt chủ đề, tìm đối tác và khiến cả đội hào hứng. Muốn sự kiện trơn tru, hãy để một người khác quản danh sách việc nhỏ và ngân sách.",balance:"Mỗi tuần dành một khoảng không có mục tiêu thành tích giúp năng lượng lớn không biến thành kiệt sức."},
      ti:{core:"Tỵ quan sát lâu, giữ thông tin kỹ và thường chỉ hành động khi đã thấy đường đi. Chiều sâu này tạo quyết định sắc, nhưng sự kín đáo quá mức có thể làm người khác không biết họ đang nghĩ gì.",work:"Họ hợp phân tích, nghiên cứu và những việc cần bảo mật hoặc chiến lược. Thay vì chờ chắc chắn tuyệt đối, Tỵ có thể đặt mốc: đủ 70% dữ kiện thì thử ở quy mô nhỏ.",relation:"Tỵ trân trọng lòng tin và không dễ mở cửa cho nhiều người. Khi nghi ngờ, hỏi một câu trung tính sẽ ít làm tổn thương hơn việc âm thầm kiểm tra đối phương.",example:"Ví dụ: trước khi ký hợp đồng, Tỵ có thể phát hiện điều khoản bất lợi mà cả nhóm lướt qua. Sau khi nêu rủi ro, nên kèm một phương án thay thế để cuộc trao đổi không dừng ở sự dè chừng.",balance:"Viết suy nghĩ ra giấy hoặc nói chuyện với một người tin cậy giúp giảm vòng lặp phân tích trong đầu."},
      ngo:{core:"Ngọ học nhanh qua trải nghiệm và thường mang năng lượng chuyển động vào căn phòng. Họ cần tự do để phát huy, đồng thời cần vài điểm neo để ý tưởng không dừng ở hứng khởi ban đầu.",work:"Ngọ hợp công việc có nhịp nhanh, giao tiếp và thay đổi bối cảnh. Chia dự án thành chặng ngắn với hạn hoàn thành rõ sẽ giúp họ tận dụng tốc độ mà vẫn về đích.",relation:"Họ yêu bằng sự nhiệt thành, rủ người thương đi trải nghiệm và nói chuyện cởi mở. Tự do lành mạnh nên đi cùng lịch hẹn và lời hứa cụ thể để người bên cạnh không cảm thấy bị bỏ lại.",example:"Ví dụ: Ngọ có thể rất giỏi mở một chiến dịch truyền thông và tạo không khí sôi nổi. Một bảng theo dõi đơn giản sẽ nhắc họ hoàn tất phần đo lường sau khi sự mới mẻ qua đi.",balance:"Đổi không gian làm việc hoặc vận động giữa ngày thường hiệu quả hơn cố ngồi yên khi đầu óc đã bão hòa."},
      mui:{core:"Mùi dễ nhận ra cảm xúc của người khác và thường muốn làm mọi người thấy được chăm sóc. Lòng tốt trở nên bền vững khi đi cùng ranh giới, để giúp đỡ không biến thành chịu đựng.",work:"Họ hợp môi trường nhân văn, sáng tạo và có sự tin tưởng. Khi được giao việc, Mùi nên thống nhất rõ phạm vi và thời hạn, tránh nhận thêm chỉ vì ngại làm người khác thất vọng.",relation:"Mùi tinh tế, nhớ ngày quan trọng và quan tâm bằng những điều nhỏ. Nói “mình cần” hoặc “mình không thể” là kỹ năng cần thiết để sự dịu dàng không tích thành ấm ức.",example:"Ví dụ: trong gia đình, Mùi có thể là người sắp xếp một bữa gặp mặt khiến ai cũng thoải mái. Họ nên nhờ mỗi người phụ một phần, thay vì tự chuẩn bị rồi lặng lẽ mệt.",balance:"Thời gian sáng tạo riêng — vẽ, nấu ăn, làm vườn — giúp họ phân biệt cảm xúc của mình với cảm xúc đang hấp thụ từ người khác."},
      than:{core:"Thân nhìn thấy nhiều đường vòng và xoay sở tốt khi kế hoạch đổi bất ngờ. Sự lanh lợi tạo cơ hội, còn tính nhất quán quyết định cơ hội ấy có thành kết quả hay không.",work:"Họ hợp xử lý tình huống, kết nối người và thử công cụ mới. Chọn một dự án chủ lực trong từng giai đoạn giúp Thân tránh rơi vào cảnh việc gì cũng thú vị nhưng việc nào cũng dang dở.",relation:"Thân dùng tiếng cười để kéo mọi người lại gần và thường làm không khí nhẹ đi. Khi chuyện nghiêm túc, hãy nói thẳng cảm xúc trước khi đùa để người đối diện biết mình đang được lắng nghe.",example:"Ví dụ: khi nhà cung cấp hủy phút chót, Thân có thể nhanh chóng tìm phương án thay và thương lượng lại giá. Sau sự cố, nên ghi quy trình dự phòng để lần sau đội nhóm không chỉ dựa vào tài ứng biến.",balance:"Một khoảng không thông báo mỗi ngày giúp bộ óc thích kích thích có thời gian gom lại những ý tưởng đáng theo đuổi."},
      dau:{core:"Dậu nhìn ra lỗi nhỏ, thích mọi thứ rõ ràng và thường nâng chất lượng bằng tiêu chuẩn cụ thể. Điểm tinh tế là góp ý vào hành vi, không biến một sai sót thành đánh giá về con người.",work:"Họ hợp kiểm soát chất lượng, lập kế hoạch và công việc cần độ chính xác. Xác định trước thế nào là “đủ tốt để bàn giao” giúp Dậu không dành quá nhiều thời gian cho phần ít ảnh hưởng.",relation:"Dậu thể hiện tình cảm bằng sự chu đáo và giữ lời. Khi muốn góp ý, hỏi người kia có sẵn sàng nghe không sẽ khiến thông điệp dễ được đón nhận hơn.",example:"Ví dụ: trước khi xuất bản tài liệu, Dậu có thể phát hiện số liệu lệch và cách trình bày thiếu nhất quán. Họ nên phân loại lỗi bắt buộc sửa và lỗi chỉ là sở thích cá nhân.",balance:"Một nghi thức kết thúc ngày làm việc giúp họ ngừng rà soát trong đầu và dành sự chú ý cho đời sống riêng."},
      tuat:{core:"Tuất coi trọng công bằng, lời hứa và cảm giác có thể tin cậy lẫn nhau. Sự trung thành là sức mạnh, nhưng lo xa thay cho mọi người có thể khiến chính họ luôn ở trạng thái cảnh giác.",work:"Họ hợp vai trò giữ chuẩn mực, bảo vệ quyền lợi hoặc theo đuổi công việc cần uy tín lâu dài. Học cách giao việc theo mốc kiểm tra sẽ dễ hơn yêu cầu bản thân phải tin hoàn toàn ngay từ đầu.",relation:"Tuất ở bên người thân khi khó khăn và nhớ rất lâu những lần thất hứa. Nói rõ ranh giới hiện tại tốt hơn nhắc lại nhiều lần một lỗi cũ để phòng ngừa điều chưa xảy ra.",example:"Ví dụ: trong nhóm cộng đồng, Tuất có thể là người kiểm tra tiền quỹ và bảo đảm mọi quyết định minh bạch. Họ cũng nên cho người mới cơ hội chứng minh bằng một nhiệm vụ nhỏ.",balance:"Phân biệt việc nào mình kiểm soát được và việc nào chỉ có thể chuẩn bị sẽ giúp giảm gánh nặng tinh thần."},
      hoi:{core:"Hợi dễ tạo cảm giác gần gũi, biết tận hưởng và thường rộng tay với người mình quý. Sự thoải mái sẽ lâu bền hơn khi lòng tốt đi cùng nguyên tắc rõ về thời gian và tiền bạc.",work:"Họ hợp dịch vụ, chăm sóc khách hàng và môi trường coi trọng quan hệ. Một mục tiêu tài chính cụ thể giúp Hợi biến mạng lưới rộng thành nền tảng ổn định, thay vì chỉ dựa vào may mắn.",relation:"Hợi thích những niềm vui giản dị như bữa cơm, cuộc trò chuyện dài và sự có mặt đều đặn. Khi có vấn đề, đừng vội cho qua để giữ hòa khí; nói rõ một lần sẽ tránh hiểu lầm lặp lại.",example:"Ví dụ: Hợi có thể hào hứng cho bạn mượn tiền vì tin nhau lâu năm. Cách tử tế hơn cho cả hai là ghi số tiền, lịch trả và mức mình thực sự có thể mất.",balance:"Duy trì nhịp ngủ, ăn và vận động vừa phải giúp sự hưởng thụ trở thành nguồn hồi phục chứ không phải cách né áp lực."}
    };
    /* Lục Hại & Tứ Hành Xung — bảng quan hệ truyền thống giữa 12 địa chi */
    var LUC_HAI = { "Tý":"Mùi", "Mùi":"Tý", "Sửu":"Ngọ", "Ngọ":"Sửu", "Dần":"Tỵ", "Tỵ":"Dần", "Mão":"Thìn", "Thìn":"Mão", "Thân":"Hợi", "Hợi":"Thân", "Dậu":"Tuất", "Tuất":"Dậu" };
    var XUNG_GROUPS = [ ["Dần","Thân","Tỵ","Hợi"], ["Tý","Ngọ","Mão","Dậu"], ["Thìn","Tuất","Sửu","Mùi"] ];

    /* ================= NGŨ HÀNH NẠP ÂM (theo cặp năm trong chu kỳ 60) ================= */
    var NAP_AM = [
      { n:"Hải Trung Kim", e:"Kim" }, { n:"Lư Trung Hỏa", e:"Hỏa" }, { n:"Đại Lâm Mộc", e:"Mộc" },
      { n:"Lộ Bàng Thổ", e:"Thổ" }, { n:"Kiếm Phong Kim", e:"Kim" }, { n:"Sơn Đầu Hỏa", e:"Hỏa" },
      { n:"Giản Hạ Thủy", e:"Thủy" }, { n:"Thành Đầu Thổ", e:"Thổ" }, { n:"Bạch Lạp Kim", e:"Kim" },
      { n:"Dương Liễu Mộc", e:"Mộc" }, { n:"Tuyền Trung Thủy", e:"Thủy" }, { n:"Ốc Thượng Thổ", e:"Thổ" },
      { n:"Tích Lịch Hỏa", e:"Hỏa" }, { n:"Tùng Bách Mộc", e:"Mộc" }, { n:"Trường Lưu Thủy", e:"Thủy" },
      { n:"Sa Trung Kim", e:"Kim" }, { n:"Sơn Hạ Hỏa", e:"Hỏa" }, { n:"Bình Địa Mộc", e:"Mộc" },
      { n:"Bích Thượng Thổ", e:"Thổ" }, { n:"Kim Bạch Kim", e:"Kim" }, { n:"Phú Đăng Hỏa", e:"Hỏa" },
      { n:"Thiên Hà Thủy", e:"Thủy" }, { n:"Đại Trạch Thổ", e:"Thổ" }, { n:"Thoa Xuyến Kim", e:"Kim" },
      { n:"Tang Đố Mộc", e:"Mộc" }, { n:"Đại Khê Thủy", e:"Thủy" }, { n:"Sa Trung Thổ", e:"Thổ" },
      { n:"Thiên Thượng Hỏa", e:"Hỏa" }, { n:"Thạch Lựu Mộc", e:"Mộc" }, { n:"Đại Hải Thủy", e:"Thủy" }
    ];
    var CAN = ["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
    var CHI = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
    var GIO = [
      { g:"Tý", t:"23h – 1h" }, { g:"Sửu", t:"1h – 3h" }, { g:"Dần", t:"3h – 5h" }, { g:"Mão", t:"5h – 7h" },
      { g:"Thìn", t:"7h – 9h" }, { g:"Tỵ", t:"9h – 11h" }, { g:"Ngọ", t:"11h – 13h" }, { g:"Mùi", t:"13h – 15h" },
      { g:"Thân", t:"15h – 17h" }, { g:"Dậu", t:"17h – 19h" }, { g:"Tuất", t:"19h – 21h" }, { g:"Hợi", t:"21h – 23h" }
    ];

    /* ================= DỮ LIỆU 12 CUNG HOÀNG ĐẠO ================= */
    var ASTRO = [
      { id:"aries", name:"Bạch Dương", en:"Aries", glyph:"♈", dates:"21/3 – 19/4", from:[3,21], to:[4,19], element:"Lửa", planet:"Sao Hỏa",
        trait:"Tiên phong, nhiệt huyết và thẳng thắn. Bạch Dương hành động nhanh, ghét chờ đợi, luôn muốn dẫn đầu. Cần học cách kiên nhẫn và lắng nghe trước khi quyết định.",
        career:"Hợp khởi nghiệp, thể thao, quân đội, bán hàng. Sự nghiệp thăng tiến nhanh nhờ sự dũng cảm; thành công lớn thường đến khi biết hợp tác thay vì độc hành.",
        love:"Yêu nồng nhiệt, chủ động theo đuổi. Hòa hợp nhất với Sư Tử, Nhân Mã; cần nhường nhịn khi ở cạnh Ma Kết, Cự Giải.",
        lucky:"Số 1, 9 · Màu đỏ · Ngày may mắn: Thứ Ba" },
      { id:"taurus", name:"Kim Ngưu", en:"Taurus", glyph:"♉", dates:"20/4 – 20/5", from:[4,20], to:[5,20], element:"Đất", planet:"Sao Kim",
        trait:"Điềm tĩnh, kiên định và yêu cái đẹp, thích sự ổn định và những giá trị bền vững. Kim Ngưu chậm thay đổi nhưng một khi đã quyết tâm thì không gì lay chuyển được.",
        career:"Hợp tài chính, bất động sản, ẩm thực, nghệ thuật. Tài lộc tích lũy vững chắc, là cung giỏi giữ tiền bậc nhất vòng hoàng đạo.",
        love:"Chung thủy, yêu bằng hành động hơn lời nói. Hòa hợp nhất với Xử Nữ, Ma Kết; hợp đôi đẹp với Cự Giải, Song Ngư.",
        lucky:"Số 2, 6 · Màu xanh lá · Ngày may mắn: Thứ Sáu" },
      { id:"gemini", name:"Song Tử", en:"Gemini", glyph:"♊", dates:"21/5 – 20/6", from:[5,21], to:[6,20], element:"Khí", planet:"Sao Thủy",
        trait:"Linh hoạt, tò mò và giao tiếp xuất sắc. Song Tử có hai mặt tính cách: lúc sôi nổi, lúc trầm tư. Trí óc luôn vận động, ghét sự nhàm chán và đơn điệu.",
        career:"Hợp truyền thông, báo chí, thương mại, công nghệ. Thành công nhờ các mối quan hệ và khả năng học nhanh nhiều lĩnh vực.",
        love:"Cần một bạn đời thú vị về trí tuệ hơn là ngoại hình. Hòa hợp nhất với Thiên Bình, Bảo Bình; dễ rung động với Nhân Mã.",
        lucky:"Số 3, 5 · Màu vàng · Ngày may mắn: Thứ Tư" },
      { id:"cancer", name:"Cự Giải", en:"Cancer", glyph:"♋", dates:"21/6 – 22/7", from:[6,21], to:[7,22], element:"Nước", planet:"Mặt Trăng",
        trait:"Giàu cảm xúc, trực giác mạnh và hết lòng vì gia đình. Cự Giải bên ngoài có lớp vỏ cứng để tự vệ, bên trong lại mềm yếu và cần được yêu thương.",
        career:"Hợp chăm sóc, giáo dục, bất động sản, ẩm thực. Tài lộc gắn liền với nhà cửa, đất đai; hậu vận sung túc nhờ tích lũy lâu dài.",
        love:"Yêu sâu sắc, hướng về hôn nhân bền vững. Hòa hợp nhất với Bọ Cạp, Song Ngư; hợp đôi an yên với Kim Ngưu, Xử Nữ.",
        lucky:"Số 2, 7 · Màu bạc, trắng · Ngày may mắn: Thứ Hai" },
      { id:"leo", name:"Sư Tử", en:"Leo", glyph:"♌", dates:"23/7 – 22/8", from:[7,23], to:[8,22], element:"Lửa", planet:"Mặt Trời",
        trait:"Tự tin, hào phóng và sinh ra để tỏa sáng. Sư Tử có khí chất lãnh đạo, thích được ghi nhận và luôn bảo vệ người mình yêu thương.",
        career:"Hợp quản lý, giải trí, nghệ thuật, chính trị. Danh vọng đến sớm; cần khiêm tốn để giữ vững thành quả lâu dài.",
        love:"Yêu lãng mạn và hoành tráng, cần bạn đời biết ngưỡng mộ mình. Hòa hợp nhất với Bạch Dương, Nhân Mã; thu hút Bảo Bình.",
        lucky:"Số 1, 5 · Màu vàng, cam · Ngày may mắn: Chủ Nhật" },
      { id:"virgo", name:"Xử Nữ", en:"Virgo", glyph:"♍", dates:"23/8 – 22/9", from:[8,23], to:[9,22], element:"Đất", planet:"Sao Thủy",
        trait:"Tỉ mỉ, thông minh và cầu toàn. Xử Nữ phân tích mọi thứ bằng logic, luôn muốn hoàn thiện bản thân và giúp đỡ người khác một cách thiết thực.",
        career:"Hợp y tế, nghiên cứu, kế toán, biên tập. Sự nghiệp vững chắc nhờ chuyên môn sâu; được tin cậy giao việc quan trọng.",
        love:"Yêu kín đáo, chọn bạn đời rất kỹ càng. Hòa hợp nhất với Kim Ngưu, Ma Kết; mềm lòng trước Song Ngư, Cự Giải.",
        lucky:"Số 3, 6 · Màu xanh rêu · Ngày may mắn: Thứ Tư" },
      { id:"libra", name:"Thiên Bình", en:"Libra", glyph:"♎", dates:"23/9 – 22/10", from:[9,23], to:[10,22], element:"Khí", planet:"Sao Kim",
        trait:"Duyên dáng, công bằng và yêu hòa bình. Thiên Bình có gu thẩm mỹ tinh tế, giỏi ngoại giao, luôn tìm điểm cân bằng trong mọi mối quan hệ.",
        career:"Hợp luật pháp, thiết kế, ngoại giao, nghệ thuật. Thành công nhờ quan hệ đối tác; nên tránh ôm đồm việc làm hài lòng tất cả mọi người.",
        love:"Sinh ra cho tình yêu và hôn nhân, cần sự lãng mạn bền lâu. Hòa hợp nhất với Song Tử, Bảo Bình; cặp đôi đẹp với Sư Tử.",
        lucky:"Số 6, 7 · Màu hồng, xanh pastel · Ngày may mắn: Thứ Sáu" },
      { id:"scorpio", name:"Bọ Cạp", en:"Scorpio", glyph:"♏", dates:"23/10 – 21/11", from:[10,23], to:[11,21], element:"Nước", planet:"Sao Diêm Vương",
        trait:"Bí ẩn, quyết liệt và có chiều sâu nội tâm hiếm có. Bọ Cạp yêu ghét rõ ràng, ý chí sắt đá, một khi đặt mục tiêu sẽ theo đuổi đến cùng.",
        career:"Hợp điều tra, tài chính, y học, tâm lý. Tài lộc mạnh, có duyên với những khoản đầu tư lớn; trung vận là thời kỳ đỉnh cao.",
        love:"Yêu cuồng nhiệt và chiếm hữu, chung thủy tuyệt đối khi gặp đúng người. Hòa hợp nhất với Cự Giải, Song Ngư; thu hút Kim Ngưu.",
        lucky:"Số 8, 9 · Màu đỏ sẫm, đen · Ngày may mắn: Thứ Ba" },
      { id:"sagittarius", name:"Nhân Mã", en:"Sagittarius", glyph:"♐", dates:"22/11 – 21/12", from:[11,22], to:[12,21], element:"Lửa", planet:"Sao Mộc",
        trait:"Lạc quan, phóng khoáng và khát khao khám phá. Nhân Mã yêu tự do, thích triết lý và những chuyến đi xa, luôn nhìn cuộc đời bằng con mắt rộng mở.",
        career:"Hợp du lịch, giáo dục, xuất bản, thương mại quốc tế. Vận may thuộc nhóm tốt nhất; cơ hội thường đến từ nước ngoài hoặc những chuyến đi.",
        love:"Cần bạn đời vừa là người yêu vừa là bạn đồng hành. Hòa hợp nhất với Bạch Dương, Sư Tử; rung động mạnh với Song Tử.",
        lucky:"Số 3, 9 · Màu tím, xanh dương · Ngày may mắn: Thứ Năm" },
      { id:"capricorn", name:"Ma Kết", en:"Capricorn", glyph:"♑", dates:"22/12 – 19/1", from:[12,22], to:[1,19], element:"Đất", planet:"Sao Thổ",
        trait:"Tham vọng, kỷ luật và bền bỉ. Ma Kết đặt mục tiêu dài hạn và leo lên đỉnh bằng chính thực lực, ít phô trương nhưng thành tựu khiến người khác nể phục.",
        career:"Là cung sự nghiệp mạnh nhất: hợp quản trị, tài chính, kỹ thuật, hành chính. Thành công thường đến muộn nhưng rất lớn và bền vững.",
        love:"Yêu nghiêm túc, ít lời hoa mỹ nhưng trách nhiệm tuyệt đối. Hòa hợp nhất với Kim Ngưu, Xử Nữ; mềm lòng trước Cự Giải.",
        lucky:"Số 8, 10 · Màu nâu, đen · Ngày may mắn: Thứ Bảy" },
      { id:"aquarius", name:"Bảo Bình", en:"Aquarius", glyph:"♒", dates:"20/1 – 18/2", from:[1,20], to:[2,18], element:"Khí", planet:"Sao Thiên Vương",
        trait:"Độc lập, sáng tạo và luôn đi trước thời đại. Bảo Bình tư duy khác biệt, nhân văn, thích phá vỡ khuôn mẫu cũ để xây dựng điều mới tốt đẹp hơn.",
        career:"Hợp công nghệ, khoa học, sáng tạo, hoạt động xã hội. Thành công đến từ ý tưởng độc đáo; hợp làm việc trong tập thể có cùng lý tưởng.",
        love:"Cần không gian riêng và sự thấu hiểu về tinh thần. Hòa hợp nhất với Song Tử, Thiên Bình; thu hút mạnh với Sư Tử.",
        lucky:"Số 4, 7 · Màu xanh ngọc · Ngày may mắn: Thứ Bảy" },
      { id:"pisces", name:"Song Ngư", en:"Pisces", glyph:"♓", dates:"19/2 – 20/3", from:[2,19], to:[3,20], element:"Nước", planet:"Sao Hải Vương",
        trait:"Mơ mộng, nhân hậu và giàu trực giác nghệ thuật. Song Ngư cảm nhận thế giới bằng trái tim, dễ đồng cảm và sẵn sàng hy sinh vì người mình thương.",
        career:"Hợp nghệ thuật, âm nhạc, điện ảnh, chữa lành, tâm linh. Tài lộc đến khi theo đuổi đam mê thật sự; cần người hỗ trợ phần thực tế, tài chính.",
        love:"Lãng mạn bậc nhất vòng hoàng đạo, yêu hết mình không toan tính. Hòa hợp nhất với Cự Giải, Bọ Cạp; hợp đôi êm đềm với Kim Ngưu.",
        lucky:"Số 3, 12 · Màu xanh biển, tím nhạt · Ngày may mắn: Thứ Năm" }
    ];

    ASTRO.forEach(function(a){
      var context=window.TM_ASTRO_CONTEXT[a.id];
      if(context){a.career=context[0];a.love=context[1];}
      var depth=window.TM_ASTRO_DEPTH[a.id];
      if(depth)a.trait=depth[0];
    });
    /* ================= DỮ LIỆU TAROT — 22 LÁ MAJOR ARCANA ================= */
    var TAROT = [
      { n:0, num:"0", en:"The Fool", vn:"Kẻ Khờ", glyph:"🌀",
        kwU:["Khởi đầu mới","Tự do","Niềm tin","Phiêu lưu"], kwR:["Liều lĩnh","Thiếu suy nghĩ","Trì hoãn"],
        up:"Một hành trình mới đang mở ra trước mắt bạn. Lá bài khích lệ bạn bước đi với trái tim nhẹ nhõm, tin vào trực giác và đừng để nỗi sợ ngăn cản trải nghiệm. Cơ hội bất ngờ sẽ đến từ nơi bạn ít ngờ nhất.",
        rev:"Bạn đang đứng trước quyết định mà chưa chuẩn bị kỹ. Hãy chậm lại, kiểm tra các rủi ro và đừng hành động chỉ vì bốc đồng. Đôi khi 'chưa phải lúc' cũng là một câu trả lời." },
      { n:1, num:"I", en:"The Magician", vn:"Nhà Ảo Thuật", glyph:"✨",
        kwU:["Ý chí","Kỹ năng","Hành động","Hiện thực hóa"], kwR:["Lãng phí tài năng","Thao túng","Ảo tưởng"],
        up:"Bạn đang có đủ nguồn lực, kỹ năng và thời cơ để biến ý tưởng thành hiện thực. Lá bài nói rằng vũ trụ đang trao cho bạn 'đủ bộ công cụ' — điều còn thiếu chỉ là bắt tay vào làm ngay hôm nay.",
        rev:"Tài năng của bạn đang bị phân tán hoặc dùng chưa đúng chỗ. Hãy cẩn trọng với những lời hứa hẹn quá đẹp, và tự hỏi: mình đang thật sự làm, hay chỉ đang nói về việc sẽ làm?" },
      { n:2, num:"II", en:"The High Priestess", vn:"Nữ Tư Tế", glyph:"🌙",
        kwU:["Trực giác","Bí mật","Trí tuệ nội tâm","Kiên nhẫn"], kwR:["Bỏ qua trực giác","Bí mật bị giấu","Mất kết nối nội tâm"],
        up:"Câu trả lời bạn tìm không nằm ở bên ngoài mà ở giọng nói nhỏ bên trong. Đây là thời điểm lắng nghe, quan sát và chờ đợi thay vì hành động vội. Một bí mật sắp được hé lộ đúng lúc.",
        rev:"Bạn đang phớt lờ trực giác của chính mình hoặc có điều gì đó đang bị che giấu. Hãy tránh quyết định quan trọng khi thông tin còn mơ hồ, và dành thời gian tĩnh lặng để nghe lại bản thân." },
      { n:3, num:"III", en:"The Empress", vn:"Nữ Hoàng", glyph:"🌿",
        kwU:["Sinh sôi","Dồi dào","Nuôi dưỡng","Sáng tạo"], kwR:["Phụ thuộc cảm xúc","Sáng tạo bị nghẽn","Bỏ bê bản thân"],
        up:"Năng lượng của sự sinh sôi và dồi dào đang ở quanh bạn: dự án, tình cảm hay tài chính đều có cơ hội nảy nở. Hãy chăm sóc bản thân và những gì bạn đang ươm mầm bằng sự kiên nhẫn dịu dàng.",
        rev:"Bạn đang cho đi quá nhiều mà quên chăm sóc chính mình, hoặc một ý tưởng sáng tạo đang bị bế tắc. Hãy quay về nạp lại năng lượng trước khi tiếp tục nuôi dưỡng người khác." },
      { n:4, num:"IV", en:"The Emperor", vn:"Hoàng Đế", glyph:"🏛️",
        kwU:["Ổn định","Kỷ luật","Quyền lực","Cấu trúc"], kwR:["Cứng nhắc","Độc đoán","Mất kiểm soát"],
        up:"Thời điểm để xây nền móng vững chắc: kỷ luật, kế hoạch rõ ràng và sự quyết đoán sẽ mang lại thành quả lâu dài. Một người có vị thế hoặc chính bạn trong vai trò lãnh đạo sẽ tạo ra trật tự cần thiết.",
        rev:"Sự cứng nhắc hoặc nhu cầu kiểm soát đang gây căng thẳng. Hãy xem lại đâu là nguyên tắc cần giữ, đâu là thứ nên linh hoạt. Quyền lực bền nhất đến từ sự tin cậy, không phải áp đặt." },
      { n:5, num:"V", en:"The Hierophant", vn:"Giáo Hoàng", glyph:"🗝️",
        kwU:["Truyền thống","Người thầy","Niềm tin","Cam kết"], kwR:["Phá vỡ quy tắc","Nổi loạn","Khuôn mẫu lỗi thời"],
        up:"Con đường truyền thống, lời khuyên của người thầy hoặc một cam kết chính thức (hôn nhân, hợp đồng, nghi lễ) đang được ủng hộ. Học hỏi từ người đi trước sẽ giúp bạn tránh nhiều vòng vo.",
        rev:"Một khuôn mẫu cũ không còn phù hợp với bạn nữa. Lá bài ngược khích lệ bạn đặt câu hỏi với 'luật lệ' và tìm con đường riêng — nhưng hãy phá vỡ một cách khôn ngoan, không phải vì bốc đồng." },
      { n:6, num:"VI", en:"The Lovers", vn:"Đôi Tình Nhân", glyph:"💞",
        kwU:["Tình yêu","Hòa hợp","Lựa chọn","Kết nối"], kwR:["Mất cân bằng","Lựa chọn sai","Xung đột nội tâm"],
        up:"Một kết nối sâu sắc — trong tình yêu, đối tác hay tình bạn — đang nở hoa. Đồng thời, đây là lá bài của lựa chọn quan trọng: hãy chọn theo giá trị thật của trái tim, không theo áp lực bên ngoài.",
        rev:"Có sự lệch nhịp trong một mối quan hệ hoặc bạn đang đứng giữa hai lựa chọn mà lòng chưa yên. Hãy thành thật với cảm xúc của mình trước khi mong người khác thành thật với bạn." },
      { n:7, num:"VII", en:"The Chariot", vn:"Cỗ Xe Chiến Thắng", glyph:"🏆",
        kwU:["Chiến thắng","Quyết tâm","Tiến về phía trước","Kiểm soát"], kwR:["Mất phương hướng","Thiếu kiểm soát","Nóng vội"],
        up:"Đà tiến đang thuộc về bạn. Với ý chí tập trung và quyết tâm cao, bạn sẽ vượt qua trở ngại và về đích. Đây là lá bài tốt cho thi cử, cạnh tranh, di chuyển và các mục tiêu rõ ràng.",
        rev:"Bạn đang kéo xe về nhiều hướng cùng lúc khiến năng lượng bị phân tán. Hãy dừng lại xác định lại mục tiêu tối thượng, bỏ bớt những thứ phụ, rồi mới tăng tốc trở lại." },
      { n:8, num:"VIII", en:"Strength", vn:"Sức Mạnh", glyph:"🦁",
        kwU:["Sức mạnh nội tâm","Kiên nhẫn","Lòng can đảm","Dịu dàng"], kwR:["Tự ti","Mất kiên nhẫn","Kiệt sức"],
        up:"Sức mạnh thật sự không nằm ở cơ bắp mà ở sự kiên nhẫn và lòng can đảm dịu dàng. Bạn sẽ chinh phục được thử thách hiện tại bằng sự điềm tĩnh, bền bỉ và niềm tin vào chính mình.",
        rev:"Bạn đang nghi ngờ bản thân hoặc cảm thấy kiệt sức. Đây không phải lúc gồng mình thêm, mà là lúc đối xử tử tế với chính mình và tìm lại nguồn năng lượng từ bên trong." },
      { n:9, num:"IX", en:"The Hermit", vn:"Ẩn Sĩ", glyph:"🏮",
        kwU:["Suy ngẫm","Tìm đường","Trí tuệ","Một mình có chủ đích"], kwR:["Cô lập","Lạc lối","Trốn tránh"],
        up:"Hãy tạm rút khỏi ồn ào để lắng nghe tiếng nói bên trong. The Hermit báo hiệu giai đoạn học hỏi, suy ngẫm và tự tìm ra đáp án — ánh sáng bạn cần đang nằm trong chính trải nghiệm của bạn.",
        rev:"Bạn đang cô lập mình quá lâu hoặc né tránh một sự thật cần đối diện. Đã đến lúc mở lòng chia sẻ với người đáng tin — trí tuệ cũng cần được soi chiếu qua người khác." },
      { n:10, num:"X", en:"Wheel of Fortune", vn:"Bánh Xe Số Phận", glyph:"🎡",
        kwU:["Vận may","Bước ngoặt","Chu kỳ mới","Thời cơ"], kwR:["Xui rủi tạm thời","Chống lại thay đổi","Thời điểm chưa tới"],
        up:"Bánh xe vận mệnh đang quay theo hướng có lợi cho bạn: một bước ngoặt, cơ hội hoặc vận may bất ngờ đang đến. Hãy sẵn sàng nắm bắt — những chu kỳ mới luôn ưu ái người thức thời.",
        rev:"Một giai đoạn chững lại hoặc không như ý đang diễn ra, nhưng bánh xe không bao giờ dừng mãi. Điều bạn kiểm soát được là thái độ: giữ vững tay lái, chu kỳ tốt sẽ quay lại." },
      { n:11, num:"XI", en:"Justice", vn:"Công Lý", glyph:"⚖️",
        kwU:["Công bằng","Sự thật","Nhân quả","Trách nhiệm"], kwR:["Bất công","Thiếu trung thực","Trốn tránh trách nhiệm"],
        up:"Sự thật và công bằng sẽ được phân định. Nếu bạn đang vướng giấy tờ, pháp lý hay tranh chấp, lá bài cho thấy kết quả nghiêng về phía lẽ phải. Nhân nào quả nấy — hãy hành xử ngay thẳng.",
        rev:"Có điều gì đó chưa minh bạch — từ phía bạn hoặc phía đối phương. Hãy rà soát lại giấy tờ, thỏa thuận và cả phần trách nhiệm của mình trước khi phán xét hoàn cảnh." },
      { n:12, num:"XII", en:"The Hanged Man", vn:"Người Treo Ngược", glyph:"🙃",
        kwU:["Góc nhìn mới","Chờ đợi","Buông bỏ","Hy sinh cần thiết"], kwR:["Trì trệ","Hy sinh vô ích","Bế tắc"],
        up:"Đôi khi đứng yên lại là bước đi khôn ngoan nhất. Lá bài khuyên bạn đổi góc nhìn: nhìn vấn đề từ phía ngược lại, bạn sẽ thấy lối ra mà lúc vội vàng không thể thấy. Sự chờ đợi này không hề vô ích.",
        rev:"Bạn đang bị treo quá lâu trong một tình trạng không lối thoát do chính mình không chịu buông. Hãy tự hỏi: mình đang chờ điều gì, và cái giá của việc chờ đợi này là bao nhiêu?" },
      { n:13, num:"XIII", en:"Death", vn:"Thần Chết", glyph:"🦋",
        kwU:["Kết thúc để bắt đầu","Chuyển hóa","Buông bỏ quá khứ","Tái sinh"], kwR:["Chống lại thay đổi","Bám víu quá khứ","Sợ hãi kết thúc"],
        up:"Đừng sợ lá bài này: Death hiếm khi nói về cái chết thể xác. Nó báo hiệu một chương cũ đang khép lại để chương mới tốt đẹp hơn mở ra — như con bướm phải rời kén. Hãy dũng cảm buông những gì đã hết hạn.",
        rev:"Bạn đang níu giữ một điều đã kết thúc: mối quan hệ, công việc hay thói quen cũ. Sự chuyển hóa bị trì hoãn càng lâu, bạn càng mệt. Buông bỏ không phải mất mát — đó là dọn chỗ cho điều mới." },
      { n:14, num:"XIV", en:"Temperance", vn:"Tiết Độ", glyph:"🏺",
        kwU:["Cân bằng","Điều độ","Hòa giải","Kiên nhẫn"], kwR:["Mất cân bằng","Thái quá","Thiếu hòa hợp"],
        up:"Sự cân bằng là chìa khóa của giai đoạn này. Lá bài khuyên kết hợp các yếu tố tưởng như đối lập, tiến từng bước vừa phải và kiên nhẫn chờ hỗn hợp 'chín muồi'. Mọi việc đang dần hòa hợp.",
        rev:"Một khía cạnh trong đời bạn đang đi quá đà — công việc, cảm xúc, chi tiêu hay cảm xúc. Đã đến lúc kéo phanh, tái cân bằng trước khi sự thái quá gây hậu quả." },
      { n:15, num:"XV", en:"The Devil", vn:"Ác Quỷ", glyph:"🔗",
        kwU:["Ràng buộc","Cám dỗ","Thói quen xấu","Cái bóng của bản thân"], kwR:["Giải thoát","Nhận ra ràng buộc","Phá vỡ xiềng xích"],
        up:"Một ràng buộc đang trói bạn: thói quen xấu, mối quan hệ độc hại, nỗi ám ảnh vật chất hoặc cảm giác 'không thể thoát ra'. Lá bài nhắc rằng xiềng xích ấy lỏng hơn bạn tưởng — nhận diện nó là bước giải thoát đầu tiên.",
        rev:"Bạn đang trong quá trình thoát khỏi một ràng buộc lâu năm: cai một thói quen, rời một mối quan hệ độc hại, hay buông một nỗi ám ảnh. Hãy tiếp tục — tự do đang ở rất gần." },
      { n:16, num:"XVI", en:"The Tower", vn:"Tháp Sét", glyph:"⚡",
        kwU:["Biến cố bất ngờ","Sụp đổ để tái thiết","Sự thật vỡ òa","Giải phóng"], kwR:["Tránh được khủng hoảng","Sợ thay đổi","Sụp đổ từ bên trong"],
        up:"Một biến cố bất ngờ có thể làm rung chuyển những gì bạn tưởng là vững chắc. Nhưng tòa tháp sụp đổ thường là thứ vốn đã xây trên nền yếu — sau cú sốc là cơ hội xây lại mọi thứ trung thực và bền vững hơn.",
        rev:"Bạn đang cảm nhận những rạn nứt từ bên trong và cố trì hoãn điều không thể tránh. Đối diện sớm khi còn chủ động sẽ nhẹ nhàng hơn nhiều so với chờ nó tự đổ." },
      { n:17, num:"XVII", en:"The Star", vn:"Ngôi Sao Hy Vọng", glyph:"⭐",
        kwU:["Hy vọng","Chữa lành","Cảm hứng","Niềm tin trở lại"], kwR:["Mất hy vọng","Thiếu niềm tin","Cạn cảm hứng"],
        up:"Sau bão giông, ngôi sao xuất hiện. Lá bài mang năng lượng chữa lành, hy vọng và cảm hứng mới: vết thương cũ đang lành, ước mơ xưa có dịp được thắp lại. Hãy tin vào tương lai một lần nữa.",
        rev:"Bạn đang tạm mất niềm tin sau một giai đoạn khó khăn. The Star ngược không nói hy vọng đã hết — nó nhắc bạn nghỉ ngơi, chữa lành chậm rãi thay vì ép mình phải lạc quan ngay lập tức." },
      { n:18, num:"XVIII", en:"The Moon", vn:"Mặt Trăng", glyph:"🌕",
        kwU:["Ảo ảnh","Tiềm thức","Mơ hồ","Trực giác"], kwR:["Sáng tỏ dần","Vượt qua sợ hãi","Ảo tưởng tan biến"],
        up:"Mọi thứ chưa rõ ràng như bạn tưởng: thông tin có thể bị bóp méo, cảm xúc đang lấn át lý trí, và giấc mơ/tiềm thức đang gửi tín hiệu. Đừng vội kết luận — hãy đi chậm dưới ánh trăng và tin vào trực giác.",
        rev:"Sương mù đang tan dần. Những điều mơ hồ, nỗi sợ mơ hồ hoặc bí mật bị che giấu sẽ dần sáng tỏ. Bạn bắt đầu phân biệt được đâu là trực giác thật, đâu là lo âu tưởng tượng." },
      { n:19, num:"XIX", en:"The Sun", vn:"Mặt Trời", glyph:"☀️",
        kwU:["Niềm vui","Thành công","Sức sống","Rõ ràng"], kwR:["Lạc quan bị giảm","Trì hoãn niềm vui","Tự tin thái quá"],
        up:"Lá bài tích cực nhất bộ Tarot. The Sun mang đến niềm vui, thành công, sức khỏe và sự rõ ràng: mọi việc hanh thông, các mối quan hệ ấm áp, và bạn xứng đáng tận hưởng thành quả của mình.",
        rev:"Niềm vui đang bị che khuất tạm thời bởi mây mù nhỏ: có thể là sự trì hoãn hoặc bạn đang quá khắt khe với bản thân. Mặt trời vẫn ở đó — hãy cho phép mình lạc quan trở lại." },
      { n:20, num:"XX", en:"Judgement", vn:"Sự Phán Xét", glyph:"🎺",
        kwU:["Thức tỉnh","Tiếng gọi","Quyết định lớn","Tha thứ"], kwR:["Tự nghi ngờ","Bỏ lỡ tiếng gọi","Chưa sẵn sàng"],
        up:"Một tiếng gọi thức tỉnh đang vang lên: bạn được mời nhìn lại hành trình đã qua, tha thứ cho chính mình và đưa ra quyết định lớn có tính bước ngoặt. Đây là cơ hội 'tái sinh' ở tầng sâu hơn.",
        rev:"Bạn đang nghe thấy tiếng gọi thay đổi nhưng còn chần chừ vì tự nghi ngờ. Lá bài ngược khuyên đừng để nỗi sợ phán xét — của người khác hay của chính mình — làm bạn lỡ nhịp bước ngoặt." },
      { n:21, num:"XXI", en:"The World", vn:"Thế Giới", glyph:"🌍",
        kwU:["Hoàn thành","Viên mãn","Thành tựu","Khép vòng trọn vẹn"], kwR:["Chưa trọn vẹn","Thiếu khép lại","Trì hoãn về đích"],
        up:"Một chu kỳ lớn đang khép lại trong viên mãn. The World là lá bài của thành tựu, sự trọn vẹn và cảm giác 'đã đến nơi'. Hãy ăn mừng thành quả này — và chuẩn bị tinh thần cho hành trình lớn tiếp theo.",
        rev:"Bạn đang ở rất gần vạch đích nhưng còn một mảnh ghép cuối chưa khớp: một lời khép lại, một thủ tục, một bài học chưa học xong. Đừng bỏ cuộc ở chặng cuối — hoàn tất nó rồi tự do sẽ đến." }
    ];

    /* ================= TAROT MINOR ARCANA — 56 LÁ (4 bộ × 14 hạng) ================= */
    var SUITS = [
      { key:"wands", en:"Wands", vn:"Gậy", glyph:"🔥", el:"Lửa",
        domain:"hành động, đam mê, công việc và khát vọng",
        suitU:"Năng lượng Lửa của bộ Gậy thúc đẩy bạn tiến lên: cơ hội thuộc về người dám bắt đầu.",
        suitR:"Năng lượng Lửa đang rối: hãy tránh quyết định nóng vội, kẻo nhiệt huyết hóa thành xung đột." },
      { key:"cups", en:"Cups", vn:"Cốc", glyph:"🍷", el:"Nước",
        domain:"tình cảm, các mối quan hệ và đời sống nội tâm",
        suitU:"Năng lượng Nước của bộ Cốc làm mềm mọi thứ: lắng nghe trái tim và những người thân yêu.",
        suitR:"Năng lượng Nước đang đục: cảm xúc cần được gọi tên rõ ràng thay vì để chúng âm thầm điều khiển bạn." },
      { key:"swords", en:"Swords", vn:"Kiếm", glyph:"⚔️", el:"Khí",
        domain:"trí tuệ, sự thật, giao tiếp và những quyết định khó",
        suitU:"Năng lượng Khí của bộ Kiếm đòi hỏi sự tỉnh táo: sự thật, dù khó nghe, vẫn là lối ra.",
        suitR:"Năng lượng Khí đang căng: lời nói dễ thành vũ khí, hãy chọn im lặng đúng lúc và kiểm chứng thông tin." },
      { key:"pentacles", en:"Pentacles", vn:"Xu", glyph:"💰", el:"Đất",
        domain:"tiền bạc, sự nghiệp, sức khỏe và những giá trị bền vững",
        suitU:"Năng lượng Đất của bộ Xu ưu ái sự chắc chắn: gieo hôm nay, gặt bền lâu.",
        suitR:"Năng lượng Đất đang trì trệ: xem lại nền tảng tài chính và thói quen hằng ngày trước khi mơ xa." }
    ];
    var RANKS = [
      { en:"Ace", vn:"Át", num:"A", kwU:["Khởi nguồn","Tiềm năng","Hạt giống"], kwR:["Chưa chín muồi","Bỏ lỡ cơ hội"],
        up:"Một hạt giống mới vừa nảy mầm — cơ hội nguyên sơ và đầy tiềm năng đang trao vào tay bạn.",
        rev:"Một cơ hội mới đang bị trì hoãn hoặc bạn chưa nhận ra nó; hạt giống cần thêm thời gian và sự chuẩn bị." },
      { en:"Two", vn:"Hai", num:"2", kwU:["Lựa chọn","Cân bằng","Song hành"], kwR:["Do dự","Mất cân bằng"],
        up:"Bạn đang đứng giữa hai hướng hoặc đang tìm điểm cân bằng giữa hai cực — sự hợp tác và đối thoại sẽ mở đường.",
        rev:"Sự do dự kéo dài khiến cơ hội nguội dần; một phía đang bị bỏ quên và cần được cân lại." },
      { en:"Three", vn:"Ba", num:"3", kwU:["Hợp tác","Tiến triển","Mở rộng"], kwR:["Chậm trễ","Thiếu đồng lòng"],
        up:"Những bước đầu đã cho quả ngọt; hợp tác đúng người sẽ nhân kết quả lên gấp bội và mở ra chặng đường xa hơn.",
        rev:"Kế hoạch gặp trục trặc vì thiếu đồng lòng hoặc tiến độ chậm hơn dự kiến — đừng vội kết luận là thất bại." },
      { en:"Four", vn:"Bốn", num:"4", kwU:["Ổn định","Nền tảng","Nghỉ ngơi"], kwR:["Trì trệ","Bám víu sự an toàn"],
        up:"Giai đoạn ổn định và xây nền: những gì bạn dựng lên đang đứng vững, hãy tranh thủ củng cố và nạp lại sức.",
        rev:"Sự ổn định đang hóa thành trì trệ; bám víu vùng an toàn quá lâu sẽ làm bạn lỡ nhịp thay đổi cần thiết." },
      { en:"Five", vn:"Năm", num:"5", kwU:["Thử thách","Xung đột","Thay đổi"], kwR:["Vượt qua sóng gió","Tránh né đối đầu"],
        up:"Một thử thách hoặc va chạm đang kiểm tra bản lĩnh của bạn — sóng gió này là phép thử cần thiết để trưởng thành.",
        rev:"Cơn sóng gió đang qua dần hoặc bạn đang né một cuộc đối đầu cần thiết; đối diện sớm sẽ nhẹ hơn về sau." },
      { en:"Six", vn:"Sáu", num:"6", kwU:["Hài hòa","Cho & nhận","Vượt qua khó khăn"], kwR:["Mắc nợ cảm xúc","Khó buông quá khứ"],
        up:"Sự hài hòa trở lại sau giai đoạn căng thẳng: cho đi và nhận lại đang cân bằng, khó khăn lùi dần sau lưng.",
        rev:"Bạn còn mắc kẹt trong một món nợ — vật chất hay cảm xúc — từ quá khứ; tha thứ và khép lại sẽ giải phóng bạn." },
      { en:"Seven", vn:"Bảy", num:"7", kwU:["Đánh giá","Kiên nhẫn","Chiến lược"], kwR:["Thiếu kiên nhẫn","Phân vân chiến lược"],
        up:"Thời điểm dừng lại để đánh giá: thành quả đang lớn dần nhưng cần kiên nhẫn và chiến lược dài hơi hơn.",
        rev:"Sự thiếu kiên nhẫn dễ khiến bạn hái quả xanh; hãy rà lại chiến lược thay vì đổi hướng liên tục." },
      { en:"Eight", vn:"Tám", num:"8", kwU:["Tăng tốc","Chuyển động","Thuần thục"], kwR:["Chậm trễ","Rối nhịp"],
        up:"Mọi thứ đang tăng tốc và vào guồng: tin tức, chuyển động và tiến triển dồn dập theo hướng có lợi.",
        rev:"Nhịp tiến bị khựng lại bởi chậm trễ hoặc rối thông tin; sắp xếp lại thứ tự ưu tiên rồi mới tăng tốc tiếp." },
      { en:"Nine", vn:"Chín", num:"9", kwU:["Gần hoàn thành","Bền bỉ","Gặt hái"], kwR:["Kiệt sức","Lo lắng thái quá"],
        up:"Bạn đang ở rất gần đích: thành quả tích lũy sắp chín muồi, chỉ cần thêm một chút bền bỉ cuối chặng.",
        rev:"Sự mệt mỏi và lo lắng đang che mờ thành quả thật; hãy nghỉ ngơi và nhìn lại chặng đường đã đi để lấy lại niềm tin." },
      { en:"Ten", vn:"Mười", num:"10", kwU:["Trọn vẹn","Đỉnh chu kỳ","Thành quả"], kwR:["Quá tải","Khép lại khó khăn"],
        up:"Một chu kỳ đi đến điểm trọn vẹn: thành quả rõ ràng và cảm giác hoàn thành — đồng thời là lúc nghĩ về chu kỳ tiếp theo.",
        rev:"Đỉnh chu kỳ đi kèm quá tải hoặc một kết thúc chưa êm; buông bớt gánh nặng không thuộc về mình là bước đầu tiên." },
      { en:"Page", vn:"Tiểu Đồng", num:"P", kwU:["Tin mới","Học hỏi","Háo hức"], kwR:["Tin chưa rõ","Thiếu tập trung"],
        up:"Một tin tức mới, một lời mời học hỏi hoặc khởi đầu non trẻ đầy háo hức đang đến — hãy giữ tâm thế của người học việc tò mò.",
        rev:"Tin tức chưa rõ ràng hoặc sự háo hức thiếu tập trung khiến việc dở dang; kiểm chứng trước khi tin và cam kết." },
      { en:"Knight", vn:"Hiệp Sĩ", num:"N", kwU:["Hành động","Theo đuổi","Tốc độ"], kwR:["Nóng vội","Thiếu nhất quán"],
        up:"Năng lượng theo đuổi mục tiêu đang mạnh: hành động quyết liệt và di chuyển nhanh sẽ đưa bạn tới đích.",
        rev:"Sự nóng vội hoặc thiếu nhất quán khiến công sức bị phân tán; chậm một nhịp để ngắm lại hướng đi." },
      { en:"Queen", vn:"Nữ Hoàng", num:"Q", kwU:["Trưởng thành","Trực giác","Nuôi dưỡng"], kwR:["Nhạy cảm quá mức","Bất an nội tâm"],
        up:"Sự trưởng thành và trực giác chín muồi đang dẫn đường: bạn (hoặc một người phụ nữ quan trọng) đang cầm chìa khóa của vấn đề này.",
        rev:"Cảm xúc bất an hoặc nhạy cảm quá mức đang làm mờ phán đoán; chăm sóc bản thân trước khi chăm lo cho người khác." },
      { en:"King", vn:"Vua", num:"K", kwU:["Làm chủ","Tầm nhìn","Uy tín"], kwR:["Cứng nhắc","Lạm quyền"],
        up:"Đã đến lúc làm chủ cuộc chơi bằng tầm nhìn và kinh nghiệm: quyền uy của bạn đến từ sự điềm tĩnh và nhất quán.",
        rev:"Sự cứng nhắc hoặc nhu cầu kiểm soát đang phản tác dụng; quyền uy bền nhất là quyền uy được người khác tự nguyện tin theo." }
    ];
    var MINOR = [];
    SUITS.forEach(function(s){
      RANKS.forEach(function(r, rankIndex){
        var editorial = window.TM_MINOR_EDITORIAL[s.key][rankIndex];
        MINOR.push({
          n: 100 + MINOR.length, num: r.num, minor: true,
          en: r.en + " of " + s.en, vn: r.vn + " " + s.vn, glyph: s.glyph,
          kwU: [window.TM_MINOR_KEYWORDS[s.key][rankIndex][0],s.el], kwR: [window.TM_MINOR_KEYWORDS[s.key][rankIndex][1],s.el],
          suit: s.key,
          up: editorial[0],
          rev: editorial[1]
        });
      });
    });
    var FULL_DECK = TAROT.concat(MINOR); /* 22 + 56 = 78 lá */

    /* ================= TIỆN ÍCH ================= */
    function $(id){ return document.getElementById(id); }
    /* Linh vật ở đầu trang (hero) phải đi theo con giáp của chính người dùng:
       hễ người dùng xác định tuổi của mình ở bất kỳ đâu (lập lá số, xem Hôm Nay,
       chọn tuổi trong mục 12 Con Giáp, người thứ nhất ở Tương Hợp) thì linh vật
       hero đổi sang đúng con giáp đó thay vì giữ con rồng mặc định. */
    function setUserMascot(zd){
      var hm = $("heroMascotAnimal");
      if (hm && zd && zd.glyph) hm.textContent = zd.glyph;
    }
    function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
    /* Hash xác định từ chuỗi — cùng một người luôn nhận cùng một "luận giải" */
    function hashStr(s){ var h=2166136261; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return (h>>>0); }
    function starsHtml(score){ /* mức định tính thay cho sao/số — không có công thức điểm công khai thì không hiển thị số */
      return "✦ " + qualLabel(score);
    }
    /* Mức định tính (H): không hiển thị “87/100” khi không có công thức điểm xác định được công bố */
    function qualLabel(v){
      return v >= 80 ? "Nổi bật" : v >= 66 ? "Khá nổi bật" : v >= 52 ? "Cân bằng" : "Cần quan sát";
    }
    function scoreRow(label, val){
      return '<div class="score-row"><div class="score-top"><span>'+label+'</span><span class="sv">'+qualLabel(val)+'</span></div>' +
             '<div class="bar"><i style="width:'+val+'%"></i></div></div>';
    }
    /* ============ KIẾN TRÚC TRI THỨC (V6) ============
       Mọi kết quả gồm 4 lớp tách bạch: DỮ KIỆN ĐÃ TÍNH (facts) · QUY TẮC
       TRUYỀN THỐNG (matched_rules) · DIỄN GIẢI (interpretation) · NGUỒN
       (sources). Đúng hợp đồng dữ liệu cho engine xác định tương lai:
       { facts, matched_rules, interpretation, sources, engine_version,
         knowledge_version }. Không lớp nào được trộn ngầm vào lớp khác. */
    var TM_ENGINE = { version: "tm-rules-frontend 1.0", kb: "kb-2026.10" };
    var TM_SRC = "Nguồn diễn giải: Tử Vi truyền thống · Trung Châu / hệ dữ liệu đang sử dụng. Nội dung là tham khảo văn hóa — không phải dự đoán chắc chắn và không thay thế tư vấn chuyên môn (y tế, pháp lý, tài chính).";
    function tmEnvelope(facts, rules, interp){
      return { facts: facts || [], matched_rules: rules || [], interpretation: interp || "",
        sources: [{ source_id: "tv-trung-chau", tradition: "Tử Vi truyền thống", school: "Trung Châu", version: TM_ENGINE.kb, license: "Nội dung diễn giải gốc của Thiên Mệnh", confidence: "tham khảo" }],
        engine_version: TM_ENGINE.version, knowledge_version: TM_ENGINE.kb };
    }
    function whyBlock(env){
      if (!env) return "";
      var facts = (env.facts || []).map(function(f){ return "<li>" + f + "</li>"; }).join("");
      var rules = (env.matched_rules || []).map(function(f){ return "<li>" + f + "</li>"; }).join("");
      return '<div class="why-box"><button type="button" class="why-toggle" data-why-toggle aria-expanded="false">✦ Vì sao Thiên Mệnh nhận định như vậy?</button>' +
        '<div class="why-panel" hidden>' +
        (facts ? '<div class="why-sec"><h5>Dữ kiện đã tính</h5><ul>' + facts + '</ul></div>' : "") +
        (rules ? '<div class="why-sec"><h5>Quy tắc truyền thống áp dụng</h5><ul>' + rules + '</ul></div>' : "") +
        (env.interpretation ? '<div class="why-sec"><h5>Diễn giải</h5><p>' + env.interpretation + '</p></div>' : "") +
        '<p class="tm-src">' + TM_SRC + '<br><span>Engine: ' + TM_ENGINE.version + ' · Knowledge: ' + TM_ENGINE.kb + '</span></p>' +
        '</div></div>';
    }
    document.addEventListener("click", function(ev){
      var t = ev.target && ev.target.closest ? ev.target.closest("[data-why-toggle]") : null;
      if (!t) return;
      var panel = t.parentElement ? t.parentElement.querySelector(".why-panel") : null;
      if (!panel) return;
      var open = panel.hidden;
      panel.hidden = !open;
      t.setAttribute("aria-expanded", open ? "true" : "false");
    });
    /* Danh sách cấu trúc “nhãn: nội dung” dùng cho hồ sơ chi tiết (J/F/M) */
    function structRows(pairs){
      return '<div class="struct-list">' + pairs.map(function(p){
        return '<div class="struct-row"><span class="sk">' + p[0] + '</span><span>' + p[1] + '</span></div>';
      }).join("") + '</div>';
    }

    /* ================= ÂM LỊCH VIỆT NAM (thuật toán thiên văn, múi giờ +7) ================= */
    function jdFromDate(dd, mm, yy){
      var a = Math.floor((14 - mm) / 12), y = yy + 4800 - a, m = mm + 12 * a - 3;
      return dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    }
    function getNewMoonDay(k){
      var T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180;
      var Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
      Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
      var M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
      var Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
      var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
      var C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M)
        - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr)
        - 0.0004 * Math.sin(dr * 3 * Mpr) - 0.0104 * Math.sin(dr * 2 * F)
        - 0.0051 * Math.sin(dr * (M + Mpr)) - 0.0074 * Math.sin(dr * (M - Mpr))
        + 0.0004 * Math.sin(dr * (2 * F + M)) - 0.0004 * Math.sin(dr * (2 * F - M))
        - 0.0006 * Math.sin(dr * (2 * F + Mpr)) + 0.0010 * Math.sin(dr * (2 * F - Mpr))
        + 0.0005 * Math.sin(dr * (2 * Mpr + M));
      var deltat = (T < -11)
        ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
        : -0.000278 + 0.000265 * T + 0.000262 * T2;
      return Math.floor(Jd1 + C1 - deltat + 0.5 + 7 / 24);
    }
    function getSunLongitude(jdn, divisions){
      var T = (jdn - 2451545.5 - 7 / 24) / 36525, T2 = T * T, dr = Math.PI / 180;
      var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
      var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
      var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M)
        + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
      var L = (L0 + DL) * dr;
      L = L - Math.PI * 2 * Math.floor(L / (Math.PI * 2));
      return Math.floor(L / (Math.PI * 2) * (divisions || 12));
    }
    function getLunarMonth11(yy){
      var k = Math.floor((jdFromDate(31, 12, yy) - 2415021) / 29.530588853);
      var nm = getNewMoonDay(k);
      if (getSunLongitude(nm) >= 9) nm = getNewMoonDay(k - 1);
      return nm;
    }
    function getLeapMonthOffset(a11){
      var k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
      var last = 0, i = 1, arc = getSunLongitude(getNewMoonDay(k + i));
      do { last = arc; i++; arc = getSunLongitude(getNewMoonDay(k + i)); } while (arc !== last && i < 14);
      return i - 1;
    }
    function solar2lunar(dd, mm, yy){
      var dayNumber = jdFromDate(dd, mm, yy);
      var k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
      var monthStart = getNewMoonDay(k + 1);
      if (monthStart > dayNumber) monthStart = getNewMoonDay(k);
      var a11 = getLunarMonth11(yy), b11 = a11, lunarYear;
      if (a11 >= monthStart) { lunarYear = yy; a11 = getLunarMonth11(yy - 1); }
      else { lunarYear = yy + 1; b11 = getLunarMonth11(yy + 1); }
      var lunarDay = dayNumber - monthStart + 1;
      var diff = Math.floor((monthStart - a11) / 29);
      var lunarLeap = 0, lunarMonth = diff + 11;
      if (b11 - a11 > 365) {
        var lmd = getLeapMonthOffset(a11);
        if (diff >= lmd) { lunarMonth = diff + 10; if (diff === lmd) lunarLeap = 1; }
      }
      if (lunarMonth > 12) lunarMonth -= 12;
      if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
      return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: lunarLeap };
    }
    // Shared civil-day convention: the solar-term month begins on its UTC+7 transition date.
    function solarMonthBranch(dd,mm,yy){var j=jdFromDate(dd,mm,yy),sector=getSunLongitude(j+1-1e-7,24);return ((Math.floor((sector+1)/2)+3)%12+12)%12;}
    window.TM_LUNAR_CORE=Object.freeze({solar2lunar:solar2lunar,jdFromDate:jdFromDate,napAm:NAP_AM,sunSector:getSunLongitude,solarMonthBranch:solarMonthBranch});
    /* Can Chi của NGÀY (từ số ngày Julius) và của GIỜ (suy từ Can ngày) */
    function dayCanChi(dd, mm, yy){
      var j = jdFromDate(dd, mm, yy);
      return { can: CAN[(j + 9) % 10], chi: CHI[(j + 1) % 12], canIdx: (j + 9) % 10 };
    }
    function hourCanChi(dayCanIdx, gioIdx){ return CAN[(((dayCanIdx % 5) * 2) + gioIdx) % 10] + " " + CHI[gioIdx]; }
    /* Ngũ Hành Cục — suy xác định từ Can Chi của cung Mệnh: an Can cho 12 cung
       bắt đầu từ cung Dần (ngũ hổ độn theo Can năm), ghép Can–Chi của cung Mệnh
       thành một cặp trong chu kỳ 60, lấy hành nạp âm của cặp đó → tên Cục. */
    function nguHanhCuc(yearStemIdx, menhChiIdx){
      var danStem = ((yearStemIdx % 5) * 2 + 2) % 10;
      var step = ((menhChiIdx - 2) % 12 + 12) % 12;
      var stem = (danStem + step) % 10;
      for (var k = 0; k < 60; k++){
        if (k % 10 === stem && k % 12 === menhChiIdx){
          var e = NAP_AM[Math.floor(k / 2)].e;
          return { "Thủy":"Thủy Nhị Cục", "Mộc":"Mộc Tam Cục", "Kim":"Kim Tứ Cục", "Thổ":"Thổ Ngũ Cục", "Hỏa":"Hỏa Lục Cục" }[e] || "";
        }
      }
      return "";
    }

    /* Star canvas: one loop, 30fps maximum; pause when hidden or motion is reduced. */
    (function(){
      var cv=$("stars"),ctx=cv&&cv.getContext("2d");if(!ctx)return;
      var W,H,stars=[],raf=0,last=0,mq=matchMedia("(prefers-reduced-motion: reduce)");
      function stopped(){return document.hidden||mq.matches||document.documentElement.classList.contains("rm")||document.documentElement.classList.contains("paused");}
      function paint(animate){ctx.clearRect(0,0,W,H);for(var i=0;i<stars.length;i++){var st=stars[i];if(animate)st.p+=st.s;var alpha=.25+Math.abs(Math.sin(st.p))*.6;ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,Math.PI*2);ctx.fillStyle="rgba(226,198,129,"+alpha+")";ctx.fill();}}
      function draw(t){raf=0;if(stopped())return;if(t-last>=32){paint(true);last=t;}raf=requestAnimationFrame(draw);}
      function sync(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;paint(false);if(!stopped())raf=requestAnimationFrame(draw);}
      function resize(){W=innerWidth;H=innerHeight;var dpr=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+"px";cv.style.height=H+"px";ctx.setTransform(dpr,0,0,dpr,0,0);stars=[];var count=Math.min(100,Math.floor(W*H/15000));for(var i=0;i<count;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()+.3,p:Math.random()*Math.PI*2,s:.012+Math.random()*.02});sync();}
      var timer;window.addEventListener("resize",function(){clearTimeout(timer);timer=setTimeout(resize,120);},{passive:true});document.addEventListener("visibilitychange",sync);
      if(mq.addEventListener)mq.addEventListener("change",sync);
      new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});resize();
    })();

    /* ================= CHUYỂN TAB ================= */
    var tabBtns = document.querySelectorAll("nav.tabs button");
    tabBtns.forEach(function(btn){
      btn.addEventListener("click", function(){
        tabBtns.forEach(function(b){ b.classList.remove("active"); });
        btn.classList.add("active");
        document.querySelectorAll("section.page").forEach(function(s){ s.classList.remove("active"); });
        $("page-" + btn.getAttribute("data-tab")).classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    /* ================= 12 CON GIÁP: LƯỚI + CHI TIẾT ================= */
    function detailHtml(d, isAstro){
      if(isAstro&&window.TM_ASTRO_EDITORIAL)return window.TM_ASTRO_EDITORIAL.render(d.id);
      var h = '<button type="button" class="back-link" data-back>← Quay lại danh sách</button>';
      h += '<div class="result-card" style="margin-top:10px"><div class="detail-top">' +
           '<div class="big-glyph">' + (isAstro ? d.glyph : window.TMGuardianImg(d.id, 'Linh thú ' + d.animal)) + '</div><div>' +
           '<h3>' + esc(d.name) + (isAstro ? ' <span style="font-size:1.1rem;color:var(--ink-mute)">' + esc(d.en) + '</span>' : '') + '</h3>' +
           '<div class="sub">' + (isAstro
              ? esc(d.dates) + ' · Nguyên tố ' + esc(d.element) + ' · Hành tinh chủ quản: ' + esc(d.planet)
              : 'Con giáp: ' + esc(d.animal) + ' (' + esc(d.han) + ' ' + esc(d.canChi) + ') · Hành của chi: ' + esc(d.element) + ' — aura cá nhân tính theo ngũ hành nạp âm của từng năm sinh') +
           '</div></div></div>';
      if (isAstro) {
        var depth = window.TM_ASTRO_DEPTH[d.id];
        if(depth) h += '<div class="block"><h3>Một tình huống để thử</h3><p>'+esc(depth[1])+'</p></div>';
        /* ===== 12 CUNG HOÀNG ĐẠO: chỉ có dữ kiện Mặt Trời từ ngày sinh (L/M) ===== */
        var aIdx = ASTRO.indexOf(d);
        var modality = ["Tiên phong (Cardinal)", "Kiên định (Fixed)", "Linh hoạt (Mutable)"][((aIdx % 3) + 3) % 3];
        var famName = { "Lửa":"Lửa (Fire)", "Nước":"Nước (Water)", "Đất":"Đất (Earth)", "Khí":"Khí (Air)" }[d.element] || d.element;
        h += '<div class="block"><h3>Lớp phân tích hiện có</h3><p><span class="chip">☀ Phân tích cơ bản theo Mặt Trời (Sun Sign)</span></p>' +
             '<p>Trang chỉ có <b>ngày sinh</b> nên lớp dữ kiện xác định được hiện tại là cung Mặt Trời. Các lớp sâu hơn (Mặt Trăng, cung Mọc, nhà, góc hợp…) cần <b>giờ sinh chính xác và nơi sinh</b> — Thiên Mệnh không tự đoán khi thiếu dữ kiện.</p>' +
             structRows([
               ["Mặt Trời (Sun)", esc(d.name) + " — bản sắc cốt lõi, ý chí và cách tỏa sáng"],
               ["Thể (Modality)", modality + " — nhịp vận hành đặc trưng của cung"],
               ["Họ nguyên tố", famName],
               ["Hành tinh chủ quản", esc(d.planet)]
             ]) + '</div>';
        h += '<div class="block"><h3>Big Three — bộ ba nền tảng</h3>' + structRows([
               ["☀ Sun · Mặt Trời", "<b>" + esc(d.name) + "</b> — đã có dữ kiện từ ngày sinh, xem luận giải bên dưới"],
               ["☾ Moon · Mặt Trăng", "Cần giờ sinh chính xác — <i>Chưa có đủ dữ liệu để tính chính xác.</i>"],
               ["↑ Rising · Cung Mọc", "Cần giờ sinh + nơi sinh — <i>Chưa có đủ dữ liệu để tính chính xác.</i>"]
             ]) +
             '<p class="qual-note">Các lớp chờ engine chiêm tinh: Mercury (tư duy) · Venus &amp; Mars (tình cảm, ham muốn) · Jupiter (mở rộng) · Saturn (cấu trúc) · Uranus / Neptune / Pluto (chủ đề thế hệ) · 12 nhà · góc hợp giữa các hành tinh · trạng thái nghịch hành · phân bố nguyên tố &amp; thể trên toàn lá số. Khi engine có dữ kiện hành tinh thật, từng lớp sẽ mở kèm nút “Vì sao?” chỉ về vị trí hành tinh tương ứng.</p></div>';
        h += '<div class="block"><h3>Bản sắc Mặt Trời — điểm mạnh &amp; mặt cần quan sát</h3><p>' + esc(d.trait) + '</p></div>';
        h += '<div class="block"><h3>Sự nghiệp & tài lộc</h3><p>' + esc(d.career) + '</p></div>';
        h += '<div class="block"><h3>Tình cảm & sức hút</h3><p>' + esc(d.love) + '</p></div>';
        h += '<div class="block"><h3>May mắn</h3><div class="lucky-row"><span class="chip">' + esc(d.lucky) + '</span></div></div>';
        h += whyBlock(tmEnvelope(
          ["Cung Mặt Trời: " + esc(d.name) + " (" + esc(d.dates) + ")", "Nguyên tố: " + esc(d.element), "Thể: " + modality, "Hành tinh chủ quản: " + esc(d.planet)],
          ["Cung Mặt Trời được xác định thuần túy từ ngày / tháng sinh dương lịch theo bảng khoảng ngày của 12 cung", "Thể (Tiên phong / Kiên định / Linh hoạt) là thuộc tính cố định của chính cung, không phải suy đoán cá nhân"],
          "Phần diễn giải hiện tại chỉ dựa trên cung Mặt Trời. Mặt Trăng, cung Mọc, nhà và góc hợp chưa được tính vì thiếu giờ sinh và nơi sinh — khi có đủ dữ kiện, Thiên Mệnh sẽ mở thêm các lớp đó thay vì đoán thay cho bạn."));
      } else {
        /* ===== 12 CON GIÁP: hồ sơ cấu trúc + 60 Hoa Giáp + tương tác (I/J/K) ===== */
        var p = ZPRO[d.id] || null;
        var ze = ZODIAC_EDITORIAL[d.id] || null;
        var hg = d.years.map(function(y){
          var lun = solar2lunar(1, 7, y);
          var off = ((lun.year - 1924) % 60 + 60) % 60;
          return y + " · " + CAN[off % 10] + " " + CHI[off % 12] + " · " + NAP_AM[Math.floor(off / 2)].n;
        });
        h += window.TM_HOA.animalHtml(d.id);
        h += '<div class="block"><h3>Bản sắc cốt lõi</h3><p>' + esc(ze ? ze.core : d.trait) + '</p>' + (p ? structRows([
               ["Điểm mạnh", esc(p.strong)], ["Mặt dễ mất cân bằng", esc(p.shadow)],
               ["Khi chịu áp lực", esc(p.pressure)], ["Phong cách giao tiếp", esc(p.comm)]
             ]) : "") + '</div>';
        h += '<div class="block"><h3>Sự nghiệp</h3><p>' + esc(ze ? ze.work : d.career) + '</p>' + (p ? structRows([
               ["Môi trường phù hợp", esc(p.env)], ["Phong cách làm việc", esc(p.work)],
               ["Cách lãnh đạo", esc(p.lead)], ["Thách thức thường gặp", esc(p.risk)]
             ]) : "") + '</div>';
        h += '<div class="block"><h3>Tài chính</h3>' + (p ? structRows([
               ["Thái độ với tiền", esc(p.money)], ["Điểm mạnh", esc(p.mStrong)], ["Điểm cần chú ý", esc(p.mWatch)]
             ]) : '<p>' + esc(d.career) + '</p>') + '</div>';
        h += '<div class="block"><h3>Tình cảm</h3><p>' + esc(ze ? ze.relation : d.love) + '</p>' + (p ? structRows([
               ["Cách thể hiện", esc(p.loveStyle)], ["Nhu cầu tình cảm", esc(p.loveNeed)], ["Điểm dễ xung đột", esc(p.loveFriction)]
             ]) : "") + '</div>';
        if (p) h += '<div class="block"><h3>Gia đạo</h3><p>' + esc(p.family) + '</p></div>';
        if (ze) h += '<div class="block"><h3>Ví dụ đời thường</h3><p>' + esc(ze.example) + '</p></div>';
        var chiIdx = CHI.indexOf(d.canChi), tamG = null, xungG = null;
        TAMTAI_GROUPS.forEach(function(g){ if (g.indexOf(d.canChi) >= 0) tamG = g; });
        XUNG_GROUPS.forEach(function(g){ if (g.indexOf(d.canChi) >= 0) xungG = g; });
        var lucHop = LUC_HOP[d.canChi], xung = CHI[(chiIdx + 6) % 12], hai = LUC_HAI[d.canChi];
        h += '<div class="block"><h3>Các mối tương tác truyền thống</h3>' + structRows([
               ["Tam Hợp", esc(tamG ? tamG.join(" – ") : "") + " — cùng nhóm tam hợp: bộ ba được truyền thống coi là bổ trợ, cùng chí hướng"],
               ["Lục Hợp", esc(d.canChi) + " – " + esc(lucHop || "") + " — cặp “quý nhân” tượng trưng: dễ tin cậy và nâng đỡ nhau"],
               ["Lục Xung", esc(d.canChi) + " – " + esc(xung) + " — hai chi đối diện trên vòng địa chi: nhịp sống khác nhau, cần giao tiếp rõ ràng — khác biệt không có nghĩa là không hợp"],
               ["Lục Hại", esc(d.canChi) + " – " + esc(hai || "") + " — cặp dễ hiểu lầm ngầm theo truyền thống: nên nói thẳng mong muốn thay vì để bụng"],
               ["Tứ Hành Xung", esc(xungG ? xungG.join(" – ") : "") + " — nhóm bốn chi xung nhau: động lực mạnh, hợp khi cần đổi mới, cần nhường nhịn khi sống chung"]
             ]) + '<p class="qual-note">Đây là các quan hệ tượng trưng trong hệ địa chi truyền thống — dùng để hiểu thêm về nhau, không phải nhãn “tốt / xấu” gắn cho bất kỳ ai.</p></div>';
        h += '<div class="block"><h3>Nhịp sống &amp; cân bằng</h3><p>' + esc(ze ? ze.balance : d.health) + '</p><p class="qual-note">Đây là gợi ý tự quan sát lối sống, không phải lời khuyên y tế và không dùng để chẩn đoán.</p></div>';
        h += '<div class="block"><h3>Mức nổi bật theo diễn giải truyền thống</h3><div class="scores">' +
             scoreRow("Tài lộc · Công danh", d.scores.td) + scoreRow("Tình cảm", d.scores.tc) +
             scoreRow("Nhịp sống · Cân bằng", d.scores.sk) + scoreRow("Gia đạo", d.scores.gd) + '</div>' +
             '<p class="qual-note">Thiên Mệnh hiển thị mức định tính (Nổi bật · Khá nổi bật · Cân bằng · Cần quan sát) thay cho điểm số, vì các mức này là diễn giải truyền thống chứ không có công thức điểm xác định.</p></div>';
        h += '<div class="block"><h3>May mắn</h3><div class="lucky-row"><span class="chip">' + esc(d.lucky) + '</span></div></div>';
        h += whyBlock(tmEnvelope(
          ["Địa chi: " + esc(d.canChi) + " (" + esc(d.han) + ") — hành của chi: " + esc(d.element), "Nhóm tam hợp: " + esc(tamG ? tamG.join(" – ") : ""), "Lục hợp: " + esc(d.canChi) + " – " + esc(lucHop || ""), "Ví dụ Hoa Giáp: " + esc(hg[hg.length - 1] || "")],
          ["Quan hệ Tam Hợp / Lục Hợp / Lục Xung / Lục Hại / Tứ Hành Xung lấy từ bảng địa chi truyền thống", "Tuổi con giáp tính theo năm âm lịch của ngày sinh (đổi tại Tết Nguyên Đán), không tính theo 1/1 dương lịch"],
          "Hành của địa chi chỉ là thuộc tính của chi — KHÔNG phải mệnh của bạn. Aura và nạp âm cá nhân chỉ xác định khi biết năm sinh thật (Can Chi năm → nạp âm), và được hiển thị riêng trong lá số / hồ sơ của bạn."));
      }
      h += '</div>';
      return h;
    }
    function bindDetail(container, gridEl){
      container.querySelector("[data-back]").addEventListener("click", function(){
        container.classList.remove("show"); container.innerHTML = "";
        gridEl.style.display = "";
        gridEl.scrollIntoView({ behavior:"smooth", block:"start" });
      });
    }
    function buildGrid(gridId, detailId, data, subFn, isAstro){
      var grid = $(gridId), detail = $(detailId);
      data.forEach(function(d){
        var b = document.createElement("button");
        b.type = "button"; b.className = "sign-card"; b.dataset.entry = d.id;
        b.innerHTML = '<span class="glyph' + (isAstro ? " sm" : "") + '">' + (isAstro ? d.glyph : window.TMGuardianImg(d.id, 'Linh thú ' + d.animal)) + '</span>' +
                      '<span class="nm">' + esc(isAstro ? d.name : d.animal) + '</span>' +
                      '<span class="sub">' + esc(subFn(d)) + '</span>';
        function openEntry(){
          if (!isAstro) setUserMascot(d);
          detail.dataset.entry = d.id;
          detail.innerHTML = detailHtml(d, isAstro);
          detail.classList.add("show");
          grid.style.display = "none";
          bindDetail(detail, grid);
          detail.scrollIntoView({ behavior:"smooth", block:"start" });
        }
        b.addEventListener("click", function(){
          if(isAstro&&window.TM_MODULES&&!window.TM_MODULES.ready('astro')){
            detail.dataset.pendingEntry=d.id;
            window.TM_MODULES.load('astro').then(function(){
              if(detail.dataset.pendingEntry===d.id&&document.getElementById('page-hoang-dao').classList.contains('active'))openEntry();
            }).catch(function(){});return;
          }
          openEntry();
        });
        grid.appendChild(b);
      });
    }
    buildGrid("zodiacGrid", "zodiacDetail", ZODIAC, function(d){ return d.name + " · " + d.years.slice(-3).join(", ") + "…"; }, false);
    buildGrid("astroGrid", "astroDetail", ASTRO, function(d){ return d.dates + " · " + d.element; }, true);

    /* ================= THIÊN BÀN 12 CUNG & VẬN HẠN ================= */
    /* Thứ tự 12 cung đi ngược chiều kim đồng hồ từ cung Mệnh (theo phép an cung dân gian) */
    var CUNG_SEQ = ["Mệnh","Phụ Mẫu","Phúc Đức","Điền Trạch","Quan Lộc","Nô Bộc","Thiên Di","Tật Ách","Tài Bạch","Tử Tức","Phu Thê","Huynh Đệ"];
    var CUNG_NOTE = {
      "Mệnh":"Bản thân, tính cách, dung mạo", "Phụ Mẫu":"Cha mẹ, bề trên nâng đỡ", "Phúc Đức":"Phúc tổ tiên, tâm linh",
      "Điền Trạch":"Nhà cửa, đất đai, quê hương", "Quan Lộc":"Công danh, sự nghiệp", "Nô Bộc":"Bạn bè, cộng sự, người giúp việc",
      "Thiên Di":"Ra ngoài, di chuyển, ngoại giao", "Tật Ách":"Sức khỏe, bệnh tật", "Tài Bạch":"Tiền bạc, cách kiếm & giữ tiền",
      "Tử Tức":"Con cái, hậu duệ", "Phu Thê":"Hôn nhân, bạn đời", "Huynh Đệ":"Anh chị em, bạn thân"
    };
    /* Vị trí 12 địa chi trên bàn vuông 4x4 (hàng, cột) — Tý ở đáy, đi thuận chiều kim đồng hồ */
    var CHI_POS = { "Tỵ":[0,0], "Ngọ":[0,1], "Mùi":[0,2], "Thân":[0,3], "Dậu":[1,3], "Tuất":[2,3],
                    "Hợi":[3,3], "Tý":[3,2], "Sửu":[3,1], "Dần":[3,0], "Mão":[2,0], "Thìn":[1,0] };
    /* Cấu trúc 12 cung suy xác định từ vị trí cung Mệnh: cung đối (lệch 6) và
       tam phương (lệch 4 / 8) là quan hệ hình học trên bàn, không phải an sao. */
    function thienBanStructureHtml(menhChiIdx){
      function chiAt(off){ return CHI[((menhChiIdx - off) % 12 + 12) % 12]; }
      var rows = CUNG_SEQ.map(function(name, o){
        return '<div class="fr"><span class="fk">' + name + '</span><span class="fv">Chi ' + chiAt(o) + ' · đối: ' + CUNG_SEQ[(o + 6) % 12] + '</span></div>';
      }).join("");
      return '<h4 style="margin:16px 0 4px;color:var(--gold-bright)">12 cung — vị trí &amp; cung đối</h4>' +
        '<div class="facts-grid">' + rows + '</div>' +
        '<p style="margin-top:10px"><b>Tam Phương Tứ Chính của cung Mệnh:</b> Mệnh (chi ' + chiAt(0) + ') · ' + CUNG_SEQ[6] + ' (chi ' + chiAt(6) + ', cung đối) · ' + CUNG_SEQ[4] + ' (chi ' + chiAt(4) + ') · ' + CUNG_SEQ[8] + ' (chi ' + chiAt(8) + ') — bốn cung này luôn được đọc cùng nhau theo truyền thống.</p>' +
        '<p class="qual-note">Sao trong từng cung — chính tinh (Tử Vi, Thiên Cơ, Thái Dương, Vũ Khúc, Thiên Đồng, Liêm Trinh, Thiên Phủ, Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân), phụ tinh (Tả Phù, Hữu Bật, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt, Lộc Tồn, Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp) và Tứ Hóa — cần engine an sao xác định. Hiện <b>chưa có đủ dữ liệu để tính chính xác</b>, Thiên Mệnh không tự đặt sao vào cung.</p>';
    }
    function cungProfHtml(off, menhChiIdx){
      var name = CUNG_SEQ[off];
      function chiAt(o){ return CHI[((menhChiIdx - o) % 12 + 12) % 12]; }
      var prof = null;
      if (window.TM_CUNG_PROFILES) for (var i = 0; i < window.TM_CUNG_PROFILES.length; i++) if (window.TM_CUNG_PROFILES[i].name === name) prof = window.TM_CUNG_PROFILES[i];
      var facts = '<h4 style="margin:16px 0 4px;color:var(--gold-bright)">Dữ kiện đã tính của bạn · Cung ' + name + '</h4>' +
        '<div class="facts-grid">' +
        '<div class="fr"><span class="fk">Cung</span><span class="fv">' + name + ' — ' + CUNG_NOTE[name] + '</span></div>' +
        '<div class="fr"><span class="fk">An tại</span><span class="fv">Chi ' + chiAt(off) + '</span></div>' +
        '<div class="fr"><span class="fk">Cung đối</span><span class="fv">' + CUNG_SEQ[(off + 6) % 12] + ' · Chi ' + chiAt((off + 6) % 12) + '</span></div>' +
        '<div class="fr"><span class="fk">Tam phương</span><span class="fv">' + [0, 4, 8].map(function(d){ var o = (off + d) % 12; return CUNG_SEQ[o] + ' (Chi ' + chiAt(o) + ')'; }).join(' · ') + '</span></div>' +
        (off === 0 ? '<div class="fr"><span class="fk">Vai trò</span><span class="fv">Cung Mệnh — điểm bắt đầu của lá số</span></div>' : '') +
        '</div>' +
        '<p class="qual-note">Vị trí cung được an từ tháng sinh âm lịch và giờ sinh theo phép dân gian mà Thiên Mệnh đang dùng. Sao trong cung chưa được tính — Thiên Mệnh chưa có engine an sao đã kiểm chứng nên không đặt sao vào cung này.</p>';
      if (!prof) return facts + '<p class="qual-note">Hồ sơ chi tiết của cung này đang được biên soạn.</p>';
      var S = prof.sections;
      function sec(title, paras){ return '<h4 style="margin:14px 0 4px;color:var(--gold-bright)">' + title + '</h4>' + (paras || []).map(function(pa){ return '<p>' + esc(pa) + '</p>'; }).join(''); }
      var doc = '<h4 style="margin:16px 0 4px;color:var(--gold-bright)">Tài liệu giải thích chung · Cung ' + name + '</h4>' +
        '<p class="qual-note">Phần dưới đây là hồ sơ học về cung ' + name + ' trong hệ luận truyền thống — dùng cho mọi lá số, không phải lời luận riêng từ lá số của bạn.</p>' +
        sec('Cung này nói về điều gì', S.veDieuGi) +
        sec('Cách đọc cùng các cung liên quan', S.docLienQuan) +
        sec('Yếu tố cần xét thêm', S.yeuTo) +
        sec('Ví dụ đời thường', S.viDu) +
        sec('Cách hiểu sai thường gặp', S.hieuSai) +
        ((S.docTiep && S.docTiep.length) ? '<h4 style="margin:14px 0 4px;color:var(--gold-bright)">Bài đọc tiếp</h4><p>' + S.docTiep.map(function(l){ return '<a href="' + l.href + '">' + esc(l.label) + '</a>'; }).join(' · ') + '</p>' : '');
      return facts + doc;
    }
    function starGuideHtml(){
      return '<details class="tm-star-guide"><summary>Thư viện 14 chính tinh · tìm hiểu cách đọc sao</summary><p style="color:var(--ink-mute);font-size:.86rem">Đây là từ điển biểu tượng để học cách đọc, không phải danh sách sao đã an cho bạn. Cùng một sao cần được xét cùng cung, các sao đi kèm và hệ quy tắc đang dùng; không kết luận vận mệnh từ tên sao đơn lẻ.</p><label><span style="font-size:.82rem">Tìm tên sao hoặc chủ đề</span><input class="tm-star-search" type="search" data-star-search placeholder="Ví dụ: Thiên Cơ, giao tiếp, trách nhiệm…" /></label><div class="tm-star-list">'+window.TM_STAR_GLOSSARY.map(function(s){var pr=null;if(window.TM_STAR_PROFILES)for(var i=0;i<window.TM_STAR_PROFILES.length;i++)if(window.TM_STAR_PROFILES[i].name===s[0])pr=window.TM_STAR_PROFILES[i];var full='';if(pr){var HD={veDieuGi:'Sao này nói về điều gì',docCungSao:'Cách đọc sao cùng cung và sao đi kèm',yeuTo:'Yếu tố cần xét thêm',viDu:'Ví dụ đời thường',hieuSai:'Cách hiểu sai thường gặp'};full='<details class="tm-star-full"><summary>Hồ sơ đầy đủ · '+esc(pr.system)+' · hóa khí '+esc(pr.hoaKhi)+'</summary>'+Object.keys(HD).map(function(k){return '<h6>'+HD[k]+'</h6>'+(pr.sections[k]||[]).map(function(pa){return '<p>'+esc(pa)+'</p>';}).join('');}).join('')+'</details>';}return '<article class="tm-star-item"><h5>'+esc(s[0])+(pr?' <span class="tm-star-han">'+esc(pr.han)+'</span>':'')+'</h5><p>'+esc(s[1])+'</p>'+full+'</article>';}).join('')+'<p class="tm-star-empty" hidden role="status">Chưa tìm thấy sao phù hợp. Thử tên ngắn hơn hoặc bỏ dấu.</p></div><p style="font-size:.78rem;color:var(--ink-mute);margin-bottom:0">Thuật ngữ 14 chính tinh được đối chiếu <a href="https://github.com/SylarLong/iztro-docs/blob/main/learn/star.md" target="_blank" rel="noopener noreferrer">tài liệu iztro</a>. Các câu hỏi tự quan sát do Thiên Mệnh biên soạn.</p></details>';
    }
    function thienBanHtml(lunarMonth, gioIdx, centerHtml){
      var menhChiIdx = ((2 + (lunarMonth - 1) - (gioIdx == null ? 0 : gioIdx)) % 12 + 12) % 12;
      var cells = {};
      CHI.forEach(function(chiName, ci){
        var off = ((menhChiIdx - ci) % 12 + 12) % 12;
        var cung = CUNG_SEQ[off];
        cells[CHI_POS[chiName][0] + "," + CHI_POS[chiName][1]] =
          '<div class="tb-cell' + (cung === "Mệnh" ? " is-menh" : "") + '">' +
          '<div class="cung">' + cung + '</div><div class="chi">Cung ' + chiName + '</div>' +
          '<div class="note">' + CUNG_NOTE[cung] + '</div></div>';
      });
      var h = '<div class="thienban">';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
        if (r >= 1 && r <= 2 && c >= 1 && c <= 2) { if (r === 1 && c === 1) h += '<div class="tb-center">' + centerHtml + '</div>'; }
        else h += cells[r + "," + c];
      }
      return h + '</div><p style="font-size:.8rem;color:var(--ink-mute);margin-top:8px">Cách an cung tham khảo theo phép dân gian: cung Mệnh an từ tháng sinh âm lịch và giờ sinh; sơ đồ này chỉ được tạo khi đã nhập giờ sinh. Đây là bố cục tham khảo, không thay thế lá số đẩu số an sao đầy đủ bởi thầy tử vi.</p>';
    }

    /* Sao Cửu Diệu chiếu mệnh theo tuổi âm lịch (tuổi mụ) — chu kỳ 9 năm */
    var SAO_NAM = ["La Hầu","Thổ Tú","Thủy Diệu","Thái Bạch","Thái Dương","Vân Hớn","Kế Đô","Thái Âm","Mộc Đức"];
    var SAO_NU  = ["Kế Đô","Vân Hớn","Mộc Đức","Thái Âm","Thổ Tú","La Hầu","Thái Dương","Thái Bạch","Thủy Diệu"];
    var SAO_INFO = {
      "Thái Dương":{ t:"good", n:"Trong cách diễn giải dân gian, Thái Dương gắn với ánh sáng, danh tiếng và sự ghi nhận. Có thể dùng hình tượng này để nhắc mình trình bày năng lực rõ hơn: tổng kết một dự án, chia sẻ kinh nghiệm và ghi công cộng sự. Sự công nhận vẫn cần được xây từ chất lượng công việc thực tế." },
      "Thái Âm":{ t:"good", n:"Thái Âm thường được gắn với sự mềm mại, tích lũy và đời sống gia đình. Một cách vận dụng gần gũi là sắp lại nhịp nghỉ ngơi, dành thời gian cho người thân và bàn rõ kế hoạch chung. Tên sao không bảo đảm chuyện tình cảm hay tiền bạc sẽ tự thuận lợi." },
      "Mộc Đức":{ t:"good", n:"Mộc Đức mang sắc thái phúc lành và sự nâng đỡ trong dân gian. Hãy nghĩ tới việc nuôi những mối quan hệ có qua có lại: cảm ơn người đã giúp, chia sẻ điều mình biết và giữ lời hứa nhỏ. Cơ hội cần được đánh giá bằng điều kiện thực tế trước khi nhận lời." },
      "Thủy Diệu":{ t:"mid", n:"Thủy Diệu gợi hình tượng dòng nước: có khả năng kết nối nhưng cũng cần giữ nhịp. Trong sinh hoạt, có thể lấy đó làm lời nhắc nghe đủ ý, xác nhận thông tin và chuẩn bị kỹ khi di chuyển. Đây không phải dấu hiệu dự báo tai nạn hay kết quả tài chính." },
      "Vân Hớn":{ t:"mid", n:"Vân Hớn thường đi cùng lời nhắc về nóng nảy và bất đồng. Khi có việc chưa vừa ý, thử tách sự kiện khỏi cảm xúc, đọc lại tin nhắn trước khi gửi và thống nhất trách nhiệm bằng lời rõ ràng. Không cần chờ có sao này mới thực hành giao tiếp thận trọng." },
      "Thổ Tú":{ t:"mid", n:"Thổ Tú có thể được đọc như lời nhắc kiên nhẫn trước những việc vướng víu nhỏ. Một lịch trình có khoảng đệm, danh sách giấy tờ và việc chia nhỏ mục tiêu giúp giảm áp lực. Chậm tiến độ không đồng nghĩa cả năm bất lợi hay một kế hoạch nhất định sẽ thất bại." },
      "La Hầu":{ t:"bad", n:"La Hầu thường được dân gian nhắc cùng chuyện thị phi và tranh luận. Cách hiểu hữu ích là hạn chế truyền lời chưa kiểm chứng, giữ hồ sơ thỏa thuận và tìm cách giải quyết bất đồng bằng dữ kiện. Sao này không xác định ai sẽ gây hại cho bạn và không dùng để kết luận về sức khỏe." },
      "Thái Bạch":{ t:"bad", n:"Thái Bạch thường gắn với lời nhắc thận trọng về nguồn lực. Bạn có thể rà lại chi tiêu, nghĩa vụ đang có và mức dự phòng như một thói quen quản lý thông thường. Không suy ra chắc chắn mất tiền, cũng không quyết định đầu tư, vay hay bảo lãnh chỉ từ tên sao." },
      "Kế Đô":{ t:"bad", n:"Kế Đô thường được kể với sắc thái nhiều tâm tư và chuyện cần thu xếp. Hãy dùng phần này để tự hỏi việc gì đang khiến mình quá tải, ai có thể cùng chia việc và nhu cầu nào chưa được nói. Tên sao không khiến một giới tính hay một người mặc nhiên gặp chuyện xấu." }
    };
    var TAMTAI_GROUPS = [ ["Thân","Tý","Thìn"], ["Dần","Ngọ","Tuất"], ["Tỵ","Dậu","Sửu"], ["Hợi","Mão","Mùi"] ];
    var TAMTAI_YEARS  = [ ["Dần","Mão","Thìn"], ["Thân","Dậu","Tuất"], ["Hợi","Tý","Sửu"], ["Tỵ","Ngọ","Mùi"] ];
    var HOANGOC = [
      { n:"Nhất Cát", t:"good", d:"Trong phép tra dân gian, đây là một trong ba cung được xem là thuận khi cân nhắc việc nhà cửa. Kết quả không thay thế việc kiểm tra tài chính, pháp lý, kết cấu và điều kiện thực tế." },
      { n:"Nhì Nghi", t:"good", d:"Trong phép tra dân gian, đây là một trong ba cung được xem là thuận khi cân nhắc việc nhà cửa. Không dùng tên cung để dự báo tài lộc hoặc kết quả của một dự án." },
      { n:"Tam Địa Sát", t:"bad", d:"Trong phép tra dân gian, đây là cung thường được khuyên cân nhắc kỹ trước việc nhà cửa. Nên dựa vào hồ sơ pháp lý, ngân sách, kỹ thuật và hoàn cảnh gia đình để quyết định." },
      { n:"Tứ Tấn Tài", t:"good", d:"Trong phép tra dân gian, đây là một trong ba cung được xem là thuận khi cân nhắc việc nhà cửa. Tên gọi không bảo đảm lợi nhuận, tài lộc hay tiến độ." },
      { n:"Ngũ Thọ Tử", t:"bad", d:"Trong phép tra dân gian, đây là cung thường được khuyên cân nhắc kỹ trước việc nhà cửa. Không suy diễn tên cung thành dự báo sức khỏe, tuổi thọ hoặc quan hệ gia đình." },
      { n:"Lục Hoang Ốc", t:"bad", d:"Trong phép tra dân gian, đây là cung thường được khuyên cân nhắc kỹ trước việc nhà cửa. Kết quả chỉ là thông tin văn hóa tham khảo, không quyết định việc nên hay không nên xây dựng." }
    ];
    function hanYearCanChi(year){
      return { can: CAN[((year + 6) % 10 + 10) % 10], chi: CHI[((year - 4) % 12 + 12) % 12] };
    }
    function hanDefaultYear(){ return new Date().getFullYear(); }
    function hanYearOptions(birthLunarYear){
      var cur = hanDefaultYear(), maxY = Math.max(cur + 10, birthLunarYear + 90), out = "";
      for (var y = birthLunarYear - 2; y <= maxY; y++) out += '<option value="' + y + '"' + (y === cur ? " selected" : "") + '>' + y + '</option>';
      return out;
    }
    function hanHtml(birthLunarYear, gender, chi, year){
      var yc = hanYearCanChi(year);
      var tuoiMu = year - birthLunarYear + 1;
      var footNote = '<p style="font-size:.82rem;color:var(--ink-mute);margin-top:10px"><b>Đọc đúng hệ:</b> Cửu Diệu ở đây được tra theo tuổi mụ và nhóm nam/nữ trong bảng dân gian; khác với các sao được an vào 12 cung của lá số Tử Vi, và khác vị trí hành tinh của bản đồ sao Tây phương. Tam Tai, Kim Lâu, Hoang Ốc và sao chiếu mệnh là các phép tính truyền thống mang tính tham khảo, không quyết định kết quả cuộc sống.</p>';
      if (tuoiMu <= 0){
        return '<div class="han-grid"><div class="han-box"><div class="k">Năm ' + year + ' · ' + yc.can + ' ' + yc.chi + '</div><div class="v">Trước năm sinh</div><p>Năm ' + year + ' đứng trước năm sinh âm lịch ' + birthLunarYear + ' của bạn nên chưa có tuổi mụ — các phép tra Cửu Diệu, Tam Tai, Kim Lâu và Hoang Ốc chỉ bắt đầu từ năm sinh (tuổi mụ 1). Hãy chọn từ năm ' + birthLunarYear + ' trở đi để xem.</p></div></div>' + footNote;
      }
      var saoArr = (gender === "Nam") ? SAO_NAM : SAO_NU;
      var sao = saoArr[((tuoiMu - 10) % 9 + 9) % 9];
      var si = SAO_INFO[sao];
      var gIdx = -1;
      TAMTAI_GROUPS.forEach(function(g, i){ if (g.indexOf(chi) >= 0) gIdx = i; });
      var inTamTai = TAMTAI_YEARS[gIdx].indexOf(yc.chi) >= 0;
      var ttPos = inTamTai ? (TAMTAI_YEARS[gIdx].indexOf(yc.chi) + 1) : 0;
      var klRem = tuoiMu % 9, kimLau = [1,3,6,8].indexOf(klRem) >= 0;
      var klName = { 1:"Kim Lâu Thân (bản thân)", 3:"Kim Lâu Thê (vợ/chồng)", 6:"Kim Lâu Tử (con cái)", 8:"Kim Lâu Lục Súc (vật nuôi, làm ăn)" }[klRem] || "";
      /* Mỗi chục tuổi tiến một cung và lặp theo chu kỳ sáu cung: 10→1, 60→6, 70→1, 100→4. */
      var tensStart = ((Math.floor(tuoiMu / 10) - 1) % 6 + 6) % 6 + 1;
      var hoCung = HOANGOC[((tensStart - 1 + (tuoiMu % 10)) % 6)];
      function tag(t){ return t === "good" ? '<span class="tag-good">Thuận lợi</span>' : (t === "bad" ? '<span class="tag-bad">Cần lưu ý</span>' : '<span class="tag-mid">Bình hòa</span>'); }
      return '<div class="han-grid">' +
        '<div class="han-box"><div class="k">Sao chiếu mệnh ' + year + '</div><div class="v">' + sao + '</div><p>' + tag(si.t) + ' · Tuổi âm lịch (tuổi mụ) năm ' + year + ': <b>' + tuoiMu + ' tuổi</b>. ' + si.n + '</p></div>' +
        '<div class="han-box"><div class="k">Tam Tai năm ' + year + ' (' + yc.can + ' ' + yc.chi + ')</div><div class="v">' + (inTamTai ? "Có phạm Tam Tai" : "Không phạm Tam Tai") + '</div><p>' +
          (inTamTai
            ? '<span class="tag-bad">Cần lưu ý</span> · Nhóm tuổi ' + TAMTAI_GROUPS[gIdx].join(" – ") + ' gặp Tam Tai vào các năm ' + TAMTAI_YEARS[gIdx].join(", ") + '; năm ' + year + ' là năm thứ ' + ttPos + ' trong hạn. Theo quan niệm dân gian, đây là lời nhắc rà soát kế hoạch và mức dự phòng trước việc lớn, không phải dự báo sức khỏe hay tài chính.'
            : '<span class="tag-good">Thuận lợi</span> · Nhóm tuổi ' + TAMTAI_GROUPS[gIdx].join(" – ") + ' gặp Tam Tai vào các năm ' + TAMTAI_YEARS[gIdx].join(", ") + ' — năm ' + yc.chi + ' ' + year + ' không nằm trong hạn của bạn.') + '</p></div>' +
        '<div class="han-box"><div class="k">Kim Lâu năm ' + year + '</div><div class="v">' + (kimLau ? "Phạm " + klName : "Không phạm Kim Lâu") + '</div><p>' +
          (kimLau
            ? '<span class="tag-bad">Cần lưu ý</span> · Tuổi mụ ' + tuoiMu + ' chia 9 dư ' + klRem + '. Dân gian kiêng cưới hỏi, xây nhà, khởi sự lớn vào năm phạm Kim Lâu.'
            : '<span class="tag-good">Không phạm theo phép tra</span> · Tuổi mụ ' + tuoiMu + ' chia 9 dư ' + klRem + ' — không thuộc các số Kim Lâu (dư 1, 3, 6, 8). Đây chỉ là kết quả quy ước dân gian; quyết định cưới hỏi hay xây dựng cần dựa trên điều kiện thực tế.') + '</p></div>' +
        '<div class="han-box"><div class="k">Hoang Ốc năm ' + year + '</div><div class="v">' + hoCung.n + '</div><p>' + tag(hoCung.t) + ' · ' + hoCung.d + '</p></div>' +
      '</div>' + footNote;
    }
    function han2026Html(birthLunarYear, gender, chi){ return hanHtml(birthLunarYear, gender, chi, 2026); }

    /* ================= XUẤT ẢNH CHIA SẺ (vẽ canvas) ================= */
    function wrapText(ctx, text, x, y, maxW, lh){
      var words = String(text).split(" "), line = "", yy = y;
      for (var i = 0; i < words.length; i++) {
        var test = line ? line + " " + words[i] : words[i];
        if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = words[i]; yy += lh; }
        else line = test;
      }
      if (line) { ctx.fillText(line, x, yy); yy += lh; }
      return yy;
    }
    /* ---------- Câu quote huyền bí — random mỗi lần xuất ảnh ---------- */
    var SHARE_QUOTES = [
      "Mệnh là hạt giống trời trao, vận là cách ta vun trồng mỗi ngày.",
      "Sao có thể chiếu đường, nhưng bước đi vẫn là của chính mình.",
      "Biết mệnh không phải để sợ, mà để sống thuận dòng và an yên.",
      "Trăng có khi tròn khi khuyết, đời người cũng vậy — khuyết rồi sẽ tròn.",
      "Vận mệnh mở cửa, nhưng chỉ người dám bước mới thấy đường.",
      "Gieo nhân lành trong hôm nay, gặt quả ngọt ở ngày mai.",
      "Tâm an thì vạn sự an; lòng sáng thì đường tự mở.",
      "Mỗi lá bài là một lời nhắc, không phải một bản án.",
      "Trời không phụ người có lòng — kiên trì là lá bùa mạnh nhất.",
      "Đêm càng tối, sao càng sáng; khó càng nhiều, chí càng bền.",
      "Họa phúc vô môn, do người tự chuốc — sống thiện là cách đổi vận đẹp nhất.",
      "Đừng hỏi đời cho ta những gì, hãy hỏi ta đã gieo gì cho đời.",
      "Nước chảy đá mòn, người bền chí thì núi cũng phải nhường đường.",
      "Vận tới như gió xuân — người tỉnh thức mới căng được buồm.",
      "Biết đủ là giàu, biết dừng là an, biết mình là sáng.",
      "Mỗi ngày mới là một trang lá số trắng, nét bút nằm trong tay bạn."
    ];
    var mascotImgCache = {};
    function loadMascotImg(id, src){
      if (!mascotImgCache[id]) {
        mascotImgCache[id] = new Promise(function(resolve){
          var im = new Image();
          im.onload = function(){ resolve(im); };
          im.onerror = function(){ resolve(null); };
          im.src = src || window.TM_GUARDIANS[id] || "";
        });
      }
      return mascotImgCache[id];
    }
    var frameImgCache = null;
    function loadFrameImg(){
      if (!frameImgCache) {
        frameImgCache = new Promise(function(resolve){
          var im = new Image();
          im.onload = function(){ resolve(im); };
          im.onerror = function(){ resolve(null); };
          im.src = window.__TM_UI_IMAGES[3];
        });
      }
      return frameImgCache;
    }
    /* Vẽ khung support dạng 9-patch: góc giữ nguyên, cạnh kéo giãn theo khổ ảnh */
    function drawSupportFrame(ctx, img, W, H){
      if (!img) return;
      var sx = 120, sy = 96, dx = 104, dy = 84, iw = img.width, ih = img.height;
      ctx.drawImage(img, 0, 0, sx, sy, 0, 0, dx, dy);
      ctx.drawImage(img, iw - sx, 0, sx, sy, W - dx, 0, dx, dy);
      ctx.drawImage(img, 0, ih - sy, sx, sy, 0, H - dy, dx, dy);
      ctx.drawImage(img, iw - sx, ih - sy, sx, sy, W - dx, H - dy, dx, dy);
      ctx.drawImage(img, sx, 0, iw - 2 * sx, sy, dx, 0, W - 2 * dx, dy);
      ctx.drawImage(img, sx, ih - sy, iw - 2 * sx, sy, dx, H - dy, W - 2 * dx, dy);
      ctx.drawImage(img, 0, sy, sx, ih - 2 * sy, 0, dy, dx, H - 2 * dy);
      ctx.drawImage(img, iw - sx, sy, sx, ih - 2 * sy, W - dx, dy, dx, H - 2 * dy);
    }
    function drawSparkle(ctx, x, y, r, a){
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = "#e2c681";
      ctx.beginPath();
      ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill(); ctx.restore();
    }
    function roundRectPath(ctx, x, y, w, h, r){
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
    function drawMascotMedallion(ctx,img,zd,cx,cy,r){
      var size=r*2,pad=12,x=cx-r,y=cy-r;
      ctx.save();
      var glow=ctx.createRadialGradient(cx,cy,r*.2,cx,cy,r*1.5);
      glow.addColorStop(0,"rgba(226,198,129,.22)");glow.addColorStop(1,"rgba(226,198,129,0)");
      ctx.fillStyle=glow;ctx.fillRect(x-r*.5,y-r*.5,size+r,size+r);
      roundRectPath(ctx,x,y,size,size,30);ctx.fillStyle="#0b0d24";ctx.fill();ctx.clip();
      if(img){
        var iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;
        var scale=Math.min(size/iw,size/ih);
        ctx.drawImage(img,cx-iw*scale/2,cy-ih*scale/2,iw*scale,ih*scale);
      }else{
        ctx.fillStyle="#e2c681";ctx.font="600 28px 'Noto Serif',serif";ctx.textAlign="center";
        ctx.fillText("Linh thú "+zd.animal,cx,cy);
      }
      ctx.restore();
      roundRectPath(ctx,x,y,size,size,30);ctx.strokeStyle="#c9a65a";ctx.lineWidth=3;ctx.stroke();
      roundRectPath(ctx,x-pad,y-pad,size+pad*2,size+pad*2,38);ctx.strokeStyle="rgba(201,166,90,.38)";ctx.lineWidth=1.5;ctx.stroke();
      drawSparkle(ctx,x+8,y+8,10,.95);drawSparkle(ctx,x+size-8,y+size-8,9,.9);
    }
    function shareImage(title, subtitle, lines, fileName, opts){
      opts = opts || {};
      var shuffleArt = document.getElementById("tarotArtShuffle");
      if (shuffleArt) shuffleArt.hidden = !opts.tarotArt;
      if (!opts.style) { var onBtn = document.querySelector("[data-exp-style].on"); if (onBtn) opts.style = onBtn.getAttribute("data-exp-style"); }
      window.__tmLastShare = { title: title, subtitle: subtitle, lines: lines, fileName: fileName, opts: opts };
      var mascots = opts.mascots || [];
      var quote = SHARE_QUOTES[Math.floor(Math.random() * SHARE_QUOTES.length)];
      var jobs = mascots.map(function(z){ return loadMascotImg(z.id, z.src); });
      jobs.push(loadFrameImg());
      var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      Promise.all([fontsReady].concat(jobs)).then(function(res){
        var imgs = res.slice(1, 1 + mascots.length);
        var frameImg = res[res.length - 1];
        try { drawShareImage(title, subtitle, lines, fileName, mascots, imgs, opts, quote, frameImg); }
        catch(e) { drawShareImage(title, subtitle, lines, fileName, mascots, mascots.map(function(){ return null; }), opts, quote, null); }
      });
    }
    function drawShareImage(title, subtitle, lines, fileName, mascots, imgs, opts, quote, frameImg){
      var W = 1080;
      var meas = document.createElement("canvas").getContext("2d");
      function wrapArr(text, font, maxW){
        meas.font = font;
        var words = String(text).split(" "), out = [], line = "";
        words.forEach(function(wd){
          var t = line ? line + " " + wd : wd;
          if (meas.measureText(t).width > maxW && line) { out.push(line); line = wd; } else line = t;
        });
        if (line) out.push(line);
        return out;
      }
      var F_TITLE = "700 60px 'Noto Serif', serif";
      var F_SUB = "32px 'Be Vietnam Pro', sans-serif";
      var F_BODY = "34px 'Be Vietnam Pro', sans-serif";
      var F_QUOTE = "italic 600 38px 'Noto Serif', serif";
      var F_CAP = "600 30px 'Be Vietnam Pro', sans-serif";
      var titleL = wrapArr(title, F_TITLE, 900);
      var subL = wrapArr(subtitle, F_SUB, 860);
      var bodyL = [];
      lines.forEach(function(ln){ wrapArr(ln, F_BODY, 850).forEach(function(x){ bodyL.push(x); }); });
      var quoteL = wrapArr("“" + quote + "”", F_QUOTE, 790);
      var dual = mascots.length >= 2;
      var mascotH = !mascots.length ? 6 : (dual ? 424 : 600);
      var H = 478 + titleL.length * 70 + subL.length * 46 + mascotH + bodyL.length * 52 + quoteL.length * 50;
      H = Math.max(1250, Math.min(3600, H));
      var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      var ctx = cv.getContext("2d");
      /* Bảng màu theo phong cách xuất (R): THIÊN MỆNH · THỦY MẶC · TINH KHÔNG */
      var PAL = (opts.style === "thuy-mac")
        ? { g0:"#262b31", g1:"#171b20", g2:"#0a0c0f", neb1:"rgba(178,190,198,.13)", neb2:"rgba(201,166,90,.07)", stars:46, starRGB:"206,214,218", frame:"#c3ccd2", frameSoft:"rgba(195,204,210,.4)", accent:"#d8c491", ink:"#f0efe8", sub:"#c6cbc0" }
        : (opts.style === "tinh-khong")
        ? { g0:"#0a1136", g1:"#04061a", g2:"#010208", neb1:"rgba(70,120,255,.20)", neb2:"rgba(150,90,255,.14)", stars:300, starRGB:"198,218,255", frame:"#a9bdf0", frameSoft:"rgba(169,189,240,.42)", accent:"#cfe0ff", ink:"#eef2ff", sub:"#bfcbf2" }
        : { g0:"#1d1145", g1:"#120a30", g2:"#08051a", neb1:"rgba(124,77,255,.30)", neb2:"rgba(201,166,90,.16)", stars:170, starRGB:"226,198,129", frame:"#c9a65a", frameSoft:"rgba(201,166,90,.45)", accent:"#e2c681", ink:"#E9E6F1", sub:"#c9c2e8" };
      /* Nền + tinh vân theo phong cách đã chọn */
      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, PAL.g0); grad.addColorStop(.55, PAL.g1); grad.addColorStop(1, PAL.g2);
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      var neb1 = ctx.createRadialGradient(180, 110, 40, 180, 110, 640);
      neb1.addColorStop(0, PAL.neb1); neb1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = neb1; ctx.fillRect(0, 0, W, H);
      var neb2 = ctx.createRadialGradient(W - 140, H - 190, 40, W - 140, H - 190, 660);
      neb2.addColorStop(0, PAL.neb2); neb2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = neb2; ctx.fillRect(0, 0, W, H);
      /* Sao trời */
      var s;
      for (s = 0; s < PAL.stars; s++) {
        ctx.beginPath();
        ctx.arc(Math.random() * W, Math.random() * H, Math.random() * 1.7 + .4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + PAL.starRGB + "," + (Math.random() * .55 + .15) + ")"; ctx.fill();
      }
      for (s = 0; s < 12; s++) drawSparkle(ctx, 60 + Math.random() * (W - 120), 60 + Math.random() * (H - 120), 7 + Math.random() * 8, .45 + Math.random() * .4);
      /* Khung vàng kép + kim cương ở 4 góc */
      ctx.strokeStyle = PAL.frame; ctx.lineWidth = 3; ctx.strokeRect(28, 28, W - 56, H - 56);
      ctx.strokeStyle = PAL.frameSoft; ctx.lineWidth = 1; ctx.strokeRect(42, 42, W - 84, H - 84);
      [[28, 28], [W - 28, 28], [28, H - 28], [W - 28, H - 28]].forEach(function(p){
        ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.PI / 4);
        ctx.fillStyle = PAL.frame; ctx.fillRect(-7, -7, 14, 14); ctx.restore();
      });
      ctx.textAlign = "center";
      /* Trăng vàng */
      var y = 108;
      ctx.save();
      ctx.shadowColor = "rgba(226,198,129,.85)"; ctx.shadowBlur = 26;
      ctx.fillStyle = PAL.accent; ctx.font = "62px serif";
      ctx.fillText("☾", W / 2, y);
      ctx.restore();
      y += 26;
      /* Tiêu đề + phụ đề */
      ctx.fillStyle = PAL.ink; ctx.font = F_TITLE;
      titleL.forEach(function(t){ y += 70; ctx.fillText(t, W / 2, y); });
      y += 16;
      ctx.fillStyle = PAL.sub; ctx.font = F_SUB;
      subL.forEach(function(t){ y += 46; ctx.fillText(t, W / 2, y); });
      /* Đường phân cách */
      y += 40;
      ctx.strokeStyle = "rgba(201,166,90,.55)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(300, y); ctx.lineTo(W - 300, y); ctx.stroke();
      drawSparkle(ctx, W / 2, y, 9, .9);
      /* Linh vật nguyên con trong huy hiệu tròn phát sáng */
      if (mascots.length) {
        if (dual) {
          var cyD = y + 36 + 160;
          drawMascotMedallion(ctx, imgs[0], mascots[0], W / 2 - 208, cyD, 160);
          drawMascotMedallion(ctx, imgs[1], mascots[1], W / 2 + 208, cyD, 160);
          ctx.font = "54px serif"; ctx.fillStyle = "#e2c681";
          ctx.fillText("💞", W / 2, cyD + 18);
          ctx.font = F_CAP; ctx.fillStyle = "#efe9dc";
          ctx.fillText(mascots[0].animal, W / 2 - 208, cyD + 202);
          ctx.fillText(mascots[1].animal, W / 2 + 208, cyD + 202);
          y = cyD + 202 + 26;
        } else {
          var cyS = y + 42 + 240;
          drawMascotMedallion(ctx, imgs[0], mascots[0], W / 2, cyS, 240);
          ctx.font = F_CAP; ctx.fillStyle = "#e2c681";
          ctx.fillText(opts.caption || ("Linh vật hộ mệnh · " + mascots[0].animal), W / 2, cyS + 284);
          y = cyS + 284 + 30;
        }
      }
      /* Nội dung chính trong panel mờ viền vàng */
      var panelTop = y + 10, panelH = bodyL.length * 52 + 42;
      roundRectPath(ctx, 74, panelTop, W - 148, panelH, 18);
      ctx.fillStyle = "rgba(255,255,255,.045)"; ctx.fill();
      ctx.strokeStyle = "rgba(201,166,90,.28)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.textAlign = "left"; ctx.fillStyle = "#efe9dc"; ctx.font = F_BODY;
      var ly = panelTop + 58;
      bodyL.forEach(function(t){ ctx.fillText(t, 112, ly); ly += 52; });
      y = panelTop + panelH;
      ctx.textAlign = "center";
      /* Quote random */
      y += 48;
      ctx.strokeStyle = "rgba(201,166,90,.4)";
      ctx.beginPath(); ctx.moveTo(230, y); ctx.lineTo(462, y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W - 462, y); ctx.lineTo(W - 230, y); ctx.stroke();
      drawSparkle(ctx, W / 2, y, 8, .9);
      y += 18;
      ctx.fillStyle = PAL.accent; ctx.font = F_QUOTE;
      quoteL.forEach(function(t){ y += 50; ctx.fillText(t, W / 2, y); });
      /* Chân trang */
      ctx.fillStyle = PAL.frame; ctx.font = "24px serif";
      ctx.fillText("☾ ✦ ☽", W / 2, H - 108);
      ctx.fillStyle = PAL.sub; ctx.font = "26px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("Thiên Mệnh · Chỉ mang tính tham khảo, giải trí", W / 2, H - 64);
      /* Khung support trang trí phủ ngoài cùng (trong suốt ở giữa, không che nội dung) */
      drawSupportFrame(ctx, frameImg, W, H);
      showExportImage(cv, fileName);
    }
    var exportObjectUrl = null;
    function closeExportModal(){
      var modal = document.getElementById("exportModal");
      if (modal) modal.hidden = true;
      if (exportObjectUrl) { try { URL.revokeObjectURL(exportObjectUrl); } catch(e){} exportObjectUrl = null; }
    }
    function showExportImage(cv, fileName){
      var modal = document.getElementById("exportModal");
      var img = document.getElementById("exportPreview");
      var link = document.getElementById("exportDownload");
      var status = document.getElementById("exportStatus");
      if (!modal || !img || !link) {
        /* Không có khung xem trước: bỏ qua an toàn thay vì điều hướng trang */
        return;
      }
      if (exportObjectUrl) { try { URL.revokeObjectURL(exportObjectUrl); } catch(e){} exportObjectUrl = null; }
      status.textContent = "";
      link.setAttribute("download", fileName || "tu-vi.png");
      function present(url){
        img.width=cv.width;img.height=cv.height;img.src = url;
        link.href = url;
        modal.hidden = false;
        /* Đưa khung xem trước vào tầm nhìn và focus vào nút tải */
        try { link.focus({ preventScroll:true }); } catch(e){}
      }
      if (cv.toBlob) {
        try {
          cv.toBlob(function(blob){
            if (blob) {
              exportObjectUrl = URL.createObjectURL(blob);
              present(exportObjectUrl);
            } else {
              present(cv.toDataURL("image/png"));
            }
          }, "image/png");
          return;
        } catch(e){ /* rơi xuống data URL bên dưới */ }
      }
      try { present(cv.toDataURL("image/png")); }
      catch(err){ status.textContent = "Không tạo được ảnh trên trình duyệt này. Anh/chị thử mở trang bằng Chrome/Safari rồi xuất lại."; modal.hidden = false; }
    }
    (function initExportModal(){
      var closeBtn = document.getElementById("exportClose");
      var backdrop = document.getElementById("exportModalBackdrop");
      var link = document.getElementById("exportDownload");
      var status = document.getElementById("exportStatus");
      if (closeBtn) closeBtn.addEventListener("click", closeExportModal);
      if (backdrop) backdrop.addEventListener("click", closeExportModal);
      document.addEventListener("keydown", function(ev){ if (ev.key === "Escape") closeExportModal(); });
      if (link) link.addEventListener("click", function(){
        if (status) status.textContent = "Đang tải ảnh về máy… Nếu không thấy file, hãy nhấn giữ / nhấp chuột phải vào ảnh ở trên và chọn Lưu ảnh.";
      });
      /* Chọn phong cách xuất (R): vẽ lại ảnh gần nhất theo phong cách mới */
      document.querySelectorAll("[data-exp-style]").forEach(function(b){
        b.addEventListener("click", function(){
          document.querySelectorAll("[data-exp-style]").forEach(function(x){ x.classList.toggle("on", x === b); });
          var last = window.__tmLastShare;
          if (last) {
            var o = {}; for (var k in last.opts) o[k] = last.opts[k];
            o.style = b.getAttribute("data-exp-style");
            shareImage(last.title, last.subtitle, last.lines, last.fileName, o);
          }
        });
      });
    })();

    /* ================= LẬP LÁ SỐ ================= */
    function astroFromDate(m, d){
      for(var i=0;i<ASTRO.length;i++){
        var s = ASTRO[i];
        var afterFrom = (m > s.from[0]) || (m === s.from[0] && d >= s.from[1]);
        var beforeTo  = (m < s.to[0])  || (m === s.to[0]  && d <= s.to[1]);
        if(s.from[0] > s.to[0]){ if(afterFrom || beforeTo) return s; } /* Ma Kết vắt qua năm mới */
        else if(afterFrom && beforeTo) return s;
      }
      return ASTRO[9]; /* dự phòng: Ma Kết */
    }

    $("oracleForm").addEventListener("submit", function(ev){
      ev.preventDefault();
      var err=$("formErr");err.textContent='';
      var dateVal=$("fDate").value,parts=dateVal.split('-');
      var year=Number(parts[0]),month=Number(parts[1]),day=Number(parts[2]);
      var birth=new Date(year,month-1,day),today=new Date();today.setHours(0,0,0,0);
      if(!/^\d{4}-\d{2}-\d{2}$/.test(dateVal)||year<1924||birth.getFullYear()!==year||birth.getMonth()!==month-1||birth.getDate()!==day||birth>today){err.textContent='Chọn ngày sinh có thật, từ năm 1924 đến hôm nay.';return;}
      var name=$("fName").value.trim(),gender=document.querySelector('input[name="gender"]:checked').value;
      var timeVal=$("fNoTime")&&$("fNoTime").checked?'':$("fTime").value;
      if(timeVal&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(timeVal)){err.textContent='Giờ sinh cần có dạng giờ:phút, từ 00:00 đến 23:59.';return;}
      var lunar=solar2lunar(day,month,year),off=((lunar.year-1924)%60+60)%60;
      var can=CAN[off%10],chi=CHI[off%12],zd=ZODIAC.find(function(z){return z.canChi===chi;});
      var napAm=NAP_AM[Math.floor(off/2)],astro=astroFromDate(month,day),dc=dayCanChi(day,month,year);
      var gioIdx=null,gioTxt='Chưa biết giờ sinh';
      if(timeVal){var hh=Number(timeVal.split(':')[0]);gioIdx=hh===23?0:Math.floor((hh+1)/2)%12;gioTxt='Giờ '+hourCanChi(dc.canIdx,gioIdx)+' ('+GIO[gioIdx].t+')';}
      var hasTime=gioIdx!==null;
      // Missing birth time must never be converted to a fictional Zi-hour chart.
      var menhChiIdx=hasTime?((2+lunar.month-1-gioIdx)%12+12)%12:null;
      var thanChiIdx=hasTime?((2+lunar.month-1+gioIdx)%12+12)%12:null;
      var cucName=hasTime?nguHanhCuc(off%10,menhChiIdx):null;
      var structure='';
      if(hasTime){
        structure=thienBanHtml(lunar.month,gioIdx,'<span class="animal">'+zd.glyph+'</span><span class="nm">'+esc(name||'Hồ sơ ngày sinh')+'</span><span class="sm">'+can+' '+chi+' · '+esc(napAm.n)+'<br>'+esc(gioTxt)+'</span>')+thienBanStructureHtml(menhChiIdx)+starGuideHtml();
        structure+='<h4>Hồ sơ học về 12 cung</h4><p>Chọn một cung để đọc tài liệu chung và vị trí của cung đó trên bố cục này; phần này chưa có sao để luận riêng.</p><div class="tarot-controls">'+CUNG_SEQ.map(function(nm,o){return '<button type="button" class="btn ghost small" data-cung-prof="'+o+'">'+esc(nm)+'</button>';}).join('')+'</div><div id="cungProfPanel"></div>';
      }
      var model={name:name,gender:gender,solarDate:day+'/'+month+'/'+year,lunarDate:lunar.day+'/'+lunar.month+(lunar.leap?' nhuận':'')+'/'+lunar.year,canChi:can+' '+chi,chi:chi,animal:zd.animal,zodiacId:zd.id,napAm:napAm,astro:astro,dayCanChi:dc.can+' '+dc.chi,hasTime:hasTime,hourText:gioTxt,menhChi:hasTime?CHI[menhChiIdx]:null,thanChi:hasTime?CHI[thanChiIdx]:null,cucName:cucName,structureHtml:structure,hanOptions:hanYearOptions(lunar.year),hanHtml:hanHtml(lunar.year,gender,chi,hanDefaultYear())};
      model.relations=window.TM_RELATION?window.TM_RELATION.elementProfile(napAm.e):null;
      var res=$("oracleResult");
      res.innerHTML=window.TM_CHART_READING.render(model);res.classList.add('show');setUserMascot(zd);
      res.querySelectorAll('[data-cung-prof]').forEach(function(btn){btn.addEventListener('click',function(){var panel=$("cungProfPanel");if(panel&&hasTime)panel.innerHTML=cungProfHtml(Number(btn.getAttribute('data-cung-prof')),menhChiIdx);});});
      $("hanYearSel").addEventListener('change',function(){$("hanWrap").innerHTML=hanHtml(lunar.year,gender,chi,Number(this.value));});
      $("exportLaSo").addEventListener('click',function(){
        var lines=['Can Chi năm: '+can+' '+chi+' · tuổi '+zd.animal,'Nạp âm năm sinh: '+napAm.n+' · '+napAm.e,'Âm lịch: '+model.lunarDate,'Can Chi ngày: '+model.dayCanChi,'Giờ sinh: '+gioTxt,'Cung Mặt Trời: '+astro.name];
        if(hasTime)lines.push('Mệnh tại '+CHI[menhChiIdx]+' · Thân tại '+CHI[thanChiIdx]+' · '+cucName+'; chưa an đầy đủ sao');
        else lines.push('Chưa biết giờ sinh: chưa xác định Mệnh, Thân, Cục và vị trí 12 cung.');
        lines.push('Bài đọc văn hóa theo nhóm tuổi, không phải dự báo cá nhân.');
        shareImage('Hồ sơ ngày sinh Thiên Mệnh','Người 1 · '+gender+' · '+model.solarDate,lines,'ho-so-ngay-sinh-thien-menh.png',{mascots:[zd],caption:'Hồ sơ văn hóa · tuổi '+chi});
      });
      res.scrollIntoView({behavior:'smooth',block:'start'});
    });

    /* ================= TAROT ================= */
    var deck = FULL_DECK.slice();
    /* Xáo sẵn một lần khi mở trang để lượt rút đầu tiên cũng ngẫu nhiên */
    for (var si = deck.length - 1; si > 0; si--) {
      var sk = Math.floor(Math.random() * (si + 1));
      var st = deck[si]; deck[si] = deck[sk]; deck[sk] = st;
    }
    var drawing = false;
    var lastDraw = null;
    var tarotJournal = []; /* lưu bền trong localStorage của trình duyệt này */
    try {
      var savedJournal = JSON.parse(localStorage.getItem("tm_tarot_journal_v1") || "[]");
      if (Array.isArray(savedJournal)) tarotJournal = savedJournal.filter(function(j){ return j && typeof j.time === "string" && typeof j.type === "string" && Array.isArray(j.cards) && j.cards.length > 0 && j.cards.length <= 10 && j.cards.every(function(d){ return d && typeof d.pos === "string" && d.card && typeof d.card.en === "string" && typeof d.card.vn === "string"; }); }).slice(0, 50);
    } catch (e) { tarotJournal = []; }

    function shuffleDeck(){
      for(var i=deck.length-1;i>0;i--){
        var k = Math.floor(Math.random()*(i+1));
        var tmp = deck[i]; deck[i] = deck[k]; deck[k] = tmp;
      }
      $("tarotStage").innerHTML = "";
      var m = $("tarotMeaning"); m.classList.remove("show"); m.innerHTML = "";
      $("deckNote").textContent = "Đã xáo bài. Hãy tĩnh tâm nghĩ về điều bạn băn khoăn, rồi rút bài.";
    }
    function drawCards(count, preset, customPositions, customType){
      if(drawing) return;
      drawing = true;
      if(deck.length < count && !preset) deck = FULL_DECK.slice();
      var positions = customPositions || (count === 3 ? ["Quá khứ","Hiện tại","Tương lai"] : ["Thông điệp"]);
      var stage = $("tarotStage"); stage.innerHTML = ""; stage.className = "tarot-stage";
      var meaning = $("tarotMeaning"); meaning.classList.remove("show"); meaning.innerHTML = "";
      var drawn = [];
      for(var i=0;i<count;i++){
        if(preset){ drawn.push({ card:preset[i].card, reversed:preset[i].reversed, pos:positions[i] }); }
        else { var card = deck.pop(); drawn.push({ card:card, reversed:Math.random() < 0.35, pos:positions[i] }); }
      }
      drawn.forEach(function(dn, idx){
        var slot = document.createElement("div");
        slot.className = "tarot-slot";
        slot.innerHTML =
          '<div class="tarot-pos">' + esc(dn.pos) + '</div>' +
          '<div class="tcard' + (dn.reversed ? ' is-reversed' : '') + '">' +
            '<div class="tcard-inner">' +
              '<div class="tface back"><div class="moon">☾</div><div class="pat">✦ ✦ ✦</div><div style="font-family:\'Noto Serif\',serif;letter-spacing:.35em;color:var(--ink-soft);font-size:.8rem">TAROT</div><img class="backart" src="tarot-art/card-back.webp" alt="" aria-hidden="true" onerror="this.remove()"></div>' +
              '<div class="tface front has-art">' +
                '<div class="num">' + esc(dn.card.num) + '</div>' +
                '<div class="art artimg"><span class="artglyph" aria-hidden="true">' + dn.card.glyph + '</span><img src="tarot-art/' + tarotSlug(dn.card) + '.webp" alt="" loading="lazy" onerror="this.remove()"></div>' +
                '<div class="en">' + esc(dn.card.en) + '</div>' +
                '<div class="vn">' + esc(dn.card.vn) + '</div>' +
                '<div class="ori ' + (dn.reversed ? 'rev' : 'up') + '">' + (dn.reversed ? 'Lá ngược ▽' : 'Lá xuôi △') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>';
        stage.appendChild(slot);
      });
      $("deckNote").textContent = "Những lá bài đang được xáo trộn...";
      /* Lật lần lượt từng lá cho huyền bí */
      var cards = stage.querySelectorAll(".tcard");
      cards.forEach(function(c, i){
        setTimeout(function(){ c.classList.add("flipped"); }, 350 + i*550);
      });
      setTimeout(function(){
        var h = meaningHtml(drawn);
        h += '<div class="export-row"><button type="button" class="btn" id="exportTarot">⬇ Xuất ảnh kết quả Tarot để chia sẻ</button></div>';
        meaning.innerHTML = h;
        meaning.classList.add("show");
        lastDraw = { type: customType || (count === 3 ? "Trải 3 lá · Quá khứ – Hiện tại – Tương lai" : "Rút 1 lá"), cards: drawn };
        pushJournal(lastDraw);
        var exT = $("exportTarot");
        if (exT) exT.addEventListener("click", function(){ exportTarotImage(lastDraw); });
        $("deckNote").textContent = "Còn " + deck.length + " lá trong bộ 78. Bạn có thể rút tiếp hoặc xáo bài lại để bắt đầu lượt mới.";
        drawing = false;
      }, 350 + count*550 + 350);
    }
    /* ---------- Trải bài theo chủ đề ---------- */
    var SPREADS = {
      love:   { type: "Trải bài Tình yêu · 3 lá",     positions: ["Bạn trong chuyện này", "Người ấy / phía bên kia", "Mối quan hệ lúc này"] },
      work:   { type: "Trải bài Công việc · 3 lá",    positions: ["Hiện trạng", "Thử thách", "Bước đi tiếp theo"] },
      choice: { type: "Trải bài Hai lựa chọn · 4 lá", positions: ["Bạn lúc này", "Lựa chọn A", "Lựa chọn B", "Điều cần cân nhắc"] },
      week:   { type: "Trải bài Tuần mới · 3 lá",     positions: ["Năng lượng tuần", "Thử thách", "Cơ hội"] }
    };

    /* ---------- Quạt bài: người dùng tự chạm chọn lá ---------- */
    var fanState = null, fanGestureCleanup = null;
    function fanPositions(st){
      if (st.spread) return st.spread.positions;
      if (st.mode === "celtic") return CELTIC_POS;
      return st.count === 3 ? ["Quá khứ","Hiện tại","Tương lai"] : ["Thông điệp"];
    }
    function closeFan(){
      if (fanGestureCleanup){ fanGestureCleanup(); fanGestureCleanup = null; }
      var w = $("tarotFan");
      if (w){ w.hidden = true; w.innerHTML = ""; }
      fanState = null;
    }
    function openFan(count, mode, spread){
      if (drawing) return;
      closeFan();
      if (deck.length < count) deck = FULL_DECK.slice();
      fanState = { count: count, mode: mode, picked: [], spread: spread || null };
      var w = $("tarotFan");
      var n = deck.length;
      var arc = n > 1 ? Math.min(124, 26 + n * 1.35) : 0;
      var h = '<div class="fan-head"><span class="fan-tip">Tĩnh tâm nghĩ về điều bạn băn khoăn, rồi chạm chọn ' + count + ' lá' + (spread ? ' cho ' + spread.type : (mode === "celtic" ? ' cho trải Celtic Cross' : '')) + '.</span>' +
        '<span class="fan-actions"><button type="button" class="btn ghost small" id="fanQuick">Rút nhanh ngẫu nhiên</button><button type="button" class="btn ghost small" id="fanCancel">Hủy chọn</button></span></div><div class="fan-picked" id="fanPicked" role="list" aria-label="Các lá đã chọn theo thứ tự vị trí" hidden></div><div class="fan" id="fanArc">';
      for (var i = 0; i < n; i++){
        var a = n > 1 ? (-arc / 2 + arc * i / (n - 1)) : 0;
        h += '<button type="button" class="fcard" data-idx="' + i + '" style="--a:' + a.toFixed(1) + 'deg;transition-delay:' + (i * 6) + 'ms" aria-label="Lá úp thứ ' + (i + 1) + '"><span class="moon">☾</span><span class="pat">✦ ✦ ✦</span><span class="fl">TAROT</span></button>';
      }
      h += '</div>';
      w.innerHTML = h;
      w.hidden = false;
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ var f = $("fanArc"); if (f) f.classList.add("show"); }); });
      setTimeout(function(){ Array.prototype.forEach.call(w.querySelectorAll(".fcard"), function(el){ el.style.transitionDelay = "0ms"; }); }, 1100);
      Array.prototype.forEach.call(w.querySelectorAll(".fcard"), function(el){
        el.addEventListener("click", function(){ pickFanCard(el); });
      });
      /* Vuốt/lướt trên quạt (cảm ứng + chuột kéo): lá gần ngón tay nhất nhô lên như :hover trên PC.
         Lá đích tính theo tâm từng lá đo lúc bắt đầu kéo — không dùng điểm chạm trực tiếp nên không
         nhảy qua lại gây chập chờn; :hover đã chặn trên thiết bị cảm ứng (CSS hover:hover) nên lá
         không bị dính nhô sau khi thả tay. Kéo đủ xa thì lần buông tay không bị tính là chọn nhầm,
         chạm nhẹ vẫn chọn như cũ. */
      (function(){
        var arc = $("fanArc");
        if (!arc || !window.PointerEvent) return;
        var dragging = false, moved = false, startX = 0, startY = 0, liftEl = null;
        var activePointer = null, suppressClickUntil = 0;
        var centers = [], cards = [];
        function setLift(el){
          if (liftEl === el) return;
          if (liftEl) liftEl.classList.remove("fan-lift");
          liftEl = el;
          if (liftEl) liftEl.classList.add("fan-lift");
        }
        function measure(){
          cards = Array.prototype.slice.call(arc.querySelectorAll(".fcard:not(.picked)"));
          centers = cards.map(function(c){ var r = c.getBoundingClientRect(); return r.left + r.width / 2; });
        }
        function nearest(x){
          if (!cards.length) return null;
          var best = 0, bd = Infinity;
          for (var i = 0; i < centers.length; i++){ var d = Math.abs(centers[i] - x); if (d < bd){ bd = d; best = i; } }
          return cards[best];
        }
        arc.addEventListener("pointerdown", function(e){
          if (dragging || !e.isPrimary || e.button !== 0) return;
          dragging = true; moved = false; startX = e.clientX; startY = e.clientY;
          activePointer = e.pointerId;
          /* Một lần chạm mới luôn được quyền chọn; click giả của lần vuốt trước đã phát ngay sau pointerup. */
          suppressClickUntil = 0;
          arc.classList.add("fan-drag");
          measure();
          /* Keep pointerup/click on the pressed card. Capturing on the arc
             retargets click to the container and makes every card unselectable. */
          var captureTarget = e.target.closest(".fcard") || arc;
          try { captureTarget.setPointerCapture(e.pointerId); } catch (err) {}
          if (e.pointerType !== "mouse") setLift(nearest(e.clientX));
        });
        arc.addEventListener("pointermove", function(e){
          if (!dragging || e.pointerId !== activePointer) return;
          if (Math.abs(e.clientX - startX) > 10 || Math.abs(e.clientY - startY) > 10) moved = true;
          if (moved && e.pointerType !== "mouse") setLift(nearest(e.clientX));
        });
        function endDrag(e){
          if (!dragging || (e && e.pointerId != null && e.pointerId !== activePointer)) return;
          var wasMoved = moved;
          var cancelled = !!(e && (e.type === "pointercancel" || e.type === "lostpointercapture" || e.type === "blur"));
          dragging = false;
          moved = false;
          arc.classList.remove("fan-drag");
          setLift(null);
          /* Chỉ nuốt click tổng hợp sinh ra ngay sau một lần pointerup đã kéo.
             pointercancel thường do trình duyệt chuyển sang cuộn dọc; không được chặn cú chạm kế tiếp. */
          suppressClickUntil = wasMoved && !cancelled ? performance.now() + 350 : 0;
          activePointer = null;
        }
        arc.addEventListener("pointerup", endDrag);
        arc.addEventListener("pointercancel", endDrag);
        arc.addEventListener("lostpointercapture", endDrag);
        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);
        window.addEventListener("blur", endDrag);
        arc.addEventListener("click", function(e){
          if (performance.now() < suppressClickUntil){
            e.stopPropagation(); e.preventDefault(); suppressClickUntil = 0;
          }
        }, true);
        fanGestureCleanup = function(){
          window.removeEventListener("pointerup", endDrag);
          window.removeEventListener("pointercancel", endDrag);
          window.removeEventListener("blur", endDrag);
          dragging = false; moved = false; activePointer = null; suppressClickUntil = 0;
          arc.classList.remove("fan-drag"); setLift(null);
        };
      })();
      $("fanCancel").addEventListener("click", function(){ closeFan(); $("deckNote").textContent = "Đã đóng quạt bài. Bạn có thể mở lại để tự chọn, hoặc xáo bài rồi rút."; });
      $("fanQuick").addEventListener("click", function(){
        if (!fanState) return;
        var m = fanState.mode, c = fanState.count, sp = fanState.spread;
        closeFan();
        if (m === "celtic") drawCeltic(); else drawCards(c, null, sp ? sp.positions : null, sp ? sp.type : null);
      });
      $("deckNote").textContent = "Quạt bài đã mở — chạm chọn lá cho vị trí " + fanPositions(fanState)[0] + " (1/" + count + ").";
      w.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    function pickFanCard(el){
      if (!fanState || el.classList.contains("picked")) return;
      if (fanState.picked.length >= fanState.count) return;
      el.classList.add("picked");
      var num = document.createElement("span");
      num.className = "picknum";
      num.textContent = fanState.picked.length + 1;
      el.appendChild(num);
      fanState.picked.push(parseInt(el.getAttribute("data-idx"), 10));
      var pos = fanPositions(fanState);
      var order = fanState.picked.length;
      var tray = $("fanPicked");
      var selected = document.createElement("div");
      selected.className = "fan-selection";
      selected.setAttribute("role", "listitem");
      selected.setAttribute("aria-label", "Lá đã chọn " + order + ": " + pos[order - 1]);
      el.disabled = true;
      el.tabIndex = -1;
      el.style.transitionDelay = "0ms";
      selected.appendChild(el); /* Chuyển chính nút lá ra khỏi quạt, không để bản sao che lá khác. */
      var label = document.createElement("span");
      label.className = "fan-selection-label";
      label.textContent = order + ". " + pos[order - 1];
      selected.appendChild(label);
      tray.hidden = false;
      tray.appendChild(selected);
      var remaining = $("fanArc").querySelectorAll(".fcard");
      var arc = remaining.length > 1 ? Math.min(124, 26 + remaining.length * 1.35) : 0;
      Array.prototype.forEach.call(remaining, function(card, i){
        card.style.setProperty("--a", (remaining.length > 1 ? -arc / 2 + arc * i / (remaining.length - 1) : 0).toFixed(1) + "deg");
      });
      if (fanState.picked.length < fanState.count){
        $("deckNote").textContent = "Đã chọn " + fanState.picked.length + "/" + fanState.count + " lá — chạm chọn tiếp lá cho vị trí " + pos[fanState.picked.length] + ".";
        if (window.matchMedia("(max-width:640px)").matches) {
          $("fanArc").scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        return;
      }
      $("deckNote").textContent = "Đã chọn đủ " + fanState.count + " lá. Đang mở bài…";
      var st = fanState;
      setTimeout(function(){
        if (fanState !== st) return; /* Hủy / rút nhanh / đổi trải phải vô hiệu lượt chọn cũ. */
        var preset = st.picked.map(function(idx){ return { card: deck[idx], reversed: Math.random() < 0.35 }; });
        st.picked.slice().sort(function(x, y){ return y - x; }).forEach(function(idx){ deck.splice(idx, 1); });
        closeFan();
        if (st.mode === "celtic") drawCeltic(preset); else drawCards(st.count, preset, st.spread ? st.spread.positions : null, st.spread ? st.spread.type : null);
      }, 550);
    }

    $("draw1").addEventListener("click", function(){ openFan(1, "spread"); });
    $("draw3").addEventListener("click", function(){ openFan(3, "spread"); });
    $("shuffleBtn").addEventListener("click", function(){ if(!drawing){ closeFan(); shuffleDeck(); } });
    document.querySelectorAll("[data-spread]").forEach(function(b){
      b.addEventListener("click", function(){
        var sp = SPREADS[b.getAttribute("data-spread")];
        if (sp) openFan(sp.positions.length, "spread", sp);
      });
    });

    /* ---------- Mặt lá bài dùng chung ---------- */
    function tarotSlug(c){ return String(c.en || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
    function cardFaceHtml(dn){
      return '<div class="tcard' + (dn.reversed ? ' is-reversed' : '') + '">' +
        '<div class="tcard-inner">' +
          '<div class="tface back"><div class="moon">☾</div><div class="pat">✦ ✦ ✦</div><div style="font-family:\'Noto Serif\',serif;letter-spacing:.35em;color:var(--ink-soft);font-size:.8rem">TAROT</div><img class="backart" src="tarot-art/card-back.webp" alt="" aria-hidden="true" onerror="this.remove()"></div>' +
          '<div class="tface front has-art">' +
            '<div class="num">' + esc(dn.card.num) + '</div>' +
            '<div class="art artimg"><span class="artglyph" aria-hidden="true">' + dn.card.glyph + '</span><img src="tarot-art/' + tarotSlug(dn.card) + '.webp" alt="" loading="lazy" onerror="this.remove()"></div>' +
            '<div class="en">' + esc(dn.card.en) + '</div>' +
            '<div class="vn">' + esc(dn.card.vn) + '</div>' +
            '<div class="ori ' + (dn.reversed ? 'rev' : 'up') + '">' + (dn.reversed ? 'Lá ngược ▽' : 'Lá xuôi △') + '</div>' +
          '</div>' +
        '</div></div>';
    }
    function tarotCoachHtml(dn){
      var c = dn.card, n = String(c.en || "").toLowerCase();
      var lens = n.indexOf("wands") >= 0
        ? ["Đâu là việc khiến bạn thật sự có lửa, và đâu chỉ là sự sốt ruột?", "Chọn một việc quan trọng nhất và dành cho nó 25 phút tập trung."]
        : n.indexOf("cups") >= 0
        ? ["Cảm xúc nào đang cần được gọi đúng tên thay vì che giấu hoặc đoán hộ người khác?", "Viết một câu bắt đầu bằng “Mình đang cảm thấy… vì mình cần…”."]
        : n.indexOf("swords") >= 0
        ? ["Trong điều bạn đang nghĩ, phần nào là sự thật đã kiểm chứng và phần nào mới là giả định?", "Ghi ra ba dữ kiện chắc chắn trước khi nhắn tin hoặc ra quyết định."]
        : n.indexOf("pentacles") >= 0
        ? ["Nguồn lực thực tế nào — thời gian, tiền bạc, sức khỏe hay kỹ năng — cần được chăm trước?", "Chọn một bước nhỏ có thể đo được và hoàn thành trong 24 giờ tới."]
        : ["Nếu lá bài là một tấm gương, chi tiết nào phản chiếu đúng giai đoạn hiện tại của bạn nhất?", "Chuyển thông điệp của lá thành một hành động nhỏ, an toàn và nằm trong quyền quyết định của bạn."];
      var rankSteps = {
        "A":"bắt đầu bằng phiên bản nhỏ nhất", "2":"đặt hai lựa chọn cạnh nhau và ghi rõ cái giá của mỗi bên", "3":"mời một người phù hợp cùng góp ý", "4":"kiểm tra điều gì cần giữ và điều gì đã thành vùng an toàn", "5":"xác định xung đột cốt lõi thay vì phản ứng với bề mặt", "6":"cân lại việc cho và nhận", "7":"đặt một mốc xem xét thay vì đổi hướng liên tục", "8":"sắp lại thứ tự ưu tiên trước khi tăng tốc", "9":"nghỉ một nhịp rồi hoàn tất phần cuối", "10":"khép một vòng việc trước khi nhận thêm", "P":"hỏi, học và kiểm chứng tin mới", "N":"giảm tốc một nhịp để chắc hướng", "Q":"chăm lại nội lực trước khi dẫn dắt", "K":"quyết định bằng sự điềm tĩnh và trách nhiệm"
      };
      if (c.minor && rankSteps[c.num]) lens[1] = "Gợi ý hôm nay: " + rankSteps[c.num] + ".";
      if (dn.reversed) {
        lens[0] = "Điều gì đang bị trì hoãn, dồn nén hoặc đi quá đà khiến năng lượng của lá khó vận hành?";
        lens[1] = "Tạm dừng một phản ứng quen thuộc; " + (c.minor && rankSteps[c.num] ? rankSteps[c.num] : "chọn lại một bước nhỏ và thực tế") + ".";
      }
      var specific=window.TM_MAJOR_COACH[c.en];
      if(specific) lens=dn.reversed?[specific[0]+' Điều gì khiến chủ đề này bị cản hoặc đi quá mức?',specific[1]+' Trước hết kiểm tra xem bước này có phù hợp hoàn cảnh và ranh giới của bạn không.']:specific;
      var context=window.TM_MAJOR_CONTEXT[c.en];
      var extra=context?'<details class="tm-context"><summary>Đọc thêm: tình cảm & công việc</summary><div class="tm-context-body"><div><h5>Trong tình cảm</h5><p>'+esc(context[0])+'</p></div><div><h5>Trong công việc</h5><p>'+esc(context[1])+'</p></div></div></details>':'';
      var deep=window.TMTarotDepth.read(dn,($("tarotTopic")||{}).value);
      return '<div class="tarot-coach"><div><b>Câu hỏi tự soi chiếu</b><span>' + esc(lens[0]) + '</span></div><div><b>Một bước nhỏ có thể thử</b><span>' + esc(lens[1]) + '</span></div></div>'+extra+'<details class="tm-context"><summary>Đọc sâu theo vị trí &amp; chủ đề</summary><div style="padding:16px"><p>'+esc(deep.position)+'</p><p>'+esc(deep.focus)+'</p><p>'+esc(deep.orientation)+'</p><p><b>Câu hỏi theo chủ đề:</b> '+esc(deep.question)+'</p><p><b>Thử trong thực tế:</b> '+esc(deep.action)+'</p></div></details>';
    }
    function spreadSynthesis(drawn){
      if (!drawn || drawn.length < 2) return "";
      var reversed = 0, major = 0, suits = { Gậy:0, Cốc:0, Kiếm:0, Xu:0 };
      drawn.forEach(function(dn){
        if (dn.reversed) reversed++;
        if (!dn.card.minor) major++;
        var vn = String(dn.card.vn || "");
        Object.keys(suits).forEach(function(s){ if (vn.slice(-s.length) === s) suits[s]++; });
      });
      var lead = Object.keys(suits).sort(function(a,b){ return suits[b]-suits[a]; })[0];
      var domains={Gậy:"hành động và động lực",Cốc:"cảm xúc và quan hệ",Kiếm:"suy nghĩ và quyết định",Xu:"nguồn lực và đời sống thực tế"};
      var leaders=Object.keys(suits).filter(function(s){return suits[s]>0&&suits[s]===suits[lead];});
      var leadText = leaders.length ? leaders.map(function(s){return domains[s];}).join("; ") : "một bước chuyển mang tính tổng thể";
      var tone = reversed > drawn.length / 2
        ? "Nhiều lá ngược gợi ý nên xem lại điều đang bị trì hoãn, dồn nén hoặc đi quá mức. Ngược không tự động có nghĩa xấu; hãy đọc nghĩa riêng của từng lá."
        : "Hãy xem vị trí của từng lá trước khi ghép thông điệp: cùng một biểu tượng ở vị trí quá khứ và lời khuyên sẽ có vai trò khác nhau.";
      var majorText = major ? " Có " + major + " lá Ẩn Chính, vì vậy chủ đề này có thể chạm tới một bài học hoặc lựa chọn quan trọng hơn chuyện thường ngày." : "";
      var bridge="";
      if(suits.Cốc&&suits.Kiếm) bridge+=" Cốc và Kiếm cùng xuất hiện: thử đặt cảm xúc bên cạnh dữ kiện, xem điều bạn cần có trùng với điều bạn đang nghĩ hay không.";
      if(suits.Gậy&&suits.Xu) bridge+=" Gậy đi cùng Xu: biến ý định thành kế hoạch có thời gian và nguồn lực cụ thể.";
      if(suits.Gậy&&suits.Cốc&&!suits.Xu) bridge+=" Gậy và Cốc đặt động lực cạnh cảm xúc: hỏi xem điều mình muốn theo đuổi có nuôi dưỡng quan hệ và nhu cầu thật không.";
      return '<div class="tarot-synthesis"><h4>Mạch chuyện của trải bài</h4><p>Trọng tâm gợi tới <b>' + esc(leadText) + '</b>. ' + esc(tone + majorText + bridge) + '</p></div>';
    }
    function meaningHtml(drawn){
      var topic=($("tarotTopic")||{}).value||'general';
      var h = '<div class="block"><h3>Luận giải · '+esc((window.TMTarotDepth.topics[topic]||window.TMTarotDepth.topics.general)[0])+'</h3><p>Gợi ý tự phản tư, không xác nhận suy nghĩ của người khác hoặc dự báo sự kiện.</p></div>' + spreadSynthesis(drawn);
      var overview=window.TMTarotDepth.overview(drawn,topic,window.TM_MAJOR_COACH);
      if(overview){h='<section class="tm-result-answer" aria-label="Điểm chính của trải bài"><span class="tm-reading-label">KẾT QUẢ ĐỌC NHANH</span><h4>Điểm cần chú ý trong trải bài này</h4>'+overview.rows.map(function(row){return '<p><strong>'+esc(row.label)+':</strong> '+esc(row.text)+'</p>';}).join('')+'<p><strong>Bước có thể thử:</strong> '+esc(overview.action)+'</p><details><summary>Đối chiếu với câu hỏi của bạn</summary><p>'+esc(overview.question)+'</p></details></section>'+h;}
      if(drawn.length>1)h+='<details class="tm-context"><summary>Ghép lá mà không mất vị trí</summary><div style="padding:16px">'+window.TMTarotDepth.pairs(drawn).map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'</div></details>';
      drawn.forEach(function(dn){
        var c = dn.card;
        h += '<div class="tm-item"><h4><span class="pos">' + esc(dn.pos) + '</span>' + esc(c.en) + ' — ' + esc(c.vn) +
             ' <span class="ori ' + (dn.reversed ? 'rev' : 'up') + '">(' + (dn.reversed ? 'lá ngược' : 'lá xuôi') + ')</span></h4>' +
             '<p>' + esc(dn.reversed ? c.rev : c.up) + '</p>' +
             '<div class="kw">' + (dn.reversed ? c.kwR : c.kwU).map(function(k){ return '<span class="chip">' + esc(k) + '</span>'; }).join("") + '</div>' + tarotCoachHtml(dn) + '</div>';
      });
      return h;
    }

    /* ---------- Celtic Cross 10 lá ---------- */
    var CELTIC_POS = ["Hiện tại","Thử thách","Nền tảng","Quá khứ gần","Mục tiêu","Tương lai gần","Bản thân","Môi trường","Hy vọng & Lo ngại","Kết quả"];
    function drawCeltic(preset){
      if (drawing) return;
      drawing = true;
      if (deck.length < 10 && !preset) deck = FULL_DECK.slice();
      var stage = $("tarotStage"); stage.innerHTML = ""; stage.className = "celtic-stage";
      var meaning = $("tarotMeaning"); meaning.classList.remove("show"); meaning.innerHTML = "";
      var drawn = [];
      for (var i = 0; i < 10; i++) drawn.push(preset ? { card: preset[i].card, reversed: preset[i].reversed, pos: CELTIC_POS[i] } : { card: deck.pop(), reversed: Math.random() < 0.35, pos: CELTIC_POS[i] });
      drawn.forEach(function(dn, idx){
        var slot = document.createElement("div");
        slot.className = "tarot-slot cel-pos-" + (idx + 1);
        slot.innerHTML = '<div class="tarot-pos">' + (idx + 1) + '. ' + esc(dn.pos) + '</div>' + cardFaceHtml(dn);
        stage.appendChild(slot);
      });
      $("deckNote").textContent = "Trải bài Celtic Cross đang mở dần — lá Thử thách nằm ngang, vắt qua lá Hiện tại ở tâm.";
      var cards = stage.querySelectorAll(".tcard");
      cards.forEach(function(c, i){ setTimeout(function(){ c.classList.add("flipped"); }, 300 + i * 320); });
      setTimeout(function(){
        var h = meaningHtml(drawn);
        h += '<div class="export-row"><button type="button" class="btn" id="exportTarot">⬇ Xuất ảnh kết quả Tarot để chia sẻ</button></div>';
        meaning.innerHTML = h;
        meaning.classList.add("show");
        lastDraw = { type: "Trải Celtic Cross · 10 lá", cards: drawn };
        pushJournal(lastDraw);
        var exT = $("exportTarot");
        if (exT) exT.addEventListener("click", function(){ exportTarotImage(lastDraw); });
        $("deckNote").textContent = "Còn " + deck.length + " lá trong bộ 78. Bạn có thể rút tiếp hoặc xáo bài lại để bắt đầu lượt mới.";
        drawing = false;
      }, 300 + 10 * 320 + 400);
    }
    $("drawCeltic").addEventListener("click", function(){ openFan(10, "celtic"); });

    /* ---------- Nhật ký rút bài (lưu bền trên máy này) ---------- */
    function renderJournal(){
      var box = $("journalList");
      if (!tarotJournal.length) {
        box.innerHTML = '<div class="journal-empty">Chưa có lần rút nào được lưu trên máy này. Hãy rút bài ở phía trên — kết quả sẽ được ghi lại tại đây.</div>';
        return;
      }
      box.innerHTML = tarotJournal.map(function(j){
        var cards = j.cards.map(function(dn){
          return esc(dn.pos) + ': <b>' + esc(dn.card.en) + ' — ' + esc(dn.card.vn) + '</b> (' + (dn.reversed ? 'ngược' : 'xuôi') + ')';
        }).join(" · ");
        return '<div class="journal-item"><div class="jt">' + esc(j.time) + ' · ' + esc(j.type) + '</div><div class="jc">' + cards + '</div></div>';
      }).join("");
    }
    function pushJournal(draw){
      tarotJournal.unshift({
        time: new Date().toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }),
        type: draw.type,
        cards: draw.cards.map(function(dn){ return { pos: dn.pos, reversed: dn.reversed, card: { en: dn.card.en, vn: dn.card.vn } }; })
      });
      if (tarotJournal.length > 50) tarotJournal.length = 50;
      if (mv3Saving()) { try { localStorage.setItem("tm_tarot_journal_v1", JSON.stringify(tarotJournal)); } catch (e) {} }
      renderJournal();
    }
    $("journalClear").addEventListener("click", function(){ tarotJournal = []; try { localStorage.removeItem("tm_tarot_journal_v1"); localStorage.removeItem("mv3_tarot_journal"); } catch (e) {} renderJournal(); });
    renderJournal();

    /* ---------- Xuất ảnh Tarot ---------- */
    var tarotArtPool = [
      {id:"tarot-moon",src:"tarot-moon.webp",animal:"Nguyệt Liên"},
      {id:"tarot-star",src:"tarot-star.webp",animal:"Ánh Sao Hy Vọng"},
      {id:"tarot-cards",src:"tarot-cards.webp",animal:"Huyền Kính Tarot"},
      {id:"tarot-cup",src:"tarot-cup.webp",animal:"Chén Thánh Cảm Xúc"}
    ];
    var tarotArtBag = [], tarotArtPrevious = "";
    function nextTarotArt(){
      if (!tarotArtBag.length) {
        tarotArtBag = tarotArtPool.slice();
        for (var i=tarotArtBag.length-1;i>0;i--) { var j=Math.floor(Math.random()*(i+1)),t=tarotArtBag[i];tarotArtBag[i]=tarotArtBag[j];tarotArtBag[j]=t; }
        if(tarotArtBag.length>1 && tarotArtBag[tarotArtBag.length-1].id===tarotArtPrevious) tarotArtBag.unshift(tarotArtBag.pop());
      }
      var art=tarotArtBag.pop();tarotArtPrevious=art.id;return art;
    }
    document.getElementById("tarotArtShuffle").addEventListener("click",function(){
      var last=window.__tmLastShare;if(!last||!last.opts.tarotArt)return;
      var art=nextTarotArt(),opts=Object.assign({},last.opts,{mascots:[art],caption:art.animal+" · Minh họa Tarot"});
      shareImage(last.title,last.subtitle,last.lines,last.fileName,opts);
    });
    function exportTarotImage(draw){
      if (!draw) return;
      var lines = draw.cards.map(function(dn){
        var c = dn.card, txt = dn.reversed ? c.rev : c.up;
        return dn.pos + ": " + c.en + " — " + c.vn + " (" + (dn.reversed ? "lá ngược" : "lá xuôi") + "). " + (txt.length > 170 ? txt.slice(0, 170) + "…" : txt);
      });
      var art = nextTarotArt();
      shareImage("Trải Bài Tarot", draw.type + " · " + new Date().toLocaleDateString("vi-VN"), lines, "ket-qua-tarot.png",
        { mascots: [art], caption: art.animal + " · Minh họa Tarot", tarotArt: true });
    }

    /* ================= TỬ VI HÔM NAY / TUẦN NÀY / THÁNG NÀY ================= */
                        /* ===== TỬ VI NGÀY — dựng từ yếu tố lịch thật của chính ngày (Phase 2) =====
       Kỷ luật: chỉ diễn giải trong phạm vi đã khai của từng yếu tố; mức định tính,
       không điểm số; không dự báo tiền bạc / sức khỏe. */
    function dayAgeRel(dayChi, ageChi){
      if (dayChi === ageChi) return { key: "dong", pts: 1, label: "Đồng tuổi — ngày " + dayChi + ", tuổi " + ageChi,
        txt: "Ngày mang Chi trùng với Chi tuổi của bạn. Theo quy ước dân gian, đây là ngày gặp lại nhịp của chính mình: cách nghĩ và nhịp làm việc thường đồng điệu, nhưng cũng dễ lặp lại đúng thói quen cũ — kể cả thói quen chưa tốt." };
      var ga = -1, gb = -1;
      TAMTAI_GROUPS.forEach(function(g, i){ if (g.indexOf(dayChi) >= 0) ga = i; if (g.indexOf(ageChi) >= 0) gb = i; });
      if (ga === gb && ga >= 0) return { key: "tamhop", pts: 2, label: "Tam hợp — ngày " + dayChi + " cùng nhóm " + TAMTAI_GROUPS[ga].join(" – ") + " với tuổi " + ageChi,
        txt: "Chi ngày nằm cùng nhóm tam hợp với Chi tuổi của bạn — nhóm được dân gian coi là hòa hợp nhất trong 12 Chi. Diễn giải theo quy ước: nhịp ngày nâng đỡ nhịp tuổi, hợp để nối lại liên lạc, bàn việc chung và bắt đầu những việc cần sự đồng thuận." };
      if (LUC_HOP[dayChi] === ageChi) return { key: "luchop", pts: 2, label: "Lục hợp — ngày " + dayChi + " hợp tuổi " + ageChi,
        txt: "Chi ngày lục hợp với Chi tuổi của bạn — cặp được dân gian gọi là quý nhân của nhau. Diễn giải theo quy ước: ngày dễ gặp người hỗ trợ, việc cần nhờ cậy hay thỏa thuận thường trôi chảy hơn ngày thường." };
      if (Math.abs(CHI.indexOf(dayChi) - CHI.indexOf(ageChi)) === 6) return { key: "xung", pts: -2, label: "Tứ hành xung — ngày " + dayChi + " xung tuổi " + ageChi,
        txt: "Chi ngày xung trực diện với Chi tuổi của bạn (tứ hành xung). Theo quy ước dân gian, nhịp ngày và nhịp tuổi ở thế đối đầu: dễ lệch nhịp sinh hoạt và quan điểm. Cách dùng thực tế: chậm lại ở quyết định lớn, tránh tranh luận khi đang mệt — xung là một quan hệ theo quy ước, không phải điềm xấu." };
      return { key: "binhhoa", pts: 0, label: "Bình hòa — ngày " + dayChi + ", tuổi " + ageChi,
        txt: "Chi ngày không hợp cũng không xung với Chi tuổi của bạn. Theo quy ước dân gian, ngày không cộng cũng không trừ: nhịp ngày phụ thuộc chủ yếu vào cách bạn sắp xếp công việc và nghỉ ngơi." };
    }
    function dayNapRel(elDay, elMe){
      if (elDay === elMe) return { key: "donghanh", pts: 1, label: "Đồng hành — nạp âm ngày và bản mệnh cùng hành " + elMe,
        txt: "Cùng một hành: theo biểu tượng dân gian, nhịp ngày và bản mệnh cùng tần số — cảm giác quen thuộc, ít phải điều chỉnh." };
      if (EL_SINH[elDay] === elMe) return { key: "ngay-sinh", pts: 1, label: "Hành của ngày nâng đỡ bản mệnh (" + elDay + " sinh " + elMe + ")",
        txt: "Theo vòng tương sinh, hành của ngày sinh cho hành bản mệnh — hình ảnh ngày tiếp sức cho người. Diễn giải dân gian: hợp để học hỏi, nhận hỗ trợ và bắt đầu việc cần nền tảng." };
      if (EL_SINH[elMe] === elDay) return { key: "me-sinh", pts: 0, label: "Bản mệnh nuôi dưỡng hành của ngày (" + elMe + " sinh " + elDay + ")",
        txt: "Hành bản mệnh sinh cho hành của ngày — hình ảnh cho đi nhiều hơn nhận lại. Diễn giải dân gian: ngày hợp để hỗ trợ người khác, chia sẻ kinh nghiệm; đồng thời nên giữ sức cho mình." };
      if (EL_KHAC[elDay] === elMe) return { key: "ngay-khac", pts: -1, label: "Hành của ngày chế ước bản mệnh (" + elDay + " khắc " + elMe + ")",
        txt: "Hành của ngày ở vị trí chế ước bản mệnh theo vòng tương khắc. Diễn giải dân gian: ngày dễ có ma sát nhỏ; làm việc theo quy trình, giấy tờ rõ ràng sẽ đỡ xáo trộn. Khắc là quan hệ biểu tượng hai chiều, không phải điềm xấu." };
      return { key: "me-khac", pts: 0, label: "Bản mệnh chế ước hành của ngày (" + elMe + " khắc " + elDay + ")",
        txt: "Bản mệnh ở vị trí chế ước hành của ngày. Diễn giải dân gian: ngày bạn chủ động được nhịp của mình — hợp để xử lý việc tồn đọng, nói rõ quan điểm và chốt lại việc dang dở." };
    }
    var DAY_LIFE_TXT = {
      "Thuận hòa": "Nhịp ngày đang nâng đỡ: thích hợp duy trì đều các thói quen tốt — vận động nhẹ, ăn ngủ đúng giờ, dành thời gian cho người thân. Đây là gợi ý về nhịp sống theo quy ước dân gian, không phải đánh giá sức khỏe.",
      "Bình hòa": "Nhịp ngày trung tính: giữ nhịp sinh hoạt thường ngày, đừng vì một ngày bình thường mà xem nhẹ giấc ngủ và bữa ăn đều đặn. Gợi ý nhịp sống tham khảo, không phải đánh giá sức khỏe.",
      "Nên chậm lại": "Nhịp ngày ở thế đối đầu: ưu tiên nghỉ ngơi, dời việc không gấp sang ngày khác và tránh quyết định khi cơ thể đang mệt. Nếu có vấn đề sức khỏe thật, hãy gặp bác sĩ — mục này chỉ nói về nhịp sống."
    };
    /* ===== TỔNG HỢP KỲ (Phase 3): tuần / tháng tổng hợp từ chính các ngày trong kỳ ===== */
    function periodData(birthISO, anchor, kind){
      var days = [];
      var start, end;
      if (kind === 'week') {
        start = new Date(anchor); start.setDate(anchor.getDate() - ((anchor.getDay() + 6) % 7));
        end = new Date(start); end.setDate(start.getDate() + 6);
      } else {
        start = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
        end = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
      }
      var sum = 0, counts = { 'Thuận hòa': 0, 'Bình hòa': 0, 'Nên chậm lại': 0 }, hdCount = 0, trucGood = 0, trucBad = 0;
      for (var d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        var f = dailyFacts(birthISO, new Date(d));
        sum += f.nhipPts;
        counts[f.nhip]++;
        if (f.god.hd) hdCount++;
        if (CAT_RULES.chung.good.indexOf(f.truc) >= 0) trucGood++;
        else if (CAT_RULES.chung.bad.indexOf(f.truc) >= 0) trucBad++;
        days.push({ date: new Date(d), f: f });
      }
      var mean = sum / days.length;
      var goodShare = counts['Thuận hòa'] / days.length;
      var slowShare = counts['Nên chậm lại'] / days.length;
      var level = goodShare >= 1 / 3 ? 'Nhiều ngày nâng đỡ' : (goodShare <= 1 / 6 ? 'Ít ngày nâng đỡ' : 'Ngày nâng đỡ ở mức thường');
      var cluster = slowShare >= 1 / 3;
      var best = days.slice().sort(function(a, b){
        return (b.f.charPts - a.f.charPts) || (b.f.nhipPts - a.f.nhipPts) || (a.date - b.date);
      }).slice(0, kind === 'week' ? 3 : 5);
      var slow = days.filter(function(x){ return x.f.rel.key === 'xung' || x.f.nhipPts <= -2; });
      return { days: days, start: start, end: end, sum: sum, mean: mean, level: level, cluster: cluster, counts: counts,
               hdCount: hdCount, trucGood: trucGood, trucBad: trucBad, best: best, slow: slow };
    }
    var DOW_SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    var NHIP_SHORT = { 'Thuận hòa': 'Thuận', 'Bình hòa': 'Bình', 'Nên chậm lại': 'Chậm' };
    var NHIP_CLS = { 'Thuận hòa': 'lv-good', 'Bình hòa': 'lv-mid', 'Nên chậm lại': 'lv-low' };
    function periodCompose(birthISO, anchor, kind){
      var P = periodData(birthISO, anchor, kind);
      function dm(d){ return d.getDate() + '/' + (d.getMonth() + 1); }
      var overview = '<div class="period-card dg-half"><h3>Tổng quan ' + (kind === 'week' ? 'tuần' : 'tháng') + '</h3>' +
        '<div class="when">Tính chất kỳ: ' + P.level + '</div>' +
        '<p>Trong ' + P.days.length + ' ngày của kỳ: <b>' + P.counts['Thuận hòa'] + ' ngày Thuận hòa</b>, ' +
        P.counts['Bình hòa'] + ' ngày Bình hòa, ' + P.counts['Nên chậm lại'] + ' ngày Nên chậm lại.<br>' +
        'Ngày Hoàng đạo: ' + P.hdCount + '/' + P.days.length + ' · Trực hợp khởi sự: ' + P.trucGood + ' ngày · Trực nên tránh khởi sự: ' + P.trucBad + ' ngày.' +
        (P.cluster ? '<br><b>Lưu ý:</b> kỳ có cụm ngày đối đầu đáng kể — từ 1/3 số ngày trở lên ở mức Nên chậm lại; xem danh sách ngày nên chậm lại ở thẻ bên cạnh.' : '') + '</p></div>';
      var bestList = P.best.map(function(x){
        return '<li>' + dm(x.date) + ' — ' + esc(x.f.dc.can + ' ' + x.f.dc.chi) + ', Trực ' + esc(x.f.truc) + (x.f.god.hd ? ', Hoàng đạo' : '') + '</li>';
      }).join('');
      var slowList = P.slow.length ? P.slow.map(function(x){
        return '<li>' + dm(x.date) + ' — ' + esc(x.f.dc.can + ' ' + x.f.dc.chi) + ' (' + (x.f.rel.key === 'xung' ? 'Chi ngày xung tuổi' : 'nhịp ngày ở mức thấp') + ')</li>';
      }).join('') : '<li>Không có ngày nào rơi vào nhóm đối đầu trong kỳ này.</li>';
      var notable = '<div class="period-card dg-half"><h3>Ngày đáng chú ý</h3>' +
        '<div class="when">Theo phép tổng hợp của kỳ</div>' +
        '<p><b>Thuận cho khởi sự nhất:</b></p><ul class="dg-list">' + bestList + '</ul>' +
        '<p><b>Ngày nên chậm lại:</b></p><ul class="dg-list">' + slowList + '</ul></div>';
      var cells = '';
      if (kind === 'month') {
        var lead = (P.start.getDay() + 6) % 7;
        for (var s = 0; s < lead; s++) cells += '<div class="dg-cell dg-empty"></div>';
      }
      cells += P.days.map(function(x){
        return '<div class="dg-cell"><div class="dow">' + DOW_SHORT[x.date.getDay()] + ' ' + dm(x.date) + '</div>' +
          '<div class="dchi">' + esc(x.f.dc.chi) + '</div>' +
          '<div class="lv ' + NHIP_CLS[x.f.nhip] + '">' + NHIP_SHORT[x.f.nhip] + '</div></div>';
      }).join('');
      var strip = '<div class="period-card dg-full"><h3>Từng ngày trong ' + (kind === 'week' ? 'tuần' : 'tháng') + '</h3>' +
        '<div class="when">Mức nhịp từng ngày — tính đúng như phần Ngày</div>' +
        '<div class="dg-strip">' + cells + '</div></div>';
      return '<div class="period-grid daily-grid">' + overview + notable + strip + '</div>';
    }
    var PERIOD_METHOD_HTML =
      '<p><b>Cách tổng hợp kỳ này (tuần / tháng):</b> mỗi ngày trong kỳ được tính đúng như phần Ngày (quan hệ Chi ngày với Chi tuổi, quan hệ nạp âm, thần ngày, Trực) và được xếp vào một trong ba mức nhịp của ngày. Tính chất của kỳ mô tả thành phần của kỳ, không phải một điểm vận mệnh chung: kỳ là <b>Nhiều ngày nâng đỡ</b> khi ngày Thuận hòa chiếm từ 1/3 số ngày trở lên, <b>Ít ngày nâng đỡ</b> khi chiếm từ 1/6 trở xuống, còn lại là <b>Ngày nâng đỡ ở mức thường</b>; kỳ được gắn lưu ý cụm đối đầu khi ngày Nên chậm lại chiếm từ 1/3 số ngày trở lên. "Thuận cho khởi sự nhất" là các ngày có tổng thần ngày + Trực cao nhất trong kỳ (nếu hòa, xét tiếp điểm nhịp của ngày). Các số đếm ngày Hoàng đạo và Trực lấy trực tiếp từ dữ kiện từng ngày.</p>' +
      '<p><b>Chưa tổng hợp trong kỳ:</b> tình cảm và tài lộc theo kỳ (không có yếu tố trong phạm vi, như đã nêu ở phần Ngày) và sao hạn của kỳ — sao hạn được trình bày riêng theo năm ở mục Sao hạn, không gộp vào tổng hợp tuần / tháng này.</p>';
    function dailyFacts(birthISO, day){
      var pr = profileOf(birthISO);
      var dd = day.getDate(), mm = day.getMonth() + 1, yy = day.getFullYear();
      var lun = solar2lunar(dd, mm, yy);
      var dc = dayCanChi(dd, mm, yy);
      var chiIdx = CHI.indexOf(dc.chi);
      var pil = -1;
      for (var i = 0; i < 60; i++) if (i % 10 === dc.canIdx && i % 12 === chiIdx) { pil = i; break; }
      var dNap = NAP_AM[Math.floor(pil / 2)];
      var monthChiIdx = (lun.month + 1) % 12;
      var god = GODS[((chiIdx - monthChiIdx - 1) % 12 + 12) % 12];
      var truc = TRUC[((chiIdx - solarMonthBranch(dd, mm, yy)) % 12 + 12) % 12];
      var hours = HD_HOURS[chiIdx].map(function(hi){ return CHI[hi] + " (" + ((hi * 2 + 23) % 24) + "–" + ((hi * 2 + 1) % 24) + "h)"; });
      var rel = dayAgeRel(dc.chi, pr.chi);
      var nap = dayNapRel(dNap.e, pr.napAm.e);
      var nhipPts = rel.pts + nap.pts;
      var nhip = nhipPts >= 2 ? "Thuận hòa" : (nhipPts <= -1 ? "Nên chậm lại" : "Bình hòa");
      var trucPts = CAT_RULES.chung.good.indexOf(truc) >= 0 ? 1 : (CAT_RULES.chung.bad.indexOf(truc) >= 0 ? -1 : 0);
      var charPts = (god.hd ? 1 : -1) + trucPts;
      var character = charPts >= 1 ? "Thuận cho khởi sự" : (charPts <= -1 ? "Dè dặt với việc lớn" : "Trung bình");
      return { pr: pr, lun: lun, dc: dc, dNap: dNap, god: god, truc: truc, hours: hours,
               rel: rel, nap: nap, nhip: nhip, nhipPts: nhipPts, character: character, charPts: charPts };
    }
    function dailyCompose(birthISO, day){
      var f = dailyFacts(birthISO, day);
      var pr = f.pr;
      function fmt(d){ return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear(); }
      function fmtS(d){ return d.getDate() + "/" + (d.getMonth() + 1); }
      var godTxt = f.god.hd
        ? "Thần ngày là " + f.god.n + " — ngày Hoàng đạo: theo quy ước chọn ngày, nền ngày được coi là sáng, hợp bắt đầu việc."
        : "Thần ngày là " + f.god.n + " — ngày Hắc đạo: theo quy ước chọn ngày, nền ngày được coi là trầm; đây chỉ là một yếu tố, không phải ngày xấu tuyệt đối.";
      var trucTxt = CAT_RULES.chung.good.indexOf(f.truc) >= 0
        ? "Trực " + f.truc + " thuộc nhóm Trực được phép chọn ngày xếp là hợp cho việc khởi sự nói chung."
        : (CAT_RULES.chung.bad.indexOf(f.truc) >= 0
          ? "Trực " + f.truc + " thuộc nhóm Trực được phép chọn ngày khuyên tránh cho việc khởi sự nói chung."
          : "Trực " + f.truc + " trung tính với việc khởi sự nói chung theo phép chọn ngày.");
      var facts = '<div class="period-card dg-facts"><h3>Dữ kiện ngày</h3>' +
        '<div class="dg-fact-cols">' +
        '<div>Ngày <b>' + esc(f.dc.can + ' ' + f.dc.chi) + '</b><br>nạp âm ngày <b>' + esc(f.dNap.n) + '</b> (hành ' + esc(f.dNap.e) + ')</div>' +
        '<div>Trực <b>' + esc(f.truc) + '</b><br>thần ngày <b>' + esc(f.god.n) + '</b> (' + (f.god.hd ? 'Hoàng đạo' : 'Hắc đạo') + ')</div>' +
        '<div>Giờ Hoàng đạo:<br>' + f.hours.map(esc).join(', ') + '</div>' +
        '<div>Của bạn: tuổi <b>' + esc(pr.can + ' ' + pr.chi) + '</b><br>bản mệnh <b>' + esc(pr.napAm.n) + '</b> (hành ' + esc(pr.napAm.e) + ')</div>' +
        '</div></div>';
      var charCard = '<div class="period-card dg-half"><h3>Tính chất ngày · Khởi sự</h3><div class="when">Mức: ' + f.character + '</div>' +
        '<p>' + godTxt + '<br>' + trucTxt + '<br>Mục này chỉ nói về tính chất của ngày theo quy ước chọn ngày — áp dụng như nhau cho mọi người, không phải dự báo kết quả của riêng bạn.</p></div>';
      var nhipCard = '<div class="period-card dg-half"><h3>Nhịp ngày của bạn</h3><div class="when">Mức: ' + f.nhip + '</div>' +
        '<p><b>' + esc(f.rel.label) + '.</b> ' + f.rel.txt + '</p>' +
        '<p><b>' + esc(f.nap.label) + '.</b> ' + f.nap.txt + '</p></div>';
      var lifeCard = '<div class="period-card dg-half"><h3>Nhịp sống &amp; nghỉ ngơi</h3><div class="when">Gợi ý theo mức nhịp ngày</div><p>' + DAY_LIFE_TXT[f.nhip] + '</p></div>';
      var noneCard = '<div class="period-card dg-half"><h3>Tình cảm · Tài lộc</h3><div class="when">Chưa diễn giải</div>' +
        '<p>Thiên Mệnh chưa có yếu tố ngày nào trong phạm vi đủ cơ sở để diễn giải hai mục này theo ngày, nên để trống thay vì suy diễn từ Trực, thần ngày hay quan hệ Chi — những yếu tố đó không nói về tình cảm hay tiền bạc.</p></div>';
      var monday = new Date(day); monday.setDate(day.getDate() - ((day.getDay() + 6) % 7));
      var sun = new Date(monday); sun.setDate(monday.getDate() + 6);
      var method = '<p><b>Yếu tố và phạm vi:</b> Can Chi ngày, Trực (theo Chi tháng tiết khí), thần ngày Hoàng/Hắc đạo và giờ Hoàng đạo là dữ kiện lịch được tính xác định. Tính chất ngày chỉ dùng cho việc khởi sự nói chung. Quan hệ Chi ngày với Chi tuổi và quan hệ nạp âm ngày với bản mệnh là diễn giải theo quy ước dân gian, chỉ dùng cho nhịp ngày cá nhân.</p>' +
        '<p><b>Mức nhịp ngày:</b> quan hệ Chi — tam hợp / lục hợp: nâng; đồng tuổi: nâng nhẹ; bình hòa: trung tính; tứ hành xung: giảm. Quan hệ nạp âm — ngày sinh mệnh / đồng hành: nâng nhẹ; mệnh sinh ngày / mệnh chế ước ngày: trung tính; ngày chế ước mệnh: giảm nhẹ. Cộng hai yếu tố: từ mức nâng rõ rệt trở lên là <b>Thuận hòa</b>; quanh trung tính là <b>Bình hòa</b>; nghiêng giảm là <b>Nên chậm lại</b>.</p>' +
        '<p><b>Mức khởi sự:</b> ngày Hoàng đạo nghiêng thuận, Hắc đạo nghiêng dè dặt; Trực thuộc nhóm hợp khởi sự thì nghiêng thuận, thuộc nhóm nên tránh thì nghiêng dè dặt, còn lại trung tính. Hai yếu tố cộng lại cho mức của mục Tính chất ngày.</p>' +
        '<p>Không có điểm số trong mục này. Nội dung là diễn giải theo quy ước dân gian, chỉ mang tính tham khảo và giải trí.</p>' + PERIOD_METHOD_HTML;
      function sec(title, when, inner){
        return '<div class="day-sec"><div class="day-sec-head"><h3>' + title + '</h3>' + (when ? '<span>' + when + '</span>' : '') + '</div>' + inner + '</div>';
      }
      return '<div class="result-card">' +
        '<div class="mascot-stage"><div class="mascot-orb"><div class="halo"></div><div class="ring"></div><div class="animal">' + window.TMGuardianImg(pr.zd.id, 'Linh thú ' + pr.zd.animal) + '</div></div></div>' +
        '<div class="mascot-cap">Vận trình ngày của tuổi <b>' + esc(pr.can + ' ' + pr.chi) + '</b> · bản mệnh <b>' + esc(pr.napAm.n) + '</b></div>' +
        sec('Ngày', fmt(day) + ' · âm lịch ' + f.lun.day + '/' + f.lun.month + '/' + f.lun.year,
          '<div class="period-grid daily-grid">' + facts + charCard + nhipCard + lifeCard + noneCard + '</div>') +
        sec('Tuần này', 'Từ ' + fmtS(monday) + ' đến ' + fmtS(sun),
          periodCompose(birthISO, day, 'week')) +
        sec('Tháng này', 'Tháng ' + (day.getMonth() + 1) + '/' + day.getFullYear(),
          periodCompose(birthISO, day, 'month')) +
        sec('Cách tính mục này', '', method) +
        '</div>';
    }
    (function initToday(){
      var now = new Date();
      function iso(d){ return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
      var tDay = $("tDay");
      if (tDay && !tDay.value) tDay.value = iso(now);
      var lun = solar2lunar(now.getDate(), now.getMonth() + 1, now.getFullYear());
      var wd = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"][now.getDay()];
      $("todayHead").textContent = "Hôm nay là " + wd + ", ngày " + now.getDate() + "/" + (now.getMonth() + 1) + "/" + now.getFullYear() +
        " (âm lịch: " + lun.day + "/" + lun.month + "/" + lun.year + "). Vận trình ngày bên dưới được dựng từ các yếu tố lịch thật của chính ngày bạn chọn — nhập ngày sinh và ngày muốn xem (mặc định là hôm nay).";
    })();
    $("todayForm").addEventListener("submit", function(ev){
      ev.preventDefault();
      var res = $("todayResult");
      var birth = $("tBirth").value;
      if (!birth) { res.innerHTML = '<div class="result-card"><p>Hãy nhập ngày sinh (dương lịch) để tính tuổi và bản mệnh của bạn.</p></div>'; res.classList.add("show"); return; }
      var dayVal = $("tDay").value;
      var day = dayVal ? new Date(dayVal + "T00:00:00") : new Date();
      var pr = profileOf(birth);
      setUserMascot(pr.zd);
      res.innerHTML = dailyCompose(birth, day);
      res.classList.add("show");
      res.scrollIntoView({ behavior: "smooth", block: "start" });
    });


        /* ===== GIẢI MÃ GIẤC MƠ (v48) ===== */
    var DREAM_LEAN = { 'lanh': 'Thiên về điềm lành', 'trung-tinh': 'Trung tính', 'than-trong': 'Nhắc nhở thận trọng' };
    function dreamNorm(s){
      return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd');
    }
    var dreamState = { q: '', cat: 'all' };
    var DREAM_REFLECT = {
      'dong-vat':['Con vật khiến bạn muốn đến gần hay tránh xa?','Đặc điểm nào của nó giống một người, tình huống hoặc phần tính cách của bạn?','Bạn đang cần bảo vệ ranh giới hay sử dụng một thế mạnh nào?'],
      'thien-nhien':['Khung cảnh trong mơ yên bình hay dữ dội?','Bạn có thể kiểm soát tình huống hay chỉ quan sát nó diễn ra?','Gần đây có thay đổi nào khiến cảm xúc lên xuống giống thời tiết trong mơ?'],
      'con-nguoi':['Cảm xúc nổi bật giữa bạn và người ấy là gì?','Có lời nào chưa nói hoặc nhu cầu nào chưa được lắng nghe?','Chi tiết nào là ký ức thật, chi tiết nào do giấc mơ tạo ra?'],
      'hanh-dong':['Bạn chủ động hành động hay bị tình huống cuốn đi?','Điều gì cản trở hoặc giúp bạn tiến lên trong mơ?','Có việc thực tế nào cần chia nhỏ thành một bước dễ làm hơn?'],
      'co-the':['Bạn cảm thấy xấu hổ, đau, nhẹ nhõm hay bình thường?','Giấc mơ có liên hệ với hình ảnh bản thân hoặc cảm giác dễ tổn thương không?','Nếu có khó chịu thật khi thức, hãy ưu tiên kiểm tra sức khỏe thực tế thay vì suy đoán từ giấc mơ.'],
      'do-vat':['Đồ vật còn nguyên, bị mất hay biến đổi?','Nó đại diện cho sự tiện lợi, an toàn, ký ức hay vị thế đối với bạn?','Có tài sản, giấy tờ hoặc kế hoạch nào nên kiểm tra lại bằng thông tin thực tế?'],
      'tam-linh':['Hình ảnh này mang ý nghĩa văn hóa hoặc ký ức gia đình nào với bạn?','Bạn tỉnh dậy với cảm giác được an ủi hay bất an?','Có thể giữ sự tôn trọng tín ngưỡng mà không xem giấc mơ là mệnh lệnh hoặc dự báo chắc chắn.']
    };
    var DREAM_EMOTIONS = {
      'so-hai':{label:'Sợ hãi',insight:'Cảm giác sợ hãi thường cho thấy tâm trí đang đánh dấu một áp lực, ranh giới hoặc điều chưa chắc chắn.',action:'Gọi tên một điều đang khiến bạn căng thẳng và chọn một bước nhỏ có thể kiểm soát trong hôm nay.'},
      'buon':{label:'Buồn',insight:'Cảm giác buồn có thể đi cùng nhu cầu được nghỉ ngơi, được lắng nghe hoặc xử lý một điều còn tiếc nuối.',action:'Viết ra điều bạn đang tiếc hoặc cần được chia sẻ, rồi chọn một người an toàn để trò chuyện nếu thấy phù hợp.'},
      'vui':{label:'Vui',insight:'Niềm vui trong mơ có thể phản ánh điều bạn đang trân trọng hoặc mong muốn dành nhiều thời gian hơn.',action:'Ghi lại chi tiết khiến bạn vui nhất và tìm một cách nhỏ để đưa chất lượng ấy vào ngày hôm nay.'},
      'nhe-nhom':{label:'Nhẹ nhõm',insight:'Cảm giác nhẹ nhõm thường xuất hiện khi tâm trí hình dung được lối ra hoặc đang khép lại một căng thẳng cũ.',action:'Xác định điều gì đang trở nên rõ ràng hơn và củng cố nó bằng một hành động thực tế.'},
      'boi-roi':{label:'Bối rối',insight:'Sự bối rối có thể cho thấy bạn đang có nhiều cách hiểu hoặc lựa chọn nhưng chưa đủ thông tin.',action:'Tách điều đã biết, điều đang đoán và điều cần hỏi thêm thành ba dòng riêng.'},
      'binh-than':{label:'Bình thản',insight:'Cảm giác bình thản cho thấy hình ảnh trong mơ có thể đang được tâm trí quan sát, sắp xếp hơn là phát tín hiệu báo động.',action:'Ghi lại một thông điệp ngắn bạn muốn giữ từ giấc mơ, không cần ép nó thành điềm tốt hay xấu.'}
    };
    var DREAM_STORE = 'tm_dream_reflections_v1';
    function dreamStored(){try{var list=JSON.parse(localStorage.getItem(DREAM_STORE)||'[]');return Array.isArray(list)?list.filter(function(x){return x&&typeof x==='object';}):[];}catch(e){return [];} }
    function dreamSave(item){if(typeof mv3Saving==='function'&&!mv3Saving())return false;try{var list=dreamStored();list.unshift(item);localStorage.setItem(DREAM_STORE,JSON.stringify(list.slice(0,20)));return true;}catch(e){return false;} }
    function renderDreamSaved(){document.querySelectorAll('[data-dream-journal]').forEach(function(j){var old=j.querySelector('.dream-saved');if(old)old.remove();j.insertAdjacentHTML('beforeend',dreamSavedHtml());});}
    function dreamSavedHtml(){
      var list=dreamStored().slice(0,4);
      if(!list.length)return '';
      return '<div class="dream-saved"><h3>Nhật ký đã lưu trên thiết bị</h3>'+list.map(function(x){return '<div class="dream-saved-item"><b>'+esc(x.title)+'</b><small>'+esc(x.date)+' · '+esc(x.emotion)+' · '+esc(x.frequency)+'</small><span>'+esc(x.summary)+'</span><button type="button" data-dream-delete="'+esc(x.id)+'">Xóa mục này</button></div>';}).join('')+'</div>';
    }
    function dreamFiltered(){
      var q = dreamNorm(dreamState.q).trim();
      return window.TM_DREAMS.filter(function(d){
        if (dreamState.cat !== 'all' && d.cat !== dreamState.cat) return false;
        if (!q) return true;
        var hay = dreamNorm(d.title + ' ' + d.slug + ' ' + (d.keys || []).join(' '));
        return q.split(/\s+/).every(function(w){ return hay.indexOf(w) >= 0; });
      });
    }
    function renderDreamGrid(){
      var grid = $('dreamGrid'); if (!grid) return;
      var list = dreamFiltered();
      var meta = $('dreamMeta');
      if (meta) meta.textContent = (!dreamState.q.trim() && dreamState.cat === 'all')
        ? 'Đang có ' + list.length + ' giấc mơ — chọn một thẻ để xem luận giải chi tiết từng trường hợp.'
        : 'Tìm thấy ' + list.length + ' giấc mơ khớp với lựa chọn này.';
      if (!list.length) {
        grid.innerHTML = '<p class="dream-empty">Chưa có giấc mơ nào khớp với từ khóa này trong thư viện hiện tại. Anh/chị thử gõ ngắn hơn — ví dụ chỉ "rắn", "bay", "tiền" — hoặc chọn nhóm khác.</p>';
        return;
      }
      grid.innerHTML = list.map(function(d){
        return '<button type="button" class="dream-card" data-dream-open="' + d.slug + '">' +
          '<span class="dream-card-cat">' + esc(window.TM_DREAM_CATS[d.cat] || '') + '</span>' +
          '<span class="dream-card-title">' + esc(d.title) + '</span>' +
          '<span class="dream-card-lean">' + esc(DREAM_LEAN[d.lean] || '') + ' theo dân gian</span>' +
          '<span class="dream-card-intro">' + esc(d.intro) + '</span></button>';
      }).join('');
    }
    function openDream(slug){
      var d = null;
      window.TM_DREAMS.forEach(function(x){ if (x.slug === slug) d = x; });
      var box = $('dreamDetail'); if (!d || !box) return;
      var variants = d.variants.map(function(v){
        return '<div class="period-card dg-third"><h3>' + esc(v.t) + '</h3><p>' + esc(v.x) + '</p></div>';
      }).join('');
      var related = (d.related || []).map(function(r){
        var rd = null;
        window.TM_DREAMS.forEach(function(x){ if (x.slug === r) rd = x; });
        return rd ? '<button type="button" class="dream-rel" data-dream-open="' + rd.slug + '">' + esc(rd.title) + '</button>' : '';
      }).join('');
      var prompts = (DREAM_REFLECT[d.cat] || DREAM_REFLECT['hanh-dong']).map(function(q){ return '<li>' + esc(q) + '</li>'; }).join('');
      var emotions = Object.keys(DREAM_EMOTIONS).map(function(k){return '<button type="button" class="dream-emotion" data-dream-emotion="'+k+'" aria-pressed="false">'+esc(DREAM_EMOTIONS[k].label)+'</button>';}).join('');
      box.innerHTML = '<div class="result-card dream-article">' +
        '<div class="mascot-cap" style="margin-bottom:6px">' + esc(window.TM_DREAM_CATS[d.cat] || '') + ' · ' + esc(DREAM_LEAN[d.lean] || '') + ' theo dân gian</div>' +
        '<h3 class="dream-h">' + esc(d.title) + ' là điềm gì?</h3>' +
        '<p class="dream-intro">' + esc(d.intro) + '</p>' +
        d.meaning.map(function(p){ return '<p>' + esc(p) + '</p>'; }).join('') +
        '<div class="day-sec"><div class="day-sec-head"><h3>Các trường hợp cụ thể</h3></div>' +
        '<div class="period-grid daily-grid dream-variants">' + variants + '</div></div>' +
        '<div class="dream-reflect"><h3>Tự soi chiếu giấc mơ này</h3><ul>' + prompts + '</ul></div>' +
        '<div class="dream-journal" data-dream-journal="'+esc(d.slug)+'"><h3>Viết bản soi chiếu của bạn</h3><p class="dream-journal-lead">Chọn điều gần nhất với trải nghiệm của bạn. Hệ thống chỉ ghép gợi ý ngay trên thiết bị, không chẩn đoán và không tự lưu.</p><div class="dream-field"><span>Cảm xúc rõ nhất khi tỉnh dậy</span><div class="dream-emotions">'+emotions+'</div><input type="hidden" data-dream-emotion-value></div><label class="dream-field"><span>Tần suất</span><select data-dream-frequency><option value="lan-dau">Lần đầu hoặc hiếm khi</option><option value="lap-lai">Đã lặp lại vài lần</option><option value="thuong-xuyen">Lặp lại thường xuyên và làm tôi khó chịu</option></select></label><label class="dream-field"><span>Chuyện gần đây khiến bạn liên tưởng (không bắt buộc)</span><textarea data-dream-context maxlength="500" placeholder="Ví dụ: đang chờ một quyết định công việc, vừa có cuộc trò chuyện chưa trọn vẹn…"></textarea></label><div class="dream-journal-actions"><button type="button" class="btn small" data-dream-analyze>✦ Tạo bản soi chiếu</button></div><p class="dream-privacy">Nội dung chỉ được lưu khi bạn chủ động bấm “Lưu trên thiết bị”. Không nhập thông tin riêng tư hoặc bí mật của người khác.</p><div class="dream-reflection-output" data-dream-output hidden></div>'+dreamSavedHtml()+'</div>' +
        (d.note ? '<p class="dream-note">✦ ' + esc(d.note) + '</p>' : '') +
        (related ? '<div class="day-sec"><div class="day-sec-head"><h3>Giấc mơ liên quan</h3></div><div class="dream-rels">' + related + '</div></div>' : '') +
        '<p class="dream-note">Phần giải mã này tổng hợp quan niệm dân gian và sổ mơ truyền lại, chỉ mang tính tham khảo, giải trí — giấc mơ không quyết định tương lai của ai.</p>' +
        '</div>';
      box.classList.add('show');
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    (function initDreams(){
      var started = false;
      function start(){
        if (started) return;
        var input = $('dreamSearch');
        if (!input || !window.TM_DREAMS) return;
        started = true;
        input.addEventListener('input', function(){ dreamState.q = input.value; renderDreamGrid(); });
        document.querySelectorAll('[data-dream-cat]').forEach(function(b){
          b.addEventListener('click', function(){
            dreamState.cat = b.getAttribute('data-dream-cat');
            document.querySelectorAll('[data-dream-cat]').forEach(function(x){ x.classList.toggle('active', x === b); });
            renderDreamGrid();
          });
        });
        document.addEventListener('click', function(ev){
          var t = ev.target.closest ? ev.target.closest('[data-dream-open]') : null;
          if (t) openDream(t.getAttribute('data-dream-open'));
          var emotion = ev.target.closest ? ev.target.closest('[data-dream-emotion]') : null;
          if(emotion){var journal=emotion.closest('[data-dream-journal]');journal.querySelectorAll('[data-dream-emotion]').forEach(function(x){var on=x===emotion;x.classList.toggle('active',on);x.setAttribute('aria-pressed',on?'true':'false');});journal.querySelector('[data-dream-emotion-value]').value=emotion.getAttribute('data-dream-emotion');}
          var analyze = ev.target.closest ? ev.target.closest('[data-dream-analyze]') : null;
          if(analyze){
            var j=analyze.closest('[data-dream-journal]'),slug=j.getAttribute('data-dream-journal'),d=null;window.TM_DREAMS.forEach(function(x){if(x.slug===slug)d=x;});
            var ek=j.querySelector('[data-dream-emotion-value]').value,out=j.querySelector('[data-dream-output]');
            if(!ek){out.hidden=false;out.innerHTML='<p>Hãy chọn cảm xúc rõ nhất khi tỉnh dậy để bản soi chiếu sát hơn.</p>';return;}
            var em=DREAM_EMOTIONS[ek],fq=j.querySelector('[data-dream-frequency]').value,ctx=j.querySelector('[data-dream-context]').value.trim();
            var freq=fq==='lan-dau'?'Lần đầu hoặc hiếm khi':fq==='lap-lai'?'Đã lặp lại vài lần':'Lặp lại thường xuyên và gây khó chịu';
            var freqText=fq==='lan-dau'?'Một giấc mơ đơn lẻ thường chịu ảnh hưởng của ký ức, cảm xúc và sự việc gần đây; chưa cần gán cho nó một dự báo.':fq==='lap-lai'?'Việc hình ảnh lặp lại đáng để ghi nhật ký vài ngày và tìm điểm chung giữa các lần xuất hiện.':'Vì giấc mơ lặp lại và gây khó chịu, hãy ưu tiên chất lượng giấc ngủ; nếu nó ảnh hưởng sinh hoạt, nên tìm hỗ trợ chuyên môn phù hợp.';
            var catPrompts=DREAM_REFLECT[d.cat]||DREAM_REFLECT['hanh-dong'];
            var summary='Bạn nhớ về '+d.title.toLowerCase()+' với cảm xúc '+em.label.toLowerCase()+'. '+em.insight;
            out.dataset.summary=summary;out.dataset.emotion=em.label;out.dataset.frequency=freq;
            out.innerHTML='<h4>Bản soi chiếu của bạn</h4><p>'+esc(summary)+'</p><p>'+esc(freqText)+'</p>'+(ctx?'<p><b>Liên hệ bạn vừa ghi:</b> “'+esc(ctx)+'”</p>':'')+'<div class="dream-followup"><p><b>Trả lời hai câu ngắn để khép lại:</b></p><label>'+esc(catPrompts[0])+'<textarea data-dream-answer="0" maxlength="300" placeholder="Viết một hoặc hai câu…"></textarea></label><label>'+esc(catPrompts[1])+'<textarea data-dream-answer="1" maxlength="300" placeholder="Liên hệ với điều đang diễn ra trong cuộc sống…"></textarea></label><div class="dream-journal-actions"><button type="button" class="btn small" data-dream-complete>Hoàn tất soi chiếu →</button></div><p class="dream-note" data-dream-complete-error></p></div><div data-dream-closure></div><p class="dream-note">Đây là gợi ý tự phản tư, không phải dự báo, chẩn đoán hay bằng chứng về người khác.</p>';
            out.hidden=false;out.scrollIntoView({behavior:'smooth',block:'nearest'});
          }
          var complete=ev.target.closest?ev.target.closest('[data-dream-complete]'):null;
          if(complete){
            var output=complete.closest('[data-dream-output]'),answers=output.querySelectorAll('[data-dream-answer]'),a1=answers[0].value.trim(),a2=answers[1].value.trim(),err=output.querySelector('[data-dream-complete-error]');
            if(!a1||!a2){err.textContent='Hãy trả lời cả hai câu — chỉ cần ngắn gọn theo điều bạn thật sự cảm nhận.';return;}
            err.textContent='';
            var jo2=complete.closest('[data-dream-journal]'),ek2=jo2.querySelector('[data-dream-emotion-value]').value,em2=DREAM_EMOTIONS[ek2];
            var stance=/tránh|xa|sợ|né|không muốn/i.test(a1)?'Bạn đang nghiêng về nhu cầu tạo khoảng cách hoặc bảo vệ ranh giới.':/gần|thích|ôm|an toàn|bình yên/i.test(a1)?'Bạn đang nghiêng về nhu cầu kết nối, khám phá hoặc giữ lại cảm giác an toàn.':'Bạn chưa cần ép mình kết luận ngay; điều đáng giữ là quan sát phản ứng và bối cảnh thật.';
            var finalSummary=output.dataset.summary+' '+stance+' Điều bạn liên hệ rõ nhất là: '+a2;
            output.dataset.summary=finalSummary;
            output.querySelector('[data-dream-closure]').innerHTML='<div class="dream-closure"><h4>Điều bạn vừa nhận ra</h4><p><b>Phản ứng của bạn:</b> '+esc(a1)+'</p><p><b>Liên hệ đời sống:</b> '+esc(a2)+'</p><p>'+esc(stance)+'</p><p class="closure-step">Việc có thể làm trong 24 giờ: '+esc(em2.action)+'</p><p class="dream-note">Nếu giấc mơ lặp lại thường xuyên và ảnh hưởng giấc ngủ hoặc sinh hoạt, hãy ưu tiên hỗ trợ chuyên môn phù hợp.</p><div class="dream-journal-actions"><button type="button" class="btn ghost small" data-dream-copy>Sao chép toàn bộ</button><button type="button" class="btn ghost small" data-dream-save>Lưu trên thiết bị</button></div></div>';
            complete.textContent='Đã hoàn tất';complete.disabled=true;output.querySelector('[data-dream-closure]').scrollIntoView({behavior:'smooth',block:'nearest'});
          }
          var copy=ev.target.closest?ev.target.closest('[data-dream-copy]'):null;
          if(copy){var o=copy.closest('[data-dream-output]'),scope=o.querySelector('.dream-closure')||o;var text=scope.innerText.replace(/Sao chép toàn bộ|Sao chép|Lưu trên thiết bị/g,'').trim();if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){copy.textContent='Đã sao chép';});}
          var save=ev.target.closest?ev.target.closest('[data-dream-save]'):null;
          if(save){var jo=save.closest('[data-dream-journal]'),oo=save.closest('[data-dream-output]'),slug2=jo.getAttribute('data-dream-journal'),dd=null;window.TM_DREAMS.forEach(function(x){if(x.slug===slug2)dd=x;});var savedOk=dreamSave({id:String(Date.now()),title:dd.title,date:new Date().toLocaleDateString('vi-VN'),emotion:oo.dataset.emotion,frequency:oo.dataset.frequency,summary:oo.dataset.summary});save.textContent=savedOk?'Đã lưu trên thiết bị':'Chưa lưu được — bật lưu trong Hồ sơ hoặc kiểm tra quyền lưu trữ rồi thử lại';}
          var del=ev.target.closest?ev.target.closest('[data-dream-delete]'):null;
          if(del){var id=del.getAttribute('data-dream-delete');try{localStorage.setItem(DREAM_STORE,JSON.stringify(dreamStored().filter(function(x){return x.id!==id;})));del.closest('.dream-saved-item').remove();}catch(e){del.textContent='Chưa xóa được — kiểm tra quyền lưu trữ rồi thử lại';}}
        });
        renderDreamGrid();
      }
      if (window.TM_DREAMS) start();
      else document.addEventListener('DOMContentLoaded', start);
    })();

    /* ================= TƯƠNG HỢP HAI NGƯỜI ================= */
    var EL_SINH = { "Kim":"Thủy", "Thủy":"Mộc", "Mộc":"Hỏa", "Hỏa":"Thổ", "Thổ":"Kim" };
    var EL_KHAC = { "Kim":"Mộc", "Mộc":"Thổ", "Thổ":"Thủy", "Thủy":"Hỏa", "Hỏa":"Kim" };
    var LUC_HOP = { "Tý":"Sửu", "Sửu":"Tý", "Dần":"Hợi", "Hợi":"Dần", "Mão":"Tuất", "Tuất":"Mão", "Thìn":"Dậu", "Dậu":"Thìn", "Tỵ":"Thân", "Thân":"Tỵ", "Ngọ":"Mùi", "Mùi":"Ngọ" };
    function compatScoreRow(title,label,points,max,icon){
      var value=Math.round(points/max*100);
      return '<div class="compat-metric"><div class="compat-metric-top"><span class="compat-metric-icon" aria-hidden="true">'+icon+'</span><b>'+esc(title)+'</b><span class="compat-metric-value">'+value+'<small>/100</small></span></div><p>'+esc(label)+'</p><div class="compat-meter" role="meter" aria-label="'+esc(title)+' — điểm quy đổi tham khảo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+value+'"><i style="width:'+value+'%"></i></div><small class="compat-metric-raw">'+points+' / '+max+' điểm quy tắc · '+qualLabel(value)+'</small></div>';
    }
    function profileOf(dateStr){
      var p = dateStr.split("-");
      var y = parseInt(p[0], 10), m = parseInt(p[1], 10), d = parseInt(p[2], 10);
      var lun = solar2lunar(d, m, y);
      var off = ((lun.year - 1924) % 60 + 60) % 60;
      var chi = CHI[off % 12], zd = null;
      ZODIAC.forEach(function(z){ if (z.canChi === chi) zd = z; });
      return { y: y, m: m, d: d, lun: lun, can: CAN[off % 10], chi: chi, zd: zd,
               napAm: NAP_AM[Math.floor(off / 2)], astro: astroFromDate(m, d) };
    }
    function zodiacRel(a, b){
      if (a === b) return { pts: 13, label: "Đồng tuổi " + a, good: "Cùng một con giáp nên dễ đồng điệu trong suy nghĩ và nhịp sống, hiểu nhau gần như không cần nói hết câu.", bad: "Đồng tuổi cũng dễ 'giống nhau quá': cả hai cùng cứng ở cùng một điểm, khi tranh luận không ai chịu xuống nước trước." };
      var ga = -1, gb = -1;
      TAMTAI_GROUPS.forEach(function(g, i){ if (g.indexOf(a) >= 0) ga = i; if (g.indexOf(b) >= 0) gb = i; });
      if (ga === gb && ga >= 0) return { pts: 24, label: "Tam hợp " + TAMTAI_GROUPS[ga].join(" – "), good: "Thuộc cùng nhóm tam hợp — bộ ba được coi là hòa hợp nhất trong 12 con giáp: tính cách bổ trợ, cùng chí hướng làm ăn và xây dựng gia đình.", bad: "" };
      if (LUC_HOP[a] === b) return { pts: 20, label: "Lục hợp " + a + " – " + b, good: "Cặp lục hợp: quý nhân của nhau, ở cạnh nhau thì vận khí hanh thông, dễ nảy sinh tình cảm bền chặt từ sự tin cậy.", bad: "" };
      var ia = CHI.indexOf(a), ib = CHI.indexOf(b);
      if (Math.abs(ia - ib) === 6) return { pts: 2, label: "Tứ hành xung " + a + " – " + b, good: "", bad: "Hai tuổi nằm trong cặp xung khắc trực diện (tứ hành xung): quan điểm và cách sống dễ va nhau, cần rất nhiều nhường nhịn và giao tiếp thẳng thắn." };
      return { pts: 11, label: "Bình hòa", good: "Hai con giáp không xung không hợp đặc biệt — nền tảng trung tính, tình cảm phụ thuộc phần lớn vào cách hai người vun đắp.", bad: "" };
    }
    function elementRel(ea, eb){
      if (ea === eb) return { pts: 12, label: "Đồng hành " + ea, good: "Cùng mệnh " + ea + ": dễ đồng cảm, cùng gu sống và cách tiêu tiền, ít bất đồng về những chuyện nền tảng.", bad: "" };
      if (EL_SINH[ea] === eb || EL_SINH[eb] === ea) return { pts: 18, label: "Ngũ hành tương sinh (" + ea + " – " + eb + ")", good: "Nạp âm tương sinh: một người nâng đỡ, truyền năng lượng cho người kia — cặp đôi càng ở lâu càng thấy 'hợp vía', làm ăn chung cũng thuận.", bad: "" };
      if (EL_KHAC[ea] === eb || EL_KHAC[eb] === ea) return { pts: 3, label: "Ngũ hành tương khắc (" + ea + " – " + eb + ")", good: "", bad: "Nạp âm tương khắc: dễ khắc khẩu và khác nhau về cách quản lý tiền bạc. Khắc không có nghĩa là xấu — nếu biết phân vai rõ ràng, sự khác biệt lại thành bổ sung." };
      return { pts: 9, label: "Ngũ hành bình hòa", good: "", bad: "" };
    }
    function astroRel(ea, eb){
      if (ea === eb) return { pts: 13, label: "Cùng nguyên tố " + ea, good: "Cùng nguyên tố " + ea + " trong chiêm tinh phương Tây: chung 'tần số' cảm xúc và cách yêu, dễ bắt sóng nhau.", bad: "" };
      var pair = [ea, eb].sort().join("-");
      if (pair === "Khí-Lửa" || pair === "Nước-Đất") return { pts: 15, label: "Nguyên tố bổ trợ (" + ea + " – " + eb + ")", good: "Cặp nguyên tố bổ trợ kinh điển (Lửa–Khí / Đất–Nước): một người truyền cảm hứng, một người giữ nhịp — kết hợp rất bền.", bad: "" };
      if (pair === "Lửa-Nước") return { pts: 4, label: "Nguyên tố trái dấu (" + ea + " – " + eb + ")", good: "Sức hút 'trái dấu' giữa Lửa và Nước thường rất mạnh lúc đầu: nồng nhiệt gặp sâu lắng.", bad: "Lửa – Nước dễ làm nhau mệt về lâu dài: một bên cần bùng nổ, một bên cần yên tĩnh — phải học cách tôn trọng nhịp cảm xúc của nhau." };
      return { pts: 8, label: "Nguyên tố trung tính (" + ea + " – " + eb + ")", good: "", bad: "" };
    }
    $("compatForm").addEventListener("submit", function(ev){
      ev.preventDefault();
      var err = $("compatErr"); err.textContent = "";
      var d1 = $("cDate1").value, d2 = $("cDate2").value;
      if (!d1 || !d2) { err.textContent = "Anh/chị vui lòng nhập đủ ngày sinh của cả hai người."; return; }
      var n1 = $("cName1").value.trim() || "Người thứ nhất";
      var n2 = $("cName2").value.trim() || "Người thứ hai";
      var p1 = profileOf(d1), p2 = profileOf(d2);
      setUserMascot(p1.zd);
      var zr = zodiacRel(p1.chi, p2.chi), er = elementRel(p1.napAm.e, p2.napAm.e), ar = astroRel(p1.astro.element, p2.astro.element);
      var total = Math.round((zr.pts + er.pts + ar.pts) / 57 * 100);
      var strengths = [], gaps = [];
      [zr, er, ar].forEach(function(r){ if (r.good) strengths.push(r.good); if (r.bad) gaps.push(r.bad); });
      if (total >= 75) strengths.push("Ba lớp đối chiếu có nhiều điểm bổ trợ theo quy ước đang dùng. Đây là gợi ý để trò chuyện về những điểm chung, không bảo đảm kết quả tình cảm hoặc tài chính.");
      else if (total >= 55) strengths.push("Cặp đôi ở mức hợp khá: khác biệt chủ yếu nằm ở nhịp sống — chỉ cần thống nhất rõ chuyện tiền bạc và thời gian riêng, mọi thứ sẽ êm.");
      if (!gaps.length) gaps.push("Điểm cần lưu ý lớn nhất là sự chủ quan: vì quá hợp nhau nên đôi khi cả hai quên mất việc phải lắng nghe và làm mới tình cảm.");
      if (total < 55) gaps.push("Đây là cặp 'khắc mà hút': muốn bền lâu, hai người nên đặt ra nguyên tắc rõ ràng khi tranh luận — không nhắc chuyện cũ, không im lặng quá 24 giờ.");
      var verdict = total >= 85 ? "Nhiều điểm bổ trợ theo khung tham khảo — sự gắn bó vẫn cần được vun đắp qua cách hai người đối xử với nhau."
        : total >= 70 ? "Hòa hợp tốt — nền tảng vững, chỉ cần chăm chút vài điểm lệch nhỏ."
        : total >= 55 ? "Hợp ở mức khá — có điểm lệch rõ nhưng hoàn toàn bù trừ được nếu cả hai cùng cố gắng."
        : "Nhiều điểm lệch — không phải không thể, nhưng đòi hỏi thấu hiểu và nhường nhịn hơn mức trung bình.";
      var C = 2 * Math.PI * 54;
      var html = '<div class="result-card compat-romance">' +
        '<div class="result-name" style="font-size:1.7rem">Tương Hợp Đôi Lứa</div>' +
        '<div class="compat-head">' +
          '<div class="compat-person"><span class="animal">' + p1.zd.glyph + '</span><div class="nm">' + esc(n1) + '</div><div class="sm">' + p1.can + ' ' + p1.chi + ' · Mệnh ' + p1.napAm.e + '<br>Cung ' + esc(p1.astro.name) + ' ' + p1.astro.glyph + '</div></div>' +
          '<div class="compat-heart">💞</div>' +
          '<div class="compat-person"><span class="animal">' + p2.zd.glyph + '</span><div class="nm">' + esc(n2) + '</div><div class="sm">' + p2.can + ' ' + p2.chi + ' · Mệnh ' + p2.napAm.e + '<br>Cung ' + esc(p2.astro.name) + ' ' + p2.astro.glyph + '</div></div>' +
        '</div>' +
        '<div class="compat-score-label">✧ Giao điểm hai bản mệnh ✧</div><div class="compat-ring" role="img" aria-label="Điểm tương hợp tham khảo '+total+' trên 100"><svg viewBox="0 0 128 128" width="128" height="128" aria-hidden="true"><defs><linearGradient id="compatRoseRing"><stop stop-color="#f3c889"/><stop offset=".5" stop-color="#f09cc0"/><stop offset="1" stop-color="#bc9dff"/></linearGradient></defs><circle cx="64" cy="64" r="54" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="7"/><circle cx="64" cy="64" r="54" fill="none" stroke="url(#compatRoseRing)" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - total / 100)).toFixed(1) + '"/></svg><div class="pct"><b>'+total+'</b><span>điểm / 100</span><small>♡</small></div></div><p class="compat-band">'+bandOf(total).label+'</p>' +
        '<p class="compat-score-note">Điểm theo quy tắc tham khảo của Thiên Mệnh, không phải % hạnh phúc hay khả năng bền lâu.</p>' +
        '<p class="center" style="color:var(--ink-soft);max-width:560px;margin:6px auto 0">' + verdict + '</p>' +
        '<div class="block"><h3>Đối chiếu chi tiết</h3><div class="scores">' +
          compatScoreRow("Con giáp",zr.label,zr.pts,24,"✧") +
          compatScoreRow("Ngũ hành",er.label,er.pts,18,"❖") +
          compatScoreRow("Hoàng đạo",ar.label,ar.pts,15,"✦") +
        '</div>' + whyBlock(tmEnvelope(
          [esc(n1) + ": " + p1.can + " " + p1.chi + " · Mệnh " + p1.napAm.e + " · Cung " + esc(p1.astro.name), esc(n2) + ": " + p2.can + " " + p2.chi + " · Mệnh " + p2.napAm.e + " · Cung " + esc(p2.astro.name), "Quan hệ con giáp: " + esc(zr.label), "Quan hệ nạp âm: " + esc(er.label), "Quan hệ nguyên tố hoàng đạo: " + esc(ar.label)],
          ["Công thức TM-COMPAT-2: làm tròn ((điểm con giáp + điểm ngũ hành + điểm hoàng đạo) / 57 × 100). Điểm tối đa ba lớp lần lượt 24, 18, 15; mỗi thanh hiển thị điểm lớp quy đổi /100 và điểm quy tắc gốc. Điểm tổng là tổng có trọng số, không phải trung bình cộng ba thanh.", "Không có điểm nền, ngẫu nhiên hoặc độ lệch theo tên/ngày sinh. Cùng dữ kiện luôn cùng kết quả; đảo thứ tự hai người không đổi điểm. Trọng số do Thiên Mệnh lựa chọn để minh họa, không phải chuẩn khoa học hoặc phần trăm hạnh phúc."],
          verdict
        )) + '</div>' +
        '<div class="two-col">' +
          '<div class="info-box"><h4>✦ Điểm mạnh của cặp đôi</h4><ul>' + strengths.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul></div>' +
          '<div class="info-box"><h4>✦ Điểm lệch cần chăm chút</h4><ul>' + gaps.map(function(s){ return '<li>' + esc(s) + '</li>'; }).join("") + '</ul></div>' +
        '</div>' +
        '<div class="export-row"><button type="button" class="btn" id="exportCompat">⬇ Xuất ảnh kết quả tương hợp</button></div>' +
      '</div>';
      var res = $("compatResult");
      res.innerHTML = html;
      res.classList.add("show");
      $("exportCompat").addEventListener("click", function(){
        shareImage("Tương Hợp Đôi Lứa", "Người 1 💞 Người 2 — " + total + "/100 · Điểm tham khảo",
          [ "Người 1: " + p1.can + " " + p1.chi + " · Mệnh " + p1.napAm.e + " · Cung " + p1.astro.name,
            "Người 2: " + p2.can + " " + p2.chi + " · Mệnh " + p2.napAm.e + " · Cung " + p2.astro.name,
            "Con giáp: " + zr.label,
            "Ngũ hành: " + er.label,
            "Hoàng đạo: " + ar.label,
            "Nhận định: " + verdict ], "tuong-hop.png",
          { mascots: [p1.zd, p2.zd] });
      });
      res.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    /* ================= MYSTIC UNIVERSE V3 ================= */
    var MV3_KEYS = { settings:"mv3_settings", favs:"mv3_fav_names", profile:"mv3_profile", compat:"mv3_compat_history", journal:"mv3_tarot_journal" };
    function mv3Load(k, fb){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch(e){ return fb; } }
    function mv3Save(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch(e){ return false; } }
    function mv3Settings(){ var s = mv3Load(MV3_KEYS.settings, null); return (s && typeof s.saving === "boolean") ? s : { saving:true }; }
    function mv3Saving(){ return mv3Settings().saving; }
    var currentModule = "la-so";
    var MODULE_NAMES = { "kien-thuc":"Kiến Thức", "hoa-giap":"60 Hoa Giáp", "la-so":"Lá số", "hom-nay":"Tử Vi Hôm Nay", "con-giap":"12 Con Giáp", "hoang-dao":"12 Cung Hoàng Đạo", "tuong-hop":"Tương Hợp Đôi Lứa", "tarot":"Tarot", "dat-ten":"Đặt Tên Cho Bé", "faq":"FAQ", "ho-so":"Hồ Sơ Của Tôi" };
    function goToTab(tab){
      var btns = document.querySelectorAll("nav.tabs [data-tab]");
      for (var i = 0; i < btns.length; i++) if (btns[i].getAttribute("data-tab") === tab) { btns[i].click(); return; }
    }
    /* Điều hướng “Lập lá số” từ Tiểu Tiên Nữ: goToTab("la-so") chỉ kích hoạt lại
       tab Trang chủ và cuộn về đầu trang (form nằm ở giữa trang chủ) nên người
       dùng thấy như bấm mà không có gì xảy ra. Thay vào đó: bật trang lá số rồi
       cuộn thẳng xuống form “Lập Lá Số Thiên Mệnh” và đặt focus vào ô họ tên —
       cùng hành vi với nút hero “Lập lá số của tôi” và thẻ “Lá Số Thiên Mệnh”. */
    function goToChartForm(){
      goToTab("la-so");
      var f = $("oracleForm");
      if (!f) return;
      var rm = document.documentElement.classList.contains("rm") || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setTimeout(function(){
        ($("chartStage") || f).scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
        setTimeout(function(){ var n = $("fName"); if (n) { try { n.focus({ preventScroll: true }); } catch(e){ n.focus(); } } }, rm ? 60 : 650);
      }, 90);
    }
    function fairyNav(tab){ if (tab === "la-so") goToChartForm(); else goToTab(tab); }
    /* Theo dõi module hiện tại (kể cả khi chuyển bằng nav cũ) */
    document.querySelectorAll("nav.tabs [data-tab]").forEach(function(b){
      b.addEventListener("click", function(){
        currentModule = b.getAttribute("data-tab");
        document.querySelectorAll(".mobile-nav [data-mtab]").forEach(function(m){ m.classList.toggle("active", m.getAttribute("data-mtab") === currentModule); });
        updateFairyContext();
      });
    });
    document.querySelectorAll(".mobile-nav [data-mtab]").forEach(function(m){
      m.addEventListener("click", function(){ goToTab(m.getAttribute("data-mtab")); });
    });

    /* ---------- Guardian system: aura ngũ hành / nguyên tố cho thẻ con giáp & cung ---------- */
    var AURA = { "Hỏa":"rgba(232,120,90,.55)", "Thủy":"rgba(110,165,255,.55)", "Thổ":"rgba(201,166,90,.5)", "Mộc":"rgba(120,200,140,.5)", "Kim":"rgba(220,220,235,.55)", "Lửa":"rgba(232,120,90,.55)", "Nước":"rgba(110,165,255,.55)", "Đất":"rgba(201,166,90,.5)", "Khí":"rgba(167,139,250,.55)" };
    var EL_EN = { "Lửa":"Fire · Lửa", "Nước":"Water · Nước", "Đất":"Earth · Đất", "Khí":"Air · Khí" };
    /* Aura trung tính “thiên quang” cho thẻ con giáp khi chưa biết người xem:
       KHÔNG gán cứng một hành cho một con giáp — aura ngũ hành chỉ xuất hiện
       khi đã biết năm sinh của một người cụ thể (nạp âm của chính năm đó). */
    var CELESTIAL_AURA = "rgba(157,139,240,.45)";
    function personalizeGuardians(){
      try {
        var ppl = mv3Load("mv4_people", []); if (!Array.isArray(ppl) || !ppl.length) return;
        var act = mv3Load("mv4_active_person", ""), me = null;
        ppl.forEach(function(p){ if (p.id === act) me = p; });
        if (!me) ppl.forEach(function(p){ if (!me && p.rel === "Tôi") me = p; });
        if (!me || !me.dob) return;
        var pr = profileOf(me.dob); if (!pr || !pr.zd || !pr.napAm) return;
        var el = pr.napAm.e, zg = $("zodiacGrid"); if (!zg) return;
        var card = zg.children[ZODIAC.indexOf(pr.zd)]; if (!card) return;
        if (AURA[el]) card.style.setProperty("--aura", AURA[el]);
        card.setAttribute("data-person-element", el);
        card.setAttribute("data-person-year", pr.y);
        var t = card.querySelector(".guardian-tag");
        if (t) { t.textContent = "✦ Aura " + el + " · theo năm sinh " + pr.y + " của bạn"; t.classList.add("personal"); }
      } catch(e){}
    }
    (function decorateGuardians(){
      var zg = $("zodiacGrid"), ag = $("astroGrid");
      if (zg) Array.prototype.forEach.call(zg.children, function(card, i){
        var d = ZODIAC[i]; if (!d) return;
        card.style.setProperty("--aura", CELESTIAL_AURA);
        var t = document.createElement("span"); t.className = "guardian-tag";
        t.textContent = "✦ Linh thú hộ mệnh · Thiên quang"; t.setAttribute("data-rive-slot", "guardian-" + d.id);
        card.appendChild(t);
      });
      if (ag) Array.prototype.forEach.call(ag.children, function(card, i){
        var d = ASTRO[i]; if (!d) return;
        card.style.setProperty("--aura", AURA[d.element] || "rgba(201,166,90,.4)");
        var t = document.createElement("span"); t.className = "guardian-tag";
        t.textContent = "✦ Thiên hộ mệnh · " + (EL_EN[d.element] || d.element); t.setAttribute("data-rive-slot", "guardian-" + d.id);
        card.appendChild(t);
      });
      personalizeGuardians();
    })();

    /* ---------- Gợi ý định dạng ngày dd/mm/yyyy + kiểm tra trực tiếp ---------- */
    function bindDateHint(inputId, hintId){
      var inp = $(inputId), hint = $(hintId); if (!inp || !hint) return;
      function upd(){
        if (!inp.value) { hint.textContent = ""; hint.classList.remove("err"); return; }
        var p = inp.value.split("-");
        if (p.length === 3) { hint.textContent = "Ngày đã chọn: " + p[2] + "/" + p[1] + "/" + p[0] + " (ngày/tháng/năm)"; hint.classList.remove("err"); }
      }
      inp.addEventListener("change", upd); inp.addEventListener("input", upd);
    }
    bindDateHint("fDate", null);
    (function(){
      /* thêm hint dưới các ô ngày sẵn có */
      [["fDate"],["cDate1"],["cDate2"],["tZodiac"]].forEach(function(){});
      [["fDate","la-so"],["cDate1","tuong-hop"],["cDate2","tuong-hop"]].forEach(function(pair){
        var inp = $(pair[0]); if (!inp) return;
        var h = document.createElement("div"); h.className = "date-hint";
        inp.insertAdjacentElement("afterend", h);
        inp.addEventListener("change", function(){
          if (!inp.value) { h.textContent = ""; return; }
          var p = inp.value.split("-");
          if (p.length === 3) h.textContent = "Đã chọn: " + p[2] + "/" + p[1] + "/" + p[0] + " (dd/mm/yyyy)";
        });
      });
      bindDateHint("bDob", "bDobHint");
    })();

    /* ================= FAQ ================= */
    var FAQ = [
      { cat:"1 · Lá Số", items:[
        { q:"Lập lá số cần thông tin gì?", a:"Bạn cần ngày sinh dương lịch và giới tính. Giờ sinh là không bắt buộc nhưng có giờ sẽ tính được giờ Can Chi và an cung Thiên Bàn chính xác hơn. Họ tên chỉ để hiển thị trên lá số.", go:"la-so", gl:"Đi tới Lập lá số" },
        { q:"Không nhớ giờ sinh thì sao?", a:"Cứ để trống ô giờ sinh. Bạn vẫn tra được âm lịch, Can Chi và nạp âm năm sinh. Mệnh, Thân, Cục và vị trí 12 cung sẽ để chưa xác định, không tự gán giờ Tý. Các bảng sao hạn dân gian theo tuổi là phần tra riêng, không phải vận hạn Tử Vi cá nhân.", go:"la-so", gl:"Lập lá số không cần giờ sinh" },
        { q:"Dùng ngày âm hay ngày dương?", a:"Hãy nhập ngày dương lịch (ngày trên giấy tờ). Trang tự đổi sang âm lịch bằng thuật toán thiên văn Việt Nam. Lưu ý: tuổi con giáp, Can Chi năm và mệnh nạp âm tính theo NĂM ÂM LỊCH — mốc đổi tuổi là Tết Nguyên Đán chứ không phải 1/1 dương lịch. Nên ai sinh vào tháng 1, đầu tháng 2 dương lịch mà chưa tới Tết thì vẫn thuộc tuổi của năm âm lịch trước. Ví dụ sinh 16/01/2002: lúc đó vẫn là 04/12/2001 âm lịch, năm Tân Tỵ, Tết Nhâm Ngọ mãi 12/02/2002 mới tới — nên là tuổi Tỵ (Tân Tỵ, mệnh Kim), phải sinh từ 12/02/2002 trở đi mới sang tuổi Ngọ. Riêng cung hoàng đạo Tây phương lại tính theo ngày tháng dương lịch, nên ngày 16/01 vẫn là Ma Kết — hai hệ dùng hai mốc khác nhau, không mâu thuẫn nhau.", go:"la-so", gl:"Thử lập lá số" },
        { q:"Có thể xem lá số cho người thân không?", a:"Được. Bạn chỉ cần biết ngày sinh (và giờ sinh nếu có) của người đó rồi nhập vào form. Kết quả chỉ mang tính tham khảo, giải trí.", go:"la-so", gl:"Xem cho người thân" } ] },
      { cat:"2 · Tử Vi Hôm Nay", items:[
        { q:"Vận hôm nay / tuần này / tháng này tính thế nào?", a:"Trang lấy đúng ngày thật trên thiết bị của bạn, kết hợp con giáp + cung hoàng đạo bạn chọn để chọn luận giải và điểm số tham khảo riêng cho ngày, tuần (thứ Hai–Chủ Nhật) và tháng hiện tại. Sang ngày mới, nội dung sẽ đổi.", go:"hom-nay", gl:"Xem tử vi hôm nay" },
        { q:"Vì sao hai người cùng tuổi lại thấy khác nhau?", a:"Vì kết quả còn phụ thuộc cung hoàng đạo bạn chọn và ngày xem. Đây là nội dung tham khảo theo ngày, không phải dự đoán chắc chắn cho từng cá nhân.", go:"hom-nay", gl:"Xem vận của bạn" } ] },
      { cat:"3 · 12 Con Giáp", items:[
        { q:"Tuổi của tôi tính theo năm sinh nào?", a:"Theo năm âm lịch: tuổi con giáp, Can Chi năm và mệnh nạp âm đổi theo Tết Nguyên Đán, không đổi vào 1/1 dương lịch. Sinh trước Tết Nguyên Đán của năm đó thì vẫn thuộc tuổi của năm trước — đây là chỗ nhiều người hay nhầm vì quen tính theo lịch dương. Danh sách năm sinh trong từng thẻ con giáp và phần đổi âm lịch ở Lá Số sẽ giúp bạn đối chiếu đúng.", go:"con-giap", gl:"Tìm con giáp của bạn" },
        { q:"Vì sao tôi sinh năm 2002 nhưng không phải tuổi Ngọ?", a:"Vì con giáp không đổi vào ngày 1/1 dương lịch. Với cách tính dân gian Việt Nam, năm con giáp đổi vào Tết Nguyên Đán; người sinh đầu năm dương lịch có thể vẫn thuộc con giáp của năm âm lịch trước. Chẳng hạn sinh 16/01/2002 dương lịch vẫn là 04/12/2001 âm lịch, năm Tân Tỵ — phải tới Tết 12/02/2002 mới sang năm Nhâm Ngọ (tuổi Ngọ). Lưu ý thêm: một số hệ Bát Tự / Tứ Trụ lấy mốc Lập Xuân (năm 2002 vào khoảng 04/02/2002) thay cho Tết Nguyên Đán, nên các ngày 04/02–11/02/2002 có thể cho kết quả khác tùy trường phái; Thiên Mệnh thống nhất tính theo Tết Nguyên Đán. Riêng ngày 16/01/2002 thì cả hai cách tính đều chưa sang Nhâm Ngọ nên vẫn là tuổi Tỵ.", go:"con-giap", gl:"Đối chiếu tuổi của bạn" },
        { q:"Sinh đầu năm dương lịch (tháng 1) sao vẫn là tuổi của năm cũ?", a:"Vì tuổi tính theo năm âm lịch, mốc là Tết Nguyên Đán. Ví dụ cụ thể: sinh 16/01/2002 dương lịch thì lúc đó vẫn là 04/12/2001 âm lịch, năm Tân Tỵ, và Tết chuyển sang năm Nhâm Ngọ là 12/02/2002 — sinh trước mốc đó gần một tháng nên vẫn là tuổi Tỵ (Tân Tỵ, mệnh Kim). Ai sinh từ 12/02/2002 trở đi mới là tuổi Ngọ. Trong khi đó cung hoàng đạo tính theo ngày tháng dương lịch nên sinh 16/01 vẫn là cung Ma Kết — hai kết quả cùng đúng, chỉ khác hệ quy chiếu.", go:"con-giap", gl:"Đối chiếu tuổi của bạn" },
        { q:"Tuổi Mão ở Việt Nam là Mèo hay Thỏ?", a:"Theo truyền thống Việt Nam, tuổi Mão là con Mèo (khác với Thỏ trong văn hóa Trung Hoa). Trang dùng Mèo cho tuổi Mão.", go:"con-giap", gl:"Xem tuổi Mão" } ] },
      { cat:"4 · 12 Cung Hoàng Đạo", items:[
        { q:"Sinh ở ngày giáp ranh hai cung thì thuộc cung nào?", a:"Bảng trên thẻ là khoảng ngày phổ biến, chỉ để tra nhanh. Gần mốc chuyển cung, cần năm, giờ sinh, múi giờ và dữ liệu thiên văn để xác định vị trí Mặt Trời. Thiên Mệnh chưa tính bản đồ sao phương Tây và không xác nhận chính xác các ngày giáp ranh.", go:"hoang-dao", gl:"Tra cứu 12 cung" },
        { q:"Nguyên tố Lửa / Nước / Đất / Khí ảnh hưởng gì?", a:"Lửa, Nước, Đất, Khí là bốn nhóm biểu tượng của chiêm tinh phương Tây, không phải phép đo tác động tới tính cách. Bảo Bình thuộc Khí dù mang biểu tượng người mang nước. Chúng khác hệ ngũ hành trong truyền thống Á Đông.", go:"hoang-dao", gl:"Xem các cung theo nguyên tố" } ] },
      { cat:"5 · Tương Hợp Đôi Lứa", items:[
        { q:"Độ tương hợp được chấm từ đâu?", a:"Từ ba lớp đối chiếu truyền thống: con giáp (tam hợp, lục hợp, tứ hành xung), ngũ hành nạp âm (tương sinh / tương khắc) và nguyên tố cung hoàng đạo. Mỗi lớp có điểm riêng hiển thị ngay trong kết quả.", go:"tuong-hop", gl:"Xem tương hợp" },
        { q:"Điểm thấp có nghĩa là không nên yêu nhau?", a:"Không. Điểm số chỉ là phép đối chiếu tham khảo theo quan niệm dân gian. Trang luôn liệt kê cả điểm mạnh và điểm lệch cần chăm chút — tình cảm thật quyết định bởi cách hai người đối xử với nhau.", go:"tuong-hop", gl:"Thử đối chiếu một cặp" } ] },
      { cat:"6 · Đặt Tên Cho Bé", items:[
        { q:"Gợi ý tên dựa trên cơ sở nào?", a:"Dựa trên họ bạn nhập, ý nghĩa Hán – Việt phổ biến của từng thành phần tên, phong cách và ý nghĩa bạn tick chọn, cộng điểm âm điệu khi đọc cùng họ và tên đệm. Tên trùng danh sách loại trừ hoặc trùng tên bố / mẹ (nếu bạn nhập) sẽ bị loại.", go:"dat-ten", gl:"Tạo gợi ý tên" },
        { q:"Có bắt buộc nhập ngày sinh / dự sinh không?", a:"Không. Ngày sinh chỉ dùng để gắn thêm thông tin văn hóa tham khảo (con giáp, ngũ hành nạp âm của năm sinh). Không có ngày sinh, gợi ý vẫn đầy đủ.", go:"dat-ten", gl:"Gợi ý không cần ngày sinh" },
        { q:"Loại trừ tên như thế nào?", a:"Gõ các tên muốn tránh vào ô 'Tên muốn loại trừ', cách nhau bằng dấu phẩy (VD: trùng tên ông bà, người thân). Bạn cũng có thể nhập tên bố / mẹ để hệ thống tránh tên chính trùng.", go:"dat-ten", gl:"Đi tới ô loại trừ" },
        { q:"So sánh tên ra sao?", a:"Bấm nút 'So sánh' ở tối đa 3 thẻ tên. Bảng so sánh sẽ hiện bên dưới, đặt cạnh nhau: ý nghĩa, điểm âm điệu, điểm dễ dùng và mức độc lạ để gia đình cân nhắc.", go:"dat-ten", gl:"Thử so sánh tên" },
        { q:"Tên được gợi ý có đảm bảo may mắn cho bé không?", a:"Không — và trang không khẳng định điều đó. Tên hay trước hết là dễ gọi, dễ nhớ, ý nghĩa đẹp với gia đình. Ngũ hành / con giáp chỉ là thông tin văn hóa tham khảo.", go:"dat-ten", gl:"Xem gợi ý tên" } ] },
      { cat:"7 · Tarot", items:[
        { q:"Rút 1 lá khác gì rút 3 lá?", a:"Rút 1 lá cho một thông điệp trọng tâm trong ngày / vấn đề. Rút 3 lá trải theo Quá khứ – Hiện tại – Tương lai, cho thấy dòng chảy của một câu chuyện. Celtic Cross 10 lá là trải sâu nhất, phân tích nhiều lớp của vấn đề.", go:"tarot", gl:"Đi tới Tarot" },
        { q:"Lá ngược (reversed) nghĩa là gì?", a:"Lá ngược xuất hiện khi lá bài quay đầu 180°. Ý nghĩa thường là năng lượng của lá bị chậm lại, hướng vào bên trong hoặc cần được nhìn từ mặt trái — không đơn giản là 'xấu'. Mỗi lá trên trang đều có luận giải riêng cho chiều xuôi và chiều ngược.", go:"tarot", gl:"Trải bài thử" },
        { q:"Celtic Cross là gì?", a:"Là trải bài cổ điển 10 lá: Hiện tại, Thử thách, Nền tảng, Quá khứ gần, Mục tiêu, Tương lai gần, Bản thân, Môi trường, Hy vọng & Lo ngại, Kết quả. Hợp khi bạn muốn phân tích kỹ một vấn đề lớn.", go:"tarot", gl:"Trải Celtic Cross" },
        { q:"Có rút lại được không?", a:"Có. Bạn cứ rút tiếp, hoặc bấm 'Xáo bài lại' để bắt đầu lượt mới với đủ 78 lá. Mỗi lần rút đều được ghi vào Nhật ký rút bài (lưu trên máy này, mở lại vẫn còn).", go:"tarot", gl:"Rút lại từ đầu" } ] },
      { cat:"8 · Quyền Riêng Tư", items:[
        { q:"Dữ liệu sinh (tên, ngày, giờ sinh) được lưu ở đâu?", a:"Mặc định các form không lưu gì cả. Chỉ khi bạn chủ động bấm Lưu (lưu lá số vào hồ sơ, lưu tên yêu thích, lưu tương hợp), dữ liệu mới được ghi vào local storage của trình duyệt trên thiết bị này. Dữ liệu không rời khỏi thiết bị và trang không có máy chủ nhận dữ liệu cá nhân.", go:"ho-so", gl:"Mở Hồ Sơ Của Tôi" },
        { q:"Xóa dữ liệu đã lưu thế nào?", a:"Vào Hồ Sơ Của Tôi và bấm 'Xóa toàn bộ dữ liệu đã lưu', hoặc tắt công tắc lưu trữ để trang ngừng ghi thêm. Xóa dữ liệu trình duyệt của trang cũng xóa toàn bộ mục đã lưu.", go:"ho-so", gl:"Đi tới nơi xóa dữ liệu" } ] },
      { cat:"9 · Sử Dụng Website", items:[
        { q:"Tìm nhanh một cung / tuổi / lá bài ở đâu?", a:"Dùng ô tìm kiếm toàn cục ngay dưới thanh điều hướng: gõ năm sinh (VD 1992), tên cung (VD Bạch Dương) hoặc tên lá Tarot (VD The Lovers) để đến thẳng nội dung liên quan.", go:"la-so", gl:"Về đầu trang để tìm kiếm" },
        { q:"Trang có cần tài khoản không?", a:"Không. Mọi tính năng dùng ngay trên trình duyệt, hồ sơ cá nhân là hồ sơ cục bộ trên thiết bị của bạn, không đăng nhập.", go:"ho-so", gl:"Xem hồ sơ cục bộ" },
        { q:"Xuất ảnh để chia sẻ như thế nào?", a:"Sau mỗi kết quả (lá số, Tarot, tương hợp) đều có nút xuất ảnh PNG kèm linh vật và một câu quote ngẫu nhiên. Ảnh tải về máy của bạn, bạn tự chọn nơi chia sẻ tiếp theo.", go:"la-so", gl:"Tạo một lá số để xuất ảnh" } ] }
    ];
    function faqFold(s){ return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
    function renderFaq(filter){
      var box = $("faqList"); if (!box) return;
      var f = faqFold(filter).trim(), any = false, html = "";
      FAQ.forEach(function(c){
        var items = c.items.filter(function(it){ return !f || faqFold(c.cat + " " + it.q + " " + it.a).indexOf(f) >= 0; });
        if (!items.length) return;
        any = true;
        html += '<div class="faq-cat"><h3>' + esc(c.cat) + '</h3>' + items.map(function(it){
          return '<div class="faq-item"><button type="button" class="faq-q" aria-expanded="false"><span>' + esc(it.q) + '</span><span class="arr" aria-hidden="true">▾</span></button>' +
                 '<div class="faq-a"><p style="margin:.2em 0">' + esc(it.a) + '</p>' +
                 (it.go ? '<button type="button" class="btn ghost small" data-faq-go="' + it.go + '">→ ' + esc(it.gl || "Đi tới công cụ") + '</button>' : "") + '</div></div>';
        }).join("") + '</div>';
      });
      box.innerHTML = html || "";
      var emp = $("faqEmpty"); if (emp) emp.hidden = any;
      box.querySelectorAll(".faq-q").forEach(function(q){
        q.addEventListener("click", function(){
          var item = q.parentElement, open = item.classList.toggle("open");
          q.setAttribute("aria-expanded", open ? "true" : "false");
        });
      });
      box.querySelectorAll("[data-faq-go]").forEach(function(b){
        b.addEventListener("click", function(){ goToTab(b.getAttribute("data-faq-go")); });
      });
    }
    renderFaq("");
    var faqSearch = $("faqSearch");
    if (faqSearch) faqSearch.addEventListener("input", function(){ renderFaq(faqSearch.value); });

    /* ================= TÌM KIẾM TOÀN CỤC ================= */
    (function(){
      var input = $("globalSearch"), results = $("searchResults");
      if (!input || !results) return;
      function close(){ results.classList.remove("show"); results.innerHTML = ""; }
      function item(glyph, title, sub, act){
        return '<button type="button" class="search-item" data-act="' + esc(act) + '"><span class="si-g" aria-hidden="true">' + glyph + '</span><span><span class="si-t">' + esc(title) + '</span><span class="si-s">' + esc(sub) + '</span></span></button>';
      }
      function run(){
        var q = input.value.trim().toLowerCase();
        if (!q) { close(); return; }
        var out = [];
        var yearNum = parseInt(q, 10);
        if (/^\d{4}$/.test(q) && yearNum >= 1900 && yearNum <= 2100) {
          var lunY = solar2lunar(1, 7, yearNum);
          var off = ((lunY.year - 1924) % 60 + 60) % 60;
          var chiY = CHI[off % 12], zdY = null;
          ZODIAC.forEach(function(z){ if (z.canChi === chiY) zdY = z; });
          if (zdY) out.push(item(zdY.glyph, "Năm " + yearNum + " — tuổi " + zdY.animal + " (" + CAN[off % 10] + " " + chiY + ")", "Xem tử vi trọn đời tuổi " + zdY.animal + " · Âm lịch quy đổi từ 1/7/" + yearNum, "zodiac:" + zdY.id));
          out.push(item("📅", "Sinh năm " + yearNum + " chưa đủ để kết luận tuổi", "Bạn cần nhập ngày sinh đầy đủ vì đầu năm dương lịch có thể vẫn thuộc năm âm lịch trước — hãy lập lá số để đối chiếu chính xác.", "goto:la-so"));
        }
        /* Tìm theo tên Hoa Giáp đầy đủ, VD “tân tỵ”, “nhâm ngọ” → nạp âm + tuổi */
        (function(){
          var words = q.split(/\s+/), ci = -1, hi = -1;
          words.forEach(function(w){
            CAN.forEach(function(c, i){ if (c.toLowerCase() === w) ci = i; });
            CHI.forEach(function(c, i){ if (c.toLowerCase() === w) hi = i; });
          });
          if (ci >= 0 && hi >= 0) for (var k = 0; k < 60; k++) {
            if (k % 10 === ci && k % 12 === hi) {
              var zdH = null; ZODIAC.forEach(function(z){ if (z.canChi === CHI[hi]) zdH = z; });
              if (zdH) out.push(item(zdH.glyph, "Hoa Giáp " + CAN[ci] + " " + CHI[hi] + " — tuổi " + zdH.animal, "Nạp âm " + NAP_AM[Math.floor(k / 2)].n + " · Xem hồ sơ Hoa Giáp chi tiết", "hoagiap:" + k));
            }
          }
        })();
        if (q.indexOf("hoa giáp")>=0 || q.indexOf("hoa giap")>=0) out.unshift(item("✦","Tra cứu 60 Hoa Giáp","Đủ 60 Can Chi · nạp âm · hồ sơ chi tiết","goto:hoa-giap"));
        ZODIAC.forEach(function(z){ if ((z.name + " " + z.animal + " " + z.canChi).toLowerCase().indexOf(q) >= 0) out.push(item(z.glyph, z.name + " — " + z.animal, "12 Linh Thú · linh thú hộ mệnh", "zodiac:" + z.id)); });
        ASTRO.forEach(function(a){ if ((a.name + " " + a.en + " " + a.dates).toLowerCase().indexOf(q) >= 0) out.push(item(a.glyph, a.name + " (" + a.en + ")", "Cung hoàng đạo · " + a.dates + " · Nguyên tố " + a.element, "astro:" + a.id)); });
        FULL_DECK.forEach(function(c){ if ((c.en + " " + c.vn).toLowerCase().indexOf(q) >= 0) out.push(item(c.glyph, c.en + " — " + c.vn, "Lá Tarot · Từ khóa xuôi: " + c.kwU.join(", "), "tarot")); });
        FAQ.forEach(function(c){ c.items.forEach(function(it){ if ((it.q + " " + it.a).toLowerCase().indexOf(q) >= 0) out.push(item("❓", it.q, "FAQ · " + c.cat, "faq:" + it.go)); }); });
        if (("đặt tên cho bé dat ten em be baby name").indexOf(q) >= 0 || q.indexOf("tên") >= 0) out.push(item("👶", "Đặt Tên Cho Bé", "Gợi ý tên theo họ, ý nghĩa, phong cách và âm điệu", "goto:dat-ten"));
        if (q.indexOf("tương hợp") >= 0 || q.indexOf("hợp") >= 0) out.push(item("💞", "Tương Hợp Đôi Lứa", "Đối chiếu con giáp, ngũ hành, hoàng đạo của hai người", "goto:tuong-hop"));
        if (q.indexOf("hồ sơ") >= 0 || q.indexOf("riêng tư") >= 0 || q.indexOf("xóa") >= 0) out.push(item("🔒", "Hồ Sơ Của Tôi & Quyền riêng tư", "Xem / xóa dữ liệu lưu trên thiết bị này", "goto:ho-so"));
        [
          ["not-ruoi","Xem nốt ruồi","not ruoi nốt ruồi nốt ruồi son tuong not ruoi", "Chọn vị trí trên sơ đồ gương mặt hoặc cơ thể"],
          ["sao-giai-han","Sao giải hạn","sao giai han sao giải hạn cửu diệu cuu dieu sao chiếu mệnh cầu an", "Tra sao theo tuổi mụ và bảng Nam / Nữ"],
          ["chi-tay","Xem chỉ tay","chi tay chỉ tay sinh đạo tâm đạo trí đạo", "Tự nhận diện bốn đường trên bàn tay"]
        ].forEach(function(t){if(t[2].indexOf(q)>=0||q.indexOf(t[1].toLowerCase())>=0)out.unshift(item("✧",t[1],t[3],"goto:"+t[0]));});
        out = out.slice(0, 9);
        results.innerHTML = out.length ? out.join("") : '<div class="search-empty">Chưa thấy kết quả cho “' + esc(input.value.trim()) + '”. Thử gõ năm sinh, tên cung, tên tuổi hoặc tên lá Tarot nhé.</div>';
        results.classList.add("show");
        results.querySelectorAll(".search-item").forEach(function(b){
          b.addEventListener("click", function(){
            var act = b.getAttribute("data-act"); close(); input.value = "";
            if (act.indexOf("hoagiap:") === 0) { window.TM_HOA.show(Number(act.slice(8))); }
            else if (act.indexOf("zodiac:") === 0) {
              var id = act.slice(7); goToTab("con-giap");
              setTimeout(function(){
                var cards = $("zodiacGrid").children;
                ZODIAC.forEach(function(z, i){ if (z.id === id && cards[i]) cards[i].click(); });
              }, 80);
            } else if (act.indexOf("astro:") === 0) {
              var aid = act.slice(6); goToTab("hoang-dao");
              setTimeout(function(){
                var cards2 = $("astroGrid").children;
                ASTRO.forEach(function(a, i){ if (a.id === aid && cards2[i]) cards2[i].click(); });
              }, 80);
            } else if (act === "tarot") { goToTab("tarot"); }
            else if (act.indexOf("faq:") === 0) { goToTab(act.slice(4) || "faq"); }
            else if (act.indexOf("goto:") === 0) { goToTab(act.slice(5)); }
          });
        });
      }
      input.addEventListener("input", run);
      input.addEventListener("focus", run);
      document.addEventListener("click", function(ev){ if (!results.contains(ev.target) && ev.target !== input) close(); });
      input.addEventListener("keydown", function(ev){ if (ev.key === "Escape") close(); });
    })();

    /* ================= ĐẶT TÊN CHO BÉ ================= */
    var BABY_MIDDLES = ["Ngọc","Minh","Gia","Khánh","Thanh","Phương","Nhật","Đức","Bảo","Thuỵ","Hoàng","Quỳnh","Trâm","Hải","Xuân","Tuệ","Diệu","Anh","Hà","Lâm"];
    var BABY_MAIN = [
      { n:"An", m:"安 — bình an, yên ổn", g:"tt", el:"Thổ", styles:["truyen-thong","thanh-lich","diu-dang"], means:["binh-an","gia-dinh"], uniq:20, harm:95 },
      { n:"Bình", m:"平 — bằng phẳng, yên bình", g:"tt", el:"Thủy", styles:["truyen-thong"], means:["binh-an"], uniq:35, harm:90 },
      { n:"Yên", m:"安/ yên — tĩnh lặng, an yên", g:"tt", el:"Thổ", styles:["diu-dang","thanh-lich","doc-la"], means:["binh-an"], uniq:65, harm:88 },
      { n:"Trí", m:"智 — trí tuệ, hiểu biết", g:"nam", el:"Hỏa", styles:["truyen-thong","manh-me"], means:["thong-minh","thanh-cong"], uniq:30, harm:86 },
      { n:"Tuệ", m:"慧 — sáng suốt, minh tuệ", g:"tt", el:"Thủy", styles:["thanh-lich","truyen-thong"], means:["thong-minh"], uniq:45, harm:90 },
      { n:"Minh", m:"明 — sáng sủa, thông minh", g:"tt", el:"Hỏa", styles:["truyen-thong","hien-dai"], means:["thong-minh","thanh-cong"], uniq:15, harm:94 },
      { n:"Khôi", m:"魁 — khôi ngô, đứng đầu", g:"nam", el:"Mộc", styles:["manh-me","thanh-lich"], means:["thong-minh","thanh-cong"], uniq:40, harm:89 },
      { n:"Đăng", m:"登 — vươn lên, đăng khoa", g:"nam", el:"Hỏa", styles:["truyen-thong","manh-me"], means:["thanh-cong"], uniq:50, harm:87 },
      { n:"Thành", m:"成 — thành đạt, nên việc", g:"nam", el:"Kim", styles:["truyen-thong"], means:["thanh-cong"], uniq:30, harm:88 },
      { n:"Kiệt", m:"傑 — tuấn kiệt, xuất chúng", g:"nam", el:"Mộc", styles:["manh-me","hien-dai"], means:["thanh-cong","suc-manh"], uniq:38, harm:92 },
      { n:"Đức", m:"德 — đức độ, phẩm hạnh", g:"nam", el:"Hỏa", styles:["truyen-thong"], means:["nhan-hau","gia-dinh"], uniq:25, harm:87 },
      { n:"Nhân", m:"仁 — lòng nhân ái", g:"tt", el:"Mộc", styles:["truyen-thong","thanh-lich"], means:["nhan-hau"], uniq:42, harm:90 },
      { n:"Tâm", m:"心 — trái tim, tấm lòng", g:"tt", el:"Hỏa", styles:["diu-dang","thanh-lich"], means:["nhan-hau","gia-dinh"], uniq:28, harm:93 },
      { n:"Hiền", m:"賢 — hiền lành, hiền tài", g:"tt", el:"Thủy", styles:["truyen-thong","diu-dang"], means:["nhan-hau"], uniq:44, harm:89 },
      { n:"Dũng", m:"勇 — dũng cảm, mạnh mẽ", g:"nam", el:"Thổ", styles:["manh-me","truyen-thong"], means:["suc-manh"], uniq:32, harm:88 },
      { n:"Cường", m:"強 — khỏe mạnh, vững cường", g:"nam", el:"Kim", styles:["manh-me"], means:["suc-manh"], uniq:36, harm:85 },
      { n:"Sơn", m:"山 — núi, vững chãi", g:"nam", el:"Thổ", styles:["manh-me","truyen-thong"], means:["suc-manh","binh-an"], uniq:40, harm:91 },
      { n:"Phong", m:"風 — gió, phong thái tự do", g:"nam", el:"Thủy", styles:["hien-dai","manh-me"], means:["tu-do"], uniq:34, harm:92 },
      { n:"Vũ", m:"羽 — cánh chim, bay cao", g:"tt", el:"Thổ", styles:["hien-dai","doc-la"], means:["tu-do"], uniq:48, harm:88 },
      { n:"Dương", m:"洋/陽 — biển lớn, ánh dương", g:"nam", el:"Thủy", styles:["hien-dai","manh-me"], means:["tu-do","suc-manh"], uniq:30, harm:90 },
      { n:"Phúc", m:"福 — phúc lành, may mắn", g:"tt", el:"Thủy", styles:["truyen-thong"], means:["tai-loc","gia-dinh"], uniq:22, harm:91 },
      { n:"Lộc", m:"祿 — lộc trời, tài lộc", g:"nam", el:"Mộc", styles:["truyen-thong"], means:["tai-loc"], uniq:33, harm:89 },
      { n:"Tài", m:"才/財 — tài năng, tài lộc", g:"nam", el:"Kim", styles:["truyen-thong","manh-me"], means:["tai-loc","thong-minh"], uniq:31, harm:86 },
      { n:"Thịnh", m:"盛 — hưng thịnh, phát đạt", g:"nam", el:"Kim", styles:["manh-me","truyen-thong"], means:["tai-loc","thanh-cong"], uniq:37, harm:88 },
      { n:"Nghệ", m:"藝 — nghệ thuật, tài hoa", g:"tt", el:"Mộc", styles:["doc-la","thanh-lich"], means:["sang-tao"], uniq:70, harm:86 },
      { n:"Đan", m:"丹 — son đỏ, tinh hoa sáng tạo", g:"nu", el:"Hỏa", styles:["doc-la","diu-dang"], means:["sang-tao"], uniq:72, harm:87 },
      { n:"Hoạ", m:"畫 — hội họa, vẽ nên ước mơ", g:"tt", el:"Thổ", styles:["doc-la"], means:["sang-tao"], uniq:85, harm:80 },
      { n:"Gia", m:"家 — gia đình, mái ấm", g:"tt", el:"Mộc", styles:["hien-dai","truyen-thong"], means:["gia-dinh","binh-an"], uniq:26, harm:93 },
      { n:"Hiếu", m:"孝 — hiếu thảo với cha mẹ", g:"tt", el:"Thủy", styles:["truyen-thong"], means:["gia-dinh","nhan-hau"], uniq:39, harm:87 },
      { n:"Chi", m:"枝/芝 — cành hoa, linh chi thanh nhã", g:"nu", el:"Mộc", styles:["diu-dang","thanh-lich"], means:["binh-an"], uniq:41, harm:90 },
      { n:"Lan", m:"蘭 — hoa lan thanh cao", g:"nu", el:"Mộc", styles:["truyen-thong","diu-dang","thanh-lich"], means:["binh-an","nhan-hau"], uniq:24, harm:92 },
      { n:"Mai", m:"梅 — hoa mai, khởi đầu tươi mới", g:"nu", el:"Mộc", styles:["truyen-thong","diu-dang"], means:["tai-loc","binh-an"], uniq:29, harm:91 },
      { n:"Châu", m:"珠 — ngọc châu quý giá", g:"nu", el:"Kim", styles:["thanh-lich","truyen-thong"], means:["tai-loc"], uniq:35, harm:90 },
      { n:"Ngọc", m:"玉 — viên ngọc quý", g:"nu", el:"Kim", styles:["truyen-thong","thanh-lich"], means:["tai-loc","binh-an"], uniq:18, harm:94 },
      { n:"Trang", m:"莊/妝 — đoan trang, trang nhã", g:"nu", el:"Kim", styles:["thanh-lich","truyen-thong"], means:["binh-an"], uniq:43, harm:89 },
      { n:"Thảo", m:"草/討 — cỏ thơm, thảo hiền", g:"nu", el:"Mộc", styles:["diu-dang","truyen-thong"], means:["nhan-hau","gia-dinh"], uniq:27, harm:90 },
      { n:"Hân", m:"欣 — hân hoan, vui mừng", g:"nu", el:"Kim", styles:["hien-dai","diu-dang"], means:["binh-an","gia-dinh"], uniq:46, harm:91 },
      { n:"Anh", m:"英 — tinh anh, anh tú", g:"tt", el:"Mộc", styles:["hien-dai","thanh-lich"], means:["thong-minh","thanh-cong"], uniq:16, harm:93 },
      { n:"Linh", m:"靈 — linh hoạt, tinh anh", g:"nu", el:"Hỏa", styles:["hien-dai","diu-dang"], means:["thong-minh","sang-tao"], uniq:21, harm:92 },
      { n:"Khánh", m:"慶 — mừng vui, khánh hỷ", g:"tt", el:"Mộc", styles:["truyen-thong","hien-dai"], means:["tai-loc","binh-an"], uniq:25, harm:91 },
      { n:"Quân", m:"君 — người quân tử", g:"nam", el:"Mộc", styles:["manh-me","thanh-lich"], means:["nhan-hau","thanh-cong"], uniq:47, harm:90 },
      { n:"Long", m:"龍 — rồng, khí phách lớn", g:"nam", el:"Hỏa", styles:["manh-me","truyen-thong"], means:["suc-manh","thanh-cong"], uniq:28, harm:89 },
      { n:"Hoàng", m:"黃/皇 — rực rỡ, vương giả", g:"nam", el:"Thổ", styles:["manh-me","thanh-lich"], means:["thanh-cong","tai-loc"], uniq:30, harm:90 },
      { n:"Nguyên", m:"原/元 — khởi nguyên, vẹn nguyên", g:"tt", el:"Mộc", styles:["hien-dai","thanh-lich"], means:["tu-do","sang-tao"], uniq:52, harm:89 },
      { n:"Thiên", m:"天 — bầu trời rộng lớn", g:"tt", el:"Hỏa", styles:["hien-dai","doc-la"], means:["tu-do"], uniq:55, harm:88 },
      { n:"Uyên", m:"淵/鴛 — sâu sắc, uyên bác", g:"nu", el:"Thổ", styles:["thanh-lich","doc-la"], means:["thong-minh"], uniq:58, harm:87 },
      { n:"Diệu", m:"妙 — diệu kỳ, tinh tế", g:"nu", el:"Kim", styles:["diu-dang","doc-la"], means:["sang-tao"], uniq:50, harm:89 },
      { n:"Cát", m:"吉 — cát tường, tốt lành", g:"tt", el:"Kim", styles:["doc-la","truyen-thong"], means:["tai-loc","binh-an"], uniq:62, harm:86 },
      { n:"Tường", m:"祥 — điềm lành, cát tường", g:"tt", el:"Kim", styles:["doc-la","truyen-thong"], means:["tai-loc"], uniq:60, harm:85 }
    ];
    /* Additional names: plain Vietnamese associations, not asserted etymologies. */
    [
      ['Khang','Khỏe khoắn, vững vàng; lời chúc cuộc sống an ổn.','nam','binh-an','manh-me'],
      ['Huy','Ánh sáng rạng rỡ; gợi sự nhiệt thành và tinh thần tiến lên.','nam','thanh-cong','hien-dai'],
      ['Hưng','Sự phát triển, khởi sắc; mong con bền bỉ xây dựng điều tốt.','nam','thanh-cong','truyen-thong'],
      ['Hải','Biển rộng; gợi tầm nhìn khoáng đạt và khả năng đón nhận khác biệt.','tt','tu-do','manh-me'],
      ['Hà','Dòng sông; gợi sự mềm mại, liên tục và khả năng thích nghi.','tt','binh-an','diu-dang'],
      ['Giang','Sông nước rộng dài; hình ảnh của hành trình nhiều trải nghiệm.','tt','tu-do','thanh-lich'],
      ['Lâm','Rừng cây; gợi sự bền bỉ và cảm giác được chở che.','tt','binh-an','thanh-lich'],
      ['Tùng','Cây tùng; lời nhắc về sự kiên định trước khó khăn.','nam','suc-manh','truyen-thong'],
      ['Bách','Cây bách; gợi sức sống bền lâu và dáng vẻ vững chãi.','nam','suc-manh','manh-me'],
      ['Trúc','Cây trúc; gợi nét thanh nhã, linh hoạt mà không dễ gãy đổ.','nu','binh-an','thanh-lich'],
      ['Liên','Hoa sen; liên tưởng đến sự trong trẻo và lòng tử tế.','nu','nhan-hau','truyen-thong'],
      ['Sen','Tên hoa gần gũi tiếng Việt; giản dị, mềm mại và dễ gọi.','nu','binh-an','diu-dang'],
      ['Cúc','Hoa cúc; gợi vẻ đẹp giản dị, ấm áp và bền bỉ.','nu','binh-an','truyen-thong'],
      ['Đào','Hoa đào; gợi sắc xuân, niềm vui và những khởi đầu.','nu','gia-dinh','truyen-thong'],
      ['Quỳnh','Hoa quỳnh; vẻ đẹp kín đáo, tinh tế, không cần phô trương.','nu','sang-tao','thanh-lich'],
      ['Vy','Âm tên ngắn và sáng; thường gợi vẻ nhỏ nhắn, duyên dáng.','nu','binh-an','hien-dai'],
      ['Nhi','Gợi nét trẻ trung, hồn nhiên và tình thương dành cho con.','nu','gia-dinh','diu-dang'],
      ['My','Gợi vẻ đẹp hài hòa; mong con tự tin với nét riêng của mình.','nu','sang-tao','hien-dai'],
      ['Nhã','Thanh nhã trong cách sống, nhẹ nhàng mà vẫn có chính kiến.','nu','nhan-hau','thanh-lich'],
      ['Nghi','Gợi sự chỉn chu và phong thái đoan nhã.','nu','nhan-hau','thanh-lich'],
      ['Hạnh','Gợi phẩm hạnh và niềm hạnh phúc trong đời sống gia đình.','nu','gia-dinh','truyen-thong'],
      ['Dung','Gợi sự bao dung, biết chấp nhận và tôn trọng khác biệt.','nu','nhan-hau','diu-dang'],
      ['Diệp','Chiếc lá; hình ảnh của sự tươi mới và lớn lên từng ngày.','nu','sang-tao','thanh-lich'],
      ['Ánh','Một tia sáng; gợi niềm hy vọng và cách nhìn tích cực.','nu','thong-minh','hien-dai'],
      ['Ngân','Âm vang trong trẻo; cũng gợi sắc bạc thanh nhã.','nu','sang-tao','thanh-lich'],
      ['Thư','Gợi trang sách và phong thái thư thái; mong con ham học mà an nhiên.','nu','thong-minh','thanh-lich'],
      ['Khuê','Gợi nét thanh tú và nếp sống coi trọng tri thức.','nu','thong-minh','thanh-lich'],
      ['Thy','Âm tên mềm mại, liên tưởng chất thơ và trí tưởng tượng.','nu','sang-tao','hien-dai'],
      ['Thắng','Vượt qua thử thách; nhấn mạnh nỗ lực hơn là phải hơn người.','nam','thanh-cong','manh-me'],
      ['Tiến','Tiến bộ từng ngày; mong con kiên trì học hỏi.','nam','thanh-cong','truyen-thong'],
      ['Tín','Giữ lời và đáng tin; lời nhắc về sự chân thành.','nam','nhan-hau','truyen-thong'],
      ['Nghĩa','Sống có tình nghĩa, biết quan tâm người bên cạnh.','nam','nhan-hau','truyen-thong'],
      ['Trung','Sự trung thực, trước sau nhất quán với điều mình tin là đúng.','nam','nhan-hau','truyen-thong'],
      ['Chính','Ngay thẳng, biết cân nhắc và chịu trách nhiệm về lựa chọn.','nam','nhan-hau','manh-me'],
      ['Quang','Ánh sáng; gợi sự rõ ràng, cởi mở và tinh thần học hỏi.','nam','thong-minh','truyen-thong'],
      ['Nhật','Mặt trời, ngày mới; hình ảnh của sức sống và khởi đầu.','tt','tu-do','hien-dai'],
      ['Khải','Mở ra; gợi tâm thế sẵn sàng đón nhận cơ hội mới.','nam','thanh-cong','hien-dai'],
      ['Duy','Gợi tư duy và khả năng suy xét; nên đọc ý nghĩa cùng cả tên.','nam','thong-minh','hien-dai'],
      ['Triết','Suy nghĩ sâu sắc; mong con biết hỏi và hiểu điều cốt lõi.','nam','thong-minh','thanh-lich'],
      ['Việt','Vươn lên; cũng gợi sự gắn bó với tiếng Việt và cội nguồn.','nam','gia-dinh','manh-me']
    ].forEach(function(r){BABY_MAIN.push({n:r[0],m:r[1],g:r[2],el:'Chưa quy ước',styles:[r[4]],means:[r[3]],uniq:35,harm:88,editorial:true});});
    var babyVisibleLimit=24;
    var STYLE_LABEL = { "truyen-thong":"Truyền thống", "hien-dai":"Hiện đại", "thanh-lich":"Thanh lịch", "manh-me":"Mạnh mẽ", "diu-dang":"Dịu dàng", "doc-la":"Hiếm / độc lạ" };
    var MEAN_LABEL = { "binh-an":"Bình an", "thong-minh":"Thông minh", "thanh-cong":"Thành công", "nhan-hau":"Nhân hậu", "suc-manh":"Sức mạnh", "tu-do":"Tự do", "tai-loc":"Tài lộc", "sang-tao":"Sáng tạo", "gia-dinh":"Gia đình" };
    var babyFavs = mv3Load(MV3_KEYS.favs, []);
    var babyCompare = [];
    function uniqLabel(u){ return u >= 60 ? "Rất hiếm gặp" : u >= 40 ? "Ít phổ biến" : u >= 25 ? "Vừa phải" : "Phổ biến, dễ dùng"; }
    function isFav(full){ return babyFavs.some(function(f){ return f.full === full; }); }
    function renderFavs(){
      var box = $("favNamesList"); if (!box) return;
      if (!babyFavs.length) { box.innerHTML = '<p style="color:var(--ink-mute);font-size:.92rem">Chưa có tên nào được lưu. Bấm “Lưu yêu thích” ở thẻ tên để giữ lại tại đây và trong Hồ Sơ Của Tôi.</p>'; return; }
      box.innerHTML = '<div class="name-grid" style="margin-top:6px">' + babyFavs.map(function(f){
        return '<div class="name-card"><div class="full-name" style="font-size:1.25rem">' + esc(f.full) + '</div><p class="meaning">' + esc(f.meaning) + '</p>' +
          '<div class="card-actions"><button type="button" class="icon-btn" data-unfav="' + esc(f.full) + '">✕ Bỏ lưu</button></div></div>';
      }).join("") + '</div>';
      box.querySelectorAll("[data-unfav]").forEach(function(b){
        b.addEventListener("click", function(){
          babyFavs = babyFavs.filter(function(f){ return f.full !== b.getAttribute("data-unfav"); });
          mv3Save(MV3_KEYS.favs, babyFavs); renderFavs(); renderProfile(); syncFavButtons();
        });
      });
    }
    function syncFavButtons(){
      document.querySelectorAll("[data-fav]").forEach(function(b){ b.classList.toggle("on", isFav(b.getAttribute("data-fav"))); b.textContent = isFav(b.getAttribute("data-fav")) ? "♥ Đã lưu" : "♡ Lưu yêu thích"; });
    }
    function renderCompare(){
      var tray = $("compareTray"); if (!tray) return;
      if (!babyCompare.length) { tray.classList.remove("show"); tray.innerHTML = ""; return; }
      tray.classList.add("show");
      function row(label, fn){ return '<tr><td style="color:var(--ink-mute)">' + label + '</td>' + babyCompare.map(function(c){ return '<td>' + fn(c) + '</td>'; }).join("") + '</tr>'; }
      tray.innerHTML = '<div class="block" style="margin-top:0"><h3>⚖ So sánh tên (' + babyCompare.length + '/3)</h3></div>' +
        '<div style="overflow-x:auto"><table class="compare-table"><tr><th></th>' + babyCompare.map(function(c){ return '<th>' + esc(c.full) + '</th>'; }).join("") + '</tr>' +
        row("Ý nghĩa", function(c){ return esc(c.meaning); }) +
        row("Âm điệu của tên", function(c){ return qualLabel(c.baseHarm != null ? c.baseHarm : c.harmony); }) +
        row("Hài hòa khi đọc cùng họ", function(c){ return qualLabel(c.harmony); }) +
        row("Dễ dùng", function(c){ return qualLabel(c.ease); }) +
        row("Mức độc lạ", function(c){ return esc(c.uniqText); }) +
        row("Phong cách", function(c){ return c.styles.map(function(s){ return STYLE_LABEL[s] || s; }).join(", "); }) +
        '</table></div>' +
        '<div class="card-actions"><button type="button" class="icon-btn" id="clearCompare">✕ Xóa so sánh</button></div>' +
        '<p style="font-size:.84rem;color:var(--ink-mute)">Điểm số là thang tham khảo của trang để gia đình cân nhắc, không phải thước đo vận mệnh của bé.</p>';
      var cc = $("clearCompare");
      if (cc) cc.addEventListener("click", function(){ babyCompare = []; renderCompare(); syncCompareButtons(); });
    }
    function syncCompareButtons(){
      document.querySelectorAll("[data-cmp]").forEach(function(b){
        var on = babyCompare.some(function(c){ return c.full === b.getAttribute("data-cmp"); });
        b.classList.toggle("on", on); b.textContent = on ? "✓ Đang so sánh" : "⚖ So sánh";
      });
    }
    var babySurnameInp = $("bSurname");
    if (babySurnameInp) babySurnameInp.addEventListener("input", function(){
      var e = $("bSurnameErr");
      if (e) e.textContent = babySurnameInp.value.trim() ? "" : "Hãy nhập họ của bé để tạo tên đầy đủ.";
    });
    var babyForm = $("babyForm");
    if(babyForm)babyForm.addEventListener('input',function(){babyVisibleLimit=24;});
    if (babyForm) babyForm.addEventListener("submit", function(ev){
      ev.preventDefault();
      var err = $("babyErr"); err.textContent = "";
      var surname = $("bSurname").value.trim();
      if (!surname) { $("bSurnameErr").textContent = "Hãy nhập họ của bé để tạo tên đầy đủ."; err.textContent = "Thiếu họ của bé — bạn nhập họ rồi bấm gợi ý lại nhé."; $("bSurname").focus(); return; }
      $("bSurnameErr").textContent = "";
      var middleWanted = $("bMiddle").value.trim();
      var gender = document.querySelector('input[name="bGender"]:checked').value;
      var parts = parseInt(document.querySelector('input[name="bParts"]:checked').value, 10);
      var stylesSel = Array.prototype.map.call(document.querySelectorAll("#bStyles input:checked"), function(i){ return i.value; });
      var meansSel = Array.prototype.map.call(document.querySelectorAll("#bMeanings input:checked"), function(i){ return i.value; });
      var include = $("bInclude").value.split(",").map(function(s){ return s.trim().toLowerCase(); }).filter(Boolean);
      var exclude = $("bExclude").value.split(",").map(function(s){ return s.trim().toLowerCase(); }).filter(Boolean);
      [$("bFather").value, $("bMother").value].forEach(function(v){
        var last = v.trim().split(/\s+/).pop();
        if (last) exclude.push(last.toLowerCase());
      });
      var dobVal = $("bDob").value, tradTxt = "";
      if (dobVal) {
        var pp = dobVal.split("-"), prof = profileOf(dobVal);
        tradTxt = "Tuổi " + prof.zd.animal + " (" + prof.can + " " + prof.chi + ") · Nạp âm " + prof.napAm.n + " — mệnh " + prof.napAm.e + " (thông tin văn hóa tham khảo)";
      }
      var pool = BABY_MAIN.filter(function(mn){
        if (gender === "nam" && mn.g === "nu") return false;
        if (gender === "nu" && mn.g === "nam") return false;
        if (meansSel.length && !meansSel.some(function(ms){return mn.means.indexOf(ms)>=0;})) return false;
        if (stylesSel.length && !stylesSel.some(function(ss){return mn.styles.indexOf(ss)>=0;})) return false;
        if (exclude.indexOf(mn.n.toLowerCase()) >= 0) return false;
        if (include.length && include.indexOf(mn.n.toLowerCase()) < 0) return false;
        return true;
      });
      function candidate(mn,mid){
        var full=surname+' '+mid+' '+mn.n;
        var harmAdj=Math.max(60,Math.min(99,mn.harm+((hashStr(full)%11)-5)-(mid.split(' ')[0].toLowerCase()===mn.n.toLowerCase()?12:0)));
        var ease=Math.max(62,Math.min(99,104-full.length*1.6-(parts===4?4:0)));
        return {full:full,main:mn.n,mid:mid,meaning:mn.m,el:mn.el,styles:mn.styles,means:mn.means,harmony:Math.round(harmAdj),baseHarm:mn.harm,ease:Math.round(ease),uniq:mn.uniq,uniqText:mn.editorial?'Gợi ý biên soạn':uniqLabel(mn.uniq),score:mn.harm,surname:surname};
      }
      var scored = pool.map(function(mn, idx){
        var score = mn.harm;
        meansSel.forEach(function(ms){ if (mn.means.indexOf(ms) >= 0) score += 14; });
        stylesSel.forEach(function(ss){ if (mn.styles.indexOf(ss) >= 0) score += 10; });
        if (!meansSel.length && !stylesSel.length) score += (hashStr(surname + mn.n) % 9);
        var middles = [];
        if (middleWanted) middles = [middleWanted];
        else {
          var start = hashStr(surname + "|" + mn.n + "|" + gender) % BABY_MIDDLES.length;
          middles = [BABY_MIDDLES[start], BABY_MIDDLES[(start + 7) % BABY_MIDDLES.length]];
        }
        var mid = middles[0];
        if(!middleWanted&&mid.toLowerCase()===mn.n.toLowerCase())mid=BABY_MIDDLES[(start+1)%BABY_MIDDLES.length];
        if (parts === 4) mid = mid + " " + BABY_MIDDLES[(hashStr(mn.n + surname) % BABY_MIDDLES.length)];
        return candidate(mn,mid);
      });
      if(window.TM_BABY_MEANINGS&&window.TM_BABY_MEANINGS.authoredCandidates){
        window.TM_BABY_MEANINGS.authoredCandidates(BABY_MAIN,{parts:parts,gender:gender,middle:middleWanted,include:include,exclude:exclude,means:meansSel,styles:stylesSel}).forEach(function(n){var c=candidate(n.main,n.mid);if(!scored.some(function(old){return old.full===c.full;}))scored.push(c);});
      }
      scored.sort(function(a,b){return a.main.localeCompare(b.main,'vi')||a.mid.localeCompare(b.mid,'vi')||a.full.localeCompare(b.full,'vi');});
      var picks = scored.slice(0, babyVisibleLimit);
      var loading = $("babyLoading"), msgs = ["Đang tìm những cái tên mang ý nghĩa đẹp...", "Tiểu Tiên Nữ đang lật sổ tên đẹp…", "Đang lắng nghe âm điệu của từng cái tên…"];
      $("babyLoadingMsg").textContent = msgs[Math.floor(Math.random() * msgs.length)];
      loading.hidden = false;
      var res = $("babyResult"); res.classList.remove("show"); res.innerHTML = "";
      setTimeout(function(){
        loading.hidden = true;
        if (!picks.length) {
          err.textContent = "Không còn tên nào khớp điều kiện (có thể do danh sách loại trừ / chữ muốn có quá chặt). Bạn nới lỏng điều kiện rồi thử lại nhé.";
          return;
        }
        var html = '<div class="result-card"><div class="result-name">Gợi Ý Tên Cho Bé</div>' +
          '<div class="result-sub">' + picks.length + ' / '+scored.length+' gợi ý cho họ ' + esc(surname) + (tradTxt ? ' · ' + esc(tradTxt) : '') + '</div>' +
          '<p class="baby-alpha-note">A–Z theo tên chính, sau đó đến tên đệm · <a href="/y-nghia-ten/">Sổ ý nghĩa tên cho bé →</a></p>' +
          '<div class="name-grid" style="margin-top:6px">' + picks.map(function(c){
            return '<div class="name-card"><div class="full-name">' + esc(c.full) + '</div>' +
              (window.TM_BABY_MEANINGS ? window.TM_BABY_MEANINGS.render(c,BABY_MAIN) : '<p class="meaning">“' + esc(c.main) + '”: ' + esc(c.meaning) + '</p>') +
              '<p class="comp"><b>' + esc(c.surname) + '</b> (họ) · <b>' + esc(c.mid) + '</b> (tên đệm) · <b>' + esc(c.main) + '</b> (tên chính)</p>' +
              '<div class="mini-scores">' + scoreRow("Hài hòa âm điệu", c.harmony) + scoreRow("Dễ gọi · dễ nhớ", c.ease) + '</div>' +
              '<div class="tag-row">' + c.styles.map(function(s){ return '<span class="tag">' + (STYLE_LABEL[s] || s) + '</span>'; }).join("") +
              '<span class="tag uniq">' + esc(c.uniqText) + '</span>' +
              (tradTxt&&c.el!=='Chưa quy ước' ? '<span class="tag">Ngũ hành tên chính: ' + esc(c.el) + ' · tham khảo</span>' : '') + '</div>' +
              '<div class="card-actions">' +
              '<button type="button" class="icon-btn" data-fav="' + esc(c.full) + '">♡ Lưu yêu thích</button>' +
              '<button type="button" class="icon-btn" data-cmp="' + esc(c.full) + '">⚖ So sánh</button>' +
              '</div></div>';
          }).join("") + '</div>' +
          (picks.length<scored.length?'<div class="center" style="margin-top:22px"><button type="button" class="btn ghost" id="babyShowMore">Xem thêm 24 gợi ý</button></div>':'')+
          '<p style="text-align:center;color:var(--ink-mute);font-size:.84rem;margin-top:18px">Điểm âm điệu / dễ dùng và mức độc lạ là thang tham khảo của trang dựa trên độ dài, vần điệu khi đọc cùng họ và độ phổ biến ước tính — không phải cam kết về vận mệnh.</p></div>';
        res.innerHTML = html;
        res.classList.add("show");
        window.__babyPicks = picks;
        var moreNames=$('babyShowMore');if(moreNames)moreNames.addEventListener('click',function(){babyVisibleLimit+=24;babyForm.requestSubmit();});
        res.querySelectorAll("[data-fav]").forEach(function(b){
          b.addEventListener("click", function(){
            var full = b.getAttribute("data-fav");
            if (!mv3Saving()) { err.textContent = "Tính năng lưu đang tắt trong Hồ Sơ Của Tôi — bật lại để lưu tên yêu thích."; return; }
            var pick = picks.filter(function(p){ return p.full === full; })[0];
            if (isFav(full)) babyFavs = babyFavs.filter(function(f){ return f.full !== full; });
            else if (pick) babyFavs.push({ full: full, meaning: pick.meaning });
            mv3Save(MV3_KEYS.favs, babyFavs); renderFavs(); renderProfile(); syncFavButtons();
          });
        });
        res.querySelectorAll("[data-cmp]").forEach(function(b){
          b.addEventListener("click", function(){
            var full = b.getAttribute("data-cmp");
            var has = babyCompare.some(function(c){ return c.full === full; });
            if (has) babyCompare = babyCompare.filter(function(c){ return c.full !== full; });
            else {
              if (babyCompare.length >= 3) { err.textContent = "Mỗi lần chỉ so sánh tối đa 3 tên — bỏ bớt một tên trong bảng so sánh trước nhé."; return; }
              var pick = picks.filter(function(p){ return p.full === full; })[0];
              if (pick) babyCompare.push(pick);
            }
            renderCompare(); syncCompareButtons();
            var tray = $("compareTray"); if (tray && babyCompare.length) tray.scrollIntoView({ behavior:"smooth", block:"nearest" });
          });
        });
        syncFavButtons(); syncCompareButtons();
        res.scrollIntoView({ behavior:"smooth", block:"start" });
      }, 650);
    });

    /* ================= HỒ SƠ CỦA TÔI ================= */
    function renderProfile(){
      var grid = $("profileGrid"); if (!grid) return;
      var prof = mv3Load(MV3_KEYS.profile, null);
      var compatHist = mv3Load(MV3_KEYS.compat, []);
      var journalSaved = mv3Load(MV3_KEYS.journal, []);
      var saving = mv3Saving();
      var st = $("saveStateText"), tg = $("toggleSaving");
      if (st) st.textContent = saving ? "Đang bật — các mục bạn bấm “Lưu” sẽ được giữ lại cho lần mở sau." : "Đang tắt — trang không ghi thêm dữ liệu nào; các mục đã lưu trước đó vẫn ở đây cho đến khi bạn xóa.";
      if (tg) tg.textContent = saving ? "Tắt lưu trữ" : "Bật lưu trữ";
      function box(title, body){ return '<div class="info-box"><h4>' + title + '</h4>' + body + '</div>'; }
      var profBody = prof
        ? '<ul><li><b>' + esc(prof.name || "Lá số của bạn") + '</b></li><li>Ngày sinh: ' + esc(prof.dobText || "") + '</li><li>Con giáp: ' + esc(prof.zodiac || "") + '</li><li>Cung hoàng đạo: ' + esc(prof.astro || "") + '</li><li>Lưu lúc: ' + esc(prof.when || "") + '</li></ul>'
        : '<p style="color:var(--ink-mute);font-size:.92rem;margin:0">Chưa lưu lá số nào. Lập một lá số rồi bấm “Lưu vào Hồ sơ của tôi” trong kết quả.</p>';
      var favBody = babyFavs.length
        ? '<ul>' + babyFavs.slice(0, 8).map(function(f){ return '<li>' + esc(f.full) + '</li>'; }).join("") + '</ul>' + (babyFavs.length > 8 ? '<p style="color:var(--ink-mute);font-size:.85rem">… và ' + (babyFavs.length - 8) + ' tên nữa ở mục Đặt Tên Cho Bé.</p>' : "")
        : '<p style="color:var(--ink-mute);font-size:.92rem;margin:0">Chưa có tên bé yêu thích nào được lưu.</p>';
      var compBody = compatHist.length
        ? '<ul>' + compatHist.slice(0, 5).map(function(c){ return '<li>' + esc(c.pair) + ' — ' + esc(c.total) + (/^\d+$/.test(String(c.total)) ? '%' : '') + ' (' + esc(c.when) + ')</li>'; }).join("") + '</ul>'
        : '<p style="color:var(--ink-mute);font-size:.92rem;margin:0">Chưa lưu kết quả tương hợp nào. Xem tương hợp rồi bấm “Lưu kết quả này”.</p>';
      var jourBody = (journalSaved.length || tarotJournal.length)
        ? '<ul>' + (tarotJournal.length ? tarotJournal : journalSaved).slice(0, 5).map(function(j){ return '<li>' + esc(j.time) + ' · ' + esc(j.type) + '</li>'; }).join("") + '</ul><p style="color:var(--ink-mute);font-size:.85rem">' + (mv3Saving() ? "Nhật ký được lưu trên thiết bị này khi tính năng lưu đang bật." : "Đã tắt lưu trữ: lần rút mới chỉ giữ trong phiên; dữ liệu cũ vẫn còn cho đến khi bạn xóa.") + '</p>'
        : '<p style="color:var(--ink-mute);font-size:.92rem;margin:0">Chưa có lần rút Tarot nào được ghi lại.</p>';
      grid.innerHTML = box("☾ Lá số & lần xem gần nhất", profBody) + box("👶 Tên bé yêu thích", favBody) + box("💞 Lịch sử tương hợp", compBody) + box("🃏 Nhật ký Tarot", jourBody);
    }
    var toggleBtn = $("toggleSaving");
    if (toggleBtn) toggleBtn.addEventListener("click", function(){
      var s = mv3Settings(); s.saving = !s.saving; mv3Save(MV3_KEYS.settings, s); renderProfile();
      var msg = $("profileMsg"); if (msg) msg.textContent = s.saving ? "Đã bật lưu trữ trên thiết bị này." : "Đã tắt lưu trữ — trang sẽ không ghi thêm dữ liệu.";
    });
    var clearBtn = $("clearProfile");
    if (clearBtn) clearBtn.addEventListener("click", function(){
      [MV3_KEYS.favs, MV3_KEYS.profile, MV3_KEYS.compat, MV3_KEYS.journal, "tm_tarot_journal_v1",DREAM_STORE,"tm_folk_journal_v1"].forEach(function(k){ try { localStorage.removeItem(k); } catch(e){} });
      tarotJournal = []; renderJournal(); babyFavs = []; renderFavs(); renderProfile(); renderDreamSaved(); window.dispatchEvent(new Event("tm-folk-storage-changed"));
      var msg = $("profileMsg"); if (msg) msg.textContent = "Đã xóa toàn bộ dữ liệu đã lưu trên thiết bị này.";
    });
    /* Nút lưu được chèn vào kết quả lá số / tương hợp sau khi các handler gốc chạy xong */
    document.addEventListener("submit", function(){
      setTimeout(function(){
        var ores = $("oracleResult");
        if (ores && ores.classList.contains("show") && !ores.querySelector("[data-save-profile]")) {
          var row = document.createElement("div"); row.className = "export-row";
          row.innerHTML = '<button type="button" class="btn ghost" data-save-profile="1">♡ Lưu vào Hồ sơ của tôi</button>';
          var card = ores.querySelector(".result-card"); if (card) card.appendChild(row);
          row.querySelector("button").addEventListener("click", function(){
            if (!mv3Saving()) { window.scrollTo({ top: 0 }); goToTab("ho-so"); return; }
            var dv = $("fDate").value, p = dv ? dv.split("-") : [];
            var lun = p.length === 3 ? solar2lunar(parseInt(p[2], 10), parseInt(p[1], 10), parseInt(p[0], 10)) : null;
            var off2 = lun ? ((lun.year - 1924) % 60 + 60) % 60 : 0;
            var zd2 = null; ZODIAC.forEach(function(z){ if (lun && z.canChi === CHI[off2 % 12]) zd2 = z; });
            var as2 = p.length === 3 ? astroFromDate(parseInt(p[1], 10), parseInt(p[2], 10)) : null;
            mv3Save(MV3_KEYS.profile, {
              name: $("fName").value.trim(), dobText: p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : "",
              zodiac: zd2 ? zd2.name + " (" + zd2.animal + ")" : "", astro: as2 ? as2.name : "",
              when: new Date().toLocaleString("vi-VN")
            });
            this.textContent = "✓ Đã lưu vào hồ sơ"; renderProfile();
          });
        }
        var cres = $("compatResult");
        if (cres && cres.classList.contains("show") && !cres.querySelector("[data-save-compat]")) {
          var row2 = document.createElement("div"); row2.className = "export-row";
          row2.innerHTML = '<button type="button" class="btn ghost" data-save-compat="1">♡ Lưu kết quả tương hợp này</button>';
          var card2 = cres.querySelector(".result-card"); if (card2) card2.appendChild(row2);
          row2.querySelector("button").addEventListener("click", function(){
            if (!mv3Saving()) { goToTab("ho-so"); return; }
            var pctEl = cres.querySelector(".compat-ring .pct b");
            var hist = mv3Load(MV3_KEYS.compat, []);
            hist.unshift({ pair: ($("cName1").value.trim() || "Người thứ nhất") + " × " + ($("cName2").value.trim() || "Người thứ hai"),
              total: pctEl ? pctEl.textContent.replace("%", "") : "?", when: new Date().toLocaleDateString("vi-VN") });
            mv3Save(MV3_KEYS.compat, hist.slice(0, 10));
            this.textContent = "✓ Đã lưu vào hồ sơ"; renderProfile();
          });
        }
        /* Nhật ký Tarot: lưu bền chỉ khi tính năng lưu đang bật */
        if (mv3Saving() && typeof tarotJournal !== "undefined" && tarotJournal.length) {
          mv3Save(MV3_KEYS.journal, tarotJournal.slice(0, 20).map(function(j){ return { time: j.time, type: j.type }; }));
        }
      }, 60);
    }, true);
    renderFavs();
    renderProfile();

    /* ---------- Chia sẻ kết quả: thêm Lưu cục bộ + chia sẻ hệ thống vào khung xuất ảnh ---------- */
    (function(){
      var actions = document.querySelector(".export-modal-actions");
      if (!actions) return;
      var shareBtn = document.createElement("button");
      shareBtn.type = "button"; shareBtn.className = "btn ghost"; shareBtn.textContent = "↗ Chia sẻ…";
      shareBtn.addEventListener("click", function(){
        var st = $("exportStatus");
        if (navigator.share) {
          navigator.share({ title: "Thiên Mệnh", text: "Kết quả huyền học tham khảo của mình — xem thử nhé ✦" }).catch(function(){});
        } else if (st) {
          st.textContent = "Trình duyệt này không có nút chia sẻ hệ thống — bạn tải ảnh PNG về rồi chia sẻ ảnh lên Facebook / Zalo như thường lệ nhé.";
        }
      });
      actions.appendChild(shareBtn);
      var note = document.createElement("p");
      note.className = "export-hint";
      note.textContent = "Chia sẻ Facebook / Zalo: tải ảnh PNG về máy rồi đăng ảnh lên Facebook hoặc gửi qua Zalo — trang không tự đăng bài thay bạn.";
      actions.insertAdjacentElement("afterend", note);
    })();

    /* ================= TIỂU TIÊN NỮ ================= */
    var fairyFab = $("fairyFab"), fairyPanel = $("fairyPanel"), fairyLog = $("fairyLog");
    var fairyIdleTimer = null;
    function fairyState(s){ if (fairyFab) fairyFab.setAttribute("data-state", s); }
    /* Vệt bụi sao (C): khi mở panel và khi Tiên Nữ trả lời xong — tôn trọng Giảm chuyển động */
    function fairyBurst(n){
      if (!fairyFab || !fairyFab.animate) return;
      if (document.documentElement.classList.contains("rm")) return;
      var count = n || 6;
      for (var i = 0; i < count; i++){
        var s = document.createElement("span");
        s.className = "fab-star"; s.textContent = "✦"; s.setAttribute("aria-hidden", "true");
        fairyFab.appendChild(s);
        var ang = (Math.PI * 2 * i) / count + Math.random() * .5, dist = 36 + Math.random() * 30;
        var anim = s.animate([
          { transform: "translate(0,0) scale(.6)", opacity: 1 },
          { transform: "translate(" + (Math.cos(ang) * dist).toFixed(0) + "px," + (Math.sin(ang) * dist - 12).toFixed(0) + "px) scale(1.15)", opacity: 0 }
        ], { duration: 720 + Math.random() * 260, easing: "cubic-bezier(.2,.7,.3,1)" });
        if (anim) anim.onfinish = (function(el){ return function(){ el.remove(); }; })(s);
        else s.remove();
      }
    }
    function resetFairyIdle(){
      fairyState(fairyPanel && !fairyPanel.hidden ? "open" : "idle");
      if (fairyIdleTimer) clearTimeout(fairyIdleTimer);
      fairyIdleTimer = setTimeout(function(){ if (fairyPanel.hidden) fairyState("sleep"); }, 60000);
    }
    var CONTEXT_MSGS = {
      "tarot": "Bạn đang ở khu vực <b>Tarot</b> ✦ Bạn muốn ta hướng dẫn Rút 1 lá, 3 lá hay Celtic Cross?",
      "dat-ten": "Bạn đang ở khu vực <b>Đặt Tên Cho Bé</b> ✦ Bạn muốn tìm tên theo ý nghĩa, âm điệu hay phong cách?",
      "la-so": "Bạn đang ở khu vực <b>Lá Số</b> ✦ Nếu bạn không nhớ giờ sinh, ta có thể hướng dẫn cách tiếp tục — cứ để trống ô giờ sinh là được.",
      "tuong-hop": "Bạn đang ở khu vực <b>Tương Hợp</b> ✦ Ta có thể giải thích từng phần trong kết quả tương hợp: con giáp, ngũ hành và hoàng đạo.",
      "hom-nay": "Bạn đang xem <b>Tử Vi Hôm Nay</b> ✦ Vận trình đổi theo đúng ngày thật — chọn con giáp và cung của bạn để xem hôm nay, tuần này và tháng này.",
      "con-giap": "Bạn đang ở khu vực <b>12 Con Giáp</b> ✦ Gõ năm sinh vào ô tìm kiếm phía trên nếu bạn chưa chắc tuổi của mình.",
      "hoang-dao": "Bạn đang ở khu vực <b>12 Cung Hoàng Đạo</b> ✦ Mỗi cung có một thiên hộ mệnh theo họ nguyên tố Lửa · Nước · Đất · Khí.",
      "faq": "Bạn đang ở <b>FAQ</b> ✦ Cứ gõ từ khóa vào ô tìm trong mục FAQ, hoặc hỏi thẳng ta ở đây.",
      "ho-so": "Bạn đang ở <b>Hồ Sơ Của Tôi</b> ✦ Mọi thứ ở đây chỉ nằm trên thiết bị này — tắt lưu trữ hoặc xóa toàn bộ bất cứ lúc nào."
    };
    function updateFairyContext(){
      var el = $("fairyContext");
      if (el) el.innerHTML = "Xin chào ✦ Ta là <b>Tiểu Tiên Nữ</b>, tiên nữ dẫn đường của Thiên Mệnh. <b>Ta có thể giúp gì cho bạn?</b> " + (CONTEXT_MSGS[currentModule] || "Bạn muốn khám phá khu vực nào trước: Lá số, Tarot, Tương hợp hay Đặt tên cho bé?");
    }
    function fairySay(html, isUser){
      if (!fairyLog) return null;
      var d = document.createElement("div");
      d.className = "fairy-msg" + (isUser ? " user" : "");
      d.innerHTML = html;
      fairyLog.appendChild(d);
      var body = $("fairyBody"); if (body) body.scrollTop = body.scrollHeight;
      return d;
    }
    function fairyAnswer(text){
      fairyState("thinking");
      var think = fairySay('<span class="think-dots"><i></i><i></i><i></i></span> Tiểu Tiên Nữ đang ngẫm…');
      setTimeout(function(){
        if (think) think.remove();
        fairyState("talking");
        var q = text.toLowerCase(), reply = null, goTab = null;
        FAQ.forEach(function(c){ c.items.forEach(function(it){
          if (reply) return;
          var words = it.q.toLowerCase().replace(/[?？]/g, "").split(/\s+/).filter(function(w){ return w.length > 3; });
          var hit = words.filter(function(w){ return q.indexOf(w) >= 0; }).length;
          if (hit >= 2 || q.indexOf(it.q.toLowerCase().slice(0, 14)) >= 0) { reply = it; }
        }); });
        if (reply) {
          fairySay(esc(reply.a) + (reply.go ? ' <br><button type="button" class="btn ghost small" data-fairy-go="' + reply.go + '" style="margin-top:8px">→ ' + esc(reply.gl || "Đi tới công cụ") + '</button>' : ""));
        } else if (q.indexOf("tarot") >= 0 || q.indexOf("lá bài") >= 0 || q.indexOf("celtic") >= 0) {
          fairySay("Về Tarot ✦ <b>Rút 1 lá</b> cho thông điệp trọng tâm, <b>3 lá</b> xem dòng chảy Quá khứ – Hiện tại – Tương lai, còn <b>Celtic Cross 10 lá</b> để phân tích sâu. Lá ngược là năng lượng bị chậm / hướng vào trong, không hẳn là xấu. Bạn muốn ta mở khu Tarot không?" + ' <br><button type="button" class="btn ghost small" data-fairy-go="tarot" style="margin-top:8px">→ Mở Tarot</button>');
        } else if (q.indexOf("tên") >= 0 || q.indexOf("bé") >= 0 || q.indexOf("baby") >= 0) {
          fairySay("Đặt tên cho bé ✦ Bạn muốn tìm tên theo <b>ý nghĩa</b> (bình an, thông minh…), theo <b>âm điệu</b> hài hòa với họ, hay theo <b>phong cách</b> (truyền thống, hiện đại, độc lạ)? Cứ vào mục Đặt Tên Cho Bé, nhập họ của gia đình — ngày sinh là không bắt buộc." + ' <br><button type="button" class="btn ghost small" data-fairy-go="dat-ten" style="margin-top:8px">→ Gợi ý tên cho bé</button>');
          goTab = null;
        } else if (q.indexOf("giờ sinh") >= 0 || q.indexOf("lá số") >= 0 || q.indexOf("la so") >= 0) {
          fairySay("Khung lá số tham khảo dùng <b>ngày sinh dương lịch + giới tính</b>; giờ sinh giúp xác định vị trí cung. Không nhớ giờ sinh thì để trống — công cụ vẫn tra được âm lịch và Can Chi; Mệnh, Thân, Cục và vị trí 12 cung sẽ để chưa xác định, không tự gán giờ Tý. Phiên bản này chưa an đầy đủ chính tinh, phụ tinh và lưu hạn." + ' <br><button type="button" class="btn ghost small" data-fairy-go="la-so" style="margin-top:8px">→ Lập lá số</button>');
        } else if (q.indexOf("hợp") >= 0 || q.indexOf("yêu") >= 0) {
          fairySay("Tương hợp được đối chiếu qua <b>con giáp · ngũ hành nạp âm · nguyên tố hoàng đạo</b>, kèm điểm mạnh và điểm lệch cần chăm chút. Điểm số chỉ là tham khảo dân gian thôi nhé." + ' <br><button type="button" class="btn ghost small" data-fairy-go="tuong-hop" style="margin-top:8px">→ Xem tương hợp</button>');
        } else if (q.indexOf("xóa") >= 0 || q.indexOf("riêng tư") >= 0 || q.indexOf("lưu") >= 0) {
          fairySay("Thông tin sinh và hồ sơ được xử lý <b>trên thiết bị này</b>, chỉ lưu khi bạn chủ động bật lưu. Website còn có kết nối để tải trang, phông chữ và thống kê nếu bạn đồng ý. Vào Hồ Sơ Của Tôi để xem, tắt lưu trữ hoặc xóa toàn bộ." + ' <br><button type="button" class="btn ghost small" data-fairy-go="ho-so" style="margin-top:8px">→ Hồ sơ & quyền riêng tư</button>');
        } else if (q.indexOf("xin chào") >= 0 || q.indexOf("hello") >= 0 || q.indexOf("chào") >= 0) {
          fairySay("Chào bạn ✦ Ta có thể giúp gì cho bạn? Hôm nay bạn muốn lập lá số, xem vận hôm nay, rút Tarot, xem tương hợp hay tìm tên cho bé? Cứ chọn một nút phía trên, ta dẫn đường.");
        } else {
          fairySay("Ta là trợ lý dẫn đường nên mạnh nhất ở việc <b>chỉ đường và giải thích cách dùng</b> — ta không phải thầy bói toàn năng đâu nhé ✦ Bạn thử hỏi về: giờ sinh, lá Tarot ngược, Celtic Cross, cách so sánh tên bé, hoặc cách xóa dữ liệu. Hoặc chọn một thao tác nhanh phía trên.");
        }
        fairyLog.querySelectorAll("[data-fairy-go]").forEach(function(b){
          if (b.__bound) return; b.__bound = true;
          b.addEventListener("click", function(){ fairyNav(b.getAttribute("data-fairy-go")); closeFairy(); });
        });
        setTimeout(function(){ fairyBurst(4); fairyState("happy"); setTimeout(resetFairyIdle, 1600); }, 500);
      }, 650);
    }
    function openFairy(){
      fairyPanel.hidden = false;
      fairyPanel.classList.add("show");
      fairyState("wave");
      updateFairyContext();
      setTimeout(function(){ fairyState("open"); }, 950);
      var inp = $("fairyText"); if (inp) inp.focus();
    }
    function closeFairy(){
      fairyPanel.classList.remove("show");
      fairyPanel.hidden = true;
      resetFairyIdle();
      if (fairyFab) fairyFab.focus();
    }
    if (fairyFab) {
      fairyFab.addEventListener("click", function(){ if (fairyPanel.hidden) { fairyBurst(6); openFairy(); } else closeFairy(); });
      fairyFab.addEventListener("mouseenter", function(){ if (fairyPanel.hidden) fairyState("wave"); });
      fairyFab.addEventListener("mouseleave", resetFairyIdle);
    }
    var fairyClose = $("fairyClose");
    if (fairyClose) fairyClose.addEventListener("click", closeFairy);
    /* FAB không bao giờ che ô tìm kiếm: mỗi khi ô tìm kiếm toàn cục, khung
       kết quả tìm kiếm hoặc ô tìm trong FAQ trượt vào vùng FAB (khi cuộn
       trang / đổi kích thước / mở bàn phím), FAB tự nâng lên nằm ngay phía
       trên ô tìm kiếm; nếu màn hình quá thấp để nâng, FAB tạm thu mình lại
       (vẫn mở Tiên Nữ được bằng nút Tiên Nữ ở thanh điều hướng dưới). */
    var fabDodgeRaf = 0;
    function fairyDodge(){
      fabDodgeRaf = 0;
      if (!fairyFab) return;
      if (fairyPanel && !fairyPanel.hidden) { fairyPanel.style.bottom = ""; return; }
      fairyFab.style.transition = "none";
      if (fairyPanel) fairyPanel.style.transition = "none";
      fairyFab.style.bottom = "";
      if (fairyPanel) fairyPanel.style.bottom = "";
      var fabH = fairyFab.offsetHeight || 58;
      var fabR = fairyFab.getBoundingClientRect();
      var blockers = [];
      var gs = $("globalSearch"); if (gs) blockers.push(gs);
      var sr = $("searchResults"); if (sr && sr.classList.contains("show")) blockers.push(sr);
      var fq = $("faqSearch"); if (fq) blockers.push(fq);
      var liftTo = null;
      blockers.forEach(function(el){
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var overlapX = r.left < fabR.right + 6 && r.right > fabR.left - 6;
        var overlapY = r.top < fabR.bottom + 10 && r.bottom > fabR.top - 10;
        if (overlapX && overlapY){
          var need = window.innerHeight - r.top + 12;
          if (liftTo === null || need > liftTo) liftTo = need;
        }
      });
      var parked = false;
      if (liftTo !== null){
        if (liftTo + fabH + 8 > window.innerHeight) parked = true;
        else {
          fairyFab.style.bottom = liftTo + "px";
          if (fairyPanel) fairyPanel.style.bottom = (liftTo + fabH + 12) + "px";
        }
      }
      fairyFab.classList.toggle("parked", parked);
      void fairyFab.offsetHeight;
      fairyFab.style.transition = "";
      if (fairyPanel) fairyPanel.style.transition = "";
    }
    function scheduleFairyDodge(){
      if (fabDodgeRaf) return;
      if (window.requestAnimationFrame) fabDodgeRaf = requestAnimationFrame(fairyDodge);
      else fairyDodge();
    }
    window.addEventListener("scroll", scheduleFairyDodge, { passive: true });
    window.addEventListener("resize", scheduleFairyDodge);
    window.addEventListener("orientationchange", scheduleFairyDodge);
    ["globalSearch", "faqSearch"].forEach(function(id){
      var inp = $(id);
      if (!inp) return;
      inp.addEventListener("focus", scheduleFairyDodge);
      inp.addEventListener("input", function(){ scheduleFairyDodge(); setTimeout(scheduleFairyDodge, 80); });
    });
    scheduleFairyDodge();
    document.addEventListener("keydown", function(ev){ if (ev.key === "Escape" && fairyPanel && !fairyPanel.hidden) closeFairy(); });
    var mobileFairy = $("mobileFairy");
    if (mobileFairy) mobileFairy.addEventListener("click", openFairy);
    var fairyForm = $("fairyForm");
    if (fairyForm) fairyForm.addEventListener("submit", function(ev){
      ev.preventDefault();
      var inp = $("fairyText"), v = inp.value.trim();
      if (!v) return;
      fairySay(esc(v), true);
      inp.value = "";
      fairyAnswer(v);
    });
    var fairyQuick = $("fairyQuick");
    if (fairyQuick) fairyQuick.querySelectorAll("button").forEach(function(b){
      b.addEventListener("click", function(){
        if (b.getAttribute("data-act") === "tarot-guide") {
          fairySay("Hướng dẫn Tarot ✦ Tĩnh tâm nghĩ về điều băn khoăn, rồi chọn: <b>1 lá</b> (thông điệp trọng tâm), <b>3 lá</b> (Quá khứ – Hiện tại – Tương lai) hoặc <b>Celtic Cross</b> (phân tích sâu 10 vị trí). Lá có thể ra xuôi hoặc ngược — luận giải sẽ đổi theo chiều lá. Mọi lần rút đều ghi vào nhật ký trong trang Tarot." + ' <br><button type="button" class="btn ghost small" data-fairy-go="tarot" style="margin-top:8px">→ Mở Tarot</button>');
          fairyLog.querySelectorAll("[data-fairy-go]").forEach(function(x){
            if (x.__bound) return; x.__bound = true;
            x.addEventListener("click", function(){ fairyNav(x.getAttribute("data-fairy-go")); closeFairy(); });
          });
        } else {
          fairyNav(b.getAttribute("data-tab"));
          closeFairy();
        }
      });
    });
    /* Footer links tới FAQ / Hồ sơ */
    (function(){
      var foot = document.querySelector("footer.site");
      if (!foot) return;
      var div = document.createElement("div"); div.className = "foot-links";
      div.innerHTML = '<button type="button" data-foot-go="faq">❓ Câu hỏi thường gặp (FAQ)</button><button type="button" data-foot-go="ho-so">🔒 Hồ sơ & Quyền riêng tư</button><button type="button" data-foot-go="dat-ten">👶 Đặt tên cho bé</button>';
      foot.appendChild(div);
      div.querySelectorAll("[data-foot-go]").forEach(function(b){ b.addEventListener("click", function(){ goToTab(b.getAttribute("data-foot-go")); }); });
    })();
    updateFairyContext();
    resetFairyIdle();

    /* ================= MYSTIC UNIVERSE V4 ================= */
    /* ---------- Đăng ký module mới cho điều hướng / Tiên Nữ ---------- */
    MODULE_NAMES["gia-dinh"] = "Tương Hợp Gia Đình";
    MODULE_NAMES["ngay-tot"] = "Xem Ngày Tốt";
    MODULE_NAMES["ho-so-gia-dinh"] = "Hồ Sơ Gia Đình";
    CONTEXT_MSGS["gia-dinh"] = "Bạn đang ở khu vực <b>Tương Hợp Gia Đình</b> 👪 Bạn muốn xem tổng hòa cả gia đình hay chọn hai thành viên cụ thể để so sánh?";
    CONTEXT_MSGS["ngay-tot"] = "Bạn đang ở khu vực <b>Xem Ngày Tốt</b> 📅 Bạn muốn chọn ngày cho việc gì? Bạn có thể chọn trong danh sách hoặc nhập một việc riêng ở mục “Việc khác”.";
    CONTEXT_MSGS["ho-so-gia-dinh"] = "Bạn đang ở <b>Hồ Sơ Gia Đình</b> 👨‍👩‍👧 Lưu người thân một lần tại đây, mọi công cụ khác sẽ tự dùng lại — khỏi nhập đi nhập lại.";
    CONTEXT_MSGS["dat-ten"] = "Bạn đang ở khu vực <b>Đặt Tên Cho Bé</b> 👶 Form đã chia 3 bước: Thông tin cơ bản → Mong muốn → Xem lại. Bạn muốn ưu tiên ý nghĩa, âm điệu hay phong cách tên?";
    var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Vòng hoàng đạo lớn xoay rất chậm ở hero ---------- */
    (function buildWheel(){
      var w = $("zodiacWheel"); if (!w) return;
      var cx = 200, cy = 200, parts = "";
      parts += '<circle cx="200" cy="200" r="192" fill="none" stroke="#c9a65a" stroke-width="1"/><circle cx="200" cy="200" r="150" fill="none" stroke="#c9a65a" stroke-width="1"/><circle cx="200" cy="200" r="104" fill="none" stroke="#a78bfa" stroke-width=".7"/>';
      for (var i = 0; i < 12; i++) {
        var a = (i * 30 - 90) * Math.PI / 180;
        var x1 = cx + Math.cos(a) * 150, y1 = cy + Math.sin(a) * 150;
        var x2 = cx + Math.cos(a) * 192, y2 = cy + Math.sin(a) * 192;
        parts += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#c9a65a" stroke-width=".7"/>';
        var am = ((i * 30 + 15) - 90) * Math.PI / 180;
        var gx = cx + Math.cos(am) * 171, gy = cy + Math.sin(am) * 171;
        parts += '<text x="' + gx.toFixed(1) + '" y="' + (gy + 9).toFixed(1) + '" font-size="24" fill="#e2c681" text-anchor="middle">' + ASTRO[i].glyph + '</text>';
        var zx = cx + Math.cos(am) * 126, zy = cy + Math.sin(am) * 126;
        parts += '<text x="' + zx.toFixed(1) + '" y="' + (zy + 8).toFixed(1) + '" font-size="20" text-anchor="middle">' + ZODIAC[i].glyph + '</text>';
      }
      parts += '<text x="200" y="208" font-size="26" fill="#e2c681" text-anchor="middle">☾</text>';
      w.innerHTML = '<svg viewBox="0 0 400 400" aria-hidden="true">' + parts + '</svg>';
    })();

    /* ---------- Tiết lộ mục khi cuộn tới (fade + nhích lên, stagger 40ms) ---------- */
    (function initReveal(){
      var els = document.querySelectorAll(".sec-head, .panel, .disclaimer, .disc-card, .result-card");
      if (!("IntersectionObserver" in window) || REDUCED) { return; }
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if (en.isIntersecting) {
            var el = en.target;
            var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
            el.style.animationDelay = Math.min(sibs % 6, 5) * 40 + "ms";
            el.classList.add("in");
            io.unobserve(el);
          }
        });
      }, { threshold: 0.08 });
      els.forEach(function(el){ el.classList.add("reveal"); io.observe(el); });
    })();

    /* ---------- Parallax rất nhẹ cho tinh vân (tối đa 6px, tắt khi giảm chuyển động / ẩn tab) ---------- */
    (function initParallax(){
      if (REDUCED) return;
      var n1 = $("nebula1"), n2 = $("nebula2"); if (!n1 || !n2) return;
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
      function loop(){
        cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
        n1.style.transform = "translate(" + (cx * 6).toFixed(2) + "px," + (cy * 6).toFixed(2) + "px)";
        n2.style.transform = "translate(" + (cx * -4).toFixed(2) + "px," + (cy * -4).toFixed(2) + "px)";
        if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) raf = requestAnimationFrame(loop);
        else raf = null;
      }
      function kick(){ if (!raf && !document.hidden) raf = requestAnimationFrame(loop); }
      window.addEventListener("mousemove", function(ev){
        tx = (ev.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        ty = (ev.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        kick();
      }, { passive: true });
      window.addEventListener("scroll", function(){
        ty = Math.max(-1, Math.min(1, window.scrollY / 900));
        kick();
      }, { passive: true });
      document.addEventListener("visibilitychange", function(){ if (!document.hidden) kick(); });
    })();

    /* ---------- Thẻ “Khám phá hôm nay”: số liệu lịch thật, không đoán vận ---------- */
    (function fillDiscovery(){
      var now = new Date();
      var dc = dayCanChi(now.getDate(), now.getMonth() + 1, now.getFullYear());
      var lun = solar2lunar(now.getDate(), now.getMonth() + 1, now.getFullYear());
      var wd = ["Chủ Nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"][now.getDay()];
      var t = $("discTodayTitle"), s = $("discTodaySub");
      if (t) t.textContent = wd;
      var todayDay = $("discTodayDay"), todayMonth = $("discTodayMonth"), todayDate = $("discTodayDate");
      if (todayDay) todayDay.textContent = now.getDate();
      if (todayMonth) todayMonth.textContent = "Tháng " + (now.getMonth() + 1) + " · " + now.getFullYear();
      if (todayDate) todayDate.setAttribute("datetime", now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0"));
      if (s) s.textContent = "Ngày " + dc.can + " " + dc.chi + " · Âm lịch " + lun.day + "/" + lun.month + "/" + lun.year + " — tính từ lịch thật trên thiết bị của bạn.";
      /* Năm hiện tại cũng lấy theo NĂM ÂM LỊCH của hôm nay (lun đã đổi ở trên) — trước Tết vẫn là tuổi của năm âm lịch cũ */
      var off = ((lun.year - 1924) % 60 + 60) % 60;
      var zdY = null; ZODIAC.forEach(function(z){ if (z.canChi === CHI[off % 12]) zdY = z; });
      var yg = $("discYearGlyph"), yt = $("discYearTitle"), ys = $("discYearSub");
      if (zdY) {
        if (yg) yg.textContent = zdY.glyph;
        if (yt) yt.textContent = "Năm " + now.getFullYear() + " · tuổi " + zdY.animal;
        if (ys) ys.textContent = CAN[off % 10] + " " + CHI[off % 12] + " — xem trọn đời tuổi " + zdY.animal + " và các tuổi khác.";
      }
      document.querySelectorAll("[data-disc-go]").forEach(function(b){
        b.addEventListener("click", function(){
          var target = b.getAttribute("data-disc-go");
          /* Thẻ “Lá Số Thiên Mệnh” nằm ngay trên chính trang lá số (page-la-so):
             gọi goToTab("la-so") chỉ kích hoạt lại tab Trang chủ và cuộn về đầu
             trang, nên người dùng thấy như bấm mà không có gì xảy ra. Thay vào đó
             cuộn thẳng xuống form “Lập Lá Số Thiên Mệnh” và đặt focus vào ô họ tên
             — đúng như nút hero “Lập lá số của tôi”. */
          if (target === "la-so") {
            var f = $("oracleForm");
            if (f) {
              var rm = REDUCED || document.documentElement.classList.contains("rm");
              f.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "center" });
              setTimeout(function(){ var n = $("fName"); if (n) n.focus({ preventScroll: true }); }, rm ? 60 : 650);
              return;
            }
          }
          goToTab(target);
        });
      });
    })();

    /* ---------- Màn “các vì sao đang sắp xếp” + ô “không nhớ giờ sinh” cho lá số ---------- */
    (function oracleVeil(){
      var form = $("oracleForm"); if (!form) return;
      form.addEventListener("submit", function(){
        if (!$("fDate").value) return;
        var veil = $("oracleVeil"); if (!veil) return;
        veil.hidden = false;
        setTimeout(function(){ veil.hidden = true; }, REDUCED ? 60 : 1250);
      }, true);
      var noTime = $("fNoTime"), timeInp = $("fTime");
      if (noTime && timeInp) noTime.addEventListener("change", function(){
        timeInp.disabled = noTime.checked;
        if (noTime.checked) timeInp.value = "";
        var hint = $("fTimeHint");
        if (hint) hint.textContent = noTime.checked
          ? "Đã chọn không nhớ giờ sinh: vẫn tra âm lịch, Can Chi và nạp âm; Mệnh, Thân, Cục và vị trí 12 cung chưa được xác định."
          : "Không nhớ giờ sinh thì để trống. Không tự dùng giờ Tý thay thế; phần vị trí cung sẽ để chưa xác định.";
      });
    })();

    /* ================================================================
       MÔ HÌNH NGƯỜI DÙNG CHUNG (PERSON PROFILE)
       { id, name, rel, relCustom, dob (yyyy-mm-dd), time, gender }
       Con giáp / cung hoàng đạo / bản mệnh suy ra từ dob bằng profileOf().
       Chỉ ghi xuống localStorage khi người dùng bấm Lưu và tính năng
       lưu đang bật — không bao giờ lưu ngầm.
       ================================================================ */
    var MV4 = { people: "mv4_people", active: "mv4_active_person", dates: "mv4_saved_dates", famResults: "mv4_family_results" };
    var RELS = ["Tôi","Bố","Mẹ","Chồng","Vợ","Con trai","Con gái","Ông nội","Bà nội","Ông ngoại","Bà ngoại","Anh","Chị","Em","Người khác"];
    var people = mv3Load(MV4.people, []);
    if (!Array.isArray(people)) people = [];
    var activePersonId = mv3Load(MV4.active, "");
    var editingPersonId = "";
    function relLabel(p){ return p.rel === "Người khác" ? (p.relCustom || "Người khác") : p.rel; }
    /* Nhãn ẩn danh cho Chia sẻ / Xuất ảnh: chỉ dùng quan hệ (Bố, Mẹ, Vợ…) hoặc “Người N” — không bao giờ nhúng họ tên thật đã nhập. */
    function tmAnonLabels(bases){
      var counts = {}, seen = {};
      bases.forEach(function(b){ if (b) counts[b] = (counts[b] || 0) + 1; });
      return bases.map(function(b, i){
        if (!b) return "Người " + (i + 1);
        if (counts[b] > 1) { seen[b] = (seen[b] || 0) + 1; return b + " " + seen[b]; }
        return b;
      });
    }
    function fmtDob(iso){ if (!iso) return ""; var a = iso.split("-"); return a.length === 3 ? a[2] + "/" + a[1] + "/" + a[0] : iso; }
    function personById(id){ for (var i = 0; i < people.length; i++) if (people[i].id === id) return people[i]; return null; }
    function persistPeople(){
      if (mv3Saving()) { mv3Save(MV4.people, people); mv3Save(MV4.active, activePersonId); }
    }
    function fillRelSelect(sel, val){
      if (!sel) return;
      sel.innerHTML = RELS.map(function(r){ return '<option value="' + r + '"' + (r === val ? " selected" : "") + '>' + r + '</option>'; }).join("");
    }
    function personCardHtml(p, opts){
      opts = opts || {};
      var pr = null;
      try { pr = p.dob ? profileOf(p.dob) : null; } catch(e){ pr = null; }
      var isActive = activePersonId === p.id;
      return '<div class="person-card' + (isActive ? " active" : "") + '">' +
        '<div class="pc-head"><span class="pc-av" aria-hidden="true">' + (pr ? pr.zd.glyph : "✦") + '</span>' +
        '<span><span class="pc-nm">' + esc(p.name) + '</span><br><span class="pc-rel">' + esc(relLabel(p)) + (isActive ? ' · đang chọn' : '') + '</span></span></div>' +
        '<div class="pc-meta">🎂 <b>' + fmtDob(p.dob) + '</b>' + (p.time ? ' · ⏰ ' + esc(p.time) : '') + (p.gender ? ' · ' + esc(p.gender) : '') +
        (pr ? '<br>Tuổi <b>' + esc(pr.zd.animal) + '</b> (' + pr.can + ' ' + pr.chi + ') · Mệnh <b>' + esc(pr.napAm.e) + '</b> · Cung <b>' + esc(pr.astro.name) + '</b> ' + pr.astro.glyph : '') + '</div>' +
        (opts.actions === false ? "" : '<div class="card-actions">' +
          '<button type="button" class="icon-btn" data-p-act="use" data-p-id="' + p.id + '">' + (isActive ? "✓ Đang chọn" : "Chọn người này") + '</button>' +
          '<button type="button" class="icon-btn" data-p-act="edit" data-p-id="' + p.id + '">✎ Sửa</button>' +
          '<button type="button" class="icon-btn" data-p-act="del" data-p-id="' + p.id + '">✕ Xóa</button></div>') +
        '</div>';
    }
    function renderPeople(){
      var box = $("peopleList"); if (!box) return;
      if (!people.length) {
        box.innerHTML = '<div class="empty-state">' +
          '<svg viewBox="0 0 160 96" role="img" aria-label="Minh họa chòm sao gia đình: ba vì sao nối với nhau bằng những đường sao mờ">' +
          '<line x1="80" y1="30" x2="34" y2="70" stroke="rgba(201,166,90,.5)" stroke-width="1.2"/><line x1="80" y1="30" x2="126" y2="70" stroke="rgba(167,139,250,.55)" stroke-width="1.2"/><line x1="34" y1="70" x2="126" y2="70" stroke="rgba(110,165,255,.4)" stroke-width="1.2"/>' +
          '<circle cx="80" cy="30" r="13" fill="#1b1145" stroke="#c9a65a" stroke-width="1.6"/><text x="80" y="36" text-anchor="middle" font-size="14" fill="#e2c681">☾</text>' +
          '<circle cx="34" cy="70" r="11" fill="#1b1145" stroke="#a78bfa" stroke-width="1.4"/><text x="34" y="75" text-anchor="middle" font-size="12" fill="#cfc6ff">✦</text>' +
          '<circle cx="126" cy="70" r="11" fill="#1b1145" stroke="#6ea5ff" stroke-width="1.4"/><text x="126" y="75" text-anchor="middle" font-size="12" fill="#bcd6ff">✦</text>' +
          '<circle cx="18" cy="16" r="1.6" fill="#e2c681"/><circle cx="146" cy="12" r="1.4" fill="#e2c681"/><circle cx="104" cy="52" r="1.2" fill="#efe9dc"/></svg>' +
          '<h3>Bạn chưa có hồ sơ gia đình</h3>' +
          '<p>Tạo hồ sơ một lần để dùng ở Lá số, Tương hợp, Đặt tên và Xem ngày. Nên bắt đầu bằng “Tôi”, rồi thêm Bố, Mẹ, vợ / chồng và các con.</p>' +
          '<button type="button" class="btn" id="emptyAddFirst">＋ Tạo hồ sơ đầu tiên</button></div>';
        var ef = box.querySelector("#emptyAddFirst");
        if (ef) ef.addEventListener("click", function(){
          var f = $("personForm");
          if (f) f.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
          var nm = $("pName"); if (nm) setTimeout(function(){ nm.focus(); }, REDUCED ? 0 : 450);
        });
      } else {
        box.innerHTML = people.map(function(p){ return personCardHtml(p); }).join("");
      }
      box.querySelectorAll("[data-p-act]").forEach(function(b){
        b.addEventListener("click", function(){
          var p = personById(b.getAttribute("data-p-id")); if (!p) return;
          var act = b.getAttribute("data-p-act");
          if (act === "del") {
            people = people.filter(function(x){ return x.id !== p.id; });
            if (activePersonId === p.id) activePersonId = "";
            if (editingPersonId === p.id) cancelPersonEdit();
            persistPeople(); renderPeople(); refreshProfilePickers();
            var m = $("peopleMsg"); if (m) m.textContent = "Đã xóa hồ sơ của " + p.name + ".";
          } else if (act === "use") {
            activePersonId = (activePersonId === p.id) ? "" : p.id;
            persistPeople(); renderPeople(); refreshProfilePickers();
          } else if (act === "edit") {
            editingPersonId = p.id;
            $("pName").value = p.name; fillRelSelect($("pRel"), p.rel);
            $("pRelCustomWrap").hidden = p.rel !== "Người khác";
            $("pRelCustom").value = p.relCustom || "";
            $("pDob").value = p.dob || ""; $("pTime").value = p.time || ""; $("pGender").value = p.gender || "";
            $("pSubmitBtn").textContent = "✓ Lưu thay đổi cho " + p.name;
            $("pCancelEdit").hidden = false;
            $("personForm").scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
      });
      var note = $("peopleSaveNote");
      if (note) note.innerHTML = mv3Saving()
        ? "Tính năng lưu đang <b>bật</b>: hồ sơ bạn thêm / sửa ở đây được ghi trên thiết bị này. Tắt lưu hoặc xóa toàn bộ trong Hồ Sơ Của Tôi."
        : "Tính năng lưu đang <b>tắt</b> trong Hồ Sơ Của Tôi: hồ sơ chỉ dùng trong phiên này và sẽ mất khi đóng trang — trang không ghi ngầm dữ liệu của bạn.";
      refreshFamProfileBox();
    }
    function cancelPersonEdit(){
      editingPersonId = "";
      var f = $("personForm"); if (f) f.reset();
      fillRelSelect($("pRel"), "Tôi");
      $("pRelCustomWrap").hidden = true;
      $("pSubmitBtn").textContent = "＋ Thêm vào Hồ Sơ Gia Đình";
      $("pCancelEdit").hidden = true;
    }
    (function initPersonForm(){
      fillRelSelect($("pRel"), "Tôi");
      fillRelSelect($("famQRel"), "Con trai");
      var relSel = $("pRel");
      if (relSel) relSel.addEventListener("change", function(){ $("pRelCustomWrap").hidden = relSel.value !== "Người khác"; });
      var form = $("personForm");
      if (form) form.addEventListener("submit", function(ev){
        ev.preventDefault();
        var name = $("pName").value.trim(), dob = $("pDob").value;
        var ok = true;
        $("pNameErr").textContent = name ? "" : "Hãy nhập họ tên."; if (!name) ok = false;
        $("pDobErr").textContent = dob ? "" : "Hãy chọn ngày sinh (dương lịch)."; if (!dob) ok = false;
        if (!ok) return;
        var rec = {
          id: editingPersonId || ("p" + Date.now().toString(36) + Math.floor(Math.random() * 999)),
          name: name, rel: relSel.value,
          relCustom: relSel.value === "Người khác" ? $("pRelCustom").value.trim() : "",
          dob: dob, time: $("pTime").value || "", gender: $("pGender").value || ""
        };
        if (editingPersonId) {
          for (var i = 0; i < people.length; i++) if (people[i].id === editingPersonId) people[i] = rec;
        } else people.push(rec);
        if (!activePersonId && rec.rel === "Tôi") activePersonId = rec.id;
        persistPeople(); cancelPersonEdit(); renderPeople(); refreshProfilePickers();
        var m = $("peopleMsg"); if (m) m.textContent = mv3Saving() ? "Đã lưu hồ sơ của " + name + " trên thiết bị này." : "Đã thêm " + name + " (chỉ trong phiên này vì tính năng lưu đang tắt).";
      });
      var cancel = $("pCancelEdit");
      if (cancel) cancel.addEventListener("click", cancelPersonEdit);
      var clear = $("clearPeople");
      if (clear) clear.addEventListener("click", function(){
        people = []; activePersonId = ""; cancelPersonEdit();
        try { localStorage.removeItem(MV4.people); localStorage.removeItem(MV4.active); } catch(e){}
        renderPeople(); refreshProfilePickers();
        var m = $("peopleMsg"); if (m) m.textContent = "Đã xóa toàn bộ Hồ Sơ Gia Đình trên thiết bị này.";
      });
    })();
    /* Hộp tóm tắt hồ sơ gia đình trong trang Hồ Sơ Của Tôi + dọn dẹp khi xóa toàn bộ */
    function refreshFamProfileBox(){
      var grid = $("profileGrid"); if (!grid) return;
      var box = $("famProfileBox");
      if (!box) {
        box = document.createElement("div");
        box.id = "famProfileBox";
        box.style.cssText = "max-width:900px;margin:14px auto 0";
        grid.insertAdjacentElement("afterend", box);
      }
      box.innerHTML = '<div class="info-box"><h4>👨‍👩‍👧 Hồ Sơ Gia Đình</h4>' +
        (people.length
          ? '<p style="margin:.2em 0;color:var(--ink-soft);font-size:.92rem">Đang có <b>' + people.length + ' người</b>: ' + people.map(function(p){ return esc(p.name) + " (" + esc(relLabel(p)) + ")"; }).join(", ") + '.</p>'
          : '<p style="margin:.2em 0;color:var(--ink-mute);font-size:.92rem">Chưa có người thân nào được lưu.</p>') +
        '<div class="card-actions"><button type="button" class="icon-btn" id="goFamProfiles">→ Mở Hồ Sơ Gia Đình</button></div></div>';
      var g = $("goFamProfiles");
      if (g) g.addEventListener("click", function(){ goToTab("ho-so-gia-dinh"); });
    }
    (function hookProfileClear(){
      var clearBtn = $("clearProfile");
      if (clearBtn) clearBtn.addEventListener("click", function(){
        people = []; activePersonId = "";
        try { localStorage.removeItem(MV4.people); localStorage.removeItem(MV4.active); localStorage.removeItem(MV4.dates); localStorage.removeItem(MV4.famResults); } catch(e){}
        renderPeople(); refreshProfilePickers(); renderSavedDates();
      });
      var tg = $("toggleSaving");
      if (tg) tg.addEventListener("click", function(){ setTimeout(renderPeople, 30); });
    })();

    /* ---------- Bộ chọn hồ sơ dùng chung cho mọi công cụ ---------- */
    function pickerOptions(sel, placeholder){
      if (!sel) return;
      var cur = sel.value;
      sel.innerHTML = '<option value="">' + placeholder + '</option>' + people.map(function(p){
        return '<option value="' + p.id + '">' + esc(p.name) + " · " + esc(relLabel(p)) + " · " + fmtDob(p.dob) + '</option>';
      }).join("");
      if (personById(cur)) sel.value = cur;
    }
    function applyPersonTo(p, nameEl, dateEl, timeEl, genderName){
      if (!p) return;
      if (nameEl) nameEl.value = p.name;
      if (dateEl) dateEl.value = p.dob;
      if (timeEl && p.time) timeEl.value = p.time;
      if (genderName && p.gender) {
        var r = document.querySelector('input[name="' + genderName + '"][value="' + p.gender + '"]');
        if (r) r.checked = true;
      }
      [dateEl, timeEl].forEach(function(el){ if (el) el.dispatchEvent(new Event("change", { bubbles: true })); });
    }
    function refreshProfilePickers(){
      pickerOptions($("fProfilePick"), people.length ? "— Chọn người để điền sẵn —" : "— Chưa có hồ sơ nào (tạo ở Hồ Sơ Gia Đình) —");
      pickerOptions($("cPick1"), "— Nhập tay bên dưới, hoặc chọn hồ sơ —");
      pickerOptions($("cPick2"), "— Nhập tay bên dưới, hoặc chọn hồ sơ —");
      pickerOptions($("bFatherPick"), "— Chọn hồ sơ của bố (nếu có) —");
      pickerOptions($("bMotherPick"), "— Chọn hồ sơ của mẹ (nếu có) —");
      renderFamPick(); renderDtPick();
    }
    (function bindPickers(){
      var fp = $("fProfilePick");
      if (fp) fp.addEventListener("change", function(){
        var p = personById(fp.value); if (!p) return;
        applyPersonTo(p, $("fName"), $("fDate"), $("fTime"), "gender");
        var nt = $("fNoTime");
        if (nt && !p.time) { nt.checked = true; nt.dispatchEvent(new Event("change")); }
      });
      [["cPick1", "cName1", "cDate1"], ["cPick2", "cName2", "cDate2"]].forEach(function(t){
        var sel = $(t[0]);
        if (sel) sel.addEventListener("change", function(){
          var p = personById(sel.value); if (!p) return;
          applyPersonTo(p, $(t[1]), $(t[2]), null, null);
        });
      });
      var bf = $("bFatherPick"), bm = $("bMotherPick");
      if (bf) bf.addEventListener("change", function(){ var p = personById(bf.value); if (p) $("bFather").value = p.name; });
      if (bm) bm.addEventListener("change", function(){ var p = personById(bm.value); if (p) $("bMother").value = p.name; });
    })();
    renderPeople();
    refreshProfilePickers();
    /* ---------- Thanh hành động kết quả dùng chung (Lưu · Xuất ảnh · Chép · Chia sẻ · Hỏi Tiên Nữ) ---------- */
    function actionBarHtml(o){
      o = o || {};
      return '<div class="result-actions">' +
        (o.save ? '<button type="button" class="icon-btn" data-ra="save">♡ ' + esc(o.saveLabel || "Lưu kết quả") + '</button>' : "") +
        (o.exp ? '<button type="button" class="icon-btn" data-ra="export">⬇ Xuất ảnh</button>' : "") +
        (o.edit ? '<button type="button" class="icon-btn" data-ra="edit">✎ ' + (typeof o.edit === "string" ? esc(o.edit) : "Chỉnh sửa thông tin") + '</button>' : "") +
        '<button type="button" class="icon-btn" data-ra="copy">⧉ Chép tóm tắt</button>' +
        '<button type="button" class="icon-btn" data-ra="share">↗ Chia sẻ</button>' +
        '<button type="button" class="icon-btn" data-ra="ask">🧚 Hỏi Tiểu Tiên Nữ</button>' +
        '<div class="ra-note" role="status"></div></div>';
    }
    function setRaNote(scopeEl, msg){ var n = scopeEl ? scopeEl.querySelector(".ra-note") : null; if (n) n.textContent = msg; }
    function copySummary(t, scopeEl){
      function done(){ setRaNote(scopeEl, "Đã chép tóm tắt kết quả — dán vào nơi bạn muốn chia sẻ."); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function(){ setRaNote(scopeEl, "Trình duyệt chặn sao chép tự động — hãy chọn và sao chép thủ công nhé."); });
      else setRaNote(scopeEl, "Trình duyệt này không hỗ trợ sao chép tự động.");
    }
    function shareSummary(t, scopeEl){
      if (navigator.share) { navigator.share({ title: "Thiên Mệnh", text: t }).catch(function(){}); }
      else { copySummary(t, scopeEl); setRaNote(scopeEl, "Trình duyệt không có nút chia sẻ hệ thống — ta đã chép tóm tắt để bạn dán gửi qua Zalo / Facebook."); }
    }
    function bindActionBar(scopeEl, cfg){
      if (!scopeEl) return;
      scopeEl.querySelectorAll("[data-ra]").forEach(function(b){
        b.addEventListener("click", function(){
          var act = b.getAttribute("data-ra");
          if (act === "save" && cfg.save) cfg.save(b);
          else if (act === "export" && cfg.exp) cfg.exp();
          else if (act === "edit" && cfg.edit) cfg.edit();
          else if (act === "copy") copySummary(cfg.shareText || "", scopeEl);
          else if (act === "share") shareSummary(cfg.shareText || "", scopeEl);
          else if (act === "ask") { openFairy(); if (cfg.ask) fairySay(cfg.ask); }
        });
      });
    }

    /* ================================================================
       TƯƠNG HỢP GIA ĐÌNH — bản đồ chòm sao
       Điểm cặp = phép đối chiếu xác định (con giáp / nạp âm / hoàng đạo)
       dùng cùng công thức TM-COMPAT-2 với đôi lứa, không hash hoặc ngẫu nhiên.
       Tổng nhóm là trung bình các cặp; ba thanh là ba lớp quy tắc thực.
       ================================================================ */
    var famSel = [];
    var famPairs = [], famMembersCache = [];
    function bandOf(t){
      return t >= 80 ? { c: "#e2c681", label: "Hòa hợp nổi bật" }
        : t >= 66 ? { c: "#a78bfa", label: "Bổ trợ cho nhau" }
        : t >= 52 ? { c: "#6ea5ff", label: "Êm đềm, trung tính" }
        : { c: "#f0a08a", label: "Cần thêm thấu hiểu" };
    }
    function pairAnalysis(a, b){
      var A = profileOf(a.dob), B = profileOf(b.dob);
      var zr = zodiacRel(A.chi, B.chi), er = elementRel(A.napAm.e, B.napAm.e), ar = astroRel(A.astro.element, B.astro.element);
      var total = Math.round((zr.pts + er.pts + ar.pts) / 57 * 100);
      return { a: a, b: b, A: A, B: B, zr: zr, er: er, ar: ar, total: total,
        dims: { zodiac: zr.pts, element: er.pts, astro: ar.pts } };
    }
    function pairTexts(pa){
      var s = [], d = [], g = [];
      [pa.zr, pa.er, pa.ar].forEach(function(r){ if (r.good) s.push(r.good); if (r.bad) d.push(r.bad); });
      if (!s.length) s.push("Hai người có nền tảng trung tính — sự gắn kết đến từ thói quen quan tâm nhau mỗi ngày hơn là “hợp tuổi” sẵn có.");
      if (!d.length) d.push("Khác biệt chủ yếu nằm ở nhịp sinh hoạt và thói quen nhỏ hằng ngày — không có xung đột nền tảng nào theo phép đối chiếu này.");
      if (pa.total >= 80) g.push("Đây là cặp “keo gắn kết” của cả nhà — hãy để hai người cùng chủ trì những dịp sum họp chung.");
      else if (pa.total >= 66) g.push("Tận dụng điểm bổ trợ: phân việc theo sở trường của mỗi người thay vì so sánh ai làm nhiều hơn.");
      else if (pa.total >= 52) g.push("Thống nhất trước vài nguyên tắc nhỏ (giờ giấc, tiền bạc, không gian riêng) sẽ giúp quan hệ êm đẹp lâu dài.");
      else g.push("Khi bất đồng, hãy nói về việc cụ thể thay vì tính cách; để cả hai nguội bớt rồi mới bàn tiếp — khác biệt không có nghĩa là xa cách.");
      g.push("Các gợi ý này không đo khả năng giao tiếp hay cảm xúc của hai người. Hãy đối chiếu với điều đang thật sự xảy ra và trao đổi trực tiếp về nhu cầu, ranh giới.");
      return { s: s, d: d, g: g };
    }
    function renderFamPick(){
      var box = $("famPick"); if (!box) return;
      var sel = (typeof famSel !== "undefined" && famSel) ? famSel : [];
      if (!people.length) {
        box.innerHTML = '<span class="pick-empty">Chưa có Hồ Sơ Gia Đình — <button type="button" id="famGoProfiles">tạo hồ sơ trước</button> hoặc thêm nhanh người ở form bên dưới.</span>';
        var g = $("famGoProfiles");
        if (g) g.addEventListener("click", function(){ goToTab("ho-so-gia-dinh"); });
      } else {
        box.innerHTML = people.map(function(p){
          var on = sel.some(function(m){ return m.key === "id:" + p.id; });
          var pr = profileOf(p.dob);
          return '<button type="button" class="pf-chip' + (on ? " on" : "") + '" data-fam-pick="' + p.id + '" aria-pressed="' + on + '"><span class="g" aria-hidden="true">' + pr.zd.glyph + '</span>' + esc(p.name) + ' · ' + esc(relLabel(p)) + '</button>';
        }).join("");
        box.querySelectorAll("[data-fam-pick]").forEach(function(b){
          b.addEventListener("click", function(){
            var p = personById(b.getAttribute("data-fam-pick")); if (!p) return;
            var key = "id:" + p.id, err = $("famErr");
            if (famSel.some(function(m){ return m.key === key; })) famSel = famSel.filter(function(m){ return m.key !== key; });
            else {
              if (famSel.length >= 10) { if (err) err.textContent = "Mỗi lần xem tối đa 10 thành viên."; return; }
              famSel.push({ key: key, name: p.name, rel: relLabel(p), dob: p.dob, time: p.time || "" });
            }
            if (err) err.textContent = "";
            renderFamPick(); renderFamMembers();
          });
        });
      }
      renderFamPairSelects();
    }
    function renderFamMembers(){
      var box = $("famMembers"); if (!box) return;
      var sel = (typeof famSel !== "undefined" && famSel) ? famSel : [];
      if (!sel.length) { box.innerHTML = '<p class="pick-empty" style="grid-column:1/-1">Chưa chọn thành viên nào — chọn ít nhất 2 người để xem tương hợp.</p>'; renderFamPairSelects(); return; }
      box.innerHTML = sel.map(function(m){
        var pr = profileOf(m.dob);
        return '<div class="person-card"><div class="pc-head"><span class="pc-av" aria-hidden="true">' + pr.zd.glyph + '</span>' +
          '<span><span class="pc-nm">' + esc(m.name) + '</span><br><span class="pc-rel">' + esc(m.rel) + '</span></span></div>' +
          '<div class="pc-meta">🎂 <b>' + fmtDob(m.dob) + '</b>' + (m.time ? ' · ⏰ ' + esc(m.time) : '') + '<br>Tuổi <b>' + esc(pr.zd.animal) + '</b> · Mệnh <b>' + esc(pr.napAm.e) + '</b> · Cung <b>' + esc(pr.astro.name) + '</b></div>' +
          '<div class="card-actions"><button type="button" class="icon-btn" data-fam-remove="' + esc(m.key) + '">✕ Bỏ khỏi danh sách</button></div></div>';
      }).join("");
      box.querySelectorAll("[data-fam-remove]").forEach(function(b){
        b.addEventListener("click", function(){
          famSel = famSel.filter(function(m){ return m.key !== b.getAttribute("data-fam-remove"); });
          renderFamPick(); renderFamMembers();
        });
      });
      renderFamPairSelects();
    }
    function renderFamPairSelects(){
      var sel = (typeof famSel !== "undefined" && famSel) ? famSel : [];
      [["famSelA"], ["famSelB"]].forEach(function(t){
        var s = $(t[0]); if (!s) return;
        var cur = s.value;
        s.innerHTML = sel.map(function(m, i){ return '<option value="' + i + '">' + esc(m.name) + ' · ' + esc(m.rel) + '</option>'; }).join("");
        if (cur !== "" && sel[parseInt(cur, 10)]) s.value = cur;
      });
      var b = $("famSelB");
      if (b && sel.length > 1 && b.value === $("famSelA").value) b.value = "1";
    }
    (function initFamily(){
      document.querySelectorAll('input[name="famMode"]').forEach(function(r){
        r.addEventListener("change", function(){
          $("famPairWrap").hidden = document.querySelector('input[name="famMode"]:checked').value !== "C";
        });
      });
      var add = $("famQAdd");
      if (add) add.addEventListener("click", function(){
        var name = $("famQName").value.trim(), dob = $("famQDob").value, err = $("famErr");
        if (!name || !dob) { if (err) err.textContent = "Thêm nhanh cần họ tên và ngày sinh."; return; }
        if (famSel.length >= 10) { if (err) err.textContent = "Mỗi lần xem tối đa 10 thành viên."; return; }
        famSel.push({ key: "tmp:" + name + "|" + dob + "|" + Date.now(), name: name, rel: $("famQRel").value, dob: dob, time: "" });
        $("famQName").value = ""; $("famQDob").value = "";
        if (err) err.textContent = "";
        renderFamPick(); renderFamMembers();
      });
      var btn = $("famAnalyze");
      if (btn) btn.addEventListener("click", analyzeFamily);
    })();
    function famMapSvg(members, pairs){
      var W = 560, H = 400, cx = 280, cy = 192, rx = 200, ry = 128;
      var pos = members.map(function(m, i){
        if (members.length === 1) return { x: cx, y: cy };
        if (members.length === 2) return { x: cx + (i === 0 ? -118 : 118), y: cy };
        var a = -Math.PI / 2 + i * 2 * Math.PI / members.length;
        return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) };
      });
      var s = '<svg class="fam-map" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bản đồ chòm sao gia đình: mỗi thành viên là một ngôi sao, đường nối thể hiện mức hòa hợp của từng cặp">';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="150" fill="none" stroke="rgba(201,166,90,.14)" stroke-dasharray="3 7"/>';
      pairs.forEach(function(pr, idx){
        var p1 = pos[pr.i], p2 = pos[pr.j], band = bandOf(pr.an.total);
        s += '<line class="fam-edge" data-pair="' + pr.i + '-' + pr.j + '" x1="' + p1.x.toFixed(1) + '" y1="' + p1.y.toFixed(1) + '" x2="' + p2.x.toFixed(1) + '" y2="' + p2.y.toFixed(1) + '" stroke="' + band.c + '" stroke-width="' + (1.6 + (pr.an.total - 38) / 59 * 2.6).toFixed(2) + '" style="animation-delay:' + (idx * 90) + 'ms"/>';
        s += '<line class="fam-edge-hit" data-pair="' + pr.i + '-' + pr.j + '" x1="' + p1.x.toFixed(1) + '" y1="' + p1.y.toFixed(1) + '" x2="' + p2.x.toFixed(1) + '" y2="' + p2.y.toFixed(1) + '"><title>' + esc(members[pr.i].name) + ' ↔ ' + esc(members[pr.j].name) + ': ' + pr.an.total + '/100 — bấm để xem chi tiết</title></line>';
      });
      members.forEach(function(m, i){
        var p = pos[i], pr = profileOf(m.dob);
        var nm = m.name.length > 15 ? m.name.slice(0, 14) + "…" : m.name;
        s += '<g class="fam-node" data-node="' + i + '" transform="translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ')">' +
          '<circle class="core" r="29"/><text y="8" text-anchor="middle" font-size="25">' + pr.zd.glyph + '</text>' +
          '<text y="50" text-anchor="middle" font-size="12.5" font-weight="600">' + esc(nm) + '</text>' +
          '<text y="65" text-anchor="middle" font-size="10.5" fill="#9a93b8">' + esc(m.rel) + ' · ' + esc(pr.zd.animal) + '</text></g>';
      });
      return s + '</svg>';
    }
    function showPairDetail(pr, members){
      var box = $("famPairDetail"); if (!box) return;
      var tx = pairTexts(pr.an), band = bandOf(pr.an.total), d = pr.an.dims;
      var fricText = "Điểm tuổi và nguyên tố không xác định ai gây bất hòa. Khi có bất đồng thật, hãy bàn việc cụ thể, nghe nhu cầu của từng người và tôn trọng ranh giới. Không dùng kết quả này để gắn nhãn thành viên hoặc quyết định thay họ.";
      box.innerHTML = '<div class="block"><h3>' + esc(members[pr.i].name) + ' ↔ ' + esc(members[pr.j].name) + '</h3>' +
        '<p style="margin:.2em 0"><b style="color:' + band.c + '">' + pr.an.total + '/100 · ' + band.label + '</b> — ' +
        esc(members[pr.i].rel) + ' tuổi ' + esc(pr.an.A.zd.animal) + ' (mệnh ' + esc(pr.an.A.napAm.e) + ', cung ' + esc(pr.an.A.astro.name) + ') × ' +
        esc(members[pr.j].rel) + ' tuổi ' + esc(pr.an.B.zd.animal) + ' (mệnh ' + esc(pr.an.B.napAm.e) + ', cung ' + esc(pr.an.B.astro.name) + '). ' +
        'Đối chiếu: ' + esc(pr.an.zr.label) + ' · ' + esc(pr.an.er.label) + ' · ' + esc(pr.an.ar.label) + '.</p>' +
        '<div class="scores">' +
          compatScoreRow("Con giáp",pr.an.zr.label,d.zodiac,24,"✧") + compatScoreRow("Ngũ hành",pr.an.er.label,d.element,18,"❖") + compatScoreRow("Hoàng đạo",pr.an.ar.label,d.astro,15,"✦") +
        '</div>' +
        '<div class="two-col">' +
          '<div class="info-box"><h4>✦ Điểm tương đồng</h4><ul>' + tx.s.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>' +
          '<div class="info-box"><h4>✦ Khác biệt</h4><ul>' + tx.d.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>' +
        '</div>' +
        '<div class="info-box" style="margin-top:14px"><h4>✦ Điểm dễ xung đột</h4><p style="margin:.2em 0;color:var(--ink-soft);font-size:.92rem">' + fricText + '</p></div>' +
        '<div class="info-box" style="margin-top:14px"><h4>☾ Gợi ý thấu hiểu nhau</h4><ul>' + tx.g.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>' +
        whyBlock(tmEnvelope(
          [esc(members[pr.i].name) + ": " + pr.an.A.can + " " + pr.an.A.chi + " · Mệnh " + pr.an.A.napAm.e + " · Cung " + esc(pr.an.A.astro.name), esc(members[pr.j].name) + ": " + pr.an.B.can + " " + pr.an.B.chi + " · Mệnh " + pr.an.B.napAm.e + " · Cung " + esc(pr.an.B.astro.name), "Quan hệ con giáp: " + esc(pr.an.zr.label), "Quan hệ nạp âm: " + esc(pr.an.er.label), "Quan hệ nguyên tố hoàng đạo: " + esc(pr.an.ar.label)],
          ["Khung điểm cặp (công khai): nền 30 + con giáp (tối đa 24) + ngũ hành nạp âm (tối đa 18) + nguyên tố hoàng đạo (tối đa 15) + độ lệch tất định theo cặp ngày sinh (−4…+8), chặn trong khoảng 38–97", "Các chiều Giao tiếp / Cảm xúc / Nâng đỡ / Nếp sống / Ma sát là chỉ số diễn giải tham khảo suy từ điểm cặp — hiển thị ở dạng mức định tính"],
          "Điểm cặp chỉ là khung tham khảo văn hóa để gợi mở cuộc trò chuyện trong gia đình — không phải phán quyết về mối quan hệ của hai người."
        )) +
        '<p style="font-size:.82rem;color:var(--ink-mute);margin-top:10px">Các chỉ số trên là tham khảo / diễn giải theo phép đối chiếu truyền thống — không phải phán quyết về mối quan hệ của hai người.</p></div>';
      box.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "nearest" });
    }
    function analyzeFamily(){
      var err = $("famErr");
      if (famSel.length < 2) { if (err) err.textContent = "Hãy chọn ít nhất 2 thành viên để xem tương hợp gia đình."; return; }
      if (err) err.textContent = "";
      var mode = document.querySelector('input[name="famMode"]:checked').value;
      var members = famSel.slice(0, 10);
      var loading = $("famLoading"), res = $("famResult");
      loading.hidden = false; res.classList.remove("show"); res.innerHTML = "";
      setTimeout(function(){
        loading.hidden = true;
        var pairs = [];
        for (var i = 0; i < members.length; i++) for (var j = i + 1; j < members.length; j++)
          pairs.push({ i: i, j: j, an: pairAnalysis(members[i], members[j]) });
        famPairs = pairs; famMembersCache = members;
        var avg = Math.round(pairs.reduce(function(s2, p){ return s2 + p.an.total; }, 0) / pairs.length);
        var avgDim = { zodiac: 0, element: 0, astro: 0 };
        pairs.forEach(function(p){ for (var k in avgDim) avgDim[k] += p.an.dims[k]; });
        for (var k2 in avgDim) avgDim[k2] = Math.round(avgDim[k2] / pairs.length * 10)/10;
        var sorted = pairs.slice().sort(function(x, y){ return y.an.total - x.an.total; });
        var best = sorted[0], soft = sorted[sorted.length - 1];
        var focusPairs = pairs;
        if (mode === "C") {
          var ia = parseInt($("famSelA").value || "0", 10), ib = parseInt($("famSelB").value || "1", 10);
          if (ia === ib) ib = (ia + 1) % members.length;
          focusPairs = pairs.filter(function(p){ return (p.i === ia && p.j === ib) || (p.i === ib && p.j === ia); });
        }
        var C = 2 * Math.PI * 54;
        var html = '<div class="result-card compat-romance family-warm">' +
          '<div class="result-name">Bản Đồ Gắn Kết Gia Đình</div><div class="compat-score-label">✧ Mỗi người một sắc màu · Cùng vun đắp mái nhà ✧</div>' +
          '<div class="result-sub">' + members.length + ' thành viên · ' + pairs.length + ' cặp quan hệ · ' +
            (mode === "A" ? "Chế độ: Tổng hòa cả gia đình" : mode === "B" ? "Chế độ: So sánh tất cả từng cặp" : "Chế độ: Hai thành viên cụ thể") + '</div>' +
          '<div class="compat-ring" role="img" aria-label="Điểm tổng hòa tham khảo '+avg+' trên 100"><svg viewBox="0 0 128 128" width="128" height="128" aria-hidden="true"><circle cx="64" cy="64" r="54" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="7"/><circle cx="64" cy="64" r="54" fill="none" stroke="#e2c18d" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - avg / 100)).toFixed(1) + '"/></svg><div class="pct"><b>' + avg + '</b><span>Tổng hòa /100</span></div></div>' +
          '<p class="compat-score-note">Điểm trung bình các cặp theo quy tắc tham khảo, không phải % hạnh phúc hoặc đánh giá phẩm chất của gia đình.</p><details class="tm-context"><summary>Công thức điểm gia đình · Công khai cách tính</summary><div style="padding:16px"><p>Mỗi cặp: làm tròn ((điểm con giáp + ngũ hành + hoàng đạo) / 57 × 100), tối đa ba lớp là 24, 18, 15. Cùng công thức với Tương Hợp Đôi Lứa; không có điểm nền, hash theo tên hoặc ngẫu nhiên.</p><p>Điểm tổng: làm tròn trung bình cộng điểm của tất cả '+pairs.length+' cặp không lặp. Mỗi cặp có trọng số như nhau; điểm ba thanh bên dưới là trung bình từng lớp, không phải đo giao tiếp, cảm xúc hay quan hệ thực tế. Chế độ chọn cặp chỉ lọc phần chi tiết; điểm tổng vẫn tính toàn bộ nhóm đã chọn.</p><p>Thêm hoặc bớt thành viên có thể đổi trung bình. Không so điểm giữa các gia đình để xếp hạng ai hạnh phúc hơn.</p></div></details><p class="center" style="color:var(--ink-soft);max-width:650px;margin:18px auto">Các điểm từng cặp dùng để đối chiếu biểu tượng, không xác định ai là người gắn kết nhất hoặc gây bất hòa. Bấm vào bản đồ hoặc ma trận để xem dữ kiện của từng cặp.</p>' +
          '<div class="view-toggle" role="group" aria-label="Đổi kiểu xem kết quả gia đình"><button type="button" class="icon-btn on" data-fam-view="map">✦ Bản đồ chòm sao</button><button type="button" class="icon-btn" data-fam-view="matrix">▦ Ma trận từng cặp</button></div>' +
          '<div id="famViewMap"><div class="fam-map-wrap">' + famMapSvg(members, pairs) + '</div>' +
          '<div class="fam-legend"><span><i style="background:#e2c681"></i>Hòa hợp nổi bật</span><span><i style="background:#a78bfa"></i>Bổ trợ cho nhau</span><span><i style="background:#6ea5ff"></i>Êm đềm, trung tính</span><span><i style="background:#f0a08a"></i>Cần thêm thấu hiểu</span></div>' +
          '<p class="center" style="font-size:.85rem;color:var(--ink-mute)">Bấm vào một đường nối để xem chi tiết cặp đó · Bấm vào một ngôi sao để làm nổi bật các mối quan hệ của thành viên đó.</p></div>' +
          '<div class="block"><h3>Ba lớp đối chiếu của cả nhà</h3><div class="scores">' +
            compatScoreRow("Con giáp","Trung bình các cặp trong nhóm",avgDim.zodiac,24,"✧") + compatScoreRow("Ngũ hành","Trung bình quan hệ nạp âm",avgDim.element,18,"❖") + compatScoreRow("Hoàng đạo","Trung bình quan hệ nguyên tố",avgDim.astro,15,"✦") +
          '</div></div>' +
          '<div class="block" id="famViewMatrix" hidden><h3>Ma trận tương hợp từng cặp</h3><div class="matrix-wrap"><table class="fam-matrix"><tr><th></th>' +
            members.map(function(m){ return '<th>' + esc(m.name.split(/\s+/).pop()) + '</th>'; }).join("") + '</tr>' +
            members.map(function(m, i){
              return '<tr><th>' + esc(m.name.split(/\s+/).pop()) + '</th>' + members.map(function(m2, j){
                if (i === j) return '<td class="diag">—</td>';
                var pr = pairs.filter(function(p){ return (p.i === i && p.j === j) || (p.i === j && p.j === i); })[0];
                return '<td><button type="button" data-matrix-pair="' + pr.i + '-' + pr.j + '" style="color:' + bandOf(pr.an.total).c + '">' + pr.an.total + '</button></td>';
              }).join("") + '</tr>';
            }).join("") + '</table></div>' +
          '<p style="font-size:.82rem;color:var(--ink-mute)">Ô trong ma trận bấm được — chọn một ô để mở chi tiết cặp tương ứng. Mọi điểm số đều là chỉ số tham khảo / diễn giải.</p></div>' +
          '<div id="famPairDetail"></div>' +
          actionBarHtml({ save: true, saveLabel: "Lưu kết quả", exp: true, edit: true }) +
        '</div>';
        res.innerHTML = html;
        res.classList.add("show");
        function findPair(key){
          var ab = key.split("-"), x = parseInt(ab[0], 10), y = parseInt(ab[1], 10);
          return pairs.filter(function(p){ return (p.i === x && p.j === y) || (p.i === y && p.j === x); })[0];
        }
        res.querySelectorAll("[data-fam-view]").forEach(function(b){
          b.addEventListener("click", function(){
            var v = b.getAttribute("data-fam-view");
            res.querySelectorAll("[data-fam-view]").forEach(function(x){ x.classList.toggle("on", x === b); });
            var vm = $("famViewMap"), vx = $("famViewMatrix");
            if (vm) vm.hidden = v !== "map";
            if (vx) vx.hidden = v !== "matrix";
          });
        });
        res.querySelectorAll(".fam-edge-hit").forEach(function(l){
          l.addEventListener("click", function(){ var pr = findPair(l.getAttribute("data-pair")); if (pr) showPairDetail(pr, members); });
        });
        res.querySelectorAll("[data-matrix-pair]").forEach(function(b){
          b.addEventListener("click", function(){ var pr = findPair(b.getAttribute("data-matrix-pair")); if (pr) showPairDetail(pr, members); });
        });
        res.querySelectorAll(".fam-node").forEach(function(g){
          g.addEventListener("click", function(){
            var idx = parseInt(g.getAttribute("data-node"), 10);
            var wasSel = g.classList.contains("sel");
            res.querySelectorAll(".fam-node").forEach(function(n){ n.classList.remove("sel"); });
            res.querySelectorAll(".fam-edge, .fam-edge-hit").forEach(function(e){ e.classList.remove("dimmed", "lit"); });
            if (!wasSel) {
              g.classList.add("sel");
              res.querySelectorAll(".fam-edge, .fam-edge-hit").forEach(function(e){
                var ab = e.getAttribute("data-pair").split("-");
                var touch = parseInt(ab[0], 10) === idx || parseInt(ab[1], 10) === idx;
                e.classList.toggle("dimmed", !touch);
                if (touch && e.classList.contains("fam-edge")) e.classList.add("lit");
              });
            }
          });
        });
        if (mode === "C" && focusPairs.length) showPairDetail(focusPairs[0], members);
        else if (mode === "B") showPairDetail(sorted[0], members);
        var famLabels = tmAnonLabels(members.map(function(m){ return (m.rel && m.rel !== "Người khác") ? m.rel : null; }));
        var shareLines = ["Tổng hòa gia đình: " + avg + "/100 (" + bandOf(avg).label + ")",
          "Điểm là tham khảo theo quy tắc, không đo hạnh phúc hay xếp hạng các thành viên."];
        pairs.forEach(function(p){ shareLines.push(famLabels[p.i] + " ↔ " + famLabels[p.j] + ": " + p.an.total + "/100"); });
        shareLines.push("Điểm số chỉ là chỉ số tham khảo theo phép đối chiếu truyền thống.");
        bindActionBar(res, {
          edit: function(){ var p = document.querySelector("#page-gia-dinh .panel"); if (p) p.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); },
          save: function(b){
            if (!mv3Saving()) { setRaNote(res, "Tính năng lưu đang tắt trong Hồ Sơ Của Tôi — bật lại để lưu kết quả."); return; }
            var hist = mv3Load(MV4.famResults, []);
            hist.unshift({ when: new Date().toLocaleString("vi-VN"), members: members.map(function(m){ return m.name; }).join(", "), overall: avg });
            mv3Save(MV4.famResults, hist.slice(0, 10));
            b.textContent = "✓ Đã lưu kết quả"; setRaNote(res, "Đã lưu vào thiết bị này (mục Tương Hợp Gia Đình).");
          },
          exp: function(){
            shareImage("Tương Hợp Gia Đình", famLabels.join(" · ") + " — Tổng hòa " + avg + "/100",
              shareLines, "tuong-hop-gia-dinh.png", { mascots: [profileOf(members[0].dob).zd, profileOf(members[1].dob).zd] });
          },
          shareText: "👪 Tương Hợp Gia Đình — " + shareLines.join(" · "),
          ask: "Bạn đang xem <b>Bản đồ chòm sao gia đình</b> ✦ Bạn muốn xem tổng hòa cả gia đình hay chọn hai thành viên cụ thể để so sánh sâu hơn? Bấm vào một đường nối trên bản đồ để mở chi tiết cặp đó, hoặc vào ô tương ứng trong ma trận."
        });
        res.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
      }, REDUCED ? 60 : 900);
    }
    /* ================================================================
       XEM NGÀY TỐT — Lịch Cát Nhật
       TẦNG TÍNH TOÁN (xác định, không AI): âm lịch + Can Chi ngày bằng
       thuật toán thiên văn VN sẵn có; ngày Hoàng đạo/Hắc đạo, Trực,
       giờ Hoàng đạo, quan hệ tuổi & nạp âm — tất cả suy từ quy tắc cố
       định dưới đây. TẦNG DIỄN GIẢI chỉ trình bày lại các yếu tố đó.
       ================================================================ */
    var EVENTS = [
      { id: "xay-nha", icon: "🏠", name: "Xây nhà", cat: "xay-dung" },
      { id: "dong-tho", icon: "🧱", name: "Động thổ", cat: "xay-dung" },
      { id: "cuoi", icon: "💒", name: "Kết hôn / cưới hỏi", cat: "hon-nhan" },
      { id: "xuat-hanh", icon: "🚗", name: "Xuất hành", cat: "di-chuyen" },
      { id: "du-lich", icon: "✈", name: "Du lịch", cat: "di-chuyen" },
      { id: "khai-truong", icon: "🏢", name: "Khai trương", cat: "khai-su" },
      { id: "nhap-trach", icon: "🏡", name: "Nhập trạch / chuyển nhà", cat: "xay-dung" },
      { id: "ky-ket", icon: "✍", name: "Ký hợp đồng", cat: "khai-su" },
      { id: "kinh-doanh", icon: "💰", name: "Bắt đầu kinh doanh", cat: "khai-su" },
      { id: "mua-xe", icon: "🚘", name: "Mua / nhận xe", cat: "di-chuyen" },
      { id: "em-be", icon: "👶", name: "Việc liên quan em bé", cat: "gia-dinh" },
      { id: "thi-cu", icon: "🎓", name: "Thi cử / nhập học", cat: "hoc-tap" },
      { id: "nghi-le", icon: "🙏", name: "Nghi lễ gia đình", cat: "gia-dinh" },
      { id: "an-giuong", icon: "🛏", name: "An giường", cat: "xay-dung" },
      { id: "khoi-dong", icon: "🌱", name: "Khởi động dự án", cat: "khai-su" },
      { id: "khac", icon: "📝", name: "Việc khác", cat: "custom" }
    ];
    var EVENT_CATS = { "xay-dung": "Xây dựng / nhà cửa", "hon-nhan": "Hôn nhân / cưới hỏi", "di-chuyen": "Di chuyển / xuất hành", "khai-su": "Khai trương / khởi sự công việc", "gia-dinh": "Việc gia đình / nghi lễ", "hoc-tap": "Học tập / thi cử", "chung": "Nhóm tham khảo chung" };
    var TRUC = ["Kiến","Trừ","Mãn","Bình","Định","Chấp","Phá","Nguy","Thành","Thu","Khai","Bế"];
    var CAT_RULES = {
      "xay-dung": { good: ["Kiến","Định","Khai","Thành"], bad: ["Phá","Nguy","Bế"] },
      "hon-nhan": { good: ["Định","Thành","Mãn","Khai"], bad: ["Phá","Chấp","Bế"] },
      "di-chuyen": { good: ["Khai","Mãn","Trừ","Thành"], bad: ["Bế","Phá","Nguy"] },
      "khai-su": { good: ["Khai","Thành","Mãn","Kiến"], bad: ["Bế","Phá"] },
      "gia-dinh": { good: ["Mãn","Bình","Định","Thành"], bad: ["Phá","Nguy"] },
      "hoc-tap": { good: ["Kiến","Khai","Định","Mãn"], bad: ["Bế","Phá"] },
      "chung": { good: ["Khai","Thành","Định"], bad: ["Phá"] }
    };
    var GODS = [
      { n: "Thanh Long", hd: 1 }, { n: "Minh Đường", hd: 1 }, { n: "Thiên Hình", hd: 0 }, { n: "Chu Tước", hd: 0 },
      { n: "Kim Quỹ", hd: 1 }, { n: "Thiên Đức", hd: 1 }, { n: "Bạch Hổ", hd: 0 }, { n: "Ngọc Đường", hd: 1 },
      { n: "Thiên Lao", hd: 0 }, { n: "Huyền Vũ", hd: 0 }, { n: "Tư Mệnh", hd: 1 }, { n: "Câu Trần", hd: 0 }
    ];
    /* Giờ Hoàng đạo theo Chi của ngày (chỉ số giờ trong bảng GIO) — bảng dân gian cố định */
    var HD_HOURS = [ [0,1,3,6,8,9], [2,3,5,8,10,11], [0,1,4,5,7,10], [0,2,3,6,7,9], [2,4,5,8,9,11], [1,4,6,7,10,11],
                     [0,1,3,6,8,9], [2,3,5,8,10,11], [0,1,4,5,7,10], [0,2,3,6,7,9], [2,4,5,8,9,11], [1,4,6,7,10,11] ];
    var MED_WORDS = ["phẫu thuật", "cấp cứu", "điều trị", "uống thuốc", "khám bệnh", "chữa bệnh", "nội soi", "sinh mổ", "mổ tim", "ghép", "surgery", "bệnh viện", "tiêm thuốc"];
    var dtSel = [], dtEventId = "", dtCompareKeys = [], dtLastScored = [];
    function renderDtPick(){
      var box = $("dtPick"); if (!box) return;
      var sel = (typeof dtSel !== "undefined" && dtSel) ? dtSel : [];
      var html = "";
      if (!people.length) html += '<span class="pick-empty">Chưa có Hồ Sơ Gia Đình — <button type="button" id="dtGoProfiles">tạo hồ sơ</button> hoặc thêm nhanh người bên dưới.</span>';
      else html += people.map(function(p){
        var on = sel.some(function(m){ return m.key === "id:" + p.id; });
        var pr = profileOf(p.dob);
        return '<button type="button" class="pf-chip' + (on ? " on" : "") + '" data-dt-pick="' + p.id + '" aria-pressed="' + on + '"><span class="g" aria-hidden="true">' + pr.zd.glyph + '</span>' + esc(p.name) + ' · ' + esc(relLabel(p)) + '</button>';
      }).join("");
      sel.filter(function(m){ return m.key.indexOf("tmp:") === 0; }).forEach(function(m){
        html += '<span class="pf-chip on">' + esc(m.name) + ' · thêm nhanh <button type="button" data-dt-tmp-del="' + esc(m.key) + '" aria-label="Bỏ ' + esc(m.name) + '" style="background:none;border:none;color:inherit;font:inherit;cursor:pointer;padding:0 2px">✕</button></span>';
      });
      box.innerHTML = html;
      var g = $("dtGoProfiles");
      if (g) g.addEventListener("click", function(){ goToTab("ho-so-gia-dinh"); });
      box.querySelectorAll("[data-dt-pick]").forEach(function(b){
        b.addEventListener("click", function(){
          var p = personById(b.getAttribute("data-dt-pick")); if (!p) return;
          var key = "id:" + p.id;
          if (dtSel.some(function(m){ return m.key === key; })) dtSel = dtSel.filter(function(m){ return m.key !== key; });
          else dtSel.push({ key: key, name: p.name, dob: p.dob });
          renderDtPick();
        });
      });
      box.querySelectorAll("[data-dt-tmp-del]").forEach(function(b){
        b.addEventListener("click", function(){
          dtSel = dtSel.filter(function(m){ return m.key !== b.getAttribute("data-dt-tmp-del"); });
          renderDtPick();
        });
      });
    }
    function renderEvents(){
      var grid = $("evtGrid"); if (!grid) return;
      grid.innerHTML = EVENTS.map(function(e){
        return '<button type="button" class="evt-card' + (dtEventId === e.id ? " on" : "") + '" data-evt="' + e.id + '" aria-pressed="' + (dtEventId === e.id) + '"><span class="ei" aria-hidden="true">' + e.icon + '</span><span class="en2">' + e.name + '</span></button>';
      }).join("");
      grid.querySelectorAll("[data-evt]").forEach(function(b){
        b.addEventListener("click", function(){
          dtEventId = b.getAttribute("data-evt");
          $("dtCustomWrap").hidden = dtEventId !== "khac";
          renderEvents();
          if (dtEventId === "khac") { classifyCustom(); var t = $("dtCustomText"); if (t) t.focus(); }
          var err = $("dtErr"); if (err) err.textContent = "";
        });
      });
    }
    function isMedical(text){
      var t = " " + text.toLowerCase() + " ";
      return MED_WORDS.some(function(w){ return t.indexOf(w) >= 0; });
    }
    function classifyCustom(){
      var inp = $("dtCustomText"); if (!inp) return "khai-su";
      var text = inp.value.trim();
      var med = $("dtMedical"), box = $("dtClassify");
      if (!text) { if (med) med.hidden = true; if (box) box.hidden = true; return null; }
      if (isMedical(text)) { if (med) med.hidden = false; if (box) box.hidden = true; return "medical"; }
      if (med) med.hidden = true;
      var t = " " + text.toLowerCase() + " ";
      var table = [
        ["khai-su", ["studio", "mở quán", "mở cửa hàng", "khai trương", "kinh doanh", "bán hàng", "mở shop", "công ty", "dự án", "quay video", "mở kênh", "bắt đầu việc", "khởi nghiệp"]],
        ["xay-dung", ["nhà", "xây", "sửa", "đất", "phòng", "chuyển nhà", "nhập trạch", "giường", "bếp"]],
        ["hon-nhan", ["cưới", "đám hỏi", "ăn hỏi", "hôn", "đăng ký kết hôn"]],
        ["di-chuyen", ["đi ", "du lịch", "xe", "bay", "chuyển đi", "công tác", "xuất hành", "về quê"]],
        ["hoc-tap", ["thi", "học", "nhập học", "trường", "khóa học", "bằng"]],
        ["gia-dinh", ["bé", "con", "gia đình", "cúng", "giỗ", "lễ", "đầy tháng", "thôi nôi"]]
      ];
      var cat = "chung";
      for (var i = 0; i < table.length; i++) {
        var hit = table[i][1].some(function(kw){ return t.indexOf(kw) >= 0; });
        if (hit) { cat = table[i][0]; break; }
      }
      var sel = $("dtCatSelect");
      if (sel) sel.value = cat;
      var nm = $("dtClassifyName");
      if (nm) nm.textContent = EVENT_CATS[cat];
      if (box) box.hidden = false;
      return cat;
    }
    function dayScore(date, persons, catKey){
      var dd = date.getDate(), mm = date.getMonth() + 1, yy = date.getFullYear();
      var lun = solar2lunar(dd, mm, yy);
      var dc = dayCanChi(dd, mm, yy);
      var chiIdx = CHI.indexOf(dc.chi);
      var pilIdx = -1;
      for (var i = 0; i < 60; i++) if (i % 10 === dc.canIdx && i % 12 === chiIdx) { pilIdx = i; break; }
      var napAm = NAP_AM[Math.floor(pilIdx / 2)];
      var monthChiIdx = (lun.month + 1) % 12;
      var god = GODS[((chiIdx - monthChiIdx - 1) % 12 + 12) % 12];
      var truc = TRUC[((chiIdx - solarMonthBranch(dd,mm,yy)) % 12 + 12) % 12];
      var rules = CAT_RULES[catKey] || CAT_RULES.chung;
      var score = 56, good = [], bad = [];
      if (god.hd) { score += 7; good.push("Ngày Hoàng đạo — thần " + god.n + " trấn giữ."); }
      else { score -= 5; bad.push("Ngày Hắc đạo — thần " + god.n + " (chỉ là một yếu tố, không phải ngày “xấu tuyệt đối”)."); }
      if (rules.good.indexOf(truc) >= 0) { score += 8; good.push("Trực " + truc + " hợp với nhóm việc này theo phép chọn ngày truyền thống."); }
      else if (rules.bad.indexOf(truc) >= 0) { score -= 8; bad.push("Trực " + truc + " ít hợp với nhóm việc này theo phép chọn ngày truyền thống."); }
      else good.push("Trực " + truc + " trung tính với nhóm việc này.");
      persons.forEach(function(per){
        var pr = profileOf(per.dob);
        var zr = zodiacRel(pr.chi, dc.chi);
        if (zr.pts >= 20) { score += 11; good.push("Ngày " + dc.chi + " hòa hợp với tuổi " + pr.chi + " của " + per.name + " (" + zr.label + ")."); }
        else if (zr.pts === 13) { score += 5; good.push("Ngày đồng tuổi " + pr.chi + " với " + per.name + "."); }
        else if (zr.pts <= 2) { score -= 11; bad.push("Ngày " + dc.chi + " xung với tuổi " + pr.chi + " của " + per.name + " (tứ hành xung) — nếu vẫn dùng ngày này, hãy chọn giờ Hoàng đạo và chuẩn bị kỹ hơn."); }
        else score += 2;
        if (EL_SINH[napAm.e] === pr.napAm.e || EL_SINH[pr.napAm.e] === napAm.e) { score += 6; good.push("Nạp âm ngày " + napAm.n + " (" + napAm.e + ") tương sinh với mệnh " + pr.napAm.e + " của " + per.name + "."); }
        else if (EL_KHAC[napAm.e] === pr.napAm.e || EL_KHAC[pr.napAm.e] === napAm.e) { score -= 6; bad.push("Nạp âm ngày (" + napAm.e + ") tương khắc mệnh " + pr.napAm.e + " của " + per.name + " — yếu tố phụ, không nên là lý do duy nhất để đổi ngày."); }
      });
      score = Math.max(30, Math.min(97, score));
      var hours = HD_HOURS[chiIdx].slice(0, 3).map(function(gi){ return "Giờ " + GIO[gi].g + " (" + GIO[gi].t + ")"; });
      return { date: new Date(yy, mm - 1, dd), dd: dd, mm: mm, yy: yy, lun: lun, dc: dc, napAm: napAm, god: god, truc: truc,
        score: score, level: score >= 76 ? 3 : score >= 60 ? 2 : 1, good: good, bad: bad, hours: hours,
        key: yy + "-" + mm + "-" + dd, wd: ["Chủ Nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"][date.getDay()] };
    }
    function lvlStars(l){ return l === 3 ? "✦✦✦" : l === 2 ? "✦✦" : "✦"; }
    function lvlLabel(l){ return l === 3 ? "Rất phù hợp" : l === 2 ? "Khá phù hợp" : "Trung tính / tham khảo"; }
    function dateCardHtml(r, evtLabel){
      var inCmp = dtCompareKeys.indexOf(r.key) >= 0;
      var chiI = CHI.indexOf(r.dc.chi);
      var allHoursHtml = (chiI >= 0 && typeof HD_HOURS !== "undefined") ? HD_HOURS[chiI].map(function(gi){ return "Giờ " + GIO[gi].g + " — " + hourCanChi(r.dc.canIdx, gi) + " (" + GIO[gi].t + ")"; }).join("<br>") : r.hours.map(esc).join("<br>");
      return '<div class="date-card">' +
        '<div class="dc-top"><div><div class="dc-date">' + r.wd + ' · ' + r.dd + '/' + r.mm + '/' + r.yy + '</div>' +
        '<div class="dc-lunar">Âm lịch: ' + r.lun.day + '/' + r.lun.month + (r.lun.leap ? ' nhuận' : '') + '/' + r.lun.year + ' · Ngày ' + r.dc.can + ' ' + r.dc.chi + ' · ' + esc(evtLabel) + '</div></div>' +
        '<div style="text-align:right"><div class="lvl-stars">' + lvlStars(r.level) + '</div><div class="lvl-label">' + lvlLabel(r.level) + '</div></div></div>' +
        '<p class="dc-score" style="margin:.5em 0 0">Điểm tham khảo: <b>' + r.score + '/100</b> · Thần trong ngày: ' + esc(r.god.n) + (r.god.hd ? ' (Hoàng đạo)' : ' (Hắc đạo)') + ' · Trực ' + esc(r.truc) + '</p>' +
        '<p style="font-size:.88rem;color:var(--ink-soft);margin:.4em 0 0">⏰ Giờ Hoàng đạo gợi ý: ' + r.hours.map(esc).join(" · ") + '</p>' +
        (r.good.length ? '<p style="font-size:.88rem;margin:.5em 0 0;color:var(--ok)">✦ Yếu tố thuận:</p><ul>' + r.good.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : "") +
        (r.bad.length ? '<p style="font-size:.88rem;margin:.5em 0 0;color:#f0a08a">✦ Yếu tố kém thuận:</p><ul>' + r.bad.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : "") +
        '<p style="font-size:.88rem;color:var(--ink-soft);margin:.4em 0 0">' + esc(dateExplain(r)) + '</p>' +
        '<div class="dc-more" hidden>' +
          '<p style="font-size:.84rem;color:var(--ink-soft);margin:.2em 0 0"><b style="color:var(--gold-bright)">Khung giờ Hoàng đạo chi tiết:</b><br>' + allHoursHtml + '</p>' +
          '<p style="font-size:.8rem;color:var(--ink-mute);margin:.5em 0 0">Độ đầy đủ dữ liệu: cao — âm lịch, Can Chi ngày, Trực, thần ngày và giờ Hoàng đạo đều tính từ lịch thật (tầng tính toán xác định). Điểm và phần diễn giải chỉ là tham khảo văn hóa, không đảm bảo kết quả của việc.</p>' +
        '</div>' +
        '<div class="card-actions">' +
          '<button type="button" class="icon-btn" data-dt-detail="' + r.key + '">◎ Xem chi tiết</button>' +
          '<button type="button" class="icon-btn" data-dt-save="' + r.key + '">♡ Lưu ngày</button>' +
          '<button type="button" class="icon-btn' + (inCmp ? " on" : "") + '" data-dt-cmp="' + r.key + '">' + (inCmp ? "✓ Đang so sánh" : "⚖ So sánh") + '</button>' +
          '<button type="button" class="icon-btn" data-dt-share="' + r.key + '">↗ Chia sẻ</button>' +
        '</div></div>';
    }
    function dateExplain(r){
      var lead = r.level === 3 ? "Tổng hợp các yếu tố, đây là một trong những ngày hài hòa hơn trong khoảng bạn chọn cho việc này."
        : r.level === 2 ? "Ngày có nhiều yếu tố thuận và một vài điểm cần cân nhắc — hoàn toàn dùng được nếu hợp lịch trình của bạn."
        : "Ngày ở mức trung tính: không có yếu tố nổi bật chống lại việc này; hãy ưu tiên sự thuận tiện thực tế của gia đình.";
      return lead + " Nổi bật nhất: " + (r.good[0] || "các yếu tố trong ngày khá cân bằng.");
    }
    function renderSavedDates(){
      var box = $("dtSavedList"); if (!box) return;
      var saved = mv3Load(MV4.dates, []);
      if (!saved.length) { box.innerHTML = '<p style="color:var(--ink-mute);font-size:.92rem;margin:.2em 0 0">Chưa lưu ngày nào. Bấm “Lưu ngày” ở thẻ kết quả để giữ lại tại đây (khi tính năng lưu đang bật).</p>'; return; }
      box.innerHTML = '<div class="date-grid" style="margin-top:8px">' + saved.map(function(s, i){
        return '<div class="date-card"><div class="dc-date" style="font-size:1.2rem">' + esc(s.dateText) + '</div>' +
          '<div class="dc-lunar">' + esc(s.eventLabel) + ' · Điểm tham khảo ' + s.score + '/100 · ' + lvlLabel(s.level) + '</div>' +
          '<p style="font-size:.86rem;color:var(--ink-soft);margin:.4em 0 0">Cho: ' + esc(s.persons) + '</p>' +
          '<div class="card-actions"><button type="button" class="icon-btn" data-dt-unsave="' + i + '">✕ Bỏ lưu</button></div></div>';
      }).join("") + '</div>';
      box.querySelectorAll("[data-dt-unsave]").forEach(function(b){
        b.addEventListener("click", function(){
          var arr = mv3Load(MV4.dates, []);
          arr.splice(parseInt(b.getAttribute("data-dt-unsave"), 10), 1);
          mv3Save(MV4.dates, arr); renderSavedDates();
        });
      });
    }
    function bindDateCards(scope, evtLabel, personsLabel){
      if (!scope) return;
      scope.querySelectorAll("[data-dt-detail]").forEach(function(b){
        b.addEventListener("click", function(){
          var card = b.closest(".date-card"); if (!card) return;
          var more = card.querySelector(".dc-more"); if (!more) return;
          more.hidden = !more.hidden;
          b.textContent = more.hidden ? "◎ Xem chi tiết" : "◎ Thu gọn";
        });
      });
      scope.querySelectorAll("[data-dt-save]").forEach(function(b){
        b.addEventListener("click", function(){
          var r = dtLastScored.filter(function(x){ return x.key === b.getAttribute("data-dt-save"); })[0];
          if (!r) return;
          if (!mv3Saving()) { var e = $("dtErr"); if (e) e.textContent = "Tính năng lưu đang tắt trong Hồ Sơ Của Tôi — bật lại để lưu ngày."; return; }
          var arr = mv3Load(MV4.dates, []);
          if (!arr.some(function(x){ return x.key === r.key && x.eventLabel === evtLabel; })) {
            arr.unshift({ key: r.key, dateText: r.wd + " " + r.dd + "/" + r.mm + "/" + r.yy, eventLabel: evtLabel, score: r.score, level: r.level, persons: personsLabel });
            mv3Save(MV4.dates, arr.slice(0, 20));
          }
          b.textContent = "✓ Đã lưu"; renderSavedDates();
        });
      });
      scope.querySelectorAll("[data-dt-cmp]").forEach(function(b){
        b.addEventListener("click", function(){
          var k = b.getAttribute("data-dt-cmp");
          if (dtCompareKeys.indexOf(k) >= 0) dtCompareKeys = dtCompareKeys.filter(function(x){ return x !== k; });
          else {
            if (dtCompareKeys.length >= 3) { var e2 = $("dtErr"); if (e2) e2.textContent = "Mỗi lần chỉ so sánh tối đa 3 ngày — bỏ bớt một ngày trong bảng so sánh trước nhé."; return; }
            dtCompareKeys.push(k);
          }
          document.querySelectorAll("[data-dt-cmp]").forEach(function(x){
            var on = dtCompareKeys.indexOf(x.getAttribute("data-dt-cmp")) >= 0;
            x.classList.toggle("on", on); x.textContent = on ? "✓ Đang so sánh" : "⚖ So sánh";
          });
          renderDtCompare(evtLabel);
        });
      });
      scope.querySelectorAll("[data-dt-share]").forEach(function(b){
        b.addEventListener("click", function(){
          var r = dtLastScored.filter(function(x){ return x.key === b.getAttribute("data-dt-share"); })[0];
          if (!r) return;
          shareSummary("📅 Ngày tham khảo cho " + evtLabel + ": " + r.wd + " " + r.dd + "/" + r.mm + "/" + r.yy + " (âm lịch " + r.lun.day + "/" + r.lun.month + ") — điểm tham khảo " + r.score + "/100, " + lvlLabel(r.level).toLowerCase() + ". Giờ Hoàng đạo: " + r.hours.join(", ") + ". Chỉ là tham khảo văn hóa, không đảm bảo kết quả.", $("dtResult"));
        });
      });
    }
    function renderDtCompare(evtLabel){
      var box = $("dtCompareBox"); if (!box) return;
      var rows = dtCompareKeys.map(function(k){ return dtLastScored.filter(function(x){ return x.key === k; })[0]; }).filter(Boolean);
      if (rows.length < 1) { box.classList.remove("show"); box.innerHTML = ""; return; }
      box.classList.add("show");
      function row(label, fn){ return '<tr><td style="color:var(--ink-mute)">' + label + '</td>' + rows.map(function(r){ return '<td>' + fn(r) + '</td>'; }).join("") + '</tr>'; }
      box.innerHTML = '<div class="block" style="margin-top:0"><h3>⚖ So sánh ngày (' + rows.length + '/3)</h3></div>' +
        '<div style="overflow-x:auto"><table class="compare-table"><tr><th></th>' + rows.map(function(r){ return '<th>' + r.dd + '/' + r.mm + '/' + r.yy + '</th>'; }).join("") + '</tr>' +
        row("Mức phù hợp chung", function(r){ return lvlStars(r.level) + " " + lvlLabel(r.level) + " · " + r.score + "/100"; }) +
        row("Âm lịch · Can Chi ngày", function(r){ return r.lun.day + "/" + r.lun.month + " · " + r.dc.can + " " + r.dc.chi; }) +
        row("Thần ngày · Trực", function(r){ return esc(r.god.n) + (r.god.hd ? " (Hoàng đạo)" : " (Hắc đạo)") + " · Trực " + esc(r.truc); }) +
        row("Giờ Hoàng đạo", function(r){ return r.hours.map(esc).join("<br>"); }) +
        row("Điểm thuận", function(r){ return r.good.map(esc).join("<br>") || "—"; }) +
        row("Đánh đổi cần cân nhắc", function(r){ return r.bad.map(esc).join("<br>") || "Không có yếu tố kém thuận đáng kể."; }) +
        '</table></div>' +
        '<p style="font-size:.84rem;color:var(--ink-mute)">So sánh chỉ dựa trên cùng một bộ quy tắc xác định — không ngày nào “đảm bảo” kết quả; hãy chọn ngày hợp cả lịch trình thực tế của gia đình.</p>' +
        '<div class="card-actions"><button type="button" class="icon-btn" id="dtCmpClear">✕ Xóa so sánh</button></div>';
      var cc = $("dtCmpClear");
      if (cc) cc.addEventListener("click", function(){
        dtCompareKeys = [];
        document.querySelectorAll("[data-dt-cmp]").forEach(function(x){ x.classList.remove("on"); x.textContent = "⚖ So sánh"; });
        renderDtCompare(evtLabel);
      });
    }
    function runDateFinder(){
      var err = $("dtErr"); err.textContent = "";
      if (!dtSel.length) { err.textContent = "Hãy chọn ít nhất một người liên quan ở Bước 1."; return; }
      if (!dtEventId) { err.textContent = "Hãy chọn một loại việc ở Bước 2."; return; }
      var evt = EVENTS.filter(function(e){ return e.id === dtEventId; })[0];
      var catKey = evt.cat, evtLabel = evt.name;
      if (evt.id === "khac") {
        var txt = $("dtCustomText").value.trim();
        if (!txt) { err.textContent = "Bạn chọn “Việc khác” — hãy mô tả việc của mình để hệ thống phân loại."; return; }
        if (isMedical(txt)) { err.textContent = "Việc liên quan điều trị / y tế không được chấm điểm tử vi — hãy theo hướng dẫn của bác sĩ và cơ sở y tế."; $("dtMedical").hidden = false; return; }
        catKey = $("dtCatSelect").value || classifyCustom() || "chung";
        evtLabel = "Việc khác: “" + txt + "” (" + EVENT_CATS[catKey] + ")";
      }
      var rangeVal = document.querySelector('input[name="dtRange"]:checked').value;
      var from = new Date(); from.setHours(0, 0, 0, 0);
      var to = new Date(from);
      if (rangeVal === "custom") {
        if (!$("dtFrom").value || !$("dtTo").value) { err.textContent = "Hãy chọn đủ ngày bắt đầu và ngày kết thúc cho khoảng tùy chọn."; return; }
        from = new Date($("dtFrom").value + "T00:00:00");
        to = new Date($("dtTo").value + "T00:00:00");
        if (to < from) { err.textContent = "Ngày kết thúc đang trước ngày bắt đầu — bạn kiểm tra lại nhé."; return; }
      } else to.setDate(to.getDate() + parseInt(rangeVal, 10) - 1);
      var span = Math.round((to - from) / 86400000) + 1;
      if (span > 366) { err.textContent = "Khoảng ngày tối đa 366 ngày — bạn thu hẹp khoảng lại nhé."; return; }
      var personsLabel = dtSel.map(function(p){ return p.name; }).join(", ");
      var personsAnon = tmAnonLabels(dtSel.map(function(p){
        if (p.key && p.key.indexOf("id:") === 0) { var pp = personById(p.key.slice(3)); if (pp) { var rl = relLabel(pp); return (rl && rl !== "Người khác") ? rl : null; } }
        return null;
      })).join(", ");
      var loading = $("dtLoading"), res = $("dtResult");
      loading.hidden = false; res.classList.remove("show"); res.innerHTML = "";
      $("dtCompareBox").classList.remove("show"); $("dtCompareBox").innerHTML = ""; dtCompareKeys = [];
      setTimeout(function(){
        loading.hidden = true;
        var scored = [];
        for (var d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) scored.push(dayScore(new Date(d), dtSel, catKey));
        dtLastScored = scored;
        var countVal = $("dtCount").value;
        var head = '<div class="result-card"><div class="result-name">Ngày Phù Hợp Cho ' + esc(evt.id === "khac" ? "Việc Của Bạn" : evt.name) + '</div>' +
          '<div class="result-sub">' + esc(evtLabel) + ' · Người liên quan: ' + esc(personsLabel) + ' · Khoảng ' + fmtDob(from.getFullYear() + "-" + String(from.getMonth() + 1).padStart(2, "0") + "-" + String(from.getDate()).padStart(2, "0")) + " → " + fmtDob(to.getFullYear() + "-" + String(to.getMonth() + 1).padStart(2, "0") + "-" + String(to.getDate()).padStart(2, "0")) + ' (' + span + ' ngày)</div>' +
          '<p class="center" style="color:var(--ink-mute);font-size:.86rem;max-width:620px;margin:0 auto">Điểm do tầng tính toán xác định chấm từ lịch thật (âm lịch · Can Chi ngày · Hoàng đạo · Trực · quan hệ tuổi · nạp âm · giờ Hoàng đạo) — phần chữ chỉ diễn giải lại các yếu tố đó.</p>';
        if (countVal === "all") {
          var sortedAll = scored.slice();
          var first = sortedAll[0];
          var leadBlanks = (first.date.getDay() + 6) % 7;
          var cells = ["T2","T3","T4","T5","T6","T7","CN"].map(function(x){ return '<div class="cal-dow">' + x + '</div>'; }).join("");
          for (var b = 0; b < leadBlanks; b++) cells += '<div></div>';
          cells += sortedAll.map(function(r, idx){
            return '<button type="button" class="cal-cell lvl' + r.level + '" data-cal-key="' + r.key + '" style="animation-delay:' + Math.min(idx * 25, 1200) + 'ms"><span class="cd">' + r.dd + '/' + r.mm + '</span><span class="cs">' + lvlStars(r.level) + '</span><span class="cl">Âm ' + r.lun.day + '/' + r.lun.month + ' · ' + r.score + 'đ</span></button>';
          }).join("");
          res.innerHTML = head + '<div class="cal-wrap"><div class="cal-grid">' + cells + '</div></div>' +
            '<p style="font-size:.84rem;color:var(--ink-mute);text-align:center">Bấm vào một ngày trong lịch để xem thẻ chi tiết của ngày đó.</p><div id="dtCalDetail"></div></div>';
          res.classList.add("show");
          res.querySelectorAll("[data-cal-key]").forEach(function(c){
            c.addEventListener("click", function(){
              res.querySelectorAll(".cal-cell").forEach(function(x){ x.classList.remove("sel"); });
              c.classList.add("sel");
              var r = dtLastScored.filter(function(x){ return x.key === c.getAttribute("data-cal-key"); })[0];
              var det = $("dtCalDetail");
              if (r && det) { det.innerHTML = '<div class="date-grid" style="grid-template-columns:1fr">' + dateCardHtml(r, evtLabel) + '</div>'; bindDateCards(det, evtLabel, personsLabel); }
            });
          });
        } else {
          var top = scored.slice().sort(function(a, b2){ return b2.score - a.score; }).slice(0, parseInt(countVal, 10));
          res.innerHTML = head + '<div class="date-grid">' + top.map(function(r){ return dateCardHtml(r, evtLabel); }).join("") + '</div>' +
            '<p style="text-align:center;color:var(--ink-mute);font-size:.84rem;margin-top:16px">Chọn tối đa 3 ngày bằng nút “So sánh” ở mỗi thẻ để đặt cạnh nhau. Ngày không lọt top không có nghĩa là xấu — chỉ là ít yếu tố thuận hơn theo bộ quy tắc này.</p></div>';
          res.classList.add("show");
          bindDateCards(res, evtLabel, personsLabel);
        }
        var dtCard = res.querySelector(".result-card");
        if (dtCard) {
          var topTxt = scored.slice().sort(function(a2, b3){ return b3.score - a2.score; }).slice(0, 3).map(function(r){ return r.wd + " " + r.dd + "/" + r.mm + "/" + r.yy + " (" + r.score + "/100 · " + lvlLabel(r.level) + ")"; }).join(" · ");
          var holder5 = document.createElement("div");
          holder5.innerHTML = actionBarHtml({ edit: true, exp: true });
          dtCard.appendChild(holder5);
          bindActionBar(holder5, {
            edit: function(){ var p = document.querySelector("#page-ngay-tot .panel"); if (p) p.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); },
            exp: function(){ shareImage("Xem Ngày Tốt", evtLabel + " · " + personsAnon, ["Các ngày tham khảo nổi bật nhất trong khoảng đã chọn:", topTxt, "Điểm do tầng tính toán xác định chấm từ lịch thật — chỉ là tham khảo văn hóa, không đảm bảo kết quả."], "ngay-tot.png", {}); },
            shareText: "📅 Xem ngày tốt cho " + evtLabel + " — gợi ý tham khảo: " + topTxt + ". Điểm chấm bằng quy tắc lịch xác định, chỉ là tham khảo văn hóa.",
            ask: "Bạn đang xem <b>Kết quả chọn ngày</b> 📅 Bạn muốn ta giải thích vì sao một ngày được xếp hạng cao, hay hướng dẫn so sánh tối đa 3 ngày cạnh nhau bằng nút “So sánh” ở mỗi thẻ?"
          });
        }
        res.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
      }, REDUCED ? 60 : 850);
    }
    (function initDateFinder(){
      var catSel = $("dtCatSelect");
      if (catSel) {
        catSel.innerHTML = Object.keys(EVENT_CATS).map(function(k){ return '<option value="' + k + '">' + EVENT_CATS[k] + '</option>'; }).join("");
        catSel.addEventListener("change", function(){
          var nm = $("dtClassifyName");
          if (nm) nm.textContent = EVENT_CATS[catSel.value];
        });
      }
      var ct = $("dtCustomText");
      if (ct) ct.addEventListener("input", classifyCustom);
      var add = $("dtQAdd");
      if (add) add.addEventListener("click", function(){
        var name = $("dtQName").value.trim(), dob = $("dtQDob").value, err = $("dtErr");
        if (!name || !dob) { if (err) err.textContent = "Thêm nhanh cần họ tên và ngày sinh."; return; }
        dtSel.push({ key: "tmp:" + name + "|" + dob + "|" + Date.now(), name: name, dob: dob });
        $("dtQName").value = ""; $("dtQDob").value = "";
        if (err) err.textContent = "";
        renderDtPick();
      });
      document.querySelectorAll('input[name="dtRange"]').forEach(function(r){
        r.addEventListener("change", function(){
          $("dtCustomRange").hidden = document.querySelector('input[name="dtRange"]:checked').value !== "custom";
        });
      });
      var run = $("dtRun");
      if (run) run.addEventListener("click", runDateFinder);
      renderEvents(); renderDtPick(); renderSavedDates();
    })();

    /* ---------- Wizard Đặt Tên Cho Bé (3 bước) ---------- */
    (function initWizard(){
      var form = $("babyForm"); if (!form) return;
      var current = 1;
      function showPane(n){
        current = n;
        form.querySelectorAll(".wiz-pane").forEach(function(p){ p.hidden = parseInt(p.getAttribute("data-wiz"), 10) !== n; });
        form.querySelectorAll(".wiz-step").forEach(function(s){
          var sn = parseInt(s.getAttribute("data-wizstep"), 10);
          s.classList.toggle("on", sn === n);
          s.classList.toggle("done", sn < n);
        });
        var panel = form.closest(".panel") || form;
        panel.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
      }
      function checkedLabels(sel){
        return Array.prototype.map.call(document.querySelectorAll(sel + " input:checked"), function(i){ return i.parentElement.textContent.trim(); });
      }
      function buildReview(){
        var box = $("babyReview"); if (!box) return;
        var g = document.querySelector('input[name="bGender"]:checked');
        var gl = g ? g.parentElement.textContent.trim() : "—";
        var parts = document.querySelector('input[name="bParts"]:checked').value;
        var styles = checkedLabels("#bStyles"), means = checkedLabels("#bMeanings");
        box.innerHTML = "<b>Xem lại trước khi tạo gợi ý</b><ul>" +
          "<li>Họ của bé: <b>" + esc($("bSurname").value.trim() || "—") + "</b>" + ($("bMiddle").value.trim() ? " · Tên đệm mong muốn: <b>" + esc($("bMiddle").value.trim()) + "</b>" : " · Tên đệm: để hệ thống gợi ý") + "</li>" +
          "<li>Giới tính: <b>" + esc(gl) + "</b> · Tên gồm <b>" + parts + " thành phần</b></li>" +
          ($("bDob").value ? "<li>Ngày sinh / dự sinh: <b>" + fmtDob($("bDob").value) + "</b> — dùng cho ghi chú con giáp / ngũ hành tham khảo" + ($("bTime").value ? " · Giờ sinh: <b>" + esc($("bTime").value) + "</b>" : "") + "</li>" : "<li>Chưa nhập ngày sinh / dự sinh — gợi ý vẫn đầy đủ, chỉ thiếu ghi chú con giáp / ngũ hành.</li>") +
          "<li>Bố: <b>" + esc($("bFather").value.trim() || "—") + "</b> · Mẹ: <b>" + esc($("bMother").value.trim() || "—") + "</b> (tên chính của bé sẽ tránh trùng tên bố / mẹ)</li>" +
          "<li>Phong cách: <b>" + esc(styles.join(", ") || "Không giới hạn") + "</b></li>" +
          "<li>Ý nghĩa mong muốn: <b>" + esc(means.join(", ") || "Không giới hạn") + "</b></li>" +
          ($("bInclude").value.trim() ? "<li>Chữ muốn có: <b>" + esc($("bInclude").value.trim()) + "</b></li>" : "") +
          ($("bExclude").value.trim() ? "<li>Tên loại trừ: <b>" + esc($("bExclude").value.trim()) + "</b></li>" : "") +
          "</ul><p style='margin:.2em 0 0'>Bấm nút bên dưới để xem 24 gợi ý đầu, rồi chọn Xem thêm để mở rộng danh sách. Ý nghĩa là gợi ý biên soạn; cách hiểu tên còn tùy cả cụm tên và mong muốn gia đình. Cần sửa gì, cứ quay lại bước trước — không mất dữ liệu đã nhập.</p>";
      }
      form.querySelectorAll("[data-wiz-next]").forEach(function(b){
        b.addEventListener("click", function(){
          var to = parseInt(b.getAttribute("data-wiz-next"), 10);
          if (to >= 2 && !$("bSurname").value.trim()) {
            $("bSurnameErr").textContent = "Hãy nhập họ của bé để tạo tên đầy đủ.";
            showPane(1); $("bSurname").focus(); return;
          }
          if (to === 3) buildReview();
          showPane(to);
        });
      });
      form.querySelectorAll("[data-wiz-back]").forEach(function(b){
        b.addEventListener("click", function(){ showPane(parseInt(b.getAttribute("data-wiz-back"), 10)); });
      });
      form.addEventListener("submit", function(){
        var lm = $("babyLoadingMsg");
        if (lm) lm.textContent = "Đang tìm những cái tên mang ý nghĩa đẹp...";
        setTimeout(function(){
          var res = $("babyResult");
          if (res && res.classList.contains("show") && !res.querySelector("[data-ra]")) {
            var card = res.querySelector(".result-card");
            if (card) {
              var holder = document.createElement("div");
              holder.innerHTML = actionBarHtml({ save: false, exp: false, edit: true });
              card.appendChild(holder);
              var picks = window.__babyPicks || [];
              bindActionBar(holder, {
                edit: function(){ form.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); var sn = $("bSurname"); if (sn) sn.focus({ preventScroll: true }); },
                shareText: "👶 Gợi ý tên cho bé: " + picks.slice(0, 5).map(function(p){ return p.full; }).join(", ") + "… (điểm âm điệu / ý nghĩa chỉ là tham khảo văn hóa).",
                ask: "Bạn đang ở khu vực <b>Đặt Tên Cho Bé</b> 👶 Bạn muốn ưu tiên <b>ý nghĩa</b>, <b>âm điệu</b> hài hòa với họ, hay <b>phong cách</b> tên? Bấm “So sánh” ở tối đa 3 thẻ tên để đặt cạnh nhau trước khi chốt."
              });
            }
          }
        }, 800);
      });
    })();

    /* ---------- Thanh hành động cho Lá Số / Tương Hợp / Tarot (dùng lại nút xuất ảnh sẵn có) ---------- */
    (function legacyActionBars(){
      document.addEventListener("submit", function(){
        setTimeout(function(){
          [["oracleResult", "exportLaSo", "☾ Lá số của bạn đã sẵn sàng — bạn muốn lưu vào hồ sơ, xuất ảnh chia sẻ, hay hỏi Tiểu Tiên Nữ về phần nào chưa rõ?"],
           ["compatResult", "exportCompat", "💞 Kết quả tương hợp đã sẵn sàng — điểm số chỉ là tham khảo diễn giải; điều làm nên một cặp đôi vẫn là cách hai người đối xử với nhau mỗi ngày."]].forEach(function(t){
            var res = $(t[0]);
            if (res && res.classList.contains("show") && !res.querySelector("[data-ra]")) {
              var card = res.querySelector(".result-card"); if (!card) return;
              var holder = document.createElement("div");
              holder.innerHTML = actionBarHtml({ save: false, exp: true, edit: true });
              card.appendChild(holder);
              bindActionBar(holder, {
                edit: function(){ var f = $(t[0] === "oracleResult" ? "oracleForm" : "compatForm"); if (f) f.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); },
                exp: function(){ var b = $(t[1]); if (b) b.click(); },
                shareText: t[0] === "oracleResult" ? "Kết quả tại Thiên Mệnh: Hồ sơ ngày sinh của Người 1 — nội dung tham khảo, giải trí theo quan niệm truyền thống." : "Kết quả tại Thiên Mệnh: Tương hợp đôi lứa Người 1 ↔ Người 2 — nội dung tham khảo, giải trí theo quan niệm truyền thống.",
                ask: t[2]
              });
            }
          });
        }, 140);
      }, true);
      ["draw1", "draw3", "drawCeltic"].forEach(function(id){
        var b = $(id); if (!b) return;
        b.addEventListener("click", function(){
          setTimeout(function(){
            var tm = $("tarotMeaning");
            if (tm && tm.classList.contains("show") && !tm.querySelector("[data-ra]") && typeof lastDraw !== "undefined" && lastDraw) {
              var holder = document.createElement("div");
              holder.style.cssText = "max-width:820px;margin:6px auto 0";
              holder.innerHTML = actionBarHtml({ save: false, exp: true, edit: "↺ Tới khu rút bài" });
              tm.appendChild(holder);
              bindActionBar(holder, {
                edit: function(){ var c = document.querySelector(".tarot-controls"); if (c) c.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" }); },
                exp: function(){ if (typeof exportTarotImage === "function") exportTarotImage(lastDraw); },
                shareText: "🃏 Trải bài Tarot của mình tại Thiên Mệnh: " + lastDraw.cards.map(function(dn){ return dn.card.en + (dn.reversed ? " (ngược)" : ""); }).join(", ") + " — luận giải chỉ mang tính tham khảo, giải trí.",
                ask: "🃏 Bạn vừa trải bài xong — bạn muốn ta hướng dẫn đọc các lá theo vị trí, hay giải thích riêng một lá xuôi / ngược nào?"
              });
            }
          }, 1750);
        });
      });
    })();

    /* ---------- Tiểu Tiên Nữ V2: hiểu thêm module mới ---------- */
    var fairyAnswerV1 = fairyAnswer;
    fairyAnswer = function(text){
      var q = text.toLowerCase();
      function go(tab, label){ return ' <br><button type="button" class="btn ghost small" data-fairy-go="' + tab + '" style="margin-top:8px">→ ' + label + '</button>'; }
      function answer(html){
        fairyState("thinking");
        var think = fairySay('<span class="think-dots"><i></i><i></i><i></i></span> Tiểu Tiên Nữ đang ngẫm…');
        setTimeout(function(){
          if (think) think.remove();
          fairyState("talking");
          fairySay(html);
          fairyLog.querySelectorAll("[data-fairy-go]").forEach(function(b){
            if (b.__bound) return; b.__bound = true;
            b.addEventListener("click", function(){ fairyNav(b.getAttribute("data-fairy-go")); closeFairy(); });
          });
          setTimeout(function(){ fairyState("success"); setTimeout(resetFairyIdle, 1600); }, 500);
        }, 600);
      }
      if (q.indexOf("gia đình") >= 0 || q.indexOf("gia dinh") >= 0 || q.indexOf("cả nhà") >= 0) {
        answer("Tương hợp gia đình 👪 Chọn 2–10 thành viên (từ Hồ Sơ Gia Đình hoặc thêm nhanh), rồi xem <b>bản đồ chòm sao gia đình</b>: đường vàng là hòa hợp nổi bật, tím là bổ trợ, xanh dương là êm đềm, san hô là cần thêm thấu hiểu — không cặp nào bị gọi là “xấu” cả. Bấm vào đường nối hoặc ô ma trận để xem chi tiết từng cặp." + go("gia-dinh", "Mở Tương hợp gia đình") + go("ho-so-gia-dinh", "Mở Hồ sơ gia đình"));
      } else if (q.indexOf("ngày tốt") >= 0 || q.indexOf("ngay tot") >= 0 || q.indexOf("chọn ngày") >= 0 || q.indexOf("xem ngày") >= 0 || q.indexOf("cát nhật") >= 0) {
        answer("Xem ngày tốt 📅 Công thức là <b>Người + Việc + Khoảng ngày</b>. Ngày được chấm bằng quy tắc xác định từ lịch thật — âm lịch, Can Chi ngày, ngày Hoàng đạo, Trực, quan hệ tuổi và giờ Hoàng đạo — chứ không ai “đoán” ngày đẹp cả. Việc riêng cứ gõ vào mục “Việc khác”, hệ thống sẽ nói rõ đã phân loại vào nhóm nào để bạn sửa nếu chưa đúng." + go("ngay-tot", "Mở Xem Ngày Tốt"));
      } else if (q.indexOf("hồ sơ") >= 0 || q.indexOf("người thân") >= 0) {
        answer("Hồ Sơ Gia Đình 👨‍👩‍👧 Lưu Bố, Mẹ, vợ / chồng, các con… một lần tại đó — Lá Số, Tương Hợp, Đặt Tên và Xem Ngày Tốt đều có ô “dùng hồ sơ đã lưu” để điền sẵn. Dữ liệu chỉ nằm trên thiết bị này khi bạn chủ động lưu." + go("ho-so-gia-dinh", "Mở Hồ sơ gia đình"));
      } else {
        fairyAnswerV1(text);
      }
    };

    /* ---------- FAQ bổ sung + tìm kiếm bổ sung + chân trang ---------- */
    FAQ.push(
      { cat: "10 · Hồ Sơ & Tương Hợp Gia Đình", items: [
        { q: "Hồ Sơ Gia Đình khác gì Hồ Sơ Của Tôi?", a: "Hồ Sơ Gia Đình lưu thông tin từng người thân (tên, quan hệ, ngày / giờ sinh) để mọi công cụ dùng lại. Hồ Sơ Của Tôi là nơi quản lý chung: bật / tắt lưu trữ, xem các mục đã lưu và xóa toàn bộ dữ liệu trên thiết bị.", go: "ho-so-gia-dinh", gl: "Mở Hồ Sơ Gia Đình" },
        { q: "Bản đồ chòm sao gia đình đọc thế nào?", a: "Mỗi thành viên là một ngôi sao; đường nối màu vàng = hòa hợp nổi bật, tím = bổ trợ, xanh dương = êm đềm / trung tính, san hô = cần thêm thấu hiểu. Bấm vào đường nối hoặc ô trong ma trận để xem chi tiết cặp: giao tiếp, nhịp cảm xúc, nâng đỡ, nếp sống, ma sát và gợi ý hiểu nhau.", go: "gia-dinh", gl: "Xem tương hợp gia đình" },
        { q: "Một cặp điểm thấp có nghĩa là không hợp nhau?", a: "Không. Điểm là chỉ số tham khảo / diễn giải theo phép đối chiếu truyền thống. Trang không bao giờ gắn nhãn ai là “xấu” hay “không hợp” — mọi cặp đều kèm điểm mạnh, điểm khác biệt và gợi ý cụ thể để thấu hiểu nhau hơn.", go: "gia-dinh", gl: "Thử bản đồ gia đình" } ] },
      { cat: "11 · Xem Ngày Tốt", items: [
        { q: "Ngày tốt được chấm bằng cách nào — có phải AI đoán không?", a: "Không. Tầng tính toán hoàn toàn xác định: ngày âm lịch & Can Chi ngày (thuật toán thiên văn Việt Nam), ngày Hoàng đạo / Hắc đạo và thần trong ngày, Trực của ngày so với nhóm việc, quan hệ con giáp của ngày với tuổi từng người liên quan, nạp âm ngày với bản mệnh, và giờ Hoàng đạo trong ngày. Phần chữ chỉ diễn giải lại các yếu tố đó.", go: "ngay-tot", gl: "Mở Xem Ngày Tốt" },
        { q: "Việc của tôi không có trong danh sách thì sao?", a: "Chọn “Việc khác” và mô tả việc của bạn. Hệ thống phân loại vào nhóm gần nhất, hiển thị rõ “Chúng tôi đã phân loại việc này thành: …” và cho bạn đổi nhóm trước khi chấm — không bao giờ tự đoán ngầm.", go: "ngay-tot", gl: "Thử việc khác" },
        { q: "Có chọn ngày cho phẫu thuật / điều trị được không?", a: "Không. Thời điểm điều trị cần được quyết định theo hướng dẫn của bác sĩ và cơ sở y tế — trang không chấm điểm tử vi cho việc chữa bệnh và sẽ hiện cảnh báo này ngay khi bạn nhập việc liên quan y tế.", go: "ngay-tot", gl: "Đọc thêm tại Xem Ngày Tốt" },
        { q: "Ngày điểm thấp có phải ngày xấu không?", a: "Không. Thang 3 mức chỉ là “Rất phù hợp / Khá phù hợp / Trung tính – tham khảo” trong phạm vi bộ quy tắc truyền thống. Một ngày trung tính vẫn hoàn toàn có thể là lựa chọn tốt nhất theo lịch trình thực tế của gia đình bạn.", go: "ngay-tot", gl: "Tìm ngày cho việc của bạn" } ] }
    );
    renderFaq("");
    (function extraSearch(){
      var input = $("globalSearch"), results = $("searchResults");
      if (!input || !results) return;
      input.addEventListener("input", function(){
        if (!results.classList.contains("show")) return;
        var q = input.value.trim().toLowerCase(); if (!q) return;
        var adds = [];
        if (q.indexOf("ngày") >= 0 || q.indexOf("ngay") >= 0 || q.indexOf("cưới") >= 0 || q.indexOf("khai trương") >= 0 || q.indexOf("động thổ") >= 0)
          adds.push({ g: "📅", t: "Xem Ngày Tốt · Lịch Cát Nhật", s: "Người + Việc + Khoảng ngày — chấm bằng quy tắc lịch xác định", tab: "ngay-tot" });
        if (q.indexOf("gia đình") >= 0 || q.indexOf("gia dinh") >= 0 || q.indexOf("cả nhà") >= 0)
          adds.push({ g: "👪", t: "Tương Hợp Gia Đình", s: "Bản đồ chòm sao 2–10 thành viên + ma trận từng cặp", tab: "gia-dinh" });
        if (q.indexOf("hồ sơ") >= 0 || q.indexOf("người thân") >= 0 || q.indexOf("gia đình") >= 0)
          adds.push({ g: "👨‍👩‍👧", t: "Hồ Sơ Gia Đình", s: "Lưu người thân một lần, dùng cho mọi công cụ", tab: "ho-so-gia-dinh" });
        adds.forEach(function(a){
          var b = document.createElement("button");
          b.type = "button"; b.className = "search-item";
          b.innerHTML = '<span class="si-g" aria-hidden="true">' + a.g + '</span><span><span class="si-t">' + esc(a.t) + '</span><span class="si-s">' + esc(a.s) + '</span></span>';
          b.addEventListener("click", function(){ results.classList.remove("show"); results.innerHTML = ""; input.value = ""; goToTab(a.tab); });
          results.appendChild(b);
        });
      });
    })();
    (function extraFooter(){
      var foot = document.querySelector("footer.site"); if (!foot) return;
      var div = document.createElement("div"); div.className = "foot-links";
      div.innerHTML = '<button type="button" data-foot-go="ngay-tot">📅 Xem Ngày Tốt</button><button type="button" data-foot-go="gia-dinh">👪 Tương hợp gia đình</button><button type="button" data-foot-go="ho-so-gia-dinh">👨‍👩‍👧 Hồ sơ gia đình</button>';
      foot.appendChild(div);
      div.querySelectorAll("[data-foot-go]").forEach(function(b){ b.addEventListener("click", function(){ goToTab(b.getAttribute("data-foot-go")); }); });
    })();
    /* Hộp “kết quả V4 đã lưu” trong Hồ Sơ Của Tôi, làm mới mỗi lần renderProfile chạy */
    function renderV4SavedBox(){
      var grid = $("profileGrid"); if (!grid) return;
      var box = $("v4SavedBox");
      if (!box) {
        box = document.createElement("div");
        box.id = "v4SavedBox";
        box.style.cssText = "max-width:900px;margin:14px auto 0";
        var anchor = $("famProfileBox");
        if (anchor) anchor.insertAdjacentElement("afterend", box);
        else grid.insertAdjacentElement("afterend", box);
      }
      var fam = mv3Load(MV4.famResults, []), dates = mv3Load(MV4.dates, []);
      box.innerHTML = '<div class="info-box"><h4>👪 Tương hợp gia đình &amp; 📅 Ngày đã lưu</h4>' +
        (fam.length ? '<p style="margin:.2em 0 .4em;color:var(--ink-soft);font-size:.92rem"><b>Kết quả gia đình:</b></p><ul>' + fam.slice(0, 5).map(function(f){ return '<li>' + esc(f.members) + ' — tổng hòa ' + f.overall + '/100 (' + esc(f.when) + ')</li>'; }).join("") + '</ul>' : '<p style="margin:.2em 0;color:var(--ink-mute);font-size:.92rem">Chưa lưu kết quả tương hợp gia đình nào.</p>') +
        (dates.length ? '<p style="margin:.5em 0 .4em;color:var(--ink-soft);font-size:.92rem"><b>Ngày tốt đã lưu:</b></p><ul>' + dates.slice(0, 5).map(function(d){ return '<li>' + esc(d.dateText) + ' — ' + esc(d.eventLabel) + ' (' + d.score + '/100)</li>'; }).join("") + '</ul>' : '<p style="margin:.2em 0;color:var(--ink-mute);font-size:.92rem">Chưa lưu ngày tốt nào.</p>') +
        '</div>';
    }
    var renderProfileV3 = renderProfile;
    renderProfile = function(){ renderProfileV3(); refreshFamProfileBox(); renderV4SavedBox(); };
    renderV4SavedBox();
    updateFairyContext();
    
