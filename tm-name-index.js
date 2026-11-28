(function(){
 'use strict';var input=document.getElementById('tm-name-search'),cards=Array.from(document.querySelectorAll('[data-name]')),status=document.getElementById('tm-name-count');if(!input||!status)return;
 function normalize(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLocaleLowerCase('vi').trim();}
 input.addEventListener('input',function(){var q=normalize(input.value),count=0;cards.forEach(function(card){card.hidden=!normalize(card.dataset.name).includes(q);if(!card.hidden)count++;});status.textContent=count+' / '+cards.length+' tên'+(count?' · A–Z theo tên chính':' · Chưa có bài khớp. Thử tên ngắn hơn hoặc dùng công cụ gợi ý.');});
})();
