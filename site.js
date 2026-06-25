/* ============================================================
   avocado.green — shared site script
   ============================================================ */

/* ----------------------------------------------------------------
   AFFILIATE CONFIG
   Once your Amazon Associates account is approved, put your tag
   here (looks like "yoursite-20"). Every affiliate link on the site
   reads from this one place, so you set it once.
   Until then, links point to Amazon search results without a tag.
   ---------------------------------------------------------------- */
const AMAZON_TAG = ""; // e.g. "avocadogreen-20"

function amazonLink(searchTerms) {
  const base = "https://www.amazon.com/s?k=" + encodeURIComponent(searchTerms);
  return AMAZON_TAG ? base + "&tag=" + AMAZON_TAG : base;
}

/* Wire any element with data-amazon="search terms" to a tagged link */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-amazon]").forEach(function (el) {
    el.setAttribute("href", amazonLink(el.getAttribute("data-amazon")));
    el.setAttribute("rel", "sponsored nofollow noopener");
    el.setAttribute("target", "_blank");
  });
});

/* ----------------------------------------------------------------
   EMAIL SIGNUP
   Front-end demo until you connect a provider (MailerLite /
   Buttondown / ConvertKit — all free). To go live:
     (A) replace the <form> with your provider's embed code, OR
     (B) paste your form-action URL into FORM_ACTION below.
   ---------------------------------------------------------------- */
const FORM_ACTION = ""; // paste provider form-action URL here

function initSignup() {
  const form = document.getElementById("signupForm");
  if (!form) return;
  const countEl = document.getElementById("signupCount");
  if (countEl) countEl.textContent = "0";

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = (document.getElementById("emailInput") || {}).value || "";
    if (!email.trim()) return;

    if (FORM_ACTION) {
      const fd = new FormData();
      fd.append("email", email.trim());
      fetch(FORM_ACTION, { method: "POST", body: fd, mode: "no-cors" });
    }

    form.style.display = "none";
    const note = document.getElementById("signupNote");
    if (note) {
      note.textContent = "You're in! Check your inbox for the cookbook 🥑";
      note.style.color = "#C8E6A0";
      note.style.fontSize = "13px";
    }
    if (countEl) countEl.textContent = String(Number(countEl.textContent) + 1);
  });
}
document.addEventListener("DOMContentLoaded", initSignup);
