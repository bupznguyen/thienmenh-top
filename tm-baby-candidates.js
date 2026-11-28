/* Keep authored two-word readings intact when offering names in the app. */
(function(){
 'use strict';var api=window.TM_BABY_MEANINGS;if(!api)return;
 var male=new Set(['Minh Khang','Bảo Khang','Đăng Khoa','Minh Khôi','Đức Minh','Quang Minh','Gia Huy','Minh Quân','Thiên Phúc','Nhật Minh','Đức Anh','Quốc Bảo','Thành Đạt','Tuấn Kiệt','Hoàng Nam','Phúc Lâm','Trí Dũng','Hải Đăng','Quang Huy','Gia Bảo','Minh Đức','Đức Huy','Huy Hoàng','Anh Tuấn','Tuấn Anh','Minh Tuấn','Quốc Anh','Việt Anh','Trung Kiên','Chí Dũng','Dũng Trí','Quốc Huy','Gia Khánh','Khánh Duy','Duy Anh','Minh Duy','Tuấn Minh','Minh Hiếu','Đức Hiếu','Hiếu Nghĩa','Trọng Nghĩa','Quang Nghĩa','Văn Đức','Đức Tài','Minh Tài','Tài Đức','Hữu Phước','Thiên Phước','Phúc Anh','Phúc Khang','An Khang']);
 var neutral=new Set(['Gia An','Bình An','Bảo An','Thiên An','Thiên Ân','Tường An','An Nhiên','Bảo Anh','Minh Anh','Ngọc Anh','Tuệ Anh','Tuệ Lâm','Cát Tường','An Tường','An Bình','Bình Minh','Thanh Bình','Hoàng Anh']);
 var missing={Nhiên:{g:'tt',means:['binh-an','tu-do'],styles:['thanh-lich','diu-dang']},Ân:{g:'tt',means:['nhan-hau','gia-dinh'],styles:['truyen-thong','thanh-lich']},Khoa:{g:'nam',means:['thong-minh','thanh-cong'],styles:['truyen-thong','hien-dai']},Đạt:{g:'nam',means:['thanh-cong'],styles:['truyen-thong','manh-me']},Nam:{g:'nam',means:['tu-do','gia-dinh'],styles:['truyen-thong','manh-me']}};
 api.authoredCandidates=function(pool,o){
   if(o.parts!==3)return[];
   return api.entries.flatMap(function(n){
     var words=n.name.split(' ');if(words.length!==2)return[];var mid=words[0],main=words[1],gender=male.has(n.name)?'nam':neutral.has(n.name)?'tt':'nu';
     if(o.gender==='nam'&&gender==='nu'||o.gender==='nu'&&gender==='nam')return[];
     if(o.middle&&o.middle.toLocaleLowerCase('vi')!==mid.toLocaleLowerCase('vi'))return[];
     if(o.exclude.includes(main.toLocaleLowerCase('vi'))||o.include.length&&!o.include.includes(main.toLocaleLowerCase('vi')))return[];
     var base=pool.find(function(p){return p.n===main;}),fallback=missing[main]||{g:gender,means:['binh-an'],styles:['thanh-lich']};
     if(!base)base={n:main,m:n.words.at(-1)[1],g:gender,el:'Chưa quy ước',means:fallback.means,styles:fallback.styles,uniq:35,harm:88,editorial:true};
     if(o.means.length&&!o.means.some(function(m){return base.means.includes(m);}))return[];
     if(o.styles.length&&!o.styles.some(function(s){return base.styles.includes(s);}))return[];
     return[{main:base,mid:mid,reading:n}];
   });
 };
})();
