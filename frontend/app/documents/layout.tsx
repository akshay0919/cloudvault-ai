import { DashboardShell } from "@/components/layout/dashboard-shell"

export default function DocumentsLayout({ children }: LayoutProps<"/documents">) {
  return <DashboardShell>{children}</DashboardShell>
}
