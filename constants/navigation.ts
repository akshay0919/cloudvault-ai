import { FileText, LayoutDashboard, Sparkles, Trash2, Users } from "lucide-react"
import type { NavGroup } from "@/types"
import { ROUTES } from "./routes"

export const SIDEBAR_NAVIGATION: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { title: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboard },
      { title: "Documents", href: ROUTES.documents, icon: FileText },
      { title: "AI Summaries", href: ROUTES.summaries, icon: Sparkles },
    ],
  },
  {
    label: "Library",
    items: [
      { title: "Shared with me", href: ROUTES.shared, icon: Users },
      { title: "Trash", href: ROUTES.trash, icon: Trash2 },
    ],
  },
]
