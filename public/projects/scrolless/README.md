# Screenshot — Scrolless

## Current artwork

| File         | Size        | Source                                    |
| ------------ | ----------- | ----------------------------------------- |
| `cover.webp` | 600 × 1297  | Real device screenshot supplied by Kesava |

The side margins were trimmed and the image was scaled to 600 px wide.
Aspect is 0.4626 against the mockup's 9:19.5 (0.4615) — effectively identical.

## Replacing it

Drop a new file in at the same path. Nothing else needs to change —
`src/data/projects.ts` already points at `/projects/scrolless/cover.webp`.

- Portrait, roughly 9:19.5. **600 × 1300** is the size currently used.
- `.webp` preferred. If you use `.png`/`.jpg`, update the `cover` path in
  `src/data/projects.ts` to match.
- Google Play screenshots are **not** hot-linked. Export your own files.
