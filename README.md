# Sensory Schoolwork

Sensory Schoolwork is a browser-based practice site for an early grade-schooler. It is designed for phone or tablet use and includes handwriting math, handwriting spelling, A-maze-ing sentences, and Sound It Out reading practice.

Live site: https://sampanes.github.io/sensory-schoolwork/

## What It Is

This site has four main activities:

- `Handwriting math`: solve vertical addition and subtraction problems by writing digits in answer boxes.
- `Handwriting spelling`: hear a word, write it one letter at a time, and optionally hear it used in a sentence.
- `A-maze-ing sentences`: trace through a word grid to build the hidden sentence.
- `Sound It Out`: practice decoding word families, then reveal a picture and hear the whole word. A separate Very Advanced deck holds the comically difficult words.

There is also a `Configurations` page for changing math setup and spelling voice settings.

## Grade Levels

The home page has a level switch (`K`, `1`, `2`). Content is tagged with the grade it is
*introduced* in, and the switch is cumulative: at grade 2 the child still sees everything from
K and grade 1, because review is the point. Anything above the active level is hidden, so a
second-grade addition never adds a card to a first grader's home screen.

The choice is stored in `localStorage` under `app.grade` and defaults to grade 1. The rule
itself lives in [src/utils/gradePreferences.ts](src/utils/gradePreferences.ts).

Where the grade tag lives per activity:

- `Activities` (the home page cards): the `grade` field in [src/activities.ts](src/activities.ts). Sound
  It Out is grade 0, so it stays available at every level. Each section of outside sites has one too.
- `Spelling banks`: the `grade` field on each bank in `src/apps/spelling/banks/`.
- `Sentence mazes`: the optional `grade` field on each puzzle. Absent means grade 1.
- `Math`: not tagged. Difficulty is already a range on the `Configurations` page.

Everything runs in the browser. The app is built with React, TypeScript, and Vite, and GitHub Pages deploys it automatically from the repository.

## How To Navigate

Start on the home page and tap an activity card.

- `/` shows the home page with links to all activities.
- `/#/math` opens handwriting math.
- `/#/spelling` opens handwriting spelling.
- `/#/sentences` opens A-maze-ing sentences.
- `/#/reading` opens the Sound It Out word-family chooser.
- `/#/reading/very-advanced` opens the Very Advanced challenge deck directly.
- `/#/configurations` opens the configuration screen.

The `Configurations` page is the place to adjust the math round setup and the spelling voice without changing code.

## How To Add Words, Problems, Or Sentences

### Add this week's words (the Monday list)

Each week's words live in one file in [src/weekly/](src/weekly/), named for that Monday
(`week-2026-11-16.ts`), and are registered in `src/weekly/index.ts`. One file feeds two
activities:

```ts
export const WEEK_2026_11_16: Week = {
  id: "week-2026-11-16",
  weekOf: "2026-11-16",
  words: [
    { word: "jump", sentence: "Frogs can jump over the log." },
    // ... about 30
  ],
  mazes: [
    { sentence: "The frog can jump", picture: "A frog leaping over a puddle." },
    // ... a handful
  ],
};
```

- `words` becomes a spelling list. The newest week is "This week" on the `Configurations` page,
  and it is the default at every grade, so a new Monday list takes over on its own. Older weeks
  fold into "Past weeks". "Then review" (off by default) adds 5-15 words from the last 1-4 weeks
  after the main round, skipping any already in it. A phone set to "Type my own" under Word list
  keeps its typed list instead; switch it back to "Use packs" to get the Monday words.
- `mazes` become that week's sentence mazes. Only the sentence is written: the 4x4 grid, a path
  from the top-left corner, and the distractor words (drawn from the same week) are built when
  the page loads, by [src/weekly/mazes.ts](src/weekly/mazes.ts). Keep each sentence to 4-9
  words with no commas. The maze screen opens on "This week" and keeps a separate progress for
  each week, apart from the workbook. A distractor never repeats a sentence word or a near form
  of one (woman/women, in/on, play/played), so a right sentence traces only one way;
  sound-alikes like pair/pear do appear, since picking the right spelling is the practice.

