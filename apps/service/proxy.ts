import { type NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = new Set([
  "/",
  "/favicon.ico",
  "/robots.txt",
  "/sitemap.xml",
]);

export function proxy({ nextUrl }: NextRequest) {
  if (PUBLIC_PATHS.has(nextUrl.pathname)) {
    return NextResponse.next();
  }

  return new NextResponse("Not Found", { status: 404 });
}

export const config = {
  matcher: "/((?!_next/static/|_next/webpack-hmr$).*)",
};
