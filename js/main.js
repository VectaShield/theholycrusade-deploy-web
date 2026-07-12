// The Holy Crusade — site-wide JS (mobile nav only; site is otherwise static)

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  // On mobile, tapping a parent item with a submenu opens it instead of navigating
  document.querySelectorAll(".nav-item > a").forEach(function (link) {
    link.addEventListener("click", function (e) {
      var item = link.parentElement;
      if (window.innerWidth <= 760 && item.querySelector(".submenu")) {
        e.preventDefault();
        item.classList.toggle("open");
      }
    });
  });

  // Highlight the current page in the nav
  var here = location.pathname.replace(/\/$/, "").split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    var target = a.getAttribute("href").split("/").pop();
    if (target === here) a.classList.add("active");
  });
});