Never rename a week's `id` once it is live: saved selections and maze progress are keyed on it.
Maze progress is also saved by position, so in a live week add a new maze at the end of `mazes`,
and never reorder or delete one.

Run `npm run check` before pushing a new week (see [Checks](#checks)); the deploy runs it too.

### Archived banks

The older built-in banks (starter words, Packs 1-6, contractions) carry `archived: true`. They
still work: they sit in a collapsed "Archive" on the `Configurations` page, can be ticked, and can
be copied into a typed list for reuse. Sight words stay out front. Remove the flag to bring a
bank back.

### Add spelling words

Edit [src/apps/spelling/spellingWords.ts](src/apps/spelling/spellingWords.ts).

Each entry looks like this:

```ts
{ word: "cat", sentence: "The cat took a nap on the warm step." }
```

Add or remove objects in `SPELLING_WORDS` and the spelling app will use that list.

For a whole word list, add a bank in [src/apps/spelling/banks/](src/apps/spelling/banks/) instead,
give it a `grade`, and register it in `banks/index.ts`. Banks appear on the `Configurations`
page as one-tap buttons that load the list into the custom-list editor.

### Change math problems

Math problems are generated from rules rather than stored as a fixed list.

Edit [src/apps/math/mathProblems.ts](src/apps/math/mathProblems.ts) if you want to change:

- default operand ranges
- addition or subtraction availability
- round length defaults
- generation behavior

For day-to-day use, you can also change the current math setup from the in-app `Configurations` page.

### Add sentence mazes

Edit [src/apps/sentences/data/puzzles.json](src/apps/sentences/data/puzzles.json).

Each puzzle contains:

- a `puzzle_id`
- an `image_description`
- a `grid`
- a `solution_sentence`
- a `solution_words` list
- a `solution_cells` path

The sentences app reads that JSON file directly. That file is the workbook set; weekly mazes come
from `src/weekly/` instead (see the Monday list above) and never touch it.

A puzzle may also carry a `grade`; leaving it out means grade 1. Append higher-grade puzzles to
the END of the array. Progress is saved as an index into the filtered list, so inserting one in
the middle would shift every later index and scramble which puzzles are already complete.

### Add reading words

Ordinary decoding families and the separate challenge deck live in
[src/apps/reading/readingWords.ts](src/apps/reading/readingWords.ts). Challenge-deck artwork lives
in [public/reading/advanced/](public/reading/advanced/) so it stays separate from the licensed
ARASAAC pictograms.

### Add an outside site

Outside sites sit under the activity cards in titled sections, such as "CogAT practice" (grade 2).
To add one, put it in a section's `sites` in `SITE_SECTIONS` in
[src/activities.ts](src/activities.ts):

```ts
{ title: "Shape puzzles", href: "https://example.com/shapes" },
```

The `grade` belongs to the section, so a whole section appears at its level. Sites open in a new
tab. Every site gets the same plain tile on purpose, so the page stays calm as the list grows.
Keep the title to 24 characters so it fits on a phone.

A new activity inside the app is an entry in `ACTIVITIES` in the same file plus its route in
[src/App.tsx](src/App.tsx).

## Local Development

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Puzzle Hint Image Generator

There is a Python helper at `scripts/comfyui_bulk_images.py` for batch-generating puzzle hint images via a local ComfyUI server. It is a dev-tool, not part of the site build. See [scripts/README.md](scripts/README.md) for setup and usage.

## Checks

```bash
npm run check
```

Runs the typecheck, the weekly-list check (`npm run check:weeks`) and the tests (`npm test`). The
deploy runs the same command first and stops on a failure, so a broken push leaves the previous
site up. Tests live in [tests/](tests/) as `*.test.ts` and use Node's built-in test runner; the
maze tests build every registered week, so a new Monday list is tested the moment it is added.

## Build And Deploy

```bash
npm run build
```

GitHub Pages deployment is handled by `.github/workflows/deploy.yml`. On push to `main` or `master`, GitHub Actions installs dependencies, builds the site, and deploys the generated `dist` output.
