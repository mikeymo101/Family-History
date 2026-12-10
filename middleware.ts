import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, tokenFor } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  // Fail closed on Vercel: a missing SITE_PASSWORD must never publish the family's records.
  // Locally (no VERCEL env) it stays open so `npm run dev` needs no setup.
  if (!password) {
    return process.env.VERCEL ? NextResponse.redirect(new URL("/login?locked=1", req.url)) : NextResponse.next();
  }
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
