import { NextResponse, type NextRequest } from "next/server"
import { env } from "@/lib/config"

const PROTECTED_PREFIXES = ["/dashboard", "/documents", "/settings"]
const COGNITO_COOKIE_PREFIX = "CognitoIdentityServiceProvider."

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

function hasCognitoSessionCookie(request: NextRequest): boolean {
  return request.cookies
    .getAll()
    .some(
      (cookie) =>
        cookie.name.startsWith(COGNITO_COOKIE_PREFIX) &&
        (cookie.name.endsWith(".accessToken") || cookie.name.endsWith(".idToken")) &&
        Boolean(cookie.value),
    )
}

/**
 * Enforces route-level authentication when Cognito + live API mode are active.
 * In mock mode (when Cognito env vars are unset or NEXT_PUBLIC_USE_MOCKS !== "false"),
 * requests pass through so local UI development works without an AWS session.
 */
export function middleware(request: NextRequest) {
  if (env.useMocks || !env.isCognitoConfigured) {
    return NextResponse.next()
  }

  const { pathname, search } = request.nextUrl
  if (isProtectedPath(pathname) && !hasCognitoSessionCookie(request)) {
    const signInUrl = new URL("/sign-in", request.url)
    signInUrl.searchParams.set("redirect", `${pathname}${search}`)
    return NextResponse.redirect(signInUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/documents/:path*", "/settings/:path*"],
}
