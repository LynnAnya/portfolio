# Lynn's portfolio: CLAUDE.md

## Goal
Port the approved draft in `reference/index.html` (with `reference/assets/` and `reference/icons/`) into Astro so the live site **looks, feels and behaves exactly like the draft**, then ship it.
- The draft is the spec. Match its layout, spacing, colours, wording and motion at every width.
- **Never redesign, restyle, reword or "improve" anything without asking Lynn first.** If something looks off, ask. Don't fix it silently.
- The current wording is final. Fix typos only after asking.

## Stack (versions checked 10 Dec 2026)
- **Node 26 LTS.** Astro 7.4 needs Node ≥ 22.23.4. Pin it in `.nvmrc` (`26`) and `package.json` `"engines": { "node": ">=22.23.4" }`.
- **Astro 7** (`astro@^7.4`), static output (the default, so no adapter is needed).
- **TypeScript 6**, pinned `typescript@^6.0.3`, in `strict` mode (`extends "astro/tsconfigs/strict"`).
  - Do **not** use TS 7 yet: `@astrojs/check@0.9` only supports TS 5–6.
- `@astrojs/sitemap@^3.7` and `@astrojs/check@^0.9`.
- `prettier@^3` with `prettier-plugin-astro`.
- Inter, self-hosted via `@fontsource-variable/inter`. This is faster than Google Fonts and needs no third-party request.
- Plain CSS: tokens in `src/styles/global.css` and scoped `<style>` in each component. No UI framework. Small `<script>` tags only where the draft has JS.
- Scripts:
  - `dev` → `astro dev`
  - `build` → `astro check && astro build`
  - `preview` → `astro preview`
  - `format` → `prettier -w .`

## Folder structure
```
reference/                 approved draft (read-only, never edit)
public/                    favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png,
                           icon-192.png, icon-512.png, icon-maskable-512.png, site.webmanifest,
                           og-image.png, robots.txt, _headers, cv/<CV_FILENAME>.pdf
src/assets/mascot/         lyn-wave/point/laptop/sit/peek.webp (rendered with astro:assets <Image>)
src/data/site.ts           name, email, LinkedIn, GitHub, CV path, Formspree ID, site URL (single source)
src/data/projects.ts       typed Project[]
src/data/experience.ts     typed Job[]
src/data/approach.ts       the 4 Approach cards
src/styles/global.css      tokens, reset, shared utilities (.wrap, .btn, .talk)
src/scripts/motion.ts      prefersReducedMotion(), onVisible() (IntersectionObserver helper)
src/layouts/Base.astro     <head> + SEO meta, Background, Nav, <slot/>, Footer
src/components/            Nav, Footer, Background, Hero, Projects, ProjectRow, Approach, Experience,
                           Contact, SectionHeader, Bubble, Mascot, Tag, Icon, Peeker
src/pages/index.astro, src/pages/404.astro
```

## Code quality (right-sized for a portfolio)
- **Data-driven, not copy-paste.**
  - Projects, experience, approach cards, nav links and footer links are typed arrays in `src/data/`, rendered with `.map()`. No repeated markup.
  - Export the types (`Project`, `Job`) and use `satisfies` so typos fail the build.
- **One source of truth.**
  - Contact details and links live only in `site.ts`.
  - Colours, spacing and type live only as CSS variables in `global.css`. No hard-coded hex or px values in components unless they're copied from the draft.
- **Small reusable pieces with typed `Props`:**
  - `SectionHeader` (h2 + intro + optional mascot)
  - `Bubble` (oval speech bubble + tail, `side="l"|"r"`)
  - `Mascot` (pose name → `<Image>` + alt)
  - `Tag`, `Icon` (one place for the Heroicons and brand SVG paths)
- **One motion utility.** Every animated script imports `prefersReducedMotion()` and `onVisible()` from `src/scripts/motion.ts`. Don't re-check the media query in each file.
- Clear names (`ProjectRow`, not `Item2`), no dead code, no commented-out blocks, no unused CSS. Keep components under about 150 lines, and split any that grow past that.
- Before every commit: `npm run format` and `npm run build`, both clean.
- **Don't over-engineer.** That means:
  - no state libraries, React/Vue, Tailwind rewrite, CMS or content collections
  - no unit/E2E test suites, Storybook or monorepo
  - no SSR or adapter
  - `astro check` plus a clean build and the visual check below are the tests

### How to add a project
1. Add an object to `src/data/projects.ts`: year, title, badge, desc, tags, github, and optionally live/liveNote.
2. Run `npm run build`. Type errors will tell you if a field is missing.
3. Nothing else needs to change. Once there are more than 4 projects, see "Future plan".

