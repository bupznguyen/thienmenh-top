
    /* Tiểu Tiên Nữ — spec: textarea Enter gửi / Shift+Enter xuống dòng / không gửi khi IME,
       tự giãn tối đa 3 dòng; đồng bộ aria-expanded cho launcher */
    (function(){
      var fab = document.getElementById("fairyFab");
      var panel = document.getElementById("fairyPanel");
      var ta = document.getElementById("fairyText");
      var form = document.getElementById("fairyForm");
      if (fab && panel) {
        var sync = function(){ fab.setAttribute("aria-expanded", panel.hidden ? "false" : "true"); };
        sync();
        if (window.MutationObserver) new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ["hidden", "class"] });
      }
      if (ta && form) {
        var grow = function(){
          ta.style.height = "auto";
          ta.style.height = Math.min(ta.scrollHeight, 84) + "px";
        };
        ta.addEventListener("input", grow);
        ta.addEventListener("keydown", function(ev){
          if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) {
            ev.preventDefault();
            if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event("submit", { cancelable: true }));
            setTimeout(grow, 30);
          }
        });
        form.addEventListener("submit", function(){ setTimeout(grow, 30); });
      }
    })();
    