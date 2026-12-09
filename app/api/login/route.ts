import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, tokenFor } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const given = form.get("password");
  const nextRaw = form.get("next");
  // Only same-site paths, so the login form can't be used to bounce people to another site.
  const next = typeof nextRaw === "string" && nextRaw.startsWith("/") && !nextRaw.startsWith("//") ? nextRaw : "/";
  const password = process.env.SITE_PASSWORD;

  if (!password || typeof given !== "string" || given.trim().toLowerCase() !== password.trim().toLowerCase()) {
    return NextResponse.redirect(new URL(`/login?error=1&next=${encodeURIComponent(next)}`, req.url), 303);
  }
  const res = NextResponse.redirect(new URL(next, req.url), 303);
  res.cookies.set(AUTH_COOKIE, await tokenFor(password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return res;
}
