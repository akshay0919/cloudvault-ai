import { DashboardShell } from "@/components/layout/dashboard-shell"

export default function SettingsLayout({ children }: LayoutProps<"/settings">) {
  return <DashboardShell>{children}</DashboardShell>
}
