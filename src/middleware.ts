import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Create route matcher are more powerful as compared to startswith

const isPublicRoutes = createRouteMatcher(["/auth/:path*"]);

const alwaysAccessedRoutes = createRouteMatcher([
  "/",
  "/help",
  "/privacy-policy",
  "/terms",
  "/cookies",
  "/contact",
  "/about",
  "/pricing",
  "/faq",
]);

const isProtectedRoutes = createRouteMatcher(["/user/:path*"]);

const isProtectedRoutesApi = createRouteMatcher(["/api/user/:path*"]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  // First check if the route is always accessible
  if (alwaysAccessedRoutes(req)) {
    return NextResponse.next();
  }

  if (userId && isPublicRoutes(req)) {
    return NextResponse.redirect(new URL("/user/dashboard", req.url));
  }

  if (!userId && isProtectedRoutes(req)) {
    return NextResponse.redirect(new URL("/auth/sign-in", req.url));
  }

  if (!userId && isProtectedRoutesApi(req)) {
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
