#!/usr/bin/env node
/*
 * Writes registry.json from the Owlswift theme values below. The values mirror
 * study-os/app/src/modules/theme/themes.ts (Sticker = light, Poster = dark, Studio = data-theme="studio").
 *
 *   node scripts/build-registry.mjs                 -> registry.json with GitHub addresses (for publishing)
 *   node scripts/build-registry.mjs --base <url>    -> same, but item addresses point at <url>/<name>.json (local tests)
 */
import { writeFileSync } from "node:fs";

const OWNER = process.env.OWL_REGISTRY_OWNER || "Pukujan";
const REPO = process.env.OWL_REGISTRY_REPO || "owlswift-ui";
const baseIdx = process.argv.indexOf("--base");
const localBase = baseIdx > -1 ? process.argv[baseIdx + 1].replace(/\/$/, "") : null;
const addr = (name) => (localBase ? `${localBase}/${name}.json` : `${OWNER}/${REPO}/${name}`);

const mix = (c, pct) => `color-mix(in oklab, ${c} ${pct}%, transparent)`;

/* ------------------------------------------------------------------ themes */

const sticker = {
  background: "#faf8f3",
  foreground: "#121212",
  card: "#ffffff",
  "card-foreground": "#121212",
  popover: "#ffffff",
  "popover-foreground": "#121212",
  primary: "#2f3cdc",
  "primary-foreground": "#ffffff",
  secondary: "#f1eee5",
  "secondary-foreground": "#121212",
  muted: "#f1eee5",
  "muted-foreground": "#5c5b57",
  accent: "#f1eee5",
  "accent-foreground": "#121212",
  destructive: "#cc2b22",
  "destructive-foreground": "#ffffff",
  success: "#176f3d",
  "success-foreground": "#ffffff",
  border: "#121212",
  input: "#121212",
  ring: "#2f3cdc",
  "chart-1": "#2f3cdc",
  "chart-2": "#8f9cff",
  "chart-3": "#ffc93c",
  "chart-4": "#b28cff",
  "chart-5": "#f26b2e",
  radius: "0.45rem",
  sidebar: "#ffffff",
  "sidebar-foreground": "#121212",
  "sidebar-primary": "#2f3cdc",
  "sidebar-primary-foreground": "#ffffff",
  "sidebar-accent": "#f1eee5",
  "sidebar-accent-foreground": "#121212",
  "sidebar-border": "#121212",
  "sidebar-ring": "#2f3cdc",
  // Owlswift extras
  "accent-2": "#d7322a",
  ink: "#121212",
  edge: "1.5px",
  "slab-sm": "2px 2px 0 #121212",
  "slab-md": "4px 4px 0 #121212",
  "slab-lg": "6px 6px 0 #121212",
  scrim: "rgba(18,18,18,0.42)",
  "owl-button-font": "var(--font-sans)",
  "heading-case": "uppercase",
  "heading-tracking": "-0.045em",
  "heading-leading": "0.9",
};
const stickerTones = [
  ["#2f3cdc", "#ffffff", "#ffd34d"],
  ["#ffc93c", "#121212", "#121212"],
  ["#f39ac3", "#121212", "#121212"],
  ["#8f9cff", "#121212", "#121212"],
  ["#f26b2e", "#121212", "#121212"],
  ["#1a7748", "#ffffff", "#ffffff"],
];

const posterInk = "#f4efe1";
const poster = {
  background: "#0e0e0d",
  foreground: posterInk,
  card: "#1a1a18",
  "card-foreground": posterInk,
  popover: "#1a1a18",
  "popover-foreground": posterInk,
  primary: "#d9f05a",
  "primary-foreground": "#0e0e0d",
  secondary: "#252522",
  "secondary-foreground": posterInk,
  muted: "#252522",
  "muted-foreground": "#a19a87",
  accent: "#252522",
  "accent-foreground": posterInk,
  destructive: "#ff5f6d",
  "destructive-foreground": "#0e0e0d",
  success: "#5fd07a",
  "success-foreground": "#0e0e0d",
  border: mix(posterInk, 70),
  input: mix(posterInk, 70),
  ring: "#d9f05a",
  "chart-1": "#d9f05a",
  "chart-2": "#6a58e6",
  "chart-3": "#ffd23f",
  "chart-4": "#cf55c4",
  "chart-5": "#ea6c30",
  radius: "0.35rem",
  sidebar: "#1a1a18",
  "sidebar-foreground": posterInk,
  "sidebar-primary": "#d9f05a",
  "sidebar-primary-foreground": "#0e0e0d",
  "sidebar-accent": "#252522",
  "sidebar-accent-foreground": posterInk,
  "sidebar-border": mix(posterInk, 70),
  "sidebar-ring": "#d9f05a",
  "accent-2": "#9a8cff",
  ink: mix(posterInk, 70),
  edge: "1.5px",
  "slab-sm": "3px 3px 0 #6a58e6",
  "slab-md": "5px 5px 0 #6a58e6",
  "slab-lg": "8px 8px 0 #cf55c4",
  scrim: "rgba(5,5,4,0.66)",
  "owl-button-font": "var(--font-mono)",
  "heading-case": "none",
  "heading-tracking": "-0.055em",
  "heading-leading": "0.92",
};
const posterTones = [
  ["#d9f05a", "#0e0e0d", "#0e0e0d"],
  ["#5c49d6", "#f4efe1", "#ffd23f"],
  ["#ffd23f", "#0e0e0d", "#0e0e0d"],
  ["#cf55c4", "#0e0e0d", "#0e0e0d"],
  ["#ea6c30", "#0e0e0d", "#0e0e0d"],
  ["#e8dfc6", "#183d1b", "#183d1b"],
];

