import { SignedOut, SignInButton, SignedIn, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import { FileText, Check, ArrowRight } from "lucide-react";

function HomePage() {
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="mx-auto max-w-5xl py-12 text-center px-4 md:px-0">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl relative">
          Optimize Your CV for <span className="text-primary">Job Success</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          CV Tweaker Pro helps you tailor your resume to specific job
          requirements and company descriptions, increasing your chances of
          getting interviews.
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
          <h2 className="text-3xl font-bold">Why Choose CV Tweaker Pro?</h2>
          <p className="mt-4 text-muted-foreground">
            Our tools help you stand out in the competitive job market
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 relative">
          {/* Feature 1 */}
          <div className="rounded-xl border bg-card p-6 border-black/20 dark:border-white/30">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Job Scraper</h3>
            <p className="mt-2 text-muted-foreground">
              Extract job descriptions from LinkedIn to tailor your CV for
              specific positions.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rounded-xl border bg-card p-6 border-black/20 dark:border-white/30">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Check className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Keyword Optimization</h3>
            <p className="mt-2 text-muted-foreground">
              Ensure your resume includes the right keywords to pass through ATS
              systems.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rounded-xl border bg-card p-6 border-black/20 dark:border-white/30">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Professional Templates</h3>
            <p className="mt-2 text-muted-foreground">
              Access professionally designed CV templates that impress
              recruiters.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="rounded-xl border bg-card p-6 border-black/20 dark:border-white/30">
          <h2 className="text-2xl font-bold sm:text-3xl text-center">
            Ready to land your dream job?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground text-center">
            Join thousands of job seekers who have improved their CVs with our
            tools.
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
