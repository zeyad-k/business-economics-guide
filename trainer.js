/* Practice engine: self-tests inside the topic pages and the practice page.
   Progress is kept only in this browser (localStorage). */
(function () {
  "use strict";
  var BANK = window.BANK || [], THEORY = window.THEORY || [], CARDS = window.CARDS || [], TOPICS = window.TOPICS || {};
  var KEY = "beg2026-progress";
  var EN = document.documentElement.lang === "en";
  function T(ar, en) { return EN ? en : ar; }

  /* ---------- small helpers ---------- */
  function h(tag, props) {
    var e = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) add(e, arguments[i]);
    return e;
  }
  function add(e, k) {
    if (k == null || k === false) return;
    if (Array.isArray(k)) { k.forEach(function (x) { add(e, x); }); return; }
    e.appendChild(k.nodeType ? k : document.createTextNode(String(k)));
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function ri(a, b, step) { step = step || 1; return a + step * Math.floor(Math.random() * ((b - a) / step + 1)); }
  function pick1(a) { return a[Math.floor(Math.random() * a.length)]; }
  function fmt(n, d) {
    var neg = n < 0, s = Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
    return neg ? "(" + s + ")" : s;
  }
  function pct(n) { return n.toFixed(2) + "%"; }
  function parseNum(s) {
    s = String(s).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; })
      .replace(/٫/g, ".").replace(/[٬,\s%€]/g, "").replace(/−/g, "-");
    if (s === "" || isNaN(s)) return NaN;
    return parseFloat(s);
  }

  /* ---------- progress storage ---------- */
  var S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S.q = S.q || {}; S.cards = S.cards || {};
  if (!Array.isArray(S.exams)) S.exams = [];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }
  function record(id, ok) {
    var r = S.q[id] || (S.q[id] = { r: 0, w: 0, l: 0 });
    if (ok) r.r++; else r.w++;
    r.l = ok ? 1 : 0;
    save();
  }
  function priority(q) { var r = S.q[q.id]; return !r ? 1 : (r.l === 0 ? 0 : 2); }
  function pickQuestions(pool, n) {
    var p = shuffle(pool.slice());
    p.sort(function (a, b) { return priority(a) - priority(b); });
    return shuffle(p.slice(0, n));
  }

  /* ---------- a multiple-choice question with instant feedback ---------- */
  function questionEl(q, onDone) {
    var order = shuffle(q.o.map(function (t, i) { return i; }));
    var right = order.indexOf(q.a);
    var box = h("div", { class: "qa" });
    var fb = h("div", { class: "fb" }); fb.hidden = true;
    var list = h("div", { class: "opts en" });
    order.forEach(function (oi, k) {
      var b = h("button", { class: "opt", type: "button" }, String.fromCharCode(65 + k) + ". " + q.o[oi]);
      b.addEventListener("click", function () {
        if (box.getAttribute("data-done")) return;
        box.setAttribute("data-done", "1");
        var ok = oi === q.a;
        record(q.id, ok);
        var all = list.querySelectorAll(".opt");
        for (var j = 0; j < all.length; j++) { all[j].disabled = true; if (j === right) all[j].classList.add("right"); }
        if (!ok) b.classList.add("wrong");
        fb.hidden = false; fb.className = "fb " + (ok ? "ok" : "bad");
        fb.textContent = (ok ? T("صح. ", "Correct. ") : T("غلط. الصح هو ", "Wrong. The answer is ") + String.fromCharCode(65 + right) + ". ") + q.e;
        if (onDone) onDone(ok);
      });
      list.appendChild(b);
    });
    box.appendChild(h("div", { class: "qtext en" }, q.q));
    box.appendChild(list); box.appendChild(fb);
    return box;
  }

  /* ---------- self-test blocks inside the topic pages ---------- */
  function selftest(host) {
    var topic = host.getAttribute("data-topic"), n = parseInt(host.getAttribute("data-n"), 10) || 5;
    var pool = BANK.filter(function (q) { return q.topic === topic; });
    function round() {
      host.innerHTML = "";
      var done = 0, good = 0, qs = pickQuestions(pool, n);
      var score = h("div", { class: "score" }, T("جاوب على ", "Answer ") + qs.length + T(" أسئلة. الغلط بيتكرر معاك في الجولات الجاية.", " questions. Mistakes come back in later rounds."));
      host.appendChild(h("h2", null, T("اختبر نفسك", "Test yourself")));
      host.appendChild(score);
      qs.forEach(function (q, i) {
        var el = questionEl(q, function (ok) {
          done++; if (ok) good++;
          score.textContent = T("الإجابات الصحيحة: ", "Correct answers: ") + good + T(" من ", " of ") + done + T(" (من ", " (out of ") + qs.length + ")";
          if (done === qs.length) {
            host.appendChild(h("div", { class: "box " + (good === qs.length ? "tip" : "extra") },
              h("span", { class: "tag" }, T("النتيجة: ", "Score: ") + good + " / " + qs.length),
              good === qs.length ? T("ممتاز. فيه أسئلة أكتر في صفحة التدريب.", "Excellent. There are more questions on the practice page.") : T("راجع الأجزاء اللي غلطت فيها في الصفحة، وجرب جولة جديدة.", "Review the parts you got wrong on this page and try a new round.")));
          }
        });
        host.appendChild(h("div", { class: "card" }, h("b", { class: "qno" }, T("سؤال ", "Question ") + (i + 1)), el));
      });
      host.appendChild(h("div", { class: "row" },
        h("button", { class: "btn", type: "button", onclick: round }, T("جولة جديدة", "New round")),
        h("a", { class: "btn alt", href: "08_practice.html#quiz-" + topic }, T("كل أسئلة الموضوع", "All questions on this topic"))));
    }
    round();
  }

  /* ---------- numeric fields ---------- */
  // field: {id,label,ans,tol,pts,unit,type:"num"|"choice",options}
  function fieldsEl(fields) {
    var wrap = h("div", { class: "fields" }), refs = [];
    fields.forEach(function (f) {
      var input;
      if (f.type === "choice") {
        input = h("select", { class: "inp" }, h("option", { value: "" }, T("اختار", "Choose")),
          f.options.map(function (o) { return h("option", { value: o }, o); }));
      } else {
        input = h("input", { class: "inp", type: "text", inputmode: "decimal", dir: "ltr", autocomplete: "off", placeholder: f.unit || "" });
      }
      var res = h("span", { class: "res" });
      wrap.appendChild(h("label", { class: "field" }, h("span", { class: "flabel en" }, f.label), input, res));
      refs.push({ f: f, input: input, res: res });
    });
    return { el: wrap, refs: refs };
  }
  function gradeFields(refs, reveal) {
    var out = [];
    refs.forEach(function (r) {
      var f = r.f, ok = false;
      if (f.type === "choice") ok = r.input.value === f.ans;
      else { var v = parseNum(r.input.value); ok = !isNaN(v) && Math.abs(v - f.ans) <= (f.tol == null ? 1 : f.tol); }
      var shown = f.type === "choice" ? f.ans : (f.unit === "%" ? f.ans.toFixed(2) + "%" : (Math.abs(f.ans) < 100 && f.ans % 1 ? f.ans.toFixed(2) : fmt(f.ans)));
      r.res.className = "res " + (ok ? "ok" : "bad");
      r.res.textContent = ok ? T(" ✓ صح", " ✓ Correct") : (reveal ? T(" ✗ الصح: ", " ✗ Correct: ") + shown : " ✗");
      r.input.disabled = !!reveal;
      out.push({ ok: ok, pts: ok ? (f.pts == null ? 1 : f.pts) : 0, max: f.pts == null ? 1 : f.pts });
    });
    return out;
  }

  function finTable(rows) {
    var t = h("table", { class: "fin" });
    rows.forEach(function (r) {
      var tr = h("tr", { class: r[2] || "" });
      tr.appendChild(h("td", { class: r[3] === "ind" ? "ind" : "" }, r[0]));
      tr.appendChild(h("td", { class: "n" }, r[1] === "" ? "" : r[1]));
      t.appendChild(tr);
    });
    return h("div", { class: "scroll" }, t);
  }

  /* ---------- generators ---------- */
  function genRatios() {
    for (;;) {
      var R = ri(800, 2000, 10), cogs = Math.round(R * (0.55 + Math.random() * 0.2) / 10) * 10;
      var opex = Math.round(R * (0.08 + Math.random() * 0.07) / 5) * 5, dep = ri(30, 80, 5);
      var gp = R - cogs, ebit = gp - opex - dep, intr = ri(10, 40, 5), t = pick1([25, 30, 40]);
      if (ebit < 80 || ebit - intr < 40) continue;
      var pbt = ebit - intr, tax = Math.round(pbt * t / 100), ni = pbt - tax;
      var E = ri(400, 900, 10), NCL = ri(150, 400, 10), CL = ri(100, 300, 10), inv = ri(60, 200, 10), oca = ri(100, 300, 10);
      var CA = inv + oca, NCA = E + NCL + CL - CA, TA = NCA + CA;
      var ratios = {
        roe: { name: "ROE", ans: ni / E * 100, unit: "%", tol: 0.1, f: "Profit for the year / Equity x 100", s: ni + " / " + E },
        roic: { name: "ROIC", ans: ebit / (E + NCL) * 100, unit: "%", tol: 0.1, f: "Operating profit / (Equity + Non-current liabilities) x 100", s: ebit + " / (" + E + " + " + NCL + ")" },
        gm: { name: "Gross profit margin", ans: gp / R * 100, unit: "%", tol: 0.1, f: "Gross profit / Revenue x 100", s: gp + " / " + R },
        om: { name: "Operating profit margin", ans: ebit / R * 100, unit: "%", tol: 0.1, f: "Operating profit / Revenue x 100", s: ebit + " / " + R },
        cr: { name: "Current ratio", ans: CA / CL, unit: "times", tol: 0.02, f: "Current assets / Current liabilities", s: CA + " / " + CL },
        at: { name: "Acid test ratio", ans: oca / CL, unit: "times", tol: 0.02, f: "(Current assets - Inventories) / Current liabilities", s: "(" + CA + " - " + inv + ") / " + CL },
        gear: { name: "Gearing ratio", ans: NCL / (E + NCL) * 100, unit: "%", tol: 0.1, f: "Non-current liabilities / (Equity + Non-current liabilities) x 100", s: NCL + " / (" + E + " + " + NCL + ")" },
        ic: { name: "Interest cover", ans: ebit / intr, unit: "times", tol: 0.02, f: "Operating profit / Interest", s: ebit + " / " + intr }
      };
      var keys = shuffle(Object.keys(ratios)).slice(0, 4);
      var fields = keys.map(function (k) { return { id: k, label: ratios[k].name + (ratios[k].unit === "%" ? " (%)" : " (times)"), ans: ratios[k].ans, tol: ratios[k].tol, unit: ratios[k].unit }; });
      var desc = h("div", null,
        h("p", null, T("احسب النسب المطلوبة (قرّب لرقمين عشريين). الأرقام بالألف يورو. استخدم أرصدة آخر السنة زي أمثلة المحاضرة.", "Calculate the ratios (two decimals). Figures in thousands of euros. Use year-end balances, as in the lecture examples.")),
        h("div", { class: "two" },
          finTable([["Income statement", "€000", "head"], ["Revenue", fmt(R)], ["Cost of sales", fmt(-cogs), "", "ind"], ["Gross profit", fmt(gp), "total"],
            ["Operating expenses", fmt(-opex), "", "ind"], ["Depreciation", fmt(-dep), "", "ind"], ["Operating profit", fmt(ebit), "total"],
            ["Interest", fmt(-intr), "", "ind"], ["Profit before tax", fmt(pbt), "total"], ["Tax " + t + "%", fmt(-tax), "", "ind"], ["Profit for the year", fmt(ni), "total"]]),
          finTable([["Balance sheet", "€000", "head"], ["Non-current assets", fmt(NCA)], ["Inventories", fmt(inv)], ["Other current assets", fmt(oca)], ["Total assets", fmt(TA), "total"],
            ["Equity", fmt(E)], ["Non-current liabilities", fmt(NCL)], ["Current liabilities", fmt(CL)], ["Total equity and liabilities", fmt(E + NCL + CL), "total"]])));
      var sol = h("div", null, keys.map(function (k) {
        var r = ratios[k];
        return h("div", { class: "formula" }, r.name + " = " + r.f, h("br"), "= " + r.s + " = " + (r.unit === "%" ? r.ans.toFixed(2) + "%" : r.ans.toFixed(2) + " times"));
      }));
      return { title: T("نسب مالية", "Financial ratios"), desc: desc, fields: fields, solution: sol };
    }
  }

  function genCapital() {
    for (;;) {
      var I = ri(10, 40, 1) * 100, r = pick1([5, 6, 8, 10, 12]);
      var c1 = Math.round(I * (0.25 + Math.random() * 0.2) / 50) * 50, c2 = Math.round(I * (0.3 + Math.random() * 0.2) / 50) * 50, c3 = Math.round(I * (0.3 + Math.random() * 0.3) / 50) * 50;
      if (c1 + c2 + c3 < I + 100) continue;
      var d = 1 + r / 100, pv1 = c1 / d, pv2 = c2 / (d * d), pv3 = c3 / (d * d * d), npv = pv1 + pv2 + pv3 - I;
      if (Math.abs(npv) < 15) continue;
      var cum = -I, pb = 0;
      [c1, c2, c3].forEach(function (c, i) { cum += c; if (!pb && cum >= 0) pb = i + 1; });
      var desc = h("div", { class: "en" },
        h("p", null, "A project requires an investment of " + fmt(I) + " today and gives cash inflows of " + fmt(c1) + ", " + fmt(c2) + " and " + fmt(c3) + " at the end of years 1, 2 and 3. The discount rate is " + r + "%."),
        h("p", null, "Round the present value and the NPV to the nearest whole number."));
      var fields = [
        { id: "pv2", label: "Present value of the year-2 cash flow", ans: pv2, tol: 1, unit: "number" },
        { id: "npv", label: "NPV", ans: npv, tol: 1, unit: "number" },
        { id: "pb", label: "Payback period (year in which cumulative cash turns positive)", ans: pb, tol: 0, unit: "year" },
        { id: "dec", label: "Decision by the NPV rule", type: "choice", options: ["Accept", "Reject"], ans: npv > 0 ? "Accept" : "Reject" }
      ];
      var sol = h("div", null,
        h("div", { class: "formula" }, "PV1 = " + c1 + " / " + d.toFixed(2) + " = " + pv1.toFixed(1), h("br"), "PV2 = " + c2 + " / " + d.toFixed(2) + "² = " + pv2.toFixed(1), h("br"), "PV3 = " + c3 + " / " + d.toFixed(2) + "³ = " + pv3.toFixed(1)),
        h("div", { class: "formula" }, "NPV = -" + I + " + " + pv1.toFixed(1) + " + " + pv2.toFixed(1) + " + " + pv3.toFixed(1) + " = " + npv.toFixed(1)),
        h("div", { class: "formula" }, "Cumulative cash: " + (-I) + " → " + (c1 - I) + " → " + (c1 + c2 - I) + " → " + (c1 + c2 + c3 - I) + "  ⇒ payback in year " + pb),
        h("p", null, npv > 0 ? T("NPV موجبة، فالمشروع بيدي أكتر من العائد المطلوب ", "NPV is positive: the project earns more than the required ") + r + T("% ونقبله.", "% return, so we accept it.") : T("NPV سالبة، فالمشروع ما بيغطيش العائد المطلوب ", "NPV is negative: the project does not cover the required ") + r + T("% ونرفضه.", "% return, so we reject it.")));
      return { title: T("NPV وPayback", "NPV and payback"), desc: desc, fields: fields, solution: sol };
    }
  }

  function genStatements() {
    for (;;) {
      var n = pick1([5, 8, 10]), k = ri(5, 12, 1), M = n * k * 1000, dep = k * 1000;
      var E = ri(150, 250, 10) * 1000, L = ri(80, 150, 10) * 1000;
      var P = ri(80, 120, 5) * 1000, xs = pick1([40, 50, 60]), inv = ri(10, 30, 2) * 1000, U = P - inv;
      var S0 = ri(200, 300, 10) * 1000, ys = pick1([50, 60, 70]);
      var recTot = S0 * (100 - ys) / 100, payTot = P * (100 - xs) / 100;
      var C = Math.round(recTot * pick1([0.4, 0.5, 0.6]) / 1000) * 1000, D = Math.round(payTot * pick1([0.4, 0.5, 0.6]) / 1000) * 1000;
      var W = ri(30, 50, 1) * 1000, I = ri(4, 9, 1) * 1000, t = pick1([25, 30, 40]);
      var ebitda = S0 - U - W, ebit = ebitda - dep, ebt = ebit - I;
      if (ebt < 8000) continue;
      var tax = Math.round(ebt * t / 100), ni = ebt - tax;
      var cash = E + L - M - P * xs / 100 + S0 * ys / 100 + C - D - W - I;
      if (cash < 8000) continue;
      var rec = recTot - C, pay = payTot - D, nbv = M - dep, ta = nbv + inv + rec + cash;
      var tl = E + ni + L + pay + tax;
      if (ta !== tl) throw new Error("scenario does not balance");
      var desc = h("div", { class: "en" },
        h("p", null, "A new company starts on 1 January. All amounts are in euro. Prepare the income statement and the balance sheet at 31 December, then answer."),
        h("ol", null,
          h("li", null, "The owners contribute " + fmt(E) + " in cash and a bank lends " + fmt(L) + " (repayable in 5 years)."),
          h("li", null, "A machine is bought for " + fmt(M) + ", paid in cash. Useful life " + n + " years (a full year of depreciation is charged)."),
          h("li", null, "Materials are bought for " + fmt(P) + ": " + xs + "% is paid in cash, the rest on credit."),
          h("li", null, "Materials still in stock at the end of the year: " + fmt(inv) + "."),
          h("li", null, "Sales are " + fmt(S0) + ": " + ys + "% collected in cash, the rest on credit."),
          h("li", null, "Cash collected from credit customers during the year: " + fmt(C) + "."),
          h("li", null, "Cash paid to material suppliers during the year (for the credit purchases): " + fmt(D) + "."),
          h("li", null, "Wages of " + fmt(W) + " and interest of " + fmt(I) + " are both paid in cash."),
          h("li", null, "Income tax is " + t + "% of profit before tax and will be paid next year.")));
      var fields = [
        { id: "ni", label: "Net income (profit for the year)", ans: ni, tol: 1, pts: 4 },
        { id: "cash", label: "Cash at the end of the year", ans: cash, tol: 1, pts: 2 },
        { id: "rec", label: "Trade receivables", ans: rec, tol: 1, pts: 2 },
        { id: "ta", label: "Total assets", ans: ta, tol: 1, pts: 2 }
      ];
      var sol = h("div", null,
        h("div", { class: "two" },
          finTable([["Income statement", "€", "head"], ["Revenue", fmt(S0)], ["Materials used (" + fmt(P) + " - " + fmt(inv) + ")", fmt(-U), "", "ind"], ["Wages", fmt(-W), "", "ind"], ["EBITDA", fmt(ebitda), "total"],
            ["Depreciation (" + fmt(M) + " / " + n + ")", fmt(-dep), "", "ind"], ["EBIT", fmt(ebit), "total"], ["Interest", fmt(-I), "", "ind"], ["Profit before tax", fmt(ebt), "total"],
            ["Tax " + t + "%", fmt(-tax), "", "ind"], ["Net income", fmt(ni), "total"]]),
          finTable([["Cash at bank", "€", "head"], ["Owners + bank loan", fmt(E + L)], ["Machine", fmt(-M), "", "ind"], ["Cash purchases", fmt(-P * xs / 100), "", "ind"], ["Cash sales", fmt(S0 * ys / 100), "", "ind"],
            ["Collected from customers", fmt(C), "", "ind"], ["Paid to suppliers", fmt(-D), "", "ind"], ["Wages", fmt(-W), "", "ind"], ["Interest", fmt(-I), "", "ind"], ["Closing cash", fmt(cash), "total"]])),
        h("div", { class: "two" },
          finTable([["ASSETS", "€", "head"], ["Machine (net)", fmt(nbv)], ["Inventories", fmt(inv)], ["Trade receivables (" + fmt(recTot) + " - " + fmt(C) + ")", fmt(rec)], ["Cash", fmt(cash)], ["Total assets", fmt(ta), "total"]]),
          finTable([["EQUITY AND LIABILITIES", "€", "head"], ["Owners' capital", fmt(E)], ["Net income", fmt(ni)], ["Bank loan", fmt(L)], ["Trade payables (" + fmt(payTot) + " - " + fmt(D) + ")", fmt(pay)], ["Tax payable", fmt(tax)], ["Total", fmt(tl), "total"]])),
        h("p", null, T("الميزانية متوازنة: الأصول = الخصوم + حقوق الملكية.", "The balance sheet balances: assets = liabilities + equity.")));
      return { title: T("قوائم مالية من عمليات", "Statements from transactions"), desc: desc, fields: fields, solution: sol };
    }
  }

  function genQ4() {
    var t = 30;
    var Ra = ri(900, 1200, 10), Rb = Math.round(Ra * (1.05 + Math.random() * 0.15) / 10) * 10;
    var Ea = ri(450, 600, 10), Eb = Ea + pick1([-60, -40, -20, 0, 20, 40]);
    var Na = ri(250, 350, 10), Nb = Na + pick1([-40, -20, 0, 20, 40]);
    var EBa = Math.round(Ra * (0.14 + Math.random() * 0.06) / 5) * 5, EBb = Math.round(EBa * (0.75 + Math.random() * 0.35) / 5) * 5;
    var Ia = ri(10, 25, 5), Ib = Math.round(Ia * (1.2 + Math.random() * 1.8) / 5) * 5;
    function stmt(R, EB, I) { var pbt = EB - I, tax = Math.round(pbt * t / 100); return { R: R, EB: EB, I: I, pbt: pbt, tax: tax, ni: pbt - tax }; }
    var A = stmt(Ra, EBa, Ia), Bq = stmt(Rb, EBb, Ib);
    var roeA = A.ni / Ea * 100, roeB = Bq.ni / Eb * 100, roicA = EBa / (Ea + Na) * 100, roicB = EBb / (Eb + Nb) * 100;
    var desc = h("div", null,
      h("p", null, T("شركة بتوسع. الأرقام بالألف يورو. احسب ROE وROIC للسنتين (بالنسبة المئوية، رقمين عشريين)، وبعدين اكتب تعليقك.", "A company is expanding. Figures in thousands of euros. Calculate ROE and ROIC for both years (as percentages, two decimals), then write your comment.")),
      h("div", { class: "scroll" }, h("table", { class: "fin" },
        h("tr", { class: "head" }, h("td", null, "€000"), h("td", { class: "n" }, "Year 1"), h("td", { class: "n" }, "Year 2")),
        [["Revenue", A.R, Bq.R], ["Operating profit", EBa, EBb], ["Interest expense", -Ia, -Ib], ["Profit before tax", A.pbt, Bq.pbt], ["Tax (30%)", -A.tax, -Bq.tax], ["Profit for the year", A.ni, Bq.ni], ["Equity", Ea, Eb], ["Non-current liabilities", Na, Nb]].map(function (r) {
          return h("tr", null, h("td", null, r[0]), h("td", { class: "n" }, fmt(r[1])), h("td", { class: "n" }, fmt(r[2])));
        }))));
    var fields = [
      { id: "roeA", label: "ROE Year 1 (%)", ans: roeA, tol: 0.1, unit: "%", pts: 1 },
      { id: "roeB", label: "ROE Year 2 (%)", ans: roeB, tol: 0.1, unit: "%", pts: 1 },
      { id: "roicA", label: "ROIC Year 1 (%)", ans: roicA, tol: 0.1, unit: "%", pts: 1 },
      { id: "roicB", label: "ROIC Year 2 (%)", ans: roicB, tol: 0.1, unit: "%", pts: 1 }
    ];
    function dir(a, b) { return b > a ? "rose" : (b < a ? "fell" : "was unchanged"); }
    var dRoe = roeB - roeA, dRoic = roicB - roicA;
    var model = "<p><b>ROE</b> " + dir(roeA, roeB) + " from " + pct(roeA) + " to " + pct(roeB) + " (" + (dRoe >= 0 ? "+" : "") + dRoe.toFixed(2) + " points). Profit for the year went from " + fmt(A.ni) + " to " + fmt(Bq.ni) + " while revenue went from " + fmt(A.R) + " to " + fmt(Bq.R) + " and equity from " + fmt(Ea) + " to " + fmt(Eb) + ".</p>" +
      "<p><b>ROIC</b> " + dir(roicA, roicB) + " from " + pct(roicA) + " to " + pct(roicB) + " (" + (dRoic >= 0 ? "+" : "") + dRoic.toFixed(2) + " points). Operating profit went from " + fmt(EBa) + " to " + fmt(EBb) + " on long-term capital of " + fmt(Ea + Na) + " and " + fmt(Eb + Nb) + ".</p>" +
      "<p>" + (Math.abs(dRoe) > Math.abs(dRoic) ? "ROE changed more than ROIC because interest expense (" + fmt(Ia) + " to " + fmt(Ib) + ") is charged after operating profit: financing costs affect shareholders' return but not the operating return." : "ROIC and ROE moved by similar amounts, so financing costs did not change the picture much.") + " " +
      (EBb < EBa ? "Operating profit fell although revenue grew, so costs grew faster than revenue: the operations became less profitable." : "Operating profit grew, so the operations became more profitable.") + "</p>";
    var points = ["States the direction and the size of the change of ROE", "States the direction and the size of the change of ROIC", "Explains the difference between the two (financing costs / interest, equity)", "Links to operating performance (revenue, costs, operating profit) or to risk"];
    var sol = h("div", null,
      h("div", { class: "formula" }, "ROE 1 = " + A.ni + " / " + Ea + " = " + pct(roeA) + "   |   ROE 2 = " + Bq.ni + " / " + Eb + " = " + pct(roeB), h("br"),
        "ROIC 1 = " + EBa + " / (" + Ea + " + " + Na + ") = " + pct(roicA) + "   |   ROIC 2 = " + EBb + " / (" + Eb + " + " + Nb + ") = " + pct(roicB)));
    return { title: T("ROE وROIC مع تعليق", "ROE and ROIC with a comment"), desc: desc, fields: fields, solution: sol, comment: { model: model, points: points } };
  }

  /* ---------- a problem card (generator + fields + check + solution) ---------- */
  function problemEl(gen) {
    var host = h("div", { class: "problem" });
    function fresh() {
      host.innerHTML = "";
      var p = gen(), f = fieldsEl(p.fields), summary = h("div", { class: "score" }), sol = h("div", { class: "model" }); sol.hidden = true;
      sol.appendChild(p.solution);
      if (p.comment) sol.appendChild(h("div", { class: "en" }, h("h4", null, "Model comment"), h("div", { html: p.comment.model })));
      host.appendChild(h("div", { class: "card" }, p.desc, f.el, summary,
        h("div", { class: "row" },
          h("button", { class: "btn", type: "button", onclick: function () {
            var g = gradeFields(f.refs, false), okc = g.filter(function (x) { return x.ok; }).length;
            summary.textContent = T("صح ", "Correct: ") + okc + T(" من ", " of ") + g.length + (okc === g.length ? T(". ممتاز.", ". Excellent.") : T(". جرب تاني أو اعرض الحل.", ". Try again or show the solution."));
          } }, T("تحقق", "Check")),
          h("button", { class: "btn alt", type: "button", onclick: function () {
            var g = gradeFields(f.refs, true), okc = g.filter(function (x) { return x.ok; }).length;
            summary.textContent = T("صح ", "Correct: ") + okc + T(" من ", " of ") + g.length; sol.hidden = false;
          } }, T("اعرض الحل", "Show solution")),
          h("button", { class: "btn alt", type: "button", onclick: fresh }, T("تمرين جديد", "New exercise")))));
      host.appendChild(sol);
    }
    fresh();
    return host;
  }

  /* ---------- the practice page ---------- */
  function practicePage(root) {
    var tabs = [["quiz", T("اختبارات", "Quizzes")], ["cards", T("بطاقات مراجعة", "Flashcards")], ["calc", T("تمارين حسابية", "Calculations")], ["exam", T("امتحان تجريبي", "Mock exam")], ["progress", T("تقدمي", "My progress")]];
    var bar = h("div", { class: "tabs" }), pane = h("div", { class: "pane" });
    root.appendChild(bar); root.appendChild(pane);
    var timer = null;
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function show(name, arg) {
      stopTimer();
      [].forEach.call(bar.children, function (b) { b.className = "tab" + (b.getAttribute("data-t") === name ? " active" : ""); });
      pane.innerHTML = "";
      if (name === "quiz") quizTab(pane, arg); else if (name === "cards") cardsTab(pane); else if (name === "calc") calcTab(pane);
      else if (name === "exam") examTab(pane, function (t) { timer = t; }, stopTimer); else progressTab(pane, show);
    }
    tabs.forEach(function (t) {
      bar.appendChild(h("button", { class: "tab", type: "button", "data-t": t[0], onclick: function () { location.hash = t[0]; } }, t[1]));
    });
    function route() {
      var m = (location.hash || "#quiz").slice(1).split("-"), name = m[0];
      if (!tabs.some(function (t) { return t[0] === name; })) name = "quiz";
      show(name, m[1]);
    }
    window.addEventListener("hashchange", route);
    route();
  }

  function quizTab(pane, preset) {
    var choices = [["all", T("كل المواضيع", "All topics")]].concat(Object.keys(TOPICS).map(function (k) { return [k, TOPICS[k][0]]; })).concat([["wrong", T("الغلطات بتاعتي", "My mistakes")]]);
    var sel = preset && (preset === "wrong" || TOPICS[preset]) ? preset : "all", N = 10;
    var area = h("div");
    var chips = h("div", { class: "chips" });
    choices.forEach(function (c) {
      chips.appendChild(h("button", { class: "chip" + (c[0] === sel ? " on" : ""), type: "button", "data-c": c[0], onclick: function () {
        sel = c[0]; [].forEach.call(chips.children, function (x) { x.className = "chip" + (x.getAttribute("data-c") === sel ? " on" : ""); }); start();
      } }, c[1]));
    });
    pane.appendChild(h("p", { class: "lead" }, T("اختار موضوع. كل جولة ", "Choose a topic. Each round has ") + N + T(" أسئلة، وبتعرضلك الغلط والأقل تدريباً الأول. الأسئلة بالإنجليزي زي الامتحان، والشرح بالعربي.", " questions, showing wrong and least-practised ones first.")));
    pane.appendChild(chips); pane.appendChild(area);
    function start() {
      var pool = BANK.filter(function (q) {
        if (sel === "all") return true;
        if (sel === "wrong") { var r = S.q[q.id]; return r && r.l === 0; }
        return q.topic === sel;
      });
      area.innerHTML = "";
      if (!pool.length) { area.appendChild(h("div", { class: "box tip" }, h("span", { class: "tag" }, T("مفيش أسئلة هنا", "No questions here")), sel === "wrong" ? T("ما عندكش غلطات متسجلة. ابدأ جولة من أي موضوع.", "You have no saved mistakes. Start a round on any topic.") : "")); return; }
      var qs = pickQuestions(pool, N), i = 0, good = 0, wrong = [];
      function next() {
        area.innerHTML = "";
        if (i >= qs.length) {
          area.appendChild(h("div", { class: "box " + (good === qs.length ? "tip" : "extra") }, h("span", { class: "tag" }, T("النتيجة: ", "Score: ") + good + " / " + qs.length),
            wrong.length ? h("div", null, T("راجع الأسئلة دي: ", "Review these questions: "), wrong.map(function (q) { return h("div", { class: "revq en" }, "• " + q.q + " → " + q.o[q.a]); })) : T("كل الإجابات صح.", "All answers are correct.")));
          area.appendChild(h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: start }, T("جولة جديدة", "New round"))));
          return;
        }
        var q = qs[i];
        var nextBtn = h("button", { class: "btn", type: "button", onclick: function () { i++; next(); } }, i === qs.length - 1 ? T("شوف النتيجة", "See the score") : T("التالي", "Next"));
        nextBtn.hidden = true;
        area.appendChild(h("div", { class: "pbar" }, h("i", { style: "width:" + (i / qs.length * 100) + "%" })));
        area.appendChild(h("div", { class: "card" }, h("b", { class: "qno" }, T("سؤال ", "Question ") + (i + 1) + T(" من ", " of ") + qs.length + "  ·  " + TOPICS[q.topic][0]),
          questionEl(q, function (ok) { if (ok) good++; else wrong.push(q); nextBtn.hidden = false; })));
        area.appendChild(h("div", { class: "row" }, nextBtn));
      }
      next();
    }
    start();
  }

  function cardsTab(pane) {
    var topic = "all", deck = [], idx = 0, flipped = false;
    var area = h("div"), chips = h("div", { class: "chips" });
    [["all", T("الكل", "All")]].concat(Object.keys(TOPICS).map(function (k) { return [k, TOPICS[k][0]]; })).forEach(function (c) {
      chips.appendChild(h("button", { class: "chip" + (c[0] === topic ? " on" : ""), type: "button", "data-c": c[0], onclick: function () {
        topic = c[0]; [].forEach.call(chips.children, function (x) { x.className = "chip" + (x.getAttribute("data-c") === topic ? " on" : ""); }); build();
      } }, c[1]));
    });
    pane.appendChild(h("p", { class: "lead" }, T("اقرا الوش وحاول تفتكر الإجابة، بعدين اضغط على الكارت. اختار «عرفتها» أو «لسه». اللي «لسه» بيرجعلك.", "Read the front, try to recall the answer, then click the card. Choose \"I knew it\" or \"Not yet\". The \"Not yet\" cards come back.")));
    pane.appendChild(chips); pane.appendChild(area);
    function build() {
      deck = shuffle(CARDS.filter(function (c) { return topic === "all" || c[2] === topic; }));
      deck.sort(function (a, b) { return (S.cards[a[0]] ? 1 : 0) - (S.cards[b[0]] ? 1 : 0); });
      idx = 0; flipped = false; draw();
    }
    function draw() {
      area.innerHTML = "";
      var known = deck.filter(function (c) { return S.cards[c[0]]; }).length;
      area.appendChild(h("div", { class: "score" }, T("عرفت ", "You knew ") + known + T(" من ", " of ") + deck.length + T(" بطاقة", " cards")));
      if (idx >= deck.length) {
        area.appendChild(h("div", { class: "box tip" }, h("span", { class: "tag" }, T("خلصت الدور", "Round finished")), known === deck.length ? T("عرفت كل البطاقات في الموضوع ده.", "You knew all the cards in this topic.") : T("فاضل ", "Left: ") + (deck.length - known) + T(" بطاقة «لسه».", " cards marked \"Not yet\".")));
        area.appendChild(h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: build }, T("دور جديد", "New round"))));
        return;
      }
      var c = deck[idx];
      var card = h("div", { class: "flash" + (flipped ? " back" : ""), onclick: function () { flipped = !flipped; draw(); } },
        flipped ? h("div", { class: "fback" }, c[1]) : h("div", { class: "ffront en" }, c[0]), h("small", null, flipped ? T("اضغط للرجوع", "Click to turn back") : T("اضغط عشان تشوف الإجابة", "Click to see the answer")));
      area.appendChild(card);
      area.appendChild(h("div", { class: "row" },
        h("button", { class: "btn", type: "button", onclick: function () { S.cards[c[0]] = 1; save(); idx++; flipped = false; draw(); } }, T("عرفتها", "I knew it")),
        h("button", { class: "btn alt", type: "button", onclick: function () { delete S.cards[c[0]]; save(); idx++; flipped = false; draw(); } }, T("لسه", "Not yet"))));
    }
    build();
  }

  function calcTab(pane) {
    var gens = { ratios: genRatios, capital: genCapital, stmts: genStatements, q4: genQ4 };
    var names = [["ratios", T("نسب مالية", "Financial ratios")], ["q4", T("ROE وROIC مع تعليق", "ROE and ROIC with a comment")], ["stmts", T("قوائم من عمليات", "Statements from transactions")], ["capital", T("NPV وPayback", "NPV and payback")]];
    var area = h("div"), chips = h("div", { class: "chips" }), cur = "ratios";
    names.forEach(function (n) {
      chips.appendChild(h("button", { class: "chip" + (n[0] === cur ? " on" : ""), type: "button", "data-c": n[0], onclick: function () {
        cur = n[0]; [].forEach.call(chips.children, function (x) { x.className = "chip" + (x.getAttribute("data-c") === cur ? " on" : ""); }); area.innerHTML = ""; area.appendChild(problemEl(gens[cur]));
      } }, n[1]));
    });
    pane.appendChild(h("p", { class: "lead" }, T("كل مرة بأرقام جديدة، فتقدر تتمرن كتير. اكتب الإجابة وانت بتحل على ورق الأول. «تحقق» بيقولك صح ولا غلط من غير ما يكشف الرقم، و«اعرض الحل» بيكشف الحل خطوة خطوة.", "New numbers every time, so you can practise a lot. Solve on paper first, then type the answers. \"Check\" tells you right or wrong without revealing the number; \"Show solution\" reveals it step by step.")));
    pane.appendChild(chips); pane.appendChild(area);
    area.appendChild(problemEl(gens[cur]));
  }

  function examTab(pane, setTimer, stopTimer) {
    var TOTAL = 90 * 60;
    pane.appendChild(h("div", { class: "box exam" }, h("span", { class: "tag" }, T("امتحان تجريبي بنفس شكل امتحان الدكتورة", "Mock exam in the same format as the professor's exam")),
      h("ul", null,
        h("li", null, T("90 دقيقة، 32 درجة: 6 MCQ (6)، سؤالين نظري (4 + 4)، Q3 قوائم من عمليات (10)، Q4 ROE وROIC مع تعليق (8).", "90 minutes, 32 marks: 6 MCQ (6), two theory questions (4 + 4), Q3 statements from transactions (10), Q4 ROE and ROIC with a comment (8).")),
        h("li", null, T("الأسئلة والأرقام بتتولد عشوائي كل مرة، وهي من تأليفي مش من الدكتورة.", "Questions and numbers are generated at random each time; they are written for this guide, not by the professor.")),
        h("li", null, T("المقال والتعليق بتصححهم انت بنفسك بعد التسليم قصاد الإجابة النموذجية ونقط الإجابة.", "After submitting, you mark the theory and the comment yourself against the model answer and its points.")),
        h("li", null, T("التقدم محفوظ على المتصفح ده بس.", "Progress is saved in this browser only.")))));
    pane.appendChild(h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: begin }, T("ابدأ الامتحان", "Start the exam"))));

    function begin() {
      pane.innerHTML = "";
      var left = TOTAL, t0 = Date.now(), submitted = false;
      var topics = ["basics", "statements", "statements", "practice", "analysis", "capital"];
      var used = {}, mcq = topics.map(function (tp, i) {
        var pool = BANK.filter(function (q) { return q.topic === tp && !used[q.id]; });
        var q = pickQuestions(pool, 1)[0]; used[q.id] = 1; return q;
      });
      var th = [pickQuestions(THEORY.filter(function (x) { return x.topic === "basics" || x.topic === "statements"; }), 1)[0], null];
      th[1] = pickQuestions(THEORY.filter(function (x) { return x !== th[0] && (x.topic === "analysis" || x.topic === "capital" || x.topic === "statements"); }), 1)[0];
      var q3 = genStatements(), q4 = genQ4();
      var clock = h("span", { class: "clock" }, "90:00");
      var bar = h("div", { class: "timer" }, h("span", null, T("الوقت المتبقي: ", "Time left: ")), clock);
      pane.appendChild(bar);

      /* part 1 */
      var mcqRefs = mcq.map(function (q) {
        var order = shuffle(q.o.map(function (x, i) { return i; })), chosen = -1, btns = [];
        var el = h("div", { class: "qa" }, h("div", { class: "qtext en" }, q.q));
        var list = h("div", { class: "opts en" });
        order.forEach(function (oi, k) {
          var b = h("button", { class: "opt", type: "button" }, String.fromCharCode(65 + k) + ". " + q.o[oi]);
          b.addEventListener("click", function () { if (submitted) return; chosen = oi; btns.forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); });
          btns.push(b); list.appendChild(b);
        });
        var fb = h("div", { class: "fb" }); fb.hidden = true;
        el.appendChild(list); el.appendChild(fb);
        return { q: q, order: order, btns: btns, fb: fb, get: function () { return chosen; }, el: el };
      });
      pane.appendChild(h("h2", null, "Part 1: Multiple choice (6 points)"));
      mcqRefs.forEach(function (r, i) { pane.appendChild(h("div", { class: "card" }, h("b", { class: "qno" }, (i + 1) + "."), r.el)); });

      /* part 2 */
      pane.appendChild(h("h2", null, "Part 2: Theory (4 + 4 points)"));
      var thRefs = th.map(function (x, i) {
        var ta = h("textarea", { class: "inp wide en", rows: "6", placeholder: "Write your answer in English…" });
        pane.appendChild(h("div", { class: "card" }, h("b", { class: "qno" }, "Question " + (i + 1) + " (4 points)"), h("div", { class: "qtext en" }, x.q), ta));
        return { x: x, ta: ta };
      });

      /* part 3 */
      pane.appendChild(h("h2", null, "Part 3: Financial statements (10 points)"));
      var f3 = fieldsEl(q3.fields);
      pane.appendChild(h("div", { class: "card" }, q3.desc, f3.el));

      /* part 4 */
      pane.appendChild(h("h2", null, "Part 4: Financial statement analysis (8 points)"));
      var f4 = fieldsEl(q4.fields), ta4 = h("textarea", { class: "inp wide en", rows: "7", placeholder: "Comment on the change of ROE and ROIC (4 points)…" });
      pane.appendChild(h("div", { class: "card" }, q4.desc, f4.el, ta4));

      var result = h("div");
      var submitBtn = h("button", { class: "btn", type: "button", onclick: function () { finish(); } }, T("سلّم الامتحان", "Submit the exam"));
      pane.appendChild(h("div", { class: "row" }, submitBtn)); pane.appendChild(result);

      function tick() {
        left = TOTAL - Math.floor((Date.now() - t0) / 1000);
        if (left <= 0) { left = 0; finish(); }
        var m = Math.floor(left / 60), s = left % 60;
        clock.textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
        bar.className = "timer" + (left < 600 ? " low" : "");
      }
      setTimer(setInterval(tick, 1000));

      function finish() {
        if (submitted) return;
        submitted = true; stopTimer(); submitBtn.disabled = true;
        var used = Math.round((Date.now() - t0) / 60000), pts = { mcq: 0, q3: 0, q4: 0, th: [0, 0], cm: 0 };
        mcqRefs.forEach(function (r) {
          var ok = r.get() === r.q.a, right = r.order.indexOf(r.q.a);
          record(r.q.id, ok); if (ok) pts.mcq++;
          r.btns.forEach(function (b, j) { b.disabled = true; if (j === right) b.classList.add("right"); });
          if (!ok && r.get() >= 0) r.btns[r.order.indexOf(r.get())].classList.add("wrong");
          r.fb.hidden = false; r.fb.className = "fb " + (ok ? "ok" : "bad");
          r.fb.textContent = (ok ? T("صح. ", "Correct. ") : (r.get() < 0 ? T("ما جاوبتش. الصح هو ", "Not answered. The answer is ") : T("غلط. الصح هو ", "Wrong. The answer is ")) + String.fromCharCode(65 + right) + ". ") + r.q.e;
        });
        gradeFields(f3.refs, true).forEach(function (g) { pts.q3 += g.pts; });
        gradeFields(f4.refs, true).forEach(function (g) { pts.q4 += g.pts; });
        pane.appendChild(h("h2", null, T("الحل والتصحيح", "Solutions and marking")));
        var sols = h("div");
        sols.appendChild(h("h3", null, T("Part 3: الحل", "Part 3: solution")));
        sols.appendChild(h("div", { class: "model" }, q3.solution));
        sols.appendChild(h("h3", null, T("Part 4: الحل", "Part 4: solution")));
        sols.appendChild(h("div", { class: "model" }, q4.solution));
        result.appendChild(sols);

        var selfBlocks = [];
        function selfBlock(title, model, points) {
          var checks = points.map(function (p) { return h("label", { class: "chk en" }, h("input", { type: "checkbox" }), " " + p); });
          var wrap = h("div", { class: "card" }, h("h4", null, title), h("div", { class: "model en", html: model }), h("p", null, T("اعمل علامة على النقط اللي إجابتك غطتها:", "Tick the points your answer covered:")), checks);
          selfBlocks.push({ checks: checks, n: points.length });
          return wrap;
        }
        th.forEach(function (x, i) { result.appendChild(selfBlock("Theory " + (i + 1) + T(": الإجابة النموذجية", ": model answer"), x.m, x.pts)); });
        result.appendChild(selfBlock(T("Part 4: تعليقك قصاد الإجابة النموذجية", "Part 4: your comment against the model answer"), q4.comment.model, q4.comment.points));
        var out = h("div", { class: "box extra" });
        function total() {
          var sc = selfBlocks.map(function (b) {
            var c = b.checks.filter(function (l) { return l.firstChild.checked; }).length;
            return Math.round(4 * c / b.n * 2) / 2;
          });
          var sum = pts.mcq + pts.q3 + pts.q4 + sc[0] + sc[1] + sc[2];
          out.innerHTML = "";
          out.appendChild(h("span", { class: "tag" }, T("النتيجة التقريبية: ", "Approximate score: ") + sum + " / 32"));
          out.appendChild(h("table", null,
            h("tr", null, h("th", null, T("الجزء", "Part")), h("th", null, T("الدرجة", "Marks"))),
            [["MCQ", pts.mcq + " / 6"], ["Theory 1", sc[0] + " / 4"], ["Theory 2", sc[1] + " / 4"], [T("Q3 (قوائم)", "Q3 (statements)"), pts.q3 + " / 10"], [T("Q4 أرقام", "Q4 figures"), pts.q4 + " / 4"], [T("Q4 تعليق", "Q4 comment"), sc[2] + " / 4"]].map(function (r) { return h("tr", null, h("td", null, r[0]), h("td", { class: "num" }, r[1])); })));
          out.appendChild(h("p", null, T("الوقت المستخدم: ", "Time used: ") + used + T(" دقيقة. تصحيح النظري والتعليق ذاتي، فاعتبر الرقم تقدير.", " minutes. You mark the theory and the comment yourself, so treat this as an estimate.")));
          return sum;
        }
        result.appendChild(out);
        var sum = total();
        selfBlocks.forEach(function (b) { b.checks.forEach(function (l) { l.firstChild.addEventListener("change", function () { sum = total(); }); }); });
        result.appendChild(h("div", { class: "row" },
          h("button", { class: "btn", type: "button", onclick: function () {
            S.exams.push({ d: new Date().toISOString().slice(0, 10), s: sum, m: 32, min: used }); save();
            this.disabled = true; this.textContent = T("اتحفظ", "Saved");
          } }, T("احفظ النتيجة في تقدمي", "Save to my progress")),
          h("button", { class: "btn alt", type: "button", onclick: function () { location.hash = "exam"; location.reload(); } }, T("امتحان جديد", "New exam"))));
        out.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function progressTab(pane, show) {
    var tbl = h("table", null, h("tr", null, h("th", null, T("الموضوع", "Topic")), h("th", null, T("اتجاوب", "Answered")), h("th", null, T("نسبة الصح", "Correct %")), h("th", null, T("غلطات حالياً", "Current mistakes"))));
    var totalQ = 0, totalSeen = 0;
    Object.keys(TOPICS).forEach(function (k) {
      var qs = BANK.filter(function (q) { return q.topic === k; }), seen = 0, r = 0, w = 0, cur = 0;
      qs.forEach(function (q) { var x = S.q[q.id]; if (x) { seen++; r += x.r; w += x.w; if (x.l === 0) cur++; } });
      totalQ += qs.length; totalSeen += seen;
      tbl.appendChild(h("tr", null, h("td", null, h("a", { href: TOPICS[k][1] }, TOPICS[k][0])), h("td", { class: "num" }, seen + " / " + qs.length),
        h("td", { class: "num" }, (r + w) ? Math.round(r / (r + w) * 100) + "%" : "-"), h("td", { class: "num" }, String(cur))));
    });
    var knownCards = CARDS.filter(function (c) { return S.cards[c[0]]; }).length;
    pane.appendChild(h("p", { class: "lead" }, T("التقدم بيتحفظ على المتصفح ده بس. لو فتحت من جهاز تاني هتبدأ من الصفر.", "Progress is saved in this browser only. On another device you start from zero.")));
    pane.appendChild(h("div", { class: "scroll" }, tbl));
    pane.appendChild(h("div", { class: "box key" }, h("span", { class: "tag" }, T("بطاقات المراجعة", "Flashcards")), T("عرفت ", "You knew ") + knownCards + T(" من ", " of ") + CARDS.length + T(" بطاقة.", " cards.")));
    var ex = S.exams.slice(-8).reverse();
    pane.appendChild(h("h3", null, T("الامتحانات التجريبية", "Mock exams")));
    if (!ex.length) pane.appendChild(h("p", null, T("لسه ما سلمتش امتحان تجريبي.", "You have not submitted a mock exam yet.")));
    else pane.appendChild(h("div", { class: "scroll" }, h("table", null, h("tr", null, h("th", null, T("التاريخ", "Date")), h("th", null, T("الدرجة", "Marks")), h("th", null, T("الوقت", "Time"))),
      ex.map(function (e) { return h("tr", null, h("td", { class: "num" }, e.d), h("td", { class: "num" }, e.s + " / " + e.m), h("td", { class: "num" }, e.min + T(" د", " min"))); }))));
    pane.appendChild(h("div", { class: "row" },
      h("button", { class: "btn", type: "button", onclick: function () { location.hash = "quiz-wrong"; } }, T("راجع غلطاتي", "Review my mistakes")),
      h("button", { class: "btn alt", type: "button", onclick: function () {
        if (confirm(T("تمسح كل التقدم المحفوظ؟", "Delete all saved progress?"))) { S = { q: {}, cards: {}, exams: [] }; save(); location.reload(); }
      } }, T("امسح التقدم", "Delete progress"))));
  }

  /* ---------- start ---------- */
  var tests = document.querySelectorAll(".selftest");
  for (var i = 0; i < tests.length; i++) selftest(tests[i]);
  var root = document.getElementById("practice-root");
  if (root) practicePage(root);
  window.BEG = { gen: { ratios: genRatios, capital: genCapital, stmts: genStatements, q4: genQ4 }, parseNum: parseNum, fmt: fmt, fieldsEl: fieldsEl, gradeFields: gradeFields };
})();
