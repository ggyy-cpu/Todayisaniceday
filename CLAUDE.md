# CLAUDE.md

## Tech Stack

- Plain HTML, CSS, and JavaScript only.
- No frameworks and no build step: files run in the browser exactly as written.

## Project Structure

All files are at the top level. Update this list as files are added.

- `index.html`: the page and all lesson content
- `styles.css`: layout, and the colours of both themes (at the top of the file)
- `script.js`: theme switch and menu highlighting
- `CLAUDE.md`: these instructions

## Key Requirements

1. Every page must be responsive and work on desktop, tablet, and phone.
2. Users can toggle between a Naruto theme and a Dragon Ball theme.
   The default is the Dragon Ball theme.

## Feature Plan

A mini-course for students on the course, built once from the owner's slides.
Visitors do not upload files.

### Site structure

One long scrolling page, in this order:

1. **Top menu**: stays visible; links to each lesson and holds the theme switch.
2. **Welcome**: course title and what students will learn.
3. **Lessons (3-5)**: each has a goal, a short explanation, a diagram, key terms,
   and a quiz. Topics are decided once the final slides arrive.
4. **Wrap-up**: a short recap and a link back to the top.

Students scroll through in order, or jump to any lesson from the menu.
Nothing is locked.

### Phases

Finish one phase and get the owner's approval before starting the next.

1. **Course from the slides**: ask for the slides (PDF or PowerPoint) and agree
   the lesson list first. Then build the page, menu, lessons, and theme switch
   (colours only).
2. **Quizzes**: 3-4 multiple-choice questions per lesson, with instant feedback
   and retry. Scores are not saved.
3. **Theme decorations**: original artwork for each theme; no official characters.

Check every phase in both themes on desktop, tablet, and phone sizes.

## Rules for Claude

- Explain technical terms in plain language.
- Ask before making big changes.
- Ask rather than guess when something is unclear.
