document.addEventListener("DOMContentLoaded", function () {
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var data = new FormData(form);
    var name = (data.get("name") || "").toString().trim();
    var telegram = (data.get("telegram") || "").toString().trim();
    var business = (data.get("business") || "").toString().trim();
    var service = (data.get("service") || "").toString().trim();
    var budget = (data.get("budget") || "").toString().trim();
    var message = (data.get("message") || "").toString().trim();

    if (!name || !telegram) {
      if (statusEl) {
        statusEl.textContent = "Iltimos, ismingiz va Telegram username kiriting.";
      }
      return;
    }

    var lines = [
      "Assalomu alaykum! Yangi loyiha bo'yicha murojaat:",
      "Ism: " + name,
      "Telegram: " + telegram
    ];

    if (business) lines.push("Biznes / Kompaniya: " + business);
    if (service) lines.push("Xizmat: " + service);
    if (budget) lines.push("Budjet: " + budget);
    if (message) lines.push("Tavsif: " + message);

    var encodedText = encodeURIComponent(lines.join("\n"));
    var tgUrl = "https://t.me/Ilyos_Web_Developer?text=" + encodedText;

    if (statusEl) {
      statusEl.textContent = "Telegram ochilmoqda... Xabarni tasdiqlab yuboring.";
    }

    window.open(tgUrl, "_blank", "noopener,noreferrer");
    form.reset();
  });
});