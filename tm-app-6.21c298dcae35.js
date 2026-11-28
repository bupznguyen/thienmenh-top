
    /* ===== Khung giao diện mới: header trên cùng · lời chào · toggle · Buy Me a Coffee · parallax hero =====
       Chỉ điều khiển trình bày và gọi lại đúng các nút điều hướng sẵn có (nav.tabs) —
       không thêm logic tử vi / tính toán nào mới. */
    (function tmShell(){
      "use strict";
      function byId(id){ return document.getElementById(id); }
      function clickTab(tab){
        var b = document.querySelector("nav.tabs [data-tab='" + tab + "']");
        if (b) b.click();
      }
      function reducedMotion(){
        return document.documentElement.classList.contains("rm") ||
          (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      }
      /* --- Điều hướng trên header --- */
      document.querySelectorAll("[data-hnav]").forEach(function(b){
        b.addEventListener("click", function(){
          var t = b.getAttribute("data-hnav");
          document.querySelectorAll("[data-hnav]").forEach(function(item){ item.classList.toggle("on", item === b); });
          if (t === "la-so-form") {
            clickTab("la-so");
            setTimeout(function(){
              var f = byId("oracleForm"); if (!f) return;
              var rm = reducedMotion();
              (byId("chartStage") || f).scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
              setTimeout(function(){ var n = byId("fName"); if (n) { try { n.focus({ preventScroll: true }); } catch(e){ n.focus(); } } }, rm ? 60 : 650);
            }, 120);
          } else if (t === "discover") {
            clickTab("la-so");
            setTimeout(function(){ var h = byId("discoverHead"); if (h) h.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" }); }, 120);
          } else clickTab(t);
        });
      });
      var brand = byId("brandHome");
      if (brand) brand.addEventListener("click", function(){ clickTab("la-so"); window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" }); });
      var headUser = byId("headUser");
      if (headUser) headUser.addEventListener("click", function(){ clickTab("ho-so"); });
      /* --- Đồng bộ trạng thái active của header theo trang đang mở --- */
      function syncHead(){
        var act = document.querySelector("section.page.active");
        var tab = act ? act.id.replace("page-", "") : "la-so";
        var current = document.querySelector("[data-hnav].on");
        var currentKey = current ? current.getAttribute("data-hnav") : "";
        if (tab === "la-so" && (currentKey === "la-so-form" || currentKey === "discover")) tab = currentKey;
        document.querySelectorAll("[data-hnav]").forEach(function(b){
          b.classList.toggle("on", b.getAttribute("data-hnav") === tab);
        });
      }
      if (window.MutationObserver) {
        var mo = new MutationObserver(syncHead);
        document.querySelectorAll("section.page").forEach(function(s){ mo.observe(s, { attributes: true, attributeFilter: ["class"] }); });
      }
      syncHead();
      /* --- Lời chào: tên từ hồ sơ đã lưu (người đang chọn, else hồ sơ “Tôi”), không có thì chỉ “Xin chào” --- */
      function greetName(){
        try {
          var ppl = JSON.parse(localStorage.getItem("mv4_people") || "[]");
          if (!Array.isArray(ppl) || !ppl.length) return "";
          var actId = JSON.parse(localStorage.getItem("mv4_active_person") || "\"\"");
          var me = null;
          ppl.forEach(function(p){ if (p && p.id === actId) me = p; });
          if (!me) ppl.forEach(function(p){ if (!me && p && p.rel === "Tôi") me = p; });
          return (me && me.name) ? String(me.name) : "";
        } catch(e){ return ""; }
      }
      function syncGreet(){
        var g = byId("headGreet"); if (!g) return;
        var n = greetName();
        g.textContent = n ? ("Xin chào, " + n) : "Xin chào";
        var avatarInitials = byId("headInitials");
        if (avatarInitials && headUser) {
          var parts = n.trim().split(/\s+/).filter(Boolean);
          var initials = parts.slice(-2).map(function(part){ return Array.from(part)[0]; }).join("").toLocaleUpperCase("vi");
          avatarInitials.textContent = initials;
          headUser.setAttribute("data-personalized", initials ? "true" : "false");
          headUser.setAttribute("aria-label", "Mở hồ sơ của tôi" + (n ? " — " + n : ""));
        }
      }
      syncGreet();
      window.addEventListener("focus", syncGreet);
      window.addEventListener("storage", syncGreet);
      document.addEventListener("click", function(){ setTimeout(syncGreet, 350); });
      /* --- Ô tìm kiếm trên header dùng chung ô tìm kiếm toàn cục sẵn có --- */
      var hs = byId("headSearch"), gs = byId("globalSearch");
      if (hs && gs) {
        var scrolledForQuery = false;
        hs.addEventListener("input", function(){
          gs.value = hs.value;
          gs.dispatchEvent(new Event("input", { bubbles: true }));
          if (hs.value.trim() && !scrolledForQuery) {
            scrolledForQuery = true;
            var box = document.querySelector(".top-tools");
            if (box) box.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
          }
          if (!hs.value.trim()) scrolledForQuery = false;
        });
      }
      /* --- Toggle sáng / tối (chỉ trong phiên mở trang) --- */
      var tt = byId("themeToggle");
      if (tt) tt.addEventListener("click", function(){
        var light = document.documentElement.getAttribute("data-theme") === "light";
        if (light) { document.documentElement.removeAttribute("data-theme"); tt.textContent = "☾"; tt.setAttribute("aria-pressed", "false"); }
        else { document.documentElement.setAttribute("data-theme", "light"); tt.textContent = "☀"; tt.setAttribute("aria-pressed", "true"); }
      });
      /* --- Buy Me a Coffee: nút header là liên kết tới trang /ung-ho/ (không còn toast) --- */
      /* --- Mobile: FAB Tiên Nữ không che tiêu đề khám phá / CTA hero —
         khi sắp chồng lấn, FAB tạm thu mình (vẫn mở Tiên Nữ được từ thanh dưới) --- */
      var fab = byId("fairyFab");
      if (fab) {
        var fabHideRaf = 0;
        var fabHideCheck = function(){
          fabHideRaf = 0;
          if (window.innerWidth > 760) { fab.classList.remove("tm-fab-hide"); return; }
          var w = fab.offsetWidth || 200, h = fab.offsetHeight || 54;
          var bottomCss = fab.style.bottom ? parseFloat(fab.style.bottom) : 84;
          if (isNaN(bottomCss)) bottomCss = 84;
          var fr = { left: window.innerWidth - 16 - w, right: window.innerWidth - 16,
                     top: window.innerHeight - bottomCss - h, bottom: window.innerHeight - bottomCss };
          var hide = false;
          [document.querySelector(".hero-ctas")].forEach(function(el){
            if (!el || hide) return;
            var r = el.getBoundingClientRect();
            if (r.width && r.height && r.left < fr.right + 6 && r.right > fr.left - 6 && r.top < fr.bottom + 10 && r.bottom > fr.top - 10) hide = true;
          });
          fab.classList.toggle("tm-fab-hide", hide);
        };
        var scheduleFabHide = function(){
          if (fabHideRaf) return;
          if (window.requestAnimationFrame) fabHideRaf = requestAnimationFrame(fabHideCheck);
          else fabHideCheck();
        };
        window.addEventListener("scroll", scheduleFabHide, { passive: true });
        window.addEventListener("resize", scheduleFabHide);
        window.addEventListener("orientationchange", scheduleFabHide);
        document.addEventListener("click", function(){ setTimeout(scheduleFabHide, 400); });
        setTimeout(scheduleFabHide, 600);
      }
      /* --- Parallax hero rất nhẹ (tối đa 6px), tắt khi giảm chuyển động / tab ẩn --- */
      var heroImg = document.querySelector(".hero > img");
      if (heroImg && !reducedMotion()) {
        var ticking = false;
        window.addEventListener("scroll", function(){
          if (ticking) return; ticking = true;
          requestAnimationFrame(function(){
            ticking = false;
            var root = document.documentElement;
            if (root.classList.contains("rm") || root.classList.contains("paused")) { heroImg.style.transform = ""; return; }
            var y = window.scrollY || window.pageYOffset || 0;
            if (y < 720) heroImg.style.transform = "translateY(" + Math.min(y * 0.012, 6).toFixed(2) + "px) scale(1.05)";
          });
        }, { passive: true });
      }
    })();
    
