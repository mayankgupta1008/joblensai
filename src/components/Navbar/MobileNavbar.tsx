"use client";

import React from "react";
import Link from "next/link";
import {
  Menu,
  User,
  Settings,
  Bell,
  CreditCard,
  Shield,
  LogOut,
} from "lucide-react";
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const logo = "/icon.png";

const settingsItems = [
  {
    icon: User,
    label: "Profile",
    href: "/user/settings/profile",
  },
  {
    icon: Bell,
    label: "Notifications",
    href: "/user/settings/notifications",
  },
  {
    icon: CreditCard,
    label: "Billing",
    href: "/user/settings/billing",
  },
  {
    icon: Shield,
    label: "Security",
    href: "/user/settings/security",
  },
  {
    icon: Settings,
    label: "Preferences",
    href: "/user/settings/preferences",
  },
];

function MobileNavbar() {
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

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="md:hidden border-black/20 dark:border-white/30"
              aria-label="Toggle menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className="flex flex-col space-y-4 mt-6">
              <ModeToggle />

              <SignedIn>
                {/* Settings Section */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium px-2">Settings</h4>
                  {settingsItems.map((item) => (
                    <Button
                      key={item.href}
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => router.push(item.href)}
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {item.label}
                    </Button>
                  ))}
                </div>
                <Separator />
                {/* Account Section */}
                <div className="flex items-center justify-between">
                  <span className="text-sm">Account</span>
                  <UserButton
                    afterSignOutUrl="/"
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "h-8 w-8",
                      },
                    }}
                  />
                </div>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-destructive"
                  onClick={() => {
                    /* Handle sign out */
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </Button>
              </SignedIn>

              <SignedOut>
                <SignInButton mode="modal">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-black/20 dark:border-white/30"
                  >
                    <User className="mr-2 h-4 w-4" />
                    Sign in
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button className="w-full justify-start">
                    <User className="mr-2 h-4 w-4" />
                    Sign up
                  </Button>
                </SignUpButton>
              </SignedOut>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export default MobileNavbar;
