# Screenshots — Chess Champion Pro

## Current artwork

| File         | Size       | Source                                        |
| ------------ | ---------- | --------------------------------------------- |
| `cover.webp` | 600 × 1300 | Phone screen extracted from the Play Store poster |

## Important — this one is not a plain screenshot

The asset supplied for this app was a **Play Store marketing poster** (the one
with "BATTLE ADVANCED AI", three feature badges and gold chess pieces either
side of a phone mockup). Dropping that straight into a phone mockup would have
shown a phone inside a phone.

So the app screen was extracted from inside the poster instead:

- the chess board occupies x 173–770, y 556–1164 of the 941 × 1672 poster
- the screen rectangle sits just outside that: x 172–771, y 414–1592
- the extracted screen is 0.5085 aspect, wider than the mockup's 0.4615
- it was padded top and bottom to exactly 9:19.5, filled with the median colour
  of the adjacent content

Padding rather than cropping means `object-cover` never trims the board, so all
eight files and ranks stay visible.

**If you have a plain screenshot of the board screen**, it will look better than
a poster extraction — drop it in at this path and delete this note.

## Replacing it

Drop a new file at the same path. `src/data/projects.ts` already points at
`/projects/chess-champion/cover.webp`.

- Portrait, roughly 9:19.5. **600 × 1300** is the size currently used.
- `.webp` preferred; update the `cover` path in `src/data/projects.ts` if you
  change the extension.

## Behaviour when the file is missing

`<ProjectScreen>` renders the abstract CSS preview underneath and fades the real
image in only after the browser has decoded it. A missing file 404s, the image
is unmounted, and the abstract preview stays. Setting `cover: null` skips the
request entirely.
