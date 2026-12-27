import Link from "next/link"
import { FileQuestion } from "lucide-react"
import { EmptyState } from "@/components/shared/empty-state"
import { buttonVariants } from "@/components/ui/button"
import { ROUTES } from "@/constants/routes"

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center justify-center">
      <EmptyState
        icon={FileQuestion}
        title="Page not found"
        description="The page you're looking for doesn't exist or has been moved."
        action={
          <Link href={ROUTES.dashboard} className={buttonVariants({ variant: "outline" })}>
            Back to dashboard
          </Link>
        }
      />
    </main>
  )
}
