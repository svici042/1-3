// Wrap the code in a function so variables do not leak into the global scope.
(function () {
  // Find all sections with an id and all navigation buttons.
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-button");

  // The observer watches which section is visible on the screen.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // Use the section id to find the matching navigation link.
        const id = entry.target.id;
        const link = document.querySelector('.nav-button[href="#' + id + '"]');
        if (!link) return;

        // When the section is visible enough, mark its navigation button as active.
        if (entry.intersectionRatio > 0.45) {
          links.forEach((l) => l.classList.remove("active"));
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    },
    // 0.45 means the section must be about 45% visible.
    { threshold: [0.45] },
  );

  // Start observing each section.
  sections.forEach((s) => observer.observe(s));

  // If the page opens with a #section in the URL, mark the correct button right away.
  window.addEventListener("load", () => {
    const hash = location.hash;
    if (hash) {
      const active = document.querySelector('.nav-button[href="' + hash + '"]');
      if (active) {
        links.forEach((l) => l.classList.remove("active"));
        active.classList.add("active");
      }
    }
  });
})();
