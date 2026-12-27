export const ROUTES = {
  landing: "/",
  dashboard: "/dashboard",
  documents: "/documents",
  summaries: "/documents?status=Summarized",
  settings: "/settings",
  signIn: "/sign-in",
  signUp: "/sign-up",
  verifyEmail: "/verify-email",
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
