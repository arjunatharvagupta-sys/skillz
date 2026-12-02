# Skillz — Design System (v1)

The visual language. Every course — tennis, Python, physics — should feel unmistakably
Skillz. This is a **hand-drawn, sketchbook aesthetic**: warm paper, ink strokes, marker
highlights, and slightly imperfect hand-drawn shapes. Nothing looks machine-perfect.

**Reference:** the [drawably](https://drawably-site.pages.dev/) hand-drawn UI library
(MIT, zero-dependency) — "every stroke a fresh pen sketch; hover to re-sketch." We use it
for controls (buttons, cards, inputs, toggles, dividers) so every element gets that
hand-sketched wobble.

---

## 1. Paper & ink

The base is warm sketchbook paper, not white and not dark.

| token            | hex        | usage                              |
| ---------------- | ---------- | ---------------------------------- |
| `--paper`        | `#FAF5EB`  | page background (cream)            |
| `--paper-2`      | `#F1EAD9`  | alt surfaces, section bands        |
| `--card`         | `#FFFDF7`  | cards (white-ish, sticker-like)    |
| `--ink`          | `#2B2419`  | primary text (warm near-black)     |
| `--ink-2`        | `#6B6152`  | secondary text                     |
| `--ink-3`        | `#9A8F7C`  | muted text, placeholders           |
| `--pencil`       | `#C9BFA9`  | hand-drawn borders, hairlines      |

## 2. Marker palette

Accent colors read like marker pens — saturated but warm, used sparingly.

| token            | hex        | usage                                  |
| ---------------- | ---------- | -------------------------------------- |
| `--marker-red`   | `#E4573D`  | primary accent / "start" actions       |
| `--marker-blue`  | `#3C7DF0`  | links, watch actions                   |
| `--marker-green` | `#2FA86A`  | completed, done states                 |
| `--marker-yellow`| `#F5C542`  | highlighter behind key words           |
| `--marker-purple`| `#8D6EC9`  | category tags, secondary accent        |
| `--marker-orange`| `#F28C28`  | in-progress, attention                 |

Each course gets a **course color** drawn from this palette (Python → blue, Tennis → green,
Physics → purple). The course color tints its cards, tags, and progress bar.

---

## 3. Typography

Handwritten, friendly, slightly quirky — but readable.

| role              | font          | notes                                |
| ----------------- | ------------- | ------------------------------------ |
| Display / headings| Shantell Sans | 700 weight, hand-drawn sans          |
| Body              | Shantell Sans | 400 weight — legible at text sizes   |
| Sketch labels     | Caveat        | annotations, badges, "note this"     |

| token        | size / weight              |
| ------------ | -------------------------- |
| `display`    | 36px / 700 (Shantell)      |
| `h1`         | 28px / 700                 |
| `h2`         | 22px / 700                 |
| `h3`         | 18px / 600                 |
| `body`       | 16px / 400                 |
| `body-sm`    | 14px / 400                 |
| `sketch`     | 16px / Caveat, for annotations |

---

## 4. Drawing (the hand-drawn toolkit)

This is what makes it feel drawn, not designed-by-machine:

- **Hand-drawn borders** — cards and buttons get a wobbly, slightly irregular outline
  (SVG "rough" rectangle) instead of a straight 1px border. Different cards wobble
  differently.
- **Sketchy underlines** — headings are underlined with a hand-drawn SVG stroke, not a
  `border-bottom`.
- **Marker highlights** — key words get a yellow highlighter swipe behind them
  (rotated, slightly overshooting the text).
- **Sticker rotation** — cards sit at tiny random rotations (−1.5° to +1.5°) like
  things stuck on a fridge.
- **Doodle dividers** — scribble lines separate sections instead of straight rules.
- **Check marks** — drawn by hand (✏️-style), not a perfect ✓ glyph.

---

## 5. Spacing, radius, layout

- 4px base scale: `4 8 12 16 24 32 48 64`
- Radius: mostly **full-round / pill** (hand-drawn shapes avoid sharp corners) —
  `--r-md: 14px`, `--r-lg: 20px`, `--r-full: 999px`
- Max content width: **1120px**, centered
- Course pages: main column + sticky lesson sidebar (260px); sidebar collapses on mobile

---

## 6. Components

**Course card** (Home / Explore)
- `--card` bg on `--paper`, hand-drawn border, slight sticker rotation
- thumbnail area: hand-drawn frame + course-color scribble background
- title (Shantell 700), tagline, meta row (difficulty · est. time · N videos)
- course-color tag pill + "N videos" sketch label

**Lesson card** (curriculum list)
- numbered with a hand-drawn circle; title + per-video channel/duration
- curation note shown as a Caveat "watch this →" annotation
- completed state: hand-drawn check in `--marker-green`

**Button**
- primary: `--marker-red` fill, white text, hand-drawn border, pill radius
- ghost: transparent, `--pencil` hand-drawn outline
- "watch" variants use `--marker-blue`
- hover: re-sketch (drawably) + slight wobble

**Tag / pill**
- `--paper-2` bg, `--pencil` outline, sketch font, `--r-full`

**Progress bar**
- hand-drawn track (double pencil lines), fill = course-color scribble
- label in Caveat: "you're 68% there!"

**Video player**
- 16:9 embed framed with a hand-drawn border + corner doodles
- below it: the curation note in a Caveat annotation box ("✏️ what to focus on")

**Nav**
- `--paper` bar with `--pencil` bottom scribble line
- wordmark in Shantell 700 with a marker swipe under it

**Search**
- `--card` input with hand-drawn border, focus = marker-blue re-sketch

---

## 7. Motion

- Hover: re-sketch + 2° wobble (drawably), `150ms`
- Route changes: `200ms` fade + 8px slide-up
- Respect `prefers-reduced-motion`: disable wobble/re-sketch
