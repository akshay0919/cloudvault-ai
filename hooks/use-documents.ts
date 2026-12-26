import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { queryKeys } from "@/constants/query-keys"
import { documentsService } from "@/services/documents"
import type { DocumentListParams } from "@/types"
import { getErrorMessage } from "@/utils/errors"

export function useDocuments(params: DocumentListParams = {}) {
  return useQuery({
    queryKey: queryKeys.documents.list(params),
    queryFn: () => documentsService.listDocuments(params),
  })
}

export function useDocument(id: string) {
  return useQuery({
    queryKey: queryKeys.documents.detail(id),
    queryFn: () => documentsService.getDocument(id),
    enabled: Boolean(id),
  })
}

export function useDocumentSummary(id: string) {
  return useQuery({
    queryKey: queryKeys.documents.summary(id),
    queryFn: () => documentsService.getDocumentSummary(id),
    enabled: Boolean(id),
  })
}

export function useDocumentStats() {
  return useQuery({
    queryKey: queryKeys.documents.stats(),
    queryFn: documentsService.getDocumentStats,
  })
}

export function useStorageUsage() {
  return useQuery({
    queryKey: queryKeys.storage.usage(),
    queryFn: documentsService.getStorageUsage,
  })
}

function useInvalidateDocumentData() {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.documents.all }),
      queryClient.invalidateQueries({ queryKey: queryKeys.storage.all }),
    ])
}

export function useUploadDocument() {
  const invalidate = useInvalidateDocumentData()
  return useMutation({
    mutationFn: (file: File) => documentsService.uploadDocument(file),
    onSuccess: (document) => {
      toast.success("Document uploaded", {
        description: `${document.name} is being processed.`,
      })
      return invalidate()
    },
    onError: (error) => toast.error("Upload failed", { description: getErrorMessage(error) }),
  })
}

export function useDeleteDocument() {
  const invalidate = useInvalidateDocumentData()
  return useMutation({
    mutationFn: documentsService.deleteDocument,
    onSuccess: () => {
      toast.success("Document moved to trash")
      return invalidate()
    },
    onError: (error) => toast.error("Delete failed", { description: getErrorMessage(error) }),
  })
}
