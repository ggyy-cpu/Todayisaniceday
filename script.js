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

// ---------- Show one section at a time ----------
// Each link points to a section's id, such as #sensors. When the end of the
// address changes, we show the matching section. This also makes the browser's
// Back button and bookmarks work.

const sections = [...document.querySelectorAll("main section")];
const pager = document.querySelector(".pager");
const previousLink = document.querySelector("#previous");
const nextLink = document.querySelector("#next");
const siteTitle = document.title;

const headingOf = (section) => section.querySelector("h1, h2");

// Lesson names come from the lesson list, which has them without numbers.
const nameOf = (section) =>
  document.querySelector(`.lesson-list a[href="#${section.id}"]`).textContent;

function setPagerLink(link, label, section) {
  link.hidden = !section;
  if (section) {
    link.href = `#${section.id}`;
    link.textContent = `${label}: ${nameOf(section)}`;
  }
}

function showSection() {
  // An empty or unknown address shows the first section, which is the welcome.
  const wanted = sections.findIndex((section) => `#${section.id}` === location.hash);
  const index = Math.max(wanted, 0);
  const isWelcome = index === 0;

  sections.forEach((section, i) => { section.hidden = i !== index; });

  pager.hidden = isWelcome;
  // Lesson 1 has no Previous link: "All lessons" already leads back to the welcome.
  setPagerLink(previousLink, "Previous", index > 1 ? sections[index - 1] : undefined);
  setPagerLink(nextLink, "Next", sections[index + 1]);
  document.title = isWelcome ? siteTitle : `${nameOf(sections[index])} | ${siteTitle}`;
}

window.addEventListener("hashchange", () => {
  showSection();
  window.scrollTo(0, 0);
  // Move focus to the new heading so screen readers announce it.
  headingOf(sections.find((section) => !section.hidden)).focus({ preventScroll: true });
});

showSection();
