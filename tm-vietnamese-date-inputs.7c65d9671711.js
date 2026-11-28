
(function vietnameseDateInputs(){
  "use strict";
  var valueDescriptor=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value");
  var active=null,viewDate=null;
  var pop=document.createElement("div");
  pop.className="date-vn-popover";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Chọn ngày");
  pop.innerHTML='<div class="date-vn-head"><button type="button" data-cal-prev aria-label="Tháng trước">‹</button><span class="date-vn-selects"><select id="dateVnMonth" aria-label="Chọn tháng"><option value="0">Tháng 1</option><option value="1">Tháng 2</option><option value="2">Tháng 3</option><option value="3">Tháng 4</option><option value="4">Tháng 5</option><option value="5">Tháng 6</option><option value="6">Tháng 7</option><option value="7">Tháng 8</option><option value="8">Tháng 9</option><option value="9">Tháng 10</option><option value="10">Tháng 11</option><option value="11">Tháng 12</option></select><input id="dateVnYear" type="number" inputmode="numeric" min="1900" max="2100" aria-label="Chọn năm"></span><button type="button" data-cal-next aria-label="Tháng sau">›</button></div><div class="date-vn-week" aria-hidden="true"><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span></div><div class="date-vn-days" id="dateVnDays"></div><div class="date-vn-foot"><button type="button" data-cal-today>Hôm nay</button><button type="button" data-cal-close>Đóng</button></div>';
  document.body.appendChild(pop);
  var monthSelect=pop.querySelector("#dateVnMonth"),yearInput=pop.querySelector("#dateVnYear"),daysBox=pop.querySelector("#dateVnDays");
  function pad(n){return String(n).padStart(2,"0")}
  function isoToText(v){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||"");return m?m[3]+"/"+m[2]+"/"+m[1]:""}
  function parseText(v){
    var m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(v||"").trim());if(!m)return null;
    var d=+m[1],mo=+m[2],y=+m[3],dt=new Date(y,mo-1,d);
    if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d)return null;
    return {date:dt,iso:y+"-"+pad(mo)+"-"+pad(d)};
  }
  function isoDate(v){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||"");if(!m)return null;var d=new Date(+m[1],+m[2]-1,+m[3]);return isNaN(d)?null:d}
  function inRange(native,iso){return (!native.min||iso>=native.min)&&(!native.max||iso<=native.max)}
  function dispatchNative(native){native.dispatchEvent(new Event("input",{bubbles:true}));native.dispatchEvent(new Event("change",{bubbles:true}))}
  function formatTypedDate(text,event){
    var source=text.value,start=text.selectionStart==null?source.length:text.selectionStart;
    var digitsBefore=(source.slice(0,start).match(/\d/g)||[]).length,digits=(source.match(/\d/g)||[]).join("").slice(0,8);
    var deleting=!!(event&&/^delete/i.test(event.inputType||"")),slashes=(source.match(/\//g)||[]).length;
    var formatted=digits.slice(0,2);
    if(digits.length>2||(digits.length===2&&(!deleting||slashes>=1)))formatted+="/";
    formatted+=digits.slice(2,4);
    if(digits.length>4||(digits.length===4&&(!deleting||slashes>=2)))formatted+="/";
    formatted+=digits.slice(4,8);
    if(formatted===source)return;
    var atEnd=start>=source.length,pos=0,seen=0;
    text.value=formatted;
    if(atEnd&&!deleting)pos=formatted.length;
    else if(digitsBefore){
      for(pos=0;pos<formatted.length;pos++){if(/\d/.test(formatted.charAt(pos))&&++seen===digitsBefore){pos++;break}}
    }
    try{text.setSelectionRange(pos,pos)}catch(e){}
  }
  function syncTyped(ctrl,quiet){
    var p=parseText(ctrl.text.value),raw=ctrl.text.value.trim();
    ctrl.setting=true;valueDescriptor.set.call(ctrl.native,p&&inRange(ctrl.native,p.iso)?p.iso:"");ctrl.setting=false;
    var msg="";
    if(raw&&raw.length>=10&&!p)msg="Ngày chưa hợp lệ. Hãy nhập theo dd/mm/yyyy, ví dụ 09/04/1992.";
    else if(p&&!inRange(ctrl.native,p.iso))msg="Ngày nằm ngoài khoảng cho phép.";
    else if(ctrl.required&&!raw)msg="Hãy nhập ngày theo dd/mm/yyyy.";
    ctrl.text.setCustomValidity(msg);
    if(!quiet)dispatchNative(ctrl.native);
  }
  function syncFromNative(ctrl){
    if(ctrl.setting)return;
    var v=valueDescriptor.get.call(ctrl.native);ctrl.text.value=isoToText(v);ctrl.text.setCustomValidity("");
  }
  function selectDate(dt){
    if(!active)return;var iso=dt.getFullYear()+"-"+pad(dt.getMonth()+1)+"-"+pad(dt.getDate());
    if(!inRange(active.native,iso))return;
    active.setting=true;valueDescriptor.set.call(active.native,iso);active.setting=false;
    active.text.value=isoToText(iso);active.text.setCustomValidity("");dispatchNative(active.native);closeCalendar(true);
  }
  function render(){
    if(!active||!viewDate)return;
    var y=viewDate.getFullYear(),m=viewDate.getMonth();monthSelect.value=String(m);yearInput.value=String(y);daysBox.innerHTML="";
    var first=new Date(y,m,1),offset=(first.getDay()+6)%7,start=new Date(y,m,1-offset),selected=isoDate(valueDescriptor.get.call(active.native));
    var now=new Date();now.setHours(0,0,0,0);
    for(var i=0;i<42;i++){
      var dt=new Date(start);dt.setDate(start.getDate()+i);var iso=dt.getFullYear()+"-"+pad(dt.getMonth()+1)+"-"+pad(dt.getDate());
      var b=document.createElement("button");b.type="button";b.textContent=dt.getDate();b.className=dt.getMonth()===m?"":"out";
      if(dt.getTime()===now.getTime())b.classList.add("today");
      if(selected&&dt.getFullYear()===selected.getFullYear()&&dt.getMonth()===selected.getMonth()&&dt.getDate()===selected.getDate())b.classList.add("selected");
      b.disabled=!inRange(active.native,iso);b.setAttribute("aria-label",pad(dt.getDate())+"/"+pad(dt.getMonth()+1)+"/"+dt.getFullYear());
      (function(chosen){b.addEventListener("click",function(){selectDate(chosen)})})(new Date(dt));daysBox.appendChild(b);
    }
  }
  function position(){
    if(!active||pop.hidden)return;var r=active.shell.getBoundingClientRect(),w=Math.min(344,window.innerWidth-24),left=Math.min(window.innerWidth-w-12,Math.max(12,r.left));
    var below=r.bottom+8,estimated=390,top=below+estimated<=window.innerHeight?below:Math.max(12,r.top-estimated-8);
    pop.style.left=left+"px";pop.style.top=top+"px";
  }
  function openCalendar(ctrl){
    active=ctrl;var p=parseText(ctrl.text.value),stored=isoDate(valueDescriptor.get.call(ctrl.native));
    viewDate=p?p.date:(stored||new Date());viewDate=new Date(viewDate.getFullYear(),viewDate.getMonth(),1);pop.hidden=false;render();position();
  }
  function closeCalendar(focus){pop.hidden=true;if(focus&&active)active.text.focus({preventScroll:true});active=null}
  Array.prototype.forEach.call(document.querySelectorAll('input[type="date"]'),function(native){
    var initial=valueDescriptor.get.call(native),wasRequired=native.required,id=native.id,text=document.createElement("input"),button=document.createElement("button"),shell=document.createElement("span");
    shell.className="date-vn-shell";text.type="text";text.className="date-vn-input";text.id=id+"Text";text.placeholder="dd/mm/yyyy";text.inputMode="numeric";text.maxLength=10;text.autocomplete=native.autocomplete||"off";text.required=wasRequired;text.setAttribute("aria-label",native.getAttribute("aria-label")||"Ngày theo định dạng dd/mm/yyyy");
    button.type="button";button.className="date-vn-button";button.innerHTML="▣";button.setAttribute("aria-label","Mở lịch chọn ngày");
    native.parentNode.insertBefore(shell,native);shell.appendChild(text);shell.appendChild(button);shell.appendChild(native);native.type="hidden";native.required=false;
    var ctrl={native:native,text:text,button:button,shell:shell,required:wasRequired,setting:false};native.__vnDate=ctrl;text.value=isoToText(initial);
    try{Object.defineProperty(native,"value",{configurable:true,get:function(){return valueDescriptor.get.call(native)},set:function(v){valueDescriptor.set.call(native,v);syncFromNative(ctrl)}})}catch(e){}
    native.focus=function(){text.focus()};
    var label=document.querySelector('label[for="'+CSS.escape(id)+'"]');if(label)label.setAttribute("for",text.id);
    text.addEventListener("input",function(e){formatTypedDate(text,e);syncTyped(ctrl,false)});
    text.addEventListener("blur",function(){syncTyped(ctrl,true)});
    text.addEventListener("keydown",function(e){if(e.key==="ArrowDown"&&e.altKey){e.preventDefault();openCalendar(ctrl)}else if(e.key==="Escape")closeCalendar(false)});
    button.addEventListener("click",function(){openCalendar(ctrl)});
    new MutationObserver(function(){text.classList.toggle("field-invalid",native.classList.contains("field-invalid"))}).observe(native,{attributes:true,attributeFilter:["class"]});
    if(native.form)native.form.addEventListener("reset",function(){setTimeout(function(){syncFromNative(ctrl)},0)});
  });
  pop.querySelector("[data-cal-prev]").addEventListener("click",function(){viewDate.setMonth(viewDate.getMonth()-1);render()});
  pop.querySelector("[data-cal-next]").addEventListener("click",function(){viewDate.setMonth(viewDate.getMonth()+1);render()});
  monthSelect.addEventListener("change",function(){viewDate.setMonth(Number(monthSelect.value));render()});
  function applyCalendarYear(){var raw=String(yearInput.value);if(!/^\d{4}$/.test(raw))return;var y=Number(raw);if(y>=1900&&y<=2100){viewDate.setFullYear(y);render()}}
  yearInput.addEventListener("input",applyCalendarYear);
  yearInput.addEventListener("change",applyCalendarYear);
  pop.querySelector("[data-cal-today]").addEventListener("click",function(){selectDate(new Date())});
  pop.querySelector("[data-cal-close]").addEventListener("click",function(){closeCalendar(true)});
  document.addEventListener("pointerdown",function(e){if(!pop.hidden&&!pop.contains(e.target)&&!(active&&active.shell.contains(e.target)))closeCalendar(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!pop.hidden)closeCalendar(true)});
  window.addEventListener("resize",position,{passive:true});window.addEventListener("scroll",position,{passive:true,capture:true});
})();
