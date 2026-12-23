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
  function el(tag, cls, text) {
    var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n;
  }
  if (list.some(function (c) { return c.photo; })) grid.classList.add("has-photos");
  list.forEach(function (c) {
    var name = String(c.name || "");
    var card = el("article", "coach"), top = el("div", "coach-top"), body = el("div", "coach-body"), img;
    if (c.photo) {
      img = el("img"); img.src = c.photo; img.alt = name; img.loading = "lazy"; img.width = 600; img.height = 600;
    } else {
      img = el("span", "initials", name.split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).filter(function (_, i, a) { return i === 0 || i === a.length - 1; }).join("").toUpperCase());
      img.setAttribute("aria-hidden", "true");
    }
    top.appendChild(img);
    if (c.years) top.appendChild(el("span", "years", c.years + " coaching"));
    body.appendChild(el("h3", "", name));
    var skills = String(c.specialty || "").split("·").map(function (s) { return s.trim(); }).filter(Boolean);
    if (skills.length) {
      var ul = el("ul", "skills"); skills.forEach(function (s) { ul.appendChild(el("li", "", s)); }); body.appendChild(ul);
    }
    if (c.areas) body.appendChild(el("p", "area", c.areas));
    if (c.line) body.appendChild(el("p", "line", c.line));
    card.append(top, body); grid.appendChild(card);
  });
  section.hidden = false;
})();
