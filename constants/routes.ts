export const ROUTES = {
  dashboard: "/",
  documents: "/documents",
  summaries: "/summaries",
  shared: "/shared",
  trash: "/trash",
  signIn: "/sign-in",
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
