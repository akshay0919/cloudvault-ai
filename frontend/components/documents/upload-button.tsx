"use client"

import { Upload } from "lucide-react"
import { useDropzone, type FileRejection } from "react-dropzone"
import { toast } from "sonner"
import { LoadingSpinner } from "@/components/shared/loading-spinner"
import { Button } from "@/components/ui/button"
import { ACCEPTED_DOCUMENT_TYPES, MAX_UPLOAD_SIZE_BYTES } from "@/constants/documents"
import { useUploadDocument } from "@/hooks/use-documents"
import { cn } from "@/lib/utils"
import { formatBytes } from "@/utils/format"

function describeRejection({ file, errors }: FileRejection) {
  const [error] = errors
  if (error?.code === "file-too-large") {
    return `${file.name} is larger than ${formatBytes(MAX_UPLOAD_SIZE_BYTES)}.`
  }
  if (error?.code === "file-invalid-type") return `${file.name} isn't a supported file type.`
  return error?.message ?? `${file.name} couldn't be uploaded.`
}

export function UploadButton({ className }: { className?: string }) {
  const { mutate: uploadDocument, isPending } = useUploadDocument()

  const { getInputProps, open } = useDropzone({
    accept: ACCEPTED_DOCUMENT_TYPES,
    maxSize: MAX_UPLOAD_SIZE_BYTES,
    multiple: false,
    noClick: true,
    noKeyboard: true,
    noDrag: true,
    disabled: isPending,
    onDropAccepted: ([file]) => {
      if (file) uploadDocument(file)
    },
    onDropRejected: ([rejection]) => {
      if (rejection) toast.error("Upload failed", { description: describeRejection(rejection) })
    },
  })

  return (
    <>
      <input {...getInputProps()} aria-label="Choose a document to upload" />
      <Button size="lg" className={cn("px-3", className)} type="button" onClick={open} disabled={isPending}>
        {isPending ? (
          <LoadingSpinner label="Uploading document" />
        ) : (
          <Upload data-icon="inline-start" aria-hidden="true" />
        )}
        {isPending ? "Uploading…" : "Upload Document"}
      </Button>
    </>
  )
}
