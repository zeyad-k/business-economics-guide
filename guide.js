(function () {
  var pages = [
    ["index.html", "ابدأ هنا"],
    ["01_basics.html", "١. الأساسيات"],
    ["02_financial-statements.html", "٢. القوائم المالية"],
    ["03_practice.html", "٣. التمارين"],
    ["04_analysis.html", "٤. التحليل المالي"],
    ["05_capital-budgeting.html", "٥. الاستثمار"],
    ["06_exam-prep.html", "٦. تجهيز الامتحان"],
    ["07_example-exam.html", "٧. امتحانها النموذجي"],
    ["08_practice.html", "٨. تدرّب"],
    ["09_cases.html", "٩. حالات 10/12"]
  ];
  var here = decodeURIComponent(location.pathname.split("/").pop()) || "index.html";

  var nav = document.createElement("nav");
  var links = document.createElement("div");
  links.className = "links";
  pages.forEach(function (p) {
    var a = document.createElement("a");
    a.href = p[0];
    a.textContent = p[1];
    if (p[0] === here) a.className = "current";
    links.appendChild(a);
  });

  var all = document.querySelectorAll("details");
  if (all.length) {
    var btn = document.createElement("button");
    var opened = false;
    btn.type = "button";
    btn.textContent = "افتح كل المستخبي";
    btn.onclick = function () {
      opened = !opened;
      all.forEach(function (d) { d.open = opened; });
      btn.textContent = opened ? "اقفل الكل" : "افتح كل المستخبي";
    };
    links.appendChild(btn);
  }
  nav.appendChild(links);
  document.body.insertBefore(nav, document.body.firstChild);

  // Printing opens every hidden block, then restores the previous state.
  var before = [];
  window.addEventListener("beforeprint", function () {
    before = [];
    all.forEach(function (d) { before.push(d.open); d.open = true; });
  });
  window.addEventListener("afterprint", function () {
    all.forEach(function (d, i) { d.open = before[i]; });
  });
})();
