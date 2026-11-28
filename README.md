# owlswift-ui

The Owlswift design system as a [shadcn/ui](https://ui.shadcn.com) registry. One install sets up a project with the Owlswift look (crisp slabs, inked edges, hard offset shadows, flat colour blocks), its fonts, and a Claude Code skill that tells agents how to build in it.

| Sticker (light) | Poster (dark) | Studio (dark) |
|---|---|---|
| ![Sticker](docs/sticker.jpg) | ![Poster](docs/poster.jpg) | ![Studio](docs/studio.jpg) |

## Install

New project:

```bash
npx shadcn@latest init -b base Pukujan/owlswift-ui/owlswift
```

Existing shadcn project:

```bash
npx shadcn@latest add Pukujan/owlswift-ui/owlswift
```

Single pieces:

```bash
npx shadcn@latest add Pukujan/owlswift-ui/button Pukujan/owlswift-ui/card
```

## What's in it

| Item | Type | What it does |
|---|---|---|
| `owlswift` | base | Theme tokens (Sticker as light, Poster as `.dark`, Studio as `data-theme="studio"`), slab utilities, colour blocks, heading style, Inter + Space Mono, all components and the agent skill |
| `button`, `card`, `badge`, `input`, `textarea`, `tabs`, `dialog`, `select`, `progress`, `checkbox` | ui | Base UI components restyled as slabs |
| `font-space-mono` | font | Space Mono as `--font-mono` (labels, badges, Poster buttons) |
| `owlswift-rules` | file | `.claude/skills/owlswift-ui/SKILL.md`: the look, tokens and no-bloat rules for coding agents |
| `theme-studio` | theme | Makes Studio the dark theme instead of Poster |

## Tokens and utilities

- shadcn's standard colour tokens (`bg-background`, `bg-card`, `bg-primary`, `text-muted-foreground` ...) carry the Owlswift palettes.
- `edge`, `edge-t`, `edge-b`: the theme's edge width (1.5px in Sticker and Poster, 1px in Studio). Pair with `border-ink` or `border-input`.
- `shadow-slab-sm`, `shadow-slab-md`, `shadow-slab-lg`: hard offset shadows (soft ones in Studio).
- `tone-1` ... `tone-6`: flat colour-block cards; text and accent inside re-point to the block's ink.
- `display-heading`, and `h1`-`h3` by default: the theme's display face, tracking and case.
- `bg-success` / `text-success-foreground` for right and done states.
- `text-accent-2`, `bg-scrim`, `font-button`.

Components from the stock shadcn registry still pick up the colours. To make one a slab, edit its file in `components/ui/`: swap `border` for `edge` plus `border-ink` (or `border-input` for fields), and give floating surfaces `shadow-slab-md`.

## Working on the registry

The theme values live in `scripts/build-registry.mjs` and mirror `study-os/app/src/modules/theme/themes.ts`. Change them there, then:

```bash
node scripts/build-registry.mjs
```

To test locally before pushing, build with file addresses and install from `public/r`:

```bash
node scripts/build-registry.mjs --base "$PWD/public/r"
npx shadcn@latest build -o public/r
npx shadcn@latest init -t next -b base -n try-it "$PWD/public/r/owlswift.json"
node scripts/build-registry.mjs
```

The last line puts the GitHub addresses back.

`demo/` is a Next.js app created from the registry this way. It shows one study screen in all three themes:

```bash
cd demo && pnpm install && pnpm dev
```
