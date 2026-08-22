import { NextResponse, type NextRequest } from "next/server";

const INTERNAL_ROUTE_RE = /^\/(app|admin)(\/|$)/;

function hasInternalPreviewAccess(req: NextRequest) {
  if (process.env.INTERNAL_PREVIEW === "1") return true;

  const expected = process.env.INTERNAL_PREVIEW_BASIC;
  if (!expected) return false;

  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Basic ")) return false;

  return auth === `Basic ${btoa(expected)}`;
}

export function proxy(req: NextRequest) {
  if (!INTERNAL_ROUTE_RE.test(req.nextUrl.pathname)) {
    return NextResponse.next();
  }

  if (hasInternalPreviewAccess(req)) {
    return NextResponse.next();
  }

  return new NextResponse("Not found", {
    status: 404,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "x-robots-tag": "noindex, nofollow"
    }
  });
}

export const config = {
  matcher: ["/app/:path*", "/admin/:path*"]
};
