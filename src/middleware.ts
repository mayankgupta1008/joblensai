import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoutes = createRouteMatcher(["/auth/:path*", "/"]);

const isProtectedRoutes = createRouteMatcher(["/user/:path*"]);

const isProtectedRoutesApi = createRouteMatcher(["/api/user/:path*"]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  const currentUrl = new URL(req.url);

  const isAccessingPublicUrl = currentUrl.pathname.startsWith("/auth");

  const isAccessingProtectedUrl =
    currentUrl.pathname === "/user" ||
    currentUrl.pathname === "/user/dashboard";

  const isAccessingProtectedApi = currentUrl.pathname.startsWith("/api/user");

  if (userId && isAccessingPublicUrl && isPublicRoutes(req)) {
    return NextResponse.redirect(new URL("/user/dashboard", req.url));
  }

  if (!userId && isAccessingProtectedUrl && isProtectedRoutes(req)) {
    return NextResponse.redirect(new URL("/auth/sign-in", req.url));
  }

  if (!userId && isAccessingProtectedApi && isProtectedRoutesApi(req)) {
    return NextResponse.redirect(new URL("/auth/sign-in", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
