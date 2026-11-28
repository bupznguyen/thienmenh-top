/* Twelve approved guardian portraits, resized for the small wheel circles. */
(function(){
 var hero=document.querySelector('header.hero');if(!hero)return;
 var animals=[['ty','Tý','Chuột'],['suu','Sửu','Trâu'],['dan','Dần','Hổ'],['mao','Mão','Mèo'],['thin','Thìn','Rồng'],['ti','Tỵ','Rắn'],['ngo','Ngọ','Ngựa'],['mui','Mùi','Dê'],['than','Thân','Khỉ'],['dau','Dậu','Gà'],['tuat','Tuất','Chó'],['hoi','Hợi','Heo']];
 var defs='',nodes='',rays='';
 animals.forEach(function(a,i){var angle=(-90+i*30)*Math.PI/180,x=250+197*Math.cos(angle),y=250+197*Math.sin(angle),edge=(-105+i*30)*Math.PI/180;
  defs+='<clipPath id="hero-zodiac-'+a[0]+'"><circle cx="'+x+'" cy="'+y+'" r="24"/></clipPath>';
  rays+='<path d="M '+(250+166*Math.cos(edge))+' '+(250+166*Math.sin(edge))+' L '+(250+237*Math.cos(edge))+' '+(250+237*Math.sin(edge))+'"/>';
  nodes+='<g data-zodiac-id="'+a[0]+'"><title>'+a[1]+' · '+a[2]+'</title><circle cx="'+x+'" cy="'+y+'" r="26" fill="#141026" stroke="#d8b972" stroke-width="1.1"/><image href="'+('ui-art/illustrated/guardian-'+a[0]+'.webp')+'" x="'+(x-24)+'" y="'+(y-24)+'" width="48" height="48" preserveAspectRatio="xMidYMid slice" clip-path="url(#hero-zodiac-'+a[0]+')"/><text x="'+x+'" y="'+(y+39)+'" text-anchor="middle" fill="#edce8e" font-size="12" font-family="Noto Serif,serif">'+a[1]+'</text></g>';
 });
 var wheel=document.createElement('div');wheel.className='tm-correct-zodiac';wheel.innerHTML='<svg viewBox="0 0 500 500" role="img" aria-label="Vòng 12 con giáp Việt Nam: Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi"><defs>'+defs+'<radialGradient id="hero-wheel-glow"><stop offset="0" stop-color="#6b3f9b" stop-opacity=".3"/><stop offset="1" stop-color="#121027" stop-opacity=".1"/></radialGradient></defs><circle cx="250" cy="250" r="243" fill="url(#hero-wheel-glow)" stroke="#c9a65a" stroke-opacity=".55"/><circle cx="250" cy="250" r="236" fill="none" stroke="#c9a65a" stroke-opacity=".3"/><circle cx="250" cy="250" r="164" fill="none" stroke="#c9a65a" stroke-opacity=".45"/><circle cx="250" cy="250" r="139" fill="none" stroke="#c9a65a" stroke-opacity=".2" stroke-dasharray="2 8"/><g stroke="#c9a65a" stroke-opacity=".28" fill="none">'+rays+'</g><path d="M250 174 L263 237 L326 250 L263 263 L250 326 L237 263 L174 250 L237 237Z" fill="#d6b66d" fill-opacity=".1" stroke="#ddc080" stroke-opacity=".55"/><circle cx="250" cy="250" r="28" fill="#1a1230" fill-opacity=".7" stroke="#ddc080" stroke-opacity=".55"/><text x="250" y="257" text-anchor="middle" fill="#e6ca87" font-size="22">✦</text>'+nodes+'</svg>';
 hero.insertBefore(wheel,hero.querySelector('.hero-text'));
})();

/* No frame loop or new dependencies. CSS runs only while visible. */
(function(){
 'use strict';
 var hero=document.querySelector('.tm-mystic-hero');if(!hero)return;
 var visible=false;
 function sync(){hero.dataset.mysticActive=visible&&!document.hidden?'true':'false';}
 if('IntersectionObserver' in window){
  var observer=new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;sync();},{threshold:0});
  observer.observe(hero);
 }else{visible=true;}
 document.addEventListener('visibilitychange',sync);sync();
})();
