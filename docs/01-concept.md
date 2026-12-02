# Skillz — Product Concept

## North star

> **Skillz organizes the best resources on the internet into structured, step-by-step learning paths.**

Two things make Skillz different from a bookmarks folder or a YouTube playlist:

1. **Curation** — every video is hand-picked and comes with a short note on *why* it's there and *what to focus on*. We don't create content; we point at the best existing videos and tell you how to use them.
2. **Structure** — videos are sequenced into lessons and modules, so it feels like a curriculum, not a feed. Progress tracking keeps you moving forward.

## What a Skillz course is

- A course is a **sequence of targeted YouTube videos** — never wide "learn everything" overviews.
- Each lesson = 1–3 videos, each with a **curation note** (what to focus on, what to skip, why this one).
- No quizzes, no articles, no downloads. Just the best videos, in the right order, with guidance.

## Architecture

```
               SKILLZ
                 │
      ┌──────────┴──────────┐
      │                     │
 DESIGN SYSTEM          CONTENT
      │                     │
      │                   JSON
      │                     │
      └──────────┬──────────┘
                 │
             FRONTEND
                 │
      ┌──────────┼──────────┐
      │          │          │
    Course     Lesson     Search
      │          │
      └──────────┼──────────┘
                 │
            YouTube embeds
```

- **Design system** = hand-drawn, sketchbook aesthetic (see `03-design-system.md`)
- **Content** = plain JSON courses (see `content/` and `02-content-schema.md`)
- **Frontend** = a generic engine that renders *any* course from JSON. Adding a course never requires touching the UI.

## V1 scope — deliberately tiny

```
/
├── Home          → featured course(s), value proposition
├── Explore       → all courses, filterable
├── Course        → overview (curriculum, progress)
│   └── Lesson    → embedded videos + curation notes + continue
└── Search        → search across courses/lessons
```

Explicitly **not** building in V1: accounts, social, comments, leaderboards, AI tutors, dashboards, payments, admin panels.

Progress is stored **locally** (localStorage) — no accounts needed to resume where you left off.

## Roadmap

1. ✅ One course, one design system, one JSON schema
2. Frontend engine rendering courses from JSON
3. Local progress + resume
4. Expand library: 1 → 5 → 20 → 100 courses (content work, not rebuilds)