const studioInk = "#f2efe8";
const studio = {
  "color-scheme": "dark",
  "--background": "#0b0b0a",
  "--foreground": studioInk,
  "--card": "#151513",
  "--card-foreground": studioInk,
  "--popover": "#151513",
  "--popover-foreground": studioInk,
  "--primary": "#c6f432",
  "--primary-foreground": "#0b0b0a",
  "--secondary": "#1c1b18",
  "--secondary-foreground": studioInk,
  "--muted": "#1c1b18",
  "--muted-foreground": "#8f8b82",
  "--accent": "#1c1b18",
  "--accent-foreground": studioInk,
  "--destructive": "#ff5c50",
  "--destructive-foreground": "#0b0b0a",
  "--success": "#7ee08a",
  "--success-foreground": "#0b0b0a",
  "--border": mix(studioInk, 15),
  "--input": mix(studioInk, 15),
  "--ring": "#c6f432",
  "--chart-1": "#c6f432",
  "--chart-2": "#3aa7ff",
  "--chart-3": "#ffc857",
  "--chart-4": "#a78bfa",
  "--chart-5": "#ff8a4c",
  "--radius": "0.6rem",
  "--accent-2": "#3aa7ff",
  "--ink": mix(studioInk, 15),
  "--edge": "1px",
  "--slab-sm": "0 2px 10px rgba(0,0,0,0.35)",
  "--slab-md": "0 12px 40px rgba(0,0,0,0.45)",
  "--slab-lg": "0 24px 80px rgba(0,0,0,0.6), 0 0 60px -20px rgba(198,244,50,0.25)",
  "--scrim": "rgba(5,5,4,0.62)",
  "--owl-button-font": "var(--font-sans)",
  "--heading-case": "none",
  "--heading-tracking": "-0.03em",
  "--heading-leading": "0.95",
};

/* ------------------------------------------------------------------ css */

const toneRules = (prefix, tones) =>
  Object.fromEntries(
    tones.map(([bg, ink, accent], i) => [
      `${prefix}.tone-${i + 1}`,
      {
        "--card": bg,
        "--card-foreground": ink,
        "--foreground": ink,
        "--muted-foreground": ink,
        "--primary": accent,
        "--primary-foreground": bg,
        "background-color": bg,
        color: ink,
      },
    ]),
  );

const css = {
  '@import "tw-animate-css"': {},
  '@import "shadcn/tailwind.css"': {},
  "@utility edge": { "border-width": "var(--edge)" },
  "@utility edge-t": { "border-top-width": "var(--edge)" },
  "@utility edge-b": { "border-bottom-width": "var(--edge)" },
  "@utility display-heading": {
    "font-family": "var(--font-heading)",
    "font-weight": "700",
    "letter-spacing": "var(--heading-tracking)",
    "line-height": "var(--heading-leading)",
    "text-transform": "var(--heading-case)",
  },
  ':root[data-theme="studio"]': studio,
  "@layer base": {
    "*": { "@apply border-border outline-ring/50": {} },
    body: { "@apply bg-background text-foreground font-sans": {} },
    "h1, h2, h3": {
      "font-family": "var(--font-heading)",
      "font-weight": "700",
      "letter-spacing": "var(--heading-tracking)",
      "line-height": "var(--heading-leading)",
      "text-transform": "var(--heading-case)",
    },
    "button:not(:disabled), [role='button']:not(:disabled)": { cursor: "pointer" },
  },
  "@layer components": {
    ...toneRules("", stickerTones),
    ...toneRules(".dark ", posterTones),
    // Studio has no colour blocks: a toned card is a plain card there.
    ...toneRules(':root[data-theme="studio"] ', Array(6).fill(["#151513", studioInk, "#c6f432"]).map(([bg, ink, accent]) => [bg, ink, accent])),
  },
};

