import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  const pathname = request.nextUrl.pathname;

  if (!token) {
    if (pathname.startsWith("/Cart") || pathname.startsWith("/Product")) {
      return NextResponse.redirect(new URL("/Login", request.url));
    }
    return NextResponse.next();
  }

  if (pathname === "/Login" || pathname === "/Register") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/Cart", "/Login", "/Register", "/Product/:path*"],
};