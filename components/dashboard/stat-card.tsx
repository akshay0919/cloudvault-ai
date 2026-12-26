import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

interface StatCardProps {
  title: string
  value?: string
  description?: string
  icon: LucideIcon
  isLoading?: boolean
  children?: ReactNode
}

export function StatCard({ title, value, description, icon: Icon, isLoading, children }: StatCardProps) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex h-full flex-col gap-4 p-5" aria-busy={isLoading}>
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex size-9 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
            <Icon className="size-4" aria-hidden="true" />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          {isLoading ? (
            <>
              <Skeleton className="h-9 w-28" />
              <Skeleton className="h-4 w-32" />
            </>
          ) : (
            <>
              <p className="text-3xl font-semibold tracking-tight text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </>
          )}
        </div>
        {children ? <div className="mt-auto">{children}</div> : null}
      </CardContent>
    </Card>
  )
}
