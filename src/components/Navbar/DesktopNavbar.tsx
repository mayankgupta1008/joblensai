"use client";

import React from "react";
import Link from "next/link";
import { Settings, Home, Info, Shield, Cookie } from "lucide-react";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import ModeToggle from "@/components/ModeToggle";
import Image from "next/image";
import { useRouter } from "next/navigation";

const logo = "/icon.png";

const publicPages = [
  {
    icon: Home,
    label: "Home",
    href: "/",
  },
  {
    icon: Info,
    label: "About",
    href: "/about",
  },
  {
    icon: Shield,
    label: "Privacy",
    href: "/privacy",
  },
  {
    icon: Cookie,
    label: "Cookies",
    href: "/cookies",
  },
];

function DesktopNavbar() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/20 dark:border-white/30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6 mx-auto max-w-7xl">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image src={logo} alt="CareerForge AI" width={32} height={32} />
            <span className="font-bold sm:inline-block">CareerForge AI</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {publicPages.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              className="gap-2"
              onClick={() => router.push(item.href)}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          <ModeToggle />

          <SignedIn>
            <Button
              variant="outline"
              size="icon"
              className="border-black/20 dark:border-white/30"
              aria-label="Settings"
              onClick={() => router.push("/user/settings")}
            >
              <Settings className="h-5 w-5" />
            </Button>
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  userButtonAvatarBox: "h-8 w-8",
                },
              }}
            />
          </SignedIn>

          <SignedOut>
            <div className="flex gap-2">
              <SignInButton mode="modal">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-black/20 dark:border-white/30"
                >
                  Sign in
                </Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button size="sm">Sign up</Button>
              </SignUpButton>
            </div>
          </SignedOut>
        </div>
      </div>
    </header>
  );
}

export default DesktopNavbar;
