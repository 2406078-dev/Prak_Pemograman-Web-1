/* =====================================================================
   Editorial Minimalism - Interaksi (Vanilla JS)
   Menu roda vertikal, navigasi wheel/keyboard, cookie banner
   ===================================================================== */

(function () {
  "use strict";

  const items = ["Selected Work", "Watch film", "What We Do", "Our Studio"];
  let activeIndex = 0;
  const wrapper = document.getElementById("editorialNavWrapper");
  const itemHeight = 130;

  if (!wrapper) return;

  function render() {
    wrapper.innerHTML = items
      .map(
        (item, i) => {
          const isActive = i === activeIndex;
          return `
      <div data-index="${i}" class="nav-item ${isActive ? "active" : "inactive"}"
           onclick="editorialSetActive(${i})"
           role="button" tabindex="0">
        <span class="nav-text">${item}</span>
        ${isActive ? '<span class="nav-marker">&#9660;</span>' : ""}
      </div>`;
      }
      )
      .join("");
    wrapper.style.transform = `translateY(-${activeIndex * itemHeight}px)`;
  }

  window.editorialSetActive = function (index) {
    activeIndex = ((index % items.length) + items.length) % items.length;
    render();
  };

  // Mouse wheel (infinite loop)
  let wheelPending = false;
  window.addEventListener(
    "wheel",
    function (e) {
      if (Math.abs(e.deltaY) < 25) return;
      e.preventDefault();
      if (wheelPending) return;
      wheelPending = true;
      setTimeout(function () {
        wheelPending = false;
      }, 150);
      if (e.deltaY > 0) {
        editorialSetActive(activeIndex + 1);
      } else {
        editorialSetActive(activeIndex - 1);
      }
    },
    { passive: false }
  );

  // Keyboard arrows
  window.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      editorialSetActive(activeIndex + 1);
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      editorialSetActive(activeIndex - 1);
    }
  });

  render();

  // ---------- Cookie banner ----------
  const bar = document.getElementById("editorialCookieBar");
  const acceptBtn = document.getElementById("editorialAcceptCookies");
  if (bar && acceptBtn) {
    acceptBtn.addEventListener("click", function () {
      bar.classList.add("dismissed");
    });
  }
})();
