import { Vault } from "lucide-react"
import { APP_NAME } from "@/constants/app"

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-4">
      <div className="flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Vault className="size-4" aria-hidden="true" />
        </div>
        <span className="font-semibold text-foreground">{APP_NAME}</span>
      </div>
      <div className="w-full max-w-sm">{children}</div>
    </main>
  )
}
