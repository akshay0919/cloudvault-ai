import { Bell } from "lucide-react"
import { UploadButton } from "@/components/documents/upload-button"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { GlobalSearch } from "./global-search"
import { UserMenu } from "./user-menu"

export function TopNav() {
  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b bg-card px-4 md:px-6">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-5" />
      <GlobalSearch />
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
