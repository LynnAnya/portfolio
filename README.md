# Lynn's portfolio

A one-page portfolio built with [Astro](https://astro.build), ported from the approved draft in `reference/`.

## Run

Needs Node 26 (`nvm use` reads `.nvmrc`; Node ≥ 22.23.4 also works).

```sh
npm install
npm run dev       # http://localhost:4321
```

## Build

```sh
npm run format    # Prettier
npm run build     # astro check (types) + static build into dist/
npm run preview   # serve dist/ locally
```

Run `format` and `build` before every commit. Both should finish with no errors.

## Deploy (Cloudflare Workers static assets)

`wrangler.jsonc` serves `dist/` and uses `404.html` for unknown pages.

1. In Cloudflare, go to **Workers & Pages → Create → Import a repository** and pick this repo.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. Set the variable `NODE_VERSION=26` if the default Node is older.

Pushes to `main` deploy to production. Other branches get preview URLs.

## Before launch: fill in the placeholders

All of them are in `src/data/site.ts`, unless noted:

| Placeholder        | Where                                                                                  |
| ------------------ | -------------------------------------------------------------------------------------- |
| Domain             | `url`, and the `Sitemap:` line in `public/robots.txt`                                  |
| Formspree form ID  | `formspreeId`                                                                          |
| Turnstile site key | `turnstileSiteKey` (currently Cloudflare's test key). The secret key goes in Formspree |

Turnstile setup: create a widget in Cloudflare for your domain and `localhost`, then paste its **secret** key into Formspree's CAPTCHA settings. The site key is public. The secret key never goes in this repo.

## Add a project

1. Add an object to `src/data/projects.ts` with `year`, `title`, `badge`, `desc`, `tags`, `github` and `preview`. `live` and `liveNote` are optional.
   - With a screenshot: save it as a 16:11 `.webp` (e.g. 1440×990) in `src/assets/projects/`, import it at the top of the file and use `preview: { screenshot, alt }`. Phone thumbnails crop it to 16:9 from the top. Never show real customer data.
   - Without one yet: `preview: { colour, layout }` draws a generated mockup instead.
2. Run `npm run build`. A missing or misspelt field fails the type check.

Nothing else needs to change.

## Update the CV

Replace `public/cv/Lynn-Anyarin-CV.pdf` with the new PDF, keeping the same file name, then push.

## Where things live

- `src/data/`: all content (site details and links, projects, experience, approach cards)
- `src/styles/global.css`: colour, spacing and type tokens, plus shared `.wrap`, `.btn` and `.talk` styles
- `src/components/`: one component per section, plus small shared pieces (`Bubble`, `Mascot`, `Tag`, `Icon`, `SectionHeader`)
- `src/scripts/motion.ts`: `prefersReducedMotion()` and `onVisible()`, used by every animated script
- `reference/`: the approved draft. Read-only.
