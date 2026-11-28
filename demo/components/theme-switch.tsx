"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { FlaskConicalIcon, MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

const THEMES = [
  { id: "sticker", label: "Sticker", icon: SunIcon },
  { id: "poster", label: "Poster", icon: MoonIcon },
  { id: "studio", label: "Studio", icon: FlaskConicalIcon },
] as const

type ThemeId = (typeof THEMES)[number]["id"]

/** Sticker is light, Poster is `.dark`, Studio is `.dark` plus `data-theme="studio"`. */
export function ThemeSwitch() {
  const { setTheme, resolvedTheme } = useTheme()
  const [studio, setStudio] = React.useState(false)
  const active: ThemeId = studio ? "studio" : resolvedTheme === "dark" ? "poster" : "sticker"

  const pick = (id: ThemeId) => {
    setStudio(id === "studio")
    setTheme(id === "sticker" ? "light" : "dark")
    const root = document.documentElement
    if (id === "studio") root.setAttribute("data-theme", "studio")
    else root.removeAttribute("data-theme")
  }

  return (
    <div className="flex gap-1.5">
      {THEMES.map(({ id, label, icon: Icon }) => (
        <Button
          key={id}
          size="icon"
          variant={active === id ? "default" : "outline"}
          aria-label={label}
          aria-pressed={active === id}
          onClick={() => pick(id)}
        >
          <Icon strokeWidth={1.8} aria-hidden />
        </Button>
      ))}
    </div>
  )
}
