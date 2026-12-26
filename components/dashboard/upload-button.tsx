import { Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function UploadButton({ className }: { className?: string }) {
  return (
    <Button size="lg" className={cn("px-3", className)} type="button">
      <Upload data-icon="inline-start" aria-hidden="true" />
      Upload Document
    </Button>
  )
}
