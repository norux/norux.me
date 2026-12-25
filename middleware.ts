import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Keep Edge middleware while OpenNext support for Node.js Proxy is experimental.
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/") {
    const destination = new URL("https://dev.norux.me");
    destination.search = search;

    return NextResponse.redirect(destination, 302);
  }

  const postId = pathname.match(/^\/(\d+)$/)?.[1];

  if (postId && Number(postId) >= 1 && Number(postId) <= 67 && pathname === `/${Number(postId)}`) {
    const destination = new URL(`/posts${pathname}`, "https://dev.norux.me");
    destination.search = search;

    return NextResponse.redirect(destination, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/:postId(\\d+)"],
};
