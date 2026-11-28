import { ArrowLeftIcon, ClockIcon, HeadphonesIcon, InfoIcon, PlayIcon, BookOpenIcon, Gamepad2Icon, SearchIcon, SproutIcon, SunIcon, DropletIcon, WindIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeSwitch } from "@/components/theme-switch"

const chapters = [
  { title: "Sunlight", mins: 4, icon: SunIcon, tone: "tone-2" },
  { title: "Water", mins: 3, icon: DropletIcon, tone: "tone-3" },
  { title: "Air", mins: 5, icon: WindIcon, tone: "tone-4" },
  { title: "Sugar", mins: 6, icon: SproutIcon, tone: "tone-5" },
]

const levels = [
  { value: "easy", label: "Easy" },
  { value: "core", label: "Core" },
  { value: "deep", label: "Deep" },
]

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-5 px-4 pt-4 pb-28">
      <header className="flex items-center justify-between gap-3">
        <Button size="icon" variant="outline" aria-label="Back">
          <ArrowLeftIcon strokeWidth={1.8} aria-hidden />
        </Button>
        <ThemeSwitch />
      </header>

      <div className="flex items-start justify-between gap-3">
        <h1 className="text-5xl">Photo&shy;synthesis</h1>
        <Dialog>
          <DialogTrigger render={<Button size="icon" variant="ghost" aria-label="About this course" />}>
            <InfoIcon strokeWidth={1.8} aria-hidden />
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>How plants eat</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground">Leaves turn sunlight, water and air into sugar. Four short chapters, one idea each.</p>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="learn">
        <TabsList className="w-full">
          <TabsTrigger value="learn"><BookOpenIcon strokeWidth={1.8} aria-hidden />Learn</TabsTrigger>
          <TabsTrigger value="watch"><PlayIcon strokeWidth={1.8} aria-hidden />Watch</TabsTrigger>
          <TabsTrigger value="listen"><HeadphonesIcon strokeWidth={1.8} aria-hidden />Listen</TabsTrigger>
          <TabsTrigger value="play"><Gamepad2Icon strokeWidth={1.8} aria-hidden />Play</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="tone-1">
        <CardHeader>
          <CardTitle className="text-3xl">Light into food</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-3">
          <Badge variant="outline"><ClockIcon aria-hidden />18 min</Badge>
          <Button size="lg">Start</Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        {chapters.map(({ title, mins, icon: Icon, tone }) => (
          <Card key={title} size="sm" className={tone}>
            <CardHeader>
              <Icon className="size-6" strokeWidth={1.8} aria-hidden />
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="outline">{mins} min</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.8} aria-hidden />
          <Input className="pl-8" aria-label="Search chapters" />
        </div>
        <Select defaultValue="easy" items={levels}>
          <SelectTrigger aria-label="Level">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {levels.map((l) => (
              <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="fixed inset-x-0 bottom-0 edge-t border-ink bg-background px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-md">
          <Button size="lg" className="h-12 w-full text-base">Continue</Button>
        </div>
      </div>
    </main>
  )
}
