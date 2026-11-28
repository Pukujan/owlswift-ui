---
name: owlswift-ui
description: Build screens in the Owlswift look with the owlswift shadcn registry - crisp slabs with inked edges and hard offset shadows, flat colour blocks, display headings, theme tokens only. Use for any UI work in a project set up from the owlswift registry.
---

# Owlswift UI

This project was set up from the `owlswift` shadcn registry. Build with its components and tokens; the look comes from them, so don't restyle it away.

## Components

- Use the installed components in `components/ui/` (button, card, badge, input, textarea, tabs, dialog, select, progress, checkbox) before writing your own.
- Add more with `npx shadcn@latest add <name>`. Components from the stock shadcn registry pick up the theme tokens but not the slab edges. Make them slabs by editing the new file in `components/ui/`, not by passing classes at the call site: replace its `border` with `edge` and its border colour with `border-ink` (surfaces) or `border-input` (fields), add `shadow-slab-md` to floating surfaces (popovers, menus, sheets), and swap `rounded-full` / `rounded-4xl` and soft `shadow-*` for the slab ones. Don't pass `edge` next to a `border` class; they fight.
- Read `npx shadcn@latest docs <component>` for structure before composing.

## Tokens (never literal colours)

- Surfaces: `bg-background` (page), `bg-card`, `bg-popover`, `bg-muted`. Text: `text-foreground`, `text-muted-foreground`.
- Accent: `bg-primary text-primary-foreground`; second accent `text-accent-2` (sub-heads, highlighted words).
- Outcomes: `bg-success text-success-foreground` (right, done), `bg-destructive text-destructive-foreground` (wrong, failed).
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

## States

Every state stays a readable slab. Never fade a control or its text with `opacity-*`.

- Disabled: the `Button` already turns into a flat muted slab (`bg-muted text-muted-foreground`, no shadow). Use the `disabled` prop; don't restyle it.
- Pressable slabs (options, tiles, rows) use the button feel: `edge border-ink bg-card shadow-slab-sm`, lift on hover, press into the shadow on `active` (`active:translate-x-0.5 active:translate-y-0.5 active:shadow-none`).
- Selected: fill it, `bg-primary text-primary-foreground`, and keep the shadow.
- After an answer is checked: the right one turns `bg-success text-success-foreground`, a wrong pick `bg-destructive text-destructive-foreground`, and the rest stay at full ink with `shadow-none`. Mark right and wrong with an icon (`CheckIcon`, `XIcon`) as well as colour.
- Feedback is a slab, not loose text: a card in the outcome colour with an icon and a short phrase, sitting above the primary action.
- The primary action follows the outcome and, once the outcome is known, is never disabled: after a right answer it moves forward (Continue, Next) and stays live even in a demo with nowhere to go; retry is offered only after a wrong one.
- Done items (ticked habits, finished steps) keep readable text: `text-muted-foreground` with `line-through` at most, never fainter.
- Every mark carries its meaning once, not on every row: a row of day tiles shows the day letters; a number repeated per row (streaks, counts) is just its icon and the number, explained once by a header badge or an (i).

## No bloat

- About 15 words of interface text on a screen at rest. Clear space beats words.
- No eyebrows above titles, no helper sentences, no labels above fields when the placeholder or icon says it, no meta lines ("a · b · c"), no tooltips, no status prose.
- Explanations go behind an (i) button that opens in place, and only hold what the screen doesn't already say.
- One primary action per view, always in the same place. If something looks tappable, it does something. Every control lives in exactly one place.

## Layout

- Phone first: works at 375px with 16px side gutters and no sideways scroll, then 768px and desktop.
- The main action sits under the thumb on phones. Panels and menus open next to their trigger.
- Sticky bars are opaque.
- Main text never truncates. A badge holds an icon and a number or one short word; anything longer goes on its own line or behind an (i).
- Respect reduced motion; motion is short and eased.
