# Screenshot — HouseCare

## Current artwork

| File         | Size        | Source                                     |
| ------------ | ----------- | ------------------------------------------ |
| `cover.webp` | 600 × 1300  | Phone screen cropped from the Play Store poster |

The phone screen was cropped out of the promotional poster, scaled to 600 px
wide and padded at the bottom with the app's dark surface colour to reach the
mockup's 9:19.5 ratio.

## Replacing it

Drop a new file in at the same path. Nothing else needs to change —
`src/data/projects.ts` already points at `/projects/housecare/cover.webp`.

- Portrait, roughly 9:19.5. **600 × 1300** is the size currently used.
- `.webp` preferred. If you use `.png`/`.jpg`, update the `cover` path in
  `src/data/projects.ts` to match.
- Google Play screenshots are **not** hot-linked. Export your own files.
