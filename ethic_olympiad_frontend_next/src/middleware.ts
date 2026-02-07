import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const managementToken = request.cookies.get("managementToken");
  const judgeToken = request.cookies.get("judgeToken");
  const judgeName = request.cookies.get("judgeName");
  const path = request.nextUrl.pathname;
  const isPublicPath = path.includes("/login") || path.includes("/register");

  if (!isPublicPath && !managementToken && path.includes("/management")) {
    return NextResponse.redirect(new URL("/management/login", request.url));
  }

  if (isPublicPath && managementToken && path.includes("/management")) {
    return NextResponse.redirect(new URL("/management", request.url));
  } 


  if (!isPublicPath && !judgeToken && !judgeName && !path.includes("/management")) {
    return NextResponse.redirect(
      new URL(`/event/${path.split("/")[2]}/login`, request.nextUrl.origin)
    );
  }
  if (!isPublicPath && !judgeToken && !path.includes("/management") && path.includes("/admin")) {
    return NextResponse.redirect(
      new URL(`/event/${path.split("/")[2]}/login`, request.nextUrl.origin)
    );
  }
  if (isPublicPath && (judgeToken || judgeName)&& !path.includes("/management")) {
    return NextResponse.redirect(
      new URL(`/event/${path.split("/")[2]}`, request.nextUrl.origin)
    );
  }
  return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    "/management",
    "/management/events/:id*",
    "/management/cases/:id*",
    "/management/users/:id*",
    "/management/login",
    "/event/:id*",
  ],
};
