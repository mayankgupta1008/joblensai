import { SignedOut, SignInButton, SignedIn, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Link as LinkIcon,
  Building2,
  ArrowRight,
} from "lucide-react";

function HomePage() {
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="mx-auto max-w-5xl py-12 text-center px-4 md:px-0">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl relative">
          AI-Powered CV <span className="text-primary">Optimization</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Get personalized CV optimization tips by analyzing your resume against
          specific job requirements and company culture.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <SignedIn>
            <Link href="/user/dashboard">
              <Button size="lg" className="gap-2">
                Go to Dashboard <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </SignedIn>
          <SignedOut>
            <SignUpButton mode="modal">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </SignUpButton>
            <SignInButton mode="modal">
              <Button
                variant="outline"
                size="lg"
                className="dark:border-white/30"
              >
                Sign In
              </Button>
            </SignInButton>
          </SignedOut>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <p className="mt-4 text-muted-foreground">
            Three simple steps to optimize your CV for your dream job
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 relative">
          {/* Step 1 */}
          <div className="rounded-xl border bg-card p-6 border-black/20 dark:border-white/30">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <LinkIcon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">1. Job Posting</h3>
            <p className="mt-2 text-muted-foreground">
              Paste the LinkedIn job posting URL to analyze the specific
              requirements and qualifications.
            </p>
          </div>

          {/* Step 2 */}
          <div className="rounded-xl border bg-card p-6 border-black/20 dark:border-white/30">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">2. Company Profile</h3>
            <p className="mt-2 text-muted-foreground">
              Share the company&apos;s LinkedIn About page to understand their
              culture and values.
            </p>
          </div>

          {/* Step 3 */}
          <div className="rounded-xl border bg-card p-6 border-black/20 dark:border-white/30">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">3. Upload Your CV</h3>
            <p className="mt-2 text-muted-foreground">
              Upload your CV and get AI-powered suggestions to align it with the
              job and company.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="rounded-xl border bg-card p-6 border-black/20 dark:border-white/30">
          <h2 className="text-2xl font-bold sm:text-3xl text-center">
            Ready to optimize your CV?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground text-center">
            Get personalized AI-powered suggestions to make your CV stand out
            for your target role.
          </p>
          <div className="mt-8 flex justify-center">
            <SignedOut>
              <SignUpButton mode="modal">
                <Button size="lg">Create Free Account</Button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/user/dashboard">
                <Button size="lg">Go to Dashboard</Button>
              </Link>
            </SignedIn>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
