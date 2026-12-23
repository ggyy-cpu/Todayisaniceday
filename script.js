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

// ---------- Quizzes ----------
// The questions are in quizzes.js. Each lesson gets a quiz panel that shows one
// question at a time. Nothing is saved, so reloading the page starts afresh.

// Makes an element, for example make("p", "quiz-count", "Question 1 of 3").
function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function addQuiz(section, questions) {
  const panel = make("div", "panel quiz");
  const count = make("p", "quiz-count");
  const question = make("p", "quiz-question");
  const answerList = make("div", "quiz-answers");
  const feedback = make("p", "quiz-feedback");
  const nextButton = make("button", "button button-main");

  question.id = `${section.id}-question`;
  question.tabIndex = -1; // Lets the script move focus here.
  answerList.setAttribute("role", "group");
  answerList.setAttribute("aria-labelledby", question.id);
  feedback.setAttribute("role", "status"); // Screen readers read this out when it changes.
  nextButton.type = "button";

  panel.append(make("h3", "", "Quick quiz"), count, question, answerList, feedback, nextButton);
  section.append(panel);

  let number;     // Which question is showing, counting from 0
  let firstTries; // How many were right on the first try

  function showQuestion() {
    const current = questions[number];
    let tries = 0;

    count.textContent = `Question ${number + 1} of ${questions.length}`;
    question.textContent = current.question;
    feedback.textContent = "";
    nextButton.hidden = true;

    const buttons = current.answers.map((answer) => {
      const button = make("button", "quiz-answer", answer.text);
      button.type = "button";

      button.addEventListener("click", () => {
        // An answered button stays focusable, but choosing it again does nothing.
        if (button.getAttribute("aria-disabled") === "true") return;
        tries += 1;

        if (answer.correct) {
          if (tries === 1) firstTries += 1;
          button.classList.add("is-right");
          buttons.forEach((other) => other.setAttribute("aria-disabled", "true"));
          feedback.textContent = `Correct! ${answer.feedback}`;
          nextButton.textContent = number + 1 < questions.length ? "Next question" : "See your result";
          nextButton.hidden = false;
        } else {
          button.classList.add("is-wrong");
          button.setAttribute("aria-disabled", "true");
          feedback.textContent = `Not quite. ${answer.feedback} Try another answer.`;
        }
      });

      return button;
    });

    answerList.replaceChildren(...buttons);
  }

  function showResult() {
    count.textContent = "Quiz finished";
    question.textContent = `You got ${firstTries} of ${questions.length} right on the first try.`;
    feedback.textContent = "";
    answerList.replaceChildren();
    nextButton.textContent = "Try the quiz again";
  }

  function start() {
    number = 0;
    firstTries = 0;
    showQuestion();
  }

  nextButton.addEventListener("click", () => {
    number += 1;
    if (number < questions.length) showQuestion();
    else if (number === questions.length) showResult();
    else start();
    question.focus();
  });

  start();
}

sections.forEach((section) => {
  if (quizzes[section.id]) addQuiz(section, quizzes[section.id]);
});
