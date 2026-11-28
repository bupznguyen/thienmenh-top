
(function(){
  "use strict";
  var GENERATES={Mộc:"Hỏa",Hỏa:"Thổ",Thổ:"Kim",Kim:"Thủy",Thủy:"Mộc"};
  var CONTROLS={Mộc:"Thổ",Thổ:"Thủy",Thủy:"Hỏa",Hỏa:"Kim",Kim:"Mộc"};
  var SIX_HARMONY=[["Tý","Sửu"],["Dần","Hợi"],["Mão","Tuất"],["Thìn","Dậu"],["Tỵ","Thân"],["Ngọ","Mùi"]];
  var SIX_CLASH=[["Tý","Ngọ"],["Sửu","Mùi"],["Dần","Thân"],["Mão","Dậu"],["Thìn","Tuất"],["Tỵ","Hợi"]];
  var THREE_HARMONY=[["Thân","Tý","Thìn"],["Tỵ","Dậu","Sửu"],["Dần","Ngọ","Tuất"],["Hợi","Mão","Mùi"]];
  function pairIn(list,a,b){return list.some(function(p){return p.indexOf(a)>=0&&p.indexOf(b)>=0;});}
  function elementProfile(el){
    var producedBy=Object.keys(GENERATES).find(function(k){return GENERATES[k]===el;});
    var controlledBy=Object.keys(CONTROLS).find(function(k){return CONTROLS[k]===el;});
    return {element:el,produces:GENERATES[el],producedBy:producedBy,controls:CONTROLS[el],controlledBy:controlledBy};
  }
  function elementRelation(a,b){
    if(a===b)return {tone:"balanced",title:"Đồng hành",text:"Hai nạp âm cùng hành "+a+" nên dễ hiểu nhịp và ưu tiên của nhau; mặt cần lưu ý là cùng khuynh hướng cũng có thể làm điểm mù lặp lại."};
    if(GENERATES[a]===b)return {tone:"support",title:a+" sinh "+b,text:"Theo vòng tương sinh, hành "+a+" nâng đỡ hành "+b+". Sự hỗ trợ bền nhất khi người cho không gánh thay và người nhận vẫn chủ động."};
    if(GENERATES[b]===a)return {tone:"support",title:b+" sinh "+a,text:"Theo vòng tương sinh, hành "+b+" nâng đỡ hành "+a+". Nên giữ sự trao đổi hai chiều để mối quan hệ không thành phụ thuộc."};
    if(CONTROLS[a]===b)return {tone:"care",title:a+" khắc "+b,text:"Theo vòng tương khắc, hành "+a+" có xu hướng chế ước hành "+b+". Khác biệt này có thể tạo kỷ luật, nhưng cần tránh kiểm soát hoặc áp đặt."};
    return {tone:"care",title:b+" khắc "+a,text:"Theo vòng tương khắc, hành "+b+" có xu hướng chế ước hành "+a+". Hãy nói rõ ranh giới và cách ra quyết định để khác biệt trở thành bổ sung."};
  }
  function branchRelation(a,b){
    if(a===b)return {tone:"balanced",title:"Cùng địa chi "+a,text:"Hai người có nhiều điểm quen thuộc trong nhịp phản ứng; nên chủ động mời thêm góc nhìn khác khi cả hai cùng mắc một kiểu khó khăn."};
    if(pairIn(SIX_HARMONY,a,b))return {tone:"support",title:"Lục Hợp",text:"Cặp "+a+" – "+b+" thuộc Lục Hợp, thường được xem là dễ phối hợp và bù trừ trong quan niệm dân gian."};
    if(pairIn(THREE_HARMONY,a,b))return {tone:"support",title:"Tam Hợp",text:"Hai địa chi cùng một nhóm Tam Hợp, gợi ý khả năng tìm được tiếng nói chung khi có mục tiêu rõ ràng."};
    if(pairIn(SIX_CLASH,a,b))return {tone:"care",title:"Lục Xung",text:"Cặp "+a+" – "+b+" thuộc Lục Xung, dễ khác nhịp hoặc phản ứng trái chiều. Điều này không đồng nghĩa “không hợp”; quy ước và giao tiếp rõ thường quan trọng hơn."};
    return {tone:"neutral",title:"Quan hệ trung tính",text:"Hai địa chi không nằm trong cặp Lục Hợp, Tam Hợp hay Lục Xung trực tiếp. Nên xem đây là nền trung tính và quan sát cách hai người giao tiếp thực tế."};
  }
  function compare(a,b){return {element:elementRelation(a.element,b.element),branch:branchRelation(a.branch,b.branch)};}
  window.TM_RELATION={elementProfile:elementProfile,elementRelation:elementRelation,branchRelation:branchRelation,compare:compare};

  var form=document.getElementById("ageCompatForm"),aInput=document.getElementById("ageYearA"),bInput=document.getElementById("ageYearB"),result=document.getElementById("ageCompatResult"),error=document.getElementById("ageCompatError"),swap=document.getElementById("ageCompatSwap");
  if(!form||!window.TM_HOA)return;
  function validYear(input){var y=Number(input.value);return Number.isInteger(y)&&y>=1900&&y<=2100?y:null;}
  form.addEventListener("submit",function(e){
    e.preventDefault();error.textContent="";result.innerHTML="";
    var ya=validYear(aInput),yb=validYear(bInput);
    if(!ya||!yb){error.textContent="Vui lòng nhập hai năm âm lịch trong khoảng 1900–2100.";return;}
    var a=window.TM_HOA.fromLunarYear(ya),b=window.TM_HOA.fromLunarYear(yb),rel=compare(a,b);
    var summary=(rel.element.tone==="support"||rel.branch.tone==="support")?"Có điểm nâng đỡ đáng chú ý; hãy dùng lợi thế này để phối hợp thay vì mặc định rằng mọi việc sẽ tự thuận.":(rel.element.tone==="care"||rel.branch.tone==="care")?"Có khác biệt cần chủ động điều hòa. Ranh giới, cách nói chuyện và hoàn cảnh sống thực tế quan trọng hơn một nhãn hợp–khắc.":"Nền tương tác khá trung tính; chất lượng quan hệ phụ thuộc nhiều vào cách hai người lắng nghe và cùng giải quyết vấn đề.";
    result.innerHTML='<article class="age-compat-result"><h4>'+a.name+' ↔ '+b.name+'</h4><div class="age-pair"><div class="age-person"><b>'+ya+' · '+a.name+'</b><small>'+a.napAm+' · '+a.element+'</small></div><span aria-hidden="true">✦</span><div class="age-person"><b>'+yb+' · '+b.name+'</b><small>'+b.napAm+' · '+b.element+'</small></div></div><div class="age-compat-points"><div><b>Ngũ hành nạp âm · '+rel.element.title+'</b><p>'+rel.element.text+'</p></div><div><b>Địa chi · '+rel.branch.title+'</b><p>'+rel.branch.text+'</p></div></div><p class="age-compat-note"><b>Cách hiểu cân bằng:</b> '+summary+' Kết quả chỉ so theo năm âm lịch; không thay thế lá số đầy đủ hay trải nghiệm thật của hai người.</p></article>';
  });
  swap.addEventListener("click",function(){var v=aInput.value;aInput.value=bInput.value;bInput.value=v;if(aInput.value&&bInput.value)form.requestSubmit();});
})();
