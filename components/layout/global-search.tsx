"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ROUTES } from "@/constants/routes"

export function GlobalSearch() {
  return (
    <form role="search" className="relative max-w-md flex-1" action={ROUTES.documents}>
      <label htmlFor="global-search" className="sr-only">
        Search documents
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        id="global-search"
        name="q"
        type="search"
        placeholder="Search documents, summaries…"
        className="h-9 bg-background pl-9"
      />
    </form>
  )
}
