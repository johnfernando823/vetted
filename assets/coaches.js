// VettedTrain — "Meet the coaches" cards on the home page.
// The section stays hidden until at least one coach is listed here. Only list real coaches on
// VettedTrain who have agreed to be shown. Put photos in assets/coaches/ (square, about 600×600).
//
// Copy this block for each coach and fill it in:
//   { photo: "assets/coaches/first-last.jpg", name: "First name", specialty: "Boxing", line: "One sentence about how they coach." },
// No photo yet? Leave photo as "" and the card shows their initials. No line yet? Leave it as "".
window.VETTED_COACHES = [
  { photo: "", name: "John Fernando", specialty: "Boxing · Muay Thai · Strength", line: "5 years coaching." },
  { photo: "", name: "Roxana Said", specialty: "Boxing", line: "" }
];

(function () {
  var list = window.VETTED_COACHES || [];
  var section = document.getElementById("coaches");
  var grid = document.getElementById("coachGrid");
  if (!section || !grid || !list.length) return;
  list.forEach(function (c) {
    var card = document.createElement("article"); card.className = "coach";
    var img;
    if (c.photo) {
      img = document.createElement("img"); img.src = c.photo; img.alt = c.name; img.loading = "lazy"; img.width = 600; img.height = 600;
    } else {
      img = document.createElement("span"); img.className = "initials"; img.setAttribute("aria-hidden", "true");
      img.textContent = String(c.name || "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
    }
    var body = document.createElement("div");
    var tag = document.createElement("p"); tag.className = "eyebrow"; tag.textContent = c.specialty;
    var h = document.createElement("h3"); h.textContent = c.name;
    body.append(tag, h);
    if (c.line) { var p = document.createElement("p"); p.className = "line"; p.textContent = c.line; body.appendChild(p); } card.append(img, body); grid.appendChild(card);
  });
  section.hidden = false;
})();
