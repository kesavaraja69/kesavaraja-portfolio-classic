# Screenshots — Flutter Web Gallery

## Current artwork

**None yet.** `src/data/projects.ts` sets `cover: null` for this project, so the
abstract gallery preview is rendered and no image request is made at all — that
is why there is no 404 for this project in the browser console.

## Adding a screenshot

1. Drop the file in at `cover.webp` (portrait, roughly 9:19.5 — **600 × 1300**
   is the size the other three use).
2. In `src/data/projects.ts`, change this project's `cover` from `null` to:

   ```ts
   cover: '/projects/flutter-gallery/cover.webp',
   ```

Nothing else needs to change.

This app is a web application, so a landscape capture is possible — but the
device mockup crops to a portrait 9:19.5 frame, so a portrait export is strongly
recommended. A landscape image will be centre-cropped and lose its sides.

## Behaviour when the file is missing

`<ProjectScreen>` renders the abstract CSS preview underneath and fades the real
image in only after the browser has decoded it. A missing file 404s, the image
is unmounted, and the abstract preview stays — no broken-image icon.

Google Play screenshots are **not** hot-linked. Export your own files.