## Design tokens (copy exactly from the draft)
- Colours use `light-dark()` with `color-scheme: light dark`:
  - `--bg #d5e4ee/#121e29` · `--bg2 #c9dbe7/#172634` · `--ink #1d2b3a/#e4edf3` · `--soft #4c5d6e/#a9bccb`
  - `--panel #f6f3ec/#1b2b3a` · `--line #9fb6c6/#33485a` · `--teal #4f9a99/#6fb8b5` · `--rose #c9707d/#e597a2`
  - `--navy #2a3d66/#a9c2ee` · `--onnavy #f6f3ec/#121e29`
- Panels are translucent: `color-mix(in srgb, var(--panel) 88%, transparent)` with soft borders. No hard white cards.
- Spacing is on an 8px grid: `--s1 8px · --s2 16px · --s3 24px · --s4 32px · --gap-intro 16px · --gap-content clamp(40px,7vh,64px)`. Every gap must be a token or a value already in the draft.
- Type:
  - body `17px/1.6 Inter`
  - h2 `clamp(30px,min(4.4vw,7.2vh),52px)`
  - hero h1 `clamp(26px,min(3.4vw,6.2vh),46px)`
  - hero sub `clamp(15px,min(1.3vw,2.5vh),18px)`
- Buttons: min height 40px, padding 0 16px, radius 8px, `500 15px`. Solid is navy; ghost is a navy outline.
- Layout:
  - `.wrap` max-width 1420px, padding `max(4.5vw,16px)`.
  - Nav wrap and Projects wrap are 1640px; nav padding `max(3.2vw,16px)`.
- Sections:
  - `min-height:100svh` from 601px up.
  - Projects, Approach and Experience use `min-height:0`, padding-block `clamp(56px,9vh,100px)`, and Projects top padding `clamp(84px,12vh,116px)`.
  - Approach is `min-height:calc(100svh - 128px)`.
  - Approach and Experience have `scroll-margin-top:28px`.
- Breakpoints:
  - 900px: experience curve hidden.
  - 600px: phone layout, hero bubble radius 28px, About link hidden.
  - 480px: Approach link hidden.
- Nav is frosted on scroll, with no border lines. Logo: "Lynn", `rotate(-6deg) skewX(-10deg)`, with an SVG swash tail and a rose dot.

## Mascot (clay girl). Real pixels only
- Use the `lyn-*.webp` files exactly as provided. **Never redraw, trace or vectorise her as SVG**, never add a white background, border or card behind her, and never crop her head. The two `*-anim.webp` files are unused extras, so don't ship them.
- Poses and bubbles:
  - **Hero:** `wave` on the right, with sway and a ground shadow. Load it eagerly with `fetchpriority="high"`.
  - **Projects:** `point`, next to the title, bubble "Look at these!" with the tail on the left.
  - **Experience:** `laptop`, bubble "Curious what comes next!"
  - **Contact:** `sit`, bubble "I saved you a seat!"
- Peeker (`peek`):
  - Slides in from the left. At most 4 times per visit, at least 18s apart, with a 35% chance of skipping.
  - First check after 7s. Hides after 4.2s, or when clicked.
  - Hidden on phones and when reduced motion is on.
  - Lines:
    - About: "Psst, scroll down!"
    - Projects: "Hover a project!" with a fine pointer, otherwise "Peek at my projects!"
    - Approach: "This is my favourite part!"
    - Experience: "Still reading? Nice."
    - Contact: "Your turn to talk!"

## Motion (only these, nothing new)
- Hero h1 word pop: `.5s cubic-bezier(.2,.8,.2,1.2)`, staggered.
- Sway `5–5.5s` and ground shadow `5.5s`.
- Scroll hint `1.8s`, in the hero only.
- Background: 18 teal shapes. Odd ones drift (16–30s, alternate), waves flow (dashoffset 7s linear), and the rest are static.
- Approach cards:
  - Zigzag layout, slight rotate, bob `6s`.
  - Staggered rise `.7s` on visible.
  - Hover lifts and straightens the card (use individual `translate`/`rotate` properties).
- Experience curve draws on scroll and redraws with ResizeObserver.
- Project rows:
  - The hover preview follows the cursor on a fine pointer.
  - On phones, thumbnails show inline. The draft uses generated mockups; real screenshots can replace them later in `src/assets/projects/`.
- Buttons lift 2px on hover.
- **`prefers-reduced-motion: reduce`** turns off every animation and transition, skips the word pop and the peeker, and shows the final state. Test it.

## Content rules
- Dates are years only. Keep the honest labels: Live, Prototype, Learning project, Uni pair project, and the Study tag.
- Keep "Live site (staff login only)" and the note under the project list.
- Don't add Route 53 to the AWS project unless Lynn confirms it.
- Email: lynn.anyarin@gmail.com.

