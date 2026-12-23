// ---------- Theme switch ----------

const themeButtons = document.querySelectorAll("[data-set-theme]");

function showTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setTheme === theme));
  });
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showTheme(button.dataset.setTheme);
    try {
      localStorage.setItem("theme", button.dataset.setTheme);
    } catch (e) {
      // Storage is blocked: the theme still changes, it just isn't remembered.
    }
  });
});

// index.html has already applied any saved theme; this updates the buttons to match.
showTheme(document.documentElement.dataset.theme);

// ---------- Highlight the current lesson in the menu ----------

const lessonLinks = document.querySelectorAll(".lesson-links a");

const lessonWatcher = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = document.querySelector(`.lesson-links a[href="#${entry.target.id}"]`);
      if (entry.isIntersecting) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  },
  // Only watch a thin line about a third of the way down the screen,
  // so at most one lesson is current at a time.
  { rootMargin: "-33% 0px -66% 0px" }
);

document.querySelectorAll(".lesson").forEach((lesson) => lessonWatcher.observe(lesson));
