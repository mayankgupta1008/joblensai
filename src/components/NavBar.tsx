"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, User } from "lucide-react";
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
const logo = "/icon.png";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navigation = [
    { name: "Dashboard", href: "/user/dashboard", icon: "/icon.png" },
    // Add more navigation items as needed
  ];

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/20 dark:border-white/30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6 mx-auto max-w-7xl">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image src={logo} alt="CV Tweaker Pro" width={32} height={32} />
            <span className="font-bold sm:inline-block">CV Tweaker Pro</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <SignedIn>
            {navigation.map((item) => {
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-1 text-sm transition-colors hover:text-foreground/80 ${
                    isActive(item.href)
                      ? "text-foreground font-medium"
                      : "text-foreground/60"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </SignedIn>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          <SignedIn>
            <Link href="/user/dashboard">
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
            </Link>
          </SignedIn>
          <ModeToggle />

          <SignedIn>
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
            <div className="hidden md:flex gap-2">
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

          {/* Mobile menu button */}
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="container md:hidden pb-4">
          <nav className="flex flex-col space-y-4">
            <SignedIn>
              {navigation.map((item) => {
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-2 p-2 rounded-md ${
                      isActive(item.href)
                        ? "bg-accent text-accent-foreground"
                        : "hover:bg-accent/50"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Image
                      src={item.icon}
                      alt={item.name}
                      className="h-4 w-4"
                    />
                    {item.name}
                  </Link>
                );
              })}
            </SignedIn>

            <SignedOut>
              <div className="flex flex-col gap-2 pt-2">
                <SignInButton mode="modal">
                  <Button variant="outline" className="w-full justify-start">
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
              </div>
            </SignedOut>
          </nav>
        </div>
      )}
    </header>
  );
}

export default NavBar;
