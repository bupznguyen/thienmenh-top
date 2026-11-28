
    /* ================= THIÊN MỆNH — TƯƠNG TÁC THƯƠNG HIỆU ================= */
    (function(){
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function rmOn(){ return reduced || document.documentElement.classList.contains("rm"); }
      function $(id){ return document.getElementById(id); }

      /* --- CTA hero --- */
      var ctaE = $("ctaExplore"), ctaC = $("ctaMyChart");
      if (ctaE) ctaE.addEventListener("click", function(){
        var h = $("discoverHead"); if (h) h.scrollIntoView({ behavior: rmOn() ? "auto" : "smooth", block: "start" });
      });
      if (ctaC) ctaC.addEventListener("click", function(){
        var f = $("oracleForm"); if (!f) return;
        ($("chartStage") || f).scrollIntoView({ behavior: rmOn() ? "auto" : "smooth", block: "start" });
        setTimeout(function(){ var n = $("fName"); if (n) n.focus({ preventScroll: true }); }, rmOn() ? 60 : 650);
      });

      /* --- So le 40ms cho thẻ khám phá --- */
      document.querySelectorAll(".discover-grid").forEach(function(g){
        var i = 0;
        Array.prototype.forEach.call(g.children, function(ch){
          if (ch.classList && ch.classList.contains("disc-card")) { ch.style.setProperty("--i", i); i++; }
        });
      });

      /* --- Parallax cuộn rất nhẹ (≤6px), tắt trên mobile & khi giảm chuyển động --- */
      var cosmos = $("cosmosBg"), ticking = false;
      function par(){
        ticking = false;
        if (!cosmos || rmOn() || window.innerWidth < 761) { if (cosmos) cosmos.style.transform = ""; return; }
        var y = Math.min(window.scrollY * 0.015, 6);
        cosmos.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
      }
      window.addEventListener("scroll", function(){ if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true });

      /* --- Tiểu Tiên Nữ: vệt sao nhỏ khi bấm mở --- */
      var fab = $("fairyFab");
      if (fab) fab.addEventListener("click", function(){
        if (rmOn()) return;
        var r = fab.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        for (var i = 0; i < 6; i++) {
          var s = document.createElement("span"); s.className = "fairy-trail-star";
          s.style.left = cx + "px"; s.style.top = cy + "px";
          document.body.appendChild(s);
          var ang = (Math.PI * 2 * i) / 6 + Math.random() * .5, dist = 34 + Math.random() * 26;
          s.animate([
            { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
            { transform: "translate(" + (Math.cos(ang) * dist - 3) + "px," + (Math.sin(ang) * dist - 3) + "px) scale(.3)", opacity: 0 }
          ], { duration: 550, easing: "ease-out" }).onfinish = (function(el){ return function(){ el.remove(); }; })(s);
        }
      });

      /* --- Nghi lễ hiển lộ linh thú: bấm thẻ hộ mệnh KHÔNG mở chi tiết ngay.
         Giai đoạn 1 (0–250ms): thẻ nhô lên, nền tối lại, linh thú phóng 1.05.
         Giai đoạn 2 (250–550ms): 12–20 hạt sao bung ra, đường chòm sao vẽ quanh, ấn ký thiên luân hiện.
         Giai đoạn 3 (550–850ms): aura ngũ hành cá nhân (nếu có) kích hoạt, tên hiện bằng chữ vàng.
         Giai đoạn 4 (850–1100ms): khép nghi lễ, mở panel chi tiết sẵn có. --- */
      var ZIDS = ["ty","suu","dan","mao","thin","ti","ngo","mui","than","dau","tuat","hoi"];
      var AIDS = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];
      var AFAM = ["Lửa","Đất","Khí","Nước","Lửa","Đất","Khí","Nước","Lửa","Đất","Khí","Nước"];
      var FAMCOL = { "Lửa":"rgba(232,120,90,", "Nước":"rgba(110,165,255,", "Đất":"rgba(201,166,90,", "Khí":"rgba(167,139,250," };
      var ELCOL = { "Kim":"rgba(226,226,240,", "Mộc":"rgba(120,200,140,", "Thủy":"rgba(110,165,255,", "Hỏa":"rgba(232,120,90,", "Thổ":"rgba(216,164,65," };
      var reveal = $("guardianReveal"), grVisual = $("grVisual"), grName = $("grName"), grSub = $("grSub"), grAura = $("grAura"), grParticles = $("grParticles");
      var revealing = false;

      function burst(base, n){
        grParticles.innerHTML = "";
        for (var i = 0; i < n; i++) {
          var p = document.createElement("span"); p.className = "gr-particle";
          var sz = 3 + Math.random() * 4;
          p.style.width = sz + "px"; p.style.height = sz + "px";
          p.style.background = base + ".9)"; p.style.boxShadow = "0 0 7px " + base + ".8)";
          grParticles.appendChild(p);
          var ang = (Math.PI * 2 * i) / n + Math.random() * .6, dist = 74 + Math.random() * 52;
          p.animate([
            { transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
            { transform: "translate(" + (Math.cos(ang) * dist) + "px," + (Math.sin(ang) * dist) + "px) scale(.25)", opacity: 0 }
          ], { duration: 620 + Math.random() * 260, easing: "cubic-bezier(.17,.67,.35,1)" });
        }
      }
      function runReveal(card, isAstro, idx, proceed){
        if (revealing) return;
        revealing = true;
        card.classList.add("sel");
        var nmEl = card.querySelector(".nm"), glyphEl = card.querySelector(".glyph");
        var name = nmEl ? nmEl.textContent : "", glyph = glyphEl ? glyphEl.textContent : "✦";
        var auraBase = "rgba(157,139,240,", auraLabel = "Thiên quang trung tính";
        var tag = card.querySelector(".guardian-tag");
        if (!isAstro) {
          var el = card.getAttribute("data-person-element");
          if (el && ELCOL[el]) { auraBase = ELCOL[el]; auraLabel = "Aura " + el + " · theo năm sinh " + (card.getAttribute("data-person-year") || "") + " của bạn"; }
        } else {
          var fam = AFAM[idx];
          if (fam && FAMCOL[fam]) { auraBase = FAMCOL[fam]; auraLabel = "Họ nguyên tố " + fam; }
        }
        grVisual.className = "gr-visual" + (!isAstro ? " rv-" + ZIDS[idx] : "");
        grVisual.style.setProperty("--gr-aura", auraBase + ".55)");
        var rip = reveal.querySelector(".gr-ripple"); if (rip) rip.style.setProperty("--gr-aura", auraBase + ".6)");
        if (!isAstro) {
          grVisual.innerHTML = window.TMGuardianImg(ZIDS[idx], 'Linh thú ' + name, 'guardian-reveal-image');
        } else {
          grVisual.innerHTML = '<div class="gr-glyphbig" aria-hidden="true">' + glyph + '</div>';
        }
        grName.textContent = name;
        grSub.textContent = isAstro ? "Thiên hộ mệnh trên vòng trời Tây phương" : "Linh thú hộ mệnh · " + (tag ? tag.textContent.replace(/^✦\s*/, "") : "12 con giáp");
        grAura.textContent = "✦ " + auraLabel;
        reveal.hidden = false;
        requestAnimationFrame(function(){ requestAnimationFrame(function(){ reveal.classList.add("on"); }); });
        var mobile = window.innerWidth < 641;
        var timers = [];
        timers.push(setTimeout(function(){ reveal.classList.add("ph2"); if (!rmOn()) burst(auraBase, mobile ? 9 : 16); }, 250));
        timers.push(setTimeout(function(){ reveal.classList.add("ph3"); }, 550));
        timers.push(setTimeout(function(){
          reveal.classList.remove("on", "ph2", "ph3");
          card.classList.remove("sel");
          setTimeout(function(){ reveal.hidden = true; grParticles.innerHTML = ""; revealing = false; proceed(); }, 180);
        }, 1080));
        reveal.__timers = timers;
      }
      function guardGrid(gridId, isAstro){
        var grid = $(gridId); if (!grid) return;
        grid.addEventListener("click", function(ev){
          var card = ev.target.closest ? ev.target.closest(".sign-card") : null;
          if (!card || card.__revealed) return;
          if (rmOn() || document.documentElement.classList.contains("tm-restoring")) return; /* History restoration opens immediately. */
          ev.stopPropagation(); ev.preventDefault();
          var idx = Array.prototype.indexOf.call(grid.children, card);
          runReveal(card, isAstro, idx, function(){
            card.__revealed = true;
            card.click();
            setTimeout(function(){ card.__revealed = false; }, 60);
          });
        }, true);
      }
      guardGrid("zodiacGrid", false);
      guardGrid("astroGrid", true);
      /* Khi hồ sơ thay đổi (chọn / sửa người), làm mới aura cá nhân trên thẻ */
      document.querySelectorAll("nav.tabs [data-tab='con-giap'], .mobile-nav [data-mtab='con-giap']").forEach(function(b){
        b.addEventListener("click", function(){ if (window.personalizeGuardians) setTimeout(window.personalizeGuardians, 30); });
      });
    })();
    