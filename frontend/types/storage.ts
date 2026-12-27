export type StorageCategory = "pdf" | "office" | "image" | "other"

export interface StorageSegment {
  category: StorageCategory
  label: string
  bytes: number
}

export interface StorageUsage {
  usedBytes: number
  totalBytes: number
  segments: StorageSegment[]
}
