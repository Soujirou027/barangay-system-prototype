(function () {
  var box    = document.getElementById("an-carousel");
  var slides = box.querySelectorAll(".an-slide");
  var dotsEl = document.getElementById("an-dots");
  var bar    = document.getElementById("an-bar");
  var i = 0;

  slides.forEach(function (_, n) {
    var d = document.createElement("button");
    d.type = "button";
    d.className = "an-dot";
    d.setAttribute("role", "tab");
    d.setAttribute("aria-label", "Announcement " + (n + 1));
    d.addEventListener("click", function () { show(n); });
    dotsEl.appendChild(d);
  });
  var dots = dotsEl.querySelectorAll(".an-dot");

  function show(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
    dots.forEach(function (d, k) {
      d.classList.toggle("is-active", k === i);
      d.setAttribute("aria-selected", k === i);
    });
   
    bar.classList.remove("run");
    void bar.offsetWidth;
    bar.classList.add("run");
  }

  bar.addEventListener("animationend", function () { show(i + 1); });
  document.getElementById("an-prev").addEventListener("click", function () { show(i - 1); });
  document.getElementById("an-next").addEventListener("click", function () { show(i + 1); });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft")  show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });

  show(0);
})();