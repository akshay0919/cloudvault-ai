const encode = encodeURIComponent

export const API_ENDPOINTS = {
  documents: {
    list: "/documents",
    stats: "/documents/stats",
    uploadUrl: "/documents/upload-url",
    detail: (id: string) => `/documents/${encode(id)}`,
    completeUpload: (id: string) => `/documents/${encode(id)}/complete`,
    summary: (id: string) => `/documents/${encode(id)}/summary`,
  },
  storage: {
    usage: "/storage/usage",
  },
} as const
