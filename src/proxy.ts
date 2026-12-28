import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

// Sends visitors without a session to /login. The API must still check every request itself.
export function proxy(request: NextRequest) {
  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  // everything except the auth pages, Next internals and files with an extension
  matcher: ["/((?!login|forgot-password|reset-password|verify-otp|_next|.*\\..*).*)"],
};
