/* Thiên Mệnh Tử Vi engine. Adapted from doanguyen/lasotuvi (MIT).
 * Pinned upstream: ace8379a3ea033674e8a9096f5b98a9e2041eace.
 * See third-party/lasotuvi-LICENSE.txt and tu-vi-quy-uoc/ for conventions.
 * Reference internals use Tý=1; public palace indexes use Tý=0. */
(function(global){'use strict';
var VERSION='1.0.0-vn',CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
var CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
var PALACES=['Mệnh','Phụ Mẫu','Phúc Đức','Điền Trạch','Quan Lộc','Nô Bộc','Thiên Di','Tật Ách','Tài Bạch','Tử Tức','Phu Thê','Huynh Đệ'];
var CUC_NAMES={2:'Thủy nhị cục',3:'Mộc tam cục',4:'Kim tứ cục',5:'Thổ ngũ cục',6:'Hỏa lục cục'};
function mod(n,b){return ((n%b)+b)%b;}
function dichCung(c){for(var i=1;i<arguments.length;i++)c+=arguments[i];return mod(c-1,12)+1;}
function timTuVi(c,d){var q=Math.ceil(d/c),r=q*c-d;return dichCung(3,q-1,r%2?-r:r);}
function timTrangSinh(c){return {2:9,3:12,4:6,5:9,6:3}[c];}
function timHoaLinh(y,h,g,a){var bases=y%4===3?[2,4]:y%4===1?[3,11]:y%4===2?[11,4]:[10,11];var dir=g*a;return [dichCung(bases[0],dir*(h-1)),dichCung(bases[1],-dir*(h-1))];}
function timThienKhoi(s){return [null,2,1,12,10,8,1,8,7,6,4][s];}
function timThienQuanThienPhuc(s){return [[null,8,5,6,3,4,10,12,10,11,7][s],[null,10,9,1,12,4,3,7,6,7,6][s]];}
function timCoThan(y){return y===12||y<=2?3:y<=5?6:y<=8?9:12;}
function timThienMa(y){return [6,3,12,9][y%4];}
function timPhaToai(y){return [6,10,2][y%3];}
function timTriet(s){var p=[null,9,7,5,3,1,9,7,5,3,1][s];return [p,p+1];}
function timLuuTru(s){return [[null,10,11,8,5,6,7,9,4,12,3][s],[null,6,7,1,6,7,9,3,7,10,11][s]];}
var catalog={"saoTuVi": {"id": 1, "name": "Tử Vi", "element": "O", "major": true, "stage": false}, "saoLiemTrinh": {"id": 2, "name": "Liêm Trinh", "element": "H", "major": true, "stage": false}, "saoThienDong": {"id": 3, "name": "Thiên Đồng", "element": "T", "major": true, "stage": false}, "saoVuKhuc": {"id": 4, "name": "Vũ Khúc", "element": "K", "major": true, "stage": false}, "saoThaiDuong": {"id": 5, "name": "Thái Dương", "element": "H", "major": true, "stage": false}, "saoThienCo": {"id": 6, "name": "Thiên Cơ", "element": "M", "major": true, "stage": false}, "saoThienPhu": {"id": 7, "name": "Thiên Phủ", "element": "O", "major": true, "stage": false}, "saoThaiAm": {"id": 8, "name": "Thái Âm", "element": "T", "major": true, "stage": false}, "saoThamLang": {"id": 9, "name": "Tham Lang", "element": "T", "major": true, "stage": false}, "saoCuMon": {"id": 10, "name": "Cự Môn", "element": "T", "major": true, "stage": false}, "saoThienTuong": {"id": 11, "name": "Thiên Tướng", "element": "T", "major": true, "stage": false}, "saoThienLuong": {"id": 12, "name": "Thiên Lương", "element": "M", "major": true, "stage": false}, "saoThatSat": {"id": 13, "name": "Thất Sát", "element": "K", "major": true, "stage": false}, "saoPhaQuan": {"id": 14, "name": "Phá Quân", "element": "T", "major": true, "stage": false}, "saoThaiTue": {"id": 15, "name": "Thái Tuế", "element": "H", "major": false, "stage": false}, "saoThieuDuong": {"id": 16, "name": "Thiếu Dương", "element": "H", "major": false, "stage": false}, "saoTangMon": {"id": 17, "name": "Tang Môn", "element": "M", "major": false, "stage": false}, "saoThieuAm": {"id": 18, "name": "Thiếu Âm", "element": "T", "major": false, "stage": false}, "saoQuanPhu3": {"id": 19, "name": "Quan Phù", "element": "H", "major": false, "stage": false}, "saoTuPhu": {"id": 20, "name": "Tử Phù", "element": "K", "major": false, "stage": false}, "saoTuePha": {"id": 21, "name": "Tuế Phá", "element": "H", "major": false, "stage": false}, "saoLongDuc": {"id": 22, "name": "Long Đức", "element": "T", "major": false, "stage": false}, "saoBachHo": {"id": 23, "name": "Bạch Hổ", "element": "K", "major": false, "stage": false}, "saoPhucDuc": {"id": 24, "name": "Phúc Đức", "element": "O", "major": false, "stage": false}, "saoDieuKhach": {"id": 25, "name": "Điếu Khách", "element": "H", "major": false, "stage": false}, "saoTrucPhu": {"id": 26, "name": "Trực Phù", "element": "K", "major": false, "stage": false}, "saoLocTon": {"id": 27, "name": "Lộc Tồn", "element": "O", "major": false, "stage": false}, "saoBacSy": {"id": 109, "name": "Bác Sỹ", "element": "T", "major": false, "stage": false}, "saoLucSi": {"id": 28, "name": "Lực Sĩ", "element": "H", "major": false, "stage": false}, "saoThanhLong": {"id": 29, "name": "Thanh Long", "element": "T", "major": false, "stage": false}, "saoTieuHao": {"id": 30, "name": "Tiểu Hao", "element": "H", "major": false, "stage": false}, "saoTuongQuan": {"id": 31, "name": "Tướng Quân", "element": "M", "major": false, "stage": false}, "saoTauThu": {"id": 32, "name": "Tấu Thư", "element": "K", "major": false, "stage": false}, "saoPhiLiem": {"id": 33, "name": "Phi Liêm", "element": "H", "major": false, "stage": false}, "saoHyThan": {"id": 34, "name": "Hỷ Thần", "element": "H", "major": false, "stage": false}, "saoBenhPhu": {"id": 35, "name": "Bệnh Phù", "element": "O", "major": false, "stage": false}, "saoDaiHao": {"id": 36, "name": "Đại Hao", "element": "H", "major": false, "stage": false}, "saoPhucBinh": {"id": 37, "name": "Phục Binh", "element": "H", "major": false, "stage": false}, "saoQuanPhu2": {"id": 38, "name": "Quan Phù", "element": "H", "major": false, "stage": false}, "saoTrangSinh": {"id": 39, "name": "Tràng Sinh", "element": "T", "major": false, "stage": true}, "saoMocDuc": {"id": 40, "name": "Mộc Dục", "element": "T", "major": false, "stage": true}, "saoQuanDoi": {"id": 41, "name": "Quan Đới", "element": "K", "major": false, "stage": true}, "saoLamQuan": {"id": 42, "name": "Lâm Quan", "element": "K", "major": false, "stage": true}, "saoDeVuong": {"id": 43, "name": "Đế Vượng", "element": "K", "major": false, "stage": true}, "saoSuy": {"id": 44, "name": "Suy", "element": "T", "major": false, "stage": true}, "saoBenh": {"id": 45, "name": "Bệnh", "element": "H", "major": false, "stage": true}, "saoTu": {"id": 46, "name": "Tử", "element": "H", "major": false, "stage": true}, "saoMo": {"id": 47, "name": "Mộ", "element": "O", "major": false, "stage": true}, "saoTuyet": {"id": 48, "name": "Tuyệt", "element": "O", "major": false, "stage": true}, "saoThai": {"id": 49, "name": "Thai", "element": "O", "major": false, "stage": true}, "saoDuong": {"id": 50, "name": "Dưỡng", "element": "M", "major": false, "stage": true}, "saoDaLa": {"id": 51, "name": "Đà La", "element": "K", "major": false, "stage": false}, "saoKinhDuong": {"id": 52, "name": "Kình Dương", "element": "K", "major": false, "stage": false}, "saoDiaKhong": {"id": 53, "name": "Địa Không", "element": "H", "major": false, "stage": false}, "saoDiaKiep": {"id": 54, "name": "Địa Kiếp", "element": "H", "major": false, "stage": false}, "saoLinhTinh": {"id": 55, "name": "Linh Tinh", "element": "H", "major": false, "stage": false}, "saoHoaTinh": {"id": 56, "name": "Hỏa Tinh", "element": "H", "major": false, "stage": false}, "saoVanXuong": {"id": 57, "name": "Văn Xương", "element": "K", "major": false, "stage": false}, "saoVanKhuc": {"id": 58, "name": "Văn Khúc", "element": "T", "major": false, "stage": false}, "saoThienKhoi": {"id": 59, "name": "Thiên Khôi", "element": "H", "major": false, "stage": false}, "saoThienViet": {"id": 60, "name": "Thiên Việt", "element": "H", "major": false, "stage": false}, "saoTaPhu": {"id": 61, "name": "Tả Phù", "element": "O", "major": false, "stage": false}, "saoHuuBat": {"id": 62, "name": "Hữu Bật", "element": "O", "major": false, "stage": false}, "saoLongTri": {"id": 63, "name": "Long Trì", "element": "T", "major": false, "stage": false}, "saoPhuongCac": {"id": 64, "name": "Phượng Các", "element": "O", "major": false, "stage": false}, "saoTamThai": {"id": 65, "name": "Tam Thai", "element": "M", "major": false, "stage": false}, "saoBatToa": {"id": 66, "name": "Bát Tọa", "element": "T", "major": false, "stage": false}, "saoAnQuang": {"id": 67, "name": "Ân Quang", "element": "M", "major": false, "stage": false}, "saoThienQuy": {"id": 68, "name": "Thiên Quý", "element": "O", "major": false, "stage": false}, "saoThienKhoc": {"id": 69, "name": "Thiên Khốc", "element": "T", "major": false, "stage": false}, "saoThienHu": {"id": 70, "name": "Thiên Hư", "element": "T", "major": false, "stage": false}, "saoThienDuc": {"id": 71, "name": "Thiên Đức", "element": "H", "major": false, "stage": false}, "saoNguyetDuc": {"id": 72, "name": "Nguyệt Đức", "element": "H", "major": false, "stage": false}, "saoThienHinh": {"id": 73, "name": "Thiên Hình", "element": "H", "major": false, "stage": false}, "saoThienRieu": {"id": 74, "name": "Thiên Riêu", "element": "T", "major": false, "stage": false}, "saoThienY": {"id": 75, "name": "Thiên Y", "element": "T", "major": false, "stage": false}, "saoQuocAn": {"id": 76, "name": "Quốc Ấn", "element": "O", "major": false, "stage": false}, "saoDuongPhu": {"id": 77, "name": "Đường Phù", "element": "M", "major": false, "stage": false}, "saoDaoHoa": {"id": 78, "name": "Đào Hoa", "element": "M", "major": false, "stage": false}, "saoHongLoan": {"id": 79, "name": "Hồng Loan", "element": "T", "major": false, "stage": false}, "saoThienHy": {"id": 80, "name": "Thiên Hỷ", "element": "T", "major": false, "stage": false}, "saoThienGiai": {"id": 81, "name": "Thiên Giải", "element": "H", "major": false, "stage": false}, "saoDiaGiai": {"id": 82, "name": "Địa Giải", "element": "O", "major": false, "stage": false}, "saoGiaiThan": {"id": 83, "name": "Giải Thần", "element": "M", "major": false, "stage": false}, "saoThaiPhu": {"id": 84, "name": "Thai Phụ", "element": "K", "major": false, "stage": false}, "saoPhongCao": {"id": 85, "name": "Phong Cáo", "element": "O", "major": false, "stage": false}, "saoThienTai": {"id": 86, "name": "Thiên Tài", "element": "O", "major": false, "stage": false}, "saoThienTho": {"id": 87, "name": "Thiên Thọ", "element": "O", "major": false, "stage": false}, "saoThienThuong": {"id": 88, "name": "Thiên Thương", "element": "O", "major": false, "stage": false}, "saoThienSu": {"id": 89, "name": "Thiên Sứ", "element": "T", "major": false, "stage": false}, "saoThienLa": {"id": 90, "name": "Thiên La", "element": "O", "major": false, "stage": false}, "saoDiaVong": {"id": 91, "name": "Địa Võng", "element": "O", "major": false, "stage": false}, "saoHoaKhoa": {"id": 92, "name": "Hóa Khoa", "element": "T", "major": false, "stage": false}, "saoHoaQuyen": {"id": 93, "name": "Hóa Quyền", "element": "T", "major": false, "stage": false}, "saoHoaLoc": {"id": 94, "name": "Hóa Lộc", "element": "M", "major": false, "stage": false}, "saoHoaKy": {"id": 95, "name": "Hóa Kỵ", "element": "T", "major": false, "stage": false}, "saoCoThan": {"id": 96, "name": "Cô Thần", "element": "O", "major": false, "stage": false}, "saoQuaTu": {"id": 97, "name": "Quả Tú", "element": "O", "major": false, "stage": false}, "saoThienMa": {"id": 98, "name": "Thiên Mã", "element": "H", "major": false, "stage": false}, "saoPhaToai": {"id": 99, "name": "Phá Toái", "element": "H", "major": false, "stage": false}, "saoThienQuan": {"id": 100, "name": "Thiên Quan", "element": "H", "major": false, "stage": false}, "saoThienPhuc": {"id": 101, "name": "Thiên Phúc", "element": "H", "major": false, "stage": false}, "saoLuuHa": {"id": 102, "name": "Lưu Hà", "element": "T", "major": false, "stage": false}, "saoThienTru": {"id": 103, "name": "Thiên Trù", "element": "O", "major": false, "stage": false}, "saoKiepSat": {"id": 104, "name": "Kiếp Sát", "element": "H", "major": false, "stage": false}, "saoHoaCai": {"id": 105, "name": "Hoa Cái", "element": "K", "major": false, "stage": false}, "saoVanTinh": {"id": 106, "name": "Văn Tinh", "element": "H", "major": false, "stage": false}, "saoDauQuan": {"id": 107, "name": "Đẩu Quân", "element": "H", "major": false, "stage": false}, "saoThienKhong": {"id": 108, "name": "Thiên Không", "element": "T", "major": false, "stage": false}};
var brightness={"1": ["Tử vi", "B", "Đ", "M", "B", "V", "M", "M", "Đ", "M", "B", "V", "B"], "2": ["Liêm trinh", "V", "Đ", "V", "H", "M", "H", "V", "Đ", "V", "H", "M", "H"], "3": ["Thiên đồng", "V", "H", "M", "Đ", "H", "Đ", "H", "H", "M", "H", "H", "Đ"], "4": ["Vũ khúc", "V", "M", "V", "Đ", "M", "H", "V", "M", "V", "Đ", "M", "H"], "5": ["Thái dương", "H", "Đ", "V", "V", "V", "M", "M", "Đ", "H", "H", "H", "H"], "6": ["Thiên cơ", "Đ", "Đ", "H", "M", "M", "V", "Đ", "Đ", "V", "M", "M", "H"], "8": ["Thái âm", "V", "Đ", "H", "H", "H", "H", "H", "Đ", "V", "M", "M", "M"], "9": ["Tham lang", "H", "M", "Đ", "H", "V", "H", "H", "M", "Đ", "H", "V", "H"], "10": ["Cự môn", "V", "H", "V", "M", "H", "H", "V", "H", "Đ", "M", "H", "Đ"], "11": ["Thiên tướng", "V", "Đ", "M", "H", "V", "Đ", "V", "Đ", "M", "H", "V", "Đ"], "12": ["Thiên lương", "V", "Đ", "V", "V", "M", "H", "M", "Đ", "V", "H", "M", "H"], "13": ["Thất sát", "M", "Đ", "M", "H", "H", "V", "M", "Đ", "M", "H", "H", "V"], "14": ["Phá quân", "M", "V", "H", "H", "Đ", "H", "M", "V", "H", "H", "Đ", "H"], "51": ["Đà la", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H"], "52": ["Kình dương", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H"], "55": ["Linh tinh", "H", "H", "Đ", "Đ", "Đ", "Đ", "Đ", "H", "H", "H", "H", "H"], "56": ["Hỏa tinh", "H", "H", "Đ", "Đ", "Đ", "Đ", "Đ", "H", "H", "H", "H", "H"], "57": ["Văn xương", "H", "Đ", "H", "Đ", "H", "Đ", "H", "Đ", "H", "H", "Đ", "Đ"], "58": ["Văn khúc", "H", "Đ", "H", "Đ", "H", "Đ", "H", "Đ", "H", "H", "Đ", "Đ"], "53": ["Địa không", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ"], "54": ["Địa kiếp", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ", "H", "H", "Đ"], "95": ["Hóa kỵ", null, "Đ", null, null, "Đ", null, null, "Đ", null, null, "Đ", null], "36": ["Đại hao", null, null, "Đ", "Đ", null, null, null, null, "Đ", "Đ", null, null], "30": ["Tiểu Hao", null, null, "Đ", "Đ", null, null, null, null, "Đ", "Đ", null, null], "69": ["Thiên khốc", "Đ", "Đ", null, "Đ", null, null, "Đ", "Đ", null, "Đ", null, null], "70": ["Thiên hư", "Đ", "Đ", null, "Đ", null, null, "Đ", "Đ", null, "Đ", null, null], "98": ["Thiên mã", null, null, "Đ", null, null, "Đ", null, null, null, null, null, null], "73": ["Thiên Hình", null, null, "Đ", "Đ", null, null, null, null, "Đ", "Đ", null, null], "74": ["Thiên riêu", null, null, "Đ", "Đ", null, null, null, null, null, "Đ", "Đ", null]};
var classes=[[null, 2, 2, 6, 6, 3, 3, 5, 5, 4, 4, 6, 6], [null, 6, 6, 5, 5, 4, 4, 3, 3, 2, 2, 5, 5], [null, 5, 5, 3, 3, 2, 2, 4, 4, 6, 6, 3, 3], [null, 3, 3, 4, 4, 6, 6, 2, 2, 5, 5, 4, 4], [null, 4, 4, 2, 2, 5, 5, 6, 6, 3, 3, 2, 2], [null, 2, 2, 6, 6, 3, 3, 5, 5, 4, 4, 6, 6], [null, 6, 6, 5, 5, 4, 4, 3, 3, 2, 2, 5, 5], [null, 5, 5, 3, 3, 2, 2, 4, 4, 6, 6, 3, 3], [null, 3, 3, 4, 4, 6, 6, 2, 2, 5, 5, 4, 4], [null, 4, 4, 2, 2, 5, 5, 6, 6, 3, 3, 2, 2]];
var saoTuVi=catalog.saoTuVi;
var saoLiemTrinh=catalog.saoLiemTrinh;
var saoThienDong=catalog.saoThienDong;
var saoVuKhuc=catalog.saoVuKhuc;
var saoThaiDuong=catalog.saoThaiDuong;
var saoThienCo=catalog.saoThienCo;
var saoThienPhu=catalog.saoThienPhu;
var saoThaiAm=catalog.saoThaiAm;
var saoThamLang=catalog.saoThamLang;
var saoCuMon=catalog.saoCuMon;
var saoThienTuong=catalog.saoThienTuong;
var saoThienLuong=catalog.saoThienLuong;
var saoThatSat=catalog.saoThatSat;
var saoPhaQuan=catalog.saoPhaQuan;
var saoThaiTue=catalog.saoThaiTue;
var saoThieuDuong=catalog.saoThieuDuong;
var saoTangMon=catalog.saoTangMon;
var saoThieuAm=catalog.saoThieuAm;
var saoQuanPhu3=catalog.saoQuanPhu3;
var saoTuPhu=catalog.saoTuPhu;
var saoTuePha=catalog.saoTuePha;
var saoLongDuc=catalog.saoLongDuc;
var saoBachHo=catalog.saoBachHo;
var saoPhucDuc=catalog.saoPhucDuc;
var saoDieuKhach=catalog.saoDieuKhach;
var saoTrucPhu=catalog.saoTrucPhu;
var saoLocTon=catalog.saoLocTon;
var saoBacSy=catalog.saoBacSy;
var saoLucSi=catalog.saoLucSi;
var saoThanhLong=catalog.saoThanhLong;
var saoTieuHao=catalog.saoTieuHao;
var saoTuongQuan=catalog.saoTuongQuan;
var saoTauThu=catalog.saoTauThu;
var saoPhiLiem=catalog.saoPhiLiem;
var saoHyThan=catalog.saoHyThan;
var saoBenhPhu=catalog.saoBenhPhu;
var saoDaiHao=catalog.saoDaiHao;
var saoPhucBinh=catalog.saoPhucBinh;
var saoQuanPhu2=catalog.saoQuanPhu2;
var saoTrangSinh=catalog.saoTrangSinh;
var saoMocDuc=catalog.saoMocDuc;
var saoQuanDoi=catalog.saoQuanDoi;
var saoLamQuan=catalog.saoLamQuan;
var saoDeVuong=catalog.saoDeVuong;
var saoSuy=catalog.saoSuy;
var saoBenh=catalog.saoBenh;
var saoTu=catalog.saoTu;
var saoMo=catalog.saoMo;
var saoTuyet=catalog.saoTuyet;
var saoThai=catalog.saoThai;
var saoDuong=catalog.saoDuong;
var saoDaLa=catalog.saoDaLa;
var saoKinhDuong=catalog.saoKinhDuong;
var saoDiaKhong=catalog.saoDiaKhong;
var saoDiaKiep=catalog.saoDiaKiep;
var saoLinhTinh=catalog.saoLinhTinh;
var saoHoaTinh=catalog.saoHoaTinh;
var saoVanXuong=catalog.saoVanXuong;
var saoVanKhuc=catalog.saoVanKhuc;
var saoThienKhoi=catalog.saoThienKhoi;
var saoThienViet=catalog.saoThienViet;
var saoTaPhu=catalog.saoTaPhu;
var saoHuuBat=catalog.saoHuuBat;
var saoLongTri=catalog.saoLongTri;
var saoPhuongCac=catalog.saoPhuongCac;
var saoTamThai=catalog.saoTamThai;
var saoBatToa=catalog.saoBatToa;
var saoAnQuang=catalog.saoAnQuang;
var saoThienQuy=catalog.saoThienQuy;
var saoThienKhoc=catalog.saoThienKhoc;
var saoThienHu=catalog.saoThienHu;
var saoThienDuc=catalog.saoThienDuc;
var saoNguyetDuc=catalog.saoNguyetDuc;
var saoThienHinh=catalog.saoThienHinh;
var saoThienRieu=catalog.saoThienRieu;
var saoThienY=catalog.saoThienY;
var saoQuocAn=catalog.saoQuocAn;
var saoDuongPhu=catalog.saoDuongPhu;
var saoDaoHoa=catalog.saoDaoHoa;
var saoHongLoan=catalog.saoHongLoan;
var saoThienHy=catalog.saoThienHy;
var saoThienGiai=catalog.saoThienGiai;
var saoDiaGiai=catalog.saoDiaGiai;
var saoGiaiThan=catalog.saoGiaiThan;
var saoThaiPhu=catalog.saoThaiPhu;
var saoPhongCao=catalog.saoPhongCao;
var saoThienTai=catalog.saoThienTai;
var saoThienTho=catalog.saoThienTho;
var saoThienThuong=catalog.saoThienThuong;
var saoThienSu=catalog.saoThienSu;
var saoThienLa=catalog.saoThienLa;
var saoDiaVong=catalog.saoDiaVong;
var saoHoaKhoa=catalog.saoHoaKhoa;
var saoHoaQuyen=catalog.saoHoaQuyen;
var saoHoaLoc=catalog.saoHoaLoc;
var saoHoaKy=catalog.saoHoaKy;
var saoCoThan=catalog.saoCoThan;
var saoQuaTu=catalog.saoQuaTu;
var saoThienMa=catalog.saoThienMa;
var saoPhaToai=catalog.saoPhaToai;
var saoThienQuan=catalog.saoThienQuan;
var saoThienPhuc=catalog.saoThienPhuc;
var saoLuuHa=catalog.saoLuuHa;
var saoThienTru=catalog.saoThienTru;
var saoKiepSat=catalog.saoKiepSat;
var saoHoaCai=catalog.saoHoaCai;
var saoVanTinh=catalog.saoVanTinh;
var saoDauQuan=catalog.saoDauQuan;
var saoThienKhong=catalog.saoThienKhong;
function int(n,min,max,label){if(!Number.isInteger(n)||n<min||n>max)throw new RangeError(label+' không hợp lệ');}
function fromLunar(input){
 if(!input||typeof input!=='object')throw new TypeError('Thiếu dữ liệu ngày sinh');
 var nn=input.day,tt=input.month,nnnn=input.year,gioSinh=input.hourIndex+1,gioiTinh=input.gender==='Nam'?1:-1;
 int(nn,1,30,'Ngày âm lịch');int(tt,1,12,'Tháng âm lịch');int(nnnn,1800,2199,'Năm âm lịch');
 if(input.gender!=='Nam'&&input.gender!=='Nữ')throw new RangeError('Chọn Nam hoặc Nữ theo quy tắc an sao');
 if(input.leap!==undefined&&input.leap!==false&&input.leap!==true&&input.leap!==0&&input.leap!==1)throw new RangeError('Cờ tháng nhuận không hợp lệ');
 var leapRule=input.leapRule===undefined?'same-month':input.leapRule;
 if(!['same-month','split-month'].includes(leapRule))throw new RangeError('Quy ước tháng nhuận không hợp lệ');
 var effectiveMonth=tt;
 if(input.leap&&leapRule==='split-month'&&nn>15)effectiveMonth=tt%12+1;
 tt=effectiveMonth;
 var canNam=mod(nnnn-4,10)+1,chiNam=mod(nnnn-4,12)+1,amDuongNamSinh=canNam%2?1:-1;
 if(input.hourIndex===null||input.hourIndex===undefined)return {version:VERSION,complete:false,reason:'unknown-hour',gender:input.gender,lunar:{day:nn,month:input.month,year:nnnn,leap:!!input.leap},yearStem:CAN[canNam-1],yearBranch:CHI[chiNam-1],palaces:[],conventions:{leapRule:leapRule}};
 int(input.hourIndex,0,11,'Giờ sinh');
 var menh=dichCung(3,tt-1,-gioSinh+1),than=dichCung(3,tt-1,gioSinh-1),cucSo=classes[canNam-1][menh],amDuongNamNu=gioiTinh*amDuongNamSinh;
 var cells=Array.from({length:12},function(_,i){var off=mod(i-(menh-1),12),age=cucSo+mod((i-(menh-1))*amDuongNamNu,12)*10;return {index:i,branch:CHI[i],stem:CAN[mod((canNam-1)%5*2+2+mod(i-2,12),10)],name:PALACES[off],body:i===than-1,stars:[],tuan:false,triet:false,decade:{from:age,to:age+9}};});
 var diaBan={cungMenh:menh,cungThan:than,cungNoboc:dichCung(menh,5),cungTatAch:dichCung(menh,7),nhapSao:function(p){for(var i=1;i<arguments.length;i++){var s=arguments[i],b=brightness[s.id];cells[p-1].stars.push({id:s.id,name:s.name,element:s.element,major:s.major,stage:s.stage,brightness:b?b[p]:null});}},nhapTuan:function(a,b){cells[a-1].tuan=true;cells[b-1].tuan=true;},nhapTriet:function(a,b){cells[a-1].triet=true;cells[b-1].triet=true;}};
 var cuc=cucSo,thienCan=Array.from({length:11},function(_,s){return {vitriDiaBan:[null,3,4,6,7,6,7,9,10,12,1][s]};});

var amDuongNamNu,ketThucTuan,viTriAnQuang,viTriBachHo,viTriBatToa,viTriBenh,viTriBenhPhu,viTriCoThan,viTriCuMon,viTriDaLa,viTriDaiHao,viTriDaoHoa,viTriDauQuan,viTriDeVuong,viTriDiaGiai,viTriDiaKhong,viTriDiaKiep,viTriDiaVong,viTriDieuKhach,viTriDuong,viTriDuongPhu,viTriHoaCai,viTriHoaKhoa,viTriHoaKy,viTriHoaLoc,viTriHoaQuyen,viTriHoaTinh,viTriHongLoan,viTriHuuBat,viTriHyThan,viTriKiepSat,viTriKinhDuong,viTriLamQuan,viTriLiemTrinh,viTriLinhTinh,viTriLocTon,viTriLongDuc,viTriLongTri,viTriLucSi,viTriLuuHa,viTriMo,viTriMocDuc,viTriPhaQuan,viTriPhaToai,viTriPhiLiem,viTriPhongCao,viTriPhucBinh,viTriPhucDuc,viTriPhuongCac,viTriQuaTu,viTriQuanDoi,viTriQuanPhu2,viTriQuanPhu3,viTriQuocAn,viTriSuy,viTriTaPhu,viTriTamThai,viTriTangMon,viTriTauThu,viTriThai,viTriThaiAm,viTriThaiPhu,viTriThaiTue,viTriThamLang,viTriThanhLong,viTriThatSat,viTriThienCo,viTriThienDong,viTriThienGiai,viTriThienHinh,viTriThienHu,viTriThienHy,viTriThienKhoc,viTriThienKhoi,viTriThienLa,viTriThienLuong,viTriThienMa,viTriThienPhu,viTriThienPhuc,viTriThienQuan,viTriThienQuy,viTriThienRieu,viTriThienSu,viTriThienTai,viTriThienTho,viTriThienThuong,viTriThienTru,viTriThienTuong,viTriThienViet,viTriThieuAm,viTriThieuDuong,viTriTieuHao,viTriTrangSinh,viTriTriet1,viTriTriet2,viTriTrucPhu,viTriTu,viTriTuPhu,viTriTuVi,viTriTuan1,viTriTuan2,viTriTuePha,viTriTuongQuan,viTriTuyet,viTriVanKhuc,viTriVanTinh,viTriVanXuong,viTriVuKhuc,vitriThaiDuong;
viTriTuVi=timTuVi(cucSo,nn);
diaBan.nhapSao(viTriTuVi,saoTuVi);
viTriLiemTrinh=dichCung(viTriTuVi,4);
diaBan.nhapSao(viTriLiemTrinh,saoLiemTrinh);
viTriThienDong=dichCung(viTriTuVi,7);
diaBan.nhapSao(viTriThienDong,saoThienDong);
viTriVuKhuc=dichCung(viTriTuVi,8);
diaBan.nhapSao(viTriVuKhuc,saoVuKhuc);
vitriThaiDuong=dichCung(viTriTuVi,9);
diaBan.nhapSao(vitriThaiDuong,saoThaiDuong);
viTriThienCo=dichCung(viTriTuVi,11);
diaBan.nhapSao(viTriThienCo,saoThienCo);
viTriThienPhu=dichCung(3,(3-viTriTuVi));
diaBan.nhapSao(viTriThienPhu,saoThienPhu);
viTriThaiAm=dichCung(viTriThienPhu,1);
diaBan.nhapSao(viTriThaiAm,saoThaiAm);
viTriThamLang=dichCung(viTriThienPhu,2);
diaBan.nhapSao(viTriThamLang,saoThamLang);
viTriCuMon=dichCung(viTriThienPhu,3);
diaBan.nhapSao(viTriCuMon,saoCuMon);
viTriThienTuong=dichCung(viTriThienPhu,4);
diaBan.nhapSao(viTriThienTuong,saoThienTuong);
viTriThienLuong=dichCung(viTriThienPhu,5);
diaBan.nhapSao(viTriThienLuong,saoThienLuong);
viTriThatSat=dichCung(viTriThienPhu,6);
diaBan.nhapSao(viTriThatSat,saoThatSat);
viTriPhaQuan=dichCung(viTriThienPhu,10);
diaBan.nhapSao(viTriPhaQuan,saoPhaQuan);
viTriLocTon=thienCan[canNam]["vitriDiaBan"];
diaBan.nhapSao(viTriLocTon,saoLocTon,saoBacSy);
amDuongNamNu=(gioiTinh*amDuongNamSinh);
viTriLucSi=dichCung(viTriLocTon,(1*amDuongNamNu));
diaBan.nhapSao(viTriLucSi,saoLucSi);
viTriThanhLong=dichCung(viTriLocTon,(2*amDuongNamNu));
diaBan.nhapSao(viTriThanhLong,saoThanhLong);
viTriTieuHao=dichCung(viTriLocTon,(3*amDuongNamNu));
diaBan.nhapSao(viTriTieuHao,saoTieuHao);
viTriTuongQuan=dichCung(viTriLocTon,(4*amDuongNamNu));
diaBan.nhapSao(viTriTuongQuan,saoTuongQuan);
viTriTauThu=dichCung(viTriLocTon,(5*amDuongNamNu));
diaBan.nhapSao(viTriTauThu,saoTauThu);
viTriPhiLiem=dichCung(viTriLocTon,(6*amDuongNamNu));
diaBan.nhapSao(viTriPhiLiem,saoPhiLiem);
viTriHyThan=dichCung(viTriLocTon,(7*amDuongNamNu));
diaBan.nhapSao(viTriHyThan,saoHyThan);
viTriBenhPhu=dichCung(viTriLocTon,(8*amDuongNamNu));
diaBan.nhapSao(viTriBenhPhu,saoBenhPhu);
viTriDaiHao=dichCung(viTriLocTon,(9*amDuongNamNu));
diaBan.nhapSao(viTriDaiHao,saoDaiHao);
viTriPhucBinh=dichCung(viTriLocTon,(10*amDuongNamNu));
diaBan.nhapSao(viTriPhucBinh,saoPhucBinh);
viTriQuanPhu2=dichCung(viTriLocTon,(11*amDuongNamNu));
diaBan.nhapSao(viTriQuanPhu2,saoQuanPhu2);
viTriThaiTue=chiNam;
diaBan.nhapSao(viTriThaiTue,saoThaiTue);
viTriThieuDuong=dichCung(viTriThaiTue,1);
diaBan.nhapSao(viTriThieuDuong,saoThieuDuong,saoThienKhong);
viTriTangMon=dichCung(viTriThaiTue,2);
diaBan.nhapSao(viTriTangMon,saoTangMon);
viTriThieuAm=dichCung(viTriThaiTue,3);
diaBan.nhapSao(viTriThieuAm,saoThieuAm);
viTriQuanPhu3=dichCung(viTriThaiTue,4);
diaBan.nhapSao(viTriQuanPhu3,saoQuanPhu3);
viTriTuPhu=dichCung(viTriThaiTue,5);
diaBan.nhapSao(viTriTuPhu,saoTuPhu,saoNguyetDuc);
viTriTuePha=dichCung(viTriThaiTue,6);
diaBan.nhapSao(viTriTuePha,saoTuePha);
viTriLongDuc=dichCung(viTriThaiTue,7);
diaBan.nhapSao(viTriLongDuc,saoLongDuc);
viTriBachHo=dichCung(viTriThaiTue,8);
diaBan.nhapSao(viTriBachHo,saoBachHo);
viTriPhucDuc=dichCung(viTriThaiTue,9);
diaBan.nhapSao(viTriPhucDuc,saoPhucDuc,saoThienDuc);
viTriDieuKhach=dichCung(viTriThaiTue,10);
diaBan.nhapSao(viTriDieuKhach,saoDieuKhach);
viTriTrucPhu=dichCung(viTriThaiTue,11);
diaBan.nhapSao(viTriTrucPhu,saoTrucPhu);
viTriTrangSinh=timTrangSinh(cucSo);
diaBan.nhapSao(viTriTrangSinh,saoTrangSinh);
viTriMocDuc=dichCung(viTriTrangSinh,(amDuongNamNu*1));
diaBan.nhapSao(viTriMocDuc,saoMocDuc);
viTriQuanDoi=dichCung(viTriTrangSinh,(amDuongNamNu*2));
diaBan.nhapSao(viTriQuanDoi,saoQuanDoi);
viTriLamQuan=dichCung(viTriTrangSinh,(amDuongNamNu*3));
diaBan.nhapSao(viTriLamQuan,saoLamQuan);
viTriDeVuong=dichCung(viTriTrangSinh,(amDuongNamNu*4));
diaBan.nhapSao(viTriDeVuong,saoDeVuong);
viTriSuy=dichCung(viTriTrangSinh,(amDuongNamNu*5));
diaBan.nhapSao(viTriSuy,saoSuy);
viTriBenh=dichCung(viTriTrangSinh,(amDuongNamNu*6));
diaBan.nhapSao(viTriBenh,saoBenh);
viTriTu=dichCung(viTriTrangSinh,(amDuongNamNu*7));
diaBan.nhapSao(viTriTu,saoTu);
viTriMo=dichCung(viTriTrangSinh,(amDuongNamNu*8));
diaBan.nhapSao(viTriMo,saoMo);
viTriTuyet=dichCung(viTriTrangSinh,(amDuongNamNu*9));
diaBan.nhapSao(viTriTuyet,saoTuyet);
viTriThai=dichCung(viTriTrangSinh,(amDuongNamNu*(-1)));
diaBan.nhapSao(viTriThai,saoThai);
viTriDuong=dichCung(viTriTrangSinh,(amDuongNamNu*(-2)));
diaBan.nhapSao(viTriDuong,saoDuong);
viTriDaLa=dichCung(viTriLocTon,(-1));
diaBan.nhapSao(viTriDaLa,saoDaLa);
viTriKinhDuong=dichCung(viTriLocTon,1);
diaBan.nhapSao(viTriKinhDuong,saoKinhDuong);
viTriDiaKiep=dichCung(11,gioSinh);
diaBan.nhapSao(viTriDiaKiep,saoDiaKiep);
viTriDiaKhong=dichCung(12,(12-viTriDiaKiep));
diaBan.nhapSao(viTriDiaKhong,saoDiaKhong);
[viTriHoaTinh,viTriLinhTinh]=timHoaLinh(chiNam,gioSinh,gioiTinh,amDuongNamSinh);
diaBan.nhapSao(viTriHoaTinh,saoHoaTinh);
diaBan.nhapSao(viTriLinhTinh,saoLinhTinh);
viTriLongTri=dichCung(5,(chiNam-1));
diaBan.nhapSao(viTriLongTri,saoLongTri);
viTriPhuongCac=dichCung(2,(2-viTriLongTri));
diaBan.nhapSao(viTriPhuongCac,saoPhuongCac,saoGiaiThan);
viTriTaPhu=dichCung(5,(tt-1));
diaBan.nhapSao(viTriTaPhu,saoTaPhu);
viTriHuuBat=dichCung(2,(2-viTriTaPhu));
diaBan.nhapSao(viTriHuuBat,saoHuuBat);
viTriVanKhuc=dichCung(5,(gioSinh-1));
diaBan.nhapSao(viTriVanKhuc,saoVanKhuc);
viTriVanXuong=dichCung(2,(2-viTriVanKhuc));
diaBan.nhapSao(viTriVanXuong,saoVanXuong);
viTriTamThai=dichCung(5,((tt+nn)-2));
diaBan.nhapSao(viTriTamThai,saoTamThai);
viTriBatToa=dichCung(2,(2-viTriTamThai));
diaBan.nhapSao(viTriBatToa,saoBatToa);
viTriAnQuang=dichCung(viTriVanXuong,(nn-2));
diaBan.nhapSao(viTriAnQuang,saoAnQuang);
viTriThienQuy=dichCung(2,(2-viTriAnQuang));
diaBan.nhapSao(viTriThienQuy,saoThienQuy);
viTriThienKhoi=timThienKhoi(canNam);
diaBan.nhapSao(viTriThienKhoi,saoThienKhoi);
viTriThienViet=dichCung(5,(5-viTriThienKhoi));
diaBan.nhapSao(viTriThienViet,saoThienViet);
viTriThienHu=dichCung(7,(chiNam-1));
diaBan.nhapSao(viTriThienHu,saoThienHu);
viTriThienKhoc=dichCung(7,((-chiNam)+1));
diaBan.nhapSao(viTriThienKhoc,saoThienKhoc);
viTriThienTai=dichCung(diaBan.cungMenh,(chiNam-1));
diaBan.nhapSao(viTriThienTai,saoThienTai);
viTriThienTho=dichCung(diaBan.cungThan,(chiNam-1));
diaBan.nhapSao(viTriThienTho,saoThienTho);
viTriHongLoan=dichCung(4,((-chiNam)+1));
diaBan.nhapSao(viTriHongLoan,saoHongLoan);
viTriThienHy=dichCung(viTriHongLoan,6);
diaBan.nhapSao(viTriThienHy,saoThienHy);
[viTriThienQuan,viTriThienPhuc]=timThienQuanThienPhuc(canNam);
diaBan.nhapSao(viTriThienQuan,saoThienQuan);
diaBan.nhapSao(viTriThienPhuc,saoThienPhuc);
viTriThienHinh=dichCung(10,(tt-1));
diaBan.nhapSao(viTriThienHinh,saoThienHinh);
viTriThienRieu=dichCung(viTriThienHinh,4);
diaBan.nhapSao(viTriThienRieu,saoThienRieu,saoThienY);
viTriCoThan=timCoThan(chiNam);
diaBan.nhapSao(viTriCoThan,saoCoThan);
viTriQuaTu=dichCung(viTriCoThan,(-4));
diaBan.nhapSao(viTriQuaTu,saoQuaTu);
viTriVanTinh=dichCung(viTriKinhDuong,2);
diaBan.nhapSao(viTriVanTinh,saoVanTinh);
viTriDuongPhu=dichCung(viTriVanTinh,2);
diaBan.nhapSao(viTriDuongPhu,saoDuongPhu);
viTriQuocAn=dichCung(viTriDuongPhu,3);
diaBan.nhapSao(viTriQuocAn,saoQuocAn);
viTriThaiPhu=dichCung(viTriVanKhuc,2);
diaBan.nhapSao(viTriThaiPhu,saoThaiPhu);
viTriPhongCao=dichCung(viTriVanKhuc,(-2));
diaBan.nhapSao(viTriPhongCao,saoPhongCao);
viTriThienGiai=dichCung(9,((2*tt)-2));
diaBan.nhapSao(viTriThienGiai,saoThienGiai);
viTriDiaGiai=dichCung(viTriTaPhu,3);
diaBan.nhapSao(viTriDiaGiai,saoDiaGiai);
viTriThienLa=5;
diaBan.nhapSao(viTriThienLa,saoThienLa);
viTriDiaVong=11;
diaBan.nhapSao(viTriDiaVong,saoDiaVong);
viTriThienThuong=diaBan.cungNoboc;
diaBan.nhapSao(viTriThienThuong,saoThienThuong);
viTriThienSu=diaBan.cungTatAch;
diaBan.nhapSao(viTriThienSu,saoThienSu);
viTriThienMa=timThienMa(chiNam);
diaBan.nhapSao(viTriThienMa,saoThienMa);
viTriHoaCai=dichCung(viTriThienMa,2);
diaBan.nhapSao(viTriHoaCai,saoHoaCai);
viTriKiepSat=dichCung(viTriThienMa,3);
diaBan.nhapSao(viTriKiepSat,saoKiepSat);
viTriDaoHoa=dichCung(viTriKiepSat,4);
diaBan.nhapSao(viTriDaoHoa,saoDaoHoa);
viTriPhaToai=timPhaToai(chiNam);
diaBan.nhapSao(viTriPhaToai,saoPhaToai);
viTriDauQuan=dichCung(chiNam,((-tt)+gioSinh));
diaBan.nhapSao(viTriDauQuan,saoDauQuan);
if(canNam===1){
viTriHoaLoc=viTriLiemTrinh;
viTriHoaQuyen=viTriPhaQuan;
viTriHoaKhoa=viTriVuKhuc;
viTriHoaKy=vitriThaiDuong;
}else{
if(canNam===2){
viTriHoaLoc=viTriThienCo;
viTriHoaQuyen=viTriThienLuong;
viTriHoaKhoa=viTriTuVi;
viTriHoaKy=viTriThaiAm;
}else{
if(canNam===3){
viTriHoaLoc=viTriThienDong;
viTriHoaQuyen=viTriThienCo;
viTriHoaKhoa=viTriVanXuong;
viTriHoaKy=viTriLiemTrinh;
}else{
if(canNam===4){
viTriHoaLoc=viTriThaiAm;
viTriHoaQuyen=viTriThienDong;
viTriHoaKhoa=viTriThienCo;
viTriHoaKy=viTriCuMon;
}else{
if(canNam===5){
viTriHoaLoc=viTriThamLang;
viTriHoaQuyen=viTriThaiAm;
viTriHoaKhoa=viTriHuuBat;
viTriHoaKy=viTriThienCo;
}else{
if(canNam===6){
viTriHoaLoc=viTriVuKhuc;
viTriHoaQuyen=viTriThamLang;
viTriHoaKhoa=viTriThienLuong;
viTriHoaKy=viTriVanKhuc;
}else{
if(canNam===7){
viTriHoaLoc=vitriThaiDuong;
viTriHoaQuyen=viTriVuKhuc;
viTriHoaKhoa=viTriThienDong;
viTriHoaKy=viTriThaiAm;
}else{
if(canNam===8){
viTriHoaLoc=viTriCuMon;
viTriHoaQuyen=vitriThaiDuong;
viTriHoaKhoa=viTriVanKhuc;
viTriHoaKy=viTriVanXuong;
}else{
if(canNam===9){
viTriHoaLoc=viTriThienLuong;
viTriHoaQuyen=viTriTuVi;
viTriHoaKhoa=viTriThienPhu;
viTriHoaKy=viTriVuKhuc;
}else{
if(canNam===10){
viTriHoaLoc=viTriPhaQuan;
viTriHoaQuyen=viTriCuMon;
viTriHoaKhoa=viTriThaiAm;
viTriHoaKy=viTriThamLang;
}
}
}
}
}
}
}
}
}
}
diaBan.nhapSao(viTriHoaLoc,saoHoaLoc);
diaBan.nhapSao(viTriHoaQuyen,saoHoaQuyen);
diaBan.nhapSao(viTriHoaKhoa,saoHoaKhoa);
diaBan.nhapSao(viTriHoaKy,saoHoaKy);
[viTriLuuHa,viTriThienTru]=timLuuTru(canNam);
diaBan.nhapSao(viTriLuuHa,saoLuuHa);
diaBan.nhapSao(viTriThienTru,saoThienTru);
ketThucTuan=dichCung(chiNam,(10-canNam));
viTriTuan1=dichCung(ketThucTuan,1);
viTriTuan2=dichCung(viTriTuan1,1);
diaBan.nhapTuan(viTriTuan1,viTriTuan2);
[viTriTriet1,viTriTriet2]=timTriet(canNam);
diaBan.nhapTriet(viTriTriet1,viTriTriet2);

 var seen=new Set();cells.forEach(function(p){p.stars.forEach(function(s){if(seen.has(s.id))throw new Error('Sao bị an lặp: '+s.name);seen.add(s.id);});});
 return {version:VERSION,complete:true,lunar:{day:nn,month:input.month,year:nnnn,leap:!!input.leap},effectiveMonth:effectiveMonth,hourIndex:input.hourIndex,gender:input.gender,yearStem:CAN[canNam-1],yearBranch:CHI[chiNam-1],yinYang:amDuongNamSinh===1?'Dương':'Âm',menh:menh-1,than:than-1,cuc:cucSo,cucName:CUC_NAMES[cucSo],direction:amDuongNamNu,starCount:seen.size,palaces:cells,conventions:{leapRule:leapRule,ruleSet:'lasotuvi-vn-ace8379'}};
}
function fromSolar(input){
 if(!input||typeof input!=='object')throw new TypeError('Thiếu ngày sinh');
 int(input.year,1924,2100,'Năm dương lịch');int(input.month,1,12,'Tháng dương lịch');int(input.day,1,31,'Ngày dương lịch');
 var date=new Date(Date.UTC(input.year,input.month-1,input.day));
 if(date.getUTCFullYear()!==input.year||date.getUTCMonth()!==input.month-1||date.getUTCDate()!==input.day)throw new RangeError('Ngày dương lịch không tồn tại');
 var time=input.time,idx=null,rule=input.dayRule===undefined?'midnight':input.dayRule;
 if(!['midnight','zi-start'].includes(rule))throw new RangeError('Quy ước đổi ngày không hợp lệ');
 if(time!==undefined&&time!==null&&time!==''){
  if(typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw new RangeError('Giờ phải có dạng HH:mm');
  var hour=Number(time.slice(0,2));idx=Math.floor((hour+1)/2)%12;
  if(hour===23&&rule==='zi-start')date.setUTCDate(date.getUTCDate()+1);
 }
 if(!global.TM_CALENDAR||typeof global.TM_CALENDAR.solar!=='function')throw new Error('Chưa tải lõi lịch Việt Nam');
 var effectiveSolar={day:date.getUTCDate(),month:date.getUTCMonth()+1,year:date.getUTCFullYear()};
 if(effectiveSolar.year>2100)throw new RangeError('Ngày dùng để lập số vượt phạm vi 2100');
 var lunar=global.TM_CALENDAR.solar(effectiveSolar.day,effectiveSolar.month,effectiveSolar.year);
 var chart=fromLunar({day:lunar.day,month:lunar.month,year:lunar.year,leap:lunar.leap,hourIndex:idx,gender:input.gender,leapRule:input.leapRule});
 chart.solar={day:input.day,month:input.month,year:input.year};chart.effectiveSolar=effectiveSolar;chart.time=time||null;chart.conventions.dayRule=rule;chart.conventions.timezone='UTC+07:00';
 return chart;
}
global.TM_TUVI=Object.freeze({version:VERSION,fromLunar:fromLunar,fromSolar:fromSolar,catalog:Object.freeze(Object.values(catalog).map(function(s){return Object.freeze(Object.assign({},s));})),source:'https://github.com/doanguyen/lasotuvi/tree/ace8379a3ea033674e8a9096f5b98a9e2041eace'});
})(typeof window!=='undefined'?window:globalThis);
