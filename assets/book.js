// VettedTrain — /book page: step 1 waiver (sent by signup-form.js), step 2 Stripe Payment Links from config.js.
// Send a client a link to one option with ?pay=<key>, e.g. vettedtrain.com/book/?pay=single
(function () {
  var cfg = window.VETTED_CONFIG || {};
  var all = (cfg.payments || []).filter(function (p) { return p && p.url; });
  var key = new URLSearchParams(location.search).get("pay");
  var listed = all.filter(function (p) { return p.listed; });
  var options = key ? all.filter(function (p) { return p.key === key; }) : listed;
  if (key && !options.length) options = listed;

  var form = document.getElementById("waiverForm");
  var payView = document.getElementById("payView");
  document.getElementById("paymentOption").value = key || "";
  document.getElementById("userAgent").value = navigator.userAgent.slice(0, 300);

  var today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  document.getElementById("sigDate").textContent = "Signed electronically on " + today + ".";

  function render(email) {
    var box = document.getElementById("payOptions");
    box.innerHTML = "";
    document.getElementById("payEmpty").hidden = options.length > 0;
    options.forEach(function (p) {
      var url = p.url;
      if (email) url += (url.indexOf("?") < 0 ? "?" : "&") + "prefilled_email=" + encodeURIComponent(email);
      var a = document.createElement("a");
      a.className = "pay";
      a.href = url;
      a.innerHTML = "<span><b></b><small></small></span><span class='price'></span>";
      a.querySelector("b").textContent = p.label;
      a.querySelector("small").textContent = p.detail || "";
      a.querySelector(".price").textContent = p.price || "";
      box.appendChild(a);
    });
    document.getElementById("stepSign").className = "done-step";
    document.getElementById("stepPay").className = "now";
  }

  form.addEventListener("signup:sent", function (e) { render(e.detail.email); });

  document.getElementById("skipToPay").addEventListener("click", function () {
    form.hidden = true;
    payView.hidden = false;
    document.getElementById("payTitle").textContent = "Pay for your session";
    payView.querySelector("p").textContent = "Pay securely with Stripe below.";
    render("");
    payView.scrollIntoView({ block: "start" });
  });
})();
