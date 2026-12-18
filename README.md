# Kesavaraja Murugesan Portfolio

A production-ready personal portfolio for **Kesavaraja Murugesan**, positioned
first and foremost as a **Flutter Mobile Application Developer**.

Dark, restrained, mobile-first. Built as a static single-page application and
served by Nginx from a multi-stage Docker image, so deployment is one command.

```
docker compose up -d --build   →   http://localhost:8585
```

---

## Table of contents

1. [What's inside](#whats-inside)
2. [Tech stack](#tech-stack)
3. [Requirements](#requirements)
4. [Local development](#local-development)
5. [Production build](#production-build)
6. [Docker](#docker)
7. [Set your domain](#set-your-domain)
8. [Updating content](#updating-content)
9. [Replacing project screenshots](#replacing-project-screenshots)
10. [Adding the résumé](#adding-the-résumé)
11. [Project structure](#project-structure)
12. [Hosting behind a Cloudflare Tunnel](#hosting-behind-a-cloudflare-tunnel)
13. [Security](#security)
14. [Accessibility](#accessibility)
15. [Performance](#performance)
16. [Troubleshooting](#troubleshooting)

---

## What's inside

- **Hero** — Flutter-first positioning, animated headline, layered device
  composition with abstract app previews, and a technology strip.
- **About** — editorial narrative plus four factual statistic cards.
- **Experience** — scroll-revealed vertical timeline (BenHive Technologies,
  Marberx Technologies).
- **Selected Work** — six large project showcases with alternating
  media/content layouts, device mockups, feature lists and Play Store links.
- **Published applications CTA** — a premium block pointing at the Google Play
  developer profile.
- **Skills** — six grouped capability cards. No percentage bars.
- **Approach** — three development-philosophy cards.
- **Contact** — `mailto:` call to action, copy-to-clipboard with a confirmation
  toast, location and availability.
- **Footer**, sticky navbar with active-section tracking, mobile menu with focus
  containment, scroll-to-top control, ambient background layer.

No content is invented: there are no download counts, ratings, client numbers,
revenue figures, testimonials or awards anywhere in this project.

---

## Tech stack

| Layer      | Choice                                          |
| ---------- | ----------------------------------------------- |
| Framework  | React 19 + TypeScript                           |
| Bundler    | Vite 8                                          |
| Styling    | Tailwind CSS 4 (CSS-first `@theme` tokens)      |
| Animation  | Framer Motion 13                                |
| Icons      | Lucide React + hand-drawn brand marks           |
| Server     | Nginx (Alpine) in Docker                        |

No component library (no MUI / Ant Design / Bootstrap). The entire visual system
is built from Tailwind utilities and a small set of reusable components.

> **Note on TypeScript:** the project pins `typescript@^5.9.3`. TypeScript 7 (the
> native compiler) is also published, but 5.9 is what the Vite/React toolchain is
> validated against. `npm run typecheck` passes on 5.9.3.

---

## Requirements

- **Node.js** `>= 20.19` (the Docker image uses `node:24-alpine`)
- **npm** 10+
- **Docker** 24+ with Compose v2 — only needed for the container workflow

---

## Local development

```bash
npm install
npm run dev
```

The dev server runs on <http://localhost:5173>.

Other scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run build       # typecheck + production bundle into dist/
npm run preview     # serve the built bundle on http://localhost:4173
```

---

## Production build

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc --noEmit` first, so a type error fails the build rather
than shipping silently.

---

## Docker

### Start

```bash
docker compose up -d --build
```

### Check containers

```bash
docker compose ps
```

The service reports `healthy` once the `/health` endpoint responds.

### Logs

```bash
docker compose logs -f
```

### Stop

```bash
docker compose down
```

### Rebuild after changes

```bash
docker compose down
docker compose up -d --build
```

### Website

<http://localhost:8585>

### How the image is built

```
Stage 1  node:24-alpine   →  npm ci, npm run build, produces /app/dist
Stage 2  nginx:1.29-alpine →  copies only dist/ and nginx.conf, exposes port 80
```

Only the compiled output reaches the final image — no source, no
`node_modules`, no build tooling.

`npm ci` requires `package-lock.json` to be committed. It is.

---

## Domain

The production domain is `https://kesavaraja-portfolio.dftacademy.in/`. It is
set in three files so canonical URLs, Open Graph tags, the sitemap and
robots.txt all point at the live site:

| File                      | What is set                                  |
| ------------------------- | -------------------------------------------- |
| `index.html`              | `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` |
| `public/sitemap.xml`      | `<loc>`                                      |
| `public/robots.txt`       | `Sitemap:` line                              |

If the domain changes, update the same places:

```bash
grep -rl 'kesavaraja-portfolio.dftacademy.in' index.html public \
  | xargs sed -i '' 's|kesavaraja-portfolio\.dftacademy\.in|your-domain.com|g'
```

(On Linux, use `sed -i` without the `''` argument.)

Also update the meta description and title in `index.html` if your positioning
changes.

### Open Graph image

`public/og-image.svg` is the design source and `public/og-image.png` is the
exported 1200 × 630 image used by `og:image` and `twitter:image`.

If the design changes, open `public/og-image.svg`, export at **1200 × 630**
over `public/og-image.png`, and keep the URLs in `index.html` pointed at
`https://kesavaraja-portfolio.dftacademy.in/og-image.png`.

---

## Updating content

All copy lives in `src/data/` — no React component edits required.

| File                       | Contents                                              |
| -------------------------- | ----------------------------------------------------- |
| `src/data/profile.ts`      | Name, role, hero copy, about copy, stats, résumé flag |
| `src/data/socials.ts`      | GitHub, LinkedIn, Google Play URLs                    |
| `src/data/nav.ts`          | Navigation items and observed sections                |
| `src/data/projects.ts`     | Every project showcase entry                          |
| `src/data/experience.ts`   | Timeline entries                                      |
| `src/data/skills.ts`       | Skill groups and the hero technology strip            |
| `src/data/principles.ts`   | The three approach cards                              |

### Adding a project

Append an object to the `projects` array in `src/data/projects.ts`:

```ts
{
  slug: 'my-app',                 // also the screenshot folder name
  number: '05',
  name: 'My App',
  category: 'Flutter Android Application',
  platform: 'Android',
  tagline: 'One line that sells it.',
  description: 'A short paragraph.',
  highlights: ['What the work involved'],
  features: ['Feature chips'],
  technologies: ['Flutter', 'Dart'],
  playStoreUrl: 'https://play.google.com/store/apps/details?id=...',
  preview: 'manuscript',          // 'manuscript' | 'chess' | 'feed' | 'gallery'
  accent: { from: '#42A5F5', to: '#1E6FBF', glow: 'rgba(66,165,245,0.38)' },
  cover: '/projects/my-app/cover.webp',
  screenshots: ['/projects/my-app/screen-1.webp'],
}
```

The layout alternates automatically from the array index.

---

## Replacing project screenshots

Each project has a folder under `public/projects/`. The single file that matters
is `cover.webp` — it is what appears inside the phone mockup, in both the hero
and the project card.

```
public/projects/thiruvasagam/cover.webp       600 × 1300   real screenshot
public/projects/chess-champion/cover.webp     600 × 1300   extracted from the Play Store poster
public/projects/bindaz-boy/cover.webp         600 × 1300   real screenshot
public/projects/flutter-gallery/cover.webp    —           not supplied (cover: null)
```

Each folder has its own README with the specifics of how that image was
produced and what to watch out for.

### What the images need to be

- **Portrait, close to 9:19.5.** `600 × 1300` is what the three current images
  use; anything from 560 px wide upwards is sharp on a 2× display.
- `.webp` preferred. If you use `.png`/`.jpg`, update the `cover` path in
  `src/data/projects.ts` to match.
- Avoid images much wider than 9:19.5. The mockup centre-crops to fill its
  frame, so a wider image loses its left and right edges — which on an app
  screenshot means clipping the UI.
- Cropping off the device's own status bar and system navigation bar looks
  cleaner, though it is not required.

### How the fallback works

`<ProjectScreen>` renders an abstract, CSS-drawn app screen underneath and only
fades the real image in **after** the browser has decoded it. If a file is
missing, the request 404s, `onError` fires, and the image is unmounted — so the
visitor sees the abstract preview instead of a broken-image icon. There is no
flash of a broken image at any point.

Setting `cover: null` in `src/data/projects.ts` skips the request entirely and
renders the abstract preview on its own. `flutter-gallery` is set up this way,
which is why there is no 404 for it in the browser console.

The `screenshots` array on each project is reserved for a future gallery and is
currently empty. Nothing consumes it — only list files that actually exist.

Google Play screenshots are **not** hot-linked.

---

## Adding the résumé

1. Place the PDF at:

   ```
   public/resume/Kesavaraja-Murugesan-Resume.pdf
   ```

2. Open `src/data/profile.ts` and flip the flag:

   ```ts
   resume: {
     enabled: true,   // ← was false
     href: '/resume/Kesavaraja-Murugesan-Resume.pdf',
     label: 'Download CV',
   },
   ```

**The button is hidden by default.** While `enabled` is `false` the element is
not rendered at all — it is not merely hidden with CSS — so the site never
presents a main call to action that leads to a 404.

---

## Project structure

```
portfolio/
├── public/
│   ├── projects/
│   │   ├── thiruvasagam/
│   │   ├── chess-champion/
│   │   ├── bindaz-boy/
│   │   └── flutter-gallery/
│   ├── resume/
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   └── sitemap.xml
│
├── src/
│   ├── components/
│   │   ├── layout/        Navbar, MobileMenu, Footer
│   │   ├── sections/      Hero, About, Experience, Projects,
│   │   │                  PublishedAppsCta, Skills, Principles, Contact
│   │   └── ui/            SectionHeading, StatCard, TechnologyBadge, Tooltip,
│   │                      ExternalLink, Reveal, DeviceMockup, AppPreview,
│   │                      ImageWithFallback, ProjectScreen, ProjectShowcase,
│   │                      SkillGroupCard, ExperienceTimeline, ExperienceItem,
│   │                      BackgroundEffects, ScrollToTop, ToastViewport,
│   │                      ToastProvider, BrandIcons
│   │
│   ├── data/              profile, socials, nav, projects, experience,
│   │                      skills, principles
│   ├── hooks/             useActiveSection, useScrolled, useMediaQuery,
│   │                      useCopyToClipboard, useLockBodyScroll,
│   │                      usePointerSpotlight, useReducedMotionSafe,
│   │                      useToast, useToastNotify
│   ├── lib/               utils, motion
│   ├── styles/            index.css  (design tokens + base + components)
│   ├── App.tsx
│   └── main.tsx
│
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── .dockerignore
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

Data is kept entirely separate from presentation components — `App.tsx` is
composition only.

---

## Hosting behind a Cloudflare Tunnel

The container speaks plain HTTP and is designed to sit behind a
TLS-terminating proxy. Point the tunnel at:

```
http://localhost:8585
```

Notes:

- **HTTPS is not enforced inside the container.** TLS is Cloudflare's job.
- No hostname is hardcoded anywhere in the frontend — every link is relative or
  an absolute external URL, so the site works on any domain.
- The CSP includes `upgrade-insecure-requests`, which is safe in this setup.

---

## Security

- No secrets, no API keys, no `.env` files in the repository.
- No backend services — the contact section is a `mailto:` link and a clipboard
  copy. Nothing is transmitted anywhere.
- Every external link goes through the `<ExternalLink>` component, which always
  pairs `target="_blank"` with `rel="noopener noreferrer"`.
- Nginx sets: `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and a
  restrictive `Content-Security-Policy`.
- `server_tokens off` hides the Nginx version.
- The Compose service runs with `no-new-privileges`.
- The final image contains only the compiled `dist/` output.

### About the CSP and inline JSON-LD

`script-src` is `'self'` — no `'unsafe-inline'`. The `Person` structured data in
`index.html` is a `<script type="application/ld+json">` **data block**, not
executable script, so it is not governed by `script-src` and does not need a
nonce or hash.

`style-src` does allow `'unsafe-inline'`, because React sets `style` attributes
at runtime for the gradient washes and device mockup geometry. This is a
deliberate, scoped trade-off.

---

## Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`, `ol`/`ul`.
- One `h1`, then a strict `h2` → `h3` → `h4` hierarchy.
- A keyboard-only "Skip to content" link is the first focusable element.
- Visible `:focus-visible` outlines everywhere; no outline is removed without a
  replacement.
- The mobile menu is a `role="dialog"` with `aria-modal`, closes on `Escape`,
  moves focus into the panel, and contains Tab focus while open.
- Body scroll is locked while the menu is open.
- Icon-only controls carry `aria-label`s and visible tooltips.
- All decorative layers are `aria-hidden` and `pointer-events-none`.
- Every animation respects `prefers-reduced-motion` — Framer Motion animations
  are skipped entirely and CSS animations are disabled.
- Minimum 44 px touch targets on interactive controls.
- Body text contrast targets WCAG AA against the dark surfaces.

---

## Performance

- Two font families with `display=swap` and `preconnect`; no icon font.
- No animation library other than Framer Motion.
- The ambient background is pure CSS — no particle library, no video.
- Screenshots use `loading="lazy"` and `decoding="async"`, and every device
  mockup reserves a fixed 9:19.5 aspect ratio to avoid layout shift.
- Scroll reveals fire once, and the pointer-reactive card lighting attaches its
  listener only while the card is in the viewport — and only on
  `(hover: hover) and (pointer: fine)` devices.
- Gzip is enabled in Nginx with hashed assets cached immutably.

---

## Troubleshooting

**`npm ci` fails inside Docker**
`package-lock.json` must be committed and in sync with `package.json`. Run
`npm install` locally and commit the lockfile.

**Port 8585 is already in use**
Change the host side of the mapping in `docker-compose.yml`:
`- "9090:80"` — the container port stays `80`.

**Container shows `unhealthy`**
Check `docker compose logs`. Verify the health endpoint directly:

```bash
docker compose exec portfolio wget -qO- http://127.0.0.1/health
```

**Images 404 in the console**
Expected until you add real screenshots — the abstract preview renders instead.
See [Replacing project screenshots](#replacing-project-screenshots).

**Fonts are blocked**
The CSP allows `fonts.googleapis.com` (styles) and `fonts.gstatic.com` (files).
If you self-host fonts, add their origin to `font-src` and `style-src` in
`nginx.conf`, or drop those origins if you no longer use Google Fonts.

---

© Kesavaraja Murugesan. Designed & built with attention to detail.
