// VettedTrain — one script for both sign-up forms (client "Get matched" and coach "Apply to join").
// A form opts in with data-signup="client_request" or data-signup="coach_application".
// Every input's name is the key the Google Sheet script expects (see apps-script/Code.gs).
// Ticked checkboxes that share a name are joined with ", ".
// Add data-steps to show the form's .step blocks one at a time (both sign-up forms).
(function () {
  var cfg = window.VETTED_CONFIG || {};
  var endpoint = (cfg.formEndpoint || "").trim();

  document.querySelectorAll("form[data-signup]").forEach(setup);

  function setup(form) {
    var type = form.getAttribute("data-signup");
    var btn = form.querySelector("button[type=submit]");
    var btnText = btn.textContent;
    var sendErr = form.querySelector(".err-send");
    var doneView = document.getElementById(form.getAttribute("data-done"));

    function valid(field) {
      if (field.dataset.group) return field.querySelectorAll("input:checked").length > 0;
      if (field.hasAttribute("data-check")) return field.querySelector("input").checked;
      var el = field.querySelector("input, select, textarea");
      var v = el.value.trim();
      if (!v) return false;
      if (field.hasAttribute("data-phone")) return v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").length === 10;
      if (field.hasAttribute("data-sig")) {
        var norm = function (x) { return x.toLowerCase().replace(/[^a-z]/g, ""); };
        var nm = form.querySelector("[name=name]");
        return !nm || norm(v) === norm(nm.value);
      }
      if (el.type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      return true;
    }

    function recheck(e) {
      var f = e.target.closest("[data-req]");
      if (f && f.classList.contains("invalid") && valid(f)) f.classList.remove("invalid");
    }
    form.addEventListener("change", recheck);
    form.addEventListener("input", recheck);

    var steps = form.hasAttribute("data-steps") ? stepper() : null;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (btn.disabled) return;
      // Enter in a text box submits the form; before the last question it means "Continue".
      if (steps && !steps.isLast()) { steps.next(); return; }
      var first = null;
      form.querySelectorAll("[data-req]").forEach(function (f) {
        var ok = valid(f);
        f.classList.toggle("invalid", !ok);
        if (!ok && !first) first = f;
      });
      if (first) {
        if (steps) steps.showStepOf(first);
        first.scrollIntoView({ block: "center" });
        var el = first.querySelector("input, select, textarea");
        if (el) el.focus({ preventScroll: true });
        return;
      }
      send();
    });

    function stepper() {
      var list = Array.from(form.querySelectorAll(".step"));
      var next = form.querySelector(".next"), back = form.querySelector(".back");
      var progress = form.querySelector(".progress");
      var lastOnly = [btn, form.querySelector(".consent")];
      var at = 0, timer = 0;

      function show(i, focus) {
        clearTimeout(timer);
        at = i;
        var last = i === list.length - 1;
        list.forEach(function (s, n) { s.hidden = n !== i; });
        back.hidden = i === 0;
        next.hidden = last;
        lastOnly.forEach(function (el) { el.hidden = !last; });
        progress.querySelector("i").style.width = ((i + 1) / list.length * 100) + "%";
        progress.querySelector(".count").textContent = (i + 1) + " of " + list.length;
        label();
        if (!focus) return;
        list[i].querySelector(".q").focus({ preventScroll: true });
        if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: "start" });
      }

      // An unanswered optional question can be skipped.
      function label() {
        var s = list[at];
        var typed = Array.from(s.querySelectorAll("input[type=text], textarea")).some(function (el) { return el.value.trim(); });
        next.textContent = s.querySelector("[data-req]") || s.querySelector("input:checked") || typed ? "Continue" : "Skip";
      }

      function go() {
        var ok = true;
        list[at].querySelectorAll("[data-req]").forEach(function (f) {
          var v = valid(f);
          f.classList.toggle("invalid", !v);
          if (!v) ok = false;
        });
        if (ok && at < list.length - 1) show(at + 1, true);
      }

      next.addEventListener("click", go);
      back.addEventListener("click", function () { if (at) show(at - 1, true); });
      form.addEventListener("change", function (e) {
        var el = e.target;
        // "Not sure yet" and "None" clear the other ticks, and the other way round.
        if (el.type === "checkbox" && el.checked) {
          form.querySelectorAll('input[name="' + el.name + '"]:checked').forEach(function (o) {
            if (o !== el && (el.hasAttribute("data-solo") || o.hasAttribute("data-solo"))) o.checked = false;
          });
        }
        label();
      });
      form.addEventListener("input", label);
      // Tapping a single-choice answer moves on. Arrow keys (detail 0) only select.
      form.addEventListener("click", function (e) {
        var el = e.target;
        if (el.type !== "radio" || !e.detail || at === list.length - 1) return;
        clearTimeout(timer);
        timer = setTimeout(go, 220);
      });

      form.classList.add("stepping");
      progress.hidden = false;
      show(0, false);
      return {
        next: go,
        isLast: function () { return at === list.length - 1; },
        showStepOf: function (f) { show(list.indexOf(f.closest(".step")), false); }
      };
    }

    function collect() {
      var fd = new FormData(form);
      var data = { type: type };
      Array.from(new Set(Array.from(fd.keys()))).forEach(function (k) {
        data[k] = fd.getAll(k).map(function (v) { return String(v).trim(); }).filter(String).join(", ");
      });
      // Client form: days and times are asked separately but stored together, e.g. "Weekdays, Sat · Evening".
      if ("days" in data || "times" in data) {
        data.availability = [data.days, data.times].filter(Boolean).join(" · ");
        delete data.days; delete data.times;
      }
      return data;
    }

    function send() {
      sendErr.hidden = true;
      if (!endpoint) { showError("This form isn't connected yet, so it wasn't sent."); return; }
      var data = collect();
      btn.disabled = true; btn.textContent = "Sending…";
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.ok) throw new Error("rejected");
          form.hidden = true;
          doneView.hidden = false;
          form.dispatchEvent(new CustomEvent("signup:sent", { detail: data }));
          doneView.scrollIntoView({ block: "center" });
        })
        .catch(function () { showError("That didn't send. Check your connection and try again."); })
        .finally(function () { btn.disabled = false; btn.textContent = btnText; });
    }

    function showError(msg) {
      var c = cfg.contactEmail ? " If it keeps happening, email " + cfg.contactEmail + "." : "";
      sendErr.textContent = msg + c;
      sendErr.hidden = false;
    }
  }

  // Footer: Instagram link appears once it's set in config.js.
  document.querySelectorAll("[data-instagram]").forEach(function (a) {
    if (cfg.instagramUrl) { a.href = cfg.instagramUrl; a.hidden = false; }
  });
  document.querySelectorAll("[data-year]").forEach(function (s) { s.textContent = new Date().getFullYear(); });
})();
