export interface PaginatedResponse<T> {
  items: T[]
  nextCursor: string | null
  total: number
}

/** Error payload returned by API Gateway / Lambda handlers. */
export interface ApiErrorBody {
  code?: string
  message?: string
  /** FastAPI returns validation and HTTP errors under `detail`. */
  detail?: unknown
}
