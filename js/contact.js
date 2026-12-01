/* Contact form: opens the visitor’s email app because no form backend is configured. */
(() => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");
  if (!form || !status) return;

  const recipient = window.CONFIG && window.CONFIG.CONTACT_EMAIL;
  const emailLinks = document.querySelectorAll("[data-contact-email]");
  if (recipient) {
    emailLinks.forEach(link => {
      link.href = `mailto:${recipient}`;
      link.textContent = recipient;
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.reportValidity()) return;
    if (!recipient || recipient === "info@example.com") {
      status.textContent = "Please set your real contact email in js/config.js before accepting enquiries.";
      status.classList.add("is-error");
      return;
    }

    const data = new FormData(form);
    const subject = `Casa Aurea enquiry — ${data.get("interest")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Interested in: ${data.get("interest")}`,
      "",
      "Message:",
      data.get("message"),
    ].join("\n");

    status.classList.remove("is-error");
    status.textContent = "Your email app should open with the enquiry ready to send.";
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
