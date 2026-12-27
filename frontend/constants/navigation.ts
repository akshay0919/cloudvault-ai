import { FileText, LayoutDashboard, Settings, Sparkles } from "lucide-react"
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
    label: "Account",
    items: [{ title: "Settings", href: ROUTES.settings, icon: Settings }],
  },
]
