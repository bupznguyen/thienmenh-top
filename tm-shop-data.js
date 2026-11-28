/* Selected in the signed-in Shopee Affiliate UI on 20/10/2026.
   Ratings/prices are snapshots, not live data or quality certification.
   Materials in seller titles have not been independently authenticated. */
(function(){
 'use strict';
 var rows=[
 ['18592781394','Mèo bông Hoàng Thượng','Một người bạn mềm mại','qua',95000,5,'3k+','661775111','4LKHqreyYE','vn-11134207-820l4-mhu1v0mw74037a.webp','','Tình cảm','Trang trí','Thú nhồi bông hình mèo theo mô tả người bán. Kiểm tra kích thước, chất liệu, đường may và hướng dẫn vệ sinh; không mặc định phù hợp cho trẻ dưới 3 tuổi.'],
 ['46918857063','Chậu sen đá phối · 12cm','Một góc xanh làm quà','cay',79000,5,'6','177406539','4fx8FYK1G0','vn-11134207-81ztc-mu03isjio8p33c.webp','Mộc Hỏa','Gia đạo','Để bàn','Người bán mô tả chậu sen đá phối size 12cm kèm tag và túi; hỏi rõ cây thật, giống, chậu và phụ kiện thực nhận. Mới hiển thị 6 lượt bán khi tuyển chọn. Cần nơi đủ sáng và hướng dẫn chăm sóc; không phải cây đặt góc tối nào cũng sống tốt.'],
 ['22378844622','Vòng hạt sắc tím','Sắc tím dịu dàng','vong',82500,4.9,'630','783576315','1Lgg9JXN0S','sg-11134201-7r9bn-ll53x7fad8kbb2.webp','Hỏa Thổ','Bình an','Đeo tay','Người bán gọi là thạch anh tím; chưa xác thực đá tự nhiên. Hỏi cỡ hạt, vòng tay và ảnh thật trước khi chọn.'],
 ['48610316947','Vòng dây đá Đồng Tâm','Một lời chúc đồng hành','vong',72000,5,'625','1231083004','AKbUrwKSgA','vn-11134207-81ztc-mo3ry9lenh1d3c.webp','','Tình cảm','Đeo tay','Nhiều lựa chọn theo mô tả người bán; kiểm tra đúng màu, loại hạt, kích thước và hộp đi kèm. Không phải dụng cụ dự đoán Tarot.'],
 ['50807473248','Vòng bản hẹ sắc xanh · LTPT5','Duyson Gems','vong',708900,4.9,'1k+','117947208','1BIYywiWU','vn-11134207-81ztc-mqirvek7ihhrba.webp','Mộc Hỏa','Công việc','Đeo tay','Người bán ghi thạch anh màu xanh liền khối; Thiên Mệnh chưa kiểm chứng vật liệu. Đo ni vòng và hỏi thông tin xử lý màu, kiểm định nếu có.'],
 ['40351165550','Vòng bản hẹ sắc hồng · LTPT4','Duyson Gems','vong',800000,4.8,'1k+','117947208','Lo8xcgXzS','vn-11134207-81ztc-mqms8lndm5ts22.webp','Hỏa Thổ','Tình cảm','Đeo tay','Người bán ghi thạch anh hồng nguyên khối; cần đối chiếu ảnh thật, ni vòng và chính sách đổi trả. Không mặc định có chứng thư kiểm định.'],
 ['42184742923','Vòng ngũ sắc thổ cẩm','Lam Tịnh Viên','vong',83000,4.8,'335','1716209114','4B0r4uWWsk','vn-11134207-81ztc-mthzpmqovtoh30.webp','Kim Mộc Thủy Hỏa Thổ','Bình an','Đeo tay','Dây ngũ sắc phối hạt; kiểm tra cỡ và loại hạt ở phiên bản chọn.'],
 ['47500732097','Vòng chỉ đỏ phối hai viên đá','Kimbada','vong',112000,4.8,'873','1649772641','3LRk5QdZqf','sg-11134201-824i2-mpwzzmeu5o9b98.webp','Hỏa Thổ','Tình cảm','Đeo tay','Dây đỏ handmade phối hai viên đá theo mô tả người bán.'],
 ['25866473431','Vòng hồng phối hạt · KC19_03','KILIG CHARM','vong',99000,4.8,'1k+','60007268','80DZe2T7EB','sg-11134201-824gw-mpv17t63ngun40.webp','Hỏa Thổ','Tình cảm','Đeo tay','Người bán ghi size mảnh 14cm; đối chiếu cổ tay và chất liệu trước khi mua.'],
 ['4661221031','Vòng mắt hổ nâu đỏ','Ngọc Quý','vong',240000,4.9,'1k+','22664923','5VWEfp67AT','vn-11134201-7ra0g-m8yf4d0cc5mv2a.webp','Hỏa Thổ','Công việc','Đeo tay','Màu nâu đỏ theo tên sản phẩm; yêu cầu ảnh thật và thông tin xử lý đá nếu cần.'],
 ['17844664927','Tỳ Hưu & Thiềm Thừ đế xoay','Nhiều phiên bản','linh',280000,5,'394','42158686','6AlvSjGsdn','sg-11134201-23020-5b1t76udadnv0d.webp','','Tài lộc','Để bàn','Người bán mô tả chất liệu poly; kiểm tra đúng tượng, màu và kích thước.'],
 ['8019829758','Cặp Tỳ Hưu như ý màu đồng vàng','Tượng trang trí','linh',580000,4.9,'56','46350490','2BFmhPUTXp','5b5ace0881590e61ee01a94078cae09f.webp','Kim Thổ','Tài lộc','Để nhà','Người bán ghi đồng vàng nguyên chất; Thiên Mệnh chưa kiểm chứng chất liệu.'],
 ['52459788985','Mèo thần tài gốm sứ vẫy tay','Nhiều mẫu lựa chọn','linh',537635,5,'1k+','1772713820','5LCoTIm0xs','vn-11134207-81ztc-mnpkl744o7ic6e.webp','','Tài lộc','Để bàn','Người bán ghi gốm sứ và nhiều mẫu; kiểm tra kích thước, nguồn điện, phụ kiện kèm theo.'],
 ['23439447045','Thiềm Thừ trắng xanh','Tượng nhỏ trang trí','linh',200000,5,'12','325143383','8AWzqkjT5V','vn-11134207-81ztc-mmt2d8nm9fd167.webp','Kim Mộc Thủy','Tài lộc','Để bàn','Tên người bán ghi “Đá CT”; cần hỏi rõ loại vật liệu, không mặc định là ngọc tự nhiên.'],
 ['23705816672','Cây kim tiền vàng mô hình','Một góc nhà ấm áp','cay',69000,5,'283','134399486','113pJQDccV','vn-11134207-7r98o-lrjnd1cmpimx39.webp','Kim Thổ','Công việc','Để bàn','Mô hình cây màu vàng, không phải cây sống; kiểm tra kích thước và đế.'],
 ['26610331839','Cây tài lộc sắc vàng','Quà tặng tân gia','cay',241020,5,'43','1253939693','3B8JtQ9mXB','vn-11134207-7r98o-lzt1nnqobbyl0f.webp','Kim Thổ','Gia đạo','Để nhà','Cây trang trí màu vàng; chất liệu và kích thước cần đối chiếu phiên bản trên Shopee.'],
 ['21891690669','Cây kim tiền vàng để bàn','Cam Homeware','cay',50000,5,'','64465198','7VHJ3OA7zH','vn-11134207-7ras8-mc1umtplg3ua7a.webp','Kim Thổ','Công việc','Để bàn','Mô hình cây trang trí; kiểm tra ảnh thật, kích thước và phụ kiện của phiên bản chọn.'],
 ['26169840788','Cây sắc vàng & mèo may mắn','Bamboo','cay',200000,4.9,'651','1335820243','BUiK6tx84','vn-11134207-820l4-mhlnifix7ev658.webp','Kim Thổ','Gia đạo','Để bàn','Theo người bán là cây phối đá và tượng mèo; loại đá chưa được Thiên Mệnh kiểm chứng.'],
 ['28886957294','Móc khóa cỏ bốn lá kèm tag','Quà tặng Sango','phu',9900,4.8,'50k+','535670297','9KixEo2Lhw','sg-11134201-7rauf-ma98jj62s3b2c0.webp','Mộc Hỏa','Bình an','Treo túi','Móc khóa biểu tượng cỏ bốn lá; xem mẫu tag, vật liệu và số lượng được bán.'],
 ['47353888769','Móc khóa mèo, cỏ & hoa sen','Nhiều mẫu · nlp','phu',9900,4.8,'10k+','535670297','113pJUmNAx','vn-11134207-81ztc-mtavboxktji872.webp','','Tình cảm','Treo túi','Móc khóa mica nhiều mẫu; kiểm tra giá tính cho một chiếc hay một cặp.'],
 ['50218241149','Móc khóa Lân cử động','Một lời chúc nhỏ','phu',25000,5,'915','1187880777','4LKHHd09Mg','vn-11134207-81ztc-mtdmpob8ts7bc2.webp','','Bình an','Treo túi','Phụ kiện hình Lân có chi tiết chuyển động; kiểm tra độ bền và kích thước móc.'],
 ['46907185339','Móc khóa chuông gió cỏ bốn lá','Quà tặng trang trí','phu',15000,4.8,'2k+','644531287','6q1cGE3lMn','vn-11134207-81ztc-mlrlsaegbpxfbc.webp','Mộc Hỏa','Tình cảm','Treo túi','Dây treo hình chuông gió và cỏ bốn lá; kiểm tra mẫu, chiều dài và chất liệu.']
 ];

 /* Gift tags: occasions + recipients per product id — used by Shop gift filters
    and by the gift suggestions at the end of compatibility results.
    These are editorial gift ideas, not compatibility requirements. */
 var GIFT={
 '18592781394':[['Sinh nhật','Valentine','Kỷ niệm','Noel'],['Người thương','Vợ/Chồng','Bạn bè','Anh chị em']],
 '46918857063':[['Sinh nhật','Tân gia','8/3','20/10'],['Mẹ','Bạn bè','Đồng nghiệp','Gia đình']],
 '22378844622':[['Sinh nhật','8/3','20/10','Noel'],['Người thương','Vợ/Chồng','Mẹ','Bạn bè']],
 '48610316947':[['Valentine','Kỷ niệm','Sinh nhật','Noel'],['Người thương','Vợ/Chồng']],
 '50807473248':[['Sinh nhật'],['Đồng nghiệp','Bạn bè','Anh chị em']],
 '40351165550':[['Valentine','Kỷ niệm','8/3','20/10','Sinh nhật'],['Người thương','Vợ/Chồng','Mẹ']],
 '42184742923':[['Tết','Sinh nhật','Vu Lan','Mừng thọ'],['Bố','Mẹ','Gia đình','Bạn bè']],
 '47500732097':[['Valentine','Kỷ niệm','Sinh nhật'],['Người thương','Vợ/Chồng','Bạn bè']],
 '25866473431':[['8/3','20/10','Sinh nhật','Valentine'],['Người thương','Mẹ','Bạn bè','Anh chị em']],
 '4661221031':[['Sinh nhật','Khai trương'],['Bố','Đồng nghiệp','Anh chị em']],
 '17844664927':[['Khai trương','Tân gia','Tết'],['Bố','Đồng nghiệp','Gia đình']],
 '8019829758':[['Tân gia','Tết','Mừng thọ'],['Bố','Mẹ','Gia đình']],
 '52459788985':[['Khai trương','Tân gia'],['Đồng nghiệp','Gia đình','Bạn bè']],
 '23439447045':[['Khai trương','Tân gia','Sinh nhật'],['Đồng nghiệp','Bạn bè','Gia đình']],
 '23705816672':[['Khai trương','Tết'],['Đồng nghiệp','Bạn bè']],
 '26610331839':[['Tân gia','Tết','Mừng thọ','Vu Lan'],['Bố','Mẹ','Gia đình']],
 '21891690669':[['Khai trương','Sinh nhật'],['Đồng nghiệp','Bạn bè']],
 '26169840788':[['Tân gia','Tết','Vu Lan'],['Mẹ','Gia đình','Bố']],
 '28886957294':[['Sinh nhật','Noel'],['Bạn bè','Anh chị em','Đồng nghiệp']],
 '47353888769':[['Sinh nhật','Valentine','Noel'],['Người thương','Bạn bè','Anh chị em']],
 '50218241149':[['Tết','Sinh nhật'],['Bạn bè','Anh chị em']],
 '46907185339':[['Sinh nhật','20/10','8/3'],['Bạn bè','Anh chị em','Mẹ']]
 };
 window.TM_SHOP_PRODUCTS=rows.map(function(r){return {id:r[0],name:r[1],subtitle:r[2],category:r[3],price:r[4],rating:r[5],sales:r[6],productUrl:'https://shopee.vn/product/'+r[7]+'/'+r[0],affiliateUrl:'https://s.shopee.vn/'+r[8],image:'shop-assets/'+r[9],sourceImage:'https://down-tx-vn.img.susercontent.com/'+r[9],elements:r[10]?r[10].split(' '):[],purpose:r[11],kind:r[12],spec:r[13],checked:'20/10/2026',occasions:(GIFT[r[0]]||[[],[]])[0],recipients:(GIFT[r[0]]||[[],[]])[1]};});
})();
