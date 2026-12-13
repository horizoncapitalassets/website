// Keep the footer year current (the HTML holds a static fallback year for no-JS visitors).
document.querySelectorAll('[data-site-year]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
