# Screenshots — திருவாசகம் / Thiruvasagam Pro

## Current artwork

| File         | Size      | Source                                    |
| ------------ | --------- | ----------------------------------------- |
| `cover.webp` | 600 × 1300 | Real device screenshot supplied by Kesava |

The Android system navigation strip was cropped off the bottom of the source
(the app content ran right up to it), then the image was scaled to 600 px wide.

Aspect is 0.4739 against the mockup's 9:19.5 (0.4615), so `object-cover` trims
about 7 px from each side — under 1.5% and not visible.

## Replacing it

Drop a new file in at the same path. Nothing else needs to change —
`src/data/projects.ts` already points at `/projects/thiruvasagam/cover.webp`.

- Portrait, roughly 9:19.5. **600 × 1300** is the size currently used.
- `.webp` preferred. If you use `.png`/`.jpg`, update the `cover` path in
  `src/data/projects.ts` to match.
- Avoid images much wider than 9:19.5 — the mockup centre-crops to fit, and a
  noticeably wider image will clip the app's own edges.

## Behaviour when the file is missing

`<ProjectScreen>` renders the abstract CSS preview underneath and fades the real
image in only after the browser has decoded it. If the file is missing the
request 404s, `onError` fires, the image is unmounted and the abstract preview
stays — no broken-image icon, no flash.

Setting `cover: null` in `src/data/projects.ts` skips the request entirely.

Google Play screenshots are **not** hot-linked. Export your own files.
