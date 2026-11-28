(function(){
 'use strict';
 var root=document.getElementById('page-shop');if(!root)return;
 var products=window.TM_SHOP_PRODUCTS||[],favorites=new Set(),onlyFavorites=false;
 var categories={"vong":"Vòng tay","linh":"Linh vật trang trí","cay":"Cây trang trí","phu":"Phụ kiện","qua":"Quà lưu niệm","trangtri":"Đồ trang trí","thocung":"Đồ thờ cúng"};
 var browse=document.getElementById('shopBrowse'),detail=document.getElementById('shopDetail'),grid=document.getElementById('shopGrid');
 var fields=['Category','Element','Purpose','Kind','Budget','Occasion','Recipient'],els={};fields.forEach(function(k){els[k]=document.getElementById('shop'+k);});
 var search=document.getElementById('shopSearch'),sort=document.getElementById('shopSort');
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
 function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');}
 function ratingText(p){return typeof p.rating==='number'?'★ '+p.rating.toFixed(1).replace('.',','):'Chưa có điểm riêng';}
 function money(p){return p.price.toLocaleString('vi-VN')+'đ';}
 function route(p){return '#page-shop/item/'+encodeURIComponent(p.id);}
 function badges(p){var element=els.Element.value&&p.elements.indexOf(els.Element.value)>=0?'Mệnh '+els.Element.value:p.elements.length===5?'Ngũ sắc · 5 mệnh':p.elements.length?'Mệnh '+p.elements.join(' · '):'Chọn màu';var purpose=p.purpose==='Công việc'?'Sự nghiệp':p.purpose==='Tình cảm'?'Tình duyên':p.purpose;return '<span class="shop-photo-badges" aria-label="Chủ đề gợi ý"><span class="shop-badge-element" title="Gợi ý màu sắc theo quan niệm truyền thống, cần kiểm tra đúng phiên bản">'+esc(element)+'</span><span class="shop-badge-purpose" title="Ý nghĩa biểu tượng / lời chúc, không phải công dụng được đảm bảo">'+esc(purpose)+'</span></span>';}
 function safeLink(p){try{var u=new URL(p.affiliateUrl);return u.protocol==='https:'&&u.hostname==='s.shopee.vn'?u.href:null;}catch(e){return null;}}
 function buy(p){var url=safeLink(p);return url?'<a class="shop-buy" href="'+esc(url)+'" target="_blank" rel="sponsored noopener">Xem trên Shopee <span aria-hidden="true">↗</span></a><p class="shop-link-note">Quảng cáo · Liên kết tiếp thị · Thiên Mệnh có thể nhận hoa hồng</p>':'<p class="shop-link-note">Liên kết đang được cập nhật.</p>';}
 function img(p,loading){return '<img src="'+esc(p.image)+'" alt="'+esc(p.name)+' — ảnh sản phẩm từ Shopee" width="640" height="640" loading="'+(loading||'lazy')+'" decoding="async" referrerpolicy="no-referrer">';}
 function galleryImages(p){return [p.image].concat(p.images||[]).filter(function(s,i,a){return /^shop-assets\/[a-zA-Z0-9._-]+$/.test(s)&&a.indexOf(s)===i;}).slice(0,3);}
 function galleryControls(p){var images=galleryImages(p);return images.length>1?'<div class="shop-gallery-controls" role="group" aria-label="Chọn ảnh '+esc(p.name)+'">'+images.map(function(s,i){return '<button type="button" data-gallery-product="'+p.id+'" data-gallery-index="'+i+'" aria-label="Xem ảnh '+(i+1)+' của '+esc(p.name)+'" aria-pressed="'+(i===0)+'">'+(i+1)+'</button>';}).join('')+'</div>':'';}
 function selectGallery(box,p,index){var images=galleryImages(p),image=box.querySelector('img');if(!image||!images[index])return;image.src=images[index];image.alt=p.name+' — ảnh '+(index+1)+' từ Shopee';box.dataset.galleryIndex=index;box.querySelectorAll('[data-gallery-index]').forEach(function(b){b.setAttribute('aria-pressed',String(Number(b.dataset.galleryIndex)===index));});}
 function card(p){return '<article class="shop-product"><div class="shop-photo" data-gallery-product="'+p.id+'"><a href="'+route(p)+'" aria-label="Chi tiết '+esc(p.name)+'">'+img(p)+'</a>'+galleryControls(p)+badges(p)+'<button type="button" class="shop-fav" data-shop-fav="'+p.id+'" aria-pressed="'+favorites.has(p.id)+'" aria-label="'+(favorites.has(p.id)?'Bỏ yêu thích ':'Yêu thích ')+esc(p.name)+'">'+(favorites.has(p.id)?'♥':'♡')+'</button><span class="shop-rating" title="Điểm hiển thị ngày '+p.checked+'">'+ratingText(p)+' · Shopee</span></div><div class="shop-product-body"><div class="shop-product-category">'+esc(categories[p.category])+'</div><h4><a href="'+route(p)+'">'+esc(p.name)+'</a></h4><p class="shop-sub">'+esc(p.subtitle)+'</p><div class="shop-tags"><span>'+esc(p.kind)+'</span><span>'+esc(p.purpose)+' · biểu tượng</span></div><div class="shop-price">'+money(p)+'<small>Giá trên website chỉ để tham khảo. Xem giá chính xác tại Shopee.</small></div>'+buy(p)+'</div></article>';}
 function inBudget(p){var b=els.Budget.value;return !b||(b==='low'&&p.price<100000)||(b==='mid'&&p.price>=100000&&p.price<200000)||(b==='high'&&p.price>=200000&&p.price<500000)||(b==='premium'&&p.price>=500000);}
 function render(){
  var q=norm(search.value.trim()),shown=products.filter(function(p){return (p.rating>4.7||p.selectedByOwner===true)&&(!els.Category.value||p.category===els.Category.value)&&(!els.Element.value||p.elements.indexOf(els.Element.value)>=0)&&(!els.Purpose.value||p.purpose===els.Purpose.value)&&(!els.Kind.value||p.kind===els.Kind.value)&&(!els.Occasion.value||(p.occasions||[]).indexOf(els.Occasion.value)>=0)&&(!els.Recipient.value||(p.recipients||[]).indexOf(els.Recipient.value)>=0)&&inBudget(p)&&(!onlyFavorites||favorites.has(p.id))&&(!q||norm(p.name+' '+p.subtitle+' '+p.spec+' '+categories[p.category]).indexOf(q)>=0);});
  if(sort.value==='price-up')shown.sort(function(a,b){return a.price-b.price;});if(sort.value==='price-down')shown.sort(function(a,b){return b.price-a.price;});if(sort.value==='rating')shown.sort(function(a,b){return b.rating-a.rating;});
  grid.innerHTML=shown.map(card).join('')||'<div class="shop-empty">Chưa có món phù hợp với các lựa chọn này.<br>Thử bỏ bớt bộ lọc hoặc xem toàn bộ bộ sưu tập.<button type="button" class="btn ghost" data-shop-reset>Xem tất cả vật phẩm</button></div>';
  document.getElementById('shopCount').textContent=shown.length+' / '+products.length+' vật phẩm';document.getElementById('shopFilterCount').textContent=fields.filter(function(k){return !!els[k].value;}).length;
  document.getElementById('shopFavoriteCount').textContent=favorites.size;
  root.querySelectorAll('[data-shop-category]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.shopCategory===els.Category.value));});
 }
 function open(id){
  var p=products.find(function(p){return p.id===id;});if(!p){list();return;}
  var why=p.elements.length?'Gợi ý màu sắc cho mệnh '+p.elements.join(', ')+'. Cách ghép này dựa trên màu được mô tả của món hoặc một số phiên bản trong sản phẩm theo quan niệm ngũ hành; không phải kiểm định công dụng. Với món nhiều màu, cần chọn đúng màu trên Shopee.':'Món có nhiều phiên bản hoặc chưa đủ thông tin để gắn một mệnh cụ thể. Hãy chọn theo màu yêu thích và kiểm tra đúng phiên bản trên Shopee; không cần ép món đồ vào một bản mệnh.';
  var care=p.category==='vong'?'Đo cổ tay trước khi chọn cỡ. Tránh va đập và hóa chất; hỏi người bán về dây, chi tiết kim loại và cách vệ sinh phù hợp. Không mặc định tên đá đồng nghĩa đá tự nhiên chưa xử lý.':p.category==='phu'?'Dùng làm phụ kiện treo túi hoặc chìa khóa, kiểm tra khóa móc và các chi tiết nhỏ. Không treo ở vị trí cản tầm nhìn hoặc ảnh hưởng thao tác khi lái xe.':'Đặt ở mặt phẳng chắc chắn, kích thước vừa không gian, tránh mép bàn và vị trí dễ rơi. Đây là vật trang trí, không có hướng đặt nào được cam kết giúp đổi vận. Kiểm tra nguồn điện nếu là mẫu chuyển động.';
  if(p.editorial&&p.selectedByOwner)care=p.editorial[1];
  if(p.category==='qua'&&!p.selectedByOwner)care='Kiểm tra chất liệu, đường may, chi tiết gắn rời và hướng dẫn giặt. Đối chiếu độ tuổi khuyến nghị; không đặt thú bông trong chỗ ngủ của trẻ sơ sinh. Đây là quà tặng trang trí, không phải vật bảo hộ.';
  if(p.id==='46918857063')care='Hỏi người bán về giống cây, ánh sáng và cách tưới phù hợp. Sen đá thường cần nơi đủ sáng, thoát nước tốt; không tưới theo lịch cứng khi đất còn ẩm. Kiểm tra đóng gói và tình trạng cây khi nhận.';
  var related=products.filter(function(x){return x.category===p.category&&x.id!==p.id;});
  detail.innerHTML='<a class="shop-back" href="#page-shop">← Trở về bộ sưu tập</a><article class="shop-detail-top"><div class="shop-detail-photo">'+img(p,'eager')+'</div><div><div class="shop-eyebrow">'+esc(categories[p.category])+' · Thiên Mệnh tuyển chọn</div><h1 tabindex="-1">'+esc(p.name)+'</h1><p class="shop-description">'+esc(p.spec)+'</p><div class="shop-facts"><div>'+ratingText(p)+'<small>Điểm sản phẩm hiển thị</small></div><div>'+esc(p.sales||'Chưa ghi nhận')+'<small>'+(p.sales?'Lượt bán hiển thị':'Lượt bán chưa xác nhận')+'</small></div><div>'+esc(p.kind)+'<small>Cách sử dụng</small></div></div><p class="shop-filter-note">Ghi nhận từ '+esc(p.sourceLabel||'Shopee Affiliate')+' ngày '+p.checked+'. Điểm và giá có thể thay đổi; không phải chứng nhận chất lượng. Thiên Mệnh chưa trực tiếp kiểm định hay dùng thử sản phẩm.</p>'+(p.selectionNote?'<p class="shop-filter-note">'+esc(p.selectionNote)+'</p>':'')+'<p class="shop-filter-note">'+(p.ratingCount?'Có '+p.ratingCount.toLocaleString('vi-VN')+' đánh giá hiển thị khi kiểm tra.':'')+'</p><div class="shop-price">'+money(p)+'<small>Giá trên website chỉ để tham khảo. Xem giá chính xác tại Shopee theo phiên bản, voucher, phí vận chuyển và thời điểm đặt mua.</small></div>'+buy(p)+'</div></article><div class="shop-detail-sections"><section><h2>Vì sao có món này trong gợi ý?</h2><p>'+esc(why)+'</p><p>Chủ đề “'+esc(p.purpose)+'” là ý nghĩa lời chúc / biểu tượng, không phải kết quả được đảm bảo khi mua.</p></section><section><h2>Chọn và sử dụng có cân nhắc</h2><p>'+esc(care)+'</p><p>Trước khi đặt mua: xem đánh giá gần đây có ảnh thật, hỏi rõ chất liệu và kích thước, đối chiếu phiên bản, số lượng và chính sách đổi trả. Ảnh do người bán cung cấp không thay thế việc kiểm tra này.</p></section></div><div class="shop-section-head"><h3>Cùng bộ sưu tập</h3><span>Thêm vài lựa chọn để cân nhắc</span></div><div class="shop-grid">'+related.map(card).join('')+'</div>';
  if(p.editorial){var intro=detail.querySelector('.shop-description');intro.insertAdjacentHTML('beforebegin',p.editorial.map(function(t){return '<p class="shop-description">'+esc(t)+'</p>';}).join(''));intro.insertAdjacentHTML('afterend','<p><a class="shop-back" href="'+esc(p.readUrl)+'">Bản giới thiệu và hướng dẫn chọn độc lập ↗</a></p>');}
  var detailPhoto=detail.querySelector('.shop-detail-photo');detailPhoto.dataset.galleryProduct=p.id;detailPhoto.insertAdjacentHTML('beforeend',galleryControls(p));
  browse.hidden=true;detail.hidden=false;detail.classList.add('show');detail.dataset.entry=p.id;
  requestAnimationFrame(function(){if(document.documentElement.classList.contains('tm-restoring'))return;detail.scrollIntoView({behavior:'auto',block:'start'});detail.querySelector('h1').focus({preventScroll:true});});
 }
 function list(){detail.hidden=true;detail.classList.remove('show');delete detail.dataset.entry;browse.hidden=false;}
 function reset(){fields.forEach(function(k){els[k].value='';});search.value='';sort.value='selected';onlyFavorites=false;document.getElementById('shopFavorites').setAttribute('aria-pressed','false');render();}
 var collectionArt={"vong":"shop-assets/collection-bracelets-v29.webp","linh":"shop-assets/collection-guardians-v29.webp","cay":"shop-assets/collection-plants-v29.webp","phu":"shop-assets/collection-charms-v29.webp","qua":"shop-assets/collection-plush-v29.webp","trangtri":"shop-assets/collection-decor-v49.13.1.webp","thocung":"shop-assets/collection-worship-v49.13.1.webp"};
 document.getElementById('shopCollections').innerHTML=Object.keys(categories).map(function(c){return '<button type="button" class="shop-collection" data-shop-category="'+c+'" aria-pressed="false"><img src="'+esc(collectionArt[c])+'" width="800" height="600" loading="lazy" decoding="async" alt="'+esc('Minh họa bộ sưu tập '+categories[c]+' — không phải ảnh sản phẩm thực tế')+'"><span><strong>'+categories[c]+'</strong><small>'+products.filter(function(x){return x.category===c;}).length+' vật phẩm</small><i aria-hidden="true">↗</i></span></button>';}).join('');
 var summary=root.querySelector('.shop-small');if(summary)summary.textContent=products.length+' gợi ý · '+Object.keys(categories).length+' bộ sưu tập · Điểm Shopee theo ngày ghi nhận';
 document.getElementById('shopHeroArt').innerHTML=['4661221031','26169840788'].map(function(id){return '<figure>'+img(products.find(function(p){return p.id===id;}),'eager')+'</figure>';}).join('');
 root.addEventListener('error',function(e){if(e.target.matches('img'))e.target.classList.add('shop-image-error');},true);
 root.addEventListener('pointerover',function(e){if(e.pointerType!=='mouse'||!matchMedia('(hover:hover)').matches||document.documentElement.classList.contains('rm')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;var box=e.target.closest('.shop-photo');if(!box||box.contains(e.relatedTarget))return;var p=products.find(function(x){return x.id===box.dataset.galleryProduct;});if(!p)return;var images=galleryImages(p);if(images.length<2)return;var current=Number(box.dataset.galleryIndex||0),choices=images.map(function(s,i){return i;}).filter(function(i){return i!==current;});selectGallery(box,p,choices[Math.floor(Math.random()*choices.length)]);});
 root.addEventListener('click',function(e){
  var galleryButton=e.target.closest('[data-gallery-index]');if(galleryButton){e.preventDefault();var galleryBox=galleryButton.closest('.shop-photo,.shop-detail-photo'),galleryProduct=products.find(function(x){return x.id===galleryButton.dataset.galleryProduct;});if(galleryBox&&galleryProduct)selectGallery(galleryBox,galleryProduct,Number(galleryButton.dataset.galleryIndex));return;}
  var b=e.target.closest('[data-shop-category]');if(b){els.Category.value=els.Category.value===b.dataset.shopCategory?'':b.dataset.shopCategory;render();document.getElementById('shopCatalog').scrollIntoView({behavior:document.documentElement.classList.contains('rm')?'auto':'smooth',block:'start'});return;}
  if(e.target.closest('[data-shop-reset]')){reset();return;}
  if(e.target.closest('[data-shop-catalog]')){e.preventDefault();document.getElementById('shopCatalog').scrollIntoView({behavior:'smooth',block:'start'});return;}
  var f=e.target.closest('[data-shop-fav]');if(f){var id=f.dataset.shopFav;favorites.has(id)?favorites.delete(id):favorites.add(id);root.querySelectorAll('[data-shop-fav="'+id+'"]').forEach(function(x){x.setAttribute('aria-pressed',String(favorites.has(id)));x.textContent=favorites.has(id)?'♥':'♡';var p=products.find(function(p){return p.id===id;});x.setAttribute('aria-label',(favorites.has(id)?'Bỏ yêu thích ':'Yêu thích ')+p.name);});render();}
 });
 fields.forEach(function(k){els[k].addEventListener('change',render);});search.addEventListener('input',render);sort.addEventListener('change',render);
 document.getElementById('shopFavorites').addEventListener('click',function(){onlyFavorites=!onlyFavorites;this.setAttribute('aria-pressed',String(onlyFavorites));render();});
 var more=document.querySelector('#tmMoreMenu .tm-menu-list');if(more){var mb=document.createElement('button');mb.type='button';mb.dataset.tmGo='shop';mb.textContent='✧ Vật phẩm & quà tặng';mb.addEventListener('click',function(){document.querySelector('nav.tabs [data-tab="shop"]').click();document.getElementById('tmMoreMenu').open=false;});more.prepend(mb);}
 var quick=document.getElementById('fairyQuick');if(quick){var qb=document.createElement('button');qb.type='button';qb.textContent='✧ Vật phẩm & quà tặng';qb.addEventListener('click',function(){var close=document.getElementById('fairyClose');if(close)close.click();document.querySelector('nav.tabs [data-tab="shop"]').click();});quick.appendChild(qb);}
 if(innerWidth<=760)document.getElementById('shopFilters').open=false;
 window.TM_SHOP={open:open,browse:list};render();

 /* ---- Gift suggestions at the end of compatibility results (editorial, never score-based) ---- */
 function giftGo(kind,value){
   var sel=kind==='occasion'?els.Occasion:els.Recipient;
   reset();sel.value=value;render();list();
   var tab=document.querySelector('nav.tabs [data-tab="shop"]');if(tab)tab.click();
   setTimeout(function(){var c=document.getElementById('shopCatalog');if(c)c.scrollIntoView({behavior:document.documentElement.classList.contains('rm')?'auto':'smooth',block:'start'});},60);
 }
 function giftCard(p){return '<a class="tm-gift-card" href="'+route(p)+'">'+img(p)+'<span class="tm-gift-name">'+esc(p.name)+'</span><span class="tm-gift-price">'+money(p)+' <small>· giá tham khảo, xem giá chính xác tại Shopee</small></span></a>';}
 function giftPicks(mode){
   var scored=products.filter(function(p){return (p.rating>4.7||p.selectedByOwner===true);}).map(function(p){
     var s=0;
     if(mode==='couple'){if(p.purpose==='Tình cảm')s+=3;if((p.occasions||[]).indexOf('Valentine')>=0)s+=2;if((p.recipients||[]).indexOf('Người thương')>=0)s+=2;if(p.kind==='Đeo tay')s+=1;}
     else{if(p.purpose==='Gia đạo')s+=3;if((p.recipients||[]).indexOf('Gia đình')>=0)s+=2;if(p.kind==='Để nhà')s+=2;if(p.kind==='Để bàn')s+=1;if((p.occasions||[]).indexOf('Tân gia')>=0)s+=1;}
     return {p:p,s:s};}).filter(function(x){return x.s>0;});
   scored.sort(function(a,b){return b.s-a.s||b.p.rating-a.p.rating;});
   var picked=[],seen={};scored.forEach(function(x){if(picked.length<3&&!seen[x.p.category]){picked.push(x.p);seen[x.p.category]=true;}});return picked;
 }
 function giftHTML(mode){
   var couple=mode==='couple';
   var chips=couple
     ? [['occasion','Sinh nhật'],['occasion','Kỷ niệm'],['occasion','Valentine'],['occasion','8/3'],['occasion','20/10'],['occasion','Noel']]
     : [['recipient','Bố'],['recipient','Mẹ'],['recipient','Vợ/Chồng'],['recipient','Anh chị em'],['occasion','Tết'],['occasion','Vu Lan'],['occasion','Tân gia'],['occasion','Mừng thọ']];
   var picks=giftPicks(mode);
   if(!picks.length)return '';
   return '<section class="tm-gift" aria-label="Gợi ý quà tặng">'
     +'<h3>'+(couple?'🎁 Một món quà để nói lời thương':'🎁 Quà nhỏ, gắn kết nhà mình')+'</h3>'
     +'<p class="tm-gift-intro">'+(couple
        ? 'Nếu muốn gửi thêm một lời chúc bằng hiện vật, đây là vài gợi ý theo dịp — quà là cách nói lời thương, không phải điều kiện để hai người hợp nhau hơn.'
        : 'Một món quà nhỏ đúng dịp thường quý hơn món đắt tiền. Gợi ý dưới đây chia theo người nhận và dịp trong năm để anh/chị dễ chọn.')
     +'</p>'
     +'<div class="tm-gift-chips" role="group" aria-label="Chọn theo dịp hoặc người nhận">'
     + chips.map(function(c){return '<button type="button" class="tm-gift-chip" data-tm-gift="'+c[0]+':'+esc(c[1])+'">'+esc(c[1])+'</button>';}).join('')
     +'</div>'
     +'<p class="tm-gift-intro">'+(couple?'Sinh nhật: ưu tiên sở thích riêng · Kỷ niệm/Valentine: món nhỏ kèm lời nhắn · 8/3, 20/10: hỏi người nhận muốn gì · Noel: quà vui, ấm áp trong ngân sách.':'Tết/Vu Lan: lời hỏi thăm và món bố mẹ thực sự dùng · Tân gia: cây hoặc đồ trang trí vừa không gian · Mừng thọ: ưu tiên sự thoải mái và mong muốn của người lớn.')+'</p>'
     +'<div class="tm-gift-grid">'+picks.map(giftCard).join('')+'</div>'
     +'<p class="tm-gift-note">'+(couple
        ? 'Gợi ý tham khảo từ bộ sưu tập của Thiên Mệnh · Quảng cáo · Liên kết tiếp thị, Thiên Mệnh có thể nhận hoa hồng · Xem món trên Shopee trước khi quyết định.'
        : 'Lưu ý nếu nhà có trẻ nhỏ: tránh tặng trẻ các món có hạt hoặc chi tiết nhỏ dễ nuốt (như móc khóa, phụ kiện nhỏ) và chọn món phù hợp độ tuổi. · Quảng cáo · Liên kết tiếp thị, Thiên Mệnh có thể nhận hoa hồng.')
     +'</p></section>';
 }
 function injectGift(hostId,mode){
   var host=document.getElementById(hostId);if(!host)return;
   var tryInject=function(){
     if(!host.querySelector('.result-card')||host.querySelector('.tm-gift'))return;
     var d=document.createElement('div');d.innerHTML=giftHTML(mode);
     if(d.firstChild)host.appendChild(d.firstChild);
   };
   tryInject();
   if(window.MutationObserver)new MutationObserver(tryInject).observe(host,{childList:true});
 }
 injectGift('compatResult','couple');
 injectGift('famResult','family');
 document.addEventListener('click',function(e){
   var chip=e.target.closest('[data-tm-gift]');if(!chip)return;
   var parts=chip.dataset.tmGift.split(':');giftGo(parts[0],parts.slice(1).join(':'));
 });
 window.TM_GIFT_GO=giftGo;
})();
