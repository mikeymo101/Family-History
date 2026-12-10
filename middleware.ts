import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, tokenFor } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  // Mike chose an open site (2026-12-10): noindex keeps it out of search, living people are name only.
  // Setting SITE_PASSWORD in Vercel turns the gate back on with no code change.
  if (!password) return NextResponse.next();
  if (req.cookies.get(AUTH_COOKIE)?.value === (await tokenFor(password))) return NextResponse.next();

  const login = req.nextUrl.clone();
  login.pathname = "/login";
  login.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
  return NextResponse.redirect(login);
}

export const config = {
  // Everything is gated, record images included; only the login page and build assets are public.
  matcher: ["/((?!login|api/login|_next/static|_next/image|favicon.ico).*)"],
};
