/* Grader for the mock exam page. Answers are kept in this browser only. */
(function () {
  "use strict";
  var root = document.getElementById("mock");
  if (!root) return;
  var EN = document.documentElement.lang === "en";
  function T(ar, en) { return EN ? en : ar; }
  var KEY = "beg2026-mock3";
  function $(s) { return root.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }

  var mcqs = $$(".mq"), numbers = $$(".num-in"), texts = $$(".written"), graded = false;

  /* ---------- keep a draft ---------- */
  var store;
  try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; }
  function save() {
    mcqs.forEach(function (q, i) { var c = q.querySelector("input:checked"); if (c) store["m" + i] = c.value; });
    numbers.concat(texts).forEach(function (x) { store[x.dataset.key] = x.value; });
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* private mode */ }
  }
  mcqs.forEach(function (q, i) { var v = store["m" + i]; if (v != null) q.querySelectorAll("input")[+v].checked = true; });
  numbers.concat(texts).forEach(function (x) { if (store[x.dataset.key]) x.value = store[x.dataset.key]; });
  root.addEventListener("input", save);
  root.addEventListener("change", save);

  /* ---------- numbers ---------- */
  function parse(text, kind) {
    var s = String(text)
      .replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; })
      .replace(/٫/g, ".").replace(/٬/g, "")
      .replace(/[\s%€]/g, "").replace(/−/g, "-");
    if (kind === "pct") s = s.replace(",", ".");
    else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");  // 40.275 written the Italian way
    else s = s.replace(/,/g, "");
    return s === "" || isNaN(s) ? NaN : parseFloat(s);
  }
  function show(n, kind) { return kind === "pct" ? n.toFixed(2) + "%" : n.toLocaleString("en-US"); }
  function round(n) { return Math.round(n * 100) / 100; }

  /* ---------- grading ---------- */
  function verdict(el, ok, extra) {
    el.hidden = false;
    el.className = el.className.split(" ")[0] + " " + (ok ? "ok" : "bad");
    el.textContent = (ok ? "✓ " + T("صح", "Correct") : "✗ " + T("غلط", "Wrong")) + (extra || "");
  }

  function writtenScore(qid) {
    return $$('.points[data-q="' + qid + '"] input:checked').length;
  }

  function total() {
    var p = { mcq: 0, q3: 0, q4: 0 };
    mcqs.forEach(function (q) {
      var c = q.querySelector("input:checked");
      if (c && c.value === q.dataset.answer) p.mcq += 1;
    });
    numbers.forEach(function (x) {
      var part = x.closest(".field").dataset.part;
      if (x.dataset.ok === "1") p[part] += parseFloat(x.dataset.marks);
    });
    var t1 = writtenScore("t1"), t2 = writtenScore("t2"), c4 = writtenScore("c4");
    var sum = round(p.mcq + t1 + t2 + p.q3 + p.q4 + c4);
    var rows = [["MCQ", p.mcq, 6], ["Q1", t1, 4], ["Q2", t2, 4], ["Q3", round(p.q3), 10], [T("Q4 أرقام", "Q4 figures"), round(p.q4), 5], [T("Q4 تعليق", "Q4 comment"), c4, 3]];
    var out = $("#result");
    out.hidden = false;
    out.innerHTML = '<span class="tag">' + T("نتيجتك: ", "Your score: ") + sum + " / 32</span><table><tr><th>" + T("الجزء", "Part") + "</th><th>" + T("الدرجة", "Marks") + "</th></tr>" +
      rows.map(function (r) { return "<tr><td>" + r[0] + '</td><td class="num">' + r[1] + " / " + r[2] + "</td></tr>"; }).join("") + "</table><p>" +
      (sum >= 25 ? T("ممتاز. راجع الأسئلة اللي عليها ✗ بس.", "Excellent. Just review the items marked ✗.")
        : sum >= 18 ? T("كويس. راجع الأجزاء اللي نقصت فيها.", "Good. Review the parts where you lost marks.")
        : T("محتاج مراجعة. ابدأ بالأسئلة اللي عليها ✗ وبعدين جرب تاني.", "More revision needed. Start with the items marked ✗, then try again.")) + "</p>";
    return out;
  }

  function grade() {
    graded = true;
    mcqs.forEach(function (q) {
      var c = q.querySelector("input:checked"), right = +q.dataset.answer, ok = !!c && +c.value === right;
      var extra = ok ? "" : (c ? ". " : T(" (ما جاوبتش). ", " (not answered). ")) + (c ? "" : "") + T("الصح: ", "Answer: ") + String.fromCharCode(65 + right);
      verdict(q.querySelector(".verdict"), ok, extra);
      q.querySelector(".why").hidden = false;
    });
    numbers.forEach(function (x) {
      var n = parse(x.value, x.dataset.kind), ans = parseFloat(x.dataset.ans);
      var ok = !isNaN(n) && Math.abs(n - ans) <= (x.dataset.kind === "pct" ? 0.05 : 0.5);
      x.dataset.ok = ok ? "1" : "0";
      var res = x.parentNode.querySelector(".res");
      res.className = "res " + (ok ? "ok" : "bad");
      res.textContent = ok ? "✓ " + T("صح", "Correct") : "✗ " + T("الصح: ", "Answer: ") + show(ans, x.dataset.kind);
    });
    texts.forEach(function (t) {
      var answer = t.value.trim(), long = answer.split(/\s+/).length >= 6;
      $$('.points[data-q="' + t.dataset.key + '"] input').forEach(function (box) {
        box.checked = long && new RegExp(box.dataset.words, "i").test(answer);
        mark(box);
      });
      $('.points[data-q="' + t.dataset.key + '"]').hidden = false;
    });
    $$(".solution").forEach(function (s) { s.hidden = false; });
    total().scrollIntoView({ behavior: "smooth", block: "nearest" });
    stopTimer();
  }

  function mark(box) {
    var m = box.parentNode.querySelector(".mark");
    m.textContent = box.checked ? "✓" : "✗";
    m.className = "mark res " + (box.checked ? "ok" : "bad");
    m.style.minWidth = "0";
  }

  // which part each numeric field belongs to
  numbers.forEach(function (x) { x.closest(".field").dataset.part = /^(growth|roe|roic)/.test(x.dataset.key) ? "q4" : "q3"; });

  $$(".points input").forEach(function (box) { box.addEventListener("change", function () { mark(box); total(); }); });
  numbers.forEach(function (x) {   // editing after correction removes the old verdict
    x.addEventListener("input", function () { if (!graded) return; x.dataset.ok = "0"; x.parentNode.querySelector(".res").textContent = ""; total(); });
  });

  $("#grade").addEventListener("click", grade);
  $("#reset").addEventListener("click", function () {
    if (!window.confirm(T("تمسح كل إجاباتك؟", "Delete all your answers?"))) return;
    try { localStorage.removeItem(KEY); } catch (e) { /* private mode */ }
    location.reload();
  });

  /* ---------- optional timer ---------- */
  var ticking = null;
  function stopTimer() { if (ticking) { clearInterval(ticking); ticking = null; } }
  $("#startTimer").addEventListener("click", function () {
    var end = Date.now() + 90 * 60000, bar = $("#timer"), clock = $("#clock");
    stopTimer();
    bar.hidden = false;
    this.disabled = true;
    ticking = setInterval(function () {
      var left = Math.max(0, Math.round((end - Date.now()) / 1000));
      clock.textContent = Math.floor(left / 60) + ":" + ("0" + (left % 60)).slice(-2);
      bar.classList.toggle("low", left < 600);
      if (!left) { stopTimer(); clock.textContent = T("الوقت خلص. دوس صحح الامتحان.", "Time is up. Press the mark button."); }
    }, 1000);
  });
})();
