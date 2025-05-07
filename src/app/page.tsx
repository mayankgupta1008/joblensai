import { SignedOut, SignInButton, SignedIn, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";

function HomePage() {
  return (
    <div className="relative flex gap-3">
      <SignedIn>
        <Link href="/user/dashboard">
          <Button variant="default">Dashboard</Button>
        </Link>
      </SignedIn>
      <SignedOut>
        <div className="flex gap-3">
          <SignInButton>
            <Button variant="default">Sign in</Button>
          </SignInButton>
          <SignUpButton>
            <Button variant="outline">Sign up</Button>
          </SignUpButton>
        </div>
      </SignedOut>
    </div>
  );
}

export default HomePage;
