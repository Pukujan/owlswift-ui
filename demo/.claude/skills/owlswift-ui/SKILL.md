---
name: owlswift-ui
description: Build screens in the Owlswift look with the owlswift shadcn registry - crisp slabs with inked edges and hard offset shadows, flat colour blocks, display headings, theme tokens only. Use for any UI work in a project set up from the owlswift registry.
---

# Owlswift UI

This project was set up from the `owlswift` shadcn registry. Build with its components and tokens; the look comes from them, so don't restyle it away.

## Components

- Use the installed components in `components/ui/` (button, card, badge, input, textarea, tabs, dialog, select) before writing your own.
- Add more with `npx shadcn@latest add <name>`. Components from the stock shadcn registry pick up the theme tokens but not the slab edges: give their outer surface `edge border-ink shadow-slab-md` (popovers, menus, sheets) or `edge border-input` (fields).
- Read `npx shadcn@latest docs <component>` for structure before composing.

## Tokens (never literal colours)

- Surfaces: `bg-background` (page), `bg-card`, `bg-popover`, `bg-muted`. Text: `text-foreground`, `text-muted-foreground`.
- Accent: `bg-primary text-primary-foreground`; second accent `text-accent-2` (sub-heads, highlighted words).
- Edges: `edge` (width) + `border-ink` (inked edge) or `border-input` (fields).
- Shadows: `shadow-slab-sm` (buttons), `shadow-slab-md` (cards, popovers), `shadow-slab-lg` (dialogs). These are hard offset shadows, not blurs.
- Colour blocks: put `tone-1` ... `tone-6` on a card to fill it with a flat block colour; text and accent inside re-point automatically.
- Headings: `h1`-`h3` and `display-heading` use the display face, tracking and case for the theme.
- Themes: light is Sticker, `.dark` is Poster, `data-theme="studio"` on `<html>` is Studio. Never hard-code a theme's hex values.

## The look

- Crisp slabs: inked edges, hard offset shadows, 6-10px corners. No pills, no fully rounded buttons or badges.
- Flat colour. No decorative gradients, no glass, no glow, no left-border accent cards.
- No emoji anywhere. Icons from `lucide-react` (`strokeWidth` 1.6-1.8), and an icon instead of a word wherever the icon carries the meaning.
- Text on a colour block uses that block's ink.

## No bloat

- About 15 words of interface text on a screen at rest. Clear space beats words.
- No eyebrows above titles, no helper sentences, no labels above fields when the placeholder or icon says it, no meta lines ("a · b · c"), no tooltips, no status prose.
- Explanations go behind an (i) button that opens in place, and only hold what the screen doesn't already say.
- One primary action per view, always in the same place. If something looks tappable, it does something. Every control lives in exactly one place.

## Layout

- Phone first: works at 375px with 16px side gutters and no sideways scroll, then 768px and desktop.
- The main action sits under the thumb on phones. Panels and menus open next to their trigger.
- Sticky bars are opaque.
- Respect reduced motion; motion is short and eased.