## Future plan (don't build until Lynn asks)
Once there are more than 4 projects:
- Keep the best 4 as full rows.
- Add a "See all projects" button that smoothly expands a compact "More projects" list (one slim line each: year, name, tags, link).
- No inner scroll box.
- Add filter chips (All / AI / Web / Data) past about 10 projects.

## Ship checklist
- **SEO:**
  - `<title>`: "Lynn | AI product developer" and a meta description of about 150 characters. Ask Lynn to approve both.
  - `lang="en-AU"`, a canonical URL, and `site` set in `astro.config.mjs`.
- **Icons:** already made in `reference/icons/`. Link `favicon.ico` (`sizes="any"`), the 16/32 PNGs and `apple-touch-icon.png`.
  - `site.webmanifest`: name, short_name "Lynn", icons 192/512, maskable 512, `theme_color` and `background_color` `#d5e4ee`, `display: "browser"`.
  - There's no SVG favicon on purpose (real pixels only).
- **Social:** Open Graph and Twitter `summary_large_image`, with an **absolute** `og:image` (`/og-image.png`, 1200×630) and `og:image:alt`.
- `robots.txt` with a `Sitemap:` line, plus `@astrojs/sitemap`.
- `404.astro` in the same style, with a mascot and a "Back home" button.
- CV button opens `/cv/<CV_FILENAME>.pdf` in a new tab.
- All external links use `target="_blank" rel="noopener noreferrer"`.
- **Contact form:**
  - Formspree `https://formspree.io/f/<FORMSPREE_ID>`, protected with Cloudflare Turnstile:
    - Create a widget in Cloudflare with your domain and `localhost`.
    - Paste the **secret** key in Formspree's CAPTCHA settings.
    - Add `<div class="cf-turnstile" data-sitekey="<TURNSTILE_SITE_KEY>">` plus the script `https://challenges.cloudflare.com/turnstile/v0/api.js`.
  - Submit with `fetch(action, { method:"POST", body:new FormData(form), headers:{ Accept:"application/json" } })`. The token is included automatically.
  - Disable the button while sending. Show inline success and error messages in the draft style, and reset Turnstile after an error.
  - Visible labels. No `alert()`.
- **Accessibility:**
  - Alt text on every image (decorative images use `alt=""`).
  - Visible `:focus-visible` rings and a skip link.
  - WCAG AA contrast in both themes.
  - Icon-only buttons have `aria-label`s, and the peeker button is labelled.
- **Performance:**
  - Images use `astro:assets` `<Image>` (sets width/height, prevents layout shift) and lazy-load below the hero.
  - Add no extra JS libraries.
  - Lighthouse 90+ in all four categories on mobile and desktop.
- **Headers** in `public/_headers`:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - Long cache for `/_astro/*`.
- Optional: Cloudflare Web Analytics (cookie-free), switched on in the dashboard.
- Repo hygiene: `.gitignore` (node_modules, dist, .astro, .wrangler, .env) and a short `README.md` (run, build, deploy, add a project). No secrets in the repo; the Turnstile **site** key is public, the secret key stays in Formspree.

## Deploy (Cloudflare Workers static assets, Cloudflare's current recommendation)
- `wrangler.jsonc`: `{ "name": "lynn-portfolio", "compatibility_date": "<today>", "assets": { "directory": "./dist", "not_found_handling": "404-page" } }`
- Connect the GitHub repo in Workers Builds:
  - Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
  - Deploys on push to `main`, with preview URLs for other branches. Set `NODE_VERSION=26` if the default is older.
- Alternative: Cloudflare Pages (build `npm run build`, output `dist`) works the same for a static site.
- Custom domain `<DOMAIN>`: add it in Cloudflare, then update `site` and `robots.txt`.

## Verify before saying done
1. `npm run build` (runs `astro check`) is clean, and there are no console errors.
2. Open `reference/index.html` and `npm run preview` side by side at **375, 768, 1280, 1920** and 1288×672 (Lynn's laptop). Spacing, line breaks, bubble fit and mascot positions must match.
3. Check light and dark mode, reduced motion, keyboard-only navigation, a real form submission, and every link (GitHub, live site, CV, LinkedIn, email). Paste the live URL into the LinkedIn Post Inspector to check the share card.
4. Report anything that doesn't match instead of guessing.

## Placeholders Lynn fills in
`<DOMAIN>` · `<FORMSPREE_ID>` · `<TURNSTILE_SITE_KEY>` · `<LINKEDIN_URL>` (the footer currently points to linkedin.com) · `<CV_FILENAME>`
