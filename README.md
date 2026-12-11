# toki’s portfolio

A VitePress site with two pages: [About Me](docs/index.md) and [My Works](docs/works.md).

## Quick start

```sh
corepack yarn install --immutable
corepack yarn dev
```

Use Node.js 24 with Corepack. Open the local URL printed by VitePress (usually `http://localhost:5173/`). Edit either page to see your changes.

Stop the dev server with Ctrl+C. Run `corepack yarn build` to write the static site to `docs/.vitepress/dist/`.

## Deployment

When a pull request merges into `main`, NeoShowcase deploys the site to <https://toki317.dev/>.
