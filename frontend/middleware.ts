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
 * Enforces route-level authentication whenever Amazon Cognito is configured.
 * When Cognito env vars are unset, requests pass through for local mock development.
 */
export function middleware(request: NextRequest) {
  if (!env.isCognitoConfigured) {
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
