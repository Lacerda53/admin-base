import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function middleware(req: NextRequest) {
  const currentPath = req.nextUrl.pathname;
  const sessionToken =
    req.cookies.get("next-auth.session-token")?.value ||
    req.cookies.get("__Secure-next-auth.session-token")?.value;
  const isProtectRoute = currentPath.startsWith("/admin/");

  if (!sessionToken && isProtectRoute) {
    const absoluteURL = new URL(`${req.nextUrl.origin}/admin`);
    return NextResponse.redirect(absoluteURL.href);
  }
}
