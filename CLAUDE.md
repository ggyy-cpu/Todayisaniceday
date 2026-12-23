# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no build step: files run in the browser exactly as written.

## Project Structure

All files are at the top level. Update this list as files are added.

- `index.html`: the page and all lesson content
- `styles.css`: layout, and the colours of both themes
- `script.js`: theme switch and moving between sections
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

1. **Welcome**: course title and what students will learn.
2. **Lessons (13)**: one per content slide, each a heading with short paragraphs
   or a list.

Students move with the Previous and Next links, or pick any lesson from the list.
Nothing is locked. The header holds the theme switch.

### Phases

Finish one phase and get the owner's approval before starting the next.

1. **Course from the slides**: all sections, navigation, and theme switch, with
   plain styling. Never add the slide deck itself to the repository.
2. **Quizzes**: 3-4 multiple-choice questions per lesson, with instant feedback
   and retry. Scores are not saved.
3. **Design**: full styling, diagrams, and original artwork for each theme; no
   official characters.

Check every phase in both themes on desktop, tablet, and phone sizes.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
