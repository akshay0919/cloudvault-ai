import type { DocumentListParams } from "@/types"

const authRoot = ["auth"] as const
const documentsRoot = ["documents"] as const
const storageRoot = ["storage"] as const

export const queryKeys = {
  auth: {
    all: authRoot,
    currentUser: () => [...authRoot, "current-user"] as const,
  },
  documents: {
    all: documentsRoot,
    lists: () => [...documentsRoot, "list"] as const,
    list: (params: DocumentListParams = {}) => [...documentsRoot, "list", params] as const,
    detail: (id: string) => [...documentsRoot, "detail", id] as const,
    summary: (id: string) => [...documentsRoot, "summary", id] as const,
    stats: () => [...documentsRoot, "stats"] as const,
  },
  storage: {
    all: storageRoot,
    usage: () => [...storageRoot, "usage"] as const,
  },
}
