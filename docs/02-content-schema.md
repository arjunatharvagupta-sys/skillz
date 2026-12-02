# Skillz — Content Schema (v1)

All course content lives as JSON. The frontend renders any course that conforms to this
schema — adding a course is a content task, never a code task.

**Courses are video-only.** A lesson is a short, ordered list of targeted YouTube videos,
each with a curation note explaining what to focus on.

## Course

| field            | type                     | notes                                        |
| ---------------- | ------------------------ | -------------------------------------------- |
| `id`             | string                   | URL-safe slug, e.g. `learn-python`           |
| `title`          | string                   |                                              |
| `tagline`        | string                   | one-line hook shown on cards                 |
| `description`    | string                   | longer pitch shown on the course overview    |
| `category`       | string                   | e.g. `programming`, `tennis`, `physics`      |
| `difficulty`     | `beginner\|intermediate\|advanced` |                                   |
| `estimated_time` | string                   | human string, e.g. `"6–8 hours"`             |
| `prerequisites`  | string[]                 | empty for beginner courses                   |
| `tags`           | string[]                 | used for search + filtering                  |
| `modules`        | Module[]                 |                                              |

## Module

| field         | type     | notes                          |
| ------------- | -------- | ------------------------------ |
| `id`          | string   | slug                           |
| `title`       | string   |                                |
| `description` | string?  |                                |
| `lessons`     | Lesson[] |                                |

## Lesson

| field         | type      | notes                                     |
| ------------- | --------- | ----------------------------------------- |
| `id`          | string    | slug                                      |
| `title`       | string    |                                           |
| `description` | string    | what this lesson covers + why it matters   |
| `duration`    | string?   | e.g. `"25 min"`                           |
| `videos`      | Video[]   | 1–3 targeted videos, in watch order       |

## Video

| field       | type   | notes                                                        |
| ----------- | ------ | ------------------------------------------------------------ |
| `title`     | string | the video's own title                                        |
| `url`       | string | YouTube watch URL                                            |
| `channel`   | string | e.g. `Corey Schafer`, `Fireship`                             |
| `duration`  | string?| e.g. `"11 min"`                                              |
| `youtube_id`| string?| for embeds/thumbnails; can be derived from `url` if omitted  |
| `note`      | string?| **the curation value-add** — what to focus on, what to skip, why this one |

## Example (one lesson)

```json
{
  "id": "numbers",
  "title": "Numbers: Integers & Floats",
  "description": "How Python stores and works with numbers — the difference between integers and floats, and why it matters.",
  "duration": "12 min",
  "videos": [
    {
      "title": "Python Tutorial for Beginners 3: Integers and Floats",
      "url": "https://www.youtube.com/watch?v=khKv-8q7YmY",
      "channel": "Corey Schafer",
      "duration": "12 min",
      "youtube_id": "khKv-8q7YmY",
      "note": "The clearest explanation of int vs float. Code along in your editor — pause after each example and try it yourself."
    }
  ]
}
```

## Design rules for curation notes

- Say **what to focus on** ("watch the first 10 minutes", "skip the installation part").
- Say **why this video** beats the alternatives (clear, well-paced, great visuals).
- Suggest **coding along** when the video is hands-on — that's how it sticks.
