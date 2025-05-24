import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import Footer from "@/components/Footer";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { ourFileRouter } from "./api/uploadthing/core";
import { extractRouterConfig } from "uploadthing/server";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000"
  ),
  title: {
    default: "CareerForge AI",
    template: "%s - CareerForge AI",
  },
  description:
    "AI-powered career optimization platform that helps job seekers enhance their CVs and prepare for interviews. Get personalized suggestions to align your resume with job requirements, powered by advanced AI models. Perfect your job application with smart, data-driven insights.",
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`
          ${inter.className} bg-background text-foreground antialiased
        `}
        >
          <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <main className="container py-6 mx-auto max-w-7xl">{children}</main>
            <Toaster />
            <Footer />
          </ThemeProvider>

          {process.env.NODE_ENV === "production" && (
            <Script
              src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1741502694516537"
              strategy="afterInteractive"
              crossOrigin="anonymous"
              async
            />
          )}
        </body>
      </html>
    </ClerkProvider>
  );
}
