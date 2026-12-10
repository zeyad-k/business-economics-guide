(function () {
  var EN = document.documentElement.lang === "en";
  var pages = [
    ["index.html", "ابدأ هنا", "Start here"],
    ["01_basics.html", "١. الأساسيات", "1. Basics"],
    ["02_financial-statements.html", "٢. القوائم المالية", "2. Statements"],
    ["03_practice.html", "٣. التمارين", "3. Exercises"],
    ["04_analysis.html", "٤. التحليل المالي", "4. Analysis"],
    ["05_capital-budgeting.html", "٥. الاستثمار", "5. Investment"],
    ["06_exam-prep.html", "٦. تجهيز الامتحان", "6. Exam prep"],
    ["07_example-exam.html", "٧. امتحانها النموذجي", "7. Example exam"],
    ["08_practice.html", "٨. تدرّب", "8. Practise"],
    ["09_cases.html", "٩. حالات 10/12", "9. 10/12 cases"],
    ["10_excel.html", "١٠. الإكسل", "10. Excel"],
    ["11_excel-sheets.html", "١١. شيتات المادة", "11. Course sheets"],
    ["12_mock-exam.html", "١٢. امتحان تجريبي ٣", "12. Mock exam 3"]
  ];
  var here = decodeURIComponent(location.pathname.split("/").pop()) || "index.html";

  var nav = document.createElement("nav");
  var links = document.createElement("div");
  links.className = "links";
  pages.forEach(function (p) {
    var a = document.createElement("a");
    a.href = p[0];
    a.textContent = EN ? p[2] : p[1];
    if (p[0] === here) a.className = "current";
    links.appendChild(a);
  });

  // same page in the other language (the English copy lives in en/)
  var lang = document.createElement("a");
  lang.className = "lang";
  lang.href = (EN ? "../" : "en/") + (here || "index.html") + location.hash;
  lang.textContent = EN ? "عربي" : "English";
  lang.lang = EN ? "ar" : "en";
  links.appendChild(lang);

  var all = document.querySelectorAll("details");
  if (all.length) {
    var btn = document.createElement("button");
    var opened = false;
    btn.type = "button";
    btn.textContent = EN ? "Open all hidden" : "افتح كل المستخبي";
    btn.onclick = function () {
      opened = !opened;
      all.forEach(function (d) { d.open = opened; });
      btn.textContent = opened ? (EN ? "Close all" : "اقفل الكل") : (EN ? "Open all hidden" : "افتح كل المستخبي");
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
