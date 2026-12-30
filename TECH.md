# Tech stack

What this site is built with. How it should look and behave is in `DESIGN.md`.

TypeScript in strict mode, bun as the package manager and the runtime, a static build that Vercel deploys from `main`.

## The stack

| #   | Library          | Role                                   |
| --- | ---------------- | -------------------------------------- |
| 1   | Astro            | The site: routing, layout, static HTML |
| 2   | React            | Islands, for the parts that need state |
| 3   | Tailwind CSS     | Styling and the design-token layer     |
| 4   | Vercel Analytics | Page views                             |

### 1. Astro

Static output. Every page is HTML at build time, and a page ships no JavaScript unless a component on it asks for some.

`.astro` files own the document and the layout. Markup without state, which is nearly all of it, lives here rather than in React.

### 2. React

Version 19, function components only, loaded as Astro islands with `client:load`. A component becomes a React island when it needs the browser. If it only renders props, it is an `.astro` component.

There is no state library and no data-fetching library. The page has two islands and each holds one piece of state: the clock, and the email row at the top of the list.

The email address is not in the HTML. `Email.tsx` takes the user and the domain as separate props and joins them into text and a `mailto:` only after hydration. A scraper reading the served page finds an empty row. Keep it that way, which means the address does not go in a meta tag, a `rel="me"` link or the description either.

### 3. Tailwind CSS

Version 4, through the Vite plugin and configured in CSS. The tokens from `DESIGN.md` are defined once in `src/styles/global.css` as theme variables and components use only those. No raw hex values, no arbitrary colour values in class names, and none of Tailwind's stock palette.

Dark mode follows `prefers-color-scheme`. There is no toggle.

### 4. Vercel Analytics

The `@vercel/analytics/astro` component in the document head. It sends nothing in development.

## The portrait

The portrait on the page and on the social card is the GitHub avatar. The build gets it, so a visitor sends no request to GitHub and a new avatar shows after the next deploy. If GitHub does not give the avatar, the build stops and the live site does not change.

`src/pages/og.png.ts` puts the avatar on `src/assets/og.png`. The text is already in that image, because the build server does not have the system font.

## Left out on purpose

A component library. `DESIGN.md` is specific enough that adopting someone else's defaults means fighting them.

Webfonts. The system font stack is a design requirement.

A CMS, a database, API routes. The content is a name, a sentence and four links, and it lives in the page.

Environment variables. Nothing here is secret and nothing varies by environment.

## Dev server

`wt dev` starts the dev server for the current checkout. Each worktree gets its own URL, `https://<branch>.maxaltena.localhost`, so more than one branch can run at the same time. The main checkout uses https://maxaltena.localhost.

`bun run dev` runs `astro dev` through [portless](https://portless.sh), so the site is at https://maxaltena.localhost instead of on a port that shifts whenever something else is listening on 4321.

One thing to know. Astro 7 daemonises its dev server when it detects an AI agent started it, and portless then sees the command exit and drops the route. `ASTRO_DEV_BACKGROUND=1` keeps it in the foreground. `wt.config.yml` sets it, so `wt dev` works for an agent. An agent that uses `bun run dev` must set it. `bunx astro dev stop` kills a stray daemon. `bun run dev:port` is plain `astro dev` for when the proxy is in the way.

## Conventions

`bunfig.toml` makes `bun run` use bun in place of Node for each script, also for `astro`, oxlint and oxfmt. The `dev` script calls `bunx --bun` because `wt dev` starts the command without `bun run`. Do not change it to `bun --bun`: portless then does not give Astro its port, and the site returns a 502.

TypeScript stays on version 6 until `astro check` supports version 7.

Strict TypeScript via Astro's `strictest` preset.

`bun test` runs the unit tests.

oxlint and oxfmt instead of ESLint and Prettier. Both finish in well under a second, so they gate the build: `bun run build` runs `check` first and a tree that does not lint, format, typecheck or pass its tests cannot deploy.

Commits use Gitmoji plus Conventional Commits, as `<emoji> <type>: <description>`.

## Versions

Pin majors, take minors freely. `package.json` has the numbers.
