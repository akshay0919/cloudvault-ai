import { isServer, QueryClient } from "@tanstack/react-query"
import { isApiError } from "./api-error"

const MAX_QUERY_RETRIES = 2

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          if (isApiError(error) && error.isClientError) return false
          return failureCount < MAX_QUERY_RETRIES
        },
      },
      mutations: { retry: false },
    },
  })
}

let browserQueryClient: QueryClient | undefined

/** New client per server request; a single shared client in the browser. */
export function getQueryClient() {
  if (isServer) return makeQueryClient()
  browserQueryClient ??= makeQueryClient()
  return browserQueryClient
}
