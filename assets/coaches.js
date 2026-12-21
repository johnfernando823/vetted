---
# Built by Jekyll from _data/coaches.yml. Edit that (or use app.pagescms.org), not this file.
---
// VettedTrain — "Meet the coaches" cards on the home page. The section shows when showCoaches is on in _data/settings.yml and a coach is listed.
window.VETTED_COACHES = {% if site.data.settings.showCoaches %}{{ site.data.coaches | jsonify }}{% else %}[]{% endif %};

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
