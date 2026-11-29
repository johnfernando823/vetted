// VettedTrain — "Meet the coaches" cards on the home page.
// The section stays hidden until at least one coach is listed here. Only list real coaches on
// VettedTrain who have agreed to be shown. Put photos in assets/coaches/ (square, about 600×600).
//
// Copy this block for each coach and fill it in:
//   { photo: "assets/coaches/first-last.jpg", name: "First name", specialty: "Boxing", line: "One sentence about how they coach." },
window.VETTED_COACHES = [
];

(function () {
  var list = window.VETTED_COACHES || [];
  var section = document.getElementById("coaches");
  var grid = document.getElementById("coachGrid");
  if (!section || !grid || !list.length) return;
  list.forEach(function (c) {
    var card = document.createElement("article"); card.className = "coach";
    var img = document.createElement("img"); img.src = c.photo; img.alt = c.name; img.loading = "lazy"; img.width = 600; img.height = 600;
    var body = document.createElement("div");
    var tag = document.createElement("p"); tag.className = "eyebrow"; tag.textContent = c.specialty;
    var h = document.createElement("h3"); h.textContent = c.name;
    var p = document.createElement("p"); p.textContent = c.line;
    body.append(tag, h, p); card.append(img, body); grid.appendChild(card);
  });
  section.hidden = false;
})();
