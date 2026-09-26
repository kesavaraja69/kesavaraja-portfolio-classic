# About this copy

This is the **pre-redesign portfolio** — the dark "cards" design — restored from
`../backup_portfolio_2026-09-25` and kept runnable alongside the current site.

The `README.md` in this folder is the original documentation for *this* design.
It is accurate here. It does **not** describe the current site.

## The two copies

| | This folder | `../portfolio` |
| --- | --- | --- |
| Design | dark cards | bento grid |
| Docker port | **8090** | 8686 |
| Dev server | **5174** | 5173 |
| Preview | **4174** | 4173 |
| Container | `kesavaraja-classic` | `kesavaraja-portfolio` |
| Image | `kesavaraja-portfolio-classic` | `kesavaraja-portfolio` |

Ports, container names and image names are deliberately different, so **both can
run at the same time** and be compared side by side. Do not change one copy's
ports without changing the other's.

## Running it

```bash
# Docker
docker compose up -d --build        # → http://localhost:8090

# Or locally
npm run dev                          # → http://localhost:5174
npm run preview                      # → http://localhost:4174  (after a build)
```

Stop it without touching the redesign:

```bash
docker compose down                  # only stops kesavaraja-classic
```

## Provenance

Restored from the backup on 2026-09-25. `npm ci` installs 46 packages from the
committed lockfile, and `npm run build` produces `index-DOYjG6e1.js` — the same
asset hash the original pre-redesign build produced, so this is a faithful
restore rather than a near-enough copy.

The only changes made to the restored files are the ones needed to let it run
alongside the redesign: the port and container/image names above, and the
`name`, `description` and `dev`/`preview` ports in `package.json` (with the
lockfile name synced to match).

## Which one is live?

`../portfolio` is the current site. This copy exists so the old design is not
lost and can be compared. If you ever want to go back to it, copy this folder
over `../portfolio` — but note there is **no `.git` in this project**, so take a
copy of whatever you are replacing first.
