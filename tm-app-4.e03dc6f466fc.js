
    /* ================= MYSTIC UNIVERSE V5 — POLISH & PRODUCTION =================
       Lớp hoàn thiện chạy sau toàn bộ logic V3/V4 (không sửa hành vi cốt lõi):
       kiểm tra dữ liệu nội tuyến · giai đoạn tải theo từng module · chống bấm
       gửi hai lần · xác nhận + hoàn tác cho thao tác xóa · gợi ý theo ngữ
       cảnh cho Tiểu Tiên Nữ · nhóm kết quả tìm kiếm · cài đặt Giảm chuyển
       động · tạm dừng trang trí khi tab ẩn. */
    (function(){
      "use strict";
      function $(id){ return document.getElementById(id); }
      var REDUCED5 = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function pad2(n){ return (n < 10 ? "0" : "") + n; }
      function todayStr(){ var d = new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
      function dobProblem(val){
        if (!val) return "";
        if (val > todayStr()) return "future";
        var y = parseInt(String(val).split("-")[0], 10);
        if (isNaN(y) || y < 1924) return "range";
        return "";
      }
      function markInvalid(inp, bad){ if (inp) inp.classList.toggle("field-invalid", !!bad); }
      ["fDate","cDate1","cDate2","pDob","bDob","famQDob","dtQDob","dtFrom","dtTo"].forEach(function(id){
        var el = $(id); if (el) el.addEventListener("input", function(){ el.classList.remove("field-invalid"); });
      });
      /* Năm sinh chỉ gồm đúng 4 chữ số: khi thiếu max, trường năm của trình
         duyệt cho gõ tới 6 chữ số (kiểu 16/01/222222). Thuộc tính max ở HTML
         đã khóa cứng 4 chữ số; thêm ở đây: max động = hôm nay cho các ô ngày
         sinh (chọn/gõ ngày tương lai cũng bị chặn ngay tại ô) và lớp cắt năm
         thừa nếu giá trị lọt vào bằng dán hoặc đặt bằng code. */
      ["fDate","cDate1","cDate2","pDob","famQDob","dtQDob"].forEach(function(id){
        var el = $(id); if (el) el.max = todayStr();
      });
      (function(){ var bd = $("bDob"); if (bd) bd.max = (new Date().getFullYear() + 2) + "-12-31"; })();
      function clampYearDigits(el){
        if (!el || !el.value) return;
        var p = el.value.split("-");
        if (p.length === 3 && p[0].length > 4) el.value = p[0].slice(0, 4) + "-" + p[1] + "-" + p[2];
      }
      Array.prototype.forEach.call(document.querySelectorAll('input[type="date"]'), function(el){
        el.addEventListener("input", function(){ clampYearDigits(el); });
        el.addEventListener("change", function(){ clampYearDigits(el); });
      });
      /* Giới hạn độ dài ô tên — cắt bớt lặng lẽ, giữ nguyên dấu tiếng Việt */
      [["fName",60],["cName1",60],["cName2",60],["pName",60],["pRelCustom",40],["bSurname",30],["bMiddle",30],["bFather",60],["bMother",60],["famQName",60],["dtQName",60],["bInclude",120],["bExclude",120],["dtCustomText",120],["fairyText",200]].forEach(function(p){
        var el = $(p[0]); if (el) el.maxLength = p[1];
      });

      /* ---------- Kiểm tra dữ liệu: chặn trước khi handler gốc chạy ---------- */
      document.addEventListener("submit", function(ev){
        var f = ev.target;
        if (f.id === "oracleForm") {
          var d = $("fDate");
          if (d && d.value) {
            var pr = dobProblem(d.value);
            if (pr) {
              ev.preventDefault(); ev.stopPropagation();
              var fe = $("formErr");
              if (fe) fe.textContent = pr === "future" ? "Ngày sinh chưa hợp lệ — ngày sinh không thể ở trong tương lai." : "Ngày sinh chưa hợp lệ — năm sinh cần từ 1924 đến nay.";
              markInvalid(d, true); d.focus();
            } else markInvalid(d, false);
          }
        }
        if (f.id === "personForm") {
          var nm = $("pName"), db = $("pDob"), bad = false, firstBad = null;
          var ne = $("pNameErr"), de = $("pDobErr");
          var nameOk = !!(nm && nm.value.trim());
          if (ne) ne.textContent = nameOk ? "" : "Hãy nhập họ tên.";
          markInvalid(nm, !nameOk);
          if (!nameOk) { bad = true; firstBad = nm; }
          var pr2 = db && db.value ? dobProblem(db.value) : "empty";
          if (de) de.textContent = pr2 === "empty" ? "Hãy chọn ngày sinh (dương lịch)." : pr2 === "future" ? "Ngày sinh chưa hợp lệ — không thể chọn ngày trong tương lai." : pr2 === "range" ? "Ngày sinh chưa hợp lệ — năm sinh cần từ 1924 đến nay." : "";
          if (pr2) { markInvalid(db, true); bad = true; if (!firstBad) firstBad = db; } else markInvalid(db, false);
          if (bad) { ev.preventDefault(); ev.stopPropagation(); if (firstBad) firstBad.focus(); }
        }
        if (f.id === "babyForm") {
          var bd = $("bDob");
          if (bd && bd.value) {
            var y = parseInt(bd.value.split("-")[0], 10);
            if (isNaN(y) || y < 1900 || y > 2200) {
              ev.preventDefault(); ev.stopPropagation();
              var be = $("babyErr"); if (be) be.textContent = "Ngày sinh / dự sinh chưa hợp lệ — bạn kiểm tra lại năm nhé.";
              markInvalid(bd, true); bd.focus();
            } else markInvalid(bd, false);
          }
        }
      }, true);
      /* Thêm nhanh người (Gia đình / Ngày tốt): ngày sinh không thể ở tương lai */
      document.addEventListener("click", function(ev){
        var id = ev.target && ev.target.id;
        if (id !== "famQAdd" && id !== "dtQAdd") return;
        var dob = $(id === "famQAdd" ? "famQDob" : "dtQDob");
        var err = $(id === "famQAdd" ? "famErr" : "dtErr");
        if (dob && dob.value && dobProblem(dob.value) === "future") {
          ev.preventDefault(); ev.stopPropagation();
          if (err) err.textContent = "Ngày sinh chưa hợp lệ — không thể chọn ngày trong tương lai.";
          markInvalid(dob, true); dob.focus();
        }
      }, true);

      /* ---------- Giai đoạn tải theo module + khóa nút gửi ---------- */
      function cycleStage(el, msgs){
        if (!el) return function(){};
        var i = 0; el.textContent = msgs[0];
        var t = setInterval(function(){ i = (i + 1) % msgs.length; el.textContent = msgs[i]; }, 750);
        return function(){ clearInterval(t); };
      }
      function watchLoading(loadId, msgs, btn){
        var load = $(loadId); if (!load) return;
        var stage = load.querySelector(".load-stage");
        if (!stage) { stage = document.createElement("p"); stage.className = "load-stage"; load.appendChild(stage); }
        var stop = null;
        function syncLoading(){
          var vis = !load.hidden;
          if (vis && !stop) { stop = cycleStage(stage, msgs); if (btn) btn.disabled = true; }
          else if (!vis && stop) { stop(); stop = null; if (btn) btn.disabled = false; }
        }
        new MutationObserver(syncLoading).observe(load,{attributes:true,attributeFilter:['hidden']});
        syncLoading();
      }
      watchLoading("famLoading", ["Đang đối chiếu từng cặp trong gia đình…", "Đang vẽ bản đồ chòm sao…", "Đang tổng hợp điểm mạnh và gợi ý…"], $("famAnalyze"));
      watchLoading("dtLoading", ["Đang tính âm lịch và Can Chi từng ngày…", "Đang chấm Hoàng đạo · Trực · giờ tốt…", "Đang xếp hạng các ngày ứng cử…"], $("dtRun"));
      watchLoading("babyLoading", ["Đang lọc tên theo phong cách và ý nghĩa…", "Đang lắng nghe âm điệu khi đọc cùng họ…", "Đang sắp xếp những gợi ý đẹp nhất…"], $("babySubmit"));
      watchLoading("oracleVeil", ["Đang đối chiếu lịch âm — dương…", "Đang dựng khung 12 cung tham khảo…", "Đang tổng hợp dữ kiện và nội dung tự quan sát…"], document.querySelector("#oracleForm button[type='submit']"));

      /* ---------- Tương hợp đôi lứa: thêm trạng thái tải “Đang đối chiếu hai hồ sơ…” ---------- */
      var compatBusy = false, compatStopStage = null;
      function ensureCompatLoading(){
        var box = $("compatLoading"); if (box) return box;
        box = document.createElement("div");
        box.id = "compatLoading"; box.hidden = true;
        box.innerHTML = '<p class="loading-msg">Đang đối chiếu hai hồ sơ…</p><p class="load-stage"></p><p style="text-align:center;color:var(--gold);letter-spacing:.6em" aria-hidden="true">✦ ✦ ✦</p>';
        var res = $("compatResult");
        if (res && res.parentNode) res.parentNode.insertBefore(box, res);
        return box;
      }
      document.addEventListener("submit", function(ev){
        if (ev.target.id !== "compatForm") return;
        var d1 = $("cDate1"), d2 = $("cDate2");
        var badEl = null;
        [d1, d2].forEach(function(d){ if (d && d.value && dobProblem(d.value) === "future") badEl = d; });
        if (badEl) {
          ev.preventDefault(); ev.stopPropagation();
          var ce = $("compatErr"); if (ce) ce.textContent = "Ngày sinh chưa hợp lệ — ngày sinh không thể ở trong tương lai.";
          markInvalid(badEl, true); badEl.focus();
          return;
        }
        if (compatBusy) { compatBusy = false; return; }
        if (!d1 || !d2 || !d1.value || !d2.value) return;
        ev.preventDefault(); ev.stopPropagation();
        compatBusy = true;
        var box = ensureCompatLoading();
        box.hidden = false;
        compatStopStage = cycleStage(box.querySelector(".load-stage"), ["Đang đối chiếu con giáp của hai người…", "Đang so ngũ hành nạp âm…", "Đang cân bằng các điểm lệch…"]);
        var btn = document.querySelector("#compatForm button[type='submit']");
        if (btn) btn.disabled = true;
        setTimeout(function(){
          box.hidden = true;
          if (compatStopStage) { compatStopStage(); compatStopStage = null; }
          if (btn) btn.disabled = false;
          var f = $("compatForm");
          if (f && f.requestSubmit) f.requestSubmit();
          else { compatBusy = false; }
        }, REDUCED5 ? 80 : 850);
      }, true);

      /* ---------- Xác nhận + Hoàn tác cho thao tác xóa ---------- */
      var cfmEl = document.createElement("div");
      cfmEl.className = "cfm"; cfmEl.hidden = true;
      cfmEl.innerHTML = '<div class="cfm-back"></div><div class="cfm-card" role="alertdialog" aria-modal="true" aria-labelledby="cfmTitle"><h3 id="cfmTitle"></h3><div id="cfmBody"></div><div class="cfm-actions"><button type="button" class="btn ghost" id="cfmCancel">Hủy</button><button type="button" class="btn danger" id="cfmOk">Xóa</button></div></div>';
      document.body.appendChild(cfmEl);
      var cfmResolve = null;
      function confirmDialog(title, bodyHtml, okLabel){
        return new Promise(function(res){
          cfmResolve = res;
          $("cfmTitle").textContent = title;
          $("cfmBody").innerHTML = bodyHtml;
          $("cfmOk").textContent = okLabel || "Xóa";
          cfmEl.hidden = false;
          $("cfmCancel").focus();
        });
      }
      function closeCfm(v){ cfmEl.hidden = true; if (cfmResolve) { cfmResolve(v); cfmResolve = null; } }
      $("cfmCancel").addEventListener("click", function(){ closeCfm(false); });
      $("cfmOk").addEventListener("click", function(){ closeCfm(true); });
      cfmEl.querySelector(".cfm-back").addEventListener("click", function(){ closeCfm(false); });
      document.addEventListener("keydown", function(ev){ if (ev.key === "Escape" && !cfmEl.hidden) closeCfm(false); });

      var toast = document.createElement("div");
      toast.className = "undo-toast"; toast.setAttribute("role", "status");
      toast.innerHTML = '<span id="undoMsg">Đã xóa dữ liệu</span><button type="button" id="undoBtn">Hoàn tác</button>';
      document.body.appendChild(toast);
      var undoFn = null, undoTimer = null;
      function showUndo(msg, fn){
        $("undoMsg").textContent = msg;
        $("undoBtn").style.display = fn ? "" : "none";
        undoFn = fn || null;
        toast.classList.add("show");
        if (undoTimer) clearTimeout(undoTimer);
        undoTimer = setTimeout(function(){ toast.classList.remove("show"); undoFn = null; }, 10000);
      }
      $("undoBtn").addEventListener("click", function(){
        if (undoFn) undoFn();
        toast.classList.remove("show"); undoFn = null;
      });

      var STORE_KEYS = ["mv3_settings","mv3_fav_names","mv3_profile","mv3_compat_history","mv3_tarot_journal","tm_tarot_journal_v1","mv4_people","mv4_active_person","mv4_saved_dates","mv4_family_results","tm_dream_reflections_v1","tm_folk_journal_v1"];
      function snapAll(){
        var s = { store: {}, people: null, active: "", journal: null, favs: null };
        STORE_KEYS.forEach(function(k){ try { s.store[k] = localStorage.getItem(k); } catch(e){ s.store[k] = null; } });
        try { s.people = JSON.parse(JSON.stringify(people)); s.active = activePersonId; } catch(e){}
        try { s.journal = JSON.parse(JSON.stringify(tarotJournal)); } catch(e){}
        try { s.favs = JSON.parse(JSON.stringify(babyFavs)); } catch(e){}
        return s;
      }
      function restoreAll(s){
        STORE_KEYS.forEach(function(k){
          try {
            if (s.store[k] === null || s.store[k] === undefined) localStorage.removeItem(k);
            else localStorage.setItem(k, s.store[k]);
          } catch(e){}
        });
        try { people = s.people || []; activePersonId = s.active || ""; } catch(e){}
        try { tarotJournal = s.journal || []; } catch(e){}
        try { babyFavs = s.favs || []; } catch(e){}
        try { renderPeople(); } catch(e){}
        try { refreshProfilePickers(); } catch(e){}
        try { renderProfile(); } catch(e){}
        try { renderFavs(); } catch(e){}
        try { renderJournal(); } catch(e){}
        try { renderSavedDates(); } catch(e){}
        try { renderDreamSaved(); } catch(e){}
        window.dispatchEvent(new Event("tm-folk-storage-changed"));
        showUndo("Đã khôi phục lại dữ liệu", null);
      }
      var cfmBypass = {};
      document.addEventListener("click", function(ev){
        var t = ev.target && ev.target.closest ? ev.target.closest("#clearProfile, #clearPeople, #journalClear") : null;
        if (!t) return;
        if (cfmBypass[t.id]) { cfmBypass[t.id] = false; return; }
        ev.preventDefault(); ev.stopPropagation();
        var id = t.id;
        if (id === "journalClear") {
          if (typeof tarotJournal === "undefined" || !tarotJournal.length) { showUndo("Nhật ký Tarot đang trống — chưa có gì để xóa.", null); return; }
          confirmDialog("Xóa toàn bộ nhật ký Tarot?", '<p style="color:var(--ink-soft);font-size:.93rem;margin:.2em 0">Toàn bộ lần rút trong danh sách và nhật ký đã lưu trên trình duyệt này sẽ bị xóa. Bạn vẫn bấm được “Hoàn tác” ngay sau khi xóa.</p>', "Xóa nhật ký").then(function(ok){
            if (!ok) return;
            var snap = snapAll();
            cfmBypass[id] = true; t.click();
            showUndo("Đã xóa nhật ký Tarot", function(){ restoreAll(snap); });
          });
          return;
        }
        var body = '<p style="color:var(--ink-soft);font-size:.93rem;margin:.2em 0">Thao tác này sẽ xóa khỏi thiết bị này:</p><ul>' +
          '<li>Hồ sơ gia đình (' + (typeof people !== "undefined" && people ? people.length : 0) + ' người)</li>' +
          '<li>Tên bé đã lưu yêu thích</li>' +
          '<li>Nhật ký Tarot, Giấc Mơ &amp; lịch sử tương hợp đã lưu</li>' +
          '<li>Kết quả gia đình &amp; ngày tốt đã lưu</li><li>Kết quả Nốt ruồi, Sao giải hạn và Chỉ tay đã lưu</li></ul>' +
          '<p style="color:var(--ink-mute);font-size:.86rem;margin:.2em 0">Ngay sau khi xóa, bạn có 10 giây để bấm “Hoàn tác”.</p>';
        confirmDialog(id === "clearProfile" ? "Xóa toàn bộ dữ liệu đã lưu?" : "Xóa toàn bộ Hồ Sơ Gia Đình?", body, "Xóa toàn bộ").then(function(ok){
          if (!ok) return;
          var snap = snapAll();
          cfmBypass[id] = true; t.click();
          showUndo("Đã xóa dữ liệu", function(){ restoreAll(snap); });
        });
      }, true);

      /* ---------- Tiểu Tiên Nữ V3: gợi ý theo module + trả lời riêng ---------- */
      var SUGGESTS = {
        "la-so": ["Tôi nên bắt đầu từ đâu?", "Tìm cung của tôi", "Sinh tháng 1 sao vẫn tuổi năm cũ?", "Xem ngày tốt dùng thế nào?"],
        "con-giap": ["Sinh tháng 1 sao vẫn tuổi năm cũ?", "Tìm cung của tôi"],
        "gia-dinh": ["So sánh bố và con", "Bản đồ gia đình đọc thế nào?"],
        "ho-so-gia-dinh": ["So sánh bố và con", "Bản đồ gia đình đọc thế nào?"],
        "dat-ten": ["Gợi ý tên nhẹ nhàng cho bé gái", "Tên nào hợp với họ Nguyễn?"],
        "ngay-tot": ["Tôi muốn chọn ngày khai trương", "Có thể nhập việc riêng không?"],
        "tarot": ["Rút 1 hay 3 lá?", "Lá ngược nghĩa là gì?"]
      };
      var DEFAULT_SUGGESTS = SUGGESTS["la-so"];
      var sugBox = document.createElement("div");
      sugBox.className = "fairy-suggests";
      sugBox.id = "fairySuggests";
      sugBox.setAttribute("aria-label", "Gợi ý hỏi theo khu vực bạn đang xem");
      var ctxEl = $("fairyContext");
      if (ctxEl && ctxEl.parentNode) ctxEl.parentNode.insertBefore(sugBox, ctxEl.nextSibling);
      function renderSuggests(){
        var list = (typeof currentModule !== "undefined" && SUGGESTS[currentModule]) || DEFAULT_SUGGESTS;
        sugBox.innerHTML = '<span class="fs-label">Gợi ý cho khu vực này</span>' + list.map(function(s){
          return '<button type="button" class="fs-chip">' + s + '</button>';
        }).join("");
        sugBox.querySelectorAll(".fs-chip").forEach(function(b){
          b.addEventListener("click", function(){
            var v = b.textContent;
            fairySay(esc(v), true);
            fairyAnswer(v);
          });
        });
      }
      if (typeof updateFairyContext === "function") {
        var ufcOrig = updateFairyContext;
        updateFairyContext = function(){ ufcOrig(); renderSuggests(); };
      }
      renderSuggests();

      function answerV3(text){
        var q = String(text || "").toLowerCase();
        function go(tab, label){ return ' <br><button type="button" class="btn ghost small" data-fairy-go="' + tab + '" style="margin-top:8px">→ ' + label + '</button>'; }
        function say(html){
          fairyState("thinking");
          var think = fairySay('<span class="think-dots"><i></i><i></i><i></i></span> Tiểu Tiên Nữ đang ngẫm…');
          setTimeout(function(){
            if (think) think.remove();
            fairyState("talking");
            fairySay(html);
            fairyLog.querySelectorAll("[data-fairy-go]").forEach(function(b){
              if (b.__bound) return; b.__bound = true;
              b.addEventListener("click", function(){ fairyNav(b.getAttribute("data-fairy-go")); closeFairy(); });
            });
            setTimeout(function(){ fairyState("success"); setTimeout(resetFairyIdle, 1600); }, 500);
          }, 550);
          return true;
        }
        if (q.indexOf("bắt đầu từ đâu") >= 0) return say("Bắt đầu nhẹ nhàng thế này nhé ✦ <b>1)</b> Tạo Hồ Sơ Gia Đình một lần — mọi công cụ sau đó tự điền sẵn. <b>2)</b> Lập Lá Số để hiểu tổng quan về mình. <b>3)</b> Khi có việc cụ thể thì xem Tương hợp, Đặt tên hoặc Chọn ngày tốt. Mọi kết quả đều là tham khảo văn hóa để suy ngẫm, không phải phán quyết." + go("ho-so-gia-dinh", "Tạo hồ sơ đầu tiên") + go("la-so", "Lập lá số"));
        if (q.indexOf("tìm cung của tôi") >= 0 || q.indexOf("cung của tôi") >= 0) return say("Cung hoàng đạo tính theo <b>ngày + tháng sinh dương lịch</b>. Bạn mở mục 12 Cung Hoàng Đạo và đối chiếu khoảng ngày trên từng thẻ — hoặc lập Lá Số, trang sẽ tự hiện cung của bạn kèm con giáp và bản mệnh." + go("hoang-dao", "Mở 12 cung hoàng đạo") + go("la-so", "Lập lá số để biết cung"));
        if (q.indexOf("so sánh bố và con") >= 0) return say("Trong Tương Hợp Gia Đình 👪 bạn chọn Bố và Con vào danh sách (từ Hồ Sơ Gia Đình hoặc thêm nhanh), chọn chế độ <b>C · Chọn hai thành viên</b> rồi bấm Xem — hoặc bấm thẳng vào đường nối Bố ↔ Con trên bản đồ / ô giao nhau trong ma trận để mở chi tiết cặp: điểm tương đồng, khác biệt, giao tiếp, cảm xúc, hỗ trợ nhau, điểm dễ xung đột và gợi ý thấu hiểu." + go("gia-dinh", "Mở Tương hợp gia đình"));
        if (q.indexOf("bản đồ gia đình") >= 0) return say("Bản đồ chòm sao gia đình ✦ Mỗi người là một ngôi sao; đường nối có màu: <b>vàng</b> = hòa hợp nổi bật, <b>tím</b> = bổ trợ cho nhau, <b>xanh dương</b> = êm đềm / trung tính, <b>san hô</b> = cần thêm thấu hiểu. Bấm vào một ngôi sao để làm nổi bật các quan hệ của người đó; bấm vào đường nối để xem chi tiết cặp. Chỉ số là tham khảo diễn giải — không cặp nào bị gọi là “xấu” cả." + go("gia-dinh", "Xem bản đồ gia đình"));
        if (q.indexOf("tên nhẹ nhàng") >= 0) return say("Tên nhẹ nhàng cho bé gái 👶 Trong Đặt Tên Cho Bé: chọn giới tính <b>Nữ</b>, tick phong cách <b>Dịu dàng</b> / <b>Thanh lịch</b> và ý nghĩa <b>Bình an</b> — hệ thống sẽ ưu tiên những tên như An, Yên, Chi, Lan, Hân… kèm điểm âm điệu khi đọc cùng họ. Bấm “So sánh” ở tối đa 3 thẻ tên để đặt cạnh nhau trước khi chốt." + go("dat-ten", "Mở Đặt tên cho bé"));
        if (q.indexOf("họ nguyễn") >= 0 || q.indexOf("hợp với họ") >= 0) return say("Họ Nguyễn rất “dễ tính” khi ghép tên — hợp với nhiều tên đệm như Ngọc, Minh, Bảo, Khánh. Trong Đặt Tên Cho Bé, cứ nhập họ <b>Nguyễn</b>: mỗi thẻ tên đều có điểm <b>hài hòa khi đọc cùng họ</b> và bảng so sánh có hẳn một hàng riêng cho tiêu chí này." + go("dat-ten", "Thử với họ Nguyễn"));
        if (q.indexOf("khai trương") >= 0) return say("Chọn ngày khai trương 📅 Vào Xem Ngày Tốt: Bước 1 chọn chủ / người sáng lập, Bước 2 chọn thẻ <b>Khai trương</b> (hoặc Bắt đầu kinh doanh), Bước 3 chọn khoảng ngày. Kết quả được chấm bằng quy tắc lịch xác định, có Top 1 / 3 / 5 và so sánh tối đa 3 ngày." + go("ngay-tot", "Mở Xem Ngày Tốt"));
        if (q.indexOf("việc riêng") >= 0 || q.indexOf("nhập việc") >= 0) return say("Được nhé ✦ Trong Xem Ngày Tốt, chọn thẻ <b>📝 Việc khác</b> ở Bước 2 và mô tả việc của bạn (VD: “Mở studio quay video”). Hệ thống sẽ hiện rõ “Chúng tôi đã phân loại việc này thành: …” và cho bạn <b>đổi nhóm</b> nếu chưa đúng — không tự đoán ngầm. Riêng việc liên quan điều trị / y tế, trang không chấm điểm tử vi." + go("ngay-tot", "Thử việc khác"));
        if (q.indexOf("rút 1 hay 3") >= 0 || q.indexOf("1 lá hay 3") >= 0 || q.indexOf("rút 1 lá") >= 0) return say("Quy tắc dễ nhớ 🃏 <b>1 lá</b>: một thông điệp trọng tâm cho hôm nay hoặc một câu hỏi gọn. <b>3 lá</b>: xem dòng chảy Quá khứ – Hiện tại – Tương lai của một chuyện. <b>Celtic Cross 10 lá</b>: khi vấn đề lớn và cần phân tích nhiều lớp." + go("tarot", "Mở Tarot"));
        if (q.indexOf("lá ngược") >= 0) return say("Lá ngược (reversed) là lá xuất hiện quay đầu 180° 🃏 Ý nghĩa thường là năng lượng của lá bị <b>chậm lại, hướng vào bên trong</b> hoặc cần được nhìn từ mặt trái — không đơn giản là “xấu”. Mỗi lá trên trang đều có luận giải riêng cho chiều xuôi và chiều ngược." + go("tarot", "Trải bài thử"));
        var lunarQ = q.indexOf("lịch dương") >= 0 || q.indexOf("lich duong") >= 0 || q.indexOf("dương lịch") >= 0 || q.indexOf("duong lich") >= 0 || q.indexOf("trước tết") >= 0 || q.indexOf("truoc tet") >= 0 || q.indexOf("năm âm") >= 0 || q.indexOf("nam am") >= 0 || q.indexOf("đầu năm dương") >= 0 || q.indexOf("tháng 1") >= 0 || q.indexOf("thang 1") >= 0 || q.indexOf("sinh tháng") >= 0 || ((q.indexOf("tuổi") >= 0 || q.indexOf("tuoi") >= 0) && (q.indexOf("tỵ") >= 0 || q.indexOf("năm cũ") >= 0 || q.indexOf("nam cu") >= 0)) || (((q.indexOf("tại sao") >= 0 || q.indexOf("tai sao") >= 0 || q.indexOf("vì sao") >= 0 || q.indexOf("vi sao") >= 0 || q.indexOf("sao lại") >= 0 || q.indexOf("sao vẫn") >= 0) && (q.indexOf("tuổi") >= 0 || q.indexOf("tuoi") >= 0 || q.indexOf("con giáp") >= 0)));
        if (lunarQ) return say("Thắc mắc này rất nhiều người gặp vì quen tính theo <b>lịch dương</b> ✦ Tuổi con giáp, Can Chi năm và mệnh nạp âm tính theo <b>năm âm lịch</b> — mốc đổi tuổi là <b>Tết Nguyên Đán</b>, không phải ngày 1/1 dương lịch. Ai sinh vào tháng 1 hoặc đầu tháng 2 dương lịch mà <b>chưa tới Tết</b> thì vẫn thuộc tuổi của năm âm lịch trước.<br><br>Ví dụ cụ thể: sinh <b>16/01/2002</b> dương lịch thì lúc đó vẫn là <b>04/12/2001 âm lịch, năm Tân Tỵ</b>, còn Tết chuyển sang năm Nhâm Ngọ là <b>12/02/2002</b> — sinh trước mốc đó gần một tháng nên vẫn là <b>tuổi Tỵ (Tân Tỵ, mệnh Kim)</b>. Phải sinh từ 12/02/2002 trở đi mới sang tuổi Ngọ.<br><br>Riêng <b>cung hoàng đạo</b> Tây phương lại tính theo ngày tháng dương lịch, nên sinh 16/01 vẫn là <b>Ma Kết</b> — hai kết quả cùng đúng, chỉ khác hệ quy chiếu thôi. Khi lập lá số, bạn cứ nhập ngày dương như trên giấy tờ, trang tự đổi sang âm lịch để tính tuổi cho đúng.<br><br>Lưu ý thêm: một số hệ Bát Tự / Tứ Trụ lấy mốc <b>Lập Xuân</b> (năm 2002 vào khoảng 04/02/2002) thay cho Tết Nguyên Đán, nên các ngày 04/02–11/02/2002 có thể cho kết quả khác tùy trường phái — Thiên Mệnh thống nhất tính theo Tết Nguyên Đán. Còn 16/01/2002 thì cả hai cách đều chưa sang Nhâm Ngọ nên vẫn là Tỵ." + go("la-so", "Lập lá số để đối chiếu") + go("con-giap", "Xem 12 con giáp"));
        return false;
      }
      if (typeof fairyAnswer === "function") {
        var faOrig = fairyAnswer;
        fairyAnswer = function(text){
          if (answerV3(text)) return;
          faOrig(text);
        };
      }
      /* Khi bàn phím di động mở: nâng panel trợ lý lên trên bàn phím */
      if (window.visualViewport) {
        var vv = window.visualViewport;
        vv.addEventListener("resize", function(){
          var panel = $("fairyPanel"); if (!panel) return;
          var kb = window.innerHeight - vv.height;
          if (!panel.hidden && kb > 120) {
            panel.style.bottom = (kb + 66) + "px";
            panel.style.maxHeight = Math.max(260, vv.height - 96) + "px";
          } else if (!panel.hidden) {
            panel.style.bottom = ""; panel.style.maxHeight = "";
          }
        });
      }

      /* ---------- Tìm kiếm toàn cục: nhóm kết quả + lối tắt theo năm / hồ sơ ---------- */
      (function(){
        var input = $("globalSearch"), results = $("searchResults");
        if (!input || !results) return;
        input.addEventListener("input", function(){
          setTimeout(function(){
            if (!results.classList.contains("show")) return;
            var items = Array.prototype.slice.call(results.querySelectorAll(".search-item"));
            if (!items.length) return;
            var groups = [["Công cụ", []], ["Con giáp", []], ["Cung hoàng đạo", []], ["Tarot", []], ["FAQ", []], ["Hồ sơ / lịch sử", []]];
            items.forEach(function(el){
              var act = el.getAttribute("data-act") || "";
              var gi = el.__v5group != null ? el.__v5group : act.indexOf("zodiac:") === 0 ? 1 : act.indexOf("astro:") === 0 ? 2 : act === "tarot" ? 3 : act.indexOf("faq:") === 0 ? 4 : 0;
              groups[gi][1].push(el);
            });
            var q = input.value.trim().toLowerCase();
            function mkItem(glyph, title, sub, tab){
              var b = document.createElement("button");
              b.type = "button"; b.className = "search-item";
              b.innerHTML = '<span class="si-g" aria-hidden="true">' + glyph + '</span><span><span class="si-t">' + esc(title) + '</span><span class="si-s">' + esc(sub) + '</span></span>';
              b.addEventListener("click", function(){ results.classList.remove("show"); results.innerHTML = ""; input.value = ""; goToTab(tab); });
              return b;
            }
            if (/^\d{4}$/.test(q)) {
              var yr = parseInt(q, 10);
              if (yr >= 1900 && yr <= 2100) {
                groups[0][1].push(mkItem("☀", "Xem tử vi hôm nay cho người sinh " + yr, "Vận trình theo ngày thật cho tuổi của năm " + yr, "hom-nay"));
                groups[0][1].push(mkItem("💞", "Tương hợp cho người sinh " + yr, "Đối chiếu con giáp · ngũ hành với người thương", "tuong-hop"));
                groups[0][1].push(mkItem("📅", "Xem ngày tốt theo tuổi " + yr, "Người + Việc + Khoảng ngày", "ngay-tot"));
              }
            }
            try {
              if (typeof people !== "undefined" && people && q.length >= 2) {
                people.forEach(function(p){
                  if (p.name && p.name.toLowerCase().indexOf(q) >= 0)
                    groups[5][1].push(mkItem(profileOf(p.dob).zd.glyph, p.name + " · " + relLabel(p), "Hồ sơ đã lưu · Sinh " + fmtDob(p.dob), "ho-so-gia-dinh"));
                });
              }
            } catch(e){}
            results.innerHTML = "";
            groups.forEach(function(g){
              if (!g[1].length) return;
              var h = document.createElement("div");
              h.className = "search-group"; h.textContent = g[0];
              results.appendChild(h);
              g[1].forEach(function(el){ results.appendChild(el); });
            });
          }, 30);
        });
      })();

      /* ---------- Cài đặt Giảm chuyển động + tạm dừng trang trí khi tab ẩn ---------- */
      function settings5(){ try { return mv3Settings(); } catch(e){ return { saving: true }; } }
      function applyRM(){
        var s = settings5();
        document.documentElement.classList.toggle("rm", !!s.rm);
        var b = $("toggleRM");
        if (b) b.textContent = s.rm ? "Giảm chuyển động: Đang bật" : "Giảm chuyển động: Đang tắt";
      }
      document.addEventListener("visibilitychange", function(){
        document.documentElement.classList.toggle("paused", !!document.hidden);
      });
      var profPanel = document.querySelector("#page-ho-so .panel");
      if (profPanel && !$("toggleRM")) {
        var row = document.createElement("div");
        row.className = "switch-row"; row.style.marginTop = "16px";
        row.innerHTML = '<div><b style="color:var(--gold-bright)">Giảm chuyển động</b><p style="margin:.2em 0 0;color:var(--ink-mute);font-size:.88rem">Tắt hiệu ứng xoay vòng hoàng đạo, trôi tinh vân và lật bài trên toàn trang — độc lập với cài đặt hệ điều hành. Trang không có tài khoản hay đồng bộ đám mây: mọi dữ liệu chỉ nằm trên thiết bị này.</p></div><button type="button" class="btn ghost small" id="toggleRM">Giảm chuyển động: Đang tắt</button>';
        var clearRow = profPanel.querySelector(".export-row");
        if (clearRow) clearRow.insertAdjacentElement("afterend", row);
        else profPanel.appendChild(row);
        $("toggleRM").addEventListener("click", function(){
          var s = settings5(); s.rm = !s.rm;
          try { mv3Save(MV3_KEYS.settings, s); } catch(e){}
          applyRM();
        });
      }
      applyRM();
    })();
    