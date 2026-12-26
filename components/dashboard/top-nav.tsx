import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { UploadButton } from "./upload-button"
import { UserMenu } from "./user-menu"

export function TopNav() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b bg-card px-4 md:px-6">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-5" />
      <form role="search" className="relative max-w-md flex-1" action="#">
        <label htmlFor="global-search" className="sr-only">
          Search documents
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          id="global-search"
          type="search"
          placeholder="Search documents, summaries…"
          className="h-9 bg-background pl-9"
        />
      </form>
      <div className="ml-auto flex items-center gap-2">
        <UploadButton className="hidden sm:inline-flex" />
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell />
        </Button>
        <UserMenu />
      </div>
    </header>
  )
}
