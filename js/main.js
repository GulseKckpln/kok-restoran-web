// Yıl
var yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Header: aşağı kaydırınca arka plan ver
var header = document.getElementById("header");
if (header) {
  function onScroll() {
    header.classList.toggle("is-solid", window.scrollY > 60);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
