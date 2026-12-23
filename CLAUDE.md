# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no build step: files run in the browser exactly as written.

## Project Structure

Update this list as files are added.

- `index.html`: the page and all lesson content
- `styles.css`: layout, and the colours of both themes
- `script.js`: theme switch, moving between sections, and how the quizzes work
- `quizzes.js`: the quiz questions, answers, and feedback for each lesson
- `images/`: the background crowd for each theme
- `fonts/`: the two fonts the site uses, with their licences
- `CLAUDE.md`: these instructions

## Key Requirements

1. Every page must be responsive and work on desktop, tablet, and phone.
2. Users can toggle between a Naruto theme and a Dragon Ball theme.
   The default is the Dragon Ball theme.

## Feature Plan

A mini-course for students on the course, built once from the owner's slides.
Visitors do not upload files.

### Site structure

One page (`index.html`). JavaScript shows one section at a time:

1. **Welcome**: course title, what students will learn, and the lesson list.
2. **Lessons (13)**: one per content slide, each a heading with short paragraphs
   or a list, followed by its quiz.

Students move with the Previous and Next links, or go back to All lessons to pick one.
Nothing is locked. The header holds the theme switch.

### Phases

Finish one phase and get the owner's approval before starting the next.

1. **Course from the slides** (done): all sections, navigation, and theme switch.
   Never add the slide deck itself to the repository.
2. **Design** (done): "Full arena". Text sits in solid panels over a crowd of
   original characters, fighters for Dragon Ball and ninjas for Naruto; no official
   characters. More diagrams can follow.
3. **Quizzes** (done): 3 multiple-choice questions per lesson, with instant
   feedback and retry. Scores are not saved.

Check every phase in both themes on desktop, tablet, and phone sizes.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
