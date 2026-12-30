# [maxaltena.com](https://maxaltena.com)

One page: who I am, where I am, and where else to find me.

```
DESIGN.md       how it looks and behaves. Read it before touching the UI
TECH.md         what it is built with
src/pages/      the page
src/layouts/    the document shell
src/components/ the React islands
src/assets/     the social card without the portrait
src/styles/     the design tokens, as Tailwind theme variables
public/         favicons
```

## Working here

```sh
bun install
wt dev             # https://maxaltena.localhost, or https://<branch>.maxaltena.localhost in a worktree
bun run dev        # https://maxaltena.localhost, without the wt tool
bun run dev:port   # plain astro dev on http://localhost:4321
bun run check      # lint, format, typecheck, unit tests
bun run build      # check, then a static build into dist/
```

`wt dev` reads `wt.config.yml` at the root. The file is not in git. A new checkout needs this file:

```yaml
portlessName: maxaltena
dev:
  cmd: [bun, run, dev]
  env:
    ASTRO_DEV_BACKGROUND: "1"
```

`ASTRO_DEV_BACKGROUND` keeps the dev server in the foreground when an agent starts it. See `TECH.md`.

Vercel deploys `main`.
