/* Observe decorative UI; native lazy loading remains a second layer. */
(function(){
 'use strict';
 var images=Array.from(document.querySelectorAll('img[data-tm-asset],img[data-tm-src]'));
 function load(img){var source=img.dataset.tmSrc||window.__TM_UI_IMAGES[Number(img.dataset.tmAsset)];if(!source||img.hasAttribute('src'))return;img.decoding='async';img.src=source;}
 if(!('IntersectionObserver' in window)){images.forEach(load);return;}
 var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){load(entry.target);observer.unobserve(entry.target);}});},{rootMargin:'160px 0px'});
 images.forEach(function(img){observer.observe(img);});
})();
