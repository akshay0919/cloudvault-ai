import axios from "axios"
import { env } from "@/config/env"
import { ApiError } from "@/lib/api-error"
import { getAccessToken } from "@/services/auth/auth.service"
import type { ApiErrorBody } from "@/types"

const REQUEST_TIMEOUT_MS = 30_000

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error
  if (!axios.isAxiosError<ApiErrorBody>(error)) {
    return new ApiError({ status: 0, code: "UNKNOWN_ERROR", message: "An unexpected error occurred." })
  }

  const status = error.response?.status ?? 0
  const body = error.response?.data
  const detailMessage = typeof body?.detail === "string" ? body.detail : undefined

  return new ApiError({
    status,
    code: body?.code ?? (status ? `HTTP_${status}` : "NETWORK_ERROR"),
    message:
      body?.message ??
      detailMessage ??
      (status ? error.message : "Unable to reach the server. Check your connection."),
    details: body?.detail,
  })
}

/** Shared client for API Gateway → Lambda / FastAPI. */
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: REQUEST_TIMEOUT_MS,
  headers: { Accept: "application/json", "Content-Type": "application/json" },
})

apiClient.interceptors.request.use(async (config) => {
  const token = await getAccessToken()
  if (token) config.headers.set("Authorization", `Bearer ${token}`)
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
)
