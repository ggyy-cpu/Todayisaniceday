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
const lessonLinks = document.querySelectorAll("nav a");
const lessonList = document.querySelector("nav details");
const previousLink = document.querySelector("#previous");
const nextLink = document.querySelector("#next");
const smallScreen = window.matchMedia("(max-width: 47.99rem)");
const siteTitle = document.title;

const headingOf = (section) => section.querySelector("h1, h2");

function setPagerLink(link, label, section) {
  link.hidden = !section;
  if (section) {
    link.href = `#${section.id}`;
    link.textContent = `${label}: ${headingOf(section).textContent}`;
  }
}

function showSection() {
  // An empty or unknown address shows the first section.
  const wanted = sections.findIndex((section) => `#${section.id}` === location.hash);
  const index = Math.max(wanted, 0);
  const current = sections[index];

  sections.forEach((section) => { section.hidden = section !== current; });

  lessonLinks.forEach((link) => {
    if (link.hash === `#${current.id}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  setPagerLink(previousLink, "Previous", sections[index - 1]);
  setPagerLink(nextLink, "Next", sections[index + 1]);
  document.title = index === 0 ? siteTitle : `${headingOf(current).textContent} | ${siteTitle}`;

  // On phones, fold the lesson list away so the lesson is visible.
  if (smallScreen.matches) lessonList.open = false;
}

window.addEventListener("hashchange", () => {
  showSection();
  window.scrollTo(0, 0);
  // Move focus to the new heading so screen readers announce it.
  headingOf(sections.find((section) => !section.hidden)).focus({ preventScroll: true });
});

document.querySelector(".pager").hidden = false;
showSection();
