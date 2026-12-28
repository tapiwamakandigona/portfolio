// Below 1024px the three columns become three views; choosing a problem opens its description.
(function () {
  var buttons = document.querySelectorAll(".view-switch button");
  function show(view) {
    document.body.dataset.view = view;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === view)); });
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("resize"));   // lets the editor measure itself once visible
  }
  buttons.forEach(function (b) { b.addEventListener("click", function () { show(b.dataset.view); }); });
  document.getElementById("problemList").addEventListener("click", function (e) {
    if (e.target !== e.currentTarget) show("read");
  });
})();
