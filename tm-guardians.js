window.TM_GUARDIANS={"ty":"image-assets/guardian-ty.webp","suu":"image-assets/guardian-suu.webp","dan":"image-assets/guardian-dan.webp","mao":"image-assets/guardian-mao.webp","thin":"image-assets/guardian-thin.webp","ti":"image-assets/guardian-ti.webp","ngo":"image-assets/guardian-ngo.webp","mui":"image-assets/guardian-mui.webp","than":"image-assets/guardian-than.webp","dau":"image-assets/guardian-dau.webp","hoi":"image-assets/guardian-hoi.webp","tuat":"image-assets/guardian-tuat.webp"};
window.TMGuardianImg=function(id,label,cls){
 var src=window.TM_GUARDIANS[id];
 if(!src)return '<span class="guardian-missing">Linh thú</span>';
 var safe=String(label||'Linh thú').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});
 return '<img class="'+(cls||'guardian-portrait')+'" src="'+src+'" alt="'+safe+'" loading="lazy" decoding="async" width="900" height="900">';
};