/* ------------------------------------------------------------------ items */

const uiDeps = {
  button: { deps: ["@base-ui/react", "class-variance-authority", "cn"] },
  card: { deps: ["cn"] },
  badge: { deps: ["@base-ui/react", "class-variance-authority", "cn"] },
  input: { deps: ["@base-ui/react", "cn"] },
  textarea: { deps: ["cn"] },
  tabs: { deps: ["@base-ui/react", "class-variance-authority", "cn"] },
  dialog: { deps: ["@base-ui/react", "lucide-react", "cn"], reg: ["button"] },
  select: { deps: ["@base-ui/react", "lucide-react", "cn"] },
  progress: { deps: ["@base-ui/react", "cn"] },
  checkbox: { deps: ["@base-ui/react", "lucide-react", "cn"] },
};

const uiItems = Object.entries(uiDeps).map(([name, { deps, reg = [] }]) => ({
  name,
  type: "registry:ui",
  title: name[0].toUpperCase() + name.slice(1),
  description: `Owlswift slab ${name}: inked edge, hard offset shadow, theme tokens only.`,
  dependencies: deps,
  registryDependencies: reg.map(addr),
  files: [{ path: `registry/ui/${name}.tsx`, type: "registry:ui" }],
}));

const fontMono = {
  name: "font-space-mono",
  type: "registry:font",
  title: "Space Mono",
  font: {
    family: "'Space Mono', monospace",
    provider: "google",
    import: "Space_Mono",
    variable: "--font-mono",
    weight: ["400", "700"],
    subsets: ["latin"],
    dependency: "@fontsource/space-mono",
  },
};

const rules = {
  name: "owlswift-rules",
  type: "registry:file",
  title: "Owlswift UI rules for agents",
  description: "A Claude Code skill that tells coding agents how to build screens in the Owlswift look.",
  files: [
    {
      path: "registry/skill/SKILL.md",
      type: "registry:file",
      target: "~/.claude/skills/owlswift-ui/SKILL.md",
    },
  ],
};

const theme = (name, title, description, light, dark) => ({
  name,
  type: "registry:theme",
  title,
  description,
  cssVars: { light, dark },
});

const strip = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith("color-scheme")).map(([k, v]) => [k.replace(/^--/, ""), v]));

const base = {
  name: "owlswift",
  type: "registry:base",
  title: "Owlswift",
  description:
    "The Owlswift design system: Sticker (light) and Poster (dark) themes, a Studio option, slab components, colour blocks, fonts and agent rules.",
  extends: "none",
  config: {
    style: "base-nova",
    iconLibrary: "lucide",
    tailwind: { baseColor: "neutral" },
    menuColor: "default",
    menuAccent: "bold",
  },
  dependencies: ["class-variance-authority", "cn", "tw-animate-css", "shadcn", "lucide-react", "@base-ui/react"],
  registryDependencies: ["utils", "font-inter", addr("font-space-mono"), ...Object.keys(uiDeps).map(addr), addr("owlswift-rules")],
  cssVars: {
    theme: {
      "font-heading": "var(--font-sans)",
      "font-button": "var(--owl-button-font)",
      "color-destructive-foreground": "var(--destructive-foreground)",
      "color-success": "var(--success)",
      "color-success-foreground": "var(--success-foreground)",
      "color-ink": "var(--ink)",
      "color-accent-2": "var(--accent-2)",
      "color-scrim": "var(--scrim)",
      "shadow-slab-sm": "var(--slab-sm)",
      "shadow-slab-md": "var(--slab-md)",
      "shadow-slab-lg": "var(--slab-lg)",
    },
    light: sticker,
    dark: poster,
  },
  css,
};

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "owlswift",
  homepage: `https://github.com/${OWNER}/${REPO}`,
  items: [
    base,
    fontMono,
    ...uiItems,
    rules,
    theme("theme-studio", "Studio", "Owlswift Studio as the dark theme: dark lab, one electric lime, soft edges.", sticker, strip(studio)),
  ],
};

writeFileSync(new URL("../registry.json", import.meta.url), JSON.stringify(registry, null, 2) + "\n");
console.log(`registry.json written (${registry.items.length} items, ${localBase ? "local " + localBase : "GitHub " + OWNER + "/" + REPO})`);
